#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""shot74-diag3.py — يعترض scrollTo ويلتقط الهندسة لحظة النداء + قبل الإرسال وبعده."""
import sys
from pathlib import Path

REPO = Path("/home/z/my-project")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

HOOK = """() => {
  const conv = document.querySelector('[data-ds-check="ask-74-stream"] .mds-ask-panel-conversation');
  window.__calls = [];
  const geo = () => {
    const qs = conv.querySelectorAll('.mds-ask-user-message');
    const q = qs[qs.length - 1];
    const r = (e) => e.getBoundingClientRect();
    return {
      qIndex: qs.length,
      qTopView: q ? Math.round(r(q).top) : null,
      convTopView: Math.round(r(conv).top),
      scrollTop: conv.scrollTop,
      scrollH: conv.scrollHeight,
      clientH: conv.clientHeight,
      qTranslate: q ? getComputedStyle(q).translate : null,
      contentTopOfQ: q ? Math.round((r(q).top - r(conv).top + conv.scrollTop) * 10) / 10 : null,
    };
  };
  window.__geo = geo;
  const real = conv.scrollTo.bind(conv);
  conv.scrollTo = (arg) => {
    window.__calls.push({ arg: typeof arg === 'number' ? { top: arg } : { ...arg }, geoAtCall: geo() });
  };
}"""

POLL = """() => ({ calls: window.__calls, now: window.__geo() })"""


def main():
    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html?view=catalog&tools=1"
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                page.goto(base, wait_until="domcontentloaded", timeout=30000)
                page.wait_for_selector('[data-ds-check="ask-74-stream"] .mds-ask-panel-field', state="attached", timeout=15000)
                page.wait_for_timeout(400)
                page.evaluate(HOOK)
                before = page.evaluate(POLL)
                print(f"== {engine} BEFORE == {before['now']}")
                field = page.locator('[data-ds-check="ask-74-stream"] .mds-ask-panel-field')
                field.fill("وكم صافي هذا الأسبوع كله؟")
                page.locator('[data-ds-check="ask-74-stream"] .mds-ask-panel-send').click()
                for i in range(6):
                    page.wait_for_timeout(400)
                    m = page.evaluate(POLL)
                    print(f"== {engine} +{400 * (i + 1)}ms == calls={m['calls']} now={m['now']}")
                page.close()
    finally:
        server.stop()


if __name__ == "__main__":
    main()
