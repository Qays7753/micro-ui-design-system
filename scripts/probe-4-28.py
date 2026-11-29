"""probe-4-28.py — numeric verification of the PermissionNotice gardens."""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))
from common import browser_session, wait_lab_ready  # noqa: E402

SRC = pathlib.Path(__file__).resolve().parents[1] / 'previews' / 'ds-lab' / 'standalone.html'

JS = """
() => {
  const sec = document.querySelector('#permission-notice');
  const out = { viewport: window.innerWidth, docScrollW: document.documentElement.scrollWidth,
                docClientW: document.documentElement.clientWidth };
  out.section = sec.getBoundingClientRect().width;
  const wells = Array.from(sec.querySelectorAll('.mds-permission')).map((el) => {
    const r = el.getBoundingClientRect();
    const icon = el.querySelector('.mds-permission-icon');
    const sent = el.querySelector('.mds-permission-sentence');
    const ir = icon.getBoundingClientRect();
    const sr = sent.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      well: { x: Math.round(r.x), w: Math.round(r.width), h: Math.round(r.height),
              bg: cs.backgroundColor, radius: cs.borderRadius, pad: cs.padding },
      icon: { x: Math.round(ir.x), w: Math.round(ir.width), h: Math.round(ir.height), color: getComputedStyle(icon).color },
      sentence: { x: Math.round(sr.x), w: Math.round(sr.width), h: Math.round(sr.height),
                  topAlignedWithIcon: Math.abs(ir.top - sr.top) < 6,
                  color: getComputedStyle(sent).color,
                  fontSize: getComputedStyle(sent).fontSize, lineHeight: getComputedStyle(sent).lineHeight },
      gap: Math.round(Math.abs((ir.left < sr.left ? sr.left - ir.right : ir.left - sr.right))),
      clipped: sr.width > el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) + 1,
    };
  });
  out.wells = wells;
  // The Surface around each well.
  out.surfaces = Array.from(sec.querySelectorAll('.mds-surface')).map((el) => {
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.x), w: Math.round(r.width), bg: getComputedStyle(el).backgroundColor };
  });
  out.labels = Array.from(sec.querySelectorAll('.lab-label')).map((el) => {
    const r = el.getBoundingClientRect();
    return { text: el.textContent.trim(), x: Math.round(r.x), right: Math.round(r.right) };
  });
  out.title = (() => { const el = sec.querySelector('.lab-title'); const r = el.getBoundingClientRect();
    return { x: Math.round(r.x), right: Math.round(r.right), w: Math.round(r.width) }; })();
  return out;
}
"""

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(SRC.as_uri() + '?view=catalog')
        wait_lab_ready(page)
        page.locator('#permission-notice').scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        data = page.evaluate(JS)
        print(f'===== {engine} =====')
        print(json.dumps(data, ensure_ascii=False, indent=1))
