# probe-113-ask-active.py — بند 113: زر «اسأل» (AskButton) بلا :active
# مرئي على ويبكِت في جولة ds-states — الحسم بمسبار محركين بضغطة مطوّلة
# على عينة المختبر: إن تغيّرت الخلفية/الشكل أثناء الضغط فالزر بريء
# (توقيت قياس المسح المتسلسل، نمط البندين 102/105) وإن سكت فالقاعدة
# عيب يُصلح في AskButton.css (23.2).
import os, glob, sys, json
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

URL = 'http://127.0.0.1:5099/standalone.html?view=catalog'

JS = """
() => {
  const el = document.querySelector('.mds-ask-button');
  if (!el) return { found: false };
  const face = el.querySelector('.mds-ask-face');
  const cs = getComputedStyle(el);
  const faceCs = face ? getComputedStyle(face) : null;
  return {
    found: true,
    tag: el.tagName, cls: el.className,
    bg: cs.backgroundColor, faceTransform: faceCs ? faceCs.transform : null,
    faceBg: faceCs ? faceCs.backgroundColor : null,
  };
}
"""

out = {}
with sync_playwright() as p:
    for engine in ('chromium', 'webkit'):
        b = getattr(p, engine).launch()
        pg = b.new_page(viewport={'width': 360, 'height': 780})
        pg.goto(URL, wait_until='load', timeout=60000)
        pg.wait_for_selector('.mds-ask-button', timeout=30000)
        pg.wait_for_timeout(800)
        before = pg.evaluate(JS)
        # ضغطة مطوّلة (pointerdown بلا رفع) — عيّنات أثناء الضغط ثم عند 70ms و150ms
        box = pg.locator('.mds-ask-button').first.bounding_box()
        pg.evaluate("""() => { const el = document.querySelector('.mds-ask-button');
          el.dispatchEvent(new PointerEvent('pointerdown', {pointerId: 1, isPrimary: true, bubbles: true})); }""")
        samples = []
        for ms in (30, 70, 150):
            pg.wait_for_timeout(ms if ms == 30 else ms - 30)
            samples.append(pg.evaluate(JS))
        # إطلاق المؤشر بعدها (لا يبقى معلقاً)
        pg.evaluate("""() => { const el = document.querySelector('.mds-ask-button');
          el.dispatchEvent(new PointerEvent('pointerup', {pointerId: 1, isPrimary: true, bubbles: true})); }""")
        pg.wait_for_timeout(120)
        after = pg.evaluate(JS)
        out[engine] = {'before': before, 'samples': samples, 'after': after}
        b.close()

changed = {}
for engine, data in out.items():
    b0 = data['before']
    changed[engine] = any(
        (s.get('bg') and s['bg'] != b0['bg'])
        or (s.get('faceTransform') and s['faceTransform'] != b0['faceTransform'])
        or (s.get('faceBg') and s['faceBg'] != b0['faceBg'])
        for s in data['samples']
    )

report = {'engines': out, 'changedUnderHold': changed}
os.makedirs('reports/ds-a14', exist_ok=True)
with open('reports/ds-a14/probe-113-ask-active.json', 'w', encoding='utf-8') as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
print(json.dumps({'changedUnderHold': changed,
                  'chromiumSample': out['chromium']['samples'][1],
                  'webkitSample': out['webkit']['samples'][1]}, ensure_ascii=False, indent=2))
