#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-chart-balance — دليل رأس الميزان MICRO-R7 (2/09-week-and-month
§أ) على البناء مقابل نموذج المالك W01–W03، محركين.

المرجع (states/W01.html): الرأس شبكة [48 | 1fr | 48] — «التالي» أولاً
(يمين RTL) زر دائرة فاتحة (radius-full، brand-selected-bg، سهم
arrow-right خام 22)، الوسط العنوان والتاريخ، «السابق» آخره. W02: الوسط
كله زر و«ارجع» بعد التاريخ بلون brand-text. W03: السابق يبهت
(surface-pressed وdisabled-fg — لا إخفاء).

المسبار يقيس على المختبر (standalone، قسم chart-balance) وعلى صفحات
النموذج نفسها بالمقاييس نفسها، على المحركين وعرضي 360 و320 وخط 100%
و200%: أعمدة الشبكة، حجم السهم واستدارته وألوانه، خط العنوان والتاريخ،
كلمة الرجوع ولونها، والمعطل بلونه لا بإخفائه — ثم يطابق أرقام البناء
بالنموذج ضمن ±0.5px.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

MODEL_DIR = ROOT / 'docs' / 'design-system' / 'micro-r7' / '2' / '09-week-and-month' / 'states'

READ_JS = """
(scopeSel) => {
  const root = document.querySelector(scopeSel);
  if (!root) return null;
  const header = root.querySelector('.mds-chart-balance-header');
  if (!header) return null;
  const r = (el) => { const b = el.getBoundingClientRect(); return { w: +b.width.toFixed(1), h: +b.height.toFixed(1), x: +b.x.toFixed(1) }; };
  const cs = (el) => getComputedStyle(el);
  const steps = Array.from(header.querySelectorAll('.mds-chart-balance-step'));
  const heading = header.querySelector('.mds-chart-balance-heading');
  const title = heading?.querySelector('.mds-chart-balance-title');
  const caption = heading?.querySelector('.mds-chart-balance-caption');
  const ret = heading?.querySelector('.mds-chart-balance-return');
  const read = (el) => {
    if (!el) return null;
    const c = cs(el);
    return {
      rect: r(el), radius: c.borderRadius, bg: c.backgroundColor,
      color: c.color, fontSize: c.fontSize, fontWeight: c.fontWeight,
      disabled: el.hasAttribute ? el.hasAttribute('disabled') : false,
      aria: el.getAttribute ? el.getAttribute('aria-label') : null,
      tag: el.tagName,
    };
  };
  return {
    grid: cs(header).gridTemplateColumns,
    headingCentered: heading ? Math.abs((heading.getBoundingClientRect().x + heading.getBoundingClientRect().width / 2) - (header.getBoundingClientRect().x + header.getBoundingClientRect().width / 2)) < 1.5 : null,
    nextBtn: read(steps[0]), prevBtn: read(steps[steps.length - 1]),
    nextFlip: steps[0]?.querySelector('svg')?.classList.contains('mds-icon-flip') ?? null,
    prevFlip: steps[steps.length - 1]?.querySelector('svg')?.classList.contains('mds-icon-flip') ?? null,
    heading: heading ? { tag: heading.tagName, minH: cs(heading).minHeight, aria: heading.getAttribute('aria-label') } : null,
    title: read(title), caption: read(caption), ret: read(ret),
    captionText: caption ? caption.textContent : null,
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


for engine in ('chromium', 'webkit'):
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    try:
        with browser_session(engine) as session:
            # the model pages first (360, 100%)
            model = {}
            for state in ('W01', 'W02', 'W03'):
                page = session.page(viewport={'width': 360, 'height': 780})
                page.goto(f'file://{MODEL_DIR}/{state}.html', wait_until='load', timeout=30000)
                page.wait_for_timeout(250)
                model[state] = page.evaluate(READ_JS, 'section.mds-chart-balance')
                page.close()
            # the lab build: the live card at rest and stepped back
            page = session.page(viewport={'width': 360, 'height': 780}, has_touch=True)
            page.goto(url, wait_until='domcontentloaded', timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(500)
            live = page.evaluate(READ_JS, '[data-ds-check="chart-balance-live"] .mds-chart-balance')
            tag = f'{engine}/lab-360'
            check(f'{tag}/grid', live['grid'] == model['W01']['grid'], f"lab={live['grid']} model={model['W01']['grid']}")
            check(f'{tag}/heading-centered', live['headingCentered'] is True)
            check(f'{tag}/next-first', live['nextBtn']['aria'] == 'الأسبوع التالي' and live['prevBtn']['aria'] == 'الأسبوع السابق',
                  f"next={live['nextBtn']['aria']}")
            check(f'{tag}/no-flip', live['nextFlip'] is False and live['prevFlip'] is False)
            for part in ('nextBtn', 'prevBtn', 'title', 'caption'):
                for prop in ('w', 'h', 'radius', 'bg', 'color', 'fontSize'):
                    a = live[part]['rect'][prop] if prop in ('w', 'h') else live[part][prop]
                    b = model['W01'][part]['rect'][prop] if prop in ('w', 'h') else model['W01'][part][prop]
                    if b in (None, '') and a in (None, ''):
                        continue
                    if prop in ('w', 'h'):
                        check(f'{tag}/{part}-{prop}', close(a, b), f'lab={a} model={b}')
                    elif prop in ('radius', 'bg', 'color', 'fontSize'):
                        check(f'{tag}/{part}-{prop}', a == b, f'lab={a} model={b}')
            # step back on the live card: the middle becomes the return button
            prev_btn = page.locator('[data-ds-check="chart-balance-live"] button[aria-label="الأسبوع السابق"]')
            prev_btn.scroll_into_view_if_needed()
            box = prev_btn.bounding_box()
            page.touchscreen.tap(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
            page.wait_for_timeout(400)
            away = page.evaluate(READ_JS, '[data-ds-check="chart-balance-live"] .mds-chart-balance')
            check(f'{tag}/return-middle-button', away['heading']['tag'] == 'BUTTON',
                  f"tag={away['heading']['tag']}")
            check(f'{tag}/return-aria', away['heading']['aria'] == 'الأسبوع الماضي، ارجع لهذا الأسبوع',
                  f"aria={away['heading']['aria']}")
            check(f'{tag}/return-word', 'ارجع' in (away['captionText'] or ''),
                  f"caption={away['captionText']}")
            check(f'{tag}/return-color', away['ret'] and away['ret']['color'] == model['W02']['ret']['color'],
                  f"lab={away['ret'] and away['ret']['color']} model={model['W02']['ret']['color']}")
            check(f'{tag}/return-weight', away['ret'] and away['ret']['fontWeight'] == model['W02']['ret']['fontWeight'])
            # the disabled next at rest: faded by COLOR (surface-pressed +
            # disabled-fg), never hidden — vs W01's disabled next
            check(f'{tag}/disabled-colors', live['nextBtn']['disabled'] and live['nextBtn']['bg'] == model['W01']['nextBtn']['bg']
                  and live['nextBtn']['color'] == model['W01']['nextBtn']['color'],
                  f"lab bg={live['nextBtn']['bg']}/{live['nextBtn']['color']} model={model['W01']['nextBtn']['bg']}/{model['W01']['nextBtn']['color']}")
            # 320 and 200%: the card keeps its anatomy (no overflow probed
            # by the layout gates; here: the grid and the circles hold)
            for width, font in ((320, 100), (360, 200)):
                page.evaluate(f"document.documentElement.style.fontSize='{font}%'")
                page.evaluate(f"window.resizeTo({width}, 780)")
                page.set_viewport_size({'width': width, 'height': 780})
                page.wait_for_timeout(350)
                d = page.evaluate(READ_JS, '[data-ds-check="chart-balance-live"] .mds-chart-balance')
                check(f'{engine}/lab-{width}-{font}%/steps-hold',
                      close(d['nextBtn']['rect']['w'], 48) and close(d['nextBtn']['rect']['h'], 48),
                      f"step={d['nextBtn']['rect']['w']}×{d['nextBtn']['rect']['h']} grid={d['grid']}")
                check(f'{engine}/lab-{width}-{font}%/centered', d['headingCentered'] is True)
            page.close()
    finally:
        server.stop()

LIVE_FP_JS = """
() => {
  const sec = document.querySelector('section#chart-balance');
  let fp = 0;
  const txt = sec.textContent || '';
  for (let k = 0; k < txt.length; k++) fp = (fp * 31 + txt.charCodeAt(k)) | 0;
  return { fp, heads: Array.from(sec.querySelectorAll('.mds-chart-balance-title')).map((e) => e.textContent).join('|') };
}
"""

LIVE_BTN_JS = """
(n) => {
  const els = Array.from(document.querySelectorAll('section#chart-balance button, section#chart-balance [role="button"]'))
    .filter((el) => el.offsetParent !== null);
  if (n >= els.length) return null;
  const el = els[n];
  el.scrollIntoView({ block: 'center' });
  const b = el.getBoundingClientRect();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2,
           label: el.getAttribute('aria-label') || el.textContent.trim().slice(0, 22),
           disabled: el.hasAttribute('disabled') };
}
"""

COUNT_JS = """
() => Array.from(document.querySelectorAll('section#chart-balance button, section#chart-balance [role="button"]'))
  .filter((el) => el.offsetParent !== null).length
