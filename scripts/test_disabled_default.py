"""Check what Chromium computes for a disabled button with no author :disabled styles."""
import sys
sys.path.insert(0, "/home/z/my-project/micro-ui-design-system/tools/ds-gates")
from common import browser_session

HTML = """<!doctype html><html dir="rtl"><body>
<button id="b1">one</button>
<style>button { width: 48px; height: 48px; background: #e0e0e0; border: none; }</style>
</body></html>"""

with browser_session("chromium") as session:
    page = session.page()
    page.goto("data:text/html," + HTML.replace("\n", ""))
    print("enabled :", page.evaluate("() => { const s = getComputedStyle(document.getElementById('b1')); return [s.backgroundColor, s.color].join(' | ') }"))
    print("disabled:", page.evaluate("() => { const b = document.getElementById('b1'); b.disabled = true; const s = getComputedStyle(b); return [s.backgroundColor, s.color].join(' | ') }"))
