"""Who removes [49]? Attach a MutationObserver BEFORE the cycle, record
every removal with its parent chain, then run press+Escape. The observer
will name the subtree that lost the node.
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
          window.__removals = [];
          const mo = new MutationObserver((muts) => {
            for (const m of muts) {
              for (const n of m.removedNodes) {
                if (n.nodeType === 1) {
                  window.__removals.push({
                    tag: n.tagName,
                    cls: (n.className || '').toString().slice(0, 40),
                    hasDiag: !!(n.querySelector && n.querySelector('[data-diag]')) || n.hasAttribute && n.hasAttribute('data-diag'),
                    parent: m.target.className ? m.target.className.toString().slice(0, 40) : m.target.tagName
                  });
                }
              }
            }
          });
          mo.observe(document.body, {childList: true, subtree: true});
        }""")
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
        page.evaluate("() => document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}))")
        page.wait_for_timeout(500)
        r = page.evaluate("""() => {
          const el = document.querySelector('[data-diag="r"]');
          return {still: !!el, removals: window.__removals.filter(x => x.hasDiag).slice(0, 3),
                  totalRemovals: window.__removals.length};
        }""")
        print(r)
finally:
    server.stop()
