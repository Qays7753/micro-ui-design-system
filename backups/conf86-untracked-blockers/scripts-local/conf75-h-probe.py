#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""conf75-h-probe.py — مسبار القسم ح على 390×844 بخطي 100% و200%:
(1) لوحة الحساب: أسطح القائمة بفواصل 75أ، والمساعدة مجموعة مستقلة
    والخروج سطح وحيد بعده، ونص «سجّل الخروج» بلون المشكلة، والعنوان←
    السطح 8 في «مشاريعي»،
(2) صفحة إعدادات التطبيق: سطح «حول مايكرو» قائمة بفواصل،
(3) الفحص 48 محلياً: لا سطحين متتاليين صفٌّ واحد في كل منهما من المكوّن
    نفسه في الحاوية نفسها، (4) لقطتان md5 مختلف."""
import hashlib, json, os, sys, tempfile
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
OUT = ROOT / "reports" / "conf75-h"
OUT.mkdir(parents=True, exist_ok=True)
tmp = Path(tempfile.mkdtemp(prefix="h-serve-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer

server = LocalServer(tmp)
base = server.start()
url = base + "/micro-ui-design-system/"

PANEL_PROBE = """() => {
  const panel = document.querySelector('.mds-side-panel');
  const out = {};
  const lists = [...panel.querySelectorAll('.mds-surface--list')];
  out.listCount = lists.length;
  // الفواصل: في سطح «مشاريعي» (أكثر من صف) بين كل صفين — الصفان الأولان
  //  من القسم نفسه (لا صف إعدادات المشروع الذي يحمل اسم الورشة في وصفه)
  const projectsSec0 = [...panel.querySelectorAll('.mds-section')].find((s) => (s.querySelector('.mds-section-header')?.textContent ?? '').includes('مشاريعي'));
  const projectsRows = projectsSec0 ? [...projectsSec0.querySelectorAll('.mds-surface > .mds-object-row')] : [];
  out.projectsDivider = projectsRows.length >= 2
    ? getComputedStyle(projectsRows[1], '::before').content !== 'none' : null;
  // المساعدة والخروج: مجموعتان منفصلتان
  const helpSurface = [...panel.querySelectorAll('.mds-surface')].find((s) => s.textContent?.includes('المساعدة') && !s.textContent?.includes('سجّل'));
  const signoutSurface = [...panel.querySelectorAll('.mds-surface')].find((s) => s.textContent?.includes('سجّل الخروج'));
  out.helpOwnSurface = Boolean(helpSurface);
  out.signoutAlone = Boolean(signoutSurface) && signoutSurface.querySelectorAll('.mds-object-row').length === 1
    && !signoutSurface.textContent?.includes('المساعدة');
  out.separateParents = Boolean(helpSurface && signoutSurface && helpSurface.parentElement !== signoutSurface.parentElement);
  // لون نص الخروج (المشكلة #B3261E = rgb(179, 38, 30))
  const signoutTitle = signoutSurface?.querySelector('.mds-object-row-title');
  out.signoutColor = signoutTitle ? getComputedStyle(signoutTitle).color : null;
  const helpTitle = helpSurface?.querySelector('.mds-object-row-title');
  out.helpColor = helpTitle ? getComputedStyle(helpTitle).color : null;
  // عنوان القسم ← سطحه 8 (75ب) في «مشاريعي»
  const projectsSec = [...panel.querySelectorAll('.mds-section')].find((s) => (s.querySelector('.mds-section-header')?.textContent ?? '').includes('مشاريعي'));
  if (projectsSec) {
    const title = projectsSec.querySelector('.mds-section-header');
    const firstSurface = projectsSec.querySelector('.mds-surface');
    out.titleToSurface = Math.round(firstSurface.getBoundingClientRect().top - title.getBoundingClientRect().bottom);
  }
  // الفحص 48 محلياً: أسطح متتالية صفٌّ واحد في الحاوية نفسها
  const ROW_SELS = '.mds-order-row, .mds-balance-row, .mds-movement-row, .mds-object-row';
  const surfaces = [...panel.querySelectorAll('.mds-surface')];
  const runs = [];
  let run = [];
  const flush = () => { if (run.length >= 2) runs.push(run.length); run = []; };
  for (const s of surfaces) {
    const rows = [...s.querySelectorAll(ROW_SELS)];
    const isSingle = rows.length === 1 && rows[0].closest('.mds-surface') === s && s.children.length === 1;
    if (isSingle) {
      const prev = run[run.length - 1];
      if (prev && prev.parentElement === s.parentElement) run.push(s);
      else { flush(); run = [s]; }
    } else flush();
  }
  flush();
  out.singleRowRuns = runs;
  return out;
}"""

APP_PROBE = """() => {
  const about = [...document.querySelectorAll('.mds-section')].find((s) => (s.querySelector('.mds-section-header')?.textContent ?? '').includes('حول مايكرو'));
  const surface = about?.querySelector('.mds-surface--list');
  const rows = surface ? [...surface.querySelectorAll(':scope > .mds-object-row')] : [];
  const divider = rows.length >= 2 ? getComputedStyle(rows[1], '::before').content !== 'none' : null;
  return { aboutList: Boolean(surface), rows: rows.length, divider };
}"""

results = {"fonts": {}, "md5": {}, "shots": []}
with sync_playwright() as p:
    browser = p.chromium.launch()
    for font in (100, 200):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        dsc.enter_role(page, "owner", font)
        page.wait_for_timeout(1200)
        # افتح لوحة الحساب من زر القائمة (115/K4: المدخل الوحيد)
        page.locator('button[aria-label="القائمة"]').first.tap()
        page.wait_for_timeout(1000)
        results["fonts"][font] = {"panel": page.evaluate(PANEL_PROBE)}
        shot = OUT / f"h-panel-f{font}.png"
        page.screenshot(path=str(shot), full_page=True)
        results["shots"].append(str(shot))
        results["md5"][font] = hashlib.md5(shot.read_bytes()).hexdigest()
        # صفحة إعدادات التطبيق
        page.locator('.mds-side-panel .mds-object-row:has-text("إعدادات التطبيق")').first.tap()
        page.wait_for_timeout(1000)
        results["fonts"][font]["appSettings"] = page.evaluate(APP_PROBE)
        shot2 = OUT / f"h-appsettings-f{font}.png"
        page.screenshot(path=str(shot2), full_page=True)
        results["shots"].append(str(shot2))
        ctx.close()
    browser.close()
server.stop()

f100, f200 = results["fonts"][100], results["fonts"][200]
ok = (
    f100["panel"]["listCount"] >= 4 and f200["panel"]["listCount"] >= 4
    and f100["panel"]["projectsDivider"] and f200["panel"]["projectsDivider"]
    and f100["panel"]["helpOwnSurface"] and f100["panel"]["signoutAlone"] and f100["panel"]["separateParents"]
    and f200["panel"]["signoutAlone"] and f200["panel"]["separateParents"]
    and f100["panel"]["signoutColor"] == "rgb(179, 38, 30)"
    and f200["panel"]["signoutColor"] == "rgb(179, 38, 30)"
    and f100["panel"]["helpColor"] != "rgb(179, 38, 30)"
    and abs(f100["panel"]["titleToSurface"] - 8) <= 1
    and f100["panel"]["singleRowRuns"] == [] and f200["panel"]["singleRowRuns"] == []
    and f100["appSettings"]["aboutList"] and f100["appSettings"]["rows"] == 3 and f100["appSettings"]["divider"]
    and f200["appSettings"]["aboutList"] and f200["appSettings"]["divider"]
    and results["md5"][100] != results["md5"][200]
)
results["VERDICT"] = "PASS" if ok else "FAIL"
print(json.dumps(results, ensure_ascii=False, indent=1))
(OUT / "h-probe.json").write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
sys.exit(0 if ok else 1)
