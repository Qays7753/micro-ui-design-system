#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — DELIVERY-PHOTOS-R4 القرار 76 ب4: صور مركبات السائقين.

لكل سائق من أصحاب الصور (9، بلا D-1061) صورة مركبته بنوعه في البيانات،
وصورة ثانية بزاوية أخرى لثلاثة منهم. مركبة عمل نظيفة في مكان أردني
طبيعي (شارع/ساحة تحميل/مخزن)، إضاءة نهارية، بلا لوحة أرقام مقروءة ولا
شعارات ولا أسماء شركات ولا نص ولا أشخاص بوجوه ظاهرة.
الناتج: PNG 1152x864 (4:3) في مجلد التجهيز ثم webp أطول ضلع 800
(600x800؟ لا: 800x600) ≤80KB في ds/sim/public/delivery/vehicles/.

Usage: setsid nohup python3 scripts-local/gen-delivery-vehicles.py \
         > logs/gen-delivery-vehicles.log 2>&1 &
"""
import json
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
STAGING = Path("/home/z/my-project/delivery-img-staging/vehicles")
OUT_DIR = REPO / "ds" / "sim" / "public" / "delivery" / "vehicles"
LOG = REPO / "logs" / "gen-delivery-vehicles-progress.json"

BASE = (
    "Photograph of a clean {vehicle}, parked in {scene}, Jordan, soft "
    "daylight, no people, no faces, plain unmarked body, fictional "
    "generic unbranded vehicle design, completely smooth blank surfaces "
    "with no manufacturer badge or emblem anywhere, no license plate at "
    "all, empty plate holder, no text, no writing, no logos, no brand "
    "names, no company names, photorealistic, high quality, {view}"
)

EXTRA = (
    "Photograph of the same kind of clean {vehicle} seen {angle}, parked "
    "in {scene}, Jordan, soft daylight, no people, no faces, plain "
    "unmarked body, fictional generic unbranded vehicle design, "
    "completely smooth blank surfaces with no manufacturer badge or "
    "emblem anywhere, no license plate at all, empty plate holder, no "
    "text, no writing, no logos, no brand names, photorealistic, high "
    "quality"
)

# (الملف، المركبة، المشهد، الزاوية الاختيارية)
PLAN = [
    ("D-1042", "white single-cab pickup truck", "a quiet residential street in East Amman", None, "side view with the rear half of the truck toward camera"),
    ("D-1047", "silver single-cab pickup truck", "a wholesale warehouse loading yard", None, "strict rear view, tailgate toward camera, the front not visible at all"),
    ("D-1050", "white small panel van", "a street in Irbid near shops", None, "side three-quarter view from the rear"),
    ("D-1053", "white small box truck (dyna) with closed cargo box", "an industrial loading yard", None, "side three-quarter view from the rear"),
    ("D-1055", "light grey small panel van", "a calm street in Zarqa", None, "rear three-quarter view"),
    ("D-1058", "silver small hatchback car", "a street in Madaba town center", None, "strict rear view, hatch and taillights toward camera, the front not visible at all"),
    ("D-1064", "dark grey double-cab pickup truck", "a light industrial area in Sahab", None, "side view with the front turned away"),
    ("D-1068", "white high-roof cargo van", "a stone-walled town entrance in Karak", None, "side three-quarter view from the rear"),
    ("D-1072", "white small box truck (dyna)", "a warehouse yard in Wadi Al-Seer", None, "side three-quarter view from the rear"),
    # زوايا ثانية لثلاثة سائقين
    ("D-1042-2", "white single-cab pickup truck", "a quiet residential street in East Amman", "behind, loading bed facing camera", None),
    ("D-1055-2", "light grey small panel van", "a calm street in Zarqa", "from the rear, back doors toward camera, the front not visible at all", None),
    ("D-1053-2", "white small box truck (dyna)", "an industrial loading yard", "behind, closed cargo doors facing camera", None),
]


def main():
    STAGING.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    log = []
    if LOG.exists():
        try:
            log = json.loads(LOG.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            log = []
    done = {p["file"] for p in log}

    for did, vehicle, scene, angle, view in PLAN:
        webp = f"{did}.webp"
        if webp in done:
            continue
        prompt = (BASE if angle is None else EXTRA).format(vehicle=vehicle, scene=scene, angle=angle, view=view or "side three-quarter view")
        png = STAGING / f"{did}.png"
        t0 = time.time()
        r = subprocess.run(
            ["z-ai", "image", "-p", prompt, "-o", str(png), "-s", "1152x864"],
            capture_output=True, text=True, timeout=180)
        entry = {"file": webp, "driver": did.split("-")[0], "png": str(png),
                 "exit": r.returncode, "secs": round(time.time() - t0, 1),
                 "prompt": prompt}
        log.append(entry)
        LOG.write_text(json.dumps(log, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{'OK ' if r.returncode == 0 else 'ERR'} {did} ({entry['secs']}s)", flush=True)

    print(f"generation done: {len(log)} entries, "
          f"{sum(1 for e in log if e['exit'] == 0)} ok, "
          f"{sum(1 for e in log if e['exit'] != 0)} failed")


if __name__ == "__main__":
    sys.exit(main())
