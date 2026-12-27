"""تشخيص مقيس لشاشة «الطلبات» (التقويم) قبل أي تعديل — أمر المالك 19/12/2026.
لكل محرك (chromium/webkit) × كل viewport (360×780 و390×844) × خط (100/200%):
- عرض شبكة الشهر مقابل عرض المحتوى، والفراغ يميناً ويساراً، وعرض كل عمود من السبعة.
- كل عنصر بين الشريط العلوي وأول صف في الشبكة: اسمه ونصه وارتفاعه.
- أين يبدأ أول طلب في قائمة اليوم المختار (بالبكسل من أعلى الشاشة).
"""
import json
import os
import sys
from glob import glob as _glob
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5077/micro-ui-design-system/"

def apply_webkit_env():
    """بيئة WebKit المعتمدة نفسها في touch_audit.py (سلاسل GL الناعمة)."""
    installs = sorted(_glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
        "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
        "LIBGL_DRIVERS_PATH": dri,
    }.items():
        os.environ.setdefault(k, v)

MEASURE = """() => {
  const out = {};
  const vw = document.documentElement.clientWidth;
  out.viewport = vw;
  // الشبكة
  const grid = document.querySelector('.mds-month-grid');
  const strip = document.querySelector('.sim-month-strip');
  const g = grid || strip;
  if (g) {
    const r = g.getBoundingClientRect();
    out.grid = { left: r.left, right: r.right, width: r.width, top: r.top, bottom: r.bottom, height: r.height };
    const cells = g.querySelectorAll('.mds-month-grid__cell, [class*="month"] [role="gridcell"], [role="gridcell"]');
    out.cellCount = cells.length;
    out.colWidths = [...cells].slice(0, 7).map((c) => Math.round(c.getBoundingClientRect().width * 10) / 10);
    const cs = getComputedStyle(g);
    out.gridWidth = r.width;
    // فراغ يسار/يمين الشبكة داخل أصلها
    const parent = g.parentElement;
    if (parent) {
      const pr = parent.getBoundingClientRect();
      out.gapsInParent = { right: Math.round((r.left - pr.left) * 10) / 10, left: Math.round((pr.right - r.right) * 10) / 10, parentWidth: pr.width };
    }
  }
  // كل عنصر بين الشريط وأول خلية: نقطشه
  const bar = document.querySelector('.mds-context-bar');
  const barBottom = bar ? bar.getBoundingClientRect().bottom : 0;
  out.barBottom = Math.round(barBottom * 10) / 10;
  const between = [];
  document.querySelectorAll('main *, .sim-screen__body *, body *').forEach((el) => {
    if (!(el instanceof HTMLElement)) return;
    const r = el.getBoundingClientRect();
    if (r.height === 0 || r.top < barBottom - 2 || r.top > (out.grid ? out.grid.top : 9999) - 2) return;
    if (el.children.length > 3) return; // الحاويات الخارجية فقط نتجاوزها
    const st = getComputedStyle(el);
    if (st.position === 'fixed' || st.display === 'none') return;
    between.push({
      tag: el.tagName.toLowerCase(),
      cls: (el.className.baseVal !== undefined ? String(el.className.baseVal) : String(el.className)).slice(0, 60),
      text: (el.textContent || '').trim().slice(0, 30),
      top: Math.round(r.top * 10) / 10,
      h: Math.round(r.height * 10) / 10,
    });
  });
  between.sort((a, b) => a.top - b.top);
  out.betweenBarAndGrid = between.slice(0, 14);
  // أول صف طلبات اليوم المختار
  const firstRow = document.querySelector('.sim-ord-day .mds-order-row, .sim-ord-day .sim-orow');
  out.firstOrderTop = firstRow ? Math.round(firstRow.getBoundingClientRect().top * 10) / 10 : null;
  // رأس اليوم
  const head = document.querySelector('.sim-ord-day-head');
  out.dayHeadTop = head ? Math.round(head.getBoundingClientRect().top * 10) / 10 : null;
  // أسطر لصيغة القياس
  const actions = document.querySelector('.sim-actions-row');
  out.actionsRow = actions ? { top: Math.round(actions.getBoundingClientRect().top * 10) / 10, h: Math.round(actions.getBoundingClientRect().height * 10) / 10 } : null;
  const ps = document.querySelector('.mds-period-switcher');
  out.periodSwitcher = ps ? { top: Math.round(ps.getBoundingClientRect().top * 10) / 10, h: Math.round(ps.getBoundingClientRect().height * 10) / 10 } : null;
  return out;
}"""

def run(engine):
    if engine == "webkit":
        apply_webkit_env()
    results = {}
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch()
        for w, h in [(360, 780), (390, 844)]:
            for scale, label in [(1, "100%"), (2, "200%")]:
                ctx = browser.new_context(viewport={"width": w, "height": h}, has_touch=True, is_mobile=True, locale="ar")
                page = ctx.new_page()
                page.goto(BASE, wait_until="networkidle")
                page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); const k = await caches.keys(); for (const c of k) await caches.delete(c); } catch {} }")
                page.reload(wait_until="networkidle")
                # خط 200% بالطريق المعتمد نفسه في design-standard-check
                page.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
                page.wait_for_timeout(300)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
                page.wait_for_timeout(1200)
                tab = page.locator('.mds-tab-bar button:has-text("الطلبات")')
                if tab.count():
                    tab.first.tap()
                    page.wait_for_timeout(900)
                key = f"{w}x{h}@{label}"
                results[key] = page.evaluate(MEASURE)
                ctx.close()
        browser.close()
    return results

def main():
    engines = sys.argv[1:] or ["chromium", "webkit"]
    all_out = {}
    for engine in engines:
        all_out[engine] = run(engine)
    with open("reports/ds-standard/conf76-orders-before.json", "w", encoding="utf-8") as f:
        json.dump(all_out, f, ensure_ascii=False, indent=1)
    # ملخص للسجل
    for engine, data in all_out.items():
        for key, m in data.items():
            g = m.get("grid") or {}
            print(f"{engine} {key}: vw={m['viewport']} gridW={g.get('width')} gaps={m.get('gapsInParent')} cols={m.get('colWidths')} firstOrderY={m.get('firstOrderTop')} dayHeadY={m.get('dayHeadTop')} between={len(m.get('betweenBarAndGrid', []))}")

if __name__ == "__main__":
    main()
