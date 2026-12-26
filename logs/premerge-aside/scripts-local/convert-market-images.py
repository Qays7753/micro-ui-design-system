#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 4: تحويل صور السوق إلى webp.

من مجلد التجهيز (PNG 1024) إلى ds/sim/public/market/‏{id}-{n}.webp:
أطول ضلع 800، وبجودة تنازلية حتى ≤80KB للصورة (تبدأ 80 ثم تنقص حتى 40).
المجموع الكلي مقيَّد بـ4MB — يفحصه السكربت ويطبع الحصيلة.
Usage: .venv/bin/python scripts-local/convert-market-images.py
"""
import sys
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parent.parent
STAGING = Path("/home/z/my-project/market-img-staging")
OUT = REPO / "ds" / "sim" / "public" / "market"
MAX_EDGE = 800
MAX_BYTES = 80 * 1024
TOTAL_LIMIT = 4 * 1024 * 1024


def convert(png: Path) -> tuple[Path, int, int]:
    webp = OUT / (png.stem + ".webp")
    img = Image.open(png).convert("RGB")
    img.thumbnail((MAX_EDGE, MAX_EDGE), Image.LANCZOS)
    for q in (80, 72, 64, 56, 48, 40, 36, 32, 28):
        img.save(webp, "WEBP", quality=q, method=6)
        size = webp.stat().st_size
        if size <= MAX_BYTES:
            return webp, size, img.size[0]
    return webp, size, img.size[0]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    pngs = sorted(p for p in STAGING.glob("*.png") if p.stem != "test-1024")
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
    print(f"— المجموع: {count} صورة، {total / 1024:.0f}KB "
          f"(الحد 4096KB)، أكبر صورة {worst // 1024}KB (الحد 80KB)")
    if total > TOTAL_LIMIT:
        print("فوق ميزانية المجموع!")
        sys.exit(1)


if __name__ == "__main__":
    main()
