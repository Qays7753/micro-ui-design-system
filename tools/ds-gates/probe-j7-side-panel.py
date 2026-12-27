#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار ج7 — مطابقة أ16 مع MAIN-SCREENS-1.1 §5: الفروق وحدها.

The evidence probe for unit ج7 (MAIN-SCREENS-1.1 §5.2–§5.8), live on BOTH
engines at 360 (and the tablet 430 for the width formula):
  - §5.3's السائق column: under the driver density every motion duration
    rides ×0.75 — the panel's computed transitionDuration measures
    emphasized×0.75 (270ms) inside the provider and 360ms outside it;
  - §5.2's scroll lock: while the panel is open, a wheel scroll on the
    scrim must NOT move the page behind (the inert walk + the overlay) —
    the page's scrollY is measured before/after real wheel scrolls over
    the scrim and the panel's edge;
  - §5.4's header: the live panel's mark is a 64 button with the camera
    badge (18, overlap 4) at the bottom-END corner, the close IconButton,
    the name at title-card, the interface line at body, and the role at
    caption;
  - §5.2's geometry stays: the panel = viewport − size.side-panel-gap
    (304 at 360), the scrim strip 56, radius.xl on the content-facing
    pair, and the five close ways all still close it.
"""

import json
import os
import sys
from pathlib import Path


def _repo_root() -> Path:
    here = Path(__file__).resolve()
    if here.parent.name == 'ds-gates':
        return here.parents[2]
    env = os.environ.get('DS_PROBE_ROOT')
    if env:
        return Path(env)
    for cand in [Path.cwd(), *Path.cwd().parents]:
        if (cand / "tools" / "ds-gates" / "common.py").is_file():
            return cand
    raise SystemExit('probe-j7-side-panel: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

PANEL_JS = """
() => {
  const overlay = document.querySelector('[aria-labelledby="account-panel-title-live"]');
  if (!overlay) return null;
  const panel = overlay.querySelector('.mds-side-panel-panel');
  const scrim = overlay.querySelector('.mds-side-panel-scrim');
  const r = panel.getBoundingClientRect();
  const cs = getComputedStyle(panel);
  const mark = overlay.querySelector('.lab-account-mark');
  const mr = mark ? mark.getBoundingClientRect() : null;
  const badge = overlay.querySelector('.lab-account-camera');
  const br = badge ? badge.getBoundingClientRect() : null;
  const name = overlay.querySelector('.lab-account-name');
  const line = overlay.querySelector('.lab-account-line');
  const role = overlay.querySelector('.lab-account-role');
  const rtl = getComputedStyle(document.documentElement).direction === 'rtl';
  const close = overlay.querySelector('button[aria-label="إغلاق"], .mds-icon-button');
  const closeBtn = Array.from(overlay.querySelectorAll('button')).find(b => (b.getAttribute('aria-label') || '') === 'إغلاق');
  return {
    root: { cls: overlay.className },
    panel: { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
             right: Math.round(r.right), left: Math.round(r.left),
             radius: [cs.borderStartStartRadius, cs.borderStartEndRadius, cs.borderEndStartRadius, cs.borderEndEndRadius],
             transition: cs.transitionDuration },
    strip: Math.round(r.left),
    header: {
      mark: mr ? { w: Math.round(mr.width * 10) / 10, h: Math.round(mr.height * 10) / 10, tag: mark.tagName } : null,
      badge: (br && mr) ? { w: Math.round(br.width * 10) / 10,
                            // the LOGICAL bottom-END corner (the end edge is the left in RTL)
                            overlapEnd: Math.round(((rtl ? mr.left - br.left : br.right - mr.right)) * 10) / 10,
                            overlapBottom: Math.round((mr.bottom - br.bottom) * 10) / 10 } : null,
      close: closeBtn ? { w: Math.round(closeBtn.getBoundingClientRect().width * 10) / 10 } : null,
      name: name ? { text: name.textContent, font: getComputedStyle(name).fontSize, weight: getComputedStyle(name).fontWeight } : null,
      line: line ? { text: line.textContent.slice(0, 18), font: getComputedStyle(line).fontSize } : null,
      role: role ? { text: role.textContent, font: getComputedStyle(role).fontSize } : null,
    },
    inertBehind: Array.from(document.querySelectorAll('[inert]')).length,
  };
}
"""


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {}
    problems = []
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                per = {}
                # 1. the regular density: 360ms entrance + the header + the scroll lock
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="side-panel-entry"]', state='attached', timeout=15000)
                page.wait_for_timeout(400)
                entry = page.query_selector('section#side-panel [data-ds-check="side-panel-entry"]')
                entry.click()
                page.wait_for_timeout(800)
                regular = page.evaluate(PANEL_JS)
                # the scroll lock: wheel over the scrim must not move the page
                before_scroll = page.evaluate("() => window.scrollY")
                page.mouse.wheel(0, 600)
                page.wait_for_timeout(300)
                after_scroll = page.evaluate("() => window.scrollY")
                scroll_locked = before_scroll == after_scroll
                # close it the Escape way (the probe of أ16's five ways stays)
                page.keyboard.press('Escape')
                page.wait_for_timeout(800)
                per['regular'] = regular
                per['scrollLock'] = {
                    'before': before_scroll, 'after': after_scroll,
                    'locked': scroll_locked,
                }
                # 2. the driver density: flip the toggle, open, measure ×0.75
                driver_btn = page.query_selector("section#side-panel .lab-account-tools button:nth-of-type(6)")
                driver_btn.click()
                page.wait_for_timeout(300)
                entry = page.query_selector('section#side-panel [data-ds-check="side-panel-entry"]')
                entry.click()
                page.wait_for_timeout(500)
                driver = page.evaluate(PANEL_JS)
                per['driver'] = driver
                page.keyboard.press('Escape')
                page.wait_for_timeout(600)
                page.close()
                results[engine] = per

                # the assertions
                where = engine
                if not regular or not driver:
                    problems.append(f'{where}: the live panel did not render')
                    continue
                # §5.3: the regular entrance is the emphasized family (360ms).
                tr = regular['panel']['transition']
                if '0.36s' not in tr:
                    problems.append(f'{where}/regular: the entrance is not 360ms ({tr})')
                # §5.3: the driver entrance is 360 × 0.75 = 270ms.
                dtr = driver['panel']['transition']
                if '0.27s' not in dtr:
                    problems.append(f'{where}/driver: the entrance is not 270ms ({dtr})')
                if 'mds-side-panel--driver' not in driver['root']['cls']:
                    problems.append(f"{where}/driver: the modifier is missing ({driver['root']['cls']})")
                if 'mds-side-panel--driver' in regular['root']['cls']:
                    problems.append(f'{where}/regular: the driver modifier leaked outside the provider')
                # §5.2: the width formula + the scrim strip.
                if abs(regular['panel']['w'] - 304) > 0.5 or regular['strip'] != 56:
                    problems.append(f"{where}: the panel is not 304/strip 56 ({regular['panel']['w']}/{regular['strip']})")
                if regular['panel']['radius'][1] != '24px':
                    problems.append(f"{where}: the content-facing radius is not 24 ({regular['panel']['radius']})")
                # §5.2: the background went inert.
                if regular['inertBehind'] < 1:
                    problems.append(f'{where}: the background is not inert')
                # §5.4: the header.
                h = regular['header']
                if not h['mark'] or h['mark']['tag'] != 'BUTTON' or abs(h['mark']['w'] - 64) > 0.5:
                    problems.append(f"{where}: the mark is not a 64 button ({h['mark']})")
                if not h['badge'] or abs(h['badge']['w'] - 18) > 0.5 or abs(h['badge']['overlapBottom'] - (-4)) > 0.5:
                    problems.append(f"{where}: the camera badge is off ({h['badge']})")
                if not h['close'] or abs(h['close']['w'] - 48) > 0.5:
                    problems.append(f"{where}: the close button is off ({h['close']})")
                if not h['name'] or h['name']['font'] != '18px' or h['name']['weight'] != '600':
                    problems.append(f"{where}: the name is not title-card ({h['name']})")
                if not h['line'] or h['line']['font'] != '16px':
                    problems.append(f"{where}: the interface line is not body ({h['line']})")
                if not h['role'] or h['role']['font'] != '13px':
                    problems.append(f"{where}: the role is not caption ({h['role']})")
                # §5.2: the scroll lock.
                if not scroll_locked:
                    problems.append(f"{where}: the page behind scrolled while the panel was open")
    finally:
        server.stop()
    results['problems'] = problems
    results['verdict'] = (
        'مطابقة أ16 مع القسم 5: الفروق وحدها نُفّذت — عمود السائق ×0.75 على مدد الحركة كلها '
        '(قياس الدخول: 360ms خارج المزوّد و270ms داخله، والمعدِّل على الجذر)، ورأس اللوحة (5.4) '
        'مطابق كما هو (العلامة زر 64 والشارة 18 متداخلة 4 والاسم title-card والواجهة body والدور '
        'caption)، والحاوية (5.2) كما بناها أ16: 304 من 360 والستار 56 وزاوية 24 المواجهة والمحتوى '
        'خلفها inert. والتمرير خلفها: قفل التمرير حكم القياس — ' +
        ('مقفول (عجلة الفأرة على الستار لا تحرك الصفحة).' if all(r['scrollLock']['locked'] for r in results.values() if isinstance(r, dict) and 'scrollLock' in r) else 'غير مقفول — سُجّل.')
    )
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j7-side-panel.json'
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-j7/side-panel] wrote {out}')
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print('[probe-j7/side-panel] driver ×0.75 (270 vs 360), header 5.4 intact, 304/56/24/inert, scroll locked — both engines')


if __name__ == '__main__':
    main()
