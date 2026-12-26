#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""extract_models.py — استخراج قياسات كل عنصر ظاهر من نماذج 2-start
(390×844) و2-start-short (360×640) إلى JSON لاستعماله في أداة
الفحص المقارن (دليل المطابقة ±2px).
الاستعمال: uv run python tools/model_extract.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
KIT = ROOT / "docs/design-system/design-kit"
OUT = ROOT / "ds/sim/tools/models.json"


def parse(p: Path):
    """قس كل عنصر ظاهر في النموذج: بنية مبسطة بالوسوم والأسلوب."""
    html = p.read_text(encoding="utf-8")
    # شجرة مسطحة: (tag, class/data, style-dict, text)
    items = []
    # الشاشة نفسها
    m = re.search(r'<div role="region"[^>]*aria-label="([^"]*)"[^>]*style="([^"]*)"', html)
    region = {"label": m.group(1), "style": dictify(m.group(2))} if m else None
    # العناصر ذات data-mds
    for tag_m in re.finditer(r'<(\w+)([^>]*?)>', html):
        attrs = tag_m.group(2)
        style_m = re.search(r'style="([^"]*)"', attrs)
        dmds_m = re.search(r'data-mds="([^"]*)"', attrs)
        cls_m = re.search(r'class="([^"]*)"', attrs)
        aria_m = re.search(r'aria-label="([^"]*)"', attrs)
        if not (style_m or dmds_m or cls_m):
            continue
        tag = tag_m.group(1)
        # نص العنصر: حتى أول وسم إغلاق لنفس المستوى — مبسّط:
        close = html.find(f"</{tag}>", tag_m.end())
        inner = html[tag_m.end():close if close > 0 else tag_m.end() + 400]
        text_m = re.match(r"\s*([^<]{2,80})\s*$", inner[:90])
        items.append({
            "tag": tag,
            "mds": dmds_m.group(1) if dmds_m else None,
            "cls": cls_m.group(1) if cls_m else None,
            "aria": aria_m.group(1) if aria_m else None,
            "style": dictify(style_m.group(1)) if style_m else {},
            "text": text_m.group(1).strip() if text_m else None,
        })
    return {"region": region, "items": items[:80]}


def dictify(style: str):
    out = {}
    for part in style.split(";"):
        if ":" in part:
            k, v = part.split(":", 1)
            out[k.strip()] = v.strip()
    return out


def main():
    data = {}
    for kit_name, prefix in [("2-start", ""), ("2-start-short", "short-")]:
        d = KIT / kit_name / "screens"
        for f in sorted(d.glob("J*.html")):
            data[prefix + f.stem] = parse(f)
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"استُخرج {len(data)} نموذجًا إلى {OUT}")


main()
