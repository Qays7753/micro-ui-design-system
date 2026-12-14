"""Exact-timing reproduction of the gate's per-press isolation against the
account SidePanel on the CATALOG view: press (mouse hold like the :active
probe), then IMMEDIATELY run the gate's ISOLATE_JS — the same race the
full ds-states scan hits — and instrument the exit timeline.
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
SNAPSHOT_JS = ds_states.SNAPSHOT_JS
STABLE_JS = ds_states.STABLE_JS

DEFAULT_CONTEXT = dict(viewport={"width": 360, "height": 780}, is_mobile=True,
                       has_touch=True, device_scale_factor=2)

LABEL = "ورشة الياسمين للخياطة، مالك. الح"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="webkit", choices=["webkit", "chromium"])
    ap.add_argument("--repeats", type=int, default=3)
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

    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 8769), H)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    url = "http://127.0.0.1:8769/standalone.html?view=catalog&tools=1"

    with browser_session(args.engine) as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.on("console", lambda msg: print(f"    console[{msg.type}]: {msg.text}") if ("[SP]" in msg.text or msg.type in ("error", "warning")) else None)
        page.on("pageerror", lambda err: print(f"    PAGEERROR: {err}"))
        page.goto(url, wait_until="load", timeout=30000)
        page.wait_for_selector("[data-ds-check]", state="attached", timeout=20000)
        page.wait_for_timeout(300)

        for rep in range(args.repeats):
            el = page.evaluate(
                """(label) => {
                  const e = Array.from(document.querySelectorAll('button'))
                    .find(b => (b.getAttribute('aria-label') || '').includes(label));
                  if (!e) return null;
                  e.scrollIntoView({ block: 'center' });
                  const r = e.getBoundingClientRect();
                  return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
                }""", LABEL)
            if not el:
                print("entry not found")
                return

            # clean any leftover overlay first (the gate starts clean)
            page.evaluate(ISOLATE_JS)

            # page-side recorder: rAF ticks, transitionend on the live
            # panel, class mutations, and token values.
            page.evaluate(
                """() => {
                  window.__rec = { raf: 0, te: [], cls: [], time: performance.now() };
                  const rec = window.__rec;
                  requestAnimationFrame(function tick() { rec.raf++; requestAnimationFrame(tick); });
                  const root = document.documentElement;
                  rec.exitToken = getComputedStyle(root).getPropertyValue('--mds-motion-exit-ms');
                  rec.settleToken = getComputedStyle(root).getPropertyValue('--mds-motion-sheet-open-settle-ms');
                  const obs = new MutationObserver((muts) => {
                    for (const m of muts) {
                      if (m.type === 'attributes' && m.target.classList &&
                          (m.target.classList.contains('mds-side-panel'))) {
                        rec.cls.push({ t: Math.round(performance.now() - rec.time),
                                       cls: m.target.className,
                                       live: !m.target.querySelector('.mds-side-panel-panel') ? null : undefined });
                      }
                    }
                  });
                  obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
                  document.addEventListener('transitionend', (e) => {
                    if (e.target.className && String(e.target.className).includes('mds-side-panel-panel')) {
                      rec.te.push({ t: Math.round(performance.now() - rec.time), prop: e.propertyName });
                    }
                  }, true);
                  rec.obs = obs;
                }""")

            t0 = page.evaluate("() => performance.now()")
            page.mouse.move(el["x"], el["y"])
            page.mouse.down()
            page.wait_for_timeout(70)
            page.wait_for_timeout(80)
            page.wait_for_timeout(110)
            page.mouse.up()
            after = page.evaluate(OVERLAYS_JS)
            stuck = page.evaluate(ISOLATE_JS)
            t_end = page.evaluate("() => performance.now()")
            rec = page.evaluate(
                """() => { const r = window.__rec; r.obs.disconnect();
                          return { raf: r.raf, te: r.te, cls: r.cls, exitToken: r.exitToken, settleToken: r.settleToken }; }""")
            print(f"rep {rep}: overlays after press: {after} | stuck: {list(stuck) if stuck else 'لا'} | total ms: {t_end - t0:.0f}")
            print(f"  recorder: rafTicks={rec['raf']} transitionEnds={rec['te']} exitToken={rec['exitToken']!r} settleToken={rec['settleToken']!r}")
            for entry in rec["cls"][:12]:
                print(f"    cls t={entry['t']}ms: {entry['cls']}")

    httpd.shutdown()


if __name__ == "__main__":
    main()
