#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r4-time-direction — ع4 (تقرير المنسق 25/12/2026): «ص 10:00» بدل «10:00 ص».

السبب: عزل السطر كله بـbdi dir="ltr" حول الوقت ومعه الحرف ص/م — فيصير
الحرف على يمين الأرقام (ترتيب لاتيني) بدل يسارها (ترتيب عربي صحيح).
التصليح: العزل للأرقام وحدها (IsolatedText) والحرف خارجه في سياق RTL.

هذا المسبار يقيس على البناء (لا في jsdom) وعلى المحركين أن:
  1. حرف ص أو م يقف على يسار الأرقام كلها (letter.x + letter.width <=
     min(digit.x)) في حقل TimePicker، ورأس الورقة، ورقائق SlotPicker،
     وقيمة ObjectRow النصية (عينة المختبر).
  2. الأرقام نفسها لا تنقلب داخلياً (ترتيب بصري متزايد من اليسار:
     «10:00» لا «00:01»).
فشل أي بند = عيب ع4 قائم.

Usage (من جذر المستودع، بعد بناء المختبر):
  uv run python tools/ds-gates/probe-r4-time-direction.py
يكتب reports/ds-standard/r4-time-direction.json
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, DEFAULT_CONTEXT, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT = ROOT / 'reports' / 'ds-standard'

# Per-character rects of one element's text: the letter (ص/م) and the digit
# run positions, for the LEFT-of-the-number assertion.
MEASURE_JS = """
(sel) => {
  const el = document.querySelector(sel);
  if (!el) return null;
  const chars = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    for (let i = 0; i < node.textContent.length; i++) {
      const ch = node.textContent[i];
      if (/\\s/.test(ch)) continue;
      const range = document.createRange();
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const rects = range.getClientRects();
      if (!rects.length) continue;
      chars.push({ ch, x: rects[0].x, w: rects[0].width });
    }
  }
  if (!chars.length) return null;
  const letter = chars.filter((c) => c.ch === 'ص' || c.ch === 'م');
  const digits = chars.filter((c) => /[0-9]/.test(c.ch));
  if (!letter.length || !digits.length) return { chars, letter: null, digits: null };
  return {
    text: chars.map((c) => c.ch).join(''),
    letter: { ch: letter[0].ch, x: letter[0].x, right: letter[0].x + letter[0].w },
    digitsMinX: Math.min(...digits.map((d) => d.x)),
    digitOrderOk: digits.every((d, i) => i === 0 || digits[i - 1].x <= d.x + 1),
  };
}
"""

# Targets: the TimePicker field text, the sheet head value (after opening
# the sheet), the SlotPicker chips, and the ObjectRow time-like value in
# the manage garden.
TARGETS = [
    ('timepicker-field', None, '.mds-time-field-text'),
    ('slotpicker-chip', None, '.mds-slot-picker-slot'),
    ('objectrow-value', None, '.mds-object-row-value'),
]

FIND_BY_TEXT_JS = """
(prefix) => {
  // the ObjectRow value column whose text starts with digits and ends
  // with ص/م («4:00 م» — the manage garden's appointment rows)
  const values = Array.from(document.querySelectorAll('.mds-object-row-value'))
    .filter((el) => /\\d{1,2}:\\d{2}\\s*[صم]/.test(el.textContent || ''));
  return values.length ? { ok: true, n: values.length } : { ok: false };
}
"""


