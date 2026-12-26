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

────────────────────────────────────────────────────────────────────
توسعة صفحة الإشعارات (أمر المالك 27/12، الجزء 1 — بلا أداة جديدة):
«جدول النموذج مقابل البناء لكل عنصر ظاهر، وأكبر فرق بكسلان، على 390
و360» — النموذج design-kit/11-notifications/index.html (المالك
افتراضياً، والجرس يفتح الصفحة) مقابل بناء المحاكاة بعلم
NOTIFY_ORDERS_NEXT_READY مفتوحاً (بناء قياس مؤقت كنمط
START_FLOW_READY=1) — توسعة هذا الملف نفسه، لا أداة لكل شاشة.
العناصر: الشريط وزره وبلاطته وعنوانه، والقائمة ورأس اليوم وبطاقة
المجموعة والصف بشبكته، والصورة والختم والجملة والسياق والوقت والنقطة
وشارة المهلة والأزرار وسطر النتيجة والتذييل. عناصر نصّها يختلف بين
النموذج وبيانات المحاكاة (الجملة، السياق، الوقت، شارة المهلة، الأزرار)
تقارَن موضعاً وخطاً ولوناً لا عرضاً — العرض من النص.

Usage: uv run python tools/ds-gates/probe-market-cells-compare.py [--part market|notif|all]
Writes reports/market-cells-compare/measure.json (market)
        reports/market-cells-compare/measure-notifications.json (notif)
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
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument('--part', default='all', choices=['market', 'notif', 'all'],
                    help='market: الخلايا؛ notif: صفحة الإشعارات؛ all: الاثنان')
    args = ap.parse_args()
    os.makedirs(OUT_DIR, exist_ok=True)
    srv = sim_server.serve(ROOT, 5083)
    base = 'http://127.0.0.1:5083/micro-ui-design-system/'
    try:
        if args.part in ('market', 'all'):
            _run_market(base)
        if args.part in ('notif', 'all'):
            _run_notifications(base)
    finally:
        try:
            srv.shutdown()
        except Exception:
            pass


def _run_market(base):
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


# ══════════════════════════════════════════════════════════════════
# توسعة صفحة الإشعارات (أمر المالك 27/12، الجزء 1)
# ══════════════════════════════════════════════════════════════════

NOTIF_MODEL = 'docs/design-system/design-kit/11-notifications/index.html'
NOTIF_VIEWPORTS = [(390, 844), (360, 780)]

