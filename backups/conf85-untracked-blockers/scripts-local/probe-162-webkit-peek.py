"""قياس حافة اقتراحات اسأل على webkit — بنفس معادلة فحص 13.38."""
import glob
import os
import sys

installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
for k, v in {
    "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
    "EGL_PLATFORM": "surfaceless",
    "LIBGL_ALWAYS_SOFTWARE": "1",
    "LIBGL_ALWAYS_INDIRECT": "0",
    "__EGL_VENDOR_LIBRARY_DIRS": os.path.join(sysdir, "egl_vendor"),
    "LIBGL_DRIVERS_PATH": os.path.join(sysdir, "lib", "dri"),
}.items():
    os.environ.setdefault(k, v)

from playwright.sync_api import sync_playwright  # noqa: E402

MEASURE = """() => {
  const el = document.querySelector('.mds-ask-panel-suggestions');
  if (!el) return {missing: true};
  const r = el.getBoundingClientRect();
  const items = [...el.children].filter((c) => c.getBoundingClientRect().width > 0);
  const peek = items.some((it) => {
    const ri = it.getBoundingClientRect();
    const cutLeft = ri.left < r.left - 1 && (ri.right - r.left) >= 24;
    const cutRight = (r.right - ri.left) >= 24 && ri.right > r.right + 1;
    return cutLeft || cutRight;
  });
  return {
    n: items.length, peek,
    sw: el.scrollWidth, cw: el.clientWidth, sl: el.scrollLeft,
    elL: Math.round(r.left * 10) / 10, elR: Math.round(r.right * 10) / 10,
    rects: items.map((i) => { const ri = i.getBoundingClientRect(); return {l: Math.round(ri.left * 10) / 10, rr: Math.round(ri.right * 10) / 10, w: Math.round(ri.width * 10) / 10}; }),
  };
}"""

with sync_playwright() as pw:
    b = pw.webkit.launch()
    ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
    p = ctx.new_page()
    p.goto("http://127.0.0.1:5077/micro-ui-design-system/", wait_until="networkidle")
    p.reload(wait_until="networkidle")
    p.locator('text=ورشة الياسمين للخياطة').first.tap()
    p.wait_for_timeout(1000)
    p.locator('button[aria-label*="اسأل"]').first.tap(timeout=6000)
    p.wait_for_timeout(1300)
    print("f100:", p.evaluate(MEASURE))
    p.evaluate("() => { document.documentElement.style.fontSize = '32px'; }")
    p.wait_for_timeout(700)
    print("f200:", p.evaluate(MEASURE))
    b.close()
