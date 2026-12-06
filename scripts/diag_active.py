import sys
sys.path.insert(0, "/home/z/my-project/micro-ui-design-system/tools/ds-gates")
from common import browser_session, LocalServer, DEFAULT_CONTEXT
from pathlib import Path

# The clean fixture's always-disabled button, the gate's exact press sequence.
fixture = Path("/home/z/my-project/micro-ui-design-system/tools/ds-gates/fixtures/ds-states/clean")
server = LocalServer(fixture)
base_url = server.start()
try:
    with browser_session("chromium") as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(base_url + "/page.html")
        page.wait_for_timeout(100)
        info = page.evaluate("""() => {
          const el = document.getElementById('disabled-rest');
          el.setAttribute('data-diag', '1');
          const r = el.getBoundingClientRect();
          const st = getComputedStyle(el);
          return { x: r.x + r.width/2, y: r.y + r.height/2,
                   base: [st.backgroundColor, st.color, st.borderTopColor, st.opacity, st.transform].join('|') };
        }""")
        page.mouse.move(info["x"], info["y"])
        page.mouse.down()
        for ms in (70, 80, 110):
            page.wait_for_timeout(ms)
            s = page.evaluate("""() => { const el = document.querySelector('[data-diag="1"]');
              const st = getComputedStyle(el);
              return [st.backgroundColor, st.color, st.borderTopColor, st.opacity, st.transform].join('|'); }""")
            m = page.evaluate("() => document.querySelector('[data-diag=\"1\"]').matches(':active')")
            print(f"t+{ms}: differs={s != info['base']} :active={m} | {s[:60]}")
        page.mouse.up()
        print("base:", info["base"][:60])
finally:
    server.stop()
