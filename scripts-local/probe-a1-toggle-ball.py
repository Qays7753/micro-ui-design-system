#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a1-toggle-ball.py — عطل Toggle (1-تونغل §1، القرار 87: إصلاح العطل
وحده في 0.20.0): حين يكون مشغّلاً كانت الكرة تخرج من حافة الزر — المسافة في
translateX محسوبة بنسبة من عرض الكرة (16) لا من عرض الزر (52) فتصير سالبة.

الإصلاح: مسافة ثابتة من الرموز = 52 − 24 − 2×4 = 20 نحو النهاية الفيزيائية.

القياس الحي الذي طلبته المواصفة («يُضاف اختبار يقيس: الكرة داخل الزر في
الحالتين، وفي الاتجاهين») — بالمحركين وبعرضَي 360 و320 وخطي 100% و200%:
  - الكرة داخل الزر (rtl/ltr × on/off) على محرف ±0.5.
  - رحلة الكرة 20 بالضبط نحو النهاية (RTL يسار، LTR يمين).
  - فجوة النص↔الزر في Toggle = 12 (كانت صفراً بـspace-3 الذي لا وجود له).
  - فجوة الصندوق↔التسمية في Checkbox = 12.
  - SearchField: الحشوة الرأسية صفر (نمط الحقول — الحقل يملأ البالوعة
    52 ويوسّط نصه) وارتفاعه 52.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'

MEASURE_TOGGLE_JS = """() => {
  const root = document.querySelector('[data-ds-check="toggle"]');
  if (!root) return null;
  const track = root.querySelector('.mds-toggle-track');
  const thumb = root.querySelector('.mds-toggle-thumb');
  const tr = track.getBoundingClientRect();
  const thr = thumb.getBoundingClientRect();
  return {
    selected: root.classList.contains('mds-toggle--selected'),
    track: {l: tr.left, r: tr.right, t: tr.top, b: tr.bottom, w: tr.width, h: tr.height},
    thumb: {l: thr.left, r: thr.right, t: thr.top, b: thr.bottom, w: thr.width, h: thr.height,
            cx: (thr.left + thr.right) / 2, cy: (thr.top + thr.bottom) / 2},
  };
}"""

CLICK_TOGGLE_JS = """() => {
  const root = document.querySelector('[data-ds-check="toggle"]');
  if (!root) return false;
  const el = root.closest('button') || root;
  const r = el.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const opts = {bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch',
                clientX: x, clientY: y, button: 0, isPrimary: true};
  el.dispatchEvent(new PointerEvent('pointerdown', opts));
  el.dispatchEvent(new PointerEvent('pointerup', opts));
  el.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0}));
  return true;
}"""

GAPS_JS = """() => {
  const out = {};
  const t = document.querySelector('[data-ds-check="toggle"]');
  if (t) {
    const sw = t.querySelector('.mds-toggle-switch');
    const txt = t.querySelector('.mds-control-text') || t.querySelector('.mds-toggle-text');
    if (sw && txt) {
      const a = sw.getBoundingClientRect(), b = txt.getBoundingClientRect();
      out.toggleGap = Math.round(Math.abs(b.left - a.right) < Math.abs(a.left - b.right)
        ? b.left - a.right : a.left - b.right) || 0;
      const d1 = b.left - a.right, d2 = a.left - b.right;
      out.toggleGapRaw = Math.abs(Math.abs(d1) <= Math.abs(d2) ? d1 : d2);
    }
  }
  const c = document.querySelector('[data-ds-check="checkbox"]');
  if (c) {
    const box = c.querySelector('.mds-checkbox-box') || c.querySelector('[class*="box"]');
    const lbl = c.querySelector('.mds-control-text') || c.querySelector('label');
    if (box && lbl) {
      const a = box.getBoundingClientRect(), b = lbl.getBoundingClientRect();
      const c1 = b.left - a.right, c2 = a.left - b.right;
      out.checkboxGapRaw = Math.abs(Math.abs(c1) <= Math.abs(c2) ? c1 : c2);
    }
  }
  const sf = document.querySelector('[data-ds-check="search-field"]');
  if (sf) {
    const inp = sf.querySelector('.mds-search-field-input');
    if (inp) {
      const cs = getComputedStyle(inp);
      out.searchPadBlock = cs.paddingTop;
      out.searchHeight = sf.getBoundingClientRect().height;
    }
  }
  return out;
}"""


def inside(m, tol=0.6):
    if not m:
        return False
    t, th = m['track'], m['thumb']
    return (th['l'] >= t['l'] - tol and th['r'] <= t['r'] + tol
            and th['t'] >= t['t'] - tol and th['b'] <= t['b'] + tol)


