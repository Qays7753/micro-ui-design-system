#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""conf75-a1-shots.py — لقطة أ.1 (القرار 75ج): قسم الصناديق في «المالية»
على 390×844 بخط 100% و200% — التحقق: الشاشة الصحيحة ظاهرة (finance)،
شبكة البلطات بأربعة مواضع (3 صناديق + تحويل)، والمحفظة بلون المشكلة،
وmd5 اللقطتين مختلف."""
import hashlib, json, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
os_chdir = ROOT
import os
os.chdir(os_chdir)
import importlib.util
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from playwright.sync_api import sync_playwright

DIST = (ROOT / "ds/sim/dist").resolve()
OUT = ROOT / "reports" / "conf75-a1-shots"
OUT.mkdir(parents=True, exist_ok=True)
tmp = Path(tempfile.mkdtemp(prefix="a1-serve-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer

server = LocalServer(tmp)
base = server.start()
url = base + "/micro-ui-design-system/"

def md5(p: Path) -> str:
    return hashlib.md5(p.read_bytes()).hexdigest()

results = {"shots": [], "checks": {}, "md5": {}}
with sync_playwright() as p:
    browser = p.chromium.launch()
    for font in (100, 200):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        dsc.enter_role(page, "owner", font)
        # المالية عبر التبويب
        dsc.tap(page, '.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
        page.wait_for_timeout(1200)
        body = page.evaluate("() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') ?? null")
        tiles = page.evaluate(
            """() => {
              const grid = document.querySelector('#finance-funds .mds-tile-grid');
              if (!grid) return null;
              const tiles = [...grid.querySelectorAll(':scope > .mds-tile')];
              return {
                count: tiles.length,
                labels: tiles.map((t) => t.querySelector('.mds-tile-header-label')?.textContent ?? ''),
                walletProblem: Boolean((tiles.find((t) => (t.querySelector('.mds-tile-header-label')?.textContent ?? '').includes('المحفظة')) || {}).querySelector?.('.mds-tile-value--problem')),
                walletAmountRow: Boolean((tiles.find((t) => (t.querySelector('.mds-tile-header-label')?.textContent ?? '').includes('المحفظة')) || {}).querySelector?.('.mds-tile-value--amount-row')),
                draftDot: tiles.some((t) => (t.querySelector('.mds-tile-header-label')?.textContent ?? '').includes('درج الكاش') && Boolean(t.querySelector('.mds-tile-dot'))),
                heroFunds: (document.querySelector('.mds-hero-source')?.textContent ?? '').trim(),
                noFundCard: document.querySelectorAll('#finance-funds .mds-fund-card').length === 0,
              };
            }""")
        shot = OUT / f"a1-finance-f{font}.png"
        page.screenshot(path=str(shot), full_page=True)
        results["shots"].append(str(shot))
        results["checks"][f"f{font}"] = {
            "screen": body,
            "tiles": tiles,
        }
        results["md5"][f"f{font}"] = md5(shot)
        ctx.close()
    browser.close()
server.stop()

ok = (
    results["checks"]["f100"]["screen"] == "finance"
    and results["checks"]["f200"]["screen"] == "finance"
    and results["checks"]["f100"]["tiles"] and results["checks"]["f100"]["tiles"]["count"] == 4
    and results["checks"]["f200"]["tiles"] and results["checks"]["f200"]["tiles"]["count"] == 4
    and results["checks"]["f100"]["tiles"]["walletProblem"]
    and results["checks"]["f100"]["tiles"]["walletAmountRow"]
    and results["checks"]["f100"]["tiles"]["draftDot"]
    and results["checks"]["f100"]["tiles"]["noFundCard"]
    and "3 صناديق" in (results["checks"]["f100"]["tiles"]["heroFunds"] or "")
    and results["md5"]["f100"] != results["md5"]["f200"]
)
results["VERDICT"] = "PASS" if ok else "FAIL"
print(json.dumps(results, ensure_ascii=False, indent=1))
(OUT / "a1-finance.json").write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
sys.exit(0 if ok else 1)
