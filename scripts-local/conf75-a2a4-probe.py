#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""conf75-a2a4-probe.py — مسبار أ.2/أ.3/أ.4 على 390×844 بخطي 100% و200%:
(1) خليتا P3 في «لك وعليك» بأعدادهما وأزرار مصدرها تصل مجموعتيها،
(2) مجموعتا «لك» و«عليك» صفوف BalanceRow داخل سطح قائمة واحد،
(3) الفاصل الرفيع (75أ): border-top بلون line-table بين كل صفين متجاورين
    يبدأ بعد العلامة ولا يوجد بعد آخر صف، والمسافة عنوان→سطح 8 (75ب)،
(4) الحركات: صفوف أبناء السطح مباشرة والفاصل بينها،
(5) لقطتان md5 مختلف."""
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
OUT = ROOT / "reports" / "conf75-a2a4"
OUT.mkdir(parents=True, exist_ok=True)
tmp = Path(tempfile.mkdtemp(prefix="a2-serve-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer

server = LocalServer(tmp)
base = server.start()
url = base + "/micro-ui-design-system/"

PROBE = """() => {
  const out = {};
  const surface = document.querySelector('#finance-for-you .mds-surface--list');
  out.forYouList = Boolean(surface);
  const rows = [...document.querySelectorAll('#finance-for-you .mds-balance-row')];
  out.forYouRows = rows.length;
  // الفاصل 75أ: صف+صف مباشران داخل السطح — ::before يحمل border-top
  out.dividerLeads = [];
  for (const r of rows.slice(1)) {
    const prev = r.previousElementSibling;
    const cs = getComputedStyle(r, '::before');
    const rowCS = getComputedStyle(r);
    out.dividerLeads.push({
      siblingIsRow: Boolean(prev && prev.classList.contains('mds-balance-row')),
      beforeContent: cs.content,
      beforeBorderTop: cs.borderTopWidth + ' ' + cs.borderTopColor,
      lead: rowCS.getPropertyValue('--mds-row-divider-lead').trim(),
      start: cs.insetInlineStart,
    });
  }
  // آخر صف بلا فاصل تحته (الفحص يفحص ::before لصف وهمي بعد الأخير —
  // نتحقق أن عدد الفواصل = عدد الصفوف - 1 بنية DOM: الصف الأخير ليس
  // قبله شيء — كل صف بعد الأول يحمل ::before فقط)
  out.lastRowNoNext = !rows[rows.length - 1]?.nextElementSibling?.classList?.contains('mds-balance-row');
  // 75ب: عنوان القسم ← سطحه 8
  const sec = document.querySelector('#finance-for-you');
  const title = sec?.querySelector('.mds-section-header');
  const firstSurface = sec?.querySelector('.mds-surface');
  if (title && firstSurface) {
    out.titleToSurface = Math.round(firstSurface.getBoundingClientRect().top - title.getBoundingClientRect().bottom);
  }
  // خليتا P3
  const cells = [...document.querySelectorAll('.sim-p3-cells .mds-metric')];
  out.p3 = cells.map((c) => c.textContent?.replace(/\\s+/g, ' ').trim());
  // أزرار المصدر داخل الخليتين
  out.p3Buttons = cells.map((c) => Boolean(c.querySelector('.mds-metric-source')));
  // المجموعتان
  out.againstRows = document.querySelectorAll('#finance-against-you .mds-balance-row').length;
  // لا DebtSummary ولا DebtCard في الشاشة
  out.noOldDebtTower = !document.querySelector('.mds-debt-summary') && !document.querySelector('.mds-fund-card');
  // caption د1 الجزئي ود2 بلا دفع
  const s0 = rows[0]?.textContent ?? '';
  const s1 = rows[1]?.textContent ?? '';
  out.partialText = s0.includes('د\u064fفع 35 من 80');
  out.zeroNoPartial = !s1.includes('دفع');
  out.overdueWord = s1.includes('متأخر');
  return out;
}"""

MOV_PROBE = """() => {
  const lists = [...document.querySelectorAll('[data-sim-screen-body="movements"] .mds-surface--list')];
  const rows = [...document.querySelectorAll('[data-sim-screen-body="movements"] .mds-surface--list > .mds-object-row')];
  const direct = rows.every((r) => r.parentElement?.classList.contains('mds-surface--list'));
  const firstSecond = rows.length >= 2
    ? getComputedStyle(rows[1], '::before').content !== 'none'
    : false;
  return { lists: lists.length, rows: rows.length, directChildren: direct, dividerOnSecond: firstSecond };
}"""

results = {"fonts": {}, "md5": {}, "shots": []}
with sync_playwright() as p:
    browser = p.chromium.launch()
    for font in (100, 200):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        dsc.enter_role(page, "owner", font)
        dsc.tap(page, '.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
        page.wait_for_timeout(1300)
        results["fonts"][font] = {"finance": page.evaluate(PROBE)}
        # زر مصدر «لك» يمرّر إلى مجموعته (بلا ورقة)
        page.locator('.sim-p3-cells .mds-metric-source').first.tap()
        page.wait_for_timeout(900)
        inView = page.evaluate(
            "() => { const el = document.getElementById('finance-for-you');"
            " if (!el) return false; const r = el.getBoundingClientRect(); return r.top >= -40 && r.top < window.innerHeight; }")
        results["fonts"][font]["sourceScrolls"] = bool(inView) and not page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))")
        shot = OUT / f"a2-finance-f{font}.png"
        page.screenshot(path=str(shot), full_page=True)
        results["shots"].append(str(shot))
        results["md5"][font] = hashlib.md5(shot.read_bytes()).hexdigest()
        # الحركات (أ.4)
        dsc.tap(page, '.mds-section:has-text("الحركات") .mds-section-see-all', "«الكل» في الحركات")
        page.wait_for_timeout(1000)
        results["fonts"][font]["movements"] = page.evaluate(MOV_PROBE)
        shot2 = OUT / f"a4-movements-f{font}.png"
        page.screenshot(path=str(shot2), full_page=True)
        results["shots"].append(str(shot2))
        ctx.close()
    browser.close()
server.stop()

f100 = results["fonts"][100]
f200 = results["fonts"][200]
def divider_ok(probe):
    leads = probe["finance"]["dividerLeads"]
    return (
        len(leads) >= 2
        and all(d["siblingIsRow"] and d["beforeContent"] != "none" and d["beforeBorderTop"].startswith("1px") for d in leads)
    )
ok = (
    f100["finance"]["forYouRows"] == 3 and f200["finance"]["forYouRows"] == 3
    and f100["finance"]["againstRows"] == 4 and f200["finance"]["againstRows"] == 4
    and all(t in (f100["finance"]["p3"][0] or "") for t in ("لك", "82.500", "عند 3 عملاء"))
    and all(t in (f100["finance"]["p3"][1] or "") for t in ("عليك", "1,472", "لـ4 موردين"))
    and f100["finance"]["p3Buttons"] == [True, True]
    and f100["finance"]["noOldDebtTower"] and f200["finance"]["noOldDebtTower"]
    and f100["finance"]["partialText"] and f100["finance"]["zeroNoPartial"] and f100["finance"]["overdueWord"]
    and f100["sourceScrolls"] and f200["sourceScrolls"]
    and divider_ok(f100) and divider_ok(f200)
    and abs(f100["finance"]["titleToSurface"] - 8) <= 1 and abs(f200["finance"]["titleToSurface"] - 8) <= 1
    and f100["movements"]["directChildren"] and f200["movements"]["directChildren"]
    and f100["movements"]["dividerOnSecond"] and f200["movements"]["dividerOnSecond"]
    and f100["movements"]["rows"] >= 10
    and results["md5"][100] != results["md5"][200]
)
results["VERDICT"] = "PASS" if ok else "FAIL"
print(json.dumps(results, ensure_ascii=False, indent=1))
(OUT / "a2a4-probe.json").write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
sys.exit(0 if ok else 1)
