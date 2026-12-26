"""ج1-1: هل ينفصل المبلغ عن «د» عند الالتفاف؟ يفحص كلا السطرين
(الرقم ثم الوحدة) عبر Range/getClientRects — إن كانا على نفس y
فهما سطر واحد."""
import sys

sys.path.insert(0, "/home/z/my-project/tools")
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5080/micro-ui-design-system/"

JS = """() => {
  const rows = [...document.querySelectorAll('.mds-object-row')].filter((r) =>
    (r.textContent || '').match(/\\d\\.\\d\\d\\d د/) && r.querySelector('.mds-object-row-end button'));
  return rows.map((row) => {
    const title = row.querySelector('.mds-object-row-title');
    const text = title.textContent || '';
    // آخر «د» ومبلغها: قيّد مدى المبلغ + الوحدة
    const m = text.match(/([\\d.,]+) (د)$/);
    if (!m) return { text: text.slice(0, 26), moneyUnit: 'بلا-مبلغ-نهائي' };
    const idx = text.indexOf(m[1]);
    const range = document.createRange();
    range.setStart(title.firstChild, idx);
    range.setEnd(title.firstChild, idx + m[0].length);
    const rects = [...range.getClientRects()];
    const ys = [...new Set(rects.map((r) => Math.round(r.top)))];
    return {
      text: text.replace(/\\s+/g, ' ').slice(0, 30),
      moneyWithUnitRects: rects.length,
      distinctLineTops: ys.length,
      broken: ys.length > 1,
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
            print(f"--- {w} ---")
            for r in rows:
                print(('BROKEN!' if r.get('broken') else 'ok'), r['text'], '| أسطر المبلغ+د:', r.get('distinctLineTops', r.get('moneyUnit')))
            p.close()
        b.close()


main()
