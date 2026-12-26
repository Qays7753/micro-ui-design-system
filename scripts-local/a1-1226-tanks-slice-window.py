#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Find the element index window of section#chart-tanks for the ds-states slice run."""
import sys
from pathlib import Path

REPO = Path("/home/z/my-project")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready  # noqa: E402

kind, resolved = resolve_page_target(str(REPO))
server, url = resolved

BASE_JS = """
() => {
  const pathOf = (el) => {
    const parts = [];
    let node = el;
    while (node && node.nodeType === 1 && node !== document.body) {
      if (node.id) { parts.unshift('#' + node.id); break; }
      let sel = node.tagName.toLowerCase();
      const parent = node.parentElement;
      if (parent) {
        const sibs = Array.from(parent.children).filter(c => c.tagName === node.tagName);
        if (sibs.length > 1) sel += ':nth-of-type(' + (sibs.indexOf(node) + 1) + ')';
      }
      parts.unshift(sel);
      node = node.parentElement;
    }
    return parts.join(' > ');
  };
  return Array.from(document.querySelectorAll('button, [role="button"]'))
  .filter(el => el.offsetParent !== null)
  .filter(el => !el.closest('[data-ds-exempt~="view-toggle"]'))
  .map((el, i) => {
    el.setAttribute('data-ds-state-probe', i);
    const sec = el.closest('section[id]');
    return {i, text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 32), sec: sec ? sec.id : ''};
  });
}
"""

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=20000)
        wait_lab_ready(page)
        page.wait_for_timeout(150)
        els = page.evaluate(BASE_JS)
        quad = [e for e in els if e["sec"] == "chart-tanks"]
        print(f"[{engine}] total={len(els)} chart-tanks elements: {len(quad)}")
        for e in quad:
            print(f"   i={e['i']} «{e['text']}»")
        if quad:
            lo = min(e["i"] for e in quad)
            hi = max(e["i"] for e in quad)
            print(f"[{engine}] slice window: {lo}:{hi + 1} (n={hi - lo + 1})")
try:
    server.stop()
except Exception:
    pass
