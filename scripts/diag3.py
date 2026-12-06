import sys
sys.path.insert(0, "/home/z/my-project/micro-ui-design-system/tools/ds-gates")
from common import browser_session, resolve_page_target, wait_lab_ready, DEFAULT_CONTEXT

kind, resolved = resolve_page_target(None)
assert kind == "server", kind
server, url = resolved
NEEDLES = ["سلمى الحوراني", "رنا العبادي", "10:30"]
try:
    with browser_session("chromium") as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=20000)
        wait_lab_ready(page)
        page.wait_for_timeout(150)
        for needle in NEEDLES:
            found = page.evaluate("""(needle) => {
              const btns = Array.from(document.querySelectorAll('button, [role="button"]'))
                .filter(el => el.offsetParent !== null);
              const el = btns.find(b => (b.textContent || '').includes(needle));
              if (!el) return null;
              el.setAttribute('data-diag', '1');
              const st = getComputedStyle(el);
              const base = ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => st[p]).join('|');
              return { text: (el.textContent || '').trim().slice(0, 34), base,
                       sec: el.closest('section[id]') ? el.closest('section[id]').id : '' };
            }""", needle)
            if not found:
                print(f"NOT FOUND: {needle}")
                continue
            page.evaluate("""() => { const el = document.querySelector('[data-diag="1"]'); if (el) el.disabled = true; }""")
            page.wait_for_timeout(60)
            after = page.evaluate("""() => { const el = document.querySelector('[data-diag="1"]');
               const st = getComputedStyle(el);
               return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => st[p]).join('|'); }""")
            print(f"{'CHANGED  ' if after != found['base'] else 'SILENT   '} | {found['sec'][:24]:24} | {found['text'][:34]}")
            page.evaluate("""() => { const el = document.querySelector('[data-diag="1"]');
               if (el) { el.disabled = false; el.removeAttribute('data-diag'); } }""")
finally:
    server.stop()
