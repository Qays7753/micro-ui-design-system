#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Run the gate's own LAYOUT_JS verbatim on any standalone, dump all checks
with section-location context for m21/m23/m24."""
import sys, os, re
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready, read_tokens

def component_root_classes():
    import re as _re
    def kebab(name):
        s1 = _re.sub('(.)([A-Z][a-z]+)', r'\1-\2', name)
        return _re.sub('([a-z0-9])([A-Z])', r'\1-\2', s1).lower()
    comps = Path('ds/src/components')
    return sorted("mds-" + kebab(x.name) for x in comps.iterdir() if x.is_dir())

src = Path(__file__).resolve().parent / 'ds-layout.py'
s = (Path(__file__).resolve().parent / 'ds-layout.py').read_text()
m = re.search(r'LAYOUT_JS = """(.*?)"""', s, re.S)
LAYOUT_JS = m.group(1).replace("\\\\", "\\")

BS = chr(92)
LOC_JS = (
    "const where = (el) => {\n"
    "  let sec = el.closest('section');\n"
    "  let head = sec && sec.querySelector('h2,h3') ? sec.querySelector('h2,h3').textContent.trim().slice(0, 35) : '(no-section)';\n"
    "  let trail = [];\n"
    "  let p = el;\n"
    "  for (let i = 0; i < 4 && p && p !== document.body; i++) { trail.push(p.tagName.toLowerCase() + (typeof p.className === 'string' && p.className ? '.' + p.className.split(/[" + BS + "s" + BS + "n]+/)[0] : '')); p = p.parentElement; }\n"
    "  return head + ' :: ' + trail.join(' < ');\n"
    "};\n"
)
LAYOUT_JS = LAYOUT_JS.replace("const desc = (el) => {", LOC_JS + " const desc = (el) => {", 1)
LAYOUT_JS = LAYOUT_JS.replace(
    "heightIssues.push(key + ' row: heights '",
    "heightIssues.push(where(parent) + ' ## ' + key + ' row: heights '")
LAYOUT_JS = LAYOUT_JS.replace(
    "overlap.push(desc(textLeaves[i]) + ' ' + 'x' + ' ' + desc(textLeaves[j])",
    "overlap.push(desc(textLeaves[i]) + ' ' + 'x' + ' ' + desc(textLeaves[j])")
LAYOUT_JS = LAYOUT_JS.replace(
    "overlap.push(desc(textLeaves[i])",
    "overlap.push(where(textLeaves[i]) + ' ## ' + desc(textLeaves[i])")

def run(url):
    with browser_session('chromium') as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=20000)
        wait_lab_ready(page)
        page.wait_for_timeout(200)
        tokens = read_tokens(Path('.'))
        payload = {
            "gap": float(tokens["layout"]["touch-gap-min"]),
            "componentRoots": component_root_classes(),
            "bars": ["mds-context-bar", "mds-tab-bar", "mds-action-bar"],
            "rowRoots": ["mds-object-row", "mds-object-card"],
        }
        return page.evaluate("(" + LAYOUT_JS + ")", payload)

kind, val = resolve_page_target(os.environ.get("PROBE_TARGET"))
if kind == "url":
    server, url = None, val
else:
    server, url = val
url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
try:
    r = run(url)
    for k in ("overlap", "gaps", "covered", "heightIssues", "rowTextCovered", "surfaceOverflow"):
        items = r.get(k) or []
        print("== %s (%d) ==" % (k, len(items)))
        for x in items[:15]:
            print("  ", x)
finally:
    if server:
        server.stop()