def run(engine, url, report):
    problems = []
    measured = []
    with browser_session(engine) as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until='load', timeout=30000)
        wait_lab_ready(page)
        page.wait_for_timeout(400)

        # 1) ع4 walk the USER path: open the field's sheet, pick «4:00 م»
        # (the م segment, hour 4, minute 00, apply) — then the FIELD
        # carries a time with the letter for the position measurement.
        page.evaluate(
            """() => { const s = document.getElementById('time-picker');
                       if (s) s.scrollIntoView({block: 'center'}); }"""
        )
        page.wait_for_timeout(200)
        opened = page.evaluate(
            """() => { const box = document.querySelector('#time-picker .mds-picker-field-box');
                       if (!box) return false; box.click(); return true; }"""
        )
        if not opened:
            problems.append('timepicker-field: لم يوجد حقل الوقت في المختبر')
        else:
            page.wait_for_timeout(500)
            page.evaluate(
                """() => { const pm = Array.from(document.querySelectorAll('.mds-sheet button'))
                              .find((b) => b.textContent.trim() === 'م');
                           if (pm) pm.click(); }"""
            )
            page.wait_for_timeout(250)
            page.evaluate(
                """() => { const h = Array.from(document.querySelectorAll('.mds-sheet [role="radio"]'))
                              .find((b) => b.getAttribute('aria-label') === '4');
                           if (h) h.click(); }"""
            )
            page.wait_for_timeout(250)
            page.evaluate(
                """() => { const m = Array.from(document.querySelectorAll('.mds-sheet [role="radio"]'))
                              .find((b) => b.getAttribute('aria-label') === '00');
                           if (m) m.click(); }"""
            )
            page.wait_for_timeout(250)
            # measure the SHEET head draft BEFORE applying («4:00 م»)
            m2 = page.evaluate(MEASURE_JS, '.mds-time-sheet-value')
            measured.append(('timepicker-sheet-value', m2))
            if m2 and m2.get('letter'):
                if m2['letter']['right'] > m2['digitsMinX'] + 1:
                    problems.append(
                        f"timepicker-sheet-value: الحرف «{m2['letter']['ch']}» على يمين الأرقام "
                        f"(letter.right={m2['letter']['right']:.1f} > digits.minX={m2['digitsMinX']:.1f})")
                if not m2['digitOrderOk']:
                    problems.append('timepicker-sheet-value: الأرقام منقلبة داخلياً')
            else:
                problems.append('timepicker-sheet-value: لم يقس رأس الورقة (لا حرف في المسودة)')
            page.evaluate(
                """() => { const apply = Array.from(document.querySelectorAll('.mds-sheet button'))
                              .find((b) => b.textContent.includes('اعتمد'));
                           if (apply) apply.click(); }"""
            )
            page.wait_for_timeout(450)

        # 2) the FIELD now carries «4:00 م» — measure it.
        m = page.evaluate(MEASURE_JS, '#time-picker .mds-time-field-text')
        measured.append(('timepicker-field', m))
        if not m or not m.get('letter'):
            problems.append('timepicker-field: لا قيمة وقت في الحقل بعد الاختيار')
        else:
            if m['letter']['right'] > m['digitsMinX'] + 1:
                problems.append(
                    f"timepicker-field: الحرف «{m['letter']['ch']}» على يمين الأرقام "
                    f"(letter.right={m['letter']['right']:.1f} > digits.minX={m['digitsMinX']:.1f})")
            if not m['digitOrderOk']:
                problems.append('timepicker-field: الأرقام منقلبة داخلياً')

        # 3) the SlotPicker chips (the orders garden)
        page.evaluate(
            """() => { const s = document.getElementById('slot-picker');
                       if (s) s.scrollIntoView({block: 'center'}); }"""
        )
        page.wait_for_timeout(200)
        chips = page.evaluate(
            """() => Array.from(document.querySelectorAll('.mds-slot-picker-slot'))
                     .map((el, i) => ({ i, text: el.textContent.trim() }))
                     .filter((c) => /\\d{1,2}:\\d{2}\\s*[صم]/.test(c.text))"""
        )
        chip_probes = []
        for chip in chips[:3]:
            m3 = page.evaluate(
                """(i) => { const els = Array.from(document.querySelectorAll('.mds-slot-picker-slot'));
                           return els.length; }""", chip['i'])
            chip_probes.append((chip, m3))
        # measure the first matching chip by selector index
        m3 = page.evaluate(
            """() => { const els = Array.from(document.querySelectorAll('.mds-slot-picker-slot'))
                       .filter((el) => /\\d{1,2}:\\d{2}\\s*[صم]/.test(el.textContent));
                       if (!els.length) return null;
                       els[0].setAttribute('data-r4-slot-probe', '');
                       return true; }"""
        )
        if m3:
            m3 = page.evaluate(MEASURE_JS, '[data-r4-slot-probe]')
            measured.append(('slotpicker-chip', m3))
            if m3 and m3.get('letter'):
                if m3['letter']['right'] > m3['digitsMinX'] + 1:
                    problems.append(
                        f"slotpicker-chip: الحرف «{m3['letter']['ch']}» على يمين الأرقام "
                        f"(letter.right={m3['letter']['right']:.1f} > digits.minX={m3['digitsMinX']:.1f})")
                if not m3['digitOrderOk']:
                    problems.append('slotpicker-chip: الأرقام منقلبة داخلياً')
            else:
                problems.append('slotpicker-chip: لا حرف أو لا أرقام للقياس')
        else:
            problems.append('slotpicker-chip: لا رقاقة وقت للمقياس')

        # 4) the ObjectRow time-like value (the manage garden «4:00 م»)
        page.evaluate(
            """() => { const s = document.getElementById('manage');
                       if (s) s.scrollIntoView({block: 'center'}); }"""
        )
        page.wait_for_timeout(200)
        found = page.evaluate(
            """() => { const values = Array.from(document.querySelectorAll('.mds-object-row-value'))
                       .filter((el) => /\\d{1,2}:\\d{2}\\s*[صم]/.test(el.textContent));
                       if (!values.length) return false;
                       values[0].setAttribute('data-r4-value-probe', '');
                       return true; }"""
        )
        if found:
            m4 = page.evaluate(MEASURE_JS, '[data-r4-value-probe]')
            measured.append(('objectrow-value', m4))
            if m4 and m4.get('letter'):
                if m4['letter']['right'] > m4['digitsMinX'] + 1:
                    problems.append(
                        f"objectrow-value: الحرف «{m4['letter']['ch']}» على يمين الأرقام "
                        f"(letter.right={m4['letter']['right']:.1f} > digits.minX={m4['digitsMinX']:.1f})")
                if not m4['digitOrderOk']:
                    problems.append('objectrow-value: الأرقام منقلبة داخلياً')
            else:
                problems.append('objectrow-value: لا حرف أو لا أرقام للقياس')
        else:
            problems.append('objectrow-value: لا صف بقيمة وقت للمقياس')

    return problems, measured


