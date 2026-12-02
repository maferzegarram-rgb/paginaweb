#!/usr/bin/env python3
"""
Non-destructive end-to-end test of the studio. Everything is written to
renders/selftest/ (safe to delete). Run:

    python scripts/selftest.py [--video path/to/clip.mp4] [--gpu]

Without --video it uses the demo master (renders/demo-casa-pardo/Tour-16x9-master.mp4)
and adds a synthetic Spanish narration (espeak-ng if installed) with pauses, so
that silence removal and transcription have something to work on.
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import studio  # noqa: E402

ROOT = studio.ROOT
OUT = ROOT / "renders" / "selftest"
NARRATION = [
    "Bienvenido a Casa Pardo, tu hogar en el corazón de Miraflores.",
    "La sala tiene un sofá amplio y Smart TV.",
    "La cocina está equipada y hay una mesa para cuatro.",
    "Desde la azotea verás el atardecer sobre el Pacífico.",
    "Reserva ahora tu estadía.",
]


def step(name):
    print(f"\n=== {name} ===")
    return time.time()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", type=Path, default=ROOT / "renders" / "demo-casa-pardo" / "Tour-16x9-master.mp4")
    ap.add_argument("--gpu", action="store_true")
    ap.add_argument("--model", default="small")
    a = ap.parse_args()
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    g = ["--gpu"] if a.gpu else []
    results = {}

    t = step("1. Import / build test clip with narration")
    raw = OUT / "raw.mp4"
    espeak = shutil.which("espeak-ng") or shutil.which("espeak")
    if espeak:
        wavs = []
        for i, line in enumerate(NARRATION):
            w = OUT / f"line{i}.wav"
            subprocess.run([espeak, "-v", "es", "-s", "150", "-w", str(w), line], check=True)
            wavs.append(w)
        # 2.2 s pauses between sentences -> something for silence removal
        inputs, labels = [], []
        for i, w in enumerate(wavs):
            inputs += ["-i", str(w)]
            labels.append(f"[{i}:a]aresample=48000,apad=pad_dur=2.2[s{i}]")
        fc = ";".join(labels) + ";" + "".join(f"[s{i}]" for i in range(len(wavs))) + f"concat=n={len(wavs)}:v=0:a=1[a]"
        studio.ffmpeg(*inputs, "-filter_complex", fc, "-map", "[a]", str(OUT / "narration.wav"))
        studio.ffmpeg("-i", str(a.video), "-i", str(OUT / "narration.wav"), "-map", "0:v", "-map", "1:a",
                      "-c:v", "copy", "-c:a", "aac", "-shortest", str(raw))
    else:
        print("espeak-ng not found: using the video's own audio")
        shutil.copy(a.video, raw)
    info = studio.cmd_probe(argparse.Namespace(input=raw))
    results["import"] = info["duration_s"] > 0
    print(f"({time.time()-t:.1f}s)")

    t = step("2. Scene detection (PySceneDetect)")
    scenes = studio.cmd_scenes(argparse.Namespace(input=raw, out=OUT, threshold=3.0, min_seconds=0.6))
    results["scenes"] = len(scenes) >= 3
    print(f"({time.time()-t:.1f}s)")

    t = step("3. Silence removal (auto-editor)")
    studio.main(["silence", str(raw), "-o", str(OUT)])
    nos = OUT / "raw-nosilence.mp4"
    d0, d1 = float(studio.probe(raw)["format"]["duration"]), float(studio.probe(nos)["format"]["duration"])
    print(f"duration {d0:.1f}s -> {d1:.1f}s")
    results["silence_removal"] = d1 < d0
    print(f"({time.time()-t:.1f}s)")

    t = step("4. Transcription (faster-whisper)")
    srt = studio.cmd_transcribe(argparse.Namespace(input=raw, out=OUT, model=a.model, language="es",
                                                   words_per_caption=5, gpu=a.gpu,
                                                   vocabulary=studio.VOCABULARY))
    text = srt.read_text(encoding="utf-8")
    print(text[:500])
    results["transcription"] = sum(w in text.lower() for w in ("casa pardo", "miraflores", "sala", "cocina", "reserva")) >= 4
    print(f"({time.time()-t:.1f}s)")

    t = step("5. Subtitles burned in (brand style)")
    studio.main(["burn", str(raw), "--subs", str(srt), "-o", str(OUT), *g])
    sub = OUT / "raw-subtitled.mp4"
    results["subtitles"] = sub.exists()
    print(f"({time.time()-t:.1f}s)")

    t = step("6. Editing: highlights reel 9:16 + reframe + music")
    studio.main(["highlights", str(sub), "--seconds", "12", "--ratio", "9:16", "-o", str(OUT), *g])
    studio.main(["reframe", str(raw), "--modes", "center", "blur", "-o", str(OUT), *g])
    studio.main(["clean-audio", str(raw), "-o", str(OUT)])
    music = ROOT / "audio" / "music" / "ambient-demo.m4a"
    studio.main(["mix", str(OUT / "raw-cleanaudio.mp4"), "--music", str(music), "-o", str(OUT)])
    results["editing"] = all((OUT / n).exists() for n in
                             ["raw-subtitled-highlights-9x16.mp4", "raw-9x16-center.mp4", "raw-9x16-blur.mp4", "raw-cleanaudio-music.mp4"])
    print(f"({time.time()-t:.1f}s)")

    t = step("7. MP4 render for social + quality check")
    studio.main(["social", str(OUT / "raw-cleanaudio-music.mp4"), "-o", str(OUT), *g])
    final = OUT / "raw-cleanaudio-music-9x16-social.mp4"
    results["quality_check"] = studio.cmd_qa(argparse.Namespace(input=final, target="reels"))
    print(f"({time.time()-t:.1f}s)")

    print("\n=== SUMMARY ===")
    for k, v in results.items():
        print(f"  [{'PASS' if v else 'FAIL'}] {k}")
    (OUT / "selftest-results.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
    sys.exit(0 if all(results.values()) else 1)


if __name__ == "__main__":
    main()
