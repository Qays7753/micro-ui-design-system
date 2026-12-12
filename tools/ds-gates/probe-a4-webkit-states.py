"""Diagnostic for DIAGNOSIS-PHONE #49 — reproduce the four WebKit ds-states
violations in previews/ds-lab/standalone.html, reusing the gate's own JS
constants so the reproduction matches the gate's world exactly.

Elements probed (the #49 record):
  1. ProjectSwitcher sample (data-ds-check="project-switcher") — its sheet
     must close the user's way (backdrop tap then Escape).
  2. ObjectRow sample that opens ObjectSheet (the object-sheet pattern
     section) — same close discipline.
  3. NotificationsButton (data-ds-check="notifications-button") — :active
     style change while held.
  4. QuickActions pair «المنتجات» button — :active style change while held.

Usage: uv run python tools/ds-gates/probe-a4-webkit-states.py [--engine webkit]
"""
import argparse
import importlib.util
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from common import browser_session  # noqa: E402

spec = importlib.util.spec_from_file_location(
    "ds_states", ROOT / "tools" / "ds-gates" / "ds-states.py")
ds_states = importlib.util.module_from_spec(spec)
# Only the module-level JS constants are needed; run() is never called.
sys.argv = [sys.argv[0]]
spec.loader.exec_module(ds_states)

BASE_JS = ds_states.BASE_JS
SNAPSHOT_JS = ds_states.SNAPSHOT_JS
STABLE_JS = ds_states.STABLE_JS
CENTER_JS = ds_states.CENTER_JS
OVERLAYS_JS = ds_states.OVERLAYS_JS
ISOLATE_JS = ds_states.ISOLATE_JS

DEFAULT_CONTEXT = dict(viewport={"width": 360, "height": 780}, is_mobile=True,
                       has_touch=True, device_scale_factor=2)


def wait_lab_ready(page):
    if hasattr(ds_states, "wait_lab_ready"):
        ds_states.wait_lab_ready(page)
        return
    page.wait_for_function("document.readyState === 'complete'", timeout=20000)


def find_by_check(page, attr_value, text_contains=None):
    """All elements carrying data-ds-check=attr_value (optionally filtered
    by readable name), with centers, scrolled into view."""
    return page.evaluate(
        """(args) => {
          const els = Array.from(document.querySelectorAll(`[data-ds-check="${args.attr}"]`));
          return els.map((el, i) => {
            el.scrollIntoView({ block: 'center' });
            const r = el.getBoundingClientRect();
            return {
              i: i,
              text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40),
              x: r.x + r.width / 2, y: r.y + r.height / 2,
              w: r.width, h: r.height,
              in_stage: !!el.closest('.lab-sheet-stage'),
            };
          }).filter(e => !e.in_stage && (args.frag === null || e.text.includes(args.frag)));
        }""", {"attr": attr_value, "frag": text_contains})


def probe_close(page, name, el):
    """Press like the gate (mouse), then close the user's way; report."""
    print(f"\n=== {name}: «{el['text']}» @({el['x']:.0f},{el['y']:.0f}) ===")
    overlays_before = page.evaluate(OVERLAYS_JS)
    page.mouse.move(el["x"], el["y"])
    page.mouse.down()
    page.wait_for_timeout(120)
    page.mouse.up()
    page.wait_for_timeout(350)
    overlays_after = page.evaluate(OVERLAYS_JS)
    print(f"  overlays before: {overlays_before}")
    print(f"  overlays after press: {overlays_after}")
    new = [o for o in overlays_after if o not in overlays_before]
    if not new:
        print("  -> press opened NO overlay (nothing to close)")
        return
    stuck = page.evaluate(ISOLATE_JS)
    if stuck:
        print(f"  -> STUCK: {list(stuck)}")
    else:
        print("  -> closed cleanly by the user's paths (backdrop/Escape)")


