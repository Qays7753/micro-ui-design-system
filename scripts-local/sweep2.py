"""ج1-5: مسح ObjectRow في الأدوار الخمسة على 360/320 — كل شاشة وكل
تبويب. يقيس: تقاطع نص/زر (م26)، قص بلا «…»، وأصغر نسبة ظاهرة
لأي عنوان (clientWidth / canvas-measured full width)."""
import json
import sys

sys.path.insert(0, "/home/z/my-project/tools")
from browser_support import chromium_launch_options  # noqa: E402
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5080/micro-ui-design-system/"

ROLES = [
    ("owner", "الياسمين"),
    ("driver", "عمر الزعبي"),
    ("supplier", "مخبز الأصيل"),
    ("reviewer", "مراجعة المنصة"),
    ("guest", "بلا حساب"),
]

JS = """() => {
  const rows = [...document.querySelectorAll('.mds-object-row')];
  const issues = [];
  let withBtn = 0;
  let minRatio = 1.0;
  let minTitle = '';
  for (const row of rows) {
    const text = row.querySelector('.mds-object-row-text');
    if (!text) continue;
    const tr = text.getBoundingClientRect();
    for (const el of row.querySelectorAll('button, [role="button"], .mds-button')) {
      if (!text.contains(el) && !el.contains(text)) {
        const r = el.getBoundingClientRect();
        const ix = Math.min(tr.right, r.right) - Math.max(tr.left, r.left);
        const iy = Math.min(tr.bottom, r.bottom) - Math.max(tr.top, r.top);
        if (ix > 0.5 && iy > 0.5) {
          issues.push('overlap: ' + (row.textContent || '').replace(/\\s+/g, ' ').slice(0, 26));
        }
      }
    }
    if (row.querySelector('.mds-object-row-end button, .mds-object-row-end .mds-button')) withBtn++;
    const title = row.querySelector('.mds-object-row-title');
    if (title) {
      const cs = getComputedStyle(title);
      const clipped = title.scrollWidth > title.clientWidth + 1;
      if (clipped && cs.textOverflow !== 'ellipsis' && cs.whiteSpace !== 'normal') {
        issues.push('cut-no-ellipsis: ' + (title.textContent || '').slice(0, 24));
      }
      // نسبة الظهور: الظاهر من عرض النص الكامل (canvas)
      const t = title.textContent || '';
      if (t.trim()) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        ctx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        const full = ctx.measureText(t).width;
        if (full > 0 && title.clientWidth > 0) {
          // العنوان الملتف لا يُقاس بالنسبة (يظهر كاملاً) — فقط nowrap
          if (cs.whiteSpace === 'nowrap') {
            const ratio = Math.min(1.0, title.clientWidth / full);
            if (ratio < minRatio) { minRatio = ratio; minTitle = t.slice(0, 24); }
          } else {
            // العنوان الملتف يظهر كاملاً متعدد الأسطر: نسبته = (أسطره × clientWidth)/full
            const lineH = parseFloat(cs.lineHeight) || 24;
            const lines = Math.max(1, Math.round(title.getBoundingClientRect().height / lineH));
            const ratio = Math.min(1.0, (lines * title.clientWidth) / full);
            if (ratio < minRatio && title.scrollWidth > title.clientWidth) { minRatio = ratio; minTitle = t.slice(0, 24); }
          }
        }
      }
    }
  }
  return { rows: rows.length, withBtn, issues: [...new Set(issues)], minRatio: +minRatio.toFixed(2), minTitle };
}"""


def main():
    out = {}
    overall_min = (1.0, "")
    total_rows = 0
    total_btn = 0
    all_issues = []
    with sync_playwright() as pw:
        b = pw.chromium.launch(**chromium_launch_options())
        for w in (360, 320):
            for role, needle in ROLES:
                p = b.new_page(viewport={"width": w, "height": 780}, is_mobile=True, has_touch=True)
                p.goto(BASE)
                p.wait_for_timeout(2000)
                p.evaluate(
                    f"() => [...document.querySelectorAll('button')].find((x) => (x.textContent || '').includes('{needle}'))?.click()"
                )
                p.wait_for_timeout(1600)
                first = p.evaluate(JS)
                screens = {"first": first}
                tabs = p.evaluate(
                    """() => [...document.querySelectorAll('.mds-tab')].map((x) => (x.textContent || '').trim()).filter(Boolean)"""
                )
                for tb in tabs:
                    p.evaluate(
                        f"() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent || '').includes('{tb}'))?.click()"
                    )
                    p.wait_for_timeout(1200)
                    screens[tb] = p.evaluate(JS)
                out[f"{w}:{role}"] = screens
                p.close()
        b.close()
    for scr in out.values():
        for s in scr.values():
            total_rows += s["rows"]
            total_btn += s["withBtn"]
            all_issues += s["issues"]
            if s["minRatio"] < overall_min[0]:
                overall_min = (s["minRatio"], s["minTitle"])
    with open("/home/z/my-project/scripts-local/sweep2.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f"screens={sum(len(x) for x in out.values())} rows={total_rows} rows-with-button={total_btn} issues={len(all_issues)}")
    for i in sorted(set(all_issues))[:10]:
        print("  ", i)
    print(f"أصغر نسبة ظاهرة لعنوان (nowrap): {overall_min[0]} — «{overall_min[1]}»")


main()
