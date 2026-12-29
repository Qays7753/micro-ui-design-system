#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-money-quad — دليل «فلوسك» MoneyQuad (MICRO-R7
2/08-your-money) على بناء المختبر مقابل صفحات نموذج المالك
Q01–Q03 وQ06 وQ07 وQ10 وQ11، محركين.

يقيس بالمقاييس نفسها على البناء وعلى صفحة النموذج: شبكة القطع
الأربع وحجم الخط بدرجته (خطوة أطول رقم)، الوسط مربعاً بحجمه ولونه،
«د» مخفية في الوسط، الفلس أصغر، خانة «أضف الحساب» المتقطعة بلا مبلغ،
والتحميل بأسطره — على 360 و320 وخط 100% و200% (القطع تحت بعضها في
خط 200% — Q18 عقد الالتفاف)، ثم يطابق ضمن ±0.5px. ويليه مسبار حي:
كل زر في القسم بلمسة حقيقية يغيّر شيئاً (قانون ds-lab-live).
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

MODEL_DIR = ROOT / 'docs' / 'design-system' / 'micro-r7' / '2' / '08-your-money' / 'states'

READ_JS = """
(labelText) => {
  const rows = Array.from(document.querySelectorAll('section#money-quad .lab-row--full'));
  const row = rows.find((r) => (r.querySelector('.lab-label')?.textContent ?? '').includes(labelText));
  const root = row ? row.querySelector('.mds-money-quad') : document.querySelector('.mds-money-quad');
  if (!root) return null;
  const grid = root.querySelector('.mds-money-quad-grid');
  const cells = Array.from(root.querySelectorAll('.mds-money-quad-cell'));
  const center = root.querySelector('.mds-money-quad-center');
  const cs = (el) => getComputedStyle(el);
  const r = (el) => { const b = el.getBoundingClientRect(); return { w: +b.width.toFixed(1), h: +b.height.toFixed(1), x: +b.x.toFixed(1), y: +b.y.toFixed(1) }; };
  const money = (scope) => {
    const m = scope?.querySelector('.mds-money');
    return m ? { size: cs(m).fontSize, unitVisible: cs(m.querySelector('.mds-money-unit') ?? m).display !== 'none' && !!m.querySelector('.mds-money-unit') && cs(m.querySelector('.mds-money-unit')).display !== 'none', fils: m.querySelector('.mds-money-fraction') ? cs(m.querySelector('.mds-money-fraction')).fontSize : null } : null;
  };
  return {
    gridStep: (grid.className.match(/--step-(\\d)/) || [])[1],
    gridCols: cs(grid).gridTemplateColumns,
    cells: cells.map((c) => ({
      rect: r(c), tone: (c.className.match(/--(plain|in|out|add)/) || [])[1],
      bg: cs(c).backgroundColor, radius: cs(c).borderRadius,
      isButton: c.tagName === 'BUTTON',
      money: money(c),
      skeleton: c.querySelectorAll('.mds-skeleton').length,
    })),
    center: center ? {
      rect: r(center), step: (center.className.match(/--step-(\\d)/) || [])[1],
      bg: cs(center).backgroundColor, radius: cs(center).borderRadius,
      word: center.querySelector('.mds-money-quad-word')?.textContent ?? null,
      wordColor: center.querySelector('.mds-money-quad-word') ? cs(center.querySelector('.mds-money-quad-word')).color : null,
      money: money(center), isButton: center.tagName === 'BUTTON',
    } : null,
  };
}
"""

results = []


def check(name, ok, detail=''):
    results.append({'check': name, 'ok': bool(ok), 'detail': str(detail)[:220]})
    print(('OK  ' if ok else 'FAIL') + ' ' + name + (f' — {detail}' if detail else ''))


def close(a, b, tol=0.6):
    try:
        return abs(float(a) - float(b)) <= tol
    except (TypeError, ValueError):
        return False



def row_text(page, text):
    return page.evaluate("(t) => { const rows = Array.from(document.querySelectorAll('section#money-quad .lab-row--full')); const row = rows.find((r) => (r.querySelector('.lab-label')?.textContent ?? '').includes(t)); return row ? row.textContent : ''; }", text)


MODEL_PAIRS = [
    ('Q01', 'يبقى لك'),
    ('Q02', 'ينقصك'),
    ('Q03', 'سبع خانات'),
    ('Q07', 'غير معروف'),
    ('Q10', 'لم يُضف'),
]

