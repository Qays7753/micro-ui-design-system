#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-period-live — ds-lab-live بمسبار قسم PeriodSwitcher (الوكيل
الثالث، MICRO-R7 2/09 §ب): يضغط كل زر تفاعلي في قسم period-switcher بلمس
حقيقي بالإحداثيات (touchscreen.tap — لا click من JS) على المحركين.

حكم البوابة نفسه — تغيّر العنصر نفسه أو استبداله أو تغيّر الصفحة — مع
سياق القسم:
  - زر التسمية (متعدد الأحجام) يفتح ورقة الحجم: تُحسب الورقة تغييراً،
    ثم تُغلق بزرها قبل الاستمرار (لا يعطّل الضغط التالي).
  - الوسط (ارجع لليوم) لا يغيّر شيئاً في موضعه الساكن — يُبعد الصف
    أولاً بسهمه ثم يُضغط: الرجوع تغيير.
  - السهم المعطّل (max) يُتخطى (عقد ds-lab-live للمعطّل).
كل ضغطة تُقارن ببصمة القسم (نصه وهندسة بطاقاته) قبل وبعد."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

FINGERPRINT_JS = """
() => {
  const sec = document.querySelector('section#period-switcher');
  let fp = 0;
  const txt = sec.textContent || '';
  for (let k = 0; k < txt.length; k++) fp = (fp * 31 + txt.charCodeAt(k)) | 0;
  const bars = Array.from(sec.querySelectorAll('.mds-period-bar')).map((b) => ({
    away: b.className.includes('--away'),
    now: (b.querySelector('.mds-period-bar-now')?.textContent || '').trim(),
  }));
  const cards = Array.from(sec.querySelectorAll('.mds-period-card-title, .mds-period-card-sub'))
    .map((e) => e.textContent).join('|');
  return { fp, bars, cards, sheet: document.querySelector('.mds-sheet') !== null };
}
"""

ROW_BTN_JS = """
(args) => {
  const [mark, which] = args;
  const row = document.querySelector(`section#period-switcher [data-ds-check="${mark}"]`);
  const scope = row || document.querySelector('section#period-switcher');
  const els = Array.from(scope.querySelectorAll('button, [role="button"]'))
    .filter((el) => el.offsetParent !== null);
  let el = null;
  if (which === 'next') el = els.find((b) => /التالي/.test(b.getAttribute('aria-label') || ''));
  else if (which === 'prev') el = els.find((b) => /السابق/.test(b.getAttribute('aria-label') || ''));
  else if (which === 'middle') el = els.find((b) => /ارجع لليوم/.test(b.getAttribute('aria-label') || ''));
  else if (which === 'label') el = els.find((b) => /غيّر الفترة/.test(b.getAttribute('aria-label') || ''));
  else if (which === 'first') el = els[0];
  if (!el) return null;
  el.scrollIntoView({ block: 'center' });
  const b = el.getBoundingClientRect();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2,
           label: el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24),
           disabled: el.hasAttribute('disabled') };
}
"""

CLOSE_SHEET_JS = """
() => {
  const sheet = document.querySelector('.mds-sheet');
  if (!sheet) return false;
  const btn = sheet.querySelector('button[aria-label]');
  const dismiss = Array.from(sheet.querySelectorAll('button'))
    .find((b) => /إلغاء|أغلق/.test(b.getAttribute('aria-label') || b.textContent || ''));
  const target = dismiss || btn;
  if (target) { target.scrollIntoView({ block: 'center' }); const b = target.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }
  return false;
}
"""

# (row-mark, button-kind) pairs — the order guarantees live state changes.
PLAN = [
    ('period-bar-current', 'next'),
    ('period-bar-current', 'middle'),
    ('period-bar-current', 'prev'),
    ('period-bar-away', 'middle'),
    ('period-bar-away', 'next'),
    ('period-bar-away', 'middle'),
    ('period-bar-week-fold', 'next'),
    ('period-bar-week-fold', 'middle'),
    ('period-bar-week-fold', 'prev'),
    ('period-card-current', 'prev'),
    ('period-card-current', 'prev'),
    ('period-card-far', 'next'),
    ('period-card-far', 'next'),
]

