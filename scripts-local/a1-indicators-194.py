#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-indicators-194.py — لقطات شاشات المؤشرات وإثبات البند 194 حياً
(الجزء 1 بند 3 من أمر 25/12/2026، والقرار 82: الشاشات المعدَّلة
وحدها — chromium ‏360×780 بخط 100% على بناء المحاكاة dist).

المسار الحقيقي للمدخل: «مشروعي الآن» ← بطاقة «مبيعات اليوم» ← زر
«المؤشرات». ثم:
(أ) لقطة اللوحة والمبالغ ظاهرة (البذرة تحت الصفر — الجملة «ينقصك …»).
(ب) إخفاء المبالغ من مفتاح لوحة الحساب نفسها («ابدأ والمبالغ مخفية»)
    ثم قياس جملة InsightCard حرفياً: «صافي قيمة المشروع» مكان
    «ينقصك»/«يتبقى لك» (البند 194 — §6/ف17)، والمبلغ دوائر رمادية
    (البند 192) بلا لون معنى (§6 «يختفي كل لون») — ولقطة للحالة.
(ج) لقطات الصفحات الثلاث من مدخليها الحقيقيين: «قائمة الدخل»،
    و«المركز المالي» من رابط «صافي قيمة المشروع»، و«مصادر صافي
    القيمة» من صف المركز.
(د) إعادة المفتاح ظاهراً قبل الخروج (لا أثر للجولة على البذرة).

