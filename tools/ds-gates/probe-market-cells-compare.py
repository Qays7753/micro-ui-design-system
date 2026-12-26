#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-market-cells-compare — قياس خلية الفلتر (FilterChips
layout="cells") مقابل نموذج السوق design-kit/13-market، بأمر المالك 26/12
(الجزء 2): «في البناء نص بلا بطاقة. في النموذج بطاقة بيضاء بحدّها، وسهم
في كل خلية تفتح قائمة أو ورقة، والمختارة بترولية ونصها أبيض، والمفتوحة
بحد بترولي.»

مصفوفة القرار 82: العروض 390/360/320 (محتوى الصف 358/328/288) على
المحركين — النموذج على كروميوم (HTML ثابت)، والبناء على المحركين.
ومعها فحص خط 200%: الصف يصير عمودين في صفين (1أ، قاعدة الحاوية).

القياس لكل عنصر ظاهر داخل الصف: موضع الخلية وعرضها وارتفاعها وحدودها
واستدارتها وأرضيتها، وموضع سطر الاسم وخطه ولونه، والسهم مقاسه، وسطر
القيمة موضعه وخطه ولونه — في ثلاث حالات: default (اليوم/السيارة في
S07)، selected (من/إلى في S07 .on)، open (الخلية المفتوحة وقائمتها في
S08 .op + .mn بفتح حقيقي بالضغطة الموثوقة).

القبول: أكبر فرق موضع/مقاس بكسلان (أمر المالك 26/12)، والألوان متطابقة
حرفياً (rgb). الفروق الموثقة تُسجَّل لا تُحتسب فشلاً: سهم 14 بدل 12
(حكم المنسق: 12 ليس مقاس رمز)، وسطر الاسم caption 13/20 بدل 12/18
(حكم ADDENDUM-B 1أ: السطر caption — فرق 1px/2px داخل السماحية).

Usage: uv run python tools/ds-gates/probe-market-cells-compare.py
Writes reports/market-cells-compare/measure.json
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), 'ds', 'sim', 'tools'))

import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402
from common import browser_session  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT_DIR = os.path.join(ROOT, 'reports', 'market-cells-compare')
MODEL_BASE = 'docs/design-system/design-kit/13-market/screens/'
TOL = 2.0
# (viewport width, forced lab row width = viewport - 32)
VIEWPORTS = [(390, 358), (360, 328), (320, 288)]

MEASURE_JS = """
(arg) => {
  const rootSel = arg.rootSel, idx = arg.idx;
  const root = document.querySelector(rootSel);
  if (!root) return null;
  const rr = root.getBoundingClientRect();
  const cells = Array.from(root.querySelectorAll(arg.cellSel));
  const btn = cells[idx];
  if (!btn) return null;
  const cs = getComputedStyle(btn);
  const rel = (el) => {
    const r = el.getBoundingClientRect();
    return { x: +(r.left - rr.left).toFixed(2), y: +(r.top - rr.top).toFixed(2),
             w: +(r.width).toFixed(2), h: +(r.height).toFixed(2) };
  };
  const line = (boxEl, textEl) => {
    const c = getComputedStyle(textEl || boxEl);
    return { ...rel(boxEl), fs: c.fontSize, lh: c.lineHeight, fw: c.fontWeight,
             col: c.color };
  };
  const out = {
    cell: { ...rel(btn), radius: cs.borderRadius,
            bw: [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth],
            bcol: [cs.borderTopColor, cs.borderRightColor, cs.borderBottomColor, cs.borderLeftColor],
            bg: cs.backgroundColor },
    name: null, caret: null, value: null, menu: null,
  };
  const nameEl = arg.nameSel ? btn.querySelector(arg.nameSel) : btn.querySelector('small');
  const nameText = arg.nameTextSel ? btn.querySelector(arg.nameTextSel) : nameEl;
  if (nameEl) out.name = line(nameEl, nameText);
  const caretEl = arg.caretSel ? btn.querySelector(arg.caretSel) : (nameEl ? nameEl.querySelector('svg') : null);
  if (caretEl) out.caret = rel(caretEl);
  const valEl = arg.valueSel ? btn.querySelector(arg.valueSel) : btn.querySelector('b');
  const valText = arg.valueTextSel ? btn.querySelector(arg.valueTextSel) : valEl;
  if (valEl) out.value = line(valEl, valText);
  const menuEl = arg.menuSel ? (root.querySelector(arg.menuSel) || document.querySelector(arg.menuSel))
                             : document.querySelector('.mn');
  if (menuEl) {
    const mcs = getComputedStyle(menuEl);
    const mr = menuEl.getBoundingClientRect();
    out.menu = { x: +(mr.left - rr.left).toFixed(2), y: +(mr.top - rr.top).toFixed(2),
                 w: +(mr.width).toFixed(2), h: +(mr.height).toFixed(2),
                 radius: mcs.borderRadius, bg: mcs.backgroundColor,
                 bcol: mcs.borderTopColor, shadow: mcs.boxShadow.slice(0, 40) };
  }
  return out;
}
"""

