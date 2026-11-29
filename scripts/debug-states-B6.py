"""debug-states-B6.py — a one-off diagnosis helper (a ds-states companion):
presses every interactive element in the catalog view and reports the
ones whose :active / :disabled shows no style change, with the owning
component's data-ds-check and the lab section id. NOT a gate: a lens.

Usage: uv run python scripts/debug-states-B6.py [engine]
"""
import sys
import time
import pathlib

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = ROOT / 'previews' / 'ds-lab' / 'standalone.html'

JS = r"""
() => {
  const out = [];
  const els = document.querySelectorAll('button, [role="button"], [role="link"], [role="checkbox"], [role="switch"]');
  els.forEach((el, i) => {
    const path = [];
    let n = el;
    while (n && n !== document.body) {
      if (n.id) { path.unshift('#' + n.id); break; }
      const c = n.getAttribute && n.getAttribute('data-ds-check');
      if (c) path.unshift(c);
      n = n.parentElement;
    }
    const r = el.getBoundingClientRect();
    out.push({
      i, tag: el.tagName, label: el.getAttribute('aria-label') || el.textContent.trim().slice(0, 30),
      check: el.getAttribute('data-ds-check') || '',
      owner: path.join(' < '),
      inViewport: r.top >= 0 && r.bottom <= innerHeight && r.width > 0 && r.height > 0,
      clipped: r.width === 0 || r.height === 0,
    });
  });
  return out;
}
"""

engine = sys.argv[1] if len(sys.argv) > 1 else 'chromium'
with browser_session(engine) as s:
    page = s.page()
    page.set_viewport_size({'width': 360, 'height': 780})
    page.goto(SRC.as_uri() + '?view=catalog')
    page.wait_for_timeout(1500)
    # scroll through the whole catalog so everything mounts
    page.evaluate("""async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        scrollTo(0, y); await new Promise(r => setTimeout(r, 60));
      }
      scrollTo(0, 0);
    }""")
    els = page.evaluate(JS)
    print(f'{len(els)} interactive elements')
    # Now press each and compare styles
    for el in els:
        try:
            handle = page.locator(f"[data-ds-idx='{el['i']}']")
        except Exception:
            continue
    # simpler: re-query with index attributes set from JS
    page.evaluate("""() => {
      document.querySelectorAll('button, [role="button"], [role="link"], [role="checkbox"], [role="switch"]')
        .forEach((el, i) => el.setAttribute('data-ds-idx', String(i)));
    }""")
    els = page.evaluate(JS)
    fails = []
    for el in els:
        if el['clipped']:
            continue
        loc = page.locator(f"[data-ds-idx='{el['i']}']").first
        try:
            loc.scroll_into_view_if_needed()
            page.wait_for_timeout(12)
            before = loc.evaluate("n => getComputedStyle(n).backgroundColor + '|' + getComputedStyle(n).transform + '|' + getComputedStyle(n).color")
            box = loc.bounding_box()
            if not box:
                continue
            page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
            page.mouse.down()
            page.wait_for_timeout(60)
            during = loc.evaluate("n => getComputedStyle(n).backgroundColor + '|' + getComputedStyle(n).transform + '|' + getComputedStyle(n).color")
            page.mouse.up()
            if before == during:
                fails.append((el['i'], el['tag'], el['label'], el['owner'], el['check']))
        except Exception:
            pass
    print(f'{len(fails)} elements with NO active change:')
    for f in fails:
        print(' ', f)
    # disabled check: set disabled and compare
    print('--- disabled probe (the gate approach) ---')
    dis = page.evaluate("""() => {
      const els = document.querySelectorAll('button:enabled');
      const res = [];
      els.forEach((el, i) => {
        const before = getComputedStyle(el).opacity + '|' + getComputedStyle(el).color;
        el.setAttribute('data-ds-probe', '1');
        const probe = el.cloneNode(false);
        probe.disabled = true;
        el.parentElement.insertBefore(probe, el);
        probe.setAttribute('data-ds-probe-clone', '1');
        const after = getComputedStyle(probe).opacity + '|' + getComputedStyle(probe).color;
        probe.remove();
        if (before === after) {
          const path = [];
          let n = el;
          while (n && n !== document.body) {
            if (n.id) { path.unshift('#' + n.id); break; }
            const c = n.getAttribute && n.getAttribute('data-ds-check');
            if (c) path.unshift(c);
            n = n.parentElement;
          }
          res.push({ label: el.getAttribute('aria-label') || el.textContent.trim().slice(0, 30), owner: path.join(' < ') });
        }
      });
      return res;
    }""")
    print(f'{len(dis)} buttons with NO disabled change:')
    for d in dis:
        print(' ', d['label'], '|', d['owner'])