"""


def live_round(results):
    for engine in ('chromium', 'webkit'):
        server = LocalServer(ROOT / 'previews' / 'ds-lab')
        url = server.start() + '/standalone.html?view=catalog&tools=1'
        dead = []
        pressed = 0
        try:
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780}, has_touch=True)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                wait_lab_ready(page)
                page.wait_for_timeout(500)
                total = page.evaluate(COUNT_JS)
                for n in range(total):
                    info = page.evaluate(LIVE_BTN_JS, n)
                    if info is None or info['disabled']:
                        continue
                    before = page.evaluate(LIVE_FP_JS)
                    page.touchscreen.tap(info['x'], info['y'])
                    page.wait_for_timeout(350)
                    after = page.evaluate(LIVE_FP_JS)
                    pressed += 1
                    if before == after:
                        dead.append(str(n) + ':' + str(info['label']))
                ok = not dead and pressed > 0
                results.append({'check': engine + '/live', 'ok': ok, 'detail': 'pressed=' + str(pressed) + ' dead=' + str(dead)})
                print(('OK  ' if ok else 'FAIL') + ' ' + engine + '/live - pressed=' + str(pressed) + ', dead=' + (str(dead) if dead else 'none'))
        finally:
            server.stop()


live_round(results)

OUT = ROOT / 'reports' / 'chart-balance-r7' / 'geometry.json'
OUT.parent.mkdir(parents=True, exist_ok=True)
failed = [r for r in results if not r['ok']]
OUT.write_text(json.dumps({'results': results, 'failed': len(failed)}, ensure_ascii=False, indent=1), encoding='utf-8')
print(f'total: {len(results)} ok={len(results) - len(failed)} failed={len(failed)}')
print('PROBE-3-CHART-BALANCE: ' + ('PASS' if not failed else 'FAIL'))
sys.exit(1 if failed else 0)