def main():
    server = LocalServer(str(STANDALONE.parent))
    server.start()
    out = {}
    try:
        for engine in ('chromium', 'webkit'):
            engine_out = {}
            for width, scale in ((360, 100), (320, 200)):
                with browser_session(engine) as session:
                    page = session.page(viewport={'width': width, 'height': 780})
                    page.goto(server.url(STANDALONE.name) + '?view=catalog&tools=1',
                              wait_until='load', timeout=30000)
                    wait_lab_ready(page, timeout_ms=15000)
                    page.evaluate(
                        "(s) => { document.documentElement.style.fontSize = s === 200 ? '200%' : '100%'; }", scale)
                    page.wait_for_timeout(400)

                    # --- RTL (the document's default) ---
                    page.evaluate("() => { document.documentElement.setAttribute('dir', 'rtl'); }")
                    page.evaluate("() => void document.body.offsetHeight")
                    page.wait_for_timeout(500)
                    m0 = page.evaluate(MEASURE_TOGGLE_JS)
                    if m0 and m0['selected']:
                        page.evaluate(CLICK_TOGGLE_JS); page.wait_for_timeout(500)
                        m0 = page.evaluate(MEASURE_TOGGLE_JS)
                    off_rtl = m0
                    page.evaluate(CLICK_TOGGLE_JS); page.wait_for_timeout(500)
                    on_rtl = page.evaluate(MEASURE_TOGGLE_JS)

                    # --- LTR ---
                    page.evaluate("() => { document.documentElement.setAttribute('dir', 'ltr'); }")
                    # a style recalc nudge + a long wait: the dir flip both
                    # reflows the row AND transitions the thumb's transform
                    # (−20 to +20) — the rendered rect needs the full ride.
                    page.evaluate("() => void document.body.offsetHeight")
                    page.wait_for_timeout(500)
                    on_ltr = page.evaluate(MEASURE_TOGGLE_JS)
                    page.evaluate(CLICK_TOGGLE_JS); page.wait_for_timeout(500)
                    off_ltr = page.evaluate(MEASURE_TOGGLE_JS)

                    gaps = page.evaluate(GAPS_JS)
                    page.evaluate("() => { document.documentElement.setAttribute('dir', 'rtl'); }")
                    engine_out[f'{width}@{scale}'] = {
                        'off_rtl': off_rtl, 'on_rtl': on_rtl,
                        'on_ltr': on_ltr, 'off_ltr': off_ltr, 'gaps': gaps,
                    }
            out[engine] = engine_out
    finally:
        server.stop()

    ok = True
    lines = []
    for engine, combos in out.items():
        for key, m in combos.items():
            travel_rtl = (m['on_rtl']['thumb']['cx'] - m['off_rtl']['thumb']['cx']) if m['on_rtl'] and m['off_rtl'] else None
            travel_ltr = (m['on_ltr']['thumb']['cx'] - m['off_ltr']['thumb']['cx']) if m['on_ltr'] and m['off_ltr'] else None
            checks = {
                'RTL OFF: ball inside the button': inside(m['off_rtl']),
                'RTL ON: ball inside the button': inside(m['on_rtl']),
                'RTL ON: moved toward the LEFT end (travel −20)':
                    travel_rtl is not None and abs(travel_rtl + 20) < 0.6,
                'LTR ON: ball inside the button': inside(m['on_ltr']),
                'LTR OFF: ball inside the button': inside(m['off_ltr']),
                'LTR ON: moved toward the RIGHT end (travel +20)':
                    travel_ltr is not None and abs(travel_ltr - 20) < 0.6,
                'RTL: OFF rests at the START (right half)':
                    m['off_rtl'] and m['off_rtl']['thumb']['cx'] > (m['off_rtl']['track']['l'] + m['off_rtl']['track']['r']) / 2,
                'RTL: ON rests at the END (left half)':
                    m['on_rtl'] and m['on_rtl']['thumb']['cx'] < (m['on_rtl']['track']['l'] + m['on_rtl']['track']['r']) / 2,
                'toggle text→switch gap = 12 (space-12)':
                    m['gaps'].get('toggleGapRaw') is not None and abs(m['gaps']['toggleGapRaw'] - 12) < 0.6,
                'checkbox box→label gap = 12 (space-12)':
                    m['gaps'].get('checkboxGapRaw') is not None and abs(m['gaps']['checkboxGapRaw'] - 12) < 0.6,
                'search field: padding-block 0, height at the 52 floor':
                    m['gaps'].get('searchPadBlock') == '0px' and m['gaps'].get('searchHeight', 0) >= 51.4,
            }
            for name, passed in checks.items():
                lines.append(f"  {engine} {key} · {name}: {'PASS' if passed else 'FAIL'}"
                             + ('' if passed else f"  [rtl travel={travel_rtl}, ltr travel={travel_ltr}, gaps={m['gaps']}]"))
                ok = ok and passed
    print('\n'.join(lines))
    print('TOGGLE BALL FIX:', 'PASS' if ok else 'FAIL')
    (ROOT / 'tool-results').mkdir(exist_ok=True)
    (ROOT / 'tool-results' / 'probe-a1-toggle-ball.json').write_text(
        json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
