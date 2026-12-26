#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-1226-chart-ring-measure.py — دليل النسخ ChartRing (القرار 91 §3):
قياس من المتصفح لكل عنصر ظاهر في النموذج (MICRO-R5-demo.html، أول بطاقة
mds-chart-ring — البيانات u الأساسية 288/128/96/64/64 حول 640) وفي بناء
المختبر (standalone، قسم chart-ring، البطاقة الحية) — بالعرض والبيانات
نفسها، مصفوفة القرار 82 كاملة (محركان × عرضان × خطان)."""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

MODEL = (REPO / "docs" / "design-system" / "micro-r5" / "1-components"
         / "MICRO-R5-demo.html").resolve().as_uri()
BUILD = (REPO / "previews" / "ds-lab" / "standalone.html").resolve().as_uri() + "?view=catalog"

MEASURE_JS = r"""
(scopeSel) => {
  const card = document.querySelector(scopeSel);
  if (!card) return null;
  const cr = card.getBoundingClientRect();
  const rel = (el) => { if (!el) return null; const r = el.getBoundingClientRect();
    return { x: +(r.x - cr.x).toFixed(1), y: +(r.y - cr.y).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; };
  const font = (el) => { if (!el) return null; const s = getComputedStyle(el);
    return { family: s.fontFamily.split(',')[0].replace(/["']/g, ''), size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight, color: s.color }; };
  const cs = getComputedStyle(card);
  const q = (sel) => card.querySelector(sel);
  const qa = (sel) => [...card.querySelectorAll(sel)];
  const figure = q('.mds-chart-ring-figure');
  const figCS = figure ? getComputedStyle(figure) : null;
  const rows = qa('.mds-chart-ring-row').map((row) => {
    const change = row.querySelector('.mds-chart-ring-change');
    const arrow = row.querySelector('.mds-chart-ring-arrow');
    const swatch = row.querySelector('.mds-chart-ring-swatch');
    return {
      pressed: row.getAttribute('aria-pressed'),
      swatch: swatch ? { ...rel(swatch), bg: getComputedStyle(swatch).backgroundColor, radius: getComputedStyle(swatch).borderRadius } : null,
      name: { ...font(q2(row, '.mds-chart-ring-name')), ...rel(q2(row, '.mds-chart-ring-name')), text: q2(row, '.mds-chart-ring-name')?.textContent },
      amount: { ...font(q2(row, '.mds-chart-ring-amount')), ...rel(q2(row, '.mds-chart-ring-amount')), text: q2(row, '.mds-chart-ring-amount')?.textContent?.trim() },
      change: change ? {
        cls: change.className.replace('mds-chart-ring-change mds-chart-ring-change--', ''),
        color: getComputedStyle(change).color,
        text: change.querySelector('bdi')?.textContent,
        arrow: arrow ? { ...rel(arrow), w: +arrow.getBoundingClientRect().width.toFixed(1) } : null,
      } : null,
      rowBox: { ...rel(row), h: +row.getBoundingClientRect().height.toFixed(1), borderTop: getComputedStyle(row).borderTopWidth },
    };
  });
  function q2(root, sel) { return root.querySelector(sel); }
  return {
    card: { w: +cr.width.toFixed(1), h: +cr.height.toFixed(1),
      padTop: cs.paddingTop, padInline: cs.paddingLeft, radius: cs.borderRadius, bg: cs.backgroundColor,
      cls: card.className },
    title: { ...font(q('.mds-chart-kit-title')), ...rel(q('.mds-chart-kit-title')), text: q('.mds-chart-kit-title')?.textContent },
    figure: figure ? { ...rel(figure), w: +figure.getBoundingClientRect().width.toFixed(1) } : null,
    slices: qa('.mds-chart-ring-slice').map((sl) => ({
      whole: String(sl.getAttribute('class')).includes('--whole'),
      d: sl.getAttribute('d') || null,
      r: sl.getAttribute('r') || null,
      fill: getComputedStyle(sl).fill,
      stroke: getComputedStyle(sl).stroke,
      width: getComputedStyle(sl).strokeWidth,
    })),
    empty: q('.mds-chart-ring-empty') ? { stroke: getComputedStyle(q('.mds-chart-ring-empty')).stroke, width: getComputedStyle(q('.mds-chart-ring-empty')).strokeWidth } : null,
    centerNum: (() => { const n = q('.mds-chart-ring-total'); return n ? { ...font(n), ...rel(n), text: n.textContent?.trim(), cls: n.className } : null; })(),
    centerLabel: (() => { const l = q('.mds-chart-ring-label'); return l ? { ...font(l), ...rel(l), text: l.textContent } : null; })(),
    rows,
  };
}
"""

def flat(d, prefix=''):
    out = {}
    if isinstance(d, dict):
        for k, v in d.items():
            out.update(flat(v, f'{prefix}.{k}' if prefix else str(k)))
    elif isinstance(d, list):
        for i, v in enumerate(d):
            out.update(flat(v, f'{prefix}[{i}]'))
    else:
        out[prefix] = d
    return out

results = {}
COMBOS = [('360-f100', 360, False), ('360-f200', 360, True), ('320-f100', 320, False), ('320-f200', 320, True)]
for engine in ('chromium', 'webkit'):
    with browser_session(engine) as session:
        for combo, width, big in COMBOS:
            pg = session.page(viewport={'width': width, 'height': 780})
            pg.goto(MODEL, wait_until='load')
            pg.wait_for_timeout(1400)
            # البطاقة إلى المنظور أولاً (الحلقة تنتظر الظهور قبل حركة الكنس)
            pg.evaluate("() => { document.querySelector('.mds-chart-ring')?.scrollIntoView({ block: 'start' }); }")
            pg.wait_for_timeout(1700)
            if big:
                pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                pg.wait_for_timeout(1500)
            model = pg.evaluate(MEASURE_JS, '.mds-chart-ring')
            pg.goto(BUILD, wait_until='load')
            pg.wait_for_timeout(2000)
            pg.evaluate("() => { document.querySelector('[data-ds-check=\"chart-ring-live\"] .mds-chart-ring')?.scrollIntoView({ block: 'start' }); }")
            pg.wait_for_timeout(1700)
            if big:
                pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                pg.wait_for_timeout(1500)
            build = pg.evaluate(MEASURE_JS, '[data-ds-check="chart-ring-live"] .mds-chart-ring')
            results[(engine, combo)] = (model, build)
            pg.close()

ok_all = True
total_m = 0
for (engine, combo), (model, build) in results.items():
    if not model or not build:
        print(f"[{engine}/{combo}] فشل القياس: model={bool(model)} build={bool(build)}")
        ok_all = False
        continue
    m, b = flat(model), flat(build)
    total_m = max(total_m, len(m))
    diffs, same = [], 0
    for k in sorted(set(m) | set(b)):
        mv, bv = m.get(k, '<missing>'), b.get(k, '<missing>')
        if mv == bv:
            same += 1
            continue
        try:
            if abs(float(mv) - float(bv)) <= 0.5:
                same += 1
                continue
        except (ValueError, TypeError):
            pass
        diffs.append((k, mv, bv))
    print(f"[{engine}/{combo}] متطابق: {same} | مختلف: {len(diffs)}")
    for k, mv, bv in diffs[:15]:
        print(f"  ~ {k}: النموذج={mv} | البناء={bv}")
    ok_all = ok_all and not diffs

out = REPO / 'reports' / 'chart-ring-copy' / 'measure-compare.json'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps({f'{e}/{c}': {'model': m, 'build': b} for (e, c), (m, b) in results.items()}, ensure_ascii=False, indent=1), encoding='utf-8')
print("JSON:", out)
print(f"measurements per env: {total_m}")
print("VERDICT:", "مطابقة تامة في مصفوفة القرار 82 كاملة" if ok_all else "فروق أعلاه تحتاج حسم/توثيقاً")
