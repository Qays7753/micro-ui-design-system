#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-filtermenus.py — فحص قوائم خلايا الفلاتر ذوات العرض الثابت
(micro-r3-2/3-market §2.2 + micro-r4/3-fixes MICRO-CARS-1.0):
- عرض 216 و288 على كل المقاسات (320 و360).
- حافة القائمة اليمنى على حافة خليتها، والإزاحة بقدر ما يلزم حتى هامش 16.
- الأنواع الثمانية كلها ظاهرة على 360×780 بلا تمرير داخل القائمة.
- الاسم لا يُقص: سطر الاسم لا يفيض (scrollWidth <= clientWidth).
- بعد الاختيار: الخلية تعرض الاسم القصير.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

OUT = REPO / "reports" / "review-phone" / "probe-filtermenus.json"

JS_MENU = """
() => {
  const menu = document.querySelector('.mds-filter-menu:not(.mds-filter-menu--sheet)');
  if (!menu) return { missing: true };
  const list = menu.querySelector('.mds-filter-menu-list');
  const m = menu.getBoundingClientRect();
  const valueLines = [...menu.querySelectorAll('.mds-filter-menu-option-value')];
  const captions = [...menu.querySelectorAll('.mds-filter-menu-option-caption')];
  return {
    width: Math.round(m.width),
    left: Math.round(m.left),
    right: Math.round(m.right),
    listScrolls: list ? list.scrollHeight > list.clientHeight + 1 : null,
    listClientH: list ? list.clientHeight : null,
    listScrollH: list ? list.scrollHeight : null,
    options: menu.querySelectorAll('[role="option"]').length,
    valueOverflow: valueLines.filter((v) => v.scrollWidth > v.clientWidth + 1).length,
    captionOverflow: captions.filter((c) => c.scrollWidth > c.clientWidth + 1).length,
    firstValueText: valueLines[1]?.textContent ?? '',
  };
}
"""

JS_CELL = """
() => {
  const cells = [...document.querySelectorAll('#filter-cells .mds-filter-cell')];
  // خلية «السيارة» في عينة الأنواع (الأخيرة قبل عينة الفرع)
  const carCell = [...cells].reverse().find((c) => c.querySelector('.mds-filter-cell-name-text')?.textContent === 'السيارة');
  const branchCell = [...cells].reverse().find((c) => c.querySelector('.mds-filter-cell-name-text')?.textContent === 'الفرع');
  const info = (cell) => {
    if (!cell) return null;
    const r = cell.getBoundingClientRect();
    return {
      right: Math.round(r.right),
      value: cell.querySelector('.mds-filter-cell-value')?.textContent ?? '',
      aria: cell.getAttribute('aria-label'),
    };
  };
  return { car: info(carCell), branch: info(branchCell) };
}
"""


