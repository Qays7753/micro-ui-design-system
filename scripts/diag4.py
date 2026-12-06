import sys
sys.path.insert(0, "/home/z/my-project/micro-ui-design-system/tools/ds-gates")
from common import browser_session, resolve_page_target, wait_lab_ready, DEFAULT_CONTEXT

kind, resolved = resolve_page_target(None)
server, url = resolved
try:
    with browser_session("chromium") as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=20000)
        wait_lab_ready(page)
        page.wait_for_timeout(150)
        # find the '.'-texted buttons and the رنا العبادي one
        for needle in [".", "رنا العبادي"]:
            found = page.evaluate("""(needle) => {
              const btns = Array.from(document.querySelectorAll('button, [role="button"]'))
                .filter(el => el.offsetParent !== null);
              const matches = btns.filter(b => (b.textContent || '').trim().slice(0, 20) === needle || (needle === '.' && (b.textContent || '').trim() === '.'));
              return matches.map(el => {
                const sec = el.closest('section[id]');
                return { text: (el.textContent || '').trim().slice(0, 30), sec: sec ? sec.id : '',
                         cls: el.className.slice(0, 60), aria: el.getAttribute('aria-label') };
              });
            }""", needle)
            print(f"--- needle: {needle!r} -> {len(found)} matches")
            for m in found:
                print(f"  sec={m['sec'][:24]} cls={m['cls'][:50]} aria={str(m['aria'])[:40]}")
finally:
    server.stop()