def main():
    if not STANDALONE.is_file():
        raise SystemExit('previews/ds-lab/standalone.html غير موجود — ابنِ المختبر أولاً')
    server = LocalServer(STANDALONE.parent)
    base = server.start()
    url = base + '/standalone.html?view=catalog'
    report = {'targets': {}, 'problems': {}}
    try:
        for engine in ('chromium', 'webkit'):
            problems, measured = run(engine, url, report)
            report['problems'][engine] = problems
            for name, m in measured:
                report['targets'].setdefault(name, {})[engine] = m
    finally:
        server.stop()
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / 'r4-time-direction.json').write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    ok = True
    for engine, problems in report['problems'].items():
        for p in problems:
            print(f'[{engine}] FAIL {p}')
            ok = False
    for name, engines in report['targets'].items():
        for engine, m in engines.items():
            if m and m.get('letter'):
                side = 'يسار' if m['letter']['right'] <= m['digitsMinX'] + 1 else 'يمين'
                print(f'[{engine}] {name}: «{m["text"]}» — الحرف «{m["letter"]["ch"]}» على {side} الأرقام '
                      f'(letter.right={m["letter"]["right"]:.1f}, digits.minX={m["digitsMinX"]:.1f})')
    print('R4-TIME-DIRECTION:', 'PASS' if ok else 'FAIL')
    sys.exit(0 if ok else 1)


main()