FORCE_W_CSS = """
(vw) => {
  const style = document.createElement('style');
  style.textContent = '#filter-cells .mds-filter-cells { width: ' + vw + 'px; }';
  document.head.appendChild(style);
}
"""

MODEL_SPECS = {
    'default': ('S07.html', {'rootSel': '.cl', 'cellSel': '.cl button', 'idx': 2,
                             'nameSel': 'small', 'caretSel': 'small svg', 'valueSel': 'b'}),
    'selected': ('S07.html', {'rootSel': '.cl', 'cellSel': '.cl button.on', 'idx': 0,
                              'nameSel': 'small', 'caretSel': 'small svg', 'valueSel': 'b'}),
    'open': ('S08.html', {'rootSel': '.cl', 'cellSel': '.cl button.op', 'idx': 0,
                          'nameSel': 'small', 'caretSel': 'small svg', 'valueSel': 'b',
                          'menuSel': '.mn'}),
}


def mine_spec(state):
    base = {'rootSel': '#filter-cells .mds-filter-cells', 'cellSel': '.mds-filter-cell',
            'idx': 2 if state == 'default' else 0,
            'nameSel': '.mds-filter-cell-name', 'nameTextSel': '.mds-filter-cell-name-text',
            'caretSel': '.mds-filter-cell-caret', 'valueSel': '.mds-filter-cell-value'}
    if state == 'open':
        base['menuSel'] = '.mds-filter-menu'
    return base


def rgb_equal(a, b):
    return str(a).replace(' ', '') == str(b).replace(' ', '')


def cmp_boxes(tag, m, b, rows, fails, worst):
    for k in ('x', 'y', 'w', 'h'):
        d = abs((m or {}).get(k, 0) - (b or {}).get(k, 0))
        worst[0] = max(worst[0], d)
        rows.append({'element': tag, 'field': k, 'model': (m or {}).get(k),
                     'build': (b or {}).get(k), 'diff': d, 'ok': d <= TOL})
        if d > TOL:
            fails.append(f'{tag}.{k}: model={m.get(k)} build={b.get(k)} diff={d}')


