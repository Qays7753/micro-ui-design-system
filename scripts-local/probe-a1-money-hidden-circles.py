#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a1-money-hidden-circles.py — البند 192 (الوكيل الأول): دوائر المال
تصير رمادية (text-secondary) عند إخفاء المبالغ، وشكلها يبقى — في
MovementRow وTransferRow وBalanceRow وDebtCard وDebtSummary.

قياس حي على المختبر (previews/ds-lab/standalone.html) بالمحركين:
  - قبل الإخفاء: دائرة «لك» أخضر (14,117,80) و«عليك» بترولي (26,90,102)
    والتحويل تراكوتّا (217,119,87).
  - بعد ضغط مفتاح الإخفاء (مفتاح الأدوات نفسه): كل الدوائر
    text-secondary ‏(91,102,108) — والـSVG واحد بلا أي تغيير في بنية
    المسارات (الشكل كما هو: ممتلئة/مفرّغة/مركّبة).
  - المصفوفة: عرضا 360 و320 وخطا 100% و200% على المحركين.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'

SAMPLES_JS = """() => {
  const pick = (sel) => document.querySelector(sel);
  const one = (sel) => {
    const el = pick(sel);
    if (!el) return null;
    const cs = getComputedStyle(el);
    const svg = el.querySelector('svg');
    return {color: cs.color,
            shape: svg ? {paths: svg.querySelectorAll('path').length,
                          fills: Array.from(svg.querySelectorAll('g')).map(g => g.getAttribute('fill'))} : null};
  };
  return {
    movIn: one('.mds-movement-row--in .mds-movement-row-icon'),
    movOut: one('.mds-movement-row--out .mds-movement-row-icon'),
    transfer: one('.mds-transfer-row-icon'),
    balIn: one('.mds-balance-row--in .mds-balance-row-circle'),
    debtCardIn: one('.mds-debt-card-circle--in'),
    debtCardOut: one('.mds-debt-card-circle--out'),
    sumForYou: one('.mds-debt-summary-circle--for-you'),
    sumAgainst: one('.mds-debt-summary-circle--against-you'),
  };
}"""

TOGGLE_JS = """() => {
  const t = document.querySelector('[data-ds-check="amount-visibility-toggle"]');
  if (!t) return false;
  const r = t.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const opts = {bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch',
                clientX: x, clientY: y, button: 0, isPrimary: true};
  t.dispatchEvent(new PointerEvent('pointerdown', opts));
  t.dispatchEvent(new PointerEvent('pointerup', opts));
  t.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0}));
  return true;
}"""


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
                    shown = page.evaluate(SAMPLES_JS)
                    clicked = page.evaluate(TOGGLE_JS)
                    page.wait_for_timeout(600)
                    hidden = page.evaluate(SAMPLES_JS)
                    engine_out[f'{width}@{scale}'] = {'shown': shown, 'clicked': clicked, 'hidden': hidden}
            out[engine] = engine_out
    finally:
        server.stop()

    ok = True
    lines = []
    GREEN, PETROL, TERRA = 'rgb(14, 117, 80)', 'rgb(26, 90, 102)', 'rgb(217, 119, 87)'
    GRAY = 'rgb(91, 102, 108)'
    shown_expect = {
        'movIn': GREEN, 'movOut': PETROL, 'transfer': TERRA, 'balIn': GREEN,
        'debtCardIn': GREEN, 'debtCardOut': PETROL,
        'sumForYou': GREEN, 'sumAgainst': PETROL,
    }
    for engine, combos in out.items():
        for key, m in combos.items():
            if not m['clicked']:
                lines.append(f"  {engine} {key} · toggle found: FAIL")
                ok = False
                continue
            for name, expect_color in shown_expect.items():
                s, h = m['shown'].get(name), m['hidden'].get(name)
                checks = {
                    f'{name} shown {expect_color}': s and s['color'] == expect_color,
                    f'{name} hidden gray {GRAY}': h and h['color'] == GRAY,
                    f'{name} shape intact (svg identical)': (
                        s and h and s['shape'] and h['shape']
                        and s['shape']['paths'] == h['shape']['paths']
                        and s['shape']['fills'] == h['shape']['fills']),
                }
                for label, passed in checks.items():
                    if not passed:
                        lines.append(f"  {engine} {key} · {label}: FAIL (shown={s['color'] if s else None}, hidden={h['color'] if h else None})")
                        ok = ok and passed
            lines.append(f"  {engine} {key} · all 8 circles: {'PASS' if all((m['hidden'].get(n) or {}).get('color') == GRAY for n in shown_expect) else 'FAIL'}")
    print('\n'.join(lines))
    print('MONEY HIDDEN CIRCLES 192:', 'PASS' if ok else 'FAIL')
    (ROOT / 'tool-results').mkdir(exist_ok=True)
    (ROOT / 'tool-results' / 'probe-a1-money-hidden-circles.json').write_text(
        json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
