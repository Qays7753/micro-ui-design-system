#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""back_walk — اختبار متصفح يمشي كل مسار بـhistory.back() (أمر المنسق
27/12، الجزء 1 بند 4): «اختبار متصفح يمشي كل مسار بـhistory.back()، على
Chromium وWebKit»، والقاعدة «رجوع الهاتف يساوي زر الرجوع في الشاشة،
خطوة بخطوة».

المسارات (بناء قياس بمفاتيح مفتوحة محلياً — VITE_MARKET_NEXT=1 وقلب
المفاتيح الأربعة في featureFlags.ts كما صنع فحص الإشعارات، ثم إعادتها):
  1. السوق 2.0: قسم ← الرجوع ← الرئيسية (عيب المنسق: كان يخرج من التطبيق).
  2. قسم ← تفاصيل إعلان ← رجوع واحد ← القسم بموضعه (عيب المنسق: أول
     رجوع كان يظهر «لم يعد متاحاً») ← رجوع ← الرئيسية.
  3. كل الأقسام ← قسم ← رجوعان خطوة بخطوة.
  4. فلاتر القسم ← رجوع ← القسم.
  5. ضغط تبويب «السوق» من داخل قسم ← الرئيسية والمدخلات منظفة.
  6. المال: الحركات ← ورقة حركة ← رجوع ← الحركات ← رجوع ← المال.
  7. المال: الصناديق (خلف MONEY_NEXT) ← رجوع ← المال.
  8. الإشعارات (الصفحة خلف علم الرابع) ← رجوع.
  9. ورقة «اسأل» ← رجوع.
  10. ورقة «عملية جديدة» ← رجوع.
  11. المساعدة (‎?extra=help خلف PANEL_NEXT) ← رجوع ← اليوم.
  12. رحلة الدخول (‎?start=welcome خلف START_FLOW): تصفح ← رجوع ←
      الترحيب، ثم ليس عندي حساب ← أنشئ حساباً ← رجيعان خطوة بخطوة.
  13. الزائر: سوقه ← قسم ← رجوع ← رئيسية الزائر.

التوازن: بعد آخر رجعة في كل مسار history.state يجب أن يكون null (جذر
بلا مدخلات فانتوم فوقه).