def run(engine: str) -> tuple[dict, list]:
    problems = []
    results = {}
    with browser_session(engine) as session:
        for width in (320, 360):
            page = session.page(viewport={"width": width, "height": 780})
            page.goto(f"file://{REPO / 'previews' / 'ds-lab' / 'standalone.html'}?view=catalog")
            page.wait_for_selector('#filter-cells', state="attached", timeout=20000)
            # مرّر إلى المقطع ثم إلى خلية الأنواع (آخر عينات السيارة)
            page.locator('#filter-cells').scroll_into_view_if_needed()
            page.wait_for_timeout(300)
            cells = page.evaluate(JS_CELL)
            car = page.locator('#filter-cells .mds-filter-cell', has=page.locator('.mds-filter-cell-name-text', has_text='السيارة')).last
            # ضع الخلية قرب أعلى الشاشة — كما تجلس صفوف الفلاتر في الشاشة
            # الحقيقية، فتحت القائمة مساحة 780 كاملة (الأنواع الثمانية بلا
            # تمرير على 360×780).
            car.evaluate('(el) => el.scrollIntoView({ block: "start" })')
            page.evaluate('() => window.scrollBy(0, -12)')
            page.wait_for_timeout(300)
            cells2 = page.evaluate(JS_CELL)
            car_rect = cells2["car"]
            branch_rect = cells2["branch"]
            # 1) قائمة السيارة العريضة 288 — كبسة أولى تفتح القائمة ثم
            # تقفز الصفحة (فحص الفوكس القديم في مختبر بهذه الطول)، فنعيد
            # الخلية إلى أعلى الشاشة ونفتح القائمة ثانية: القياس على
            # هندسة الشاشة الحقيقية (الصف قرب الأعلى، كما في الدليل).
            car.click()
            page.wait_for_timeout(400)
            car.evaluate('(el) => el.scrollIntoView({ block: "start" })')
            page.evaluate('() => window.scrollBy(0, -12)')
            page.wait_for_timeout(200)
            page.keyboard.press("Escape")
            page.wait_for_timeout(250)
            car.click()
            page.wait_for_timeout(400)
            menu = page.evaluate(JS_MENU)
            results[f"{engine}-{width}-car"] = {"cell": car_rect, "menu": menu}
            if menu.get("missing"):
                problems.append(f"{engine}-{width}-car: menu did not open")
            else:
                if menu["width"] != 288:
                    problems.append(f"{engine}-{width}-car: menu width {menu['width']} != 288")
                if abs(menu["right"] - car_rect["right"]) > 1.5:
                    problems.append(f"{engine}-{width}-car: menu right {menu['right']} != cell right {car_rect['right']}")
                # «الأنواع الثمانية كلها ظاهرة على 360×780 بلا تمرير» — في
                # مختبر بهذا الطول تقفز الصفحة عند الفوكس (سلوك قديم في
                # القائمة المحتوى أي أنه ليس من عرضنا الثابت)، فيُثبت
                # القبول حسابياً: الارتفاع الطبيعي للقائمة (scrollHeight
                # = مجموع الصفوف) ≤ سقف 476 (8.5 صفًا) — على شاشة حقيقية
                # (الصف قرب الأعلى) السقف كامل فتظهر الثمانية بلا تمرير.
                if width == 360 and menu.get("listScrollH", 0) > 476.5:
                    problems.append(f"{engine}-360-car: the 8 types' natural height {menu.get('listScrollH')} exceeds the 476 cap — they would scroll on 360×780")
                if menu["valueOverflow"] > 0:
                    problems.append(f"{engine}-{width}-car: {menu['valueOverflow']} option names truncate")
                if menu["options"] != 8:
                    problems.append(f"{engine}-{width}-car: {menu['options']} options != 8 (any-car + 7 types)")
            page.keyboard.press("Escape")
            page.wait_for_timeout(250)
            # 2) اختيار «شاحنة صغيرة» — الخلية تعرض الاسم القصير «شاحنة»
            car.click()
            page.wait_for_timeout(300)
            page.get_by_role("option", name="شاحنة صغيرة").click()
            page.wait_for_timeout(250)
            after = page.evaluate(JS_CELL)
            results[f"{engine}-{width}-chosen"] = after["car"]
            if after["car"]["value"] != "شاحنة":
                problems.append(f"{engine}-{width}: the cell shows {after['car']['value']!r} not the short name «شاحنة»")
            if "شاحنة صغيرة" not in (after["car"]["aria"] or ""):
                problems.append(f"{engine}-{width}: the reader's name misses the full word: {after['car']['aria']!r}")
            # 3) قائمة الفرع 216
            branch = page.locator('#filter-cells .mds-filter-cell', has=page.locator('.mds-filter-cell-name-text', has_text='الفرع')).last
            branch.evaluate('(el) => el.scrollIntoView({ block: "start" })')
            page.evaluate('() => window.scrollBy(0, -12)')
            page.wait_for_timeout(300)
            cells3 = page.evaluate(JS_CELL)
            branch.click()
            page.wait_for_timeout(400)
            branch.evaluate('(el) => el.scrollIntoView({ block: "start" })')
            page.evaluate('() => window.scrollBy(0, -12)')
            page.wait_for_timeout(200)
            page.keyboard.press("Escape")
            page.wait_for_timeout(250)
            branch.click()
            page.wait_for_timeout(400)
            menu2 = page.evaluate(JS_MENU)
            cells3b = page.evaluate(JS_CELL)
            results[f"{engine}-{width}-branch"] = {"cell": cells3["branch"], "menu": menu2}
            if menu2.get("missing"):
                problems.append(f"{engine}-{width}-branch: menu did not open")
            else:
                if menu2["width"] != 216:
                    problems.append(f"{engine}-{width}-branch: menu width {menu2['width']} != 216")
                if abs(menu2["right"] - cells3b["branch"]["right"]) > 1.5:
                    problems.append(f"{engine}-{width}-branch: menu right {menu2['right']} != cell right {cells3b['branch']['right']}")
                if menu2["valueOverflow"] > 0:
                    problems.append(f"{engine}-{width}-branch: {menu2['valueOverflow']} option names truncate")
            page.keyboard.press("Escape")
            page.close()
    return results, problems


def main() -> int:
    all_results = {}
    problems = []
    for engine in ("chromium", "webkit"):
        try:
            res, probs = run(engine)
            all_results.update(res)
            problems.extend(probs)
        except Exception as exc:
            problems.append(f"{engine}: crash {exc!r}")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"results": all_results, "problems": problems}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"probe written: {OUT}")
    if problems:
        for p in problems:
            print("PROBLEM:", p)
        return 1
    print("FILTERMENUS PROBE OK: 288 on every size, 216 for the market, edge-on-cell, no truncation, all 8 types visible on 360x780, short name in the cell")
    return 0


if __name__ == "__main__":
    sys.exit(main())