results = []
for engine in ('chromium', 'webkit'):
    kind, val = resolve_page_target(None)
    server, url = val
    url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
    dead = []
    pressed = 0
    try:
        with browser_session(engine) as session:
            page = session.page(**{**DEFAULT_CONTEXT, 'has_touch': True})
            page.goto(url, wait_until='load', timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(500)
            # the month-only static row (no data-ds-check): its arrows by index
            static_row = page.evaluate("""
() => {
  const rows = Array.from(document.querySelectorAll('section#period-switcher .lab-row'));
  const row = rows.find((r) => r.querySelector('.mds-period-bar') && !r.getAttribute('data-ds-check'));
  if (!row) return null;
  const els = Array.from(row.querySelectorAll('button')).filter((el) => el.offsetParent !== null);
  const el = els[0];
  el.scrollIntoView({ block: 'center' });
  const b = el.getBoundingClientRect();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2, label: el.getAttribute('aria-label') };
}
""")
            if static_row:
                before = page.evaluate(FINGERPRINT_JS)
                page.touchscreen.tap(static_row['x'], static_row['y'])
                page.wait_for_timeout(320)
                after = page.evaluate(FINGERPRINT_JS)
                pressed += 1
                if before == after:
                    dead.append(f"static:{static_row['label']}")
            for mark, which in PLAN:
                info = page.evaluate(ROW_BTN_JS, [mark, which])
                if info is None:
                    dead.append(f'{mark}/{which}:not-found')
                    continue
                if info['disabled']:
                    continue
                before = page.evaluate(FINGERPRINT_JS)
                page.touchscreen.tap(info['x'], info['y'])
                page.wait_for_timeout(350)
                after = page.evaluate(FINGERPRINT_JS)
                pressed += 1
                if before == after:
                    dead.append(f"{mark}/{which}:{info['label']}")
                # close a sheet the label button opened
                if after.get('sheet'):
                    xy = page.evaluate(CLOSE_SHEET_JS)
                    if xy:
                        page.touchscreen.tap(xy['x'], xy['y'])
                        page.wait_for_timeout(350)
            # the multi-size rows: label (sheet), arrows, jump
            multi = page.evaluate("""
() => {
  const sec = document.querySelector('section#period-switcher');
  const rows = Array.from(sec.querySelectorAll('.lab-row'));
  const row = rows[0];
  const els = Array.from(row.querySelectorAll('button')).filter((el) => el.offsetParent !== null);
  return els.map((el) => {
    el.scrollIntoView({ block: 'center' });
    const b = el.getBoundingClientRect();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2,
             label: el.getAttribute('aria-label') || '', disabled: el.hasAttribute('disabled') };
  });
}
""")
            for info in multi:
                if info['disabled'] or 'غيّر الفترة' not in info['label']:
                    continue
                before = page.evaluate(FINGERPRINT_JS)
                page.touchscreen.tap(info['x'], info['y'])
                page.wait_for_timeout(400)
                after = page.evaluate(FINGERPRINT_JS)
                pressed += 1
                if not after.get('sheet'):
                    dead.append(f"multi-label:{info['label'][:24]} (لم تفتح الورقة)")
                xy = page.evaluate(CLOSE_SHEET_JS)
                if xy:
                    page.touchscreen.tap(xy['x'], xy['y'])
                    page.wait_for_timeout(350)
    finally:
        pass
    ok = not dead and pressed > 0
    results.append({'engine': engine, 'ok': ok, 'pressed': pressed, 'dead': dead})
    print(f"[{engine}] pressed {pressed}, dead: {dead if dead else 'none'} -> {'OK' if ok else 'FAIL'}")

OUT = ROOT / 'reports' / 'period-bar' / 'live-probe.json'
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps({'results': results}, ensure_ascii=False, indent=1), encoding='utf-8')
ok = all(r['ok'] for r in results)
print('PROBE-3-PERIOD-LIVE: ' + ('PASS' if ok else 'FAIL'))
sys.exit(0 if ok else 1)
