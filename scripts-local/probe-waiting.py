"""ج1-1: قياس صفوف «بانتظار قرارك» على 360/320 من المحاكاة المبنية."""
import sys

sys.path.insert(0, "/home/z/my-project/tools")
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5080/micro-ui-design-system/"

JS = """() => {
  const rows = [...document.querySelectorAll('.mds-object-row')].filter((r) =>
    r.querySelector('.mds-object-row-end button, .mds-object-row-end .mds-button'));
  return rows.map((row) => {
    const area = row.querySelector('.mds-object-row-area');
    const text = row.querySelector('.mds-object-row-text');
    const title = row.querySelector('.mds-object-row-title');
    const btn = row.querySelector('.mds-object-row-end button, .mds-object-row-end .mds-button');
    const tr = text.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    const rr = row.getBoundingClientRect();
    const t = title;
    return {
      label: (row.textContent || '').replace(/\\s+/g, ' ').slice(0, 30),
      titleScroll: t ? t.scrollWidth : null,
      titleClient: t ? t.clientWidth : null,
      titleH: t ? Math.round(t.getBoundingClientRect().height) : null,
      textRight: Math.round(tr.right), btnLeft: Math.round(br.left),
      // RTL: النص قبل الزر إذا كان حرف نهاية النص (tr.left) بعد بداية الزر (br.right)... 
      // في RTL البداية يمين: النص ينتهي يسارًا عند tr.left، والزر يبدأ يمين النص
      gapRTL: Math.round(tr.left - br.right),
      btnInRowX: br.left >= rr.left - 1 && br.right <= rr.right + 1,
      rowH: Math.round(rr.height),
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
            p.evaluate("() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent || '').includes('التوصيل'))?.click()")
            p.wait_for_timeout(1500)
            rows = p.evaluate(JS)
            print(f"--- {w}px ---")
            for r in rows:
                cut = (r['titleScroll'] or 0) - (r['titleClient'] or 0)
                print(r['label'], '| قص:', cut, '| gap:', r['gapRTL'], '| H:', r['titleH'], '| rowH:', r['rowH'])
            p.close()
        b.close()


main()