# (الاسم، منتقي النموذج، منتقي البناء، المرساة، المفاتيح)
# المرساة: page = من جذر الصفحة؛ content = من رأس أول يوم («رسالة
# الصباح» فوق القائمة في البناء وحده فتزيح كل y — التغيير عنها)؛
# tail = من نهاية سطر السياق — الجملة/السياق مختلفان نصاً بين بيانات
# النموذج وبيانات المحاكاة فيختلف عدد أسطرهما، فيتوقف ما تحت الجملة
# على النص لا على الشكل.
# المفاتيح: x/y/w/h كما هي؛ x2 = الحافة الطرفية للنص (x+w — عمود الوقت
# المتغير العرض يجعل بداية الجسم من المحتوى فيُقارَن طرفها الثابت)؛
# yc = المركز العمودي؛ fs/lh/fw خط؛ col/bg/bw/bc ألوان وحد.
# «رسالة الصباح» تُقاس وجوداً وشكلاً بلا مقارنة نموذجية (لا نموذج لها
# في design-kit/11 — شكلها الحرفي من micro-r4/1 §9).
NOTIF_ELEMENTS = [
    ('bar',         '#P1 .tb',                            '.mds-notifications-page-bar',   'page',    ['x', 'y', 'w', 'h', 'bg']),
    ('back',        '#P1 .tb #bk1',                       '.mds-notifications-page-back',  'page',    ['x', 'y', 'w', 'h']),
    ('back-tile',   '#P1 .tb #bk1 > span',                '.mds-notifications-page-tile',  'page',    ['x', 'y', 'w', 'h', 'radius', 'bg', 'bw', 'bc']),
    ('title',       '#P1 .tb h1',                         '.mds-notifications-page-title', 'page',    ['x2', 'yc', 'fs', 'fw', 'col']),
    ('ask',         '#P1 .tb button[aria-label="اسأل مايكرو"]', '.mds-notifications-page-bar .mds-ask-button', 'page', ['x', 'y', 'w', 'h']),
    ('list',        '#P1 #L',                             '.mds-notifications-page-list',  'page',    ['x', 'y', 'w', 'h']),
    ('day',         '#P1 #L .dy0',                        '.mds-notifications-page-day',   'content', ['x', 'y', 'w', 'h']),
    ('day-title',   '#P1 #L .dy0 h2',                     '.mds-notifications-page-day-title', 'content', ['y', 'fs', 'lh', 'fw', 'col']),
    ('group',       '#P1 #L .nl',                         '.mds-notifications-page-group', 'content', ['x', 'y', 'w', 'radius', 'bg', 'bw', 'bc']),
    ('media',       '#P1 #L .nr .ld',                     '.mds-notification-kit-media',   'content', ['x', 'y', 'w', 'h']),
    ('photo',       '#P1 #L .nr .ld img',                 '.mds-notification-kit-photo',   'content', ['x', 'y', 'w', 'h', 'radius']),
    ('stamp',       '#P1 #L .nr .ld .bg0',                '.mds-notification-kit-stamp',  'content', ['x', 'y', 'w', 'h', 'radius', 'bg', 'bw', 'bc']),
    ('text',        '#P1 #L .nr .nb p',                   '.mds-notification-row-text',    'content', ['x2', 'y', 'fs', 'lh', 'fw', 'col']),
    ('context',     '#P1 #L .nr .cx1',                    '.mds-notification-kit-context', 'content', ['x2', 'fs', 'lh', 'col']),
    ('time',        '#P1 #L .nr .nm1',                    '.mds-notification-row-time',    'content', ['x', 'y', 'fs', 'lh', 'col']),
    ('dot',         '#P1 #L .nr .nm1 i',                  '.mds-notification-row-dot',     'content', ['x', 'y', 'w', 'h', 'radius', 'bg']),
    ('due',         '#P1 #L .nr .du',                     '.mds-notification-row-due',      'tail', ['x2', 'y', 'h', 'radius', 'bg', 'fs', 'fw', 'col']),
    ('actions',     '#P1 #L .nr .na',                     '.mds-notification-row-actions',  'tail', ['x2', 'y', 'h']),
    ('action-main', '#P1 #L .nr .na button.p',            '.mds-notification-row-action--main', 'tail', ['x2', 'y', 'h', 'radius', 'bg', 'fs', 'fw', 'col']),
    ('action-quiet','#P1 #L .nr .na button.s',            '.mds-notification-row-action--quiet', 'tail', ['y', 'h', 'radius', 'bg', 'fs', 'fw', 'col']),
    ('result',      '#P1 #L .nr .dn0',                    '.mds-notification-row-result',  'tail', ['x2', 'y', 'h', 'fs', 'fw', 'col']),
    ('footer',      '#P1 #L .ft9',                        '.mds-notifications-page-footer', 'content', ['fs', 'col']),
]

# فروق موثقة لا تُحتسب فشلاً (كحكم السهم 14/12 في جزء السوق):
# - title.h: نموذج 40 (تسريب ارتفاع حبة البحث .s المشتركة) مقابل 24 —
#   كلاهما يتمركز 17px في منتصف الشريط 56 (يُقارَن yc).
# - due.lh وaction.lh: النموذج يرث 24 من الجسم مقابل رمز caption/label
#   20 في البناء — الشارة 24 والزر 40 ثابتان فيكفلان التمركز.
# - وجه «اسأل»: بلاطة بيضاء 40 وصورة 36 في النموذج مقابل شعار عارٍ 40
#   (قرار 78أ للمكتبة) — منطقة 48 تُقارَن وحدها.
NOTIF_DOC_DEVIATIONS = [
    'title.h: نموذج 40 (تسريب ارتفاع .s) مقابل 24 — التمركز yc 28 في الاثنين',
    'due.lh/action.lh: وراثة 24 من الجسم مقابل رمز 20 — شارة/زر ثابتا الارتفاع متمركزان',
    'وجه اسأل: بلاطة 40+صورة 36 في النموذج مقابل شعار عارٍ 40 (قرار 78أ)',
]

