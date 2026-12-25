#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-wrap19 — هل يلتف صف الإطواء في شاهد clean عند خط 200 (دليل تعديل 19)."""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, resolve_page_target  # noqa: E402

JS = r"""
() => {
  const rows = [...document.querySelectorAll('[data-ds-check="fixture-screen"] div')]
    .filter((d) => getComputedStyle(d).flexWrap === 'wrap');
  if (!rows.length) return { missing: true };
  const btns = [...rows[0].querySelectorAll('.mds-button--sm')].map((b) => {
    const r = b.getBoundingClientRect();
    return { top: Math.round(r.top), bottom: Math.round(r.bottom), text: b.textContent.trim() };
  });
  const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return { rootFont, btns };
}
"""

kind, resolved = resolve_page_target(str(REPO / "tools/ds-gates/fixtures/design-standard-check/clean"), default_file="page.html", default_dir="previews/ds-lab")
url, server = (resolved, None) if kind == "url" else (resolved[1], resolved[0])
try:
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as s:
            page = s.page(viewport={"width": 360, "height": 780})
            for w, f in ((320, 100), (360, 100), (320, 200), (360, 200)):
                page.set_viewport_size({"width": w, "height": 780})
                page.goto(url, wait_until="load")
                page.evaluate(f"() => {{ document.documentElement.style.fontSize = '{f}%'; }}")
                d = page.evaluate(JS)
                btns = d.get("btns", [])
                tops = {b["top"] for b in btns}
                print(engine, f"w{w}-f{f}", "rootFont", d.get("rootFont"),
                      "tops", sorted(tops), "wrapped", len(tops) > 1,
                      [(b["text"], b["top"]) for b in btns])
finally:
    if server:
        server.stop()
