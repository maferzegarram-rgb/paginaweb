#!/usr/bin/env python3
"""
Casa Pardo · Marketing Studio CLI
=================================
One entry point for the everyday video/photo jobs. Every command reads an
input, writes NEW files to an output folder, and never modifies the original.

    python scripts/studio.py <command> [options]

Commands
  probe       Technical report of a video (resolution, fps, codecs, bitrate, loudness)
  web         Optimize for the website: MP4 (H.264) + WebM (VP9) + poster image
  social      Export for Reels / TikTok / Shorts (H.264, 9:16, -14 LUFS)
  reframe     Horizontal -> vertical (or square): center/left/right crop or blurred fill
  scenes      Detect scene cuts (PySceneDetect) -> CSV + one thumbnail per scene
  highlights  Build a short reel from the best scenes of a long recording
  silence     Remove silences and pauses (auto-editor)
  transcribe  Speech -> SRT + VTT + word timings (faster-whisper)
  burn        Burn branded subtitles (Montserrat, brand colors) into a video
  clean-audio Reduce noise and normalize voice (FFmpeg filters)
  mix         Put music under a video, with automatic ducking under the voice
  photos      Enhance + resize photos for web (WebP/JPEG), optional upscaling
  cover       Thumbnail / cover image with brand title (16:9, 9:16, 1:1)
  qa          Check a finished export against platform specs

Run any command with -h for its options. See documentation/README.md.
"""
from __future__ import annotations

import argparse
import csv
import json
import math
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BRAND = json.loads((ROOT / "brand" / "tokens.json").read_text(encoding="utf-8"))
COLORS = {t["name"]: t["value"]["light"] for t in BRAND["color"]["tokens"]}
FONTS_DIR = ROOT / "brand" / "fonts"
# Proper nouns Whisper should spell correctly (edit brand/vocabulary.txt).
_voc = ROOT / "brand" / "vocabulary.txt"
VOCABULARY = _voc.read_text(encoding="utf-8").strip() if _voc.exists() else ""
MODELS_DIR = ROOT / ".models"

# ---------------------------------------------------------------------------
# helpers
# ---------------------------------------------------------------------------

def tool(name: str) -> str:
    """Find an executable: venv first, then PATH."""
    venv_bin = Path(sys.executable).parent
    for cand in (venv_bin / name, venv_bin / f"{name}.exe"):
        if cand.exists():
            return str(cand)
    found = shutil.which(name)
    if not found:
        sys.exit(f"[studio] '{name}' not found. See documentation/README.md (installation).")
    return found


def run(cmd: list[str], quiet: bool = False) -> subprocess.CompletedProcess:
    if not quiet:
        print("[studio] $", " ".join(map(str, cmd)))
    res = subprocess.run(cmd, text=True, capture_output=True, encoding="utf-8", errors="replace")
    if res.returncode != 0:
        sys.stderr.write(res.stderr[-4000:])
        sys.exit(f"[studio] command failed ({res.returncode})")
    return res


def ffmpeg(*args: str) -> None:
    run([tool("ffmpeg"), "-hide_banner", "-loglevel", "error", "-y", *args])


