#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a1-money-191.py — البند 191 (الوكيل الأول): ثلاث حاجات مكتبة.
(1) Money ‏unit="none": رأس اليوم بلا «د» — القارئ يسمع الدينار كاملاً.
(2) قيمة Metric عقدة Money: لونها ومقاسها وإخفاؤها من Money نفسها بلا
    آلات Metric الرقمية (لا فاصل قروش ولا طبقات تبديل ولا حجب من Metric).
(3) amount.direction في ReviewCard: «لك» أخضر، وبلا قيمة يبقى عادياً.

قياس حي على المختبر (previews/ds-lab/standalone.html) بالمحركين،
وبعرضَي 360 و320 وبخطي 100% و200%. القراءة بعد النقر بجولة متصفح
مستقلة (تحديث React غير متزامن — القراءة المتزامنة تقرأ DOM قديماً).
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'

MEASURE_JS = """() => {
  const pick = (sel) => document.querySelector(sel);
  const unitNone = pick('[data-ds-check="money-unit-none"]');
  const unitNoneRow = pick('[data-ds-check="money-unit-none-row"]');
  const metricNode = pick('[data-ds-check="metric-money-node"]');
  const outNone = unitNoneRow ? unitNoneRow.querySelectorAll('.mds-money')[1] : null;
  const cards = Array.from(document.querySelectorAll('.mds-review-card'));
  const plain = cards.find(c => (c.textContent || '').includes('طقم صلاة')) || cards[0];
  const dirCard = cards.find(c => (c.textContent || '').includes('قماش'));
  const m = (el) => el ? {
    visual: (el.querySelector('.mds-money-visual')?.textContent || '').trim(),
    color: getComputedStyle(el).color,
    size: getComputedStyle(el).fontSize,
    hasIn: el.classList.contains('mds-money--in'),
    hasOut: el.classList.contains('mds-money--out'),
    hasHidden: el.classList.contains('mds-money--hidden'),
    hasUnitEl: !!el.querySelector('.mds-money-unit'),
    reader: (el.querySelector('.mds-visually-hidden')?.textContent || ''),
  } : null;
  return {
    unitNone: m(unitNone),
    outNone: m(outNone),
    metricNodeMoney: metricNode ? m(metricNode.querySelector('.mds-money')) : null,
    metricNodeWhole: metricNode ? !!metricNode.querySelector('.mds-metric-value-whole') : null,
    metricNodeSwap: metricNode ? !!metricNode.querySelector('.mds-value-swap') : null,
    plainMoney: plain ? m(plain.querySelector('.mds-money')) : null,
    dirMoney: dirCard ? m(dirCard.querySelector('.mds-money')) : null,
  };
}"""

HIDDEN_JS = """() => {
  const metricNode = document.querySelector('[data-ds-check="metric-money-node"]');
  return {
    metricHiddenBlock: metricNode ? !!metricNode.querySelector('[data-ds-check="amount-hidden"]') : null,
  };
}"""

CLICK_JS = """() => {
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
                    shown = page.evaluate(MEASURE_JS)
                    clicked = page.evaluate(CLICK_JS)
                    page.wait_for_timeout(700)
                    hidden = page.evaluate(MEASURE_JS)
                    hidden['metricBlock'] = page.evaluate(HIDDEN_JS)
                    hidden['clicked'] = clicked
                    engine_out[f'{width}@{scale}'] = {'shown': shown, 'hidden': hidden}
            out[engine] = engine_out
    finally:
        server.stop()

    ok = True
    lines = []
    GREEN, PETROL = 'rgb(14, 117, 80)', 'rgb(26, 90, 102)'
    for engine, combos in out.items():
        for key, m in combos.items():
            scale = int(key.split('@')[1])
            lg_size = '28px' if scale == 100 else '56px'
            s, h = m['shown'], m['hidden']
            checks = {
                'unit=none: no «د» element, number alone':
                    s['unitNone'] and s['unitNone']['hasUnitEl'] is False
                    and s['unitNone']['visual'] == '12.500',
                'unit=none: direction color stays (in green)':
                    s['unitNone'] and s['unitNone']['hasIn'] and s['unitNone']['color'] == GREEN,
                'unit=none: second sample out petrol':
                    s['outNone'] and s['outNone']['hasOut'] and s['outNone']['color'] == PETROL,
                'unit=none: reader keeps the full dinar words':
                    s['unitNone'] and 'دينار' in s['unitNone']['reader'],
                'unit=none hidden: «••••» with NO unit':
                    h['clicked'] and h['unitNone'] and h['unitNone']['hasHidden']
                    and h['unitNone']['visual'] == '••••'
                    and h['unitNone']['hasUnitEl'] is False,
                'metric node: Money inside with in color':
                    s['metricNodeMoney'] and s['metricNodeMoney']['hasIn']
                    and s['metricNodeMoney']['color'] == GREEN,
                'metric node: Money size lg (number-lg)':
                    s['metricNodeMoney'] and s['metricNodeMoney']['size'] == lg_size,
                'metric node: no cents split, no swap layers':
                    s['metricNodeWhole'] is False and s['metricNodeSwap'] is False,
                'metric node hidden: Money hides itself, no Metric block':
                    h['clicked'] and h['metricBlock'] and h['metricBlock']['metricHiddenBlock'] is False
                    and h['metricNodeMoney'] and h['metricNodeMoney']['hasHidden']
                    and '••••' in h['metricNodeMoney']['visual'],
                'review plain: no color classes':
                    s['plainMoney'] and not s['plainMoney']['hasIn'] and not s['plainMoney']['hasOut'],
                'review direction: «لك» green through the card':
                    s['dirMoney'] and s['dirMoney']['hasIn'] and s['dirMoney']['color'] == GREEN,
            }
            for name, passed in checks.items():
                lines.append(f"  {engine} {key} · {name}: {'PASS' if passed else 'FAIL'}")
                ok = ok and passed
    print('\n'.join(lines))
    print('MONEY 191 OPTIONS:', 'PASS' if ok else 'FAIL')
    (ROOT / 'tool-results').mkdir(exist_ok=True)
    (ROOT / 'tool-results' / 'probe-a1-money-191.json').write_text(
        json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