def probe_active(page, name, el, sec=None):
    print(f"\n=== {name}: «{el['text']}» @({el['x']:.0f},{el['y']:.0f}) ===")
    arg = {"i": el["i"], "path": None, "text": el["text"], "sec": sec,
           "tag": el.get("tag", "button")}
    page.evaluate("(a) => document.querySelectorAll('[data-ds-state-probe]').forEach(n => n.removeAttribute('data-ds-state-probe'))", arg)
    tagged = page.evaluate(
        """(a) => {
          const els = document.querySelectorAll(`[data-ds-check][aria-label], [data-ds-check]`);
          const target = Array.from(els).find(e =>
            (e.getAttribute('aria-label') || e.textContent || '').trim().includes(a.text));
          if (target) { target.setAttribute('data-ds-state-probe', String(a.i)); return true; }
          return false;
        }""", arg)
    if not tagged:
        print("  -> could not tag element for SNAPSHOT_JS")
        return
    if not page.evaluate(STABLE_JS, arg):
        print("  -> element not stable")
        return
    base = page.evaluate(SNAPSHOT_JS, arg)
    page.mouse.move(el["x"], el["y"])
    page.mouse.down()
    active = None
    for ms in (70, 80, 110):
        page.wait_for_timeout(ms)
        active = page.evaluate(SNAPSHOT_JS, arg)
        if active is not None and active != base:
            break
    page.mouse.up()
    changed = active is not None and active != base
    print(f"  base: {base}")
    print(f"  held: {active}")
    print(f"  -> :active change: {changed}")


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
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), H)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    url = "http://127.0.0.1:8765/standalone.html"

    with browser_session(args.engine) as session:
        page = session.page(**DEFAULT_CONTEXT)
        page.goto(url, wait_until="load", timeout=30000)
        wait_lab_ready(page)
        page.wait_for_timeout(400)

        # 1. ProjectSwitcher samples
        for el in find_by_check(page, "project-switcher"):
            probe_close(page, "ProjectSwitcher", el)
            break  # first sample only (the #49 record: first of the lab)

        # 2. ObjectRow samples that open the ObjectSheet
        rows = find_by_check(page, "object-row")
        # the object-sheet pattern section's rows — probe the first two that
        # actually open a sheet (skip inert specimens)
        count = 0
        for el in rows:
            if count >= 2:
                break
            before = page.evaluate(OVERLAYS_JS)
            page.mouse.move(el["x"], el["y"])
            page.mouse.down()
            page.wait_for_timeout(120)
            page.mouse.up()
            page.wait_for_timeout(350)
            after = page.evaluate(OVERLAYS_JS)
            if [o for o in after if o not in before]:
                stuck = page.evaluate(ISOLATE_JS)
                print(f"\n=== ObjectRow «{el['text']}» opens a sheet -> stuck: {list(stuck) if stuck else 'لا (يغلق سليماً)'}")
                count += 1

        # 3. NotificationsButton :active
        for el in find_by_check(page, "notifications-button"):
            probe_active(page, "NotificationsButton", el)
            break

        # 4. QuickActions pair «المنتجات» :active — find the button by its
        # own readable name inside a quick-actions pair (the check attr rides
        # the wrapper, not the tiles).
        els = page.evaluate(
            """() => {
              const pairs = Array.from(document.querySelectorAll('[data-ds-check="quick-actions"]'));
              const out = [];
              for (const p of pairs) {
                const btn = Array.from(p.querySelectorAll('button'))
                  .find(b => (b.textContent || '').trim().includes('المنتجات'));
                if (btn) {
                  btn.scrollIntoView({ block: 'center' });
                  const r = btn.getBoundingClientRect();
                  out.push({ i: 9, text: (btn.getAttribute('aria-label') || btn.textContent || '').trim().slice(0, 40),
                            x: r.x + r.width / 2, y: r.y + r.height / 2 });
                  break;
                }
              }
              return out;
            }""")
        for el in els:
            probe_active(page, "QuickActions pair «المنتجات»", el)
            break
        else:
            print("\n=== QuickActions pair «المنتجات»: لم يُعثر على الزر ===")

    httpd.shutdown()


if __name__ == "__main__":
    main()
