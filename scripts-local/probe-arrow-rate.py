"""ج1-3/ج1-4: السهم في سطر الصف (كل الأقسام) + صفوف قيّم (الصورة
بجانب النص، الشارة تنزل وحدها عند الضيق)."""
import sys

sys.path.insert(0, "/home/z/my-project/tools")
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5080/micro-ui-design-system/"

ARROW_JS = """() => {
  const rows = [...document.querySelectorAll('.mds-object-row')];
  const r = rows.find((x) => (x.textContent || '').includes('الخضار'));
  if (!r) return null;
  const rr = r.getBoundingClientRect();
  const arrow = r.querySelector('.mds-object-row-time svg');
  const ar = arrow.getBoundingClientRect();
  const title = r.querySelector('.mds-object-row-title');
  const tr = title.getBoundingClientRect();
  const cs = getComputedStyle(title);
  return {
    sameLine: ar.top >= rr.top - 1 && ar.bottom <= rr.bottom + 1,
    arrowAtStart: Math.round(Math.abs(ar.left - (rr.left + 16))),
    titleWraps: cs.whiteSpace === 'normal',
    titleH: Math.round(tr.height),
    cut: title.scrollWidth - title.clientWidth,
  };
}"""

RATE_JS = """() => {
  const rows = [...document.querySelectorAll('.mds-object-row')].filter((x) =>
    (x.textContent || '').includes('قيّم التوصيل'));
  return rows.map((row) => {
    const rr = row.getBoundingClientRect();
    const icon = row.querySelector('.mds-object-row-icon');
    const ir = icon.getBoundingClientRect();
    const text = row.querySelector('.mds-object-row-text');
    const tr = text.getBoundingClientRect();
    const end = row.querySelector('.mds-object-row-end');
    const er = end ? end.getBoundingClientRect() : null;
    // الصورة بجانب النص = نفس النطاق العمودي (يقعان سطرًا واحدًا)
    const overlap = Math.min(ir.bottom, tr.bottom) - Math.max(ir.top, tr.top);
    const photoBesideText = overlap >= Math.min(ir.height, tr.height) * 0.5;
    // الشارة تحت النص وحدها (y الشارة > y النص) أو على سطره
    const badgeBelow = er ? er.top >= tr.bottom - 1 : null;
    const badgeBesidePhoto = er ? !(er.right <= ir.left || ir.right <= er.left || er.bottom <= ir.top || ir.bottom <= er.top) : null;
    return {
      label: (row.textContent || '').replace(/\\s+/g, ' ').slice(0, 24),
      rowH: Math.round(rr.height),
      photoBesideText,
      badgeBelow,
      badgeOverlapsPhoto: badgeBesidePhoto,
      photoY: Math.round(ir.top), textY: Math.round(tr.top),
    };
  });
}"""


def main():
    with sync_playwright() as pw:
        b = pw.chromium.launch(**chromium_launch_options())
        for w in (360, 320):
            p = b.new_page(viewport={"width": w, "height": 780}, is_mobile=True, has_touch=True)
            p.goto(BASE)
            p.wait_for_timeout(2200)
            p.evaluate("() => [...document.querySelectorAll('button')].find((x) => (x.textContent || '').includes('الياسمين'))?.click()")
            p.wait_for_timeout(1800)
            p.evaluate("() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent || '').includes('السوق'))?.click()")
            p.wait_for_timeout(1600)
            p.evaluate("() => [...document.querySelectorAll('button, a')].find((x) => (x.textContent || '').includes('كل الأقسام'))?.click()")
            p.wait_for_timeout(1400)
            print(w, 'السهم →', p.evaluate(ARROW_JS))
            p.evaluate("() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent || '').includes('التوصيل'))?.click()")
            p.wait_for_timeout(1400)
            for r in p.evaluate(RATE_JS):
                print(w, 'قيّم →', r)
            p.close()
        b.close()


main()