الناتج: reports/indicators-194/ — خمس لقطات PNG + probe-194.json.
"""
import json
import re
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

OUT = REPO / "reports" / "indicators-194"
SIM_DIST = REPO / "ds" / "sim" / "dist"
# قاعدة بناء المحاكاة: /micro-ui-design-system/ (تخطيط Pages نفسه في
# scripts_local/serve_sim.py) — يُخدَم dist تحت بادئته عبر وصلة رمزية
# في مجلد مؤقت، فلا نسخ ولا تعديل على البناء الملتزم.
PAGES_PREFIX = "/micro-ui-design-system"


def start_sim_server():
    import tempfile

    serve_root = Path(tempfile.mkdtemp(prefix="sim-dist-serve-"))
    link = serve_root / PAGES_PREFIX.lstrip("/")
    link.symlink_to(SIM_DIST, target_is_directory=True)
    server = LocalServer(root=serve_root)
    url = server.start()
    return server, url + PAGES_PREFIX + "/"


def tap(page, name, role="button"):
    """لمس بالقارئ أولاً (الاسم كاملاً) ثم النص الكامل، ثم الجزئي أخيراً —
    أزرار اختيار الدور تحمل اسمها المقروء مع كلمة الدور ملحقة."""
    attempts = (
        lambda: page.get_by_role(role, name=re.compile(r"^" + re.escape(name) + r"$")).first,
        lambda: page.get_by_text(name, exact=True).first,
        lambda: page.get_by_role(role, name=re.compile(re.escape(name))).first,
        lambda: page.get_by_text(name).first,
    )
    for attempt in attempts:
        try:
            attempt().tap(timeout=5000)
            time.sleep(0.55)
            return
        except Exception:
            continue
    raise AssertionError(f"tap: {name} غير قابل للمس")


def settle(page, seconds=0.9):
    time.sleep(seconds)


READ_SENTENCE = r"""(() => {
  const body = document.querySelector('[data-sim-screen-body="indicators"]');
  const sentences = [...(body?.querySelectorAll('.mds-insight-card-sentence') ?? [])];
  const nwSentence = sentences.find((s) =>
    (s.textContent ?? '').includes('صافي قيمة المشروع')
    || (s.textContent ?? '').includes('ينقصك')
    || (s.textContent ?? '').includes('يتبقى لك'));
  const money = nwSentence?.querySelector('.mds-money');
  const moneyHidden = nwSentence?.querySelector('.mds-money--hidden');
  const cs = money ? getComputedStyle(money) : null;
  return {
    screen: body ? 'indicators' : null,
    sentenceText: (nwSentence?.textContent ?? '').trim(),
    hasYanqisuk: (nwSentence?.textContent ?? '').includes('ينقصك'),
    hasYatabqa: (nwSentence?.textContent ?? '').includes('يتبقى لك'),
    hasNetWorthWord: (nwSentence?.textContent ?? '').includes('صافي قيمة المشروع'),
    moneyClass: money?.className ?? null,
    moneyHiddenClass: moneyHidden ? true : false,
    moneyColor: cs ? cs.color : null,
    lossClass: nwSentence?.querySelector('.mds-money--loss') ? true : false,
    inClass: nwSentence?.querySelector('.mds-money--in') ? true : false,
    outClass: nwSentence?.querySelector('.mds-money--out') ? true : false,
  };
})()"""


def read_sentence(page):
    return page.evaluate(READ_SENTENCE)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    server, base = start_sim_server()
    results = {"engine": "chromium", "viewport": "360x780", "font": "100%", "checks": []}

    def ok(name, cond, evidence):
        results["checks"].append({"check": name, "pass": bool(cond), "evidence": evidence})
        print(("PASS " if cond else "FAIL ") + name)

    try:
        with browser_session("chromium") as session:
            page = session.page(
                viewport={"width": 360, "height": 780},
                device_scale_factor=3,
                is_mobile=True,
                has_touch=True,
            )
            page.goto(base)
            settle(page, 1.2)

            # (المدخل الحقيقي) المالك ← «مشروعي الآن»
            tap(page, "ورشة الياسمين للخياطة")
            settle(page)

            # (ب) الإخفاء أولاً من مفتاح لوحة الحساب في «مشروعي الآن» —
            # النمط القائم (money85-hidden-walk-192) — ثم دخول اللوحة
            # من مدخلها الحقيقي: بطاقة «مبيعات اليوم» ← زر «المؤشرات».
            tap(page, "القائمة")
            page.wait_for_selector(".mds-side-panel .mds-toggle-input", state="attached", timeout=9000)
            settle(page, 0.4)
            page.evaluate(
                """() => {
                  const t = document.querySelector('.mds-side-panel .mds-toggle-input');
                  if (t && !t.checked) t.click();
                }"""
            )
            settle(page, 0.6)
            checked = page.evaluate(
                "() => Boolean(document.querySelector('.mds-side-panel .mds-toggle-input')?.checked)"
            )
            ok("hidden: the account-panel amounts toggle is ON", checked, "toggle checked=true")
            page.keyboard.press("Escape")
            settle(page, 0.9)
            panel_gone = page.evaluate("() => !document.querySelector('.mds-side-panel')")
            ok("hidden: the account panel closed (Escape)", panel_gone, "side panel unmounted")

            tap(page, "المؤشرات")
            settle(page, 1.1)
            body_ok = page.evaluate(
                "() => Boolean(document.querySelector('[data-sim-screen-body=\"indicators\"]'))"
            )
            ok("entry: today → mubaa3at card → المؤشرات opens the dashboard", body_ok,
               "data-sim-screen-body=indicators")

            hidden_state = read_sentence(page)
            ok("194: «صافي قيمة المشروع» takes the word's place in the sentence",
               hidden_state.get("hasNetWorthWord"), hidden_state.get("sentenceText"))
            ok("194: neither «ينقصك» nor «يتبقى لك» with amounts hidden",
               not hidden_state.get("hasYanqisuk") and not hidden_state.get("hasYatabqa"),
               hidden_state.get("sentenceText"))
            ok("192/§6: the sentence money is hidden (gray bullets, no meaning color)",
               hidden_state.get("moneyHiddenClass")
               and not hidden_state.get("lossClass")
               and not hidden_state.get("inClass")
               and not hidden_state.get("outClass"),
               {"class": hidden_state.get("moneyClass"), "color": hidden_state.get("moneyColor")})
            results["hiddenSentence"] = hidden_state
            page.screenshot(path=str(OUT / "indicators-hidden-360.png"), full_page=True)

            # (د) إعادة المفتاح ظاهراً ثم دخول اللوحة للحالة الظاهرة والصفحات
            tap(page, "رجوع إلى مشروعي الآن")
            settle(page, 1.0)
            tap(page, "القائمة")
            page.wait_for_selector(".mds-side-panel .mds-toggle-input", state="attached", timeout=9000)
            settle(page, 0.4)
            page.evaluate(
                """() => {
                  const t = document.querySelector('.mds-side-panel .mds-toggle-input');
                  if (t && t.checked) t.click();
                }"""
            )
            settle(page, 0.6)
            page.keyboard.press("Escape")
            settle(page, 0.8)

            tap(page, "المؤشرات")
            settle(page, 1.1)

            # (أ) المبالغ ظاهرة: جملة «ينقصك …» كما كانت (البذرة تحت الصفر) + اللقطة
            visible = read_sentence(page)
            ok("visible: the below-zero sentence still says «ينقصك …» (seed)",
               visible.get("hasYanqisuk") and not visible.get("hasNetWorthWord"),
               visible.get("sentenceText"))
            results["visibleSentence"] = visible
            page.screenshot(path=str(OUT / "indicators-360.png"), full_page=True)

            # (ج) الصفحات الثلاث من مدخليها الحقيقيين + لقطة كل منها
            tap(page, "قائمة الدخل")
            settle(page, 1.1)
            on_income = page.evaluate(
                "() => Boolean(document.querySelector('[data-sim-screen-body=\"incomeList\"]'))"
            )
            ok("page: «قائمة الدخل» opens from its row", on_income, "data-sim-screen-body=incomeList")
            page.screenshot(path=str(OUT / "incomeList-360.png"), full_page=True)
            tap(page, "رجوع إلى لوحة المؤشرات")
            settle(page, 0.9)

            tap(page, "صافي قيمة المشروع", role="link")
            settle(page, 1.1)
            on_position = page.evaluate(
                "() => Boolean(document.querySelector('[data-sim-screen-body=\"financialPosition\"]'))"
            )
            ok("page: «المركز المالي» opens from the sentence's link", on_position,
               "data-sim-screen-body=financialPosition")
            page.screenshot(path=str(OUT / "financialPosition-360.png"), full_page=True)

            tap(page, "مصادر صافي القيمة")
            settle(page, 1.1)
            on_sources = page.evaluate(
                "() => Boolean(document.querySelector('[data-sim-screen-body=\"netWorthSources\"]'))"
            )
            ok("page: «مصادر صافي القيمة» opens from its row", on_sources,
               "data-sim-screen-body=netWorthSources")
            page.screenshot(path=str(OUT / "netWorthSources-360.png"), full_page=True)
    finally:
        server.stop()

    (OUT / "probe-194.json").write_text(
        json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    failed = [c for c in results["checks"] if not c["pass"]]
    print(f"\n{len(results['checks']) - len(failed)}/{len(results['checks'])} green")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
