"""THE mechanism: press 49 (opens a sheet), isolate (Escape), then set
disabled — and the restyle never lands. Instrument EVERYTHING on the
node: is it the same node? does it still carry data-ds-state-probe? does
disabled property stick? does the sheet close return FOCUS to the row
(openerRef.focus()) and does something in the lab then REMOUNT the row
(React state on focus?)? Print node identity across the cycle.
"""
import sys
sys.path.insert(0, 'tools/ds-gates')
from common import browser_session, DEFAULT_CONTEXT, LocalServer
from pathlib import Path

server = LocalServer(Path('previews/ds-lab'))
base = server.start()
try:
    with browser_session('chromium') as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(base + '/standalone.html?view=catalog&tools=1', wait_until='load', timeout=45000)
        page.wait_for_timeout(500)
        page.evaluate("""() => {
          const vis = (el) => el.getClientRects().length > 0;
          const rows = [...document.querySelectorAll('button')]
            .filter(el => vis(el) && el.textContent.includes('سلمى الحوراني') && el.closest('section')?.id === 'sheet');
          rows[0].setAttribute('data-diag', 'r');
          rows[0].__tagged = true;
        }""")
        def state(label):
            r = page.evaluate("""() => {
              const el = document.querySelector('[data-diag="r"]');
              if (!el) return 'GONE';
              const st = getComputedStyle(el);
              return {same: !!el.__tagged, disabled: el.disabled, focus: document.activeElement === el,
                      color: st.color, bg: st.backgroundColor};
            }""")
            print(label, r)
        state('at rest:')
        # press it
        c = page.evaluate("""() => {
          const el = document.querySelector('[data-diag="r"]');
          el.scrollIntoView({block: 'center'});
          const r = el.getBoundingClientRect();
          return {x: r.x + r.width/2, y: r.y + r.height/2};
        }""")
        page.mouse.move(c['x'], c['y'])
        page.mouse.down()
        page.wait_for_timeout(260)
        page.mouse.up()
        page.wait_for_timeout(200)
        state('after press:')
        # isolate: Escape
        page.evaluate("() => document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}))")
        page.wait_for_timeout(400)
        state('after Escape:')
        # now disable
        page.evaluate("() => { const el = document.querySelector('[data-diag=\"r\"]'); if (el) el.disabled = true; }")
        page.wait_for_timeout(150)
        state('disabled +150ms:')
        page.wait_for_timeout(400)
        state('disabled +550ms:')
        page.evaluate("() => { const el = document.querySelector('[data-diag=\"r\"]'); if (el) el.disabled = false; }")
finally:
    server.stop()
