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
        info = page.evaluate("""() => {
          const btns = Array.from(document.querySelectorAll('button, [role="button"]'))
            .filter(el => el.offsetParent !== null);
          const el = btns.find(b => (b.textContent || '').includes('10:30'));
          el.setAttribute('data-diag', '1');
          el.scrollIntoView({ block: 'center' });
          const r = el.getBoundingClientRect();
          return { x: r.x + r.width / 2, y: r.y + r.height / 2, aria: el.getAttribute('aria-label') };
        }""")
        base = page.evaluate("""() => { const el = document.querySelector('[data-diag="1"]');
          return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => getComputedStyle(el)[p]).join('|'); }""")
        page.mouse.move(info["x"], info["y"])
        page.mouse.down()
        samples = []
        for ms in (70, 80, 110):
            page.wait_for_timeout(ms)
            s = page.evaluate("""() => { const el = document.querySelector('[data-diag="1"]');
              return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => getComputedStyle(el)[p]).join('|'); }""")
            samples.append(("differs" if s != base else "same"))
        page.mouse.up()
        print("aria:", info["aria"])
        print("base:", base[:80])
        print("held samples:", samples)
        # and the :active pseudo state itself while held
        page.mouse.move(info["x"], info["y"])
        page.mouse.down()
        page.wait_for_timeout(100)
        active_matches = page.evaluate("() => document.querySelector('[data-diag=\"1\"]').matches(':active')")
        page.mouse.up()
        print(":active matches on disabled button:", active_matches)
finally:
    server.stop()
