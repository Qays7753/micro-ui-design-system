"""Isolation diagnosis for the 5 ds-states :disabled failures (chromium).

Opens the lab catalog on a PRISTINE page (no presses, no sheets), locates each
failing button by text, disables it, and measures the computed style change at
60ms (the gate's exact cadence). If a button changes here, its full-scan
failure is the scan context (the Sheet Escape race), not the component.
"""
import sys
sys.path.insert(0, "/home/z/my-project/micro-ui-design-system/tools/ds-gates")
from common import browser_session, resolve_page_target, wait_lab_ready, DEFAULT_CONTEXT

STYLE_PROPS = ("backgroundColor", "color", "borderTopColor", "opacity", "transform")

TARGETS = [
    "المحفظة",          # fund-card negative
    "سلمى الحوراني",     # movement/debt garden
    "أبو محمد",          # movement/debt garden
    "مرج الحمام",        # delivery-request-card
    "الزرقاء",           # driver/delivery
]

kind, resolved = resolve_page_target(str(sys.argv[1]) if len(sys.argv) > 1 else None)
assert kind == "server", kind
server, url = resolved
try:
    with browser_session("chromium") as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=20000)
        wait_lab_ready(page)
        page.wait_for_timeout(150)
        for needle in TARGETS:
            found = page.evaluate(
                """(needle) => {
                  const btns = Array.from(document.querySelectorAll('button, [role="button"]'))
                    .filter(el => el.offsetParent !== null);
                  const el = btns.find(b => (b.textContent || '').includes(needle));
                  if (!el) return null;
                  el.setAttribute('data-diag', '1');
                  const st = getComputedStyle(el);
                  const base = ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => st[p]).join('|');
                  return { text: (el.textContent || '').trim().slice(0, 30), base,
                           sec: el.closest('section[id]') ? el.closest('section[id]').id : '' };
                }""", needle)
            if not found:
                print(f"NOT FOUND: {needle}")
                continue
            page.evaluate(
                """() => { const el = document.querySelector('[data-diag="1"]'); if (el) el.disabled = true; }""")
            page.wait_for_timeout(60)
            after = page.evaluate(
                """() => { const el = document.querySelector('[data-diag="1"]');
                   const st = getComputedStyle(el);
                   return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => st[p]).join('|'); }""")
            changed = after != found["base"]
            print(f"{'CHANGED  ' if changed else 'SILENT   '} | {found['sec'][:28]:28} | {found['text'][:28]}")
            page.evaluate(
                """() => { const el = document.querySelector('[data-diag="1"]');
                   if (el) { el.disabled = false; el.removeAttribute('data-diag'); } }""")
finally:
    server.stop()
