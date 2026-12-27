#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تحقق أ.1 الدقيق: لون رصيد المحفظة (problem) وسطر «تحويل» كاملاً بلا قصّ،
وسلامة عرض البلاطات على 390×844 بخطي 100 و200."""
import json, os, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
os.chdir(ROOT)
import importlib.util
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from playwright.sync_api import sync_playwright

DIST = (ROOT / "ds/sim/dist").resolve()
tmp = Path(tempfile.mkdtemp(prefix="a1v-serve-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer

server = LocalServer(tmp)
base = server.start()
url = base + "/micro-ui-design-system/"
out = {}
with sync_playwright() as p:
    browser = p.chromium.launch()
    for font in (100, 200):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        dsc.enter_role(page, "owner", font)
        dsc.tap(page, '.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
        page.wait_for_timeout(1200)
        out[font] = page.evaluate(
            """() => {
              const tiles = [...document.querySelectorAll('#finance-funds .mds-tile')];
              const by = (name) => tiles.find((t) => (t.querySelector('.mds-tile-header-label')?.textContent ?? '').includes(name));
              const wallet = by('المحفظة'), cash = by('درج الكاش'), tr = by('تحويل');
              const color = (el) => el ? getComputedStyle(el).color : null;
              const rect = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return {x: Math.round(r.x), w: Math.round(r.width), right: Math.round(r.right)}; };
              const trLine = tr?.querySelector('.mds-tile-line');
              const trVal = tr?.querySelector('.mds-tile-value');
              return {
                walletValueColor: color(wallet?.querySelector('.mds-tile-value')),
                cashValueColor: color(cash?.querySelector('.mds-tile-value')),
                problemToken: getComputedStyle(document.documentElement).getPropertyValue('--mds-color-status-problem-fg').trim(),
                transferLine: { text: trLine?.textContent ?? null, rect: rect(trLine), clipped: trLine ? (trLine.scrollWidth > trLine.clientWidth + 1) : null },
                transferValue: { text: trVal?.textContent ?? null, clipped: trVal ? (trVal.scrollWidth > trVal.clientWidth + 1) : null },
                tilesOverflow: tiles.map((t) => { const r = t.getBoundingClientRect(); return { label: t.querySelector('.mds-tile-header-label')?.textContent, left: Math.round(r.left), right: Math.round(r.right), inViewport: r.left >= -0.5 && r.right <= 390.5 }; }),
                gridCols: getComputedStyle(document.querySelector('#finance-funds .mds-tile-grid')).gridTemplateColumns,
              };
            }""")
        ctx.close()
    browser.close()
server.stop()
print(json.dumps(out, ensure_ascii=False, indent=1))
ok = (
    out[100]["walletValueColor"] != out[100]["cashValueColor"]
    and out[200]["walletValueColor"] != out[200]["cashValueColor"]
    and out[100]["transferLine"]["text"] == "بين الصناديق"
    and not out[100]["transferLine"]["clipped"]
    and all(t["inViewport"] for t in out[100]["tilesOverflow"] + out[200]["tilesOverflow"])
)
print("VERDICT:", "PASS" if ok else "FAIL")
