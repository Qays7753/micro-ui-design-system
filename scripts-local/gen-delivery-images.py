#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — DELIVERY-PHOTOS-R4 الجزء 2: توليد صور السائقين.

لكل سائق مستقبِل في BOOKING_DRIVERS صورة مولدة واحدة (D-1042 وD-1055)؛
والسائق الجديد D-1061 يبقى بلا صورة عمداً (حالة الحرف — الجرد 1.4).
المطالبة: شخصية خيالية بلا مشاهير ولا تشبيه بمعروف، بالغ بمظهر أردني
طبيعي، لباس عمل عادي، خلفية هادئة، إضاءة نهارية، نصفية من الصدر لأعلى
بالمركز تصلح لقص 4:5 و1:1 ومصغّر 44 من المركز، بلا نص ولا شعار ولا
لوحات أرقام.
الناتج: PNG في مجلد التجهيز، ثم التحويل webp أطول ضلع 800 ≤80KB في
ds/sim/public/delivery/ (convert-delivery-images.py).

Usage: setsid nohup .venv/bin/python scripts-local/gen-delivery-images.py \
         > logs/gen-delivery-images.log 2>&1 &
"""
import json
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
STAGING = Path("/home/z/my-project/delivery-img-staging")
OUT_DIR = REPO / "ds" / "sim" / "public" / "delivery"
LOG = REPO / "logs" / "gen-delivery-images-progress.json"

BASE = (
    "Professional portrait photograph of a fictional adult Jordanian man, "
    "{look}, plain quiet background, soft natural daylight, chest-up half "
    "portrait, head and shoulders centered in frame, looking at camera, "
    "photorealistic, high quality, detailed, not a real person, not a "
    "celebrity, no resemblance to any known person, no text, no writing, "
    "no logos, no brand marks, no readable license plates"
)

# (معرف السائق، المطالبة)
PLAN = [
    (
        "D-1042",
        "in his late 40s, warm confident smile, short dark hair with grey "
        "at the temples, neatly trimmed beard, wearing a plain navy work "
        "jacket over a light shirt, calm light-grey background",
    ),
    (
        "D-1055",
        "in his early 30s, calm friendly expression, short black hair, "
        "light stubble, wearing a plain olive-green work polo shirt, "
        "calm beige wall background",
    ),
]


def main():
    STAGING.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    log = []
    LOG.parent.mkdir(parents=True, exist_ok=True)
    if LOG.exists():
        try:
            log = json.loads(LOG.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            log = []
    done = {p["file"] for p in log}

    for did, look in PLAN:
        webp = f"{did}.webp"
        if webp in done:
            continue
        prompt = BASE.format(look=look)
        png = STAGING / f"{did}.png"
        t0 = time.time()
        r = subprocess.run(
            ["z-ai", "image", "-p", prompt, "-o", str(png), "-s", "1024x1024"],
            capture_output=True, text=True, timeout=180)
        entry = {"file": webp, "driver": did, "png": str(png),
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
