#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار البند 157 — الطي المتتبع بالإصبع (collapseProgress) بالمحركين.

(أ) النقطتان 0 و1 تطابقان الحالتين الحاليتين ±1px حياً: درجة «التقدّم 0»
    ضد حديقة K3.2 المفتوحة، ودرجة «التقدّم 1» ضد الحديقة نفسها بعد ضغط
    مقبضها الفعلي (الشريط المطوي الحقيقي من الشاشة، لا حساب على الورق).
(ب) الرتابة: اكتساح 0 → 1 بدرجات 0.05 على حديقة المزلق الحي (المضيف
    يملك التقدّم كما سيملك الإيماءة) — ارتفاع الشبكة يتناقص رتيباً في
    كل خطوة، ولا خطوة تساوي سابقتها.
(ج) خط 100% و200% في كل محرك، والجذر يُتحقق منه قبل كل قياس
    (درس القرار 75ج: 16px ثم 32px محسوبة، لا مفترضة).

الناتج: reports/review-phone/probe-157-collapse-progress.json
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-157-collapse-progress.json"

# الحدائق: K3.2 الثنائية (مفتوحة ثم مطوية بضغط المقبض) والدرجات المثبتة والمزلق
SEL_BINARY = '[data-ds-check="month-grid-collapse"] .mds-month-grid'
SEL_BINARY_HANDLE = '[data-ds-check="month-grid-collapse"] .mds-month-collapse'
SEL_PINNED = '[data-ds-check="month-grid-collapse-progress"]'
SEL_SWEEP = '[data-ds-check="month-grid-collapse-sweep"]'
SEL_SWEEP_INPUT = '[data-ds-check="month-grid-collapse-sweep"] input[type="range"]'
SEL_SWEEP_GRID = SEL_SWEEP + ' .mds-month-grid'

HEIGHT_JS = """(sel) => {
  const el = document.querySelector(sel);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { h: r.height, progress: el.getAttribute('data-collapse-progress'),
           collapsing: el.classList.contains('mds-month-grid--collapsing'),
           collapsed: el.classList.contains('mds-month-grid--collapsed') };
}"""

MID_STATE_JS = """() => {
  const grid = document.querySelector('[data-ds-check="month-grid-collapse-progress"][data-progress="0.5"] .mds-month-grid');
  if (!grid) return null;
  const rows = [...grid.querySelectorAll('.mds-month-week')];
  return {
    progress: grid.getAttribute('data-collapse-progress'),
    collapsing: grid.classList.contains('mds-month-grid--collapsing'),
    collapsed: grid.classList.contains('mds-month-grid--collapsed'),
    rowCount: rows.length,
    folded: rows.filter(r => r.classList.contains('mds-month-week--folded')).length,
    folding: rows.filter(r => r.classList.contains('mds-month-week--folding')).length,
    anchor: rows.filter(r => r.classList.contains('mds-month-week--anchor')).length,
    anchorHidden: rows.some(r => r.classList.contains('mds-month-week--anchor')
                                 && getComputedStyle(r).visibility === 'hidden'),
    foldedHidden: rows.filter(r => r.classList.contains('mds-month-week--folded')
                                   && getComputedStyle(r).visibility === 'hidden').length,
    anchorMinHeight: getComputedStyle(rows.find(r => r.classList.contains('mds-month-week--anchor')) || rows[0]).minHeight,
    rootVar: grid.style.getPropertyValue('--mds-month-progress'),
  };
}"""


def measure_font_scale(page):
    return page.evaluate("() => getComputedStyle(document.documentElement).fontSize")


SET_SWEEP_JS = """(p) => {
  const input = document.querySelector('[data-ds-check="month-grid-collapse-sweep"] input[type="range"]');
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(input, String(p));
  input.dispatchEvent(new Event('input', { bubbles: true }));
  return input.value;
}"""


def sweep(page, n_steps=21):
    """اكتساح 0 → 1 على المزلق الحي — يعيد قائمة (p, height)."""
    out = []
    for i in range(n_steps):
        p = i / (n_steps - 1)
        p = round(p, 4)
        page.evaluate(SET_SWEEP_JS, p)
        page.wait_for_timeout(40)
        row = page.evaluate(HEIGHT_JS, SEL_SWEEP_GRID)
        out.append({"p": p, "h": row["h"], "progress": row["progress"]})
    return out


