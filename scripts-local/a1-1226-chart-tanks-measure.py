#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-1226-chart-tanks-measure.py — دليل النسخ ChartTanks (القرار 91 §3):
قياس من المتصفح لكل عنصر ظاهر في النموذج (MICRO-R5-demo.html، أول بطاقة
mds-chart-tanks — البيانات u الأساسية 80/75/68/65) وفي بناء المختبر
(standalone، قسم chart-tanks، البطاقة الحية) — بالعرض والبيانات نفسها،
مصفوفة القرار 82 كاملة (محركان × عرضان × خطان)."""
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
  const items = qa('.mds-chart-tanks-item').map((it) => {
    const box = it.querySelector('.mds-chart-tanks-box');
    const liquid = it.querySelector('.mds-chart-tanks-liquid');
    const wave = it.querySelector('.mds-chart-tanks-wave');
    const btn = it.querySelector('.mds-chart-tanks-button');
    const bs = box ? getComputedStyle(box) : null;
    const ls = liquid ? getComputedStyle(liquid) : null;
    return {
      cls: it.className,
      level: it.style.getPropertyValue('--mds-chart-tanks-level'),
      color: it.style.getPropertyValue('--mds-chart-tanks-color') || null,
      edge: it.style.getPropertyValue('--mds-chart-tanks-edge') || null,
      button: btn ? { ...rel(btn), radius: getComputedStyle(btn).borderRadius, minH: getComputedStyle(btn).minHeight } : null,
      box: box ? { ...rel(box), w: +box.getBoundingClientRect().width.toFixed(1), h: +box.getBoundingClientRect().height.toFixed(1), bg: bs.backgroundColor, radius: bs.borderRadius, shadow: bs.boxShadow.slice(0, 90) } : null,
      liquid: liquid ? { ...rel(liquid), bg: ls.backgroundColor, anim: ls.animationName } : null,
      wave: wave ? { h: +wave.getBoundingClientRect().height.toFixed(1), fill: getComputedStyle(wave).fill } : null,
      value: (() => { const n = it.querySelector('.mds-chart-tanks-value'); return n ? { ...font(n), ...rel(n), text: n.textContent?.trim(), cls: n.className } : null; })(),
      name: (() => { const n = it.querySelector('.mds-chart-tanks-name'); return n ? { ...font(n), ...rel(n), text: n.textContent } : null; })(),
      detail: (() => { const d = it.querySelector('.mds-chart-tanks-detail'); if (!d) return null; const ds = getComputedStyle(d);
        return { ...rel(d), bg: ds.backgroundColor, color: ds.color, radius: ds.borderRadius, opacity: ds.opacity,
          font: { size: ds.fontSize, lh: ds.lineHeight } }; })(),
    };
  });
  return {
    card: { w: +cr.width.toFixed(1), h: +cr.height.toFixed(1),
      padTop: cs.paddingTop, padInline: cs.paddingLeft, radius: cs.borderRadius, bg: cs.backgroundColor,
      cls: card.className },
    title: { ...font(q('.mds-chart-kit-title')), ...rel(q('.mds-chart-kit-title')), text: q('.mds-chart-kit-title')?.textContent },
    list: (() => { const l = q('.mds-chart-tanks-list'); if (!l) return null; const s = getComputedStyle(l);
      return { ...rel(l), cls: l.className, gap: s.gap, cols: s.gridTemplateColumns }; })(),
    items,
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
            pg.evaluate("() => { document.querySelector('.mds-chart-tanks')?.scrollIntoView({ block: 'center' }); }")
            pg.wait_for_timeout(1200)
            if big:
                pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                pg.wait_for_timeout(1500)
            model = pg.evaluate(MEASURE_JS, '.mds-chart-tanks')
            pg.goto(BUILD, wait_until='load')
            pg.wait_for_timeout(2000)
            pg.evaluate("() => { document.querySelector('[data-ds-check=\"chart-tanks-live\"] .mds-chart-tanks')?.scrollIntoView({ block: 'center' }); }")
            pg.wait_for_timeout(1700)
            if big:
                pg.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                pg.wait_for_timeout(1500)
            build = pg.evaluate(MEASURE_JS, '[data-ds-check="chart-tanks-live"] .mds-chart-tanks')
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

out = REPO / 'reports' / 'chart-tanks-copy' / 'measure-compare.json'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps({f'{e}/{c}': {'model': m, 'build': b} for (e, c), (m, b) in results.items()}, ensure_ascii=False, indent=1), encoding='utf-8')
print("JSON:", out)
print(f"measurements per env: {total_m}")
print("VERDICT:", "مطابقة تامة في مصفوفة القرار 82 كاملة" if ok_all else "فروق أعلاه تحتاج حسم/توثيقاً")