NOTIF_MEASURE_JS = """
(arg) => {
  const out = {};
  const anchor = document.querySelector(arg.anchor);
  if (!anchor) return null;
  const ar = anchor.getBoundingClientRect();
  out.anchor = { w: +ar.width.toFixed(2), h: +ar.height.toFixed(2) };
  out.contentY = null;
  const contentEl = document.querySelector(arg.contentAnchor);
  if (contentEl) {
    const cr = contentEl.getBoundingClientRect();
    out.contentY = +(cr.top - ar.top).toFixed(2);
  }
  out.tailY = null;
  const rowParts = (arg.rowBottomSels || []).map((s) => document.querySelector(s)).filter(Boolean);
  if (rowParts.length) {
    let bottom = -Infinity;
    for (const el of rowParts) {
      bottom = Math.max(bottom, el.getBoundingClientRect().bottom);
    }
    out.tailY = +(bottom - ar.top).toFixed(2);
  }
  for (const [name, sel] of arg.els) {
    const el = document.querySelector(sel);
    if (!el) { out[name] = null; continue; }
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const item = { x: +(r.left - ar.left).toFixed(2), y: +(r.top - ar.top).toFixed(2),
                   w: +r.width.toFixed(2), h: +r.height.toFixed(2) };
    item.x2 = +(item.x + item.w).toFixed(2);
    item.yc = +(item.y + item.h / 2).toFixed(2);
    let rad = cs.borderRadius;
    if (rad.includes('%')) {
      // استدارة بنسبة: تُحل إلى بكسل (50% من البعد على مربع = نصفه)
      const base = Math.min(r.width, r.height);
      const pct = parseFloat(rad) / 100;
      rad = +(base * pct).toFixed(2) + 'px';
    }
    item.radius = rad;
    item.bg = cs.backgroundColor;
    item.bw = cs.borderTopWidth; item.bc = cs.borderTopColor;
    item.fs = cs.fontSize; item.lh = cs.lineHeight; item.fw = cs.fontWeight;
    item.col = cs.color;
    out[name] = item;
  }
  return out;
}
"""

MODEL_PREP_JS = """
() => {
  // مخفية لوحة التحكم: الهاتف وحده بعرض النافذة (media ≤520 يمده)
  const ctl = document.querySelector('.ctl');
  if (ctl) ctl.style.display = 'none';
}"""

CONTENT_ANCHOR_MODEL = '#P1 #L .dy0 h2'
CONTENT_ANCHOR_BUILD = '.mds-notifications-page-day-title'
# حدّ سطر الشبكة الأول = أقصى أسفل (الصورة 48 / الجسم / الوقت) — ما
# تحت الجملة يبدأ بعده بهامشه، وعدد أسطر الجملة (نص المحاكاة أطول من
# نص العرض) يحرّك كل شيء تحتها فلا يقاس منها.
ROW_BOTTOM_MODEL = ['#P1 #L .nr .ld', '#P1 #L .nr .nb', '#P1 #L .nr .nm1']
ROW_BOTTOM_BUILD = ['.mds-notifications-page .mds-notification-kit-media',
                    '.mds-notifications-page .mds-notification-row-body',
                    '.mds-notifications-page .mds-notification-row-time']


def _collect_notif_model(page):
    """النموذج: صفحة المالك الكاملة (افتراضياً) بفتح الجرس — قياس الساكن
    كله ثم بعد «وافق بـ» يُقاس سطر النتيجة (.dn0)."""
    page.evaluate(MODEL_PREP_JS)
    page.locator('#bell').click()
    page.wait_for_timeout(500)
    els = [[n, ms] for (n, ms, bs, a, k) in NOTIF_ELEMENTS if ms]
    static = page.evaluate(NOTIF_MEASURE_JS, {
        'anchor': '#P1', 'contentAnchor': CONTENT_ANCHOR_MODEL,
        'rowBottomSels': ROW_BOTTOM_MODEL, 'els': els})
    page.locator('#P1 #L .na button.p').first.click()
    page.wait_for_timeout(400)
    res = page.evaluate(NOTIF_MEASURE_JS, {
        'anchor': '#P1', 'contentAnchor': CONTENT_ANCHOR_MODEL,
        'rowBottomSels': ROW_BOTTOM_MODEL,
        'els': [['result', '.dn0']]})
    static['result'] = res.get('result')
    return static