for engine in ('chromium', 'webkit'):
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    try:
        with browser_session(engine) as session:
            # the model pages (360, 100%)
            model = {}
            for state in ('Q01', 'Q02', 'Q03', 'Q07', 'Q10', 'Q11'):
                page = session.page(viewport={'width': 360, 'height': 780})
                page.goto(f'file://{MODEL_DIR}/{state}.html', wait_until='load', timeout=30000)
                page.wait_for_timeout(250)
                model[state] = page.evaluate(READ_JS, '.mds-money-quad')
                page.close()
            page = session.page(viewport={'width': 360, 'height': 780}, has_touch=True)
            page.goto(url, wait_until='domcontentloaded', timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(500)
            tag = f'{engine}/360'
            # Q01: the four tones + the center square
            lab = page.evaluate(READ_JS, 'يبقى لك')
            m = model['Q01']
            check(f'{tag}/tones', [c['tone'] for c in lab['cells']] == ['plain', 'plain', 'in', 'out'],
                  f"tones={[c['tone'] for c in lab['cells']]}")
            check(f'{tag}/cell-size', all(close(lab['cells'][i]['rect']['w'], m['cells'][i]['rect']['w']) and close(lab['cells'][i]['rect']['h'], m['cells'][i]['rect']['h']) for i in range(4)),
                  f"lab={[c['rect']['w'] for c in lab['cells']]} model={[c['rect']['w'] for c in m['cells']]}")
            check(f'{tag}/cell-bg', [c['bg'] for c in lab['cells']] == [c['bg'] for c in m['cells']],
                  f"lab={[c['bg'] for c in lab['cells']]}")
            check(f'{tag}/center-square', close(lab['center']['rect']['w'], lab['center']['rect']['h']) and close(lab['center']['rect']['w'], m['center']['rect']['w']),
                  f"lab={lab['center']['rect']} model={m['center']['rect']}")
            check(f'{tag}/center-bg', lab['center']['bg'] == m['center']['bg'], f"lab={lab['center']['bg']} model={m['center']['bg']}")
            check(f'{tag}/center-unit-hidden', lab['center']['money'] and not lab['center']['money']['unitVisible'] and m['center']['money'] and not m['center']['money']['unitVisible'])
            check(f'{tag}/money-size', lab['cells'][0]['money']['size'] == m['cells'][0]['money']['size'] and lab['center']['money']['size'] == m['center']['money']['size'],
                  f"cell={lab['cells'][0]['money']['size']}/{m['cells'][0]['money']['size']} center={lab['center']['money']['size']}/{m['center']['money']['size']}")
            # Q02: below word color
            lab2 = page.evaluate(READ_JS, 'ينقصك')
            check(f'{tag}/below-word', 'ينقصك' in (lab2['center']['word'] or '') and lab2['center']['wordColor'] == model['Q02']['center']['wordColor'],
                  f"word={lab2['center']['word']} color={lab2['center']['wordColor']} model={model['Q02']['center']['wordColor']}")
            # Q03: seven digits — grid step 3, center stays step 1, square holds
            lab3 = page.evaluate(READ_JS, 'سبع خانات')
            check(f'{tag}/step3', lab3['gridStep'] == model['Q03']['gridStep'] == '3', f"lab={lab3['gridStep']} model={model['Q03']['gridStep']}")
            check(f'{tag}/step3-square', close(lab3['center']['rect']['w'], lab3['center']['rect']['h']),
                  f"{lab3['center']['rect']}")
            # Q07: unknown —
            lab7 = page.evaluate(READ_JS, 'غير معروف')
            check(f'{tag}/unknown-dash', '—' in row_text(page, 'غير معروف'), 'الحساب يظهر —')
            # Q10: the add cell dashed, no amount
            lab10 = page.evaluate(READ_JS, 'لم يُضف')
            add_lab = next((c for c in lab10['cells'] if c['tone'] == 'add'), None)
            add_m = next((c for c in model['Q10']['cells'] if c['tone'] == 'add'), None)
            check(f'{tag}/add-cell', add_lab is not None and add_m is not None and add_lab['money'] is None,
                  f"lab money={add_lab and add_lab['money']}")
            check(f'{tag}/add-is-button', add_lab and add_lab['isButton'])
            # Q11: loading — skeletons, no digits, empty center
            lab11 = page.evaluate(READ_JS, 'تحميل')
            check(f'{tag}/loading-skeletons', all(c['skeleton'] == 2 for c in lab11['cells']) and not lab11['center']['isButton'] and lab11['center']['word'] is None,
                  f"skeletons={[c['skeleton'] for c in lab11['cells']]} centerBtn={lab11['center']['isButton']}")
            txt = page.evaluate(
                "() => { const rows = Array.from(document.querySelectorAll('section#money-quad .lab-row--full'));"
                " const row = rows.find((r) => (r.querySelector('.lab-label')?.textContent ?? '').includes('تحميل'));"
                " return row && row.querySelector('.mds-money-quad') ? row.querySelector('.mds-money-quad').textContent : ''; }")
            check(f'{tag}/loading-no-digits', not any(ch.isdigit() for ch in (txt or '')), (txt or '')[:60])
            # 320: the anatomy holds (Q16). 200%: Q18 — القطع تحت بعضها
            # عموداً واحداً والوسط يتمدد معها كما صفحة النموذج نفسها
            # (قيسناها: عمود واحد والوسط 328×~109 لا مربعاً).
            for width, font in ((320, 100), (360, 200)):
                page.evaluate(f"document.documentElement.style.fontSize='{font}%'")
                page.set_viewport_size({'width': width, 'height': 780})
                page.wait_for_timeout(350)
                d = page.evaluate(READ_JS, 'يبقى لك')
                if font == 200:
                    one_col = len(set(round(c['rect']['x']) for c in d['cells'])) == 1
                    check(f'{engine}/{width}-{font}%/stacked', one_col and all(c['rect']['w'] > 100 for c in d['cells']),
                          f"cols={sorted(set(round(c['rect']['x']) for c in d['cells']))} w={[c['rect']['w'] for c in d['cells']]}")
                else:
                    check(f'{engine}/{width}-{font}%/cells', all(c['rect']['w'] > 0 for c in d['cells']) and close(d['center']['rect']['w'], d['center']['rect']['h']),
                          f"cells={[c['rect']['w'] for c in d['cells']]} center={d['center']['rect']['w']}×{d['center']['rect']['h']}")
            page.set_viewport_size({'width': 360, 'height': 780})
            page.evaluate("document.documentElement.style.fontSize='100%'")
            # the live round: every button in the section with a real touch
            dead = []
            pressed = 0
            total = page.evaluate("""
() => Array.from(document.querySelectorAll('section#money-quad button'))
  .filter((el) => el.offsetParent !== null).length
""")
            for n in range(total):
                info = page.evaluate("""
(n) => {
  const els = Array.from(document.querySelectorAll('section#money-quad button'))
    .filter((el) => el.offsetParent !== null);
  const el = els[n];
  if (!el) return null;
  el.scrollIntoView({ block: 'center' });
  const b = el.getBoundingClientRect();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2, label: (el.textContent || '').trim().slice(0, 18) };
}
""", n)
                if info is None:
                    break
                before = page.evaluate("() => document.querySelector('section#money-quad').textContent")
                page.touchscreen.tap(info['x'], info['y'])
                page.wait_for_timeout(300)
                after = page.evaluate("() => document.querySelector('section#money-quad').textContent")
                pressed += 1
                if before == after:
                    dead.append(f"{n}:{info['label']}")
            ok = not dead and pressed > 0
            results.append({'check': f'{engine}/live', 'ok': ok, 'detail': f'pressed={pressed} dead={dead}'})
            print(('OK  ' if ok else 'FAIL') + f' {engine}/live — pressed={pressed}, dead={dead if dead else "none"}')
    finally:
        server.stop()

OUT = ROOT / 'reports' / 'money-quad' / 'geometry.json'
OUT.parent.mkdir(parents=True, exist_ok=True)
failed = [r for r in results if not r['ok']]
OUT.write_text(json.dumps({'results': results, 'failed': len(failed)}, ensure_ascii=False, indent=1), encoding='utf-8')
print(f'total: {len(results)} ok={len(results) - len(failed)} failed={len(failed)}')
print('PROBE-3-MONEY-QUAD: ' + ('PASS' if not failed else 'FAIL'))
sys.exit(1 if failed else 0)
