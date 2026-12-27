#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-1226-chart-quad-measure.py — دليل النسخ ChartQuad (القرار 91 §3):
قياس من المتصفح لكل عنصر ظاهر في النموذج (MICRO-R5-demo.html، قسم
quad-live) وفي بناء المختبر (standalone، قسم chart-quad) — بالعرض نفسه
والبيانات نفسها (u[0]: ‏210/160/43/45 حول 1240)، مصفوفة القرار 82 كاملة."""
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
() => {
  const card = document.querySelector('.mds-chart-quad');
  if (!card) return null;
  const cr = card.getBoundingClientRect();
  const rel = (el) => { if (!el) return null; const r = el.getBoundingClientRect();
    return { x: +(r.x - cr.x).toFixed(1), y: +(r.y - cr.y).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; };
  const font = (el) => { if (!el) return null; const s = getComputedStyle(el);
    return { family: s.fontFamily.split(',')[0].replace(/["']/g, ''), size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight, color: s.color }; };
  const cs = getComputedStyle(card);
  const q = (sel) => card.querySelector(sel);
  const qa = (sel) => [...card.querySelectorAll(sel)];
  const center = q('.mds-chart-quad-center');
  const ccs = center ? getComputedStyle(center) : null;
  return {
    card: { w: +cr.width.toFixed(1), h: +cr.height.toFixed(1),
      padTop: cs.paddingTop, padInline: cs.paddingLeft, radius: cs.borderRadius, bg: cs.backgroundColor,
      cls: card.className },
    title: { ...font(q('.mds-chart-kit-title')), ...rel(q('.mds-chart-kit-title')), text: q('.mds-chart-kit-title')?.textContent },
    grid: { ...rel(q('.mds-chart-quad-grid')), cls: q('.mds-chart-quad-grid')?.className },
    center: center ? { ...rel(center), bg: ccs.backgroundColor, color: ccs.color,
      radius: ccs.borderRadius, shadow: ccs.boxShadow.slice(0, 60), w: +center.getBoundingClientRect().width.toFixed(1) } : null,
    centerLabel: { ...font(q('.mds-chart-quad-center-label')), ...rel(q('.mds-chart-quad-center-label')), text: q('.mds-chart-quad-center-label')?.textContent },
    centerNumber: { ...font(q('.mds-chart-quad-center-number')), ...rel(q('.mds-chart-quad-center-number')), text: q('.mds-chart-quad-center-number')?.textContent.trim() },
    cells: qa('.mds-chart-quad-cell').map((c) => { const s = getComputedStyle(c);
      const bar = c.querySelector('.mds-chart-quad-bar');
      const bs = bar ? getComputedStyle(bar) : null;
      return { cls: c.className.replace('mds-chart-quad-cell mds-chart-quad-cell--', 'c'),
        ...rel(c), bg: s.backgroundColor, radius: s.borderRadius,
        sizeVar: c.style.getPropertyValue('--mds-chart-quad-size'),
        colorVar: c.style.getPropertyValue('--mds-chart-quad-color'),
        bar: bar ? { ...rel(bar), bg: bs.backgroundColor, radius: bs.borderRadius } : null,
        number: (() => { const n = c.querySelector('.mds-chart-quad-text:not(.mds-chart-quad-halo) .mds-chart-kit-number');
          return n ? { ...font(n), ...rel(n), text: n.textContent.trim() } : null; })(),
        name: (() => { const n = c.querySelector('.mds-chart-quad-text:not(.mds-chart-quad-halo) .mds-chart-quad-name');
          return n ? { ...font(n), ...rel(n), text: n.textContent } : null; })(),
      }; }),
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
            # البطاقة إلى المنظور أولاً (useOnScreen ينتظر الظهور قبل حركة
            # الأعمدة — القياس في غير المنظور يقيس حالة الانتظار لا الشكل)
            pg.evaluate("() => { document.querySelector('.mds-chart-quad')?.scrollIntoView({ block: 'start' }); }")
            pg.wait_for_timeout(1600)
            if big:
                pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                pg.wait_for_timeout(1500)
            model = pg.evaluate(MEASURE_JS)
            pg.goto(BUILD, wait_until='load')
            pg.wait_for_timeout(2000)
            pg.evaluate("() => { document.querySelector('.mds-chart-quad')?.scrollIntoView({ block: 'start' }); }")
            pg.wait_for_timeout(1600)
            if big:
                pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                pg.wait_for_timeout(1500)
            build = pg.evaluate(MEASURE_JS)
            results[(engine, combo)] = (model, build)
            pg.close()

ok_all = True
for (engine, combo), (model, build) in results.items():
    if not model or not build:
        print(f"[{engine}/{combo}] فشل القياس: model={bool(model)} build={bool(build)}")
        ok_all = False
        continue
    m, b = flat(model), flat(build)
    diffs, same = [], 0
    for k in sorted(set(m) | set(b)):
        mv, bv = m.get(k, '<مفقود>'), b.get(k, '<مفقود>')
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
    for k, mv, bv in diffs:
        print(f"  ~ {k}: النموذج={mv} | البناء={bv}")
    ok_all = ok_all and not diffs

out = REPO / 'reports' / 'chart-quad-copy' / 'measure-compare.json'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps({f'{e}/{c}': {'model': m, 'build': b} for (e, c), (m, b) in results.items()}, ensure_ascii=False, indent=1), encoding='utf-8')
print("JSON:", out)
print("VERDICT:", "مطابقة تامة في مصفوفة القرار 82 كاملة" if ok_all else "فروق أعلاه تحتاج حسم/توثيقاً")
