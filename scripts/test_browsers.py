"""Smoke-test both engines through the shared browser_session (as the gates run)."""
import sys
sys.path.insert(0, "/home/z/my-project/micro-ui-design-system/tools/ds-gates")
from common import browser_session

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780})
        page.goto("data:text/html,<h1>سلام</h1>")
        h = page.locator("h1").inner_text()
        print(engine, "OK ->", h)
