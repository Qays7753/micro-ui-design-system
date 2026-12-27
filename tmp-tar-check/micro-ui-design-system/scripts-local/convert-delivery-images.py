#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — DELIVERY-PHOTOS-R4 الجزء 2: تحويل صور السائقين إلى webp.

من مجلد التجهيز (PNG 1024) إلى ds/sim/public/delivery/{id}.webp:
أطول ضلع 800، وبجودة تنازلية حتى ≤80KB للصورة.
Usage: python3 scripts-local/convert-delivery-images.py
"""
import sys
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parent.parent
STAGING = Path("/home/z/my-project/delivery-img-staging")
OUT = REPO / "ds" / "sim" / "public" / "delivery"
MAX_EDGE = 800
MAX_BYTES = 80 * 1024


def convert(png: Path) -> tuple[Path, int, int]:
    webp = OUT / (png.stem + ".webp")
    img = Image.open(png).convert("RGB")
    img.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
    size = 0
    for q in (80, 72, 64, 56, 48, 40, 36, 32, 28):
        img.save(webp, "WEBP", quality=q, method=6)
        size = webp.stat().st_size
        if size <= MAX_BYTES:
            return webp, size, img.size[0]
    return webp, size, img.size[0]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    pngs = sorted(STAGING.glob("*.png"))
    total = 0
    worst = 0
    count = 0
    for png in pngs:
        webp, size, edge = convert(png)
        total += size
        worst = max(worst, size)
        count += 1
        flag = "" if size <= MAX_BYTES else "  ← فوق الحد!"
        print(f"{webp.name}: {size // 1024}KB ({edge}px){flag}")
    print(f"— المجموع: {count} صورة، {total / 1024:.0f}KB، "
          f"أكبر صورة {worst // 1024}KB (الحد 80KB)")
    if worst > MAX_BYTES:
        sys.exit(1)


if __name__ == "__main__":
    main()
