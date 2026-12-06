import sys
sys.path.insert(0, "/home/z/my-project/micro-ui-design-system/tools/ds-gates")
from common import browser_session, resolve_page_target, wait_lab_ready, DEFAULT_CONTEXT

SNAP = """() => { const el = document.querySelector('[data-diag="1"]');
  const st = getComputedStyle(el);
  return ['backgroundColor','color','borderTopColor','opacity','transform'].map(p => st[p]).join('|'); }"""

kind, resolved = resolve_page_target(None)
server, url = resolved
try:
    with browser_session("chromium") as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=20000)
        wait_lab_ready(page)
        page.wait_for_timeout(150)
        # Mimic the scan: probe keys 7, 8, 9 in order (press each: down, wait, up)
        for digit in ['7', '8', '9']:
            r = page.evaluate("""(d) => {
              const btns = Array.from(document.querySelectorAll('#amount-keypad button'));
              const el = btns.find(b => (b.textContent || '').trim() === d);
              el.setAttribute('data-diag', '1');
              const rc = el.getBoundingClientRect();
              return { x: rc.x + rc.width / 2, y: rc.y + rc.height / 2 };
            }""", digit)
            page.mouse.move(r["x"], r["y"]); page.mouse.down()
            page.wait_for_timeout(80)
            page.mouse.up()
            page.evaluate("""() => { const el = document.querySelector('[data-diag="1"]'); el.removeAttribute('data-diag'); }""")
            page.wait_for_timeout(60)
        value = page.evaluate("() => document.querySelector('[data-ds-check=\"keypad-field\"] input')?.value ?? '(no input)'")
        print("value after typing 789:", value)
        # Now probe the '.' key exactly as the new gate does
        info = page.evaluate("""() => {
          const btns = Array.from(document.querySelectorAll('#amount-keypad button'));
          const el = btns.find(b => (b.textContent || '').trim() === '.');
          el.setAttribute('data-diag', '1');
          const rc = el.getBoundingClientRect();
          return { x: rc.x + rc.width / 2, y: rc.y + rc.height / 2,
                   wasDisabled: el.disabled === true };
        }""")
        print("dot wasDisabled BEFORE press:", info["wasDisabled"])
        base = page.evaluate(SNAP)
        page.mouse.move(info["x"], info["y"]); page.mouse.down()
        page.wait_for_timeout(80)
        page.mouse.up()
        page.wait_for_timeout(30)
        # the gate's isolation check runs here (no overlay) then the disabled probe:
        was_disabled = page.evaluate("""() => document.querySelector('[data-diag="1"]').disabled === true""")
        print("dot wasDisabled AFTER press (React state):", was_disabled)
        if was_disabled:
            page.evaluate("() => { const el = document.querySelector('[data-diag=\"1\"]'); el.disabled = false; }")
            page.wait_for_timeout(80)
            enabled_rest = page.evaluate(SNAP)
            page.evaluate("() => { const el = document.querySelector('[data-diag=\"1\"]'); el.disabled = true; }")
            page.wait_for_timeout(60)
            disabled_now = page.evaluate(SNAP)
            print("enabled_rest:", enabled_rest[:70])
            print("disabled_now:", disabled_now[:70])
            print("RESULT:", "CHANGED" if disabled_now != enabled_rest else "SILENT")
        else:
            page.evaluate("() => { const el = document.querySelector('[data-diag=\"1\"]'); el.disabled = true; }")
            page.wait_for_timeout(60)
            after = page.evaluate(SNAP)
            print("base:        ", base[:70])
            print("after:       ", after[:70])
            print("RESULT:", "CHANGED" if after != base else "SILENT")
finally:
    server.stop()
