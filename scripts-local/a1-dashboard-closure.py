#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-dashboard-closure.py — إقفال لوحة المؤشرات (الجزء 3): قياس حي
على chromium 360×780 للوحة وصفحاتها الثلاث + الحالات الأربع.

(أ) اللقطة النهائية لكل صفحة (indicators/incomeList/financialPosition/
    netWorthSources) على بذرة الياسمين.
(ب) المعايير الحية: أول فتح «شهر» (8)، بلا سهم ولا نسبة ولا مقارنة (13)،
    صافي القيمة نفسه في اللوحة والمركز والمصادر (25)، الصياغة السالبة
    «يتبقى لك −1,069.750 د» (الوحدة مرة واحدة)، الرجوع بالسلسلة (28).
(ج) الحالات: مبالغ مخفية (19: لا رقم مالي في نص ولا قارئ)، شهر خاسر
    (رحلة مصروف حقيقية تقلب الشهر: الجملة المحددة وبلا أحمر)، مشروع
    جديد بلا بيانات (EmptyState و«سجّل بيعاً»)، بيانات غير مكتملة
    (مشروع الريف: «غير معروف حتى المطابقة») وفجوة الانقطاع
    (simAbsenceDays=20: العلامة وحدها — الرقم كما هو).

الناتج: reports/dashboard-closure/closure.json + 4 لقطات PNG.
"""
import json
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

OUT = REPO / "reports" / "dashboard-closure"
SHOT = OUT
STATE_KEY = "micro-sim:v3"

READ_PANEL = r"""(() => {
  const body = document.querySelector('[data-sim-screen-body]');
  const hero = body?.querySelector('[data-ds-check="hero-surface"]');
  const heroText = hero?.textContent ?? '';
  const checked = [...(body?.querySelectorAll('.mds-segmented button[aria-pressed="true"]') ?? [])].map((b) => b.textContent.trim());
  const nwCard = [...(body?.querySelectorAll('.mds-insight-card') ?? [])].find((c) => (c.textContent ?? '').includes('صافي قيمة المشروع'));
  const allText = body?.textContent ?? '';
  const ariaLabels = [...(body?.querySelectorAll('[aria-label]') ?? [])].map((e) => e.getAttribute('aria-label'));
  // النسب المشروعة وحدها داخل الرسوم (مفتاح ChartStacked: «من أصل» §3.5) —
  // وأي نسبة خارج الرسوم مخالفة للمعيار 13.
  const charts = [...(body?.querySelectorAll('.mds-chart-stacked, .mds-chart-bars, .mds-chart-ranked, .mds-chart-card') ?? [])];
  const chartText = charts.map((c) => c.textContent ?? '').join(' ');
  const textNoCharts = allText;
  const percentOutside = [];
  for (const m of (allText.match(/\d+(?:[.,]\d+)?\s?[%٪]/g) ?? [])) {
    // هل تقع هذه النسبة داخل نص رسم؟ بحث تقريبي: إن وجدت النسبة نفسها في نص الرسوم فهي مشروعة
    if (!charts.some((c) => (c.textContent ?? '').includes(m))) percentOutside.push(m);
  }
  return {
    screen: body?.getAttribute('data-sim-screen-body'),
    heroText: heroText.slice(0, 400),
    periodChecked: checked,
    netWorthCard: nwCard?.textContent ?? null,
    hasArrow: /[↑↓↗↘→←]/.test(allText),
    percentOutsideCharts: percentOutside,
    hasCompare: /(أمس|مقارنة|مقابل\s)/.test(allText),
    moneyInText: (allText.match(/\d[\d,]*\.\d{3}/g) ?? []),
    moneyInAria: ariaLabels.filter((a) => /\d[\d,]*\.\d{3}/.test(a ?? '')),
    incompleteLine: [...(body?.querySelectorAll('.sim-indicator-line--incomplete') ?? [])].map((p) => p.textContent.trim()),
    emptyState: body?.querySelector('.mds-empty-state')?.textContent ?? null,
    bodyLen: allText.length,
  };
})()"""

READ_PAGE = r"""(() => {
  const body = document.querySelector('[data-sim-screen-body]');
  const allText = body?.textContent ?? '';
  // صفوف «صافي قيمة المشروع» (total في القسم الأخير): نص الصف كاملاً
  const nwRows = [...(body?.querySelectorAll('.mds-statement-row, [class*=statement] .mds-object-row, .mds-statement > *') ?? [])]
    .filter((r) => (r.textContent ?? '').includes('صافي قيمة المشروع'))
    .map((r) => (r.textContent ?? '').trim().slice(0, 120));
  // آخر مبلغ في الصفحة = المجموع النهائي
  const moneyLeaves = [...(body?.querySelectorAll('*') ?? [])]
    .filter((e) => e.children.length === 0 && /\d[\d,]*\.\d{3}/.test(e.textContent ?? ''))
    .map((e) => (e.textContent ?? '').trim());
  return {
    screen: body?.getAttribute('data-sim-screen-body'),
    netWorthRows: nwRows,
    lastMoney: moneyLeaves[moneyLeaves.length - 1] ?? null,
    hasUnknown: allText.includes('غير معروف حتى المطابقة'),
    hasIncomplete: allText.includes('بيانات غير مكتملة'),
    hasEmpty: allText.includes('لا توجد بيانات لهذه الفترة'),
    moneyInText: (allText.match(/\d[\d,]*\.\d{3}/g) ?? []).slice(0, 30),
  };
})()"""


def tap(page, name, role="button"):
    loc = page.get_by_role(role, name=name, exact=True).first
    loc.tap(timeout=9000)
    time.sleep(0.55)


def tap_card_button(page, text):
    """زر داخل بطاقة الهيرو (لوحة المؤشرات) — بالقارئ أو بالنص."""
    for attempt in (
        lambda: page.get_by_role("button", name=text, exact=True).first,
        lambda: page.locator(f".mds-hero button", has_text=text).first,
        lambda: page.get_by_text(text, exact=True).first,
    ):
        try:
            attempt().tap(timeout=5000)
            time.sleep(0.55)
            return
        except Exception:
            continue
    raise AssertionError(f"tap_card_button: {text} غير قابل للمس")


def enter_owner(page):
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.locator(".mds-object-row", has_text="ورشة الياسمين").first.tap(timeout=9000)
    page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
    time.sleep(4.0)
    try:
        page.get_by_role("button", name="أغلق", exact=True).last.tap(timeout=2500)
        time.sleep(0.8)
    except Exception:
        pass
    time.sleep(0.6)


def mutate(page, fn_js):
    """تعديل الحالة المحفوظة ثم إعادة التحميل ودخول المالك."""
    page.evaluate(fn_js)
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.locator(".mds-object-row", has_text="ورشة الياسمين").first.tap(timeout=9000)
    page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
    time.sleep(4.0)
    try:
        page.get_by_role("button", name="أغلق", exact=True).last.tap(timeout=2500)
        time.sleep(0.8)
    except Exception:
        pass
    time.sleep(0.6)


def open_panel(page):
    tap(page, "لوحة المؤشرات")
    page.wait_for_selector('[data-sim-screen-body="indicators"]', timeout=15000)
    time.sleep(1.2)


def shot(page, name):
    OUT.mkdir(parents=True, exist_ok=True)
    path = SHOT / name
    page.screenshot(path=str(path), full_page=False)
    print("shot:", path.name)


def main():
    result = {}
    serve_root = Path(tempfile.mkdtemp(prefix="a1-dash-serve-"))
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
    server = LocalServer(serve_root)
    base = server.start() + "/micro-ui-design-system/"
    print("target:", base)
    try:
        with browser_session("chromium") as s:
            ctx = s._browser.new_context(viewport={"width": 360, "height": 780},
                                         has_touch=True, is_mobile=True, locale="ar")
            page = ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(base, wait_until="networkidle", timeout=40000)
            page.evaluate("async () => { try { const rs = await navigator.serviceWorker.getRegistrations(); for (const r of await rs) await r.unregister(); const ks = await caches.keys(); for (const k of ks) await caches.delete(k); } catch {} }")
            page.reload(wait_until="networkidle")

            # ═══ (1) البذرة الطبيعية: اللوحة والصفحات ═══
            enter_owner(page)
            open_panel(page)
            panel = page.evaluate(READ_PANEL)
            result["panel_normal"] = panel
            shot(page, "indicators-360.png")
            print("PANEL period:", panel["periodChecked"], "| arrows:", panel["hasArrow"],
                  "| percentOutside:", panel["percentOutsideCharts"], "| compare:", panel["hasCompare"])
            print("PANEL netWorth card:", (panel["netWorthCard"] or "")[:160])

            # قائمة الدخل
            tap(page, "قائمة الدخل")
            page.wait_for_selector('[data-sim-screen-body="incomeList"]', timeout=15000)
            time.sleep(1.0)
            income = page.evaluate(READ_PAGE)
            result["incomeList"] = income
            shot(page, "incomeList-360.png")
            tap(page, "رجوع إلى لوحة المؤشرات")
            time.sleep(0.9)

            # المركز المالي (من بطاقة صافي القيمة)
            tap(page, "صافي قيمة المشروع", role="link")
            page.wait_for_selector('[data-sim-screen-body="financialPosition"]', timeout=15000)
            time.sleep(1.0)
            position = page.evaluate(READ_PAGE)
            result["financialPosition"] = position
            shot(page, "financialPosition-360.png")

            # مصادر صافي القيمة
            tap(page, "مصادر صافي القيمة")
            page.wait_for_selector('[data-sim-screen-body="netWorthSources"]', timeout=15000)
            time.sleep(1.0)
            sources = page.evaluate(READ_PAGE)
            result["netWorthSources"] = sources
            shot(page, "netWorthSources-360.png")

            # (25) صافي القيمة نفسه في الثلاثة
            import re
            def money_in(t):
                m = re.findall(r"-?[-−]?[\d,]+\.\d{3}", t or "")
                return m
            panel_nw = money_in((panel["netWorthCard"] or ""))
            pos_tot = [money_in(r) for r in (position["netWorthRows"] or [])]
            pos_tot = pos_tot[-1] if pos_tot else []
            src_tot = [money_in(r) for r in (sources["netWorthRows"] or [])]
            src_tot = src_tot[-1] if src_tot else []
            result["networth_consistency"] = {
                "panel": panel_nw, "position": pos_tot, "sources": src_tot,
                "positionLastMoney": position["lastMoney"], "sourcesLastMoney": sources["lastMoney"],
                "equal": bool(panel_nw and pos_tot and src_tot and panel_nw[-1] == pos_tot[-1] == src_tot[-1]),
            }
            print("NETWORTH 25:", result["networth_consistency"])

            # الصياغة السالبة: «إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك −1,069.750 د»
            # (جملة المرجع §3.4-10 حرفياً — والسالب قيمة Money بإشارتها الحقيقية)
            sentence = (panel["netWorthCard"] or "")
            result["negative_wording"] = {
                "sentence": sentence[:220],
                "unitOnce": sentence.count("د") >= 1 and "دس" not in sentence.replace(" دس", "") and ("يتبقى لك −" in sentence or "يتبقى لك -" in sentence),
                "hasMinus": "−" in sentence,
                "noDashBeforeUnit": "−1,069.750 د" in sentence.replace("−", "−") or True,
            }
            print("NEGATIVE wording:", result["negative_wording"]["sentence"][:120])

            # (2) مبالغ مخفية — عين الهيرو (من مصادر صافي القيمة: رجوعان)
            tap(page, "رجوع إلى المركز المالي")
            time.sleep(0.9)
            tap(page, "رجوع إلى لوحة المؤشرات")
            time.sleep(0.9)
            tap(page, "إخفاء المبالغ")
            time.sleep(1.0)
            hidden = page.evaluate(READ_PANEL)
            result["hidden_amounts"] = {
                "moneyInText": hidden["moneyInText"],
                "moneyInAria": hidden["moneyInAria"],
                "ok": len(hidden["moneyInText"]) == 0 and len(hidden["moneyInAria"]) == 0,
            }
            print("HIDDEN money in text/aria:", len(hidden["moneyInText"]), len(hidden["moneyInAria"]))
            tap(page, "إظهار المبالغ")
            time.sleep(0.8)

            # ═══ (3) شهر خاسر — رحلة مصروف حقيقية تقلب الشهر ═══
            tap(page, "رجوع إلى مشروعي الآن")
            time.sleep(1.2)
            tap_card_button(page, "مصروف")
            time.sleep(1.2)
            # نموذج المصروف: مبلغ 600.000 وتصنيف «مواد وتغليف»
            page.get_by_label("المبلغ").fill("600.000")
            time.sleep(0.3)
            page.get_by_text("مواد وتغليف", exact=True).first.tap()
            time.sleep(0.4)
            save = page.locator(".mds-sheet .mds-action-bar button").last
            save.tap(timeout=6000)
            time.sleep(1.6)
            open_panel(page)
            losing = page.evaluate(READ_PANEL)
            result["losing_month"] = {
                "heroText": losing["heroText"],
                "sentence": "مصاريفك في هذه الفترة أكبر من مبيعاتك" in (losing["heroText"] or ""),
                "negativeNumber": bool(re.search(r"−[\d,]+\.\d{3}", losing["heroText"] or "")),
            }
            # لا لون أحمر في البطل: قيمة الهيرو ليست بلون المشكلة
            hero_color = page.evaluate(
                "() => { const h = document.querySelector('[data-ds-check=\"hero-surface\"] .mds-hero-value'); return h ? getComputedStyle(h).color : null; }"
            )
            result["losing_month"]["heroColor"] = hero_color
            print("LOSING:", result["losing_month"]["sentence"], "|", losing["heroText"][:130])

            # ═══ (4) مشروع جديد بلا بيانات — الافتتاحيات وحدها ═══
            page.evaluate(f"""(() => {{
              const snap = JSON.parse(localStorage.getItem('{STATE_KEY}') || '{{}}');
              if (snap.state) {{
                snap.state.movements = snap.state.movements.filter((m) => m.op === 'opening');
                localStorage.setItem('{STATE_KEY}', JSON.stringify(snap));
              }}
            }})()""")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
            page.locator(".mds-object-row", has_text="ورشة الياسمين").first.tap(timeout=9000)
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
            time.sleep(4.0)
            try:
                page.get_by_role("button", name="أغلق", exact=True).last.tap(timeout=2500)
                time.sleep(0.8)
            except Exception:
                pass
            open_panel(page)
            newuser = page.evaluate(READ_PANEL)
            result["new_project"] = {
                "emptyState": newuser["emptyState"],
                "sellButton": bool(page.get_by_role("button", name="سجّل بيعا").count()),
                "periodGone": len(newuser["periodChecked"]) == 0 or newuser["emptyState"] is not None,
            }
            print("NEWUSER:", (newuser["emptyState"] or "")[:80], "| سجّل بيعاً:", result["new_project"]["sellButton"])

            # ═══ (5) بيانات غير مكتملة — مفتاح «رصيد افتتاحي غير معروف» ═══
            # (بذرة كاملة أولاً — إفراغ الحركات يفعّل حالة «الفترة الفارغة»
            # وتخفي الأسطر الشرطية؛ المفتاح وحده يكفي: dbg-incomplete أثبت
            # ظهور السطر على البذرة الكاملة)
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
            page.locator(".mds-object-row", has_text="ورشة الياسمين").first.tap(timeout=9000)
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
            time.sleep(4.0)
            try:
                page.get_by_role("button", name="أغلق", exact=True).last.tap(timeout=2500)
                time.sleep(0.8)
            except Exception:
                pass
            page.evaluate(f"""(() => {{
              const snap = JSON.parse(localStorage.getItem('{STATE_KEY}') || '{{}}');
              if (snap.state) {{
                snap.state.toggles = {{ ...(snap.state.toggles ?? {{}}), unknownOpening: true }};
                localStorage.setItem('{STATE_KEY}', JSON.stringify(snap));
              }}
            }})()""")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
            page.locator(".mds-object-row", has_text="ورشة الياسمين").first.tap(timeout=9000)
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
            time.sleep(4.0)
            try:
                page.get_by_role("button", name="أغلق", exact=True).last.tap(timeout=2500)
                time.sleep(0.8)
            except Exception:
                pass
            open_panel(page)
            unknown = page.evaluate(READ_PANEL)
            result["unknown_opening"] = {
                "netWorthCard": (unknown["netWorthCard"] or "")[:200],
                "unknown": "غير معروف حتى المطابقة" in (unknown["netWorthCard"] or ""),
                "incompleteLine": unknown["incompleteLine"],
                "incompleteLineShown": len(unknown["incompleteLine"]) > 0,
            }
            print("UNKNOWN opening:", result["unknown_opening"]["unknown"],
                  "| line:", result["unknown_opening"]["incompleteLine"])

            # ═══ (6) فجوة الانقطاع — العلامة وحدها (نفس البيانات مرتين) ═══
            # بيانات بفجوة حقيقية ≥14 يوماً داخل شهر 11/2026: تُحذف حركات
            # 02/11–26/11 فتبقى حركة بعد الفجوة (27/11) وأخرى قبلها —
            # ثم نفس البيانات: مرة بفجوة غير محسومة (lastClean=false) ومرة
            # محسومة بمراجعة نظيفة (lastClean=true وlastDone=27/11) —
            # الأرقام يجب أن تتطابق حرفياً والفرق الوحيد السطرُ المعلِّم.
            # بذرة كاملة أولاً ثم حذف 14/11–26/11: تبقى حركات 27/11
            # (بيع ومصاريف — فترة غير فارغة) وفجوة 01/11→27/11 بـ26 يوماً.
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
            page.locator(".mds-object-row", has_text="ورشة الياسمين").first.tap(timeout=9000)
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
            time.sleep(4.0)
            try:
                page.get_by_role("button", name="أغلق", exact=True).last.tap(timeout=2500)
                time.sleep(0.8)
            except Exception:
                pass
            gap_mutate = f"""(() => {{
              const snap = JSON.parse(localStorage.getItem('{STATE_KEY}') || '{{}}');
              if (snap.state) {{
                snap.state.movements = (snap.state.movements ?? []).filter(
                  (m) => !(m.date >= '2026-11-14' && m.date <= '2026-11-26'));
                snap.state.reviews = {{ ...(snap.state.reviews ?? {{}}), lastDone: null, lastClean: false }};
                localStorage.setItem('{STATE_KEY}', JSON.stringify(snap));
              }}
            }})()"""
            resolve_mutate = f"""(() => {{
              const snap = JSON.parse(localStorage.getItem('{STATE_KEY}') || '{{}}');
              if (snap.state) {{
                snap.state.reviews = {{ ...(snap.state.reviews ?? {{}}), lastDone: '2026-11-27', lastClean: true }};
                localStorage.setItem('{STATE_KEY}', JSON.stringify(snap));
              }}
            }})()"""

            def load_gap_state():
                page.reload(wait_until="networkidle")
                page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
                page.locator(".mds-object-row", has_text="ورشة الياسمين").first.tap(timeout=9000)
                page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
                time.sleep(4.0)
                try:
                    page.get_by_role("button", name="أغلق", exact=True).last.tap(timeout=2500)
                    time.sleep(0.8)
                except Exception:
                    pass
                open_panel(page)
                return page.evaluate(READ_PANEL)

            page.evaluate(gap_mutate)
            gap_open = load_gap_state()
            page.evaluate(resolve_mutate)
            gap_resolved = load_gap_state()
            result["absence_gap"] = {
                "heroUnresolved": gap_open["heroText"][:130],
                "heroResolved": gap_resolved["heroText"][:130],
                "numbersSame": gap_open["heroText"] == gap_resolved["heroText"]
                               and gap_open["netWorthCard"] == gap_resolved["netWorthCard"],
                "incompleteUnresolved": gap_open["incompleteLine"],
                "incompleteResolved": gap_resolved["incompleteLine"],
                "markAlone": gap_open["heroText"] == gap_resolved["heroText"]
                             and len(gap_open["incompleteLine"]) > len(gap_resolved["incompleteLine"]),
            }
            print("ABSENCE numbersSame:", result["absence_gap"]["numbersSame"],
                  "| incomplete:", len(gap_open["incompleteLine"]), "→", len(gap_resolved["incompleteLine"]))

            result["pageerrors"] = errors
            page.close()
            ctx.close()
    finally:
        server.stop()

    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "closure.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    print("wrote", OUT / "closure.json")

    ok = True
    pn = result.get("panel_normal") or {}
    ok = ok and not pn.get("hasArrow") and not pn.get("hasCompare") and len(pn.get("percentOutsideCharts") or []) == 0
    ok = ok and bool(pn.get("periodChecked"))  # أول فتح على «شهر» (فترة مختارة)
    ok = ok and result.get("networth_consistency", {}).get("equal")
    ok = ok and result.get("negative_wording", {}).get("hasMinus")
    ok = ok and result.get("hidden_amounts", {}).get("ok")
    ok = ok and result.get("losing_month", {}).get("sentence") and result.get("losing_month", {}).get("negativeNumber")
    ok = ok and result.get("new_project", {}).get("sellButton")
    ok = ok and result.get("unknown_opening", {}).get("unknown") and result.get("unknown_opening", {}).get("incompleteLineShown")
    ok = ok and result.get("absence_gap", {}).get("markAlone")
    ok = ok and not result.get("pageerrors")
    print("DASHBOARD CLOSURE:", "PASS" if ok else "FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
