#!/usr/bin/env python3
"""
Property tour videos (Remotion template) from a folder of photos.

  1) Prepare a project (copies + resizes photos, writes a draft tour.json):
       python scripts/tour.py new casa-pardo-901 --photos path/to/photos

  2) Edit projects/casa-pardo-901/tour.json (order, labels, captions, hook, music).
     Preview live (optional):  cd templates/remotion && npx remotion studio

  3) Render all formats + web/social exports + QA:
       python scripts/tour.py render casa-pardo-901 [--formats 16x9 9x16 1x1] [--gpu]
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import studio  # noqa: E402

ROOT = studio.ROOT
REMOTION = ROOT / "templates" / "remotion"
PUBLIC = REMOTION / "public"

LABELS = {  # filename keyword -> (label, caption) defaults in brand voice
    "sala": ("La sala", "Sofá amplio y Smart TV"),
    "cocina": ("La cocina", "Equipada para cocinar como en casa"),
    "comedor": ("El comedor", None),
    "habitacion": ("Dormitorio", "Descanso sereno"),
    "dormitorio": ("Dormitorio", "Descanso sereno"),
    "bano": ("Baño", None),
    "balcon": ("Balcón privado", None),
    "terraza": ("La terraza", None),
    "piscina": ("La azotea", "Piscina con vista al mar"),
    "gimnasio": ("Gimnasio", None),
    "trabajo": ("Coworking", None),
}


def cmd_new(a):
    from PIL import Image, ImageOps
    dst = PUBLIC / a.name
    dst.mkdir(parents=True, exist_ok=True)
    photos = sorted(p for p in a.photos.iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"})
    if not photos:
        sys.exit("no photos found")
    shots = []
    for p in photos:
        im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
        im.thumbnail((2400, 2400), Image.LANCZOS)  # enough for 4K-ish Ken Burns, light to render
        out = dst / f"{p.stem}.webp"
        im.save(out, quality=90, method=6)
        key = next((k for k in LABELS if k in p.stem.lower()), None)
        label, caption = LABELS.get(key, (None, None))
        shot = {"src": f"{a.name}/{out.name}", "seconds": 3.0 if caption else 2.2}
        if label:
            shot["label"] = label
        if caption:
            shot["caption"] = caption
        shots.append(shot)
    logo = ROOT / "brand" / "logo-marfil.webp"
    shutil.copy(logo, dst / logo.name)
    music = ROOT / "audio" / "music" / "ambient-demo.m4a"
    if music.exists():
        shutil.copy(music, dst / music.name)
    # Hook = most striking view (pool/terrace/balcony); end card = another view; rest = the tour.
    views = [s for s in shots if any(k in s["src"] for k in ("piscina", "terraza", "balcon", "vista"))]
    hook = views[0] if views else shots[0]
    end = views[-1] if len(views) > 1 else shots[-1]
    shots = [s for s in shots if s is not hook and s is not end] or shots
    tour = {
        "hook": {"src": hook["src"], "kicker": "Casa Pardo · Miraflores", "title": "Tu hogar en el corazón de Miraflores", "seconds": 2.6},
        "shots": shots[:12],
        "facts": ["2 dormitorios", "2 baños", "4 huéspedes"],
        "end": {"src": end["src"], "logo": f"{a.name}/logo-marfil.webp", "title": "Reserva tu estadía",
                "cta": "Reserva ahora", "address": "Miraflores, Lima", "seconds": 4},
        "music": f"{a.name}/{music.name}" if music.exists() else None,
        "musicVolume": 0.55,
    }
    pdir = ROOT / "projects" / a.name
    pdir.mkdir(parents=True, exist_ok=True)
    (pdir / "tour.json").write_text(json.dumps(tour, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[tour] {len(photos)} photos -> {dst}\n[tour] edit {pdir/'tour.json'} then run: python scripts/tour.py render {a.name}")


def cmd_render(a):
    props = ROOT / "projects" / a.name / "tour.json"
    if not props.exists():
        sys.exit(f"missing {props}")
    renders = ROOT / "renders" / a.name
    exports = ROOT / "exports" / a.name
    renders.mkdir(parents=True, exist_ok=True)
    npx = shutil.which("npx") or shutil.which("npx.cmd")
    for f in a.formats:
        master = renders / f"Tour-{f}-master.mp4"
        cmd = [npx, "remotion", "render", f"Tour-{f}", str(master), f"--props={props}",
               "--codec=h264", "--crf=16", "--audio-bitrate=192k", "--log=error"]
        print("[tour] $", " ".join(cmd))
        subprocess.run(cmd, cwd=REMOTION, check=True)
        g = ["--gpu"] if a.gpu else []
        if f == "16x9":
            studio.main(["web", str(master), "-o", str(exports / "web"), "--poster-at", "3", *g])
            studio.main(["web", str(master), "-o", str(exports / "web"), "--height", "720", "--crf", "24", "--poster-at", "3", *g])
            studio.main(["qa", str(exports / "web" / f"{master.stem}-web1080.mp4"), "--target", "web"])
        elif f == "9x16":
            studio.main(["social", str(master), "-o", str(exports / "social"), *g])
            studio.main(["qa", str(exports / "social" / f"{master.stem}-9x16-social.mp4"), "--target", "reels"])
        elif f == "1x1":
            studio.main(["social", str(master), "--ratio", "1:1", "-o", str(exports / "social"), *g])
            studio.main(["qa", str(exports / "social" / f"{master.stem}-1x1-social.mp4"), "--target", "feed"])
    print(f"[tour] done -> {exports}")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("new")
    n.add_argument("name")
    n.add_argument("--photos", type=Path, required=True)
    n.set_defaults(fn=cmd_new)
    r = sub.add_parser("render")
    r.add_argument("name")
    r.add_argument("--formats", nargs="+", default=["16x9", "9x16"], choices=["16x9", "9x16", "1x1"])
    r.add_argument("--gpu", action="store_true")
    r.set_defaults(fn=cmd_render)
    a = p.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()