def probe(path: Path) -> dict:
    res = run([tool("ffprobe"), "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(path)], quiet=True)
    return json.loads(res.stdout)


def vstream(info: dict) -> dict:
    return next(s for s in info["streams"] if s["codec_type"] == "video")


def has_audio(info: dict) -> bool:
    return any(s["codec_type"] == "audio" for s in info["streams"])


def fps_of(v: dict) -> float:
    n, d = v.get("avg_frame_rate", "30/1").split("/")
    return float(n) / float(d or 1) if float(d or 1) else 30.0


def out_path(src: Path, out_dir: Path | None, suffix: str, ext: str) -> Path:
    out_dir = out_dir or (ROOT / "exports")
    out_dir.mkdir(parents=True, exist_ok=True)
    dst = out_dir / f"{src.stem}{suffix}{ext}"
    if dst.resolve() == src.resolve():
        sys.exit("[studio] refusing to overwrite the input file")
    return dst


def loudnorm_2pass(path: Path, I: float = -14, TP: float = -1.5) -> str:
    """Exact loudness targeting: measure integrated loudness (EBU R128), apply the
    exact gain, then a true-peak limiter. More predictable than single-pass loudnorm
    on speech with pauses (which falls back to dynamic mode and undershoots)."""
    res = subprocess.run([tool("ffmpeg"), "-hide_banner", "-nostats", "-i", str(path), "-vn", "-af", "ebur128=peak=true",
                          "-f", "null", "-"], text=True, capture_output=True, encoding="utf-8", errors="replace")
    measured = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", res.stderr)[-1])
    gain = I - measured
    limit = 10 ** (TP / 20)
    return (f"aresample=192000,volume={gain:.2f}dB,alimiter=limit={limit:.4f}:attack=3:release=60:level=disabled,"
            "aresample=48000")


def h264_args(gpu: bool, crf: int, preset: str = "slow", maxrate: str | None = None) -> list[str]:
    """H.264 encoder args. --gpu uses NVIDIA NVENC (Windows/Linux with NVIDIA driver)."""
    if gpu:
        a = ["-c:v", "h264_nvenc", "-preset", "p6", "-tune", "hq", "-rc", "vbr", "-cq", str(crf + 2), "-b:v", "0"]
    else:
        a = ["-c:v", "libx264", "-preset", preset, "-crf", str(crf)]
    if maxrate:
        a += ["-maxrate", maxrate, "-bufsize", str(int(maxrate.rstrip("Mk")) * 2) + maxrate[-1]]
    return a + ["-pix_fmt", "yuv420p", "-profile:v", "high", "-movflags", "+faststart"]


def ass_color(hex_rgb: str, alpha: int = 0) -> str:
    h = hex_rgb.lstrip("#")
    return f"&H{alpha:02X}{h[4:6]}{h[2:4]}{h[0:2]}".upper()


def ff_escape(path: Path) -> str:
    """Escape a path for use inside an FFmpeg filter argument (works on Windows too)."""
    return str(path).replace("\\", "/").replace(":", r"\:").replace("'", r"\'")

# ---------------------------------------------------------------------------
# commands
# ---------------------------------------------------------------------------

def cmd_probe(a):
    info = probe(a.input)
    v = vstream(info)
    fmt = info["format"]
    report = {
        "file": str(a.input),
        "duration_s": round(float(fmt["duration"]), 2),
        "size_mb": round(int(fmt["size"]) / 1e6, 2),
        "bitrate_kbps": round(int(fmt.get("bit_rate", 0)) / 1000),
        "video": f'{v["codec_name"]} {v["width"]}x{v["height"]} @ {fps_of(v):.2f} fps, {v.get("pix_fmt")}',
        "audio": next((f'{s["codec_name"]} {s.get("sample_rate")} Hz {s.get("channels")}ch'
                       for s in info["streams"] if s["codec_type"] == "audio"), "none"),
    }
    if has_audio(info):
        res = subprocess.run([tool("ffmpeg"), "-hide_banner", "-nostats", "-i", str(a.input), "-af", "ebur128", "-f", "null", "-"],
                             text=True, capture_output=True, encoding="utf-8", errors="replace")
        m = re.findall(r"I:\s+(-?[\d.]+) LUFS", res.stderr)
        report["loudness_lufs"] = float(m[-1]) if m else None
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return report


def cmd_web(a):
    """Website delivery: MP4 H.264 + WebM VP9 + poster. --mute for background/hero loops."""
    info = probe(a.input)
    v = vstream(info)
    h = min(a.height, v["height"]) if v["height"] < v["width"] else min(a.height * 16 // 9, v["height"])
    scale = f"scale=-2:{h}:flags=lanczos" if v["height"] <= v["width"] else f"scale={min(a.height, v['width'])}:-2:flags=lanczos"
    vf = f"{scale},fps={min(30, round(fps_of(v)))}"
    audio = ["-an"] if a.mute or not has_audio(info) else ["-c:a", "aac", "-b:a", "128k", "-ac", "2"]
    tag = f"-web{a.height}"
    mp4 = out_path(a.input, a.out, tag, ".mp4")
    ffmpeg("-i", str(a.input), "-vf", vf, *h264_args(a.gpu, a.crf, maxrate=a.maxrate), *audio, str(mp4))
    webm = out_path(a.input, a.out, tag, ".webm")
    audio_webm = ["-an"] if a.mute or not has_audio(info) else ["-c:a", "libopus", "-b:a", "96k"]
    ffmpeg("-i", str(a.input), "-vf", vf, "-c:v", "libvpx-vp9", "-crf", str(a.crf + 10), "-b:v", "0",
           "-row-mt", "1", "-deadline", "good", "-cpu-used", "2", *audio_webm, str(webm))
    poster = out_path(a.input, a.out, f"{tag}-poster", ".webp")
    ffmpeg("-ss", str(a.poster_at), "-i", str(a.input), "-frames:v", "1", "-vf", scale, "-quality", "82", str(poster))
    for f in (mp4, webm, poster):
        print(f"[studio] -> {f}  ({f.stat().st_size/1e6:.2f} MB)")
    print(f"""
[studio] HTML snippet:
<video autoplay muted loop playsinline preload="metadata" poster="{poster.name}">
  <source src="{webm.name}" type="video/webm">
  <source src="{mp4.name}" type="video/mp4">
</video>""")


def cmd_social(a):
    """Reels/TikTok/Shorts: 1080x1920 H.264 high, 30 fps, AAC 48 kHz, -14 LUFS, <= 60 s by default."""
    info = probe(a.input)
    w, h = (1080, 1920) if a.ratio == "9:16" else (1080, 1080) if a.ratio == "1:1" else (1080, 1350) if a.ratio == "4:5" else (1920, 1080)
    vf = f"scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h},fps=30,setsar=1"
    dst = out_path(a.input, a.out, f"-{a.ratio.replace(':', 'x')}-social", ".mp4")
    audio = (["-af", loudnorm_2pass(a.input), "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2"]
             if has_audio(info) else ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-shortest", "-c:a", "aac"])
    ffmpeg("-i", str(a.input), *(["-t", str(a.max_seconds)] if a.max_seconds else []), "-vf", vf,
           *h264_args(a.gpu, 18, maxrate="12M"), "-r", "30", *audio, str(dst))
    print(f"[studio] -> {dst}")


def cmd_reframe(a):
    """Make vertical (or square) versions from horizontal footage."""
    info = probe(a.input)
    v = vstream(info)
    W, H = (1080, 1920) if a.ratio == "9:16" else (1080, 1080) if a.ratio == "1:1" else (1080, 1350)
    crops = {
        "center": "(iw-ow)/2",
        "left": "iw*0.08",
        "right": "iw-ow-iw*0.08",
        "pan": "(iw-ow)*t/{d}".format(d=max(float(info['format']['duration']), 1)),
    }
    for mode in a.modes:
        if mode == "blur":
            fc = (f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=40:2,eq=brightness=-0.06[bg];"
                  f"[0:v]scale={W}:-2:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,setsar=1[v]")
            args = ["-filter_complex", fc, "-map", "[v]", "-map", "0:a?"]
        else:
            vf = (f"scale=-2:{H}:flags=lanczos,crop={W}:{H}:{crops[mode]}:0,setsar=1")
            args = ["-vf", vf]
        dst = out_path(a.input, a.out, f"-{a.ratio.replace(':', 'x')}-{mode}", ".mp4")
        ffmpeg("-i", str(a.input), *args, *h264_args(a.gpu, 18), "-c:a", "aac", "-b:a", "192k", str(dst))
        print(f"[studio] -> {dst}")


def detect_scenes(path: Path, threshold: float, min_len: float):
    """Hard cuts: AdaptiveDetector. If it finds almost nothing (footage built with
    fades/dissolves, e.g. slideshows), fall back to HistogramDetector, which catches fades."""
    from scenedetect import AdaptiveDetector, HistogramDetector, detect
    fps = fps_of(vstream(probe(path)))
    msl = max(1, int(min_len * fps))
    scenes = detect(str(path), AdaptiveDetector(adaptive_threshold=threshold, min_scene_len=msl))
    if len(scenes) < 2:
        print("[studio] few hard cuts found; retrying with HistogramDetector (fades)")
        scenes = detect(str(path), HistogramDetector(min_scene_len=msl))
    return scenes


def cmd_scenes(a):
    scenes = detect_scenes(a.input, a.threshold, a.min_seconds)
    out_dir = (a.out or ROOT / "renders") / f"{a.input.stem}-scenes"
    out_dir.mkdir(parents=True, exist_ok=True)
    rows = []
    for i, (s, e) in enumerate(scenes, 1):
        mid = (s.seconds + e.seconds) / 2
        thumb = out_dir / f"scene-{i:03d}.jpg"
        ffmpeg("-ss", f"{mid:.3f}", "-i", str(a.input), "-frames:v", "1", "-vf", "scale=480:-2", "-q:v", "3", str(thumb))
        rows.append({"scene": i, "start": round(s.seconds, 3), "end": round(e.seconds, 3),
                     "duration": round(e.seconds - s.seconds, 3), "thumbnail": thumb.name})
    with open(out_dir / "scenes.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]) if rows else ["scene"])
        w.writeheader()
        w.writerows(rows)
    print(f"[studio] {len(rows)} scenes -> {out_dir/'scenes.csv'}")
    return rows


def score_frame(path: Path, t: float) -> float:
    """Visual quality score: sharpness (Laplacian variance) x exposure balance."""
    import cv2
    import numpy as np
    cap = cv2.VideoCapture(str(path))
    cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000)
    ok, frame = cap.read()
    cap.release()
    if not ok:
        return 0.0
    g = cv2.cvtColor(cv2.resize(frame, (480, 270)), cv2.COLOR_BGR2GRAY)
    sharp = cv2.Laplacian(g, cv2.CV_64F).var()
    mean = float(np.mean(g)) / 255
    exposure = 1 - abs(mean - 0.5) * 1.6
    return math.log1p(sharp) * max(exposure, 0.05)


def cmd_highlights(a):
    """Pick the best-looking scenes (sharp, well exposed) and cut a short reel in story order."""
    scenes = detect_scenes(a.input, a.threshold, 1.0)
    if not scenes:
        dur = float(probe(a.input)["format"]["duration"])
        scenes_s = [(t, min(t + 3, dur)) for t in range(0, int(dur), 3)]
    else:
        scenes_s = [(s.seconds, e.seconds) for s, e in scenes]
    scored = []
    for s, e in scenes_s:
        mid = (s + e) / 2
        sc = sum(score_frame(a.input, t) for t in (s + (e - s) * 0.25, mid, s + (e - s) * 0.75)) / 3
        scored.append((sc, s, e))
    scored.sort(reverse=True)
    picked, total = [], 0.0
    for sc, s, e in scored:
        take = min(e - s, a.clip_seconds)
        if take < 0.8:
            continue
        start = s + max(0, ((e - s) - take) / 2)
        picked.append((start, take))
        total += take
        if total >= a.seconds:
            break
    picked.sort()
    print(f"[studio] picked {len(picked)} clips, {total:.1f}s")
    info = probe(a.input)
    W, H = (1080, 1920) if a.ratio == "9:16" else (1920, 1080) if a.ratio == "16:9" else (1080, 1080)
    parts, labels = [], []
    for i, (st, d) in enumerate(picked):
        parts.append(f"[0:v]trim=start={st:.3f}:duration={d:.3f},setpts=PTS-STARTPTS,"
                     f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps=30,setsar=1[v{i}]")
        if has_audio(info):
            parts.append(f"[0:a]atrim=start={st:.3f}:duration={d:.3f},asetpts=PTS-STARTPTS[a{i}]")
            labels.append(f"[v{i}][a{i}]")
        else:
            labels.append(f"[v{i}]")
    n = len(picked)
    if has_audio(info):
        fc = ";".join(parts) + f";{''.join(labels)}concat=n={n}:v=1:a=1[v][a]"
        maps = ["-map", "[v]", "-map", "[a]", "-c:a", "aac", "-b:a", "192k"]
    else:
        fc = ";".join(parts) + f";{''.join(labels)}concat=n={n}:v=1:a=0[v]"
        maps = ["-map", "[v]"]
    dst = out_path(a.input, a.out, f"-highlights-{a.ratio.replace(':', 'x')}", ".mp4")
    ffmpeg("-i", str(a.input), "-filter_complex", fc, *maps, *h264_args(a.gpu, 18), str(dst))
    print(f"[studio] -> {dst}")


def cmd_silence(a):
    dst = out_path(a.input, a.out, "-nosilence", ".mp4")
    run([tool("auto-editor"), str(a.input), "--edit", f"audio:threshold={a.threshold}",
         "--margin", a.margin, "-o", str(dst), "--no-open"])
    print(f"[studio] -> {dst}")


def fmt_ts(t: float, sep: str = ",") -> str:
    h, rem = divmod(t, 3600)
    m, s = divmod(rem, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d}{sep}{int(round((s % 1) * 1000)):03d}"


def cmd_transcribe(a):
    from faster_whisper import WhisperModel
    device = "cuda" if a.gpu else "cpu"
    compute = "float16" if a.gpu else "int8"
    model = WhisperModel(a.model, device=device, compute_type=compute, download_root=str(MODELS_DIR / "whisper"))
    # Decode with FFmpeg (16 kHz mono float32) instead of PyAV: works with any
    # container FFmpeg understands and avoids PyAV version conflicts.
    import numpy as np
    pcm = subprocess.run([tool("ffmpeg"), "-nostdin", "-v", "error", "-i", str(a.input), "-vn", "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    audio = np.frombuffer(pcm, dtype=np.float32)
    segments, info = model.transcribe(audio, language=a.language, vad_filter=True, word_timestamps=True, beam_size=5,
                                      initial_prompt=a.vocabulary or None)
    segs = list(segments)
    print(f"[studio] language={info.language} ({info.language_probability:.2f}), {len(segs)} segments")
    words = [{"start": w.start, "end": w.end, "word": w.word} for s in segs for w in (s.words or [])]
    # Re-chunk into short social-style captions (max N words / 2.5 s)
    chunks, cur = [], []
    for w in words:
        if cur and (len(cur) >= a.words_per_caption or w["end"] - cur[0]["start"] > 2.5 or cur[-1]["word"].rstrip().endswith((".", "?", ","))):
            chunks.append(cur)
            cur = []
        cur.append(w)
    if cur:
        chunks.append(cur)
    out_dir = a.out or ROOT / "renders"
    out_dir.mkdir(parents=True, exist_ok=True)
    srt = out_dir / f"{a.input.stem}.srt"
    vtt = out_dir / f"{a.input.stem}.vtt"
    with open(srt, "w", encoding="utf-8") as fs, open(vtt, "w", encoding="utf-8") as fv:
        fv.write("WEBVTT\n\n")
        for i, c in enumerate(chunks, 1):
            text = "".join(w["word"] for w in c).strip()
            fs.write(f"{i}\n{fmt_ts(c[0]['start'])} --> {fmt_ts(c[-1]['end'])}\n{text}\n\n")
            fv.write(f"{fmt_ts(c[0]['start'], '.')} --> {fmt_ts(c[-1]['end'], '.')}\n{text}\n\n")
    (out_dir / f"{a.input.stem}.words.json").write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"[studio] -> {srt}\n[studio] -> {vtt}")
    return srt


def srt_to_ass(srt: Path, ass: Path, width: int, height: int, uppercase: bool = False) -> None:
    """Write an ASS file in real pixel coordinates (PlayRes = video size) with the brand style.
    Vertical: large text above the Reels/TikTok UI. Horizontal: classic lower third."""
    vertical = height > width
    size = round(height * (0.042 if vertical else 0.05))
    margin_v = round(height * (0.24 if vertical else 0.07))
    margin_h = round(width * 0.08)
    outline = max(2, round(size * 0.08))
    style = (f"Style: Brand,Montserrat,{size},{ass_color(COLORS['marfil'])},{ass_color(COLORS['marfil'])},"
             f"{ass_color(COLORS['carbon'], 0x10)},{ass_color(COLORS['carbon'], 0x70)},-1,0,0,0,100,100,1,0,1,"
             f"{outline},{max(1, outline // 2)},2,{margin_h},{margin_h},{margin_v},1")
    blocks = re.split(r"\n\s*\n", srt.read_text(encoding="utf-8").strip())
    events = []
    for blk in blocks:
        lines = blk.strip().splitlines()
        if len(lines) < 3 or "-->" not in lines[1]:
            continue
        t0, t1 = [x.strip().replace(",", ".")[:-1] for x in lines[1].split("-->")]
        to_ass = lambda t: t[1:] if t.startswith("0") else t  # 00:00:01.23 -> 0:00:01.23
        text = "\\N".join(lines[2:])
        if uppercase:
            text = text.upper()
        events.append(f"Dialogue: 0,{to_ass(t0)},{to_ass(t1)},Brand,,0,0,0,,{{\\fad(80,60)}}{text}")
    ass.write_text("\n".join([
        "[Script Info]", "ScriptType: v4.00+", f"PlayResX: {width}", f"PlayResY: {height}",
        "WrapStyle: 0", "ScaledBorderAndShadow: yes", "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, "
        "Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, "
        "MarginR, MarginV, Encoding",
        style, "", "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
        *events, ""]), encoding="utf-8")


def cmd_burn(a):
    """Burn subtitles with the brand style (fonts from brand/fonts, no system install needed)."""
    v = vstream(probe(a.input))
    subs = Path(a.subs)
    if subs.suffix.lower() == ".srt":
        ass = out_path(a.input, a.out, "-subs", ".ass")
        srt_to_ass(subs, ass, v["width"], v["height"], uppercase=a.uppercase)
        subs = ass
    dst = out_path(a.input, a.out, "-subtitled", ".mp4")
    vf = f"ass='{ff_escape(subs)}':fontsdir='{ff_escape(FONTS_DIR)}'"
    ffmpeg("-i", str(a.input), "-vf", vf, *h264_args(a.gpu, 18), "-c:a", "copy", str(dst))
    print(f"[studio] -> {dst}")


def cmd_clean_audio(a):
    """Voice cleanup: high-pass, FFT denoise, gentle compression, broadcast loudness."""
    info = probe(a.input)
    af = (f"highpass=f=80,afftdn=nr={a.strength}:nf=-25,"
          "acompressor=threshold=-20dB:ratio=3:attack=10:release=200,loudnorm=I=-16:TP=-1.5:LRA=11")
    ext = a.input.suffix if "streams" in info and any(s["codec_type"] == "video" for s in info["streams"]) else ".m4a"
    dst = out_path(a.input, a.out, "-cleanaudio", ext)
    vcopy = ["-c:v", "copy"] if ext != ".m4a" else ["-vn"]
    ffmpeg("-i", str(a.input), "-af", af, *vcopy, "-c:a", "aac", "-b:a", "192k", str(dst))
    print(f"[studio] -> {dst}")


def cmd_mix(a):
    """Music bed under the video; if the video has voice, the music ducks under it."""
    info = probe(a.input)
    dur = float(info["format"]["duration"])
    fade_out = max(0, dur - a.fade)
    music = (f"[1:a]aloop=loop=-1:size=2e9,atrim=0:{dur:.3f},volume={a.music_db}dB,"
             f"afade=t=in:d={a.fade},afade=t=out:st={fade_out:.3f}:d={a.fade}[m]")
    if has_audio(info) and not a.replace:
        fc = (f"{music};[0:a]asplit=2[voice][sc];[m][sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[duck];"
              f"[voice][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]")
    else:
        fc = f"{music};[m]loudnorm=I=-14:TP=-1.5[a]"
    dst = out_path(a.input, a.out, "-music", ".mp4")
    ffmpeg("-i", str(a.input), "-i", str(a.music), "-filter_complex", fc, "-map", "0:v", "-map", "[a]",
           "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", str(dst))
    print(f"[studio] -> {dst}")


def cmd_photos(a):
    """Enhance and export photos for web. Never touches the originals."""
    from PIL import Image, ImageEnhance, ImageFilter, ImageOps
    import numpy as np
    files = [p for p in (a.input.iterdir() if a.input.is_dir() else [a.input])
             if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".heic", ".tif", ".tiff"}]
    out_dir = a.out or ROOT / "exports" / "photos"
    out_dir.mkdir(parents=True, exist_ok=True)
    for p in sorted(files):
        im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
        if a.upscale and max(im.size) < a.max_size:
            im = upscale(im, a.max_size)
        if a.enhance:
            arr = np.asarray(im).astype(np.float32)
            # gentle gray-world white balance (30% strength keeps the warm look)
            means = arr.reshape(-1, 3).mean(0)
            gain = 1 + 0.3 * (means.mean() / np.maximum(means, 1) - 1)
            arr = np.clip(arr * gain, 0, 255)
            im = Image.fromarray(arr.astype(np.uint8))
            im = ImageOps.autocontrast(im, cutoff=0.5, preserve_tone=True)
            im = ImageEnhance.Brightness(im).enhance(a.brightness)
            im = ImageEnhance.Color(im).enhance(1.05)
            im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
        for size in a.sizes:
            cp = im.copy()
            cp.thumbnail((size, size), Image.LANCZOS)
            dst = out_dir / f"{p.stem}-{size}.{a.format}"
            kw = {"quality": a.quality, "method": 6} if a.format == "webp" else {"quality": a.quality, "optimize": True, "progressive": True}
            cp.save(dst, **kw)
            print(f"[studio] -> {dst} {cp.size} {dst.stat().st_size/1024:.0f} KB")


def upscale(im, target: int):
    """Real-ESRGAN (ncnn-vulkan, uses the GPU) when installed; otherwise high-quality Lanczos."""
    from PIL import Image, ImageFilter
    exe = shutil.which("realesrgan-ncnn-vulkan")
    if exe:
        import tempfile
        with tempfile.TemporaryDirectory() as td:
            src, dst = Path(td) / "in.png", Path(td) / "out.png"
            im.save(src)
            run([exe, "-i", str(src), "-o", str(dst), "-n", "realesrgan-x4plus", "-s", "4"])
            up = Image.open(dst).convert("RGB")
    else:
        print("[studio] realesrgan-ncnn-vulkan not installed: using Lanczos (no AI detail recovery)")
        f = target / max(im.size)
        up = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.5, 50, 2))
    up.thumbnail((target, target), Image.LANCZOS)
    return up


def cmd_cover(a):
    """Cover / thumbnail: photo + marron-tierra overlay + wrapped Playfair title,
    optional uppercase Montserrat kicker and the ivory logo (brand rules from BRANDING.md)."""
    from PIL import Image, ImageDraw, ImageFont, ImageOps
    W, H = {"16:9": (1280, 720), "9:16": (1080, 1920), "1:1": (1080, 1080), "4:5": (1080, 1350)}[a.ratio]
    im = ImageOps.fit(ImageOps.exif_transpose(Image.open(a.input)).convert("RGB"), (W, H), Image.LANCZOS)
    hexrgb = lambda h: tuple(int(h.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4))
    overlay = Image.new("RGB", (W, H), hexrgb(COLORS["marron-tierra"]))
    im = Image.blend(im, overlay, a.overlay)
    d = ImageDraw.Draw(im)
    unit = min(W, H)
    title_font = ImageFont.truetype(str(FONTS_DIR / "PlayfairDisplay-Regular.ttf"), round(unit * (0.095 if H > W else 0.085)))
    label_font = ImageFont.truetype(str(FONTS_DIR / "Montserrat-SemiBold.ttf"), round(unit * 0.03))
    ivory = hexrgb(COLORS["marfil"])
    # wrap title to 82% width, balanced line breaks
    words, lines, cur = a.title.split(), [], ""
    for w in words:
        test = f"{cur} {w}".strip()
        if d.textlength(test, font=title_font) <= W * 0.82 or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    lh = title_font.size * 1.15
    block_h = lh * len(lines)
    y = (H - block_h) / 2 + (unit * 0.04 if a.kicker else 0)
    if a.kicker:
        k = a.kicker.upper()
        spacing = label_font.size * 0.12
        kw = sum(d.textlength(c, font=label_font) + spacing for c in k) - spacing
        x = (W - kw) / 2
        ky = y - label_font.size * 2.4
        for c in k:  # manual letter-spacing (0.12em)
            d.text((x, ky), c, font=label_font, fill=ivory)
            x += d.textlength(c, font=label_font) + spacing
    for ln in lines:
        d.text(((W - d.textlength(ln, font=title_font)) / 2, y), ln, font=title_font, fill=ivory)
        y += lh
    if a.logo:
        logo = Image.open(ROOT / "brand" / "logo-marfil.webp").convert("RGBA")
        lw = round(unit * 0.22)
        logo = logo.resize((lw, round(logo.height * lw / logo.width)), Image.LANCZOS)
        im.paste(logo, ((W - lw) // 2, round(H - logo.height - unit * (0.22 if H > W else 0.06))), logo)
    dst = out_path(a.input, a.out, f"-cover-{a.ratio.replace(':', 'x')}", ".jpg")
    im.save(dst, quality=90, optimize=True, progressive=True)
    print(f"[studio] -> {dst}")


SPECS = {
    "reels": {"w": 1080, "h": 1920, "max_s": 180, "lufs": (-16, -12)},
    "tiktok": {"w": 1080, "h": 1920, "max_s": 600, "lufs": (-16, -12)},
    "shorts": {"w": 1080, "h": 1920, "max_s": 180, "lufs": (-16, -12)},
    "feed": {"w": 1080, "h": 1080, "max_s": 90, "lufs": (-16, -12)},
    "web": {"w": None, "h": None, "max_s": None, "max_mb": 12},
}


def cmd_qa(a):
    rep = cmd_probe(a)
    info = probe(a.input)
    v = vstream(info)
    spec = SPECS[a.target]
    checks = []
    if spec.get("w"):
        checks.append(("resolution", (v["width"], v["height"]) == (spec["w"], spec["h"]), f'{v["width"]}x{v["height"]}'))
    checks.append(("codec h264/vp9", v["codec_name"] in ("h264", "vp9", "av1"), v["codec_name"]))
    checks.append(("pixel format yuv420p", v.get("pix_fmt") == "yuv420p", v.get("pix_fmt")))
    if spec.get("max_s"):
        checks.append(("duration", rep["duration_s"] <= spec["max_s"], f'{rep["duration_s"]}s'))
    if spec.get("max_mb"):
        checks.append(("file size", rep["size_mb"] <= spec["max_mb"], f'{rep["size_mb"]} MB'))
    if "lufs" in spec and rep.get("loudness_lufs") is not None:
        lo, hi = spec["lufs"]
        checks.append(("loudness", lo <= rep["loudness_lufs"] <= hi, f'{rep["loudness_lufs"]} LUFS'))
    if a.input.suffix == ".mp4":
        head = a.input.read_bytes()[:200_000]
        checks.append(("faststart (moov first)", head.find(b"moov") != -1 and (head.find(b"mdat") == -1 or head.find(b"moov") < head.find(b"mdat")), ""))
    # black / frozen frames
    res = subprocess.run([tool("ffmpeg"), "-hide_banner", "-i", str(a.input), "-vf", "blackdetect=d=0.5:pix_th=0.08", "-an", "-f", "null", "-"],
                         text=True, capture_output=True, encoding="utf-8", errors="replace")
    blacks = re.findall(r"black_start:([\d.]+)", res.stderr)
    checks.append(("no black gaps > 0.5s", not blacks, ", ".join(blacks)))
    ok = True
    for name, passed, detail in checks:
        ok &= bool(passed)
        print(f"  [{'PASS' if passed else 'FAIL'}] {name} {detail}")
    print("[studio] QA", "PASSED" if ok else "has issues")
    return ok

# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)

    def add(name, fn, help_):
        sp = sub.add_parser(name, help=help_)
        sp.add_argument("input", type=Path)
        sp.add_argument("-o", "--out", type=Path, help="output folder (default: exports/ or renders/)")
        sp.set_defaults(fn=fn)
        return sp

    add("probe", cmd_probe, "technical report")
    sp = add("web", cmd_web, "optimize for website")
    sp.add_argument("--height", type=int, default=1080)
    sp.add_argument("--crf", type=int, default=23)
    sp.add_argument("--maxrate", default="5M")
    sp.add_argument("--mute", action="store_true", help="drop audio (hero/background loops)")
    sp.add_argument("--poster-at", type=float, default=1.0)
    sp.add_argument("--gpu", action="store_true", help="NVIDIA NVENC encoding")
    sp = add("social", cmd_social, "export for Reels/TikTok/Shorts")
    sp.add_argument("--ratio", default="9:16", choices=["9:16", "1:1", "4:5", "16:9"])
    sp.add_argument("--max-seconds", type=float, default=None)
    sp.add_argument("--gpu", action="store_true")
    sp = add("reframe", cmd_reframe, "horizontal -> vertical versions")
    sp.add_argument("--ratio", default="9:16", choices=["9:16", "1:1", "4:5"])
    sp.add_argument("--modes", nargs="+", default=["center", "pan", "blur"], choices=["center", "left", "right", "pan", "blur"])
    sp.add_argument("--gpu", action="store_true")
    sp = add("scenes", cmd_scenes, "scene detection")
    sp.add_argument("--threshold", type=float, default=3.0)
    sp.add_argument("--min-seconds", type=float, default=0.6)
    sp = add("highlights", cmd_highlights, "best-moments reel")
    sp.add_argument("--seconds", type=float, default=20)
    sp.add_argument("--clip-seconds", type=float, default=2.5)
    sp.add_argument("--ratio", default="9:16", choices=["9:16", "16:9", "1:1"])
    sp.add_argument("--threshold", type=float, default=3.0)
    sp.add_argument("--gpu", action="store_true")
    sp = add("silence", cmd_silence, "remove silences (auto-editor)")
    sp.add_argument("--threshold", default="4%")
    sp.add_argument("--margin", default="0.2s")
    sp = add("transcribe", cmd_transcribe, "speech to subtitles")
    sp.add_argument("--model", default="small", help="tiny|base|small|medium|large-v3 (GPU recommended for medium+)")
    sp.add_argument("--language", default=None, help="es, en... (auto if omitted)")
    sp.add_argument("--words-per-caption", type=int, default=5)
    sp.add_argument("--vocabulary", default=VOCABULARY, help="names/places to spell correctly ('' to disable)")
    sp.add_argument("--gpu", action="store_true", help="CUDA (needs NVIDIA + cuBLAS/cuDNN 9)")
    sp = add("burn", cmd_burn, "burn branded subtitles")
    sp.add_argument("--subs", type=Path, required=True, help=".srt (styled automatically) or .ass")
    sp.add_argument("--uppercase", action="store_true")
    sp.add_argument("--gpu", action="store_true")
    sp = add("clean-audio", cmd_clean_audio, "denoise + normalize")
    sp.add_argument("--strength", type=int, default=12, help="noise reduction dB (6-30)")
    sp = add("mix", cmd_mix, "add music with ducking")
    sp.add_argument("--music", type=Path, required=True)
    sp.add_argument("--music-db", type=float, default=-14)
    sp.add_argument("--fade", type=float, default=1.5)
    sp.add_argument("--replace", action="store_true", help="ignore original audio")
    sp = add("photos", cmd_photos, "enhance/optimize photos")
    sp.add_argument("--sizes", type=int, nargs="+", default=[1920, 1080, 640])
    sp.add_argument("--format", default="webp", choices=["webp", "jpg"])
    sp.add_argument("--quality", type=int, default=80)
    sp.add_argument("--no-enhance", dest="enhance", action="store_false")
    sp.add_argument("--brightness", type=float, default=1.03)
    sp.add_argument("--upscale", action="store_true")
    sp.add_argument("--max-size", type=int, default=2560)
    sp = add("cover", cmd_cover, "thumbnail / cover")
    sp.add_argument("--title", required=True)
    sp.add_argument("--kicker", default="Casa Pardo · Miraflores", help="small uppercase line ('' to hide)")
    sp.add_argument("--ratio", default="16:9", choices=["16:9", "9:16", "1:1", "4:5"])
    sp.add_argument("--overlay", type=float, default=0.55, help="marron-tierra overlay 0-1 (brand: 0.55-0.65)")
    sp.add_argument("--no-logo", dest="logo", action="store_false")
    sp = add("qa", cmd_qa, "check export against platform specs")
    sp.add_argument("--target", default="reels", choices=list(SPECS))

    a = p.parse_args(argv)
    a.fn(a)


if __name__ == "__main__":
    main()
