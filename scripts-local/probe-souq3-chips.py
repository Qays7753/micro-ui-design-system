"""probe-souq3-chips.py — تشخيص رقائق M-01 السريعة عند f200: عرض الحاوية،
flex-wrap، ومواضع الرقائق. رحلة تشخيص فقط."""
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
        dsc.enter_role(page, 'supplier', 200)
        ok = dsc._goto_screen(page, 'supplier', 'myListings')
        page.wait_for_timeout(800)
        host1 = page.evaluate("() => { const h = document.querySelector('.sim-tabbar-host');"
                              " if (!h) return null; const r = h.getBoundingClientRect();"
                              " return {l: Math.round(r.left), rt: Math.round(r.right), w: Math.round(r.width),"
                              " sw: document.documentElement.scrollWidth, sx: window.scrollX}; }")
        print(f"HOST@today: {host1}")
        pass  # myListings فقط
        page.wait_for_timeout(900)
        bisect = page.evaluate("""() => {
          const body = document.querySelector('.sim-screen[data-sim-screen-body="market"] .sim-screen__body')
                     || document.querySelector('.sim-screen__body');
          const secs = [...document.querySelectorAll('[data-sim-screen-body="market"] .mds-section')];
          const latest = secs[secs.length - 1];
          const groups = [];
          if (latest) for (const k of latest.children) groups.push({cls: (k.className || '').toString().slice(0, 40), el: k});
          if (latest && groups.length && document.documentElement.scrollWidth === 360) return {sw0: 360, results: []};
          const sw0 = document.documentElement.scrollWidth;
          const results = [];
          for (const g of groups) {
            const prev = g.el.style.display;
            g.el.style.display = 'none';
            results.push({cls: g.cls, swWithHidden: document.documentElement.scrollWidth});
            g.el.style.display = prev;
          }
          const grid = latest?.querySelector('.sim-market-grid2');
          const off = [];
          if (grid) {
            const sx2 = window.scrollX;
            for (const el of grid.querySelectorAll('*')) {
              const r = el.getBoundingClientRect();
              const l = Math.round(r.left + sx2), rt = Math.round(r.right + sx2);
              if (l < -1 || rt > 361) off.push({t: el.tagName, c: (el.className || '').toString().slice(0, 46), l, rt});
            }
          }
          return {sw0, results, off: off.slice(0, 14)};
        }""")
        print(f"BISECT base scrollW={bisect['sw0']}")
        for o in bisect.get('off', []): print(f"GRIDOFF {o['l']}..{o['rt']} <{o['t']}> {o['c']}")
        for r in bisect['results']: print(f"HIDE {r['cls'][:44]} -> scrollW={r['swWithHidden']}")
        page.wait_for_timeout(400)
        sx0 = page.evaluate("() => window.scrollX")
        wide0 = page.evaluate("() => { const vw = document.documentElement.clientWidth; const out = [];"
                              " for (const el of document.querySelectorAll('body *')) {"
                              "  const r = el.getBoundingClientRect();"
                              "  if (r.width > 0 && (r.left < -1 || r.right > vw + 1)) {"
                              "   let host = null; let n = el.parentElement;"
                              "   while (n) { const pcs = getComputedStyle(n); if (pcs.overflowX !== 'visible') { host = true; break; } n = n.parentElement; }"
                              "   if (!host) out.push({t: el.tagName, c: (el.className || '').toString().slice(0, 50), l: Math.round(r.left), rt: Math.round(r.right)});"
                              "  } }"
                              " out.sort((a, b) => a.l - b.l); return out.slice(0, 10); }")
        print(f"AT-SCROLL-0 scrollX={sx0} scrollW={page.evaluate('() => document.documentElement.scrollWidth')}")
        for a in wide0: print(f"OVERFLOW {a['l']}..{a['rt']} <{a['t']}> {a['c']}")
        wide = page.evaluate("() => { const vw = document.documentElement.clientWidth; const sx = window.scrollX;"
                             " const out = [];"
                             " for (const el of document.querySelectorAll('.sim-screen__body *')) {"
                             "  let host = null; let n = el.parentElement;"
                             "  while (n) { const pcs = getComputedStyle(n); if (pcs.overflowX !== 'visible') { host = true; break; } n = n.parentElement; }"
                             "  if (host) continue;"
                             "  const r = el.getBoundingClientRect();"
                             "  const l = Math.round(r.left + sx), rt = Math.round(r.right + sx);"
                             "  if (l < -1 || rt > vw + 1) out.push({t: el.tagName, c: (el.className || '').toString().slice(0, 52), l, rt});"
                             " } return out.slice(0, 12); }")
        print(f"MYLISTINGS-F200 scrollW={page.evaluate('() => document.documentElement.scrollWidth')} reached={ok}")
        for a in wide: print(f"WIDE {a['l']}..{a['rt']} <{a['t']}> {a['c']}")
        hostw = page.evaluate("() => Math.round(document.querySelector('.sim-tabbar-host')?.getBoundingClientRect().width || 0)")
        print(f"hostW={hostw}")
        print(f"BISECT base scrollW={bisect['sw0']}")
        for o in bisect.get('off', []): print(f"GRIDOFF {o['l']}..{o['rt']} <{o['t']}> {o['c']}")
        for r in bisect['results']: print(f"HIDE {r['cls'][:44]} -> scrollW={r['swWithHidden']}")
        page.wait_for_timeout(400)
        sx0 = page.evaluate("() => window.scrollX")
        wide0 = page.evaluate("() => { const vw = document.documentElement.clientWidth; const out = [];"
                              " for (const el of document.querySelectorAll('body *')) {"
                              "  const r = el.getBoundingClientRect();"
                              "  if (r.width > 0 && (r.left < -1 || r.right > vw + 1)) {"
                              "   let host = null; let n = el.parentElement;"
                              "   while (n) { const pcs = getComputedStyle(n); if (pcs.overflowX !== 'visible') { host = true; break; } n = n.parentElement; }"
                              "   if (!host) out.push({t: el.tagName, c: (el.className || '').toString().slice(0, 50), l: Math.round(r.left), rt: Math.round(r.right)});"
                              "  } }"
                              " out.sort((a, b) => a.l - b.l); return out.slice(0, 10); }")
        print(f"AT-SCROLL-0 scrollX={sx0} scrollW={page.evaluate('() => document.documentElement.scrollWidth')}")
        for a in wide0: print(f"OVERFLOW {a['l']}..{a['rt']} <{a['t']}> {a['c']}")
        hoststyle = page.evaluate("() => { const h = document.querySelector('.sim-tabbar-host');"
                                   " if (!h) return null; const cs = getComputedStyle(h); const r = h.getBoundingClientRect();"
                                   " const bar = h.querySelector('.mds-tab-bar');"
                                   " const br = bar ? bar.getBoundingClientRect() : null;"
                                   " return {pos: cs.position, left: cs.left, right: cs.right, width: cs.width, minW: cs.minWidth,"
                                   " rect: [Math.round(r.left), Math.round(r.right)],"
                                   " barRect: br ? [Math.round(br.left), Math.round(br.right), Math.round(br.width)] : null,"
                                   " barScrollW: bar ? bar.scrollWidth : null}; }")
        print(f"HOST@market style: {hoststyle}")
        inline = page.evaluate("() => { const h = document.querySelector('.sim-tabbar-host');"
                               " return {attr: h.getAttribute('style'), matches: []}; }")
        rules = page.evaluate("() => { const out = [];"
                              " for (const sh of document.styleSheets) {"
                              "  let rs; try { rs = sh.cssRules; } catch { continue; }"
                              "  for (const r of rs) {"
                              "   if (r.selectorText && /tabbar-host/.test(r.selectorText)) out.push(r.cssText.slice(0, 160));"
                              "  } }"
                              " return out; }")
        print(f"HOST@market inline: {inline['attr']!r}")
        anc = page.evaluate("() => { const out = []; let n = document.querySelector('.sim-tabbar-host');"
                            " for (let i = 0; i < 6 && n; i++) { n = n.parentElement; if (!n) break;"
                            " const r = n.getBoundingClientRect(); const cs = getComputedStyle(n);"
                            " out.push({tag: n.tagName, cls: (n.className || '').toString().slice(0, 36),"
                            " l: Math.round(r.left), rt: Math.round(r.right), w: Math.round(r.width),"
                            " transform: cs.transform, filter: cs.filter, contain: cs.contain,"
                            " will: cs.willChange, zoom: cs.zoom}); } return out; }")
        for a in anc:
            print(f"ANC <{a['tag']}> {a['cls']}: {a['l']}..{a['rt']} w={a['w']} transform={a['transform'][:24]!r} filter={a['filter'][:16]!r} contain={a['contain']!r} will={a['will']!r} zoom={a['zoom']}")
        for r in rules: print(f"HOST@market rule: {r}")
        info = page.evaluate("""() => {
          const out = {vw: document.documentElement.clientWidth, scrollW: document.documentElement.scrollWidth,
                       scrollX: window.scrollX, chain: [], rows: []};
          // سلسلة العرض: من html نزولاً — في كل مستوى الابن الأعرض من الأب
          let cur = document.documentElement;
          for (let depth = 0; depth < 14 && cur; depth++) {
            let widest = {el: null, w: 0};
            for (const kid of cur.querySelectorAll('*')) {
              if (kid.parentElement !== cur) continue;
              const kr = kid.getBoundingClientRect();
              if (kr.width > widest.w) widest = {el: kid, w: kr.width};
            }
            const nr = cur.getBoundingClientRect();
            out.chain.push({depth, tag: cur.tagName, cls: (cur.className || '').toString().slice(0, 44),
                            w: Math.round(nr.width), kidCls: widest.el ? ((widest.el.className || '').toString().slice(0, 44) || widest.el.tagName) : null, kidW: Math.round(widest.w)});
            if (!widest.el || widest.w <= nr.width + 1) break;
            cur = widest.el;
          }
          const sx = window.scrollX;
          const abs = [];
          for (const el of document.querySelectorAll('body *')) {
            const r = el.getBoundingClientRect();
            const l = Math.round(r.left + sx), rt = Math.round(r.right + sx);
            const vw2 = document.documentElement.clientWidth;
            if (l < -1 || rt > vw2 + 1) {
              abs.push({tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), l, rt, w: Math.round(r.width)});
            }
          }
          abs.sort((a, b) => (a.l) - (b.l));
          out.abs = abs.slice(0, 12);
          const hosts = [...document.querySelectorAll('.mds-filter-chips')];
          for (const h of hosts) {
            const cs = getComputedStyle(h);
            const r = h.getBoundingClientRect();
            const row = {host: h.getAttribute('data-ds-check'), cls: h.className.slice(0, 40),
                         w: Math.round(r.width), wrap: cs.flexWrap, width: cs.width,
                         chips: [...h.querySelectorAll('.mds-filter-chip')].map((c) => {
                           const cr = c.getBoundingClientRect();
                           return {t: c.textContent.slice(0, 14), l: Math.round(cr.left), r: Math.round(cr.right), top: Math.round(cr.top)};
                         })};
            out.rows.push(row);
          }
          const parent = hosts[0]?.parentElement;
          if (parent) {
            const pr = parent.getBoundingClientRect();
            const pcs = getComputedStyle(parent);
            out.parent = {cls: parent.className.slice(0, 40), w: Math.round(pr.width),
                          display: pcs.display, minW: pcs.minWidth, maxW: pcs.maxWidth};
          }
          return out;
        }""")
        print(f"reached={ok} vw={info['vw']} scrollW={info['scrollW']} scrollX={info.get('scrollX')}")
        for a in info.get('abs', []):
            print(f"ABS {a['l']}..{a['rt']} (w{a['w']}) <{a['tag']}> {a['cls']}")
        for ch in info.get('chain', []):
            print(f"CHAIN d{ch['depth']} <{ch['tag']}> {ch['cls']}: w={ch['w']} ← widest kid {ch['kidCls']} w={ch['kidW']}")
        if info.get('parent'):
            p = info['parent']
            print(f"PARENT {p['cls']}: w={p['w']} display={p['display']} minW={p['minW']} maxW={p['maxW']}")
        for row in info['rows']:
            print(f"HOST {row['cls']}: w={row['w']} wrap={row['wrap']} width={row['width']}")
            for c in row['chips']:
                print(f"    «{c['t']}» left={c['l']} right={c['r']} top={c['top']}")
        b.close()
finally:
    server.stop()
    shutil.rmtree(serve_root, ignore_errors=True)
