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
          if (!el) return null;
          el.setAttribute('data-diag', '1');
          const st = getComputedStyle(el);
          const snap = () => ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => getComputedStyle(el)[p]).join('|');
          const base = snap();
          el.disabled = true;
          return { cls: el.className, aria: el.getAttribute('aria-label'), disabledAttr: el.hasAttribute('disabled'), base };
        }""")
        print("class:", info["cls"]); print("aria:", info["aria"]); print("disabled attr:", info["disabledAttr"])
        page.wait_for_timeout(60)
        after = page.evaluate("""() => { const el = document.querySelector('[data-diag="1"]');
          return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => getComputedStyle(el)[p]).join('|'); }""")
        print("base   :", info["base"])
        print("after  :", after)
        print("CHANGED" if after != info["base"] else "SILENT")
finally:
    server.stop()
