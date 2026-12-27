#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Quick measurement: what font-size does .mds-context-bar-name get in the
lab standalone (the build) — and does the hostile host rule h1{font-size:2em}
change it? Also the same page with the rule injected (the ع9 scenario)."""
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/micro-ui-main')
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
from common import LocalServer, browser_session  # noqa: E402

MEASURE = """
() => {
  const out = [];
  for (const bar of document.querySelectorAll('.mds-context-bar')) {
    const name = bar.querySelector('.mds-context-bar-name');
    if (!name) continue;
    const cs = getComputedStyle(name);
    const h1 = name.closest('h1');
    const h1cs = h1 ? getComputedStyle(h1) : null;
    out.push({
      bare: name.classList.contains('mds-context-bar-name--bare'),
      fontSize: cs.fontSize, lineHeight: cs.lineHeight, weight: cs.fontWeight,
      h1Size: h1cs ? h1cs.fontSize : null,
      clipped: name.scrollHeight - name.clientHeight,
      text: (name.textContent || '').slice(0, 20),
    });
  }
  return out;
}
"""

def run(url, label, inject_hostile=False):
    with browser_session('chromium') as session:
        page = session.page(viewport={'width': 360, 'height': 640})
        page.goto(url)
        page.wait_for_timeout(2500)
        if inject_hostile:
            page.add_style_tag(content='h1 { font-size: 2em; font-weight: 700; }')
            page.wait_for_timeout(300)
        rows = page.evaluate(MEASURE)
        print(f'--- {label} (hostile={inject_hostile}) ---')
        for r in rows[:6]:
            print(r)

srv = LocalServer(ROOT / 'previews' / 'ds-lab')
base = srv.start()
try:
    run(base + '/standalone.html?view=catalog', 'lab catalog', inject_hostile=False)
    run(base + '/standalone.html?view=catalog', 'lab catalog', inject_hostile=True)
finally:
    srv.stop()
