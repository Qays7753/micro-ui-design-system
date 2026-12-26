"""قياس صفوف قيّم على 360/320 بخط 100% و200% (ق82)."""
import sys

sys.path.insert(0, "/home/z/my-project/tools")
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5080/micro-ui-design-system/"

JS = """() => {
  const rows = [...document.querySelectorAll('.mds-object-row')].filter((x) =>
    (x.textContent || '').includes('قيّم التوصيل'));
  return rows.map((row) => {
    const g = (sel) => { const el = row.querySelector(sel); if (!el) return null; const rc = el.getBoundingClientRect(); return { x: Math.round(rc.x), y: Math.round(rc.y), w: Math.round(rc.width), h: Math.round(rc.height) }; };
    const icon = g('.mds-object-row-icon'); const text = g('.mds-object-row-text'); const end = g('.mds-object-row-end');
    const title = row.querySelector('.mds-object-row-title');
    const firstLineY = Math.round(title.getBoundingClientRect().y);
    const rr = row.getBoundingClientRect();
    return {
      photoBesideText: Math.abs(icon.y - firstLineY) < 6,
      badgeOnlyBelow: end.y >= text.y + 4 && end.x + end.w <= text.x + 4 || end.y >= firstLineY + 44,
      cut: title.scrollWidth - title.clientWidth,
      rowH: Math.round(rr.height),
      iconY: icon.y, textY: text.y, endY: end.y, endX: end.x,
    };
  });
}"""


def main():
    with sync_playwright() as pw:
        b = pw.chromium.launch(**chromium_launch_options())
        for w in (360, 320):
            for font in ("100%", "200%"):
                p = b.new_page(viewport={"width": w, "height": 780}, is_mobile=True, has_touch=True)
                p.goto(BASE)
                p.wait_for_timeout(2000)
                p.evaluate("() => [...document.querySelectorAll('button')].find((x) => (x.textContent || '').includes('الياسمين'))?.click()")
                p.wait_for_timeout(1500)
                p.evaluate("() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent || '').includes('التوصيل'))?.click()")
                p.wait_for_timeout(1300)
                if font == "200%":
                    p.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                    p.wait_for_timeout(500)
                for r in p.evaluate(JS):
                    print(f"{w}/{font}:", r)
                p.close()
        b.close()


main()
