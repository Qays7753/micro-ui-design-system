"""Focused #49 diagnostic: the SidePanel on WebKit — why does the gate's
isolation (scrim tap, then Escape) fail to close it?

Presses the lab's side-panel-entry (the ProjectSwitcher bar sample that
opens the account SidePanel), then instruments each close path exactly
the way tools/ds-gates/ds-states.py ISOLATE_JS does, plus a split report.
"""
import argparse
import importlib.util
import sys
from pathlib import Path

ROOT = Path("/home/z/my-project/micro-ui-design-system")
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from common import browser_session  # noqa: E402

spec = importlib.util.spec_from_file_location(
    "ds_states", ROOT / "tools" / "ds-gates" / "ds-states.py")
ds_states = importlib.util.module_from_spec(spec)
sys.argv = [sys.argv[0]]
spec.loader.exec_module(ds_states)

OVERLAYS_JS = ds_states.OVERLAYS_JS
ISOLATE_JS = ds_states.ISOLATE_JS

DEFAULT_CONTEXT = dict(viewport={"width": 360, "height": 780}, is_mobile=True,
                       has_touch=True, device_scale_factor=2)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="webkit", choices=["webkit", "chromium"])
    args = ap.parse_args()

    import http.server
    import threading
    root = ROOT / "previews" / "ds-lab"

    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            kw.setdefault("directory", str(root))
            super().__init__(*a, **kw)

        def log_message(self, fmt, *a):
            pass

    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 8766), H)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    url = "http://127.0.0.1:8766/standalone.html?view=catalog&tools=1"

    with browser_session(args.engine) as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=30000)
        page.wait_for_function("document.readyState === 'complete'", timeout=20000)
        page.wait_for_timeout(500)

        # find the compose screen's account box (ProjectSwitcher bar) —
        # its aria-name carries «الحساب والإعدادات» (the bar contract).
        el = page.evaluate(
            """() => {
              const e = Array.from(document.querySelectorAll('button'))
                .find(b => (b.getAttribute('aria-label') || '').includes('الحساب والإعدادات'));
              if (!e) return null;
              e.scrollIntoView({ block: 'center' });
              const r = e.getBoundingClientRect();
              return { x: r.x + r.width / 2, y: r.y + r.height / 2,
                       text: (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 40) };
            }""")
        if not el:
            print("account box not found")
            return
        print(f"entry: «{el['text']}» @({el['x']:.0f},{el['y']:.0f})")

        before = page.evaluate(OVERLAYS_JS)
        page.mouse.move(el["x"], el["y"])
        page.mouse.down()
        page.wait_for_timeout(120)
        page.mouse.up()
        page.wait_for_timeout(400)
        after = page.evaluate(OVERLAYS_JS)
        print(f"overlays before: {before}")
        print(f"overlays after press: {after}")

        if not [o for o in after if o not in before]:
            print("press did not open the panel — nothing to diagnose")
            return

        # instrument: what IS the state of the panel and its scrim?
        diag = page.evaluate(
            """() => {
              const panel = document.querySelector('.mds-side-panel');
              if (!panel) return { exists: false };
              const cs = getComputedStyle(panel);
              const scrim = panel.querySelector('.mds-side-panel-scrim');
              const r = panel.getBoundingClientRect();
              return {
                exists: true,
                open: panel.className,
                scrimExists: !!scrim,
                scrimSize: scrim ? { w: scrim.getBoundingClientRect().width, h: scrim.getBoundingClientRect().height } : null,
                rect: { x: r.x, y: r.y, w: r.width, h: r.height },
                opacity: cs.opacity,
                transition: cs.transitionDuration,
              };
            }""")
        print(f"panel diag: {diag}")

        # Path A: the gate's scrim tap alone (round-1 shape)
        a = page.evaluate(
            """async () => {
              const sleep = (ms) => new Promise(r => setTimeout(r, ms));
              const vis = (el) => el.getClientRects().length > 0;
              const open = () => Array.from(document.querySelectorAll('[role="dialog"]'))
                .filter(el => el.closest('.lab-sheet-stage') === null && vis(el)).length;
              const t0 = open();
              for (const el of Array.from(document.querySelectorAll('[role="dialog"]')).filter(e => vis(e))) {
                const r = el.getBoundingClientRect();
                const scrim = el.querySelector('.mds-sheet-scrim, .mds-side-panel-scrim') || el;
                const tap = { bubbles: true, cancelable: true, composed: true,
                              pointerId: 1, isPrimary: true, pointerType: 'touch',
                              clientX: r.left + 8, clientY: r.top + 8 };
                scrim.dispatchEvent(new PointerEvent('pointerdown', tap));
                scrim.dispatchEvent(new PointerEvent('pointerup', tap));
                scrim.dispatchEvent(new MouseEvent('click', tap));
              }
              await sleep(500);
              return { before: t0, afterTap: open() };
            }""")
        print(f"path A (scrim tap): {a}")

        # Path B: the gate's Escape alone
        b = page.evaluate(
            """async () => {
              const sleep = (ms) => new Promise(r => setTimeout(r, ms));
              const vis = (el) => el.getClientRects().length > 0;
              const open = () => Array.from(document.querySelectorAll('[role="dialog"]'))
                .filter(el => el.closest('.lab-sheet-stage') === null && vis(el)).length;
              const t0 = open();
              document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
              await sleep(600);
              return { before: t0, afterEscape: open() };
            }""")
        print(f"path B (escape): {b}")

        # Path C: a REAL mouse click on the scrim strip (outside the panel)
        if page.evaluate(OVERLAYS_JS):
            pt = page.evaluate(
                """() => {
                  const panel = document.querySelector('.mds-side-panel');
                  const r = panel.getBoundingClientRect();
                  return { x: 12, y: Math.min(r.top + 200, window.innerHeight - 100) };
                }""")
            page.mouse.move(pt["x"], pt["y"])
            page.mouse.down()
            page.wait_for_timeout(100)
            page.mouse.up()
            page.wait_for_timeout(600)
            print(f"path C (real mouse click on scrim strip @({pt['x']},{pt['y']})): {page.evaluate(OVERLAYS_JS)}")
        else:
            print("panel already closed — paths A/B worked in sequence")

        # Path D: the close button inside the panel (the user's own way)
        if page.evaluate(OVERLAYS_JS):
            btn = page.evaluate(
                """() => {
                  const panel = document.querySelector('.mds-side-panel');
                  const b = panel.querySelector('.mds-icon-button');
                  if (!b) return null;
                  const r = b.getBoundingClientRect();
                  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
                }""")
            if btn:
                page.mouse.move(btn["x"], btn["y"])
                page.mouse.down()
                page.wait_for_timeout(100)
                page.mouse.up()
                page.wait_for_timeout(600)
                print(f"path D (panel close button): {page.evaluate(OVERLAYS_JS)}")

    httpd.shutdown()


if __name__ == "__main__":
    main()