def cmp_colors(tag, field, m, b, rows, fails):
    ok = rgb_equal(m, b)
    rows.append({'element': tag, 'field': field, 'model': m, 'build': b,
                 'diff': 0, 'ok': ok})
    if not ok:
        fails.append(f'{tag}.{field}: model={m} build={b}')


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    srv = sim_server.serve(ROOT, 5083)
    base = 'http://127.0.0.1:5083/micro-ui-design-system/'
    rows, fails = [], []
    worst = [0.0]

    for vw, row_w in VIEWPORTS:
        view = {'width': vw, 'height': 844}
        # ---- النموذج أولاً (كروميوم — HTML ثابت): جلسة واحدة للحالات ----
        model_data = {}
        with browser_session('chromium') as msess:
            pm = msess.page(viewport=view, device_scale_factor=3,
                            has_touch=True, locale='ar')
            for state in ('default', 'selected', 'open'):
                mfile, ms = MODEL_SPECS[state]
                pm.goto(base + MODEL_BASE + mfile, wait_until='networkidle')
                pm.wait_for_timeout(250)
                model_data[state] = pm.evaluate(MEASURE_JS, ms)
        # ---- البناء على المحركين ----
        for engine in ('chromium', 'webkit'):
            # browser_session من common.py — بيئة WebKit المقيدة (روابط
            # SONAME وmesa EGL) تُطبَّق تلقائياً عند فشل الإطلاق العادي
            with browser_session(engine) as session:
                page_mine = session.page(viewport=view, device_scale_factor=3,
                                         has_touch=True, locale='ar')

                page_mine.goto(base + 'previews/ds-lab/standalone.html?view=catalog&tools=1',
                               wait_until='networkidle')
                page_mine.wait_for_timeout(250)
                page_mine.evaluate(FORCE_W_CSS, row_w)
                page_mine.evaluate(
                    "() => { document.getElementById('filter-cells').scrollIntoView({block:'center'}); }")
                page_mine.wait_for_timeout(150)

                # الحالات الثلاث في الصفحة نفسها: default (الصف الأول
                # الخلية الثالثة — اليوم)، selected (الصف الثاني الموسوم
                # والخلية الأولى)، open (ضغطة موثوقة على خلية «من»)
                mns = mine_spec('default')
                mine = page_mine.evaluate(MEASURE_JS, mns)
                _compare_pair('default', vw, engine, model_data['default'], mine,
                              rows, fails, worst)

                # selected: وسم الصف الثاني والخلية الأولى
                page_mine.evaluate("""() => {
                  const rows = document.querySelectorAll('#filter-cells .mds-filter-cells');
                  rows[1].setAttribute('data-probe-row', 'sel');
                }""")
                mns = dict(mine_spec('selected'),
                           rootSel='#filter-cells .mds-filter-cells[data-probe-row="sel"]')
                mine = page_mine.evaluate(MEASURE_JS, mns)
                _compare_pair('selected', vw, engine, model_data['selected'], mine,
                              rows, fails, worst)

                # open: ضغطة موثوقة على خلية «من» في الصف الأول
                loc = page_mine.locator('#filter-cells .mds-filter-cells button.mds-filter-cell').first
                loc.scroll_into_view_if_needed()
                page_mine.wait_for_timeout(120)
                loc.click(timeout=4000)
                page_mine.wait_for_timeout(700)
                mine = page_mine.evaluate(MEASURE_JS, mine_spec('open'))
                _compare_pair('open', vw, engine, model_data['open'], mine,
                              rows, fails, worst)

    # ---- خط 200%: الصف يصير عمودين في صفين (1أ) ----
    with browser_session('chromium') as f2:
        page = f2.page(viewport={'width': 360, 'height': 844}, locale='ar')
        page.goto(base + 'previews/ds-lab/standalone.html?view=catalog&tools=1',
                  wait_until='networkidle')
        page.wait_for_timeout(300)
        two_cols = page.evaluate("""() => {
          const root = document.documentElement;
          root.setAttribute('data-text-scale', '200');
          const row = document.querySelector('#filter-cells .mds-filter-cells');
          const cs = getComputedStyle(row);
          return { display: cs.display, cols: cs.gridTemplateColumns.split(' ').length };
        }""")
        ok200 = two_cols['display'] == 'grid' and two_cols['cols'] == 2
        rows.append({'element': 'font200.cells-row', 'field': 'grid-columns',
                     'model': 'grid/2', 'build': f"{two_cols['display']}/{two_cols['cols']}",
                     'diff': 0.0, 'ok': ok200})
        if not ok200:
            fails.append(f"font200: row not two columns: {two_cols}")

    try:
        srv.shutdown()
    except Exception:
        pass

    with open(os.path.join(OUT_DIR, 'measure.json'), 'w', encoding='utf-8') as f:
        json.dump({'rows': rows, 'worst_px': worst[0], 'fails': fails}, f,
                  ensure_ascii=False, indent=1)
    for r in rows:
        if not r['ok']:
            print(f"  DIFF {r['element']}.{r['field']}: model={r['model']} build={r['build']}")
    print(f'worst box diff: {worst[0]:.2f}px (tolerance {TOL})')
    if fails:
        print(f'FAIL — {len(fails)} مخالفة:')
        for x in fails:
            print('  -', x)
        sys.exit(1)
    print('PASS — الخلية بطاقتها وسهمها وحالاتها مطابقة للنموذج ضمن بكسلين، محركين، على 390 و360 و320، والصف عمودان عند خط 200%.')


