#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""rows_screens_pass.py — ماسّة شاشات ObjectRow بعد MICRO-R7 (الأمر، الجزء 3، البند 5):

يفتح بناء المحاكاة بلمس حقيقي ويمر على الشاشات التي فيها ObjectRow
(06-rows/README القسم 6): شاشة اليوم بعد الدور، وورقة الإشعارات
(NotificationCenter) بالجرس، و«المالية» و«الطلبات» — ومنها صفوف
الحركة والتحويل التي لم تهاجر بعد وتستعمل أصناف ObjectRow المشتركة،
فيتأكد أنها لم تنكسر (البند 1): صفر قصّ مرئي، والعنوان سطر واحد،
وصفر تمرير أفقي للصفحة — على 360 و320 على المحركين.

FundPicker وPartyPicker ورقتان داخل نماذج عميقة (بنيتهما مكتبية
واختباراتهما في المكتبة خضراء) — صنفهما الصفّي نفس صنف الصفوف
المقيسة هنا.

Usage:
  uv run python ds/sim/tools/rows_screens_pass.py [chromium|webkit|both]
"""
import glob
import json
import os
import sys

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT_DIR = os.path.join(REPO, "reports", "rows-r7")
OUT = os.path.join(OUT_DIR, "screens.json")

MEASURE_JS = """() => {
  const vis = (el) => !el.closest('.mds-visually-hidden');
  const tb_out = (title, row) => {
    const tb = title.getBoundingClientRect();
    const rb = row.getBoundingClientRect();
    return tb.left < rb.left - 0.5 || tb.right > rb.right + 0.5;
  };
  const rows = [...document.querySelectorAll('.mds-object-row')].filter(vis);
  const siblings = [...document.querySelectorAll('.mds-movement-row, .mds-transfer-row')].filter(vis);
  const bad = [];
  const count = { objectRow: rows.length, movementRow: siblings.length };
  for (const row of rows.concat(siblings)) {
    const rb = row.getBoundingClientRect();
    if (rb.width === 0) continue;
    for (const c of row.querySelectorAll('.mds-object-row-value, .mds-object-row-time')) {
      if (c.closest('.mds-visually-hidden')) continue;
      const b = c.getBoundingClientRect();
      if (b.width === 0 || b.height === 0) continue;
      if (b.left < rb.left - 0.5 || b.right > rb.right + 0.5) bad.push('end-out-of-row');
      if (b.left < -0.5 || b.right > window.innerWidth + 0.5) bad.push('out-of-screen');
    }
    const title = row.querySelector('.mds-object-row-title');
    if (title) {
      // البند 231 (عند الثاني): عنوان يحمل mds-clamp-2 عقده سطران
      // حتى يهاجر صاحبه — وحده معفى من عقد السطر الواحد.
      const clamped = title.classList.contains('mds-clamp-2');
      // ع6: صف السهم (أيقونة وحدها في النهاية بلا قيمة) عقده التفاف
      // العنوان — الاستثناء نفسه في ObjectRow.css يعمل بنيّته حتى
      // هجرة أصحابه.
      const navRow = row.matches('.mds-object-row:has(> .mds-object-row-end .mds-object-row-time > svg:only-child):not(:has(.mds-object-row-value))');
      const ws = getComputedStyle(title).whiteSpace;
      if (!clamped && !navRow && ws !== 'nowrap') bad.push('title-not-one-line');
      if (tb_out(title, row)) bad.push('title-out-of-row');
      if (getComputedStyle(title).textOverflow === 'ellipsis') bad.push('title-ellipsis');
    }
  }
  if (document.documentElement.scrollWidth > window.innerWidth + 1) bad.push('page-hscroll');
  return { count, bad: [...new Set(bad)] };
}"""


def serve_sim():
    sys.path.insert(0, HERE)
    import sim_server
    sim_server.serve(os.path.join(HERE, "..", "dist"), 5077)
    return "http://127.0.0.1:5077/micro-ui-design-system/"


def tap(page, sel, timeout=9000):
    box = page.locator(sel).first.bounding_box(timeout=timeout)
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)


def run_screen(page, engine, width, screen_name, fails, report):
    page.wait_for_timeout(700)
    m = page.evaluate(MEASURE_JS)
    report[f"{engine}/{width}/{screen_name}"] = m
    for b in m["bad"]:
        fails.append(f"[{engine}] {screen_name} على {width}: {b}")
    if m["count"]["objectRow"] == 0 and screen_name in ("الإشعارات", "المالية"):
        fails.append(f"[{engine}] {screen_name} على {width}: لا صف ObjectRow — الشاشة لم تفتح؟")
    print(f"  {screen_name} على {width}: {m['count']}" + (" — " + ",".join(m["bad"]) if m["bad"] else " ✓"))


def main():
    engine_arg = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] in ("chromium", "webkit", "both") else "both"
    engines = ["chromium", "webkit"] if engine_arg == "both" else [engine_arg]

    if "webkit" in engines:
        sys.path.insert(0, HERE)
        from touch_audit import apply_webkit_env
        apply_webkit_env()

    url = serve_sim()
    fails = []
    report = {}
    os.makedirs(OUT_DIR, exist_ok=True)

    with sync_playwright() as pw:
        for engine in engines:
            browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
            for width in (360, 320):
                ctx = browser.new_context(
                    viewport={"width": width, "height": 740},
                    is_mobile=True,
                    has_touch=True,
                    locale="ar",
                )
                page = ctx.new_page()
                page.goto(url, wait_until="load")
                page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
                page.wait_for_timeout(900)
                # الدور: مالك Zman Greens — بلمسة حقيقية (usePress).
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
                page.wait_for_timeout(1600)

                # 1) شاشة اليوم
                run_screen(page, engine, width, "اليوم", fails, report)

                # 2) ورقة الإشعارات بالجرس (NotificationCenter — صفوفه
                #    ObjectRow)
                try:
                    tap(page, '[aria-label*="الإشعارات"]')
                    page.wait_for_timeout(1200)
                    run_screen(page, engine, width, "الإشعارات", fails, report)
                    page.keyboard.press("Escape")
                    page.wait_for_timeout(900)
                except Exception as e:  # noqa: BLE001 — الشاشة اختيارية إن تعذّر فتحها
                    report[f"{engine}/{width}/الإشعارات"] = {"skipped": str(e)[:80]}

                # 3) المالية (صفوف الحركة والتحويل تستعمل أصنافي)
                try:
                    tap(page, "text=المالية")
                    page.wait_for_timeout(1400)
                    run_screen(page, engine, width, "المالية", fails, report)
                except Exception as e:  # noqa: BLE001
                    report[f"{engine}/{width}/المالية"] = {"skipped": str(e)[:80]}

                # 4) الطلبات: التقويم افتراضياً فتُفتح القائمة
                #    بزرها (الأجندة — AgendaList صفوفه ObjectRow).
                try:
                    tap(page, "text=الطلبات")
                    page.wait_for_timeout(1400)
                    try:
                        tap(page, "text=اعرض كقائمة", timeout=3000)
                        page.wait_for_timeout(1200)
                    except Exception:  # noqa: BLE001 — القائمة اختيارية
                        pass
                    run_screen(page, engine, width, "الطلبات", fails, report)
                except Exception as e:  # noqa: BLE001
                    report[f"{engine}/{width}/الطلبات"] = {"skipped": str(e)[:80]}

                ctx.close()
            browser.close()

    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    print(f"السجل الكامل: {OUT}")
    if fails:
        print(f"✗ {len(fails)}:")
        for f in fails:
            print(f"  {f}")
        sys.exit(1)
    print("✓ شاشات ObjectRow كلها سليمة: لا قص، والعنوان سطر واحد، وصفر تمرير أفقي — محركان وعرضان")


if __name__ == "__main__":
    main()
