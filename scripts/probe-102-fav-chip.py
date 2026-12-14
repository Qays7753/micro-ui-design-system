# probe-102-fav-chip.py — بند 102 (أ): قياس رقاقة المفضلين الجديدة في سطر
# نتيجة O-01 على المحركين: صندوق الزر 48×≥48، الحبة المرسومة 40 داخلية،
# والقلب svg موجود، وaria-pressed يتبدل بالضغطة الحقيقية، ولا فيض أفقي.
import os, glob, sys
sys.path.insert(0, 'tools/ds-gates')
install = sorted(glob.glob(os.path.expanduser('~/.cache/ms-playwright/webkit-*')))[-1]
sysdir = os.path.join(install, 'minibrowser-wpe', 'sys')
for k, v in {'PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS': '1',
             'EGL_PLATFORM': 'surfaceless', 'LIBGL_ALWAYS_SOFTWARE': '1',
             'LIBGL_ALWAYS_INDIRECT': '0',
             '__EGL_VENDOR_LIBRARY_DIRS': os.path.join(sysdir, 'egl_vendor'),
             'LIBGL_DRIVERS_PATH': os.path.join(sysdir, 'lib', 'dri')}.items():
    os.environ.setdefault(k, v)
from playwright.sync_api import sync_playwright

URL = 'http://127.0.0.1:5099/standalone.html?view=catalog&tools=1'

JS = """
() => {
  const el = document.querySelector('.lab-fav-toggle');
  if (!el) return {found: false};
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  const after = getComputedStyle(el, '::after');
  const svg = el.querySelector('svg');
  const label = el.querySelector('.lab-fav-toggle-label');
  const line = el.closest('.lab-result-line');
  const lr = line.getBoundingClientRect();
  return {
    found: true, tag: el.tagName, pressed: el.getAttribute('aria-pressed'),
    w: r.width, h: r.height,
    minH: cs.minHeight, bg: cs.backgroundColor, radius: cs.borderRadius,
    afterBg: after.backgroundColor, afterH: after.height, afterBorder: after.borderTopWidth,
    svgW: svg ? svg.getBoundingClientRect().width : null,
    svgColor: svg ? getComputedStyle(svg).color : null,
    labelText: label ? label.textContent : null,
    lineH: lr.height, docScrollW: document.documentElement.scrollWidth,
  };
}
"""

with sync_playwright() as p:
    for engine in ('chromium', 'webkit'):
        b = getattr(p, engine).launch()
        pg = b.new_page(viewport={'width': 360, 'height': 780})
        pg.goto(URL, wait_until='load', timeout=30000)
        pg.wait_for_selector('.lab-fav-toggle', state='attached', timeout=20000)
        pg.wait_for_timeout(800)
        info = pg.evaluate(JS)
        before = info.get('pressed')
        pg.evaluate("document.querySelector('.lab-fav-toggle').scrollIntoView({block:'center'})")
        pg.wait_for_timeout(150)
        pg.evaluate("document.querySelector('.lab-fav-toggle').click()")
        pg.wait_for_timeout(250)
        after = pg.evaluate(JS)
        print(f"--- {engine} ---")
        print('box:', round(info['w'], 1), 'x', round(info['h'], 1),
              '| minH:', info['minH'], '| pillH:', info['afterH'], 'bg:', info['afterBg'][:40])
        print('svg:', info['svgW'], info['svgColor'], '| label:', info['labelText'],
              '| pressed:', before, '->', after.get('pressed'),
              '| lineH:', round(info['lineH'], 1), '| docScrollW:', info['docScrollW'])
        if info['afterBg'] != after['afterBg'] or after.get('pressed') != before:
            print('selected pill bg after press:', after['afterBg'][:60])
        pg.screenshot(path=f'/tmp/fav-chip-{engine}.png')
        b.close()
print('PROBE DONE')
