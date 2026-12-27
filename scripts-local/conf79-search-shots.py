"""لقطات وقياس «البحث» (79ج) — قبل/بعد على 360×780 بخطي 100/200% بالمحركين.
قبل: بناء afe6fedb (منفذ 5079) — بعد: البناء الحالي (منفذ 5077).
القياس: وجود الغشاء (scrim) ممنوع بعد، زر «إلغاء» موجود، المحتوى معتم
(background-color canvas بلا شفافية)، بلا idleHint وبلا «جارٍ البحث»،
شريط الأقسام في السوق، ولا فيض أفقي."""
import hashlib
import json
import os
import sys
from playwright.sync_api import sync_playwright

BEFORE = "http://127.0.0.1:5079/micro-ui-design-system/"
AFTER = "http://127.0.0.1:5077/micro-ui-design-system/"

def apply_webkit_env():
    import glob
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if os.path.isdir(egl_vendor) and os.path.isdir(dri):
        for k, v in {
            "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
            "EGL_PLATFORM": "surfaceless",
            "LIBGL_ALWAYS_SOFTWARE": "1",
            "LIBGL_ALWAYS_INDIRECT": "0",
            "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
            "LIBGL_DRIVERS_PATH": dri,
        }.items():
            os.environ.setdefault(k, v)

def open_search(p):
    """افتح مربع البحث بنقرة لمس حقيقية (tap = usePress's own path)."""
    p.locator('.mds-context-bar-box--search').first.tap()
    p.wait_for_timeout(600)

MEASURE = """() => {
  const round = (v) => Math.round(v * 10) / 10;
  const out = {};
  out.scrim = !!document.querySelector('.mds-context-bar-scrim');
  out.back = !!document.querySelector('.mds-context-bar-back');
  out.cancel = !!document.querySelector('.mds-context-bar-cancel');
  const below = document.querySelector('.mds-context-bar-below');
  if (below) {
    const cs = getComputedStyle(below);
    out.below = {
      position: cs.position,
      bg: cs.backgroundColor,
      opacity: cs.opacity,
      alpha0: cs.backgroundColor.endsWith(', 0)'),
    };
    out.belowH = round(below.getBoundingClientRect().height);
  }
  out.idleHint = document.body.textContent.includes('اكتب للبحث');
  out.searching = document.body.textContent.includes('جارٍ البحث');
  out.cats = document.querySelectorAll('.sim-barsearch-cat').length;
  const de = document.documentElement;
  out.hOverflow = de.scrollWidth - de.clientWidth;
  const input = document.querySelector('.mds-context-bar-input');
  out.inputW = input ? round(input.getBoundingClientRect().width) : null;
  const cancel = document.querySelector('.mds-context-bar-cancel');
  if (cancel) {
    const r = cancel.getBoundingClientRect();
    out.cancelRect = { w: round(r.width), h: round(r.height) };
  }
  return out;
}"""

def snap(engine, base, phase, scale):
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        b = bt.launch()
        ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
        p = ctx.new_page()
        p.goto(base, wait_until="networkidle")
        p.reload(wait_until="networkidle")
        p.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
        p.wait_for_timeout(250)
        # المالك ← السوق (فيه البحث والأقسام)
        p.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        p.wait_for_timeout(1000)
        p.locator('.mds-tab-bar button:has-text("السوق")').first.tap()
        p.wait_for_timeout(900)
        open_search(p)
        p.wait_for_timeout(700)
        m = p.evaluate(MEASURE)
        fs = p.evaluate("() => parseFloat(getComputedStyle(document.documentElement).fontSize)")
        h1 = p.evaluate("() => !!document.querySelector('h1')")
        assert abs(fs - 16 * scale) < 1.5, f"fs {fs}"
        assert h1, "h1 غائب"
        out = f"reports/review-phone/conf79-search-{phase}-{engine}-360-f{scale}.png"
        p.screenshot(path=out)
        b.close()
        m["font"] = fs
        m["md5"] = hashlib.md5(open(out, "rb").read()).hexdigest()[:10]
        return m

def main():
    res = {}
    for engine in ("chromium", "webkit"):
        apply_webkit_env()
        for scale in (1, 2):
            res[f"before-{engine}-f{scale}"] = snap(engine, BEFORE, "before", scale)
            print(f"before {engine} f{scale*100}:", json.dumps(res[f"before-{engine}-f{scale}"], ensure_ascii=False))
            res[f"after-{engine}-f{scale}"] = snap(engine, AFTER, "after", scale)
            print(f"after  {engine} f{scale*100}:", json.dumps(res[f"after-{engine}-f{scale}"], ensure_ascii=False))
    json.dump(res, open("reports/review-phone/conf79-search-shots.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main()
