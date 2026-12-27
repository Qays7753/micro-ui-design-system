#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""conf75-g-probe.py — مسبار ج.1/ج.2/الترتيب على 390×844 بخطي 100% و200%:
(1) «رصيدك» خليتا P3 (في الصناديق 595.500 «3 صناديق» / لك وعليك 82.500
    «متأخر واحد») وأزرار مصدرها تفتح المالية، وبلا صفوف مستحقات،
(2) «طلبات اليوم والغد» سطح واحد بعنواني «اليوم» (تراكوتا) و«غداً»
    (ثانوي) و4 صفوف (2+2) والفاصل بين صفوف اليوم لا حول «غداً»،
(3) الترتيب: يحتاجك ثم رصيدك ثم طلبات اليوم والغد، وبطاقة الموقف
    ظاهرة (المحفظة −3)، (4) لقطتان md5 مختلف."""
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
OUT = ROOT / "reports" / "conf75-g"
OUT.mkdir(parents=True, exist_ok=True)
tmp = Path(tempfile.mkdtemp(prefix="g-serve-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer

server = LocalServer(tmp)
base = server.start()
url = base + "/micro-ui-design-system/"

PROBE = """() => {
  const body = document.querySelector('[data-sim-screen-body="today"]');
  const out = {};
  const sectionOf = (word) => [...body.querySelectorAll('.mds-section')]
    .find((s) => (s.querySelector('.mds-section-header')?.textContent ?? '').includes(word)) ?? null;
  // ج.1: الخليتان
  const balanceSec = sectionOf('رصيدك');
  const cells = [...(balanceSec?.querySelectorAll('.sim-p3-cells .mds-metric') ?? [])];
  out.p3 = cells.map((c) => c.textContent?.replace(/\\s+/g, ' ').trim());
  out.p3Buttons = cells.map((c) => Boolean(c.querySelector('.mds-metric-source')));
  out.noBalanceRows = (balanceSec?.querySelectorAll('.mds-balance-row').length ?? 1) === 0;
  // بطاقة الموقف (المحفظة −3)
  out.situation = Boolean(body.querySelector('.sim-situation-card'));
  // ج.2: السطح الواحد بالعنوانين
  const group = body.querySelector('.sim-day-group--today');
  out.todayGroup = group?.textContent ?? null;
  const todayColor = group ? getComputedStyle(group).color : null;
  const tomorrow = body.querySelector('.sim-day-group:not(.sim-day-group--today)');
  out.tomorrowGroup = tomorrow?.textContent ?? null;
  const tomorrowColor = tomorrow ? getComputedStyle(tomorrow).color : null;
  out.todayColor = todayColor;
  out.tomorrowColor = tomorrowColor;
  out.todayIsTerracotta = Boolean(todayColor) && todayColor !== tomorrowColor;
  const surface = group?.closest('.mds-surface--list') ?? null;
  out.oneSurface = Boolean(surface);
  out.groupCount = surface ? surface.querySelectorAll(':scope > .sim-day-group').length : 0;
  const rows = surface ? [...surface.querySelectorAll(':scope > .mds-order-row')] : [];
  out.rowCount = rows.length;
  // الفاصل: بين صفّي اليوم نعم (الصف الثاني ::before) وحول «غداً» لا
  const todayRows = rows.slice(0, 2);
  out.dividerBetweenToday = todayRows.length === 2
    ? getComputedStyle(todayRows[1], '::before').content !== 'none' : null;
  const firstTomorrowRow = surface ? [...surface.children].findIndex((c) => c.classList.contains('sim-day-group') && !c.classList.contains('sim-day-group--today')) : -1;
  out.noDividerAroundTomorrow = firstTomorrowRow >= 0
    ? getComputedStyle(surface.children[firstTomorrowRow + 1], '::before').content === 'none' : null;
  // الترتيب
  const labels = [...body.querySelectorAll('.mds-section-header')].map((h) => h.textContent ?? '');
  const idx = (word) => labels.findIndex((l) => l.includes(word));
  out.order = { needs: idx('يحتاجك'), balance: idx('رصيدك'), todayOrders: idx('طلبات اليوم والغد') };
  out.sectionsOrder = labels;
  return out;
}"""

results = {"fonts": {}, "md5": {}, "shots": []}
with sync_playwright() as p:
    browser = p.chromium.launch()
    for font in (100, 200):
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        dsc.enter_role(page, "owner", font)
        page.wait_for_timeout(1500)
        results["fonts"][font] = page.evaluate(PROBE)
        # اللقطة أولاً — قبل أي لمسة (لمسة الإحداثيات/go_back بعدها
        # توسّع نافذة اللقطة الكاملة 980 في المحاكاة المتنقلة)
        shot = OUT / f"g-today-f{font}.png"
        page.screenshot(path=str(shot), full_page=True)
        results["shots"].append(str(shot))
        results["md5"][font] = hashlib.md5(shot.read_bytes()).hexdigest()
        results["fonts"][font]["rootFontSize"] = page.evaluate(
            "() => getComputedStyle(document.documentElement).fontSize")
        # زر مصدر «في الصناديق» يفتح المالية — تمرير يدوي أولاً (تمرير
        # Playwright الآلي يسبق استقرار التمرير السلس فيفشل اختبار الإصابة)
        print(f"[font={font}] scrolling to source button…", file=sys.stderr)
        page.evaluate("() => document.querySelector('.mds-metric-source')?.scrollIntoView({ block: 'center' })")
        page.wait_for_timeout(700)
        # لمسة إحداثيات مركز الزر كما يفعل الإصبع (اختبار إصابة Playwright
        # يخالف elementsFromPoint هنا — الزر فوق بالقياس المباشر، ولمسة
        # الإحداثيات هي ما تفعله أداة touch_audit كاحتياط معتمد كذلك).
        hit = page.evaluate(
            """() => { const btn = document.querySelector('.mds-metric-source');
                const r = btn.getBoundingClientRect();
                const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
                const top = document.elementsFromPoint(cx, cy)[0];
                return { cx: Math.round(cx), cy: Math.round(cy), topIsButton: Boolean(top && (top === btn || btn.contains(top))) }; }""")
        print(f"[font={font}] hit={hit}", file=sys.stderr)
        if not hit["topIsButton"]:
            results["fonts"][font]["sourceOpensFinance"] = False
        else:
            page.touchscreen.tap(hit["cx"], hit["cy"])
            page.wait_for_timeout(900)
        results["fonts"][font]["sourceOpensFinance"] = page.evaluate(
            "() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')") == "finance"
        ctx.close()
    browser.close()
server.stop()

f100, f200 = results["fonts"][100], results["fonts"][200]
ok = (
    all(t in (f100["p3"][0] or "") for t in ("في الصناديق", "595", "3 صناديق"))
    and all(t in (f100["p3"][1] or "") for t in ("لك وعليك", "82.500", "متأخر واحد"))
    and f100["p3Buttons"] == [True, True]
    and f100["noBalanceRows"] and f200["noBalanceRows"]
    and f100["situation"] and f200["situation"]
    and f100["todayGroup"] == "اليوم" and f100["tomorrowGroup"] == "غداً"
    and f100["todayIsTerracotta"] and f200["todayIsTerracotta"]
    and f100["oneSurface"] and f100["groupCount"] == 2 and f100["rowCount"] == 4
    and f100["dividerBetweenToday"] and f100["noDividerAroundTomorrow"]
    and f100["order"]["needs"] < f100["order"]["balance"] < f100["order"]["todayOrders"]
    and f100["sourceOpensFinance"] and f200["sourceOpensFinance"]
    and results["md5"][100] != results["md5"][200]
)
results["VERDICT"] = "PASS" if ok else "FAIL"
print(json.dumps(results, ensure_ascii=False, indent=1))
(OUT / "g-probe.json").write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
sys.exit(0 if ok else 1)
