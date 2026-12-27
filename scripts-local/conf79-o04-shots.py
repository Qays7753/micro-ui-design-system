"""لقطات وقياس O-04 (79و) — قبل (8084: 2f619403) وبعد (8086: الحالي).
محركان × 360×780 × خط 100/200% (الخط بلا إعادة تحميل).
القياس: بلا «السائق 1050» في الرأس، نجمة واحدة، بلا «أكمل»، «يعمل منذ»
بالشهر، بلا «خطوطه الثابتة»، ActionBar: احجز + اتصال + واتساب،
بلا رقم هاتف خام، صفر فيض أفقي، h1 وfont-size صحيحان."""
import hashlib
import json
import os
import sys

from playwright.sync_api import sync_playwright

BEFORE = "http://127.0.0.1:8084/micro-ui-design-system/"
AFTER = "http://127.0.0.1:8086/micro-ui-design-system/"

MEASURE = """() => {
  const round = (v) => Math.round(v * 10) / 10;
  const out = {};
  const de = document.documentElement;
  out.hOverflow = de.scrollWidth - de.clientWidth;
  out.bodyText = document.body.textContent || '';
  out.headerNumber = /السائق 1042|السائق 1050/.test(
    (document.querySelector('.sim-entity-header')?.textContent) || '');
  const headerStars = document.querySelectorAll('.sim-entity-header svg').length;
  out.headerStars = headerStars;
  out.oneStar = document.querySelectorAll('.sim-driverfile-star').length;
  out.hasAkmal = out.bodyText.includes('أكمل');
  out.hasMonth = /تشرين 2/.test(out.bodyText);
  out.oldDate = out.bodyText.includes('11/2026');
  out.fixedRoutesSection = out.bodyText.includes('خطوطه الثابتة');
  const book = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'احجز');
  out.bookBtn = !!book;
  const bookNamed = [...document.querySelectorAll('button')].find((b) => /احجز يوسف|احجز عمر/.test(b.textContent));
  out.bookNamed = !!bookNamed;
  out.callBtn = [...document.querySelectorAll('a,button')].some((b) => /اتصل/.test(b.textContent || ''));
  out.waBtn = [...document.querySelectorAll('a,button')].some((b) => /واتساب/.test(b.textContent || ''));
  out.rawPhone = /079\\d{7}|07\\d{7}/.test(out.bodyText);
  out.h1 = !!document.querySelector('h1');
  return out;
}"""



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

def snap(engine, base, phase, scale):
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        b = bt.launch()
        ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
        p = ctx.new_page()
        p.goto(base, wait_until="networkidle")
        p.reload(wait_until="networkidle")
        # الخط بلا إعادة تحميل
        p.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
        p.wait_for_timeout(250)
        # المالك ← التوصيل ← دليل السائقين ← يوسف الخطيب
        p.locator('text=ورشة الياسمين للخياطة').first.tap()
        p.wait_for_timeout(800)
        p.locator('.mds-tab-bar button:has-text("التوصيل")').first.tap()
        p.wait_for_timeout(700)
        p.locator('button:has-text("دليل السائقين")').first.tap()
        p.wait_for_timeout(700)
        p.locator('text=يوسف الخطيب').first.tap()
        p.wait_for_timeout(900)
        m = p.evaluate(MEASURE)
        fs = p.evaluate("() => parseFloat(getComputedStyle(document.documentElement).fontSize)")
        assert abs(fs - 16 * scale) < 1.5, f"fs {fs}"
        assert m["h1"], "h1 غائب"
        out = f"reports/review-phone/conf79-o04-{phase}-{engine}-360-f{scale}.png"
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
    json.dump(res, open("reports/review-phone/conf79-o04-shots.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
