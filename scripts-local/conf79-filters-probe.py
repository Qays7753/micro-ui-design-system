"""قياس ف12/ف20/ف1 على شاشات التوصيل الثلاث (دليل السائقين، نموذج الحجز، حجوزاتي)
360×780 chromium خط 100% و200%: السهم فقط للخلايا التي تفتح قائمة، الصف
واحد يتمرر بلا شريط ظاهر، لا لفّ على أسطر، صفر فيض أفقي."""
import json

from playwright.sync_api import sync_playwright

MEASURE = """() => {
  const out = {};
  const de = document.documentElement;
  out.hOverflow = de.scrollWidth - de.clientWidth;
  /* ف12: بنية الدليل cells (mds-filter-cell بسهم mds-filter-cell-caret
     لأن كل خلية تفتح قائمة) ورقاقات التبديل في النموذج
     (mds-filter-chip بلا سهم). */
  out.cells = document.querySelectorAll('.mds-filter-cell').length;
  out.cellCarets = document.querySelectorAll('.mds-filter-cell-caret').length;
  out.chips = document.querySelectorAll('.mds-filter-chip').length;
  out.toggleChips = [...document.querySelectorAll('.mds-filter-chip')]
    .filter((c) => !c.querySelector('.mds-filter-chip-caret')).length;
  out.toggleWithArrow = [...document.querySelectorAll('.mds-filter-chip')]
    .filter((c) => !c.querySelector('.mds-filter-chip-caret') && c.querySelector('svg[class*="caret"]')).length;
  // ف1: شريط تمرير مرئي — قياس عرض شريط أي عنصر يتمرر أفقياً
  let visibleBar = 0;
  for (const el of document.querySelectorAll('*')) {
    if (el.scrollWidth > el.clientWidth + 1 && el.clientHeight > 24) {
      const cs = getComputedStyle(el);
      if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') {
        if (cs.scrollbarWidth !== 'none' && cs.scrollbarWidth !== 'hidden') visibleBar += 1;
      }
    }
    if (visibleBar > 2) break;
  }
  out.visibleBars = visibleBar;
  // ف20: لفّ الرقائق على أسطر (ارتفاع الصف أكبر من صف واحد ~48)
  const rows = document.querySelector('.mds-filter-chips, .sim-delivery-cells');
  if (rows) {
    const kids = [...rows.children].filter((k) => k.offsetHeight > 0);
    if (kids.length >= 2) {
      const tops = new Set(kids.map((k) => Math.round(k.getBoundingClientRect().top)));
      out.chipLines = tops.size;
    }
  }
  return out;
}"""


def where(p):
    return p.evaluate("() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') || document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')")


def measure_screen(p, path, label, scale):
    p.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
    p.wait_for_timeout(250)
    m = p.evaluate(MEASURE)
    m["fs"] = p.evaluate("() => parseFloat(getComputedStyle(document.documentElement).fontSize)")
    m["screen"] = label
    m["actual"] = where(p)
    return m


def main():
    res = []
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for scale in (1, 2):
            ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
            p = ctx.new_page()
            p.goto("http://127.0.0.1:5077/micro-ui-design-system/", wait_until="networkidle")
            p.reload(wait_until="networkidle")
            p.locator('text=ورشة الياسمين للخياطة').first.tap()
            p.wait_for_timeout(800)
            p.locator('.mds-tab-bar button:has-text("التوصيل")').first.tap()
            p.wait_for_timeout(700)
            # حجوزاتي (الشاشة الأولى للتبويب)
            res.append(measure_screen(p, "mybookings", "حجوزاتي", scale))
            # الدليل من QuickActions: «احجز توصيلاً» يفتح الدليل لاختيار السائق
            p.locator('button:has-text("احجز توصيلاً")').first.tap()
            p.wait_for_timeout(800)
            res.append(measure_screen(p, "directory", "السائقون", scale))
            # نموذج الحجز: اختر سائقًا من الدليل ثم «احجز»
            p.locator('text=يوسف الخطيب').first.tap()
            p.wait_for_timeout(800)
            p.locator('button:has-text("احجز")').first.tap()
            p.wait_for_timeout(800)
            p.locator('button:has-text("التالي")').first.tap()
            p.wait_for_timeout(600)
            res.append(measure_screen(p, "bookingForm", "احجز توصيل", scale))
            ctx.close()
        b.close()
    json.dump(res, open("reports/review-phone/conf79-filters-shots.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for m in res:
        print(m["screen"], "f", int(m["fs"]), "| ovf", m["hOverflow"], "| bars", m.get("visibleBars"), "| lines", m.get("chipLines"), "| cells", m.get("cells"), "| cellCarets", m.get("cellCarets"), "| chips", m.get("chips"), "| toggleArrows", m.get("toggleWithArrow"))


if __name__ == "__main__":
    main()