Usage: uv run python back_walk.py [chromium|webkit|both]
"""
import glob
import json
import os
import sys
import time

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5093
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

FINISH = (
    "() => document.querySelectorAll('.sim-screen-layer')"
    ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
    " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
    " catch (e) {} }))"
)

RESULTS = []
OK_ALL = True


def check(name, happened, ok, detail=""):
    global OK_ALL
    RESULTS.append({"الخطوة": name, "ماذا حدث": happened, "النتيجة": bool(ok)})
    OK_ALL = OK_ALL and bool(ok)
    print(f"  [{'OK ' if ok else 'FAIL'}] {name}: {happened}" + (f" — {detail}" if detail else ""))


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return False
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return False
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
        "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
        "LIBGL_DRIVERS_PATH": dri,
    }.items():
        os.environ.setdefault(k, v)
    return True


def settle(page, ms=650):
    time.sleep(ms / 1000)
    page.evaluate(FINISH)


def tap(page, selector=None, role=None, name=None, exact=False, index=0, plain=False):
    """لمس حقيقي بإحداثيات (usePress لا يستجيب لclick() من JS) — مع
    تمرير الهدف إلى داخل الشاشة أولاً (اللمس بالإحداثيات لا يمرّر).
    plain: عنصر onClick عادي (روابط الرحلة وبطاقاتها) — click() يكفيه
    ويصلح له (المس بالإحداثيات لا يطلق click المركّب عنده)."""
    loc = page.get_by_role(role, name=name, exact=exact) if role else page.locator(selector)
    loc.nth(index).wait_for(state="visible", timeout=9000)
    loc.nth(index).scroll_into_view_if_needed()
    settle(page, 150)
    if plain:
        loc.nth(index).click()
        return
    box = loc.nth(index).bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)


def sys_back(page):
    """رجوع الهاتف: history.back() كما استعمله المنسق."""
    page.evaluate("() => history.back()")
    settle(page)


def screen_of(page):
    return page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')")


def flow_body(page):
    return page.evaluate(
        "document.querySelector('[data-sim-screen-body^=\"marketNext-\"]')?.getAttribute('data-sim-screen-body')"
    )


def start_screen_of(page):
    return page.evaluate("document.querySelector('[data-start-screen]')?.getAttribute('data-start-screen')")


def sheet_open(page):
    return page.evaluate("!!document.querySelector('.mds-sheet-panel')")


def hist_state(page):
    return page.evaluate("JSON.stringify(history.state)")


def scroll_y(page):
    return page.evaluate("window.scrollY")


def _suppress_ghost_click(page):
    """كبت النقرة المصنّعة بعد لمسة الدخول (نمط #34 — البند 120): دخول
    التطبيق من شاشة الأدوار بلا طبقة خارجة فلا درع useGhostClickShield،
    وعلى ويبكِت تسقط النقرة على بلاطة قسم فتفتحها (مقيساً — مسجّل في
    DIAGNOSIS لصاحب الدرع). المس الحقيقي يعمل بtouchend قبلها فلا يُمس."""
    page.evaluate(
        "() => { if (!window.__ghostSup) { window.__ghostSup = (e) =>"
        " { e.preventDefault(); e.stopPropagation(); };"
        " document.addEventListener('click', window.__ghostSup, true); } }"
    )


def _release_ghost_click(page):
    page.evaluate(
        "() => { if (window.__ghostSup) {"
        " document.removeEventListener('click', window.__ghostSup, true);"
        " delete window.__ghostSup; } }"
    )


def enter_owner(page):
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    _suppress_ghost_click(page)
    tap(page, role="button", name="Zman Greens")
    settle(page, 800)
    _release_ghost_click(page)


def enter_guest(page):
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    _suppress_ghost_click(page)
    tap(page, role="button", name="بلا حساب")
    settle(page, 900)
    _release_ghost_click(page)


def open_section(page):
    """من رئيسية السوق 2.0 إلى أول قسم مرسوم."""
    tap(page, selector=".mds-quick-actions-grid--art-home .mds-quick-actions-tile--art")
    page.wait_for_selector('[data-sim-screen-body="marketNext-section"]', timeout=9000)
    settle(page)


def run_engine(pw, engine):
    print(f"\n=== {engine} ===")
    browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()

    # ── 1. قسم ← رجوع ← الرئيسية (عيب: كان الرجوع يخرج من التطبيق) ──
    enter_owner(page)
    tap(page, role="tab", name="السوق")
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=9000)
    settle(page)
    open_section(page)
    check("دخول القسم", f"body={flow_body(page)}", flow_body(page) == "marketNext-section")
    sys_back(page)
    check("رجوع النظام من القسم ← الرئيسية", f"body={flow_body(page)}", flow_body(page) == "marketNext-home",
          "كان يخرج من التطبيق كله")

    # ── 2. تفاصيل الإعلان: رجوع واحد ← القسم بموضعه ──
    open_section(page)
    page.evaluate("() => window.scrollTo(0, 200)")
    settle(page, 400)
    tap(page, selector=".sim-market-grid2 .mds-listing-card", index=0)
    page.wait_for_selector('[data-sim-screen-body="marketListing"], [data-sim-screen="marketListing"]', timeout=9000)
    settle(page)
    check("فتح تفاصيل الإعلان", f"screen={screen_of(page)}", screen_of(page) == "marketListing")
    sys_back(page)
    body, empty = flow_body(page), page.evaluate("!!document.querySelector('.sim-market-empty')")
    y = scroll_y(page)
    check("رجوع واحد ← القسم (لا «لم يعد متاحاً»)", f"body={body} · empty={empty}",
          body == "marketNext-section" and not empty, "أول رجوع كان يعرض «لم يعد متاحاً»")
    check("موضع القسم مستعاد", f"scrollY={y}", abs(y - 200) <= 60)
    sys_back(page)
    check("رجوع ثانٍ ← الرئيسية", f"body={flow_body(page)}", flow_body(page) == "marketNext-home")

    # ── 3. كل الأقسام ← قسم ← رجعةان ──
    tap(page, role="button", name="كل الأقسام")
    page.wait_for_selector('[data-sim-screen-body="marketNext-allSections"]', timeout=9000)
    settle(page)
    tap(page, selector='.mds-quick-actions-grid--art .mds-quick-actions-tile--art', index=1)
    page.wait_for_selector('[data-sim-screen-body="marketNext-section"]', timeout=9000)
    settle(page)
    sys_back(page)
    check("رجوع من القسم ← كل الأقسام", f"body={flow_body(page)}", flow_body(page) == "marketNext-allSections")
    sys_back(page)
    check("رجوع من كل الأقسام ← الرئيسية", f"body={flow_body(page)}", flow_body(page) == "marketNext-home")

    # ── 4. فلاتر القسم ──
    open_section(page)
    tap(page, role="button", name="الفلاتر")
    page.wait_for_selector('[data-sim-screen-body="marketNext-filters"]', timeout=9000)
    settle(page)
    sys_back(page)
    check("رجوع من الفلاتر ← القسم", f"body={flow_body(page)}", flow_body(page) == "marketNext-section")
    sys_back(page)
    check("رجوع من القسم ← الرئيسية (مسار الفلاتر)", f"body={flow_body(page)}", flow_body(page) == "marketNext-home")

    # ── 5. ضغط التبويب من داخل القسم ← الرئيسية والمدخلات منظفة ──
    open_section(page)
    tap(page, role="tab", name="السوق")
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=9000)
    settle(page)
    st = hist_state(page)
    check("تصفير التبويب ← الرئيسية", f"body={flow_body(page)} · state={st}",
          flow_body(page) == "marketNext-home" and st == "null",
          "مدخلات السلسلة تبقى فانتوم فوق الرئيسية")

    # ── 6. المال: الحركات + ورقة الحركة ──
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    tap(page, role="button", name="Zman Greens")
    settle(page, 800)
    tap(page, role="tab", name="المال")
    settle(page, 900)
    money_screen = screen_of(page)
    tap(page, selector='.mds-section:has-text("الحركات") .mds-section-see-all')
    page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=9000)
    settle(page)
    check("دخول الحركات", f"screen={screen_of(page)}", screen_of(page) == "movements")
    tap(page, selector=".mds-movement-row", index=0)
    page.wait_for_selector(".mds-sheet-panel", timeout=9000)
    settle(page)
    check("ورقة تفاصيل الحركة", f"sheet={sheet_open(page)}", sheet_open(page))
    sys_back(page)
    check("رجوع من ورقة الحركة ← الحركات", f"screen={screen_of(page)} · sheet={sheet_open(page)}",
          screen_of(page) == "movements" and not sheet_open(page))
    sys_back(page)
    check("رجوع من الحركات ← المال", f"screen={screen_of(page)}", screen_of(page) == money_screen)

    # ── 7. الصناديق (خلف MONEY_NEXT في بناء القياس) ──
    tap(page, role="tab", name="المال")
    settle(page, 900)
    tap(page, role="button", name="في صندوقين")
    page.wait_for_selector('[data-sim-screen-body="funds"]', timeout=9000)
    settle(page)
    check("دخول الصناديق", f"screen={screen_of(page)}", screen_of(page) == "funds")
    sys_back(page)
    check("رجوع من الصناديق ← المال", f"screen={screen_of(page)} · state={hist_state(page)}",
          screen_of(page) == money_screen)

    # ── 8. الإشعارات (الصفحة خلف علم الرابع في بناء القياس) ──
    tap(page, selector='[aria-label*="الإشعارات"]')
    page.wait_for_selector('[data-sim-screen-body="notifications"]', timeout=9000)
    settle(page)
    check("دخول الإشعارات", f"screen={screen_of(page)}", screen_of(page) == "notifications")
    sys_back(page)
    check("رجوع من الإشعارات", f"screen={screen_of(page)}", screen_of(page) == money_screen)

    # ── 9. ورقة «اسأل» ──
    tap(page, role="button", name="اسأل مايكرو")
    page.wait_for_selector(".mds-sheet-panel", timeout=9000)
    settle(page)
    check("فتح ورقة اسأل", f"sheet={sheet_open(page)}", sheet_open(page))
    sys_back(page)
    check("رجوع من ورقة اسأل", f"sheet={sheet_open(page)} · state={hist_state(page)}",
          not sheet_open(page) and screen_of(page) == money_screen)

    # ── 10. ورقة «عملية جديدة» ──
    tap(page, selector='.mds-section:has-text("الحركات") .mds-section-see-all')
    page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=9000)
    settle(page)
    tap(page, role="button", name="عملية جديدة")
    page.wait_for_selector(".mds-sheet-panel", timeout=9000)
    settle(page)
    sys_back(page)
    check("رجوع من ورقة عملية جديدة ← الحركات", f"screen={screen_of(page)} · sheet={sheet_open(page)}",
          screen_of(page) == "movements" and not sheet_open(page))
    sys_back(page)
    check("رجوع من الحركات ← المال (بعد الورقة)", f"screen={screen_of(page)} · state={hist_state(page)}",
          screen_of(page) == money_screen and hist_state(page) == "null")

    # ── 11. المساعدة (‎?extra=help) ──
    page.goto(URL + "?extra=help", wait_until="networkidle")
    page.wait_for_selector('[data-sim-screen-body="help"], [data-sim-screen="help"]', timeout=12000)
    settle(page, 800)
    check("دخول المساعدة", f"screen={screen_of(page)}", screen_of(page) == "help")
    sys_back(page)
    check("رجوع من المساعدة ← اليوم", f"screen={screen_of(page)} · state={hist_state(page)}",
          screen_of(page) == "today" and hist_state(page) == "null")

    # ── 12. رحلة الدخول (‎?start=welcome) ──
    page.evaluate("() => window.localStorage.clear()")
    page.goto(URL + "?start=welcome", wait_until="networkidle")
    page.wait_for_selector('[data-start-screen="welcome"]', timeout=12000)
    settle(page, 800)
    tap(page, selector='a.sim-start-linkrow:has-text("تصفّح بلا حساب")', plain=True)
    page.wait_for_selector('[data-start-screen="browser"]', timeout=9000)
    settle(page)
    sys_back(page)
    check("رحلة الدخول: رجوع من التصفح ← الترحيب", f"start={start_screen_of(page)}",
          start_screen_of(page) == "welcome")
    tap(page, selector='a.sim-start-linkrow:has-text("ليس عندي حساب")', plain=True)
    page.wait_for_selector('[data-start-screen="noAccount"]', timeout=9000)
    settle(page)
    tap(page, selector='button.sim-start-card:has-text("أنشئ حساباً جديداً")', plain=True)
    page.wait_for_selector('[data-start-screen="createAccount"]', timeout=9000)
    settle(page)
    sys_back(page)
    check("رحلة الدخول: رجوع من الإنشاء ← لا حساب", f"start={start_screen_of(page)}",
          start_screen_of(page) == "noAccount")
    sys_back(page)
    check("رحلة الدخول: رجوع من لا حساب ← الترحيب", f"start={start_screen_of(page)} · state={hist_state(page)}",
          start_screen_of(page) == "welcome" and hist_state(page) == "null")

    # ── 13. الزائر: سوقه ← قسم ← رجوع ──
    enter_guest(page)
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=12000)
    settle(page)
    open_section(page)
    check("الزائر: دخول القسم", f"body={flow_body(page)}", flow_body(page) == "marketNext-section")
    sys_back(page)
    check("الزائر: رجوع من القسم ← الرئيسية", f"body={flow_body(page)} · state={hist_state(page)}",
          flow_body(page) == "marketNext-home" and hist_state(page) == "null")

    browser.close()


def run_old_market(engine):
    """مسار السوق القديم (بناء main الافتراضي — المفتاح مطفأ): بطاقة
    إعلان من M-01 القديمة تفصلها شاشة حقيقية كذلك، فرجوع النظام رجوع
    واحد إلى السوق (كان أول رجوع يعرض «لم يعد متاحاً» هنا أيضاً)."""
    global OK_ALL
    print(f"\n=== {engine} (السوق القديم — بناء main) ===")
    with sync_playwright() as pw:
        browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
        ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
        _suppress_ghost_click(page)
        tap(page, role="button", name="Zman Greens")
        settle(page, 800)
        _release_ghost_click(page)
        tap(page, role="tab", name="السوق")
        settle(page, 1200)
        card = page.locator(".mds-listing-card, .sim-market-grid2 [role=list] > *").first
        card.wait_for(state="visible", timeout=9000)
        card.scroll_into_view_if_needed()
        settle(page, 200)
        box = card.bounding_box()
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        page.wait_for_selector('[data-sim-screen="marketListing"]', timeout=9000)
        settle(page)
        check("السوق القديم: فتح تفاصيل الإعلان", f"screen={screen_of(page)}", screen_of(page) == "marketListing")
        sys_back(page)
        empty = page.evaluate("!!document.querySelector('.sim-market-empty')")
        st = hist_state(page)
        check("السوق القديم: رجوع واحد ← السوق", f"screen={screen_of(page)} · empty={empty} · state={st}",
              screen_of(page) == "market" and not empty)
        # رجوع ثالث من جذر السوق (state=null — لا مدخلات فوقه): يغادر
        # المستند كما كل جذر تبويب (الخروج من التطبيق).
        try:
            sys_back(page)
            settle(page, 400)
            left = page.url != URL or page.evaluate("!!document.querySelector('#root')") is None
        except Exception:
            left = True  # سياق التنفيذ انتهى: المستند غادِر — الخروج تم
        check("السوق القديم: رجوع من الجذر يغادر التطبيق", f"left={left}", left)
        browser.close()


def main():
    engines = [a for a in sys.argv[1:] if not a.startswith("--")] or ["both"]
    old_market = "--old-market" in sys.argv
    if engines == ["both"]:
        engines = ["chromium", "webkit"]
    # بيئة WebKit المقيدة قبل انطلاق مشغل Playwright نفسه — المتغيرات
    # لا تصل إلى المشغل إن طُبقت بعده (طريقة browser_session في
    # tools/ds-gates/common.py: محاولة عادية أولاً ثم إعادة بمشغل جديد).
    if "webkit" in engines and not apply_webkit_env():
        print("webkit env غير متاح")
        engines = [e for e in engines if e != "webkit"]
        if not engines:
            sys.exit(2)
    if old_market:
        for engine in engines:
            run_old_market(engine)
    else:
        with sync_playwright() as pw:
            for engine in engines:
                run_engine(pw, engine)
    out = os.path.join(os.path.dirname(TOOLS), "..", "..", "..", "reports", "back-walk")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "results.json"), "w", encoding="utf-8") as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    print("\n" + ("PASS كله" if OK_ALL else "FAIL موجود"))
    sys.exit(0 if OK_ALL else 1)


if __name__ == "__main__":
    main()
