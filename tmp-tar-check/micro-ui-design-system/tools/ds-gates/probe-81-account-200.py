#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-81-account-200.py — DIAGNOSIS item 81 (the first agent's): the
account box in the sub bar's start slot at 200% font scale.
[القرار 72ب، 17/12/2026: RETIRED — مبدّل المشروع لا يظهر في الشريط
الفرعي لأي دور (مدخل لوحة الحساب في الشاشات الرئيسية وحدها)، فالنمط
الذي أثبته هذا المسبار (المربع في خانة البداية للفرعي) لم يعد موجوداً
في المنتج ولا في المختبر (صف sub-account صار زر رجوع وحده). يبقى
الملف سجلاً تاريخياً؛ لا بوابة تستدعيه.]

The catch (the part-13 tool's run on the supplier role, identity.fontScale
200): the switcher's 23.20 symbol-min (size.switcher-min-width 120) made
the box WIDER than the sub bar's start slot (the back button + the squeezed
slot), the box overflowed under the center name (flex:1, painted after it)
and elementsFromPoint at the box's center answered name → center → box, so
the touch never reached the box and the panel never opened.

The fix (the owner's both halves — ContextBar AND ProjectSwitcher are the
first agent's): the start slot floors the switcher at the TOUCH minimum
(23.20's own narrow column: «في المساحة الضيقة الاسم يُقص بـ…»), the name
and the role line ellipsize one line, and the box fits its slot at any
scale. The lab's ContextBar garden now carries the settings sub-bar row
(data-ds-check="context-bar-sub-account") — this probe measures it on BOTH
engines:

  1. at 100% AND 200%: the box's rect fits inside its start slot's rect;
  2. at 200%: elementsFromPoint at the box's own center answers a chain
     that reaches the box (no foreign cover above it);
  3. the touch OPENS the panel at 200%: the press lands (pointer events
     received), the SidePanel mounts, the box reports the expanded state.
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import ROOT, LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
(rowSel) => {
  const row = document.querySelector(rowSel);
  if (!row) return null;
  const start = row.querySelector('.mds-context-bar-start');
  const box = row.querySelector('.mds-context-bar-start .mds-project-switcher');
  const center = row.querySelector('.mds-context-bar-center');
  if (!start || !box || !center) return {missing: true};
  const r = (el) => { const b = el.getBoundingClientRect();
    return {x: b.x, y: b.y, w: b.width, h: b.height}; };
  const boxRect = r(box);
  const cx = boxRect.x + boxRect.w / 2, cy = boxRect.y + boxRect.h / 2;
  const chain = (document.elementsFromPoint(cx, cy) || []).slice(0, 5)
    .map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]);
  return {
    start: r(start), box: boxRect, center: r(center),
    boxInSlot: boxRect.x >= start.getBoundingClientRect().x - 0.5
      && boxRect.x + boxRect.w <= start.getBoundingClientRect().x + start.getBoundingClientRect().width + 0.5,
    hitChainAtBoxCenter: chain,
    chainHitsBox: (document.elementsFromPoint(cx, cy) || []).includes(box),
    boxCenter: {x: cx, y: cy},
    minTouch: parseFloat(getComputedStyle(document.documentElement)
      .getPropertyValue('--mds-size-touch-min')) || 48,
  };
}
"""


def run_engine(engine, url):
    problems = []
    with browser_session(engine) as session:
        page = session.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        # the catalog view (the standalone defaults to the compose single-screen):
        page.goto(url + '/standalone.html?view=catalog&tools=1', wait_until='domcontentloaded', timeout=45000)
        row_sel = "[data-ds-check='context-bar-sub-account']"
        page.wait_for_selector(row_sel, timeout=30000)
        # the row sits deep in the catalog (the side-panel section) — bring
        # it on screen before any rect/point work.
        page.locator(row_sel).scroll_into_view_if_needed()
        page.wait_for_timeout(500)
        at100 = page.evaluate(MEASURE_JS, row_sel)
        page.evaluate(
            "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
            ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }")
        page.wait_for_timeout(600)
        page.locator(row_sel).scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        at200 = page.evaluate(MEASURE_JS, row_sel)

        for scale, data in (('100', at100), ('200', at200)):
            if not data or data.get('missing'):
                problems.append(f'{engine}@{scale}%: the sub-bar row not found')
                continue
            if not data['boxInSlot']:
                problems.append(
                    f"{engine}@{scale}%: the box overflows its start slot "
                    f"(box {data['box']['w']}px vs slot {data['start']['w']}px)")
            if not data['chainHitsBox']:
                problems.append(
                    f"{engine}@{scale}%: elementsFromPoint at the box center misses "
                    f"the box — chain {data['hitChainAtBoxCenter']}")
            if data['box']['w'] < data['minTouch'] - 0.5:
                problems.append(
                    f"{engine}@{scale}%: the box {data['box']['w']}px fell under the touch "
                    f"minimum {data['minTouch']}px")

        # the touch OPENS the panel at 200%: a REAL press on the box center.
        if at200 and not at200.get('missing'):
            box_center = at200['boxCenter']
            page.mouse.click(box_center['x'], box_center['y'])
            page.wait_for_timeout(700)
            opened = page.evaluate(
                "() => { const box = document.querySelector(\"[data-ds-check='context-bar-sub-account']"
                " .mds-project-switcher\");"
                " const panel = document.querySelector('.mds-side-panel');"
                " return {expanded: box ? box.getAttribute('aria-expanded') : null,"
                " panelMounted: !!panel}; }")
            if not opened['panelMounted'] or opened['expanded'] != 'true':
                problems.append(
                    f"{engine}@200%: the box press did not open the panel "
                    f"(expanded={opened['expanded']}, panel={opened['panelMounted']})")
    return {'engine': engine, 'at100': at100, 'at200': at200, 'problems': problems,
            'ok': not problems}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out', default=str(ROOT / 'reports' / 'ds-standard' / 'probe-81-account-200.json'))
    args = parser.parse_args()
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start()
    try:
        results = [run_engine(e, url) for e in ('chromium', 'webkit')]
        ok = all(r['ok'] for r in results)
        Path(args.out).write_text(
            json.dumps({'check': '81 — the sub-bar account box at 200%', 'results': results,
                        'ok': ok}, ensure_ascii=False, indent=1), encoding='utf-8')
        print(json.dumps({'check': '81', 'ok': ok,
                          'problems': [p for r in results for p in r['problems']]},
                         ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == '__main__':
    main()