def _collect_notif_build(page):
    """البناء: المحاكاة (المفتاح مفتوح في dist القياس) — مالك ← الجرس،
    ثم «وافق» لقياس سطر النتيجة؛ ومعها شكل «رسالة الصباح» وجوداً."""
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=8000)
    page.wait_for_timeout(900)
    page.locator('button[aria-label^="الإشعارات"]').first.tap()
    page.wait_for_timeout(1100)
    els = [[n, bs] for (n, ms, bs, a, k) in NOTIF_ELEMENTS if bs]
    static = page.evaluate(NOTIF_MEASURE_JS, {
        'anchor': '.mds-notifications-page',
        'contentAnchor': CONTENT_ANCHOR_BUILD,
        'rowBottomSels': ROW_BOTTOM_BUILD, 'els': els})
    if static is not None:
        # «رسالة الصباح»: شكلها (micro-r4/1 §9) بلا نموذج يقيسها
        morn = page.evaluate("""() => {
          const el = document.querySelector('.sim-morning-message');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          const card = el.querySelector('.mds-surface');
          const cr = card ? card.getBoundingClientRect() : null;
          return { present: true, h: +r.height.toFixed(2),
                   cardH: cr ? +cr.height.toFixed(2) : null,
                   title: el.querySelector('.sim-morning-message-title')?.textContent ?? null,
                   line: el.querySelector('.sim-morning-message-line')?.textContent ?? null };
        }""")
        static['morning'] = morn
    approve = page.locator('.mds-notification-row-action--main').first
    approve.scroll_into_view_if_needed()
    page.wait_for_timeout(150)
    approve.tap()
    page.wait_for_timeout(500)
    res = page.evaluate(NOTIF_MEASURE_JS, {
        'anchor': '.mds-notifications-page',
        'contentAnchor': CONTENT_ANCHOR_BUILD,
        'rowBottomSels': ROW_BOTTOM_BUILD,
        'els': [['result', '.mds-notification-row-result']]})
    static['result'] = res.get('result')
    return static


def _notif_offsets(anchor, m_cy, b_cy, m_ty, b_ty):
    """إزاحات إعادة الإحالة بحسب المرساة: content من رأس اليوم، وtail
    من نهاية السياق، وpage بلا شيء."""
    if anchor == 'content':
        return (m_cy, b_cy)
    if anchor == 'tail':
        return (m_ty, b_ty)
    return None


def _cmp_notif(tag, m, b, anchor, keys, rows, fails, worst, cys):
    """مقارنة عنصر: المفاتيح المصرح بها وحدها تُقارَن — عناصر المحتوى
    تُعاد إحالتها إلى مرساة المحتوى (cys = إزاحة كل جانب على حدة:
    رسالة الصباح في البناء وحده)."""
    def add(field, model_v, build_v, d, ok):
        rows.append({'element': f'notif.{tag}', 'field': field,
                     'model': model_v, 'build': build_v, 'diff': d, 'ok': ok})
        if not ok:
            fails.append(f'notif.{tag}.{field}: model={model_v} build={build_v}')

    if m is None or b is None:
        add('presence', bool(m), bool(b), 0, False)
        return
    mm, bb = dict(m), dict(b)
    if cys is not None:
        m_cy, b_cy = cys
        mm['y'] = round(mm['y'] - m_cy, 2)
        bb['y'] = round(bb['y'] - b_cy, 2)
        mm['yc'] = round(mm['yc'] - m_cy, 2)
        bb['yc'] = round(bb['yc'] - b_cy, 2)
    for k in keys:
        mv, bv = mm[k], bb[k]
        if isinstance(mv, (int, float)):
            d = round(abs(mv - bv), 2)
            worst[0] = max(worst[0], d)
            add(k, mv, bv, d, d <= TOL)
        else:
            add(k, mv, bv, 0,
                str(mv).replace(' ', '') == str(bv).replace(' ', ''))


