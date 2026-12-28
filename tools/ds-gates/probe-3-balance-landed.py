#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-balance-landed — الضغطة على صف الرصيد الموصول (عرض «وصل هنا»
في حديقة صف الرصيد) تُشعل ضوء الوصول: data-ds-landed يشتغل ثم ينطفئ."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready

ok_all = True
for engine in ('chromium', 'webkit'):
    kind, val = resolve_page_target(None)
    server, url = val
    url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
    try:
        with browser_session(engine) as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(url, wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.wait_for_timeout(500)
            # the wired balance row (the landed demo in the manage garden)
            found = page.query_selector('section[id="balance-row"] .mds-balance-row[data-ds-row]:has(button), section[id="balance-row"] .mds-balance-row')
            # find the row whose aria has the due date (the wired one)
            target = page.evaluate(
                """() => {
                  const sec = document.querySelector('section[id="balance-row"]');
                  const rows = Array.from(sec.querySelectorAll('.mds-balance-row'));
                  const wired = rows.find((r) => r.textContent.includes('14/07/2026'));
                  if (!wired) return null;
                  wired.scrollIntoView({ block: 'center' });
                  const r = wired.getBoundingClientRect();
                  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
                }""")
            if target is None:
                print(f'[{engine}] wired row not found: FAIL')
                ok_all = False
                continue
            page.wait_for_timeout(150)
            before = page.evaluate(
                """() => {
                  const sec = document.querySelector('section[id="balance-row"]');
                  const rows = Array.from(sec.querySelectorAll('.mds-balance-row'));
                  const wired = rows.find((r) => r.textContent.includes('14/07/2026'));
                  return wired ? wired.getAttribute('data-ds-landed') : null;
                }""")
            page.mouse.click(target['x'], target['y'])
            page.wait_for_timeout(200)
            during = page.evaluate(
                """() => {
                  const sec = document.querySelector('section[id="balance-row"]');
                  const rows = Array.from(sec.querySelectorAll('.mds-balance-row'));
                  const wired = rows.find((r) => r.textContent.includes('14/07/2026'));
                  return wired ? wired.getAttribute('data-ds-landed') : null;
                }""")
            page.wait_for_timeout(1400)
            after = page.evaluate(
                """() => {
                  const sec = document.querySelector('section[id="balance-row"]');
                  const rows = Array.from(sec.querySelectorAll('.mds-balance-row'));
                  const wired = rows.find((r) => r.textContent.includes('14/07/2026'));
                  return wired ? wired.getAttribute('data-ds-landed') : null;
                }""")
            lit = during == 'frequent' and (after is None or after == 'false' or after == '')
            print(f'[{engine}] landed before={before!r} during={during!r} after={after!r} -> {"PASS" if lit else "FAIL"}')
            ok_all = ok_all and lit
    finally:
        server.stop()
print('PROBE-3-BALANCE-LANDED:', 'PASS' if ok_all else 'FAIL')
sys.exit(0 if ok_all else 1)
