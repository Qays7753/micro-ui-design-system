#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-1226-market-kit-evidence.py — أدلة الجزء 2 (أمر المالك 26/12):
«صور S12 وS13 وS14 بجانب بنائك على 360 و390».

لكل نموذج لوحة واحدة: صورة النموذج (إطار 360 من ملف design-kit نفسه)
بجانب البناء على 360 ثم على 390، بعناوين عربية تركّب في المتصفح نفسه
(التركيب بصفحة HTML مصغّرة تُصوَّر — لا خطوط PIL):
  - S12: أعلى الشاشة (المعرض والسعر والشرائح والعدّاد والمجموع).
  - S13: أسفل الشاشة (المورّد وكيف تشتري والوصف والشريط الثابت).
  - S14: حالات زرّي الاتصال الأربع من صفحة المختبر (market-kit-contact).

البناء من dist بالمفتاح مقلوباً محلياً (بناء قياس لا يُرفع)، مع
‎?detail=20944 ولمس حقيقي لاختيار الدور (Zman Greens — المالك).
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
from common import browser_session  # noqa: E402
import sim_server  # noqa: E402

OUT = REPO / "docs" / "design-system" / "reviews" / "market-kit"
OUT.mkdir(parents=True, exist_ok=True)

MODELS = REPO / "docs" / "design-system" / "design-kit" / "13-market" / "screens"
LAB = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"
DIST = str((REPO / "ds" / "sim" / "dist").resolve())


def open_build(pg, base, width):
    """يفتح البناء على عرض معيّن ويقود كالمستخدم: اختيار الدور (لمس
    حقيقي) فتبويب «السوق» فبلاطة «التغليف» فأول بطاقة — فتركب شاشة
    تفاصيل الإعلان من النموذج (‏?detail=20944 للعينة)."""
    pg.set_viewport_size({"width": width, "height": 780})
    pg.goto(f"{base}/?detail=20944", wait_until="load")
    pg.wait_for_timeout(1000)
    role = pg.query_selector("text=Zman Greens")
    if role is not None:
        role.tap(timeout=6000)
        pg.wait_for_timeout(1200)
    tab = pg.query_selector("[role=tab] >> text=السوق")
    if tab is not None:
        tab.tap(timeout=6000)
        pg.wait_for_timeout(900)
    tile = pg.query_selector("text=التغليف")
    if tile is not None:
        tile.tap(timeout=6000)
        pg.wait_for_timeout(900)
    pg.wait_for_selector(".mds-listing-card", timeout=8000)
    pg.query_selector(".mds-listing-card").tap(timeout=6000)
    pg.wait_for_selector('[data-sim-screen-body="marketListing-kit"]', timeout=8000)
    pg.wait_for_timeout(600)


def shot_bytes(pg, selector=None):
    if selector:
        el = pg.query_selector(selector)
        return el.screenshot()
    return pg.screenshot()


def compose(pg, items, out_name):
    """صفحة تركيب مصغّرة: عنوان فوق كل صورة، على أرضية بيضاء."""
    imgs = []
    for label, png in items:
        p = OUT / f"part-{len(imgs)}-{out_name}.png"
        p.write_bytes(png)
        imgs.append((label, p.name))
    cards = "".join(
        f"<figure><figcaption>{label}</figcaption><img src='{name}'></figure>"
        for label, name in imgs
    )
    html = f"""<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
    <style>
      body {{ margin:0; background:#fff; display:flex; gap:12px; padding:12px; font:600 14px/1.6 sans-serif; }}
      figure {{ margin:0; }}
      figcaption {{ color:#101719; padding:4px 2px; }}
      img {{ display:block; max-height:780px; border:1px solid #D5DCE0; }}
    </style></head><body>{cards}</body></html>"""
    (OUT / f"board-{out_name}.html").write_text(html, encoding="utf-8")
    pg.goto((OUT / f"board-{out_name}.html").resolve().as_uri(), wait_until="load")
    pg.wait_for_timeout(700)
    full = pg.screenshot(full_page=True)
    (OUT / f"{out_name}.png").write_bytes(full)
    print("كُتبت اللوحة:", OUT / f"{out_name}.png")


def main():
    server = sim_server.serve(DIST, 5077)
    base = "http://127.0.0.1:5077/micro-ui-design-system"
    try:
        with browser_session("chromium") as session:
            pg = session.page(viewport={"width": 360, "height": 780})

            # ── النماذج ──
            pg.goto((MODELS / "S12.html").resolve().as_uri(), wait_until="load")
            pg.wait_for_timeout(400)
            model12 = shot_bytes(pg, ".ph")
            pg.goto((MODELS / "S13.html").resolve().as_uri(), wait_until="load")
            pg.wait_for_timeout(400)
            model13 = shot_bytes(pg, ".ph")
            pg.goto((MODELS / "S14.html").resolve().as_uri(), wait_until="load")
            pg.wait_for_timeout(400)
            model14 = shot_bytes(pg, ".ph")

            # ── S12: أعلى الشاشة ──
            open_build(pg, base, 360)
            top360 = shot_bytes(pg)
            open_build(pg, base, 390)
            top390 = shot_bytes(pg)
            compose(pg, [
                ("S12 النموذج (إطار 360)", model12),
                ("البناء على 360", top360),
                ("البناء على 390", top390),
            ], "S12-side-by-side")

            # ── S13: أسفل الشاشة ──
            open_build(pg, base, 360)
            pg.evaluate("() => window.scrollTo(0, document.documentElement.scrollHeight)")
            pg.wait_for_timeout(600)
            bottom360 = shot_bytes(pg)
            open_build(pg, base, 390)
            pg.evaluate("() => window.scrollTo(0, document.documentElement.scrollHeight)")
            pg.wait_for_timeout(600)
            bottom390 = shot_bytes(pg)
            compose(pg, [
                ("S13 النموذج (كاملة)", model13),
                ("البناء على 360 (أسفلها)", bottom360),
                ("البناء على 390 (أسفلها)", bottom390),
            ], "S13-side-by-side")

            # ── S14: حالات الزرّين من المختبر ──
            pg.set_viewport_size({"width": 360, "height": 780})
            pg.goto(LAB, wait_until="load")
            pg.wait_for_timeout(1800)
            garden360 = shot_bytes(pg, '[data-ds-check="market-kit-contact"]')
            pg.set_viewport_size({"width": 390, "height": 780})
            pg.goto(LAB, wait_until="load")
            pg.wait_for_timeout(1800)
            garden390 = shot_bytes(pg, '[data-ds-check="market-kit-contact"]')
            compose(pg, [
                ("S14 النموذج (كل الحالات)", model14),
                ("المختبر على 360", garden360),
                ("المختبر على 390", garden390),
            ], "S14-side-by-side")
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
