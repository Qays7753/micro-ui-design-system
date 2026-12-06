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
        for needle in ["فاصلة", "رنا العبادي"]:
            found = page.evaluate("""(needle) => {
              const btns = Array.from(document.querySelectorAll('button, [role="button"]'))
                .filter(el => el.offsetParent !== null);
              const el = btns.find(b => (b.getAttribute('aria-label') || '').includes(needle) || (b.textContent || '').includes(needle));
              if (!el) return null;
              el.setAttribute('data-diag', '1');
              const snap = () => ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => getComputedStyle(el)[p]).join('|');
              const wasDisabled = el.disabled === true;
              const base = snap();
              return { text: (el.textContent || '').trim().slice(0, 30), wasDisabled, base,
                       sec: el.closest('section[id]') ? el.closest('section[id]').id : '' };
            }""", needle)
            if not found:
                print(f"NOT FOUND: {needle}")
                continue
            el_js = "document.querySelector('[data-diag=\"1\"]')"
            if found["wasDisabled"]:
                page.evaluate(f"() => {{ const el = {el_js}; el.disabled = false; }}")
                page.wait_for_timeout(80)
                enabled_rest = page.evaluate(f"() => {{ const el = {el_js}; return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => getComputedStyle(el)[p]).join('|'); }}")
                page.evaluate(f"() => {{ const el = {el_js}; el.disabled = true; }}")
                page.wait_for_timeout(60)
                disabled_now = page.evaluate(f"() => {{ const el = {el_js}; return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => getComputedStyle(el)[p]).join('|'); }}")
                changed = disabled_now != enabled_rest
                print(f"{'CHANGED (new path)  ' if changed else 'SILENT (new path)   '} | {found['sec'][:20]} | wasDisabled=True | {found['text'][:24]}")
            else:
                page.evaluate(f"() => {{ const el = {el_js}; el.disabled = true; }}")
                page.wait_for_timeout(60)
                after = page.evaluate(f"() => {{ const el = {el_js}; return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => getComputedStyle(el)[p]).join('|'); }}")
                changed = after != found["base"]
                print(f"{'CHANGED (classic)   ' if changed else 'SILENT (classic)    '} | {found['sec'][:20]} | wasDisabled=False | {found['text'][:24]}")
                print(f"   base:   {found['base'][:70]}")
                print(f"   after:  {after[:70]}")
            page.evaluate(f"() => {{ const el = {el_js}; if (el) {{ el.disabled = {str(found['wasDisabled']).lower()}; el.removeAttribute('data-diag'); }} }}")
finally:
    server.stop()