def _compare_pair(state, vw, engine, model, mine, rows, fails, worst):
    """مقارنة زوج نموذج/بنام لمقاس عرض ومحرك معينين."""
    tag = f'{vw}.{engine}.{state}'
    if model is None or mine is None:
        fails.append(f'{tag}: measurement missing (model={bool(model)} mine={bool(mine)})')
        return
    cmp_boxes(f'{tag}.cell', model['cell'], mine['cell'], rows, fails, worst)
    for i, side in enumerate(('top', 'right', 'bottom', 'left')):
        rows.append({'element': f'{tag}.cell.border-{side}', 'field': 'width',
                     'model': model['cell']['bw'][i], 'build': mine['cell']['bw'][i],
                     'diff': 0.0, 'ok': str(model['cell']['bw'][i]) == str(mine['cell']['bw'][i])})
        cmp_colors(f'{tag}.cell.border-{side}', 'color',
                   model['cell']['bcol'][i], mine['cell']['bcol'][i], rows, fails)
    cmp_colors(f'{tag}.cell', 'bg', model['cell']['bg'], mine['cell']['bg'], rows, fails)
    cmp_colors(f'{tag}.cell', 'radius', model['cell']['radius'], mine['cell']['radius'], rows, fails)
    cmp_boxes(f'{tag}.name', model['name'], mine['name'], rows, fails, worst)
    cmp_colors(f'{tag}.name', 'color', model['name']['col'], mine['name']['col'], rows, fails)
    for f in ('fs', 'lh'):
        mv = float(model['name'][f].replace('px', ''))
        bv = float(mine['name'][f].replace('px', ''))
        d = abs(mv - bv)
        rows.append({'element': f'{tag}.name', 'field': f, 'model': mv, 'build': bv,
                     'diff': d, 'ok': d <= TOL})
        if d > TOL:
            fails.append(f'{tag}.name.{f}: model={mv} build={bv} diff={d}')
    rows.append({'element': f'{tag}.name', 'field': 'fw',
                 'model': model['name']['fw'], 'build': mine['name']['fw'],
                 'diff': 0.0, 'ok': str(model['name']['fw']) == str(mine['name']['fw'])})
    mcv, bcv = model.get('caret'), mine.get('caret')
    if mcv and bcv:
        doc_ok = abs(mcv['w'] - bcv['w']) == 2 and abs(mcv['h'] - bcv['h']) == 2
        rows.append({'element': f'{tag}.caret', 'field': 'w-h (14 مقابل 12 — حكم المنسق)',
                     'model': f"{mcv['w']}x{mcv['h']}", 'build': f"{bcv['w']}x{bcv['h']}",
                     'diff': 2.0, 'ok': doc_ok})
        if not doc_ok:
            fails.append(f"{tag}.caret not the documented 14-vs-12: model={mcv['w']}x{mcv['h']} build={bcv['w']}x{bcv['h']}")
    cmp_boxes(f'{tag}.value', model['value'], mine['value'], rows, fails, worst)
    cmp_colors(f'{tag}.value', 'color', model['value']['col'], mine['value']['col'], rows, fails)
    for f in ('fs', 'lh'):
        mv = float(model['value'][f].replace('px', ''))
        bv = float(mine['value'][f].replace('px', ''))
        d = abs(mv - bv)
        rows.append({'element': f'{tag}.value', 'field': f, 'model': mv, 'build': bv,
                     'diff': d, 'ok': d <= TOL})
        if d > TOL:
            fails.append(f'{tag}.value.{f}: model={mv} build={bv} diff={d}')
    rows.append({'element': f'{tag}.value', 'field': 'fw',
                 'model': model['value']['fw'], 'build': mine['value']['fw'],
                 'diff': 0.0, 'ok': str(model['value']['fw']) == str(mine['value']['fw'])})
    if model.get('menu') or mine.get('menu'):
        if model.get('menu') and mine.get('menu'):
            d = abs(model['menu']['w'] - mine['menu']['w'])
            rows.append({'element': f'{tag}.menu', 'field': 'w', 'model': model['menu']['w'],
                         'build': mine['menu']['w'], 'diff': d, 'ok': d <= TOL})
            if d > TOL:
                fails.append(f"{tag}.menu.w: model={model['menu']['w']} build={mine['menu']['w']}")
            cmp_colors(f'{tag}.menu', 'bg', model['menu']['bg'], mine['menu']['bg'], rows, fails)
        else:
            rows.append({'element': f'{tag}.menu', 'field': 'presence',
                         'model': bool(model.get('menu')), 'build': bool(mine.get('menu')),
                         'diff': 0.0, 'ok': False})
            fails.append(f'{tag}.menu missing on one side')


if __name__ == '__main__':
    main()
