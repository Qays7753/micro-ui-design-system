#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-geometry — قياس شريحة الوكيل الثالث (صفوف الحركة والتحويل
والرصيد) على المحركين، في 360 و320، وخط 100% و200% (القرار 82):
لا قصّ ولا فيض أفقي، والعنوان سطر واحد، والمبلغ كامل، والدائرة 40."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, resolve_page_target, wait_lab_ready

MINE = ['movement-row', 'transfer-row', 'balance-row']

CHECK_JS = """
() => {
  const out = { overflow: [], circle: [], titleLines: [], amountClipped: [] };
  for (const id of %SECS%) {
    const sec = document.querySelector('section[id="' + id + '"]');
    if (!sec) continue;
    // 1) no horizontal overflow anywhere in the section (nothing cut)
    for (const el of sec.querySelectorAll('.mds-object-row')) {
      if (el.scrollWidth > el.clientWidth + 1) {
        out.overflow.push(id + ':' + (el.textContent || '').slice(0, 18) + ' ' + el.scrollWidth + '>' + el.clientWidth);
      }
      // 2) the circle 40
      const c = el.querySelector('.mds-row-circle');
      if (c) {
        const w = c.getBoundingClientRect().width;
        if (Math.round(w) !== 40) out.circle.push(id + ':circle ' + w);
      }
      // 3) the title is ONE line (its own height is a single line box)
      const t = el.querySelector('.mds-object-row-title');
      if (t) {
        const h = t.getBoundingClientRect().height;
        const line = parseFloat(getComputedStyle(t).lineHeight) || 24;
        if (h > line * 1.6) out.titleLines.push(id + ':title ' + Math.round(h) + '>' + Math.round(line));
      }
      // 4) the amount is whole (its box fits its content)
      const v = el.querySelector('.mds-object-row-value');
      if (v && v.scrollWidth > v.clientWidth + 1) {
        out.amountClipped.push(id + ':' + (v.textContent || '').slice(0, 14));
      }
    }
    const secRect = sec.getBoundingClientRect();
    if (secRect.right > (window.innerWidth || 360) + 1 || secRect.left < -1) {
      out.overflow.push(id + ':section out of viewport');
    }
  }
  return out;
}
"""

results = []
for engine in ('chromium', 'webkit'):
    for width in (360, 320):
        for scale in (100, 200):
            kind, val = resolve_page_target(None)
            server, url = val
            url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
            try:
                with browser_session(engine) as session:
                    page = session.page(viewport={"width": width, "height": 780}, device_scale_factor=3)
                    if scale != 100:
                        # خط 200% (كما في مسبارات 171/173): على الجذر قبل
                        # أي تحميل
                        page.add_init_script(
                            "try { document.documentElement.style.fontSize = '200%'; } catch (e) {}")
                    page.goto(url, wait_until="load", timeout=30000)
                    wait_lab_ready(page)
                    page.wait_for_timeout(400)
                    # my sections are far down: scroll each into view first
                    for sec in MINE:
                        page.evaluate(
                            "(id) => { const s = document.querySelector('section[id=\"' + id + '\"]'); if (s) s.scrollIntoView({ block: 'start' }); }", sec)
                        page.wait_for_timeout(120)
                    res = page.evaluate(CHECK_JS.replace('%SECS%', "['" + "','".join(MINE) + "']"))
                    bad = res['overflow'] + res['circle'] + res['titleLines'] + res['amountClipped']
                    tag = f'{engine}/{width}/{scale}%'
                    if bad:
                        for b in bad[:6]:
                            print(f'[{tag}] {b}')
                        results.append((tag, False))
                    else:
                        print(f'[{tag}] OK')
                        results.append((tag, True))
            finally:
                server.stop()
ok = all(v for _, v in results) and len(results) == 8
print('PROBE-3-GEOMETRY:', 'PASS' if ok else 'FAIL')
sys.exit(0 if ok else 1)
