#!/usr/bin/env python3
"""Probe: replicate ds-lab-live's exact collection/eligibility logic and
count how many elements reach the press stage (the 18-vs-750 mystery)."""
import os
import re
import sys

sys.path.insert(0, '/home/z/my-project/tools/ds-gates')
os.environ.setdefault('PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS', '1')
os.environ.setdefault('EGL_PLATFORM', 'surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1')

from common import browser_session, DEFAULT_CONTEXT, wait_lab_ready  # noqa: E402

SRC = open('/home/z/my-project/tools/ds-gates/ds-lab-live.py', encoding='utf-8').read()
COLLECT_JS = re.search(r'COLLECT_JS = """(.*?)"""', SRC, re.S).group(1)
INTERACTIVE_SELECTOR = "button, [role='button'], a[href], input, textarea, select"

with browser_session('chromium') as session:
    page = session.page(**DEFAULT_CONTEXT)
    page.goto('http://127.0.0.1:5000/previews/ds-lab/standalone.html?view=catalog&tools=1',
              wait_until='load', timeout=20000)
    wait_lab_ready(page)
    page.wait_for_timeout(200)
    inventory = page.evaluate(COLLECT_JS, INTERACTIVE_SELECTOR)
    ordered = ([e for e in inventory if not e.get('inStrip')]
               + [e for e in inventory if e.get('inStrip')])
    eligible = [e for e in ordered
                if not (e['disabled'] or e['exempt'] or e['offstage'] or e.get('alreadyActive'))]
    print('inventory:', len(inventory), '| ordered:', len(ordered), '| eligible:', len(eligible))
    # First 25 eligible descs (who actually reaches the press loop):
    for e in eligible[:25]:
        print('  el:', e['desc'][:70])
