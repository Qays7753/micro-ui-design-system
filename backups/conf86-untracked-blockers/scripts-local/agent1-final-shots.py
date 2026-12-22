#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""agent1-final-shots.py — ورقة لقطات الوكيل الأول النهائية (جولتا 78 و79).
صفحات المختبر للمكوّنات التي غيّرها الوكيل الأول:
Money (79ز) وTile (78ب/79أ) وFilterChips (§3/ف12/ف20) والقوائم بالخط
الرفيع (78ج) وMonthGrid (78ج) وMovementRow (78د).
360×780، المحركان، خطّا 100% و200%."""
import hashlib
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer, wait_lab_ready  # noqa: E402

LAB = REPO / "previews" / "ds-lab"
OUT = REPO / "reports" / "review-phone" / "agent1-final"
OUT.mkdir(parents=True, exist_ok=True)

# (اسم الملف، مرساة data-ds-check، عنوان عربي)
TARGETS = [
    ("money-79z-cases", "money-79z-grouped", "Money 79ز: ثلاث خانات وفاصل آلاف (المجمّعة والسالب والتسعة والصفر في حديقة واحدة)"),
    ("money-79z-negative", "money-79z-negative", "Money: السالب بإشارته الحقيقية وبلون ثانوي"),
    ("money-sizes", "money-lg", "Money: المقاسان lg وmd والوحدة"),
    ("tile-corners", "tile-auto-corners", "Tile 78ب: زوايا الشبكة الخارجية 28 والداخلية 8 (corner=auto)"),
    ("tile-content-height", "tile-height-content", "Tile 79أ: contentHeight يسقط الأرضية 152 (ف8)"),
    ("filter-chips-section3", "filter-chips-oneline", "FilterChips §3/ف20: السطر الواحد المتحرك بعقد الحافة"),
    ("filter-chips-kinds", "filter-chips-kinds", "FilterChips §3: الأنواع الثلاثة ورقاقة العدّاد (ف12)"),
    ("filter-chips-base", "filter-chips", "FilterChips: القاعدة والروابط (75و) والقائمة"),
    ("lists-hairline", "list-divider-78", "القوائم بالخط الرفيع 78ج: الفاصل بين الصفوف (لاسطر العلامات)"),
    ("lists-hairline-surface", "list-divider-78-surface", "القوائم بالخط الرفيع داخل سطح (78ج)"),
    ("month-grid", "month-grid", "MonthGrid 78ج: التقويم بفاصله الرفيع"),
    ("movement-row-78d", "movement-row-78d", "MovementRow 78د: التاريخ وحده (لا ساعة)"),
]

URL_PARAMS = "?view=catalog&tools=1"
rows = []

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        for font in (100, 200):
            page = session.page(viewport={"width": 360, "height": 780},
                                device_scale_factor=3)
            server = LocalServer(LAB)
            base = server.start()
            try:
                page.goto(base + "/standalone.html" + URL_PARAMS, wait_until="load")
                wait_lab_ready(page)
                page.evaluate("() => { window.scrollTo(0, 0); }")
                page.evaluate(
                    "() => { document.documentElement.style.fontSize = '%d%%'; }" % font)
                page.wait_for_timeout(1500)
                for name, anchor, title in TARGETS:
                    el = page.locator(f'[data-ds-check="{anchor}"]').first
                    try:
                        el.scroll_into_view_if_needed(timeout=5000)
                    except Exception:
                        continue
                    page.wait_for_timeout(450)
                    fname = f"{name}-{engine}-f{font // 100}.png"
                    try:
                        el.screenshot(path=str(OUT / fname), timeout=15000)
                        data = (OUT / fname).read_bytes()
                        md5 = hashlib.md5(data).hexdigest()[:10]
                        size = len(data)
                        ok = size > 2000
                    except Exception as e:
                        md5, size, ok = ("ERROR", 0, False)
                        print(f"SHOT-FAIL {fname}: {e}", flush=True)
                    rows.append({"file": fname, "engine": engine,
                                 "font": font, "anchor": anchor,
                                 "title": title, "md5": md5, "bytes": size})
                    print(f"{fname} md5={md5} {'OK' if ok else 'SUSPECT'}", flush=True)
            finally:
                server.stop()
                page.close()

(OUT / "shots.json").write_text(json.dumps(rows, ensure_ascii=False, indent=1),
                                encoding="utf-8")
print(f"total: {len(rows)} shots")