def run_one(engine, font):
    """جولة واحدة: محرك × خط — تعيد قاموس كل القياسات."""
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector(SEL_SWEEP_GRID, timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(250)
        root_font = measure_font_scale(page)
        rows = {"engine": engine, "font": font, "rootFont": root_font}
        # (أ) الحالة الثنائية الحالية: مفتوحة، ثم مطوية بضغط المقبض الفعلي
        rows["binaryOpen"] = page.evaluate(HEIGHT_JS, SEL_BINARY)
        rows["pinned0"] = page.evaluate(HEIGHT_JS, SEL_PINNED + ':not([data-progress]) .mds-month-grid')
        rows["pinnedHalf"] = page.evaluate(HEIGHT_JS, SEL_PINNED + '[data-progress="0.5"] .mds-month-grid')
        rows["pinned1"] = page.evaluate(HEIGHT_JS, SEL_PINNED + '[data-progress="1"] .mds-month-grid')
        # بنية الدرجة الوسطى: السلم حي في DOM
        rows["midState"] = page.evaluate(MID_STATE_JS)
        # (ب) الاكتساح الرتيب
        rows["sweep"] = sweep(page)
        # ثم الشريط الثنائي بضغط المقبض — بعد الاكتساح كي لا يتغير شيء تحت يده
        page.locator(SEL_BINARY_HANDLE).click()
        page.wait_for_timeout(350)
        rows["binaryCollapsed"] = page.evaluate(HEIGHT_JS, SEL_BINARY)
        page.close()
    return rows


def judge(rows):
    bad = []
    tag = f"{rows['engine']}/{rows['font']}%"
    # الجذر: تحقق قبل القياس لا افتراض (درس 75ج)
    expected_root = "16px" if rows["font"] == 100 else "32px"
    if rows["rootFont"] != expected_root:
        bad.append(f"{tag}/root-font={rows['rootFont']} (المتوقع {expected_root})")
    # (أ) النقاط: ±1px ضد الحالتين الحاليتين
    for key, ref in (("pinned0", "binaryOpen"), ("pinned1", "binaryCollapsed")):
        got, want = rows[key]["h"], rows[ref]["h"]
        if abs(got - want) > 1:
            bad.append(f"{tag}/{key}={got:.1f} ضد {ref}={want:.1f} (فارق {abs(got-want):.2f}px > 1px)")
    # بنية الوسط: السلم مرسوم والأنكور ظاهر والمطوي مغيب
    m = rows["midState"]
    if not m or m.get("progress") != "0.5" or not m.get("collapsing"):
        bad.append(f"{tag}/mid-state={m}")
    else:
        if m.get("collapsed"):
            bad.append(f"{tag}/mid-state-collapsed-class")
        if m.get("rowCount", 0) < 4:
            bad.append(f"{tag}/mid-rows={m.get('rowCount')} (المتوقع كل الصفوف مركبة)")
        if m.get("anchor") != 1:
            bad.append(f"{tag}/mid-anchor={m.get('anchor')}")
        if m.get("anchorHidden"):
            bad.append(f"{tag}/mid-anchor-hidden (أسبوع المختار لا يغيب أبداً)")
        if m.get("folded", 0) < 1:
            bad.append(f"{tag}/mid-folded={m.get('folded')} (صف واحد على الأقل مطوي كاملاً عند 0.5)")
        if m.get("foldedHidden") != m.get("folded"):
            bad.append(f"{tag}/mid-folded-hidden={m.get('foldedHidden')}/{m.get('folded')}")
    # (ب) الرتابة الصارمة على الاكتساح
    hs = [s["h"] for s in rows["sweep"]]
    for i in range(1, len(hs)):
        if hs[i] >= hs[i - 1]:
            bad.append(f"{tag}/sweep-not-monotone @p={rows['sweep'][i]['p']}: {hs[i-1]:.2f} → {hs[i]:.2f}")
    # طرفا الاكتساح ضد الحالتين الحاليتين أيضاً
    for idx, ref in ((0, "binaryOpen"), (-1, "binaryCollapsed")):
        if abs(hs[idx] - rows[ref]["h"]) > 1:
            bad.append(f"{tag}/sweep-end({idx})={hs[idx]:.1f} ضد {ref}={rows[ref]['h']:.1f}")
    # قيم التقدّم المرسومة تطابق المطلوب
    for s in rows["sweep"]:
        want = str(s["p"])
        if abs(float(s["progress"]) - s["p"]) > 1e-9 and want != s["progress"]:
            bad.append(f"{tag}/sweep-progress-attr p={s['p']} attr={s['progress']}")
    return bad


def main():
    all_rows = []
    bad = []
    for engine in ("chromium", "webkit"):
        for font in (100, 200):
            rows = run_one(engine, font)
            all_rows.append(rows)
            b = judge(rows)
            bad.extend(b)
            hs = [s["h"] for s in rows["sweep"]]
            print(f"{rows['engine']} {rows['font']}%: root={rows['rootFont']} "
                  f"open={rows['binaryOpen']['h']:.1f} p0={rows['pinned0']['h']:.1f} "
                  f"half={rows['pinnedHalf']['h']:.1f} p1={rows['pinned1']['h']:.1f} "
                  f"strip={rows['binaryCollapsed']['h']:.1f} "
                  f"sweep {hs[0]:.1f}→{hs[-1]:.1f} ({len(hs)} درجات)")
    out = {"rows": all_rows, "bad": bad,
           "verdict": "PASS" if not bad else f"FAIL({len(bad)})"}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", OUT)
    print("VERDICT:", out["verdict"])
    for b in bad:
        print("  BAD:", b)
    return 0 if not bad else 1


if __name__ == "__main__":
    raise SystemExit(main())