def _serve_sim_dist(port=5084):
    """خادم ثانٍ مستقل لبناء المحاكاة — sim_server يشارك وصلة
    /tmp/serve/micro-ui-design-system نفسها فلا يصلح لجذرين معاً،
    فيُخدم البناء من جذر وصلة خاص به (أساسه المطلق نفسه)."""
    import http.server
    import socketserver
    import tempfile
    import threading
    root = os.path.join(tempfile.gettempdir(), 'serve-sim')
    os.makedirs(f'{root}/micro-ui-design-system', exist_ok=True)
    link = f'{root}/micro-ui-design-system'
    dist = os.path.join(ROOT, 'ds', 'sim', 'dist')
    if os.path.islink(link) or os.path.isdir(link):
        os.system(f'rm -rf {link}')
    os.system(f'ln -s {dist} {link}')

    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=root, **kw)

        def end_headers(self):
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Service-Worker-Allowed', '/micro-ui-design-system/')
            super().end_headers()

        def log_message(self, *a):
            pass

    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', port), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def _run_notifications(base):
    rows, fails = [], []
    worst = [0.0]
    srv2 = _serve_sim_dist(5084)
    sim_base = 'http://127.0.0.1:5084/micro-ui-design-system/'
    try:
        _run_notifications_inner(base, sim_base, rows, fails, worst)
    finally:
        try:
            srv2.shutdown()
        except Exception:
            pass


def _run_notifications_inner(base, sim_base, rows, fails, worst):
    for vw, vh in NOTIF_VIEWPORTS:
        view = {'width': vw, 'height': vh}
        with browser_session('chromium') as msess:
            pm = msess.page(viewport=view, device_scale_factor=3,
                            has_touch=True, locale='ar')
            pm.goto(base + NOTIF_MODEL, wait_until='networkidle')
            pm.wait_for_timeout(300)
            model = _collect_notif_model(pm)
        with browser_session('chromium') as bsess:
            pb = bsess.page(viewport=view, device_scale_factor=3,
                            has_touch=True, is_mobile=True, locale='ar')
            pb.on('pageerror', lambda e: print('PAGEERROR:', str(e)[:200]))
            pb.goto(sim_base, wait_until='networkidle')
            build = _collect_notif_build(pb)
        if model is None or build is None:
            fails.append(f'notif@{vw}: measurement missing (model={bool(model)} build={bool(build)})')
            continue
        # إزاحة مرساة المحتوى في كل جانب (رسالة الصباح في البناء وحده)
        m_cy = model.pop('contentY') or 0
        b_cy = build.pop('contentY') or 0
        m_ty = model.pop('tailY') or 0
        b_ty = build.pop('tailY') or 0
        morning = build.pop('morning', None)
        if morning is not None and morning.get('present'):
            rows.append({'element': f'notif.{vw}.morning', 'field': 'form',
                         'model': '— (لا نموذج في 11؛ الشكل من micro-r4/1 §9)',
                         'build': f"بطاقة فوق القائمة {morning['h']}px: «{morning['title']}» — {morning['line']}",
                         'diff': 0, 'ok': True})
        for (name, ms, bs, anchor, keys) in NOTIF_ELEMENTS:
            if not (ms and bs):
                continue
            _cmp_notif(f'{vw}.{name}', model.get(name), build.get(name),
                       anchor, keys, rows, fails, worst, _notif_offsets(anchor, m_cy, b_cy, m_ty, b_ty))
    out = os.path.join(OUT_DIR, 'measure-notifications.json')
    with open(out, 'w', encoding='utf-8') as f:
        json.dump({'rows': rows, 'worst_px': worst[0],
                   'documented_deviations': NOTIF_DOC_DEVIATIONS,
                   'fails': fails}, f, ensure_ascii=False, indent=1)
    for r in rows:
        if not r['ok']:
            print(f"  DIFF notif {r['element']}.{r['field']}: model={r['model']} build={r['build']}")
    print(f'notif worst box diff: {worst[0]:.2f}px (tolerance {TOL})')
    if fails:
        print(f'NOTIF FAIL — {len(fails)} مخالفة:')
        for x in fails:
            print('  -', x)
        sys.exit(1)
    print('NOTIF PASS — صفحة الإشعارات مطابقة للنموذج ضمن بكسلين على 390 و360 (كروميوم — قاعدة الشاشات).')


if __name__ == '__main__':
    main()
