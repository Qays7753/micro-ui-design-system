#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""البند 196 — أزرار ActionBar داخل الأوراق تستجيب؟ إعادة التجربة على
بناء جديد من main بالمحركين (chromium وwebkit) بلمس حقيقي، من ثلاث أوراق
مختلفة كلها تحفظ بزر يطابق المحدد المطلوب حرفياً .mds-sheet
.mds-action-bar-primary:
  1) «مصروف أو شراء» من درج العمليات (ExpenseForm) — 45.000 من درج الكاش.
  2) «تحصيل أو سداد» من درج العمليات (CollectPayForm) — 50.000 إلى درج الكاش.
  3) «إيداع أو سحب شخصي» من درج العمليات (OwnerMoneyForm) — 25.000 إلى درج
     الكاش (وهي ورقة الاستنساخ الأصلية للبند عند الثاني: الزر كان عند
     y=266 ولا يستجيب).
الدليل على الاستجابة لمرة واحدة بالضبط: الرصيد الكلي «في الصناديق» في
«مشروعي الآن» يتغير بالمقدار نفسه مرة واحدة (لا يتجاهل ولا يتضاعف)،
والورقة تُغلق بعد الحفظ، والزر كان مفعّلاً قبل اللمسة.
«دفعت» من مواعيد الدفع خلف مفتاح PAYMENTS_REVIEW_READY المطفأ بأمر
المنسق (بلا مدخل هذه الجولة) — نموذجها هو ExpenseForm نفسه المختبر في
(1) بنفس نمط الحفظ، ومنسقنا أثبته يعمل (595.500 ثم 550.500)."""
import json
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
import sim_server  # noqa: E402

sim_server.serve(str(REPO / "ds" / "sim" / "dist"), 5092)
URL = "http://127.0.0.1:5092/micro-ui-design-system/"

sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

OUT = REPO / "logs" / "196-sheets-save"
OUT.mkdir(parents=True, exist_ok=True)
SELECTOR = ".mds-sheet .mds-action-bar-primary"

READ_TOTAL = """() => {
  const cells = [...document.querySelectorAll('.mds-metric-small')];
  const cell = cells.find((c) => c.innerText.includes('في الصناديق'));
  if (!cell) return null;
  const m = cell.innerText.match(/-?[0-9]+(?:,[0-9]{3})*\\.[0-9]{3}/);
  return m ? m[0] : null;
}"""


def fils(text):
    """'1,472.000' → 1472000 fils (النص العربي بفاصل آلاف)."""
    return round(float(text.replace(",", "")) * 1000)


def read_total(page):
    for _ in range(4):
        value = page.evaluate(READ_TOTAL)
        if value is not None:
            return value
        page.wait_for_timeout(400)
    raise RuntimeError("لم يُقرأ رصيد «في الصناديق» من مشروعي الآن")


def enter_owner(page):
    """دخول دور المالك بورشة الياسمين على حالة نظيفة (نمط touch_day)."""
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap(timeout=9000)
    page.wait_for_selector(".mds-context-bar", timeout=10000)
    page.wait_for_timeout(600)


def tap(page, sel, label):
    loc = page.locator(sel).first
    loc.scroll_into_view_if_needed(timeout=6000)
    loc.tap(timeout=9000)
    page.wait_for_timeout(300)
    return loc


def open_drawer_sheet(page, button_text, sheet_label):
    """فتح ورقة من درج العمليات السريعة والتحقق من زر الحفظ بالمحدد."""
    btn = page.locator(f'.mds-quick-actions-drawer button:has-text("{button_text}")').first
    btn.scroll_into_view_if_needed(timeout=8000)
    btn.tap(timeout=9000)
    page.wait_for_selector(".mds-sheet", timeout=12000)
    page.wait_for_timeout(700)
    labels = page.evaluate(
        "() => [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label'))")
    if not any(sheet_label in (l or "") for l in labels):
        raise RuntimeError(f"الورقة المفتوحة ليست «{sheet_label}»: {labels}")
    matches = page.locator(SELECTOR).count()
    if matches != 1:
        raise RuntimeError(f"المحدد {SELECTOR} طابق {matches} أزرار (المطلوب واحد)")
    return page.locator(SELECTOR).first


def save_and_close(page, save, engine, flow):
    save.tap(timeout=9000)
    # SaveButton: sending → ✓ (قصّ 300 + ثبات 200) ثم إغلاق الورقة — ننتظر
    # الورقة تختفي، بلا حدّ أقصى قصير (webkit أبطأ بالبرمجيات).
    deadline = time.time() + 20
    while time.time() < deadline:
        if page.evaluate("() => document.querySelectorAll('.mds-sheet').length") == 0:
            break
        page.wait_for_timeout(300)
    else:
        raise RuntimeError(f"[{engine}/{flow}] الورقة لم تُغلق بعد الحفظ (20 ثانية)")
    page.wait_for_timeout(700)


def run_flow(page, engine, flow, fill, expected_fils):
    """دورة كاملة: قراءة الرصيد، فتح الورقة، ملء، حفظ بالمحدد، قياس الأثر."""
    total_before = read_total(page)
    save = open_drawer_sheet(page, flow["drawer"], flow["sheet"])
    fill(page)
    page.wait_for_timeout(400)
    if not save.is_enabled():
        page.screenshot(path=str(OUT / f"{engine}-{flow['key']}-filled.png"))
        raise RuntimeError(f"[{engine}/{flow['key']}] زر الحفظ معطّل بعد الملء")
    page.screenshot(path=str(OUT / f"{engine}-{flow['key']}-filled.png"))
    save_and_close(page, save, engine, flow["key"])
    page.screenshot(path=str(OUT / f"{engine}-{flow['key']}-after.png"))
    total_after = read_total(page)
    delta = fils(total_before) - fils(total_after)
    return {
        "flow": flow["sheet"],
        "drawer": flow["drawer"],
        "total_before": total_before,
        "total_after": total_after,
        "delta_fils": delta,
        "expected_fils": expected_fils,
        "exactly_once": delta == expected_fils,
        "sheet_closed": True,
    }


def fill_expense(page):
    tap(page, '.mds-sheet input[aria-label="المبلغ"]', "المبلغ")
    page.locator('.mds-sheet input[aria-label="المبلغ"]').first.fill("45")
    tap(page, '.mds-sheet button:has-text("مواد وتغليف")', "التصنيف مواد وتغليف")
    tap(page, '.mds-sheet .mds-segmented button:has-text("درج الكاش")', "مصدر الدفع درج الكاش")


def fill_collect(page):
    tap(page, '.mds-sheet input[aria-label="الاسم"]', "الاسم")
    page.locator('.mds-sheet input[aria-label="الاسم"]').first.fill("زبون نقدي")
    tap(page, '.mds-sheet input[aria-label="المبلغ"]', "المبلغ")
    page.locator('.mds-sheet input[aria-label="المبلغ"]').first.fill("50")
    # «مستحق سابق»: التحصيل من طرف بلا مستحق مفتوح يتطلبه منطق النموذج
    # (E-NO-OPEN-BALANCE) — تحصيل سابق لا يمس ربح الفترة ويضيف للصندوق.
    tap(page, '.mds-sheet .mds-checkbox:has-text("مستحق سابق")', "مستحق سابق")
    tap(page, '.mds-sheet button:has-text("درج الكاش")', "الصندوق درج الكاش")


def fill_deposit(page):
    tap(page, '.mds-sheet input[aria-label="المبلغ"]', "المبلغ")
    page.locator('.mds-sheet input[aria-label="المبلغ"]').first.fill("25")
    tap(page, '.mds-sheet button:has-text("درج الكاش")', "الصندوق درج الكاش")


FLOWS = [
    {"key": "expense", "drawer": "مصروف", "sheet": "مصروف أو شراء", "fill": fill_expense, "expected": 45000},
    {"key": "collect", "drawer": "تحصيل", "sheet": "تحصيل أو سداد", "fill": fill_collect, "expected": -50000},
    {"key": "deposit", "drawer": "إيداع", "sheet": "إيداع أو سحب شخصي", "fill": fill_deposit, "expected": -25000},
]


def main():
    all_ok = True
    summary = {}
    for engine in ("chromium", "webkit"):
        results = []
        error = None
        with browser_session(engine) as session:
            browser = session._browser
            page = browser.new_page(viewport={"width": 360, "height": 780},
                                    is_mobile=True, has_touch=True)
            try:
                page.goto(URL)
                page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
                enter_owner(page)
                page.screenshot(path=str(OUT / f"{engine}-today-start.png"))
                for flow in FLOWS:
                    results.append(run_flow(page, engine, flow, flow["fill"], flow["expected"]))
            except Exception as exc:  # noqa: BLE001 — التقرير نفسه جزء من الفحص
                error = str(exc)
                try:
                    page.screenshot(path=str(OUT / f"{engine}-ERROR.png"))
                except Exception:
                    pass
            finally:
                page.close()
        ok = error is None and all(r["exactly_once"] for r in results) and len(results) == len(FLOWS)
        all_ok = all_ok and ok
        summary[engine] = {"ok": ok, "error": error, "flows": results}
        print(f"\n== {engine}: {'PASS' if ok else 'FAIL'}")
        for r in results:
            print(f"   {r['flow']}: {r['total_before']} ← {r['total_after']} "
                  f"(Δ {r['delta_fils'] / 1000:.3f} د، المتوقع {r['expected_fils'] / 1000:.3f}) "
                  f"{'✓ مرة واحدة' if r['exactly_once'] else '✗'}")
        if error:
            print(f"   خطأ: {error}")
    (OUT / "summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print("\nالخلاصة:", "البند 196 يعمل بالمحركين من الأوراق الثلاث" if all_ok
          else "فشل — يمنع النشر (أصلحه في المكتبة)")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
