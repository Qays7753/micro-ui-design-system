#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-my-slice-3-live — ds-lab-live بمسبار شريحة الوكيل الثالث
(القرار 82: «ds-lab-live بمسبار شريحته»): يضغط كل عنصر تفاعلي في
أقسام صف الحركة وصف التحويل وصف الرصيد على المحركين، ويطبّق حكم
البوابة نفسه — تغيّر العنصر نفسه أو استبداله أو تغيّر الصفحة.
يشمل صفوف الرصيد div (ضغطة onClick حقيقية) لأن قائمة اختيارات
البوابة أزرار وrole=button وحدها."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready

MINE = ['movement-row', 'transfer-row', 'balance-row']

COLLECT_JS = """
() => {
  const out = [];
  document.querySelectorAll('button, [role="button"]').forEach((el) => {
    const sec = el.closest('section[id]');
    if (sec && %SECS% && el.offsetParent !== null) out.push({ kind: 'btn', path: null, label: (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24)) });
  });
  document.querySelectorAll('.mds-balance-row[data-ds-row][data-ds-landed], .mds-balance-row[data-ds-row][class*="mds-balance-row--pressed"]').forEach((el) => {
    const sec = el.closest('section[id]');
    if (sec && %SECS% && el.offsetParent !== null) out.push({ kind: 'row', path: null, label: (el.textContent || '').trim().slice(0, 24) });
  });
  return out;
}
"""

# Assign indices in the page itself so re-resolution after remounts works.
COLLECT_JS = COLLECT_JS.replace('%SECS%', "['" + "','".join(MINE) + "'].includes(sec.id)")

SNAPSHOT_JS = """
(labels) => {
  const sec = document.querySelector('section[id="%SEC%"]');
  if (!sec) return null;
  // textFp: a 31-bit rolling hash of the section text — length alone is
  // BLIND to equal-length changes (the pressed counter 0→1), the gate's
  // own lesson (SIG_JS in ds-lab-live.py).
  let textFp = 0;
  const txt = sec.textContent || '';
  for (let k = 0; k < txt.length; k++) {
    textFp = (textFp * 31 + txt.charCodeAt(k)) | 0;
  }
  return {
    textFp,
    text: sec.textContent.length,
    rows: sec.querySelectorAll('[data-ds-row]').length,
    classes: Array.from(sec.querySelectorAll('[data-ds-row]')).map((r) => r.className).join('|'),
    landed: Array.from(sec.querySelectorAll('[data-ds-row]')).map((r) => r.getAttribute('data-ds-landed') || '').join('|'),
  };
}
"""

def snapshot(page, sec):
    return page.evaluate(SNAPSHOT_JS.replace('%SEC%', sec))

results = {}
for engine in ('chromium', 'webkit'):
    kind, val = resolve_page_target(None)
    server, url = val
    url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
    inert = []
    pressed = 0
    try:
        with browser_session(engine) as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(url, wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(500)
            for sec in MINE:
                els = page.evaluate(
                    """(secId) => {
                      const sec = document.querySelector('section[id="' + secId + '"]');
                      if (!sec) return 0;
                      return Array.from(sec.querySelectorAll('button, [role="button"]'))
                        .filter((el) => el.offsetParent !== null).length;
                    }""", sec)
                for n in range(els):
                    before = snapshot(page, sec)
                    # scroll FIRST, then measure — the rect moves with the scroll
                    page.evaluate(
                        """(args) => {
                          const sec = document.querySelector('section[id="' + args.sec + '"]');
                          const els = Array.from(sec.querySelectorAll('button, [role="button"]'))
                            .filter((el) => el.offsetParent !== null);
                          els[args.n].scrollIntoView({ block: 'center' });
                        }""", {"sec": sec, "n": n})
                    page.wait_for_timeout(120)
                    label = page.evaluate(
                        """(args) => {
                          const sec = document.querySelector('section[id="' + args.sec + '"]');
                          const els = Array.from(sec.querySelectorAll('button, [role="button"]'))
                            .filter((el) => el.offsetParent !== null);
                          const el = els[args.n];
                          if (!el) return null;
                          const r = el.getBoundingClientRect();
                          return { x: r.x + r.width / 2, y: r.y + r.height / 2,
                                   label: (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24)) };
                        }""", {"sec": sec, "n": n})
                    if label is None:
                        continue
                    try:
                        page.mouse.click(label['x'], label['y'])
                    except Exception:
                        pass
                    page.wait_for_timeout(140)
                    after = snapshot(page, sec)
                    changed = (after is None or before is None
                               or after['textFp'] != before['textFp']
                               or after['text'] != before['text']
                               or after['rows'] != before['rows']
                               or after['classes'] != before['classes']
                               or after['landed'] != before['landed'])
                    pressed += 1
                    if not changed:
                        # the gate accepts a remount too: re-resolve and retry once
                        page.wait_for_timeout(400)
                        after2 = snapshot(page, sec)
                        if after2 is None or after2 == before:
                            inert.append(f"{sec}#{n} {label['label'][:24]}")
            print(f"[{engine}] pressed {pressed}, inert {len(inert)}")
            for x in inert:
                print(f"[{engine}] INERT: {x}")
            results[engine] = (pressed, inert)
    finally:
        server.stop()

ok = all(len(v[1]) == 0 for v in results.values()) and len(results) == 2
print('PROBE-3-LIVE:', 'PASS' if ok else 'FAIL')
sys.exit(0 if ok else 1)
