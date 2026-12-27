# -*- coding: utf-8 -*-
"""فحص سريع: هل يرجع getComputedStyle للـ ::before قيمَ inset مضبوطة
بالبكسل على المحركين؟ (قبل كتابة مسبار 75أ النهائي)"""
import sys
from pathlib import Path
REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

JS = """
() => {
  const surf = document.querySelector('#decision-75-divider .mds-surface--list');
  const row = surf.querySelector('[data-ds-row]:nth-child(2)');
  const cs = getComputedStyle(row, '::before');
  return { content: cs.content, insetIS: cs.insetInlineStart, width: cs.inlineSize,
           bt: cs.borderTopWidth, bc: cs.borderTopColor, pos: cs.position,
           rowClass: row.className };
}
"""

from common import LocalServer
server = LocalServer(REPO / "previews" / "ds-lab")
base = server.start() + "/standalone.html?view=catalog&tools=1"
print("target:", base)
try:
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as s:
            page = s.page(viewport={"width": 360, "height": 780})
            page.goto(base, wait_until="domcontentloaded", timeout=30000)
            page.wait_for_selector("#decision-75-divider", state="attached", timeout=15000)
            print(engine, page.evaluate(JS))
            page.close()
finally:
    server.stop()
