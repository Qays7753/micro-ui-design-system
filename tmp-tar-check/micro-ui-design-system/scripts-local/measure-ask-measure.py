# -*- coding: utf-8 -*-
"""قياس عرض ~34 حرفاً عربياً بخط type.body (IBM Plex Sans Arabic 16px)
لتثبيت قيمة رمز layout.ask-measure الجديد (القرار 75 ز4)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools' / 'ds-gates'))
from common import browser_session

ROOT = Path('/home/z/my-project')
HTML = r"""<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">
<link rel="stylesheet" href="dist/styles.css">
<style>body{margin:0;background:#fff}</style></head><body>
<span id="t" class="mds-type-body" style="display:inline-block;white-space:nowrap"></span>
<div id="wrap" style="width:360px;padding:16px;box-sizing:border-box"></div>
<script>
const STRINGS = [
  'كم بعت هذا الأسبوع من إجمالي المحصل كاملاً',
  'وما أعلى يوم مبيعات في الشهر الحالي لديك',
  'قارن صافي هذا الأسبوع بالشهر الماضي كاملاً',
  'كم صافي الحركة في درج الكاش منذ يوم الجمعة',
  'أعطني ملخص المصروفات اليوم مع الفارق الكبير',
];
window.results = STRINGS.map(s => {
  const t = document.getElementById('t');
  t.textContent = s;
  return { s, chars: s.length, w: t.getBoundingClientRect().width };
});
</script></body></html>"""

(ROOT / 'logs' / 'ask-measure-probe.html').write_text(HTML, encoding='utf-8')

for engine in ('chromium', 'webkit'):
    with browser_session(engine) as s:
        pg = s._browser.new_context().new_page()
        pg.set_viewport_size({'width': 400, 'height': 800})
        pg.goto((ROOT / 'logs' / 'ask-measure-probe.html').as_uri())
        res = pg.evaluate('window.results')
        print(f'--- {engine} ---')
        for r in res:
            print(f"  chars={r['chars']:3d} width={r['w']:7.2f}  {r['s']}")
