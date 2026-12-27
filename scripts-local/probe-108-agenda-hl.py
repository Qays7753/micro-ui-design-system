# probe-108-agenda-hl.py — بند 108 (القرار 21): قياس لون كلمة «اليوم»
# الافتتاحية في رؤوس AgendaList بحديقة المختبر على المحركين — الكلمة
# المرسومة تحمل brand-signal-text المحسوبة (rgb(175,73,40))، والتاريخ
# معزول bdi dir=ltr كما كان، والعدّ بلا طلاء (text-secondary)، والكلمة
# في «غداً» غير موجودة أصلاً.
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
  const headings = [...document.querySelectorAll('.mds-agenda-list-heading')];
  const painted = [...document.querySelectorAll('.mds-agenda-list-hl')];
  const counts = [...document.querySelectorAll('.mds-agenda-list-count')];
  const bdis = [...document.querySelectorAll('.mds-agenda-list-heading bdi[dir="ltr"]')];
  return {
    headings: headings.map((h) => h.textContent.trim()),
    painted: painted.map((el) => ({
      text: el.textContent,
      color: getComputedStyle(el).color,
      className: el.className,
    })),
    countColors: [...new Set(counts.map((c) => getComputedStyle(c).color))],
    bdis: bdis.map((b) => b.textContent),
    bdiDir: [...new Set(bdis.map((b) => b.getAttribute('dir')))],
  };
}
"""

out = {}
with sync_playwright() as p:
    for engine in ('chromium', 'webkit'):
        b = getattr(p, engine).launch()
        pg = b.new_page(viewport={'width': 360, 'height': 780})
        pg.goto(URL, wait_until='load', timeout=60000)
        pg.wait_for_selector('.mds-agenda-list-hl', state='attached', timeout=30000)
        pg.wait_for_timeout(600)
        out[engine] = pg.evaluate(JS)
        b.close()

# الحكم: الكلمة موجودة في كل حديقتي «اليوم»، بلون التراكوتا النصي،
# والتاريخ معزول، والعدد بغير لون التراكوتا.
SIGNAL_TEXT = 'rgb(175, 73, 40)'
problems = []
for engine, data in out.items():
    if len(data['painted']) != 2:
        problems.append(f"{engine}: painted words {len(data['painted'])} != 2")
    for word in data['painted']:
        if word['text'] != 'اليوم':
            problems.append(f"{engine}: painted «{word['text']}» != «اليوم»")
        if word['color'] != SIGNAL_TEXT:
            problems.append(f"{engine}: «اليوم» color {word['color']} != {SIGNAL_TEXT}")
    if any(c == SIGNAL_TEXT for c in data['countColors']):
        problems.append(f"{engine}: the count carries the terracotta {data['countColors']}")
    if '27/11' not in data['bdis']:
        problems.append(f"{engine}: the date lost its bdi isolation: {data['bdis']}")
    if data['bdiDir'] != ['ltr']:
        problems.append(f"{engine}: bdi dir is {data['bdiDir']}")
    for h in data['headings']:
        if 'اليوم' in h and '،' not in h:
            problems.append(f"{engine}: heading lost its count: {h}")

report = {'engines': out, 'problems': problems}
os.makedirs('reports/ds-a14', exist_ok=True)
with open('reports/ds-a14/agenda-108-hl.json', 'w', encoding='utf-8') as f:
    json.dump(report, f, ensure_ascii=False, indent=2)
print(json.dumps({'problems': problems,
                  'chromiumPainted': [w['text'] + ' @ ' + w['color'] for w in out['chromium']['painted']],
                  'webkitPainted': [w['text'] + ' @ ' + w['color'] for w in out['webkit']['painted']],
                  'chromiumCounts': out['chromium']['countColors'],
                  'chromiumBdis': out['chromium']['bdis']}, ensure_ascii=False, indent=2))
sys.exit(1 if problems else 0)
