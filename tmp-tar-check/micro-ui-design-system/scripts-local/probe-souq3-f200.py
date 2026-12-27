"""probe-souq3-f200.py — يطبع العناصر الأعرض من الشاشة وخلايا الفلاتر
المقصوصة على شاشات السوق عند f200 (مالك/مورد)، لتشخيص 13.1 و13.44.
رحلة تشخيص فقط، ليست فحصًا."""
import sys, shutil, tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / 'ds' / 'tools'))
sys.path.insert(0, str(REPO / 'tools' / 'ds-gates'))
import importlib.util
_spec = importlib.util.spec_from_file_location('dsc', REPO / 'ds' / 'tools' / 'design-standard-check.py')
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)
from common import LocalServer
from playwright.sync_api import sync_playwright

serve_root = Path(tempfile.mkdtemp(prefix='souq3-serve-'))
link = serve_root / 'micro-ui-design-system'
link.symlink_to((REPO / 'ds' / 'sim' / 'dist').resolve())
server = LocalServer(serve_root)
base = server.start()
url = base + '/micro-ui-design-system/'

try:
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={'width': 360, 'height': 780}, has_touch=True,
                            is_mobile=True, device_scale_factor=3, locale='ar')
        page = ctx.new_page()
        page.goto(url, wait_until='load')
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                     " for (const r of regs) await r.unregister(); } catch {} }")
        for role in ('owner', 'supplier'):
            for screen in ('market', 'marketCategory', 'myListings', 'savedListings'):
                dsc.enter_role(page, role, 200)
                ok = dsc._goto_screen(page, role, screen)
                page.wait_for_timeout(900)
                info = page.evaluate("""() => {
                  const vw = document.documentElement.clientWidth;
                  const wide = [];
                  for (const el of document.querySelectorAll('body *')) {
                    const r = el.getBoundingClientRect();
                    if (r.width > vw + 1 && r.width < 5000 && r.height > 0) {
                      wide.push({tag: el.tagName, cls: (el.className || '').toString().slice(0, 70), w: Math.round(r.width)});
                    }
                  }
                  wide.sort((a, b) => b.w - a.w);
                  const cut = [];
                  for (const c of document.querySelectorAll('.mds-filter-cell, .mds-filter-chip')) {
                    const r = c.getBoundingClientRect();
                    if (r.right > vw + 1 || r.left < -1) {
                      cut.push({cls: (c.className || '').toString().split(' ')[0], text: c.textContent.slice(0, 20),
                                left: Math.round(r.left), right: Math.round(r.right)});
                    }
                  }
                  return {vw, scrollW: document.documentElement.scrollWidth,
                          wide: wide.slice(0, 8), cut: cut.slice(0, 8)};
                }""")
                print(f"[{role}/{screen}] reached={ok} scrollW={info['scrollW']} vw={info['vw']}")
                for w in info['wide']:
                    print(f"    WIDE {w['w']}px <{w['tag']}> {w['cls']}")
                for c in info['cut']:
                    print(f"    CUT {c['cls']} «{c['text']}» left={c['left']} right={c['right']}")
        b.close()
finally:
    server.stop()
    shutil.rmtree(serve_root, ignore_errors=True)
