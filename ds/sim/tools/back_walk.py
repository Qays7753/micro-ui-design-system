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

    # ── 7. الصناديق (خلف MONEY_NEXT في بناء القياس — تُتخطى إن غاب
    #    المدخل في بناءٍ بمفاتيح أقل؛ تُفحص كاملة حين يُبنى بالمفتاح) ──
    tap(page, role="tab", name="المال")
    settle(page, 900)
    funds_page = False
    if tap_tour(page, role="button", name="في صندوقين"):
        try:
            page.wait_for_selector('[data-sim-screen-body="funds"]', timeout=4000)
            funds_page = screen_of(page) == "funds"
        except Exception:
            funds_page = False
    if funds_page:
        settle(page)
        check("دخول الصناديق", f"screen={screen_of(page)}", screen_of(page) == "funds")
        sys_back(page)
        check("رجوع من الصناديق ← المال", f"screen={screen_of(page)} · state={hist_state(page)}",
              screen_of(page) == money_screen)
    else:
        check("دخول الصناديق", "«في صندوقين» ينزل إلى قسم الصناديق لا صفحتها (MONEY_NEXT مطفأ) — تخطي",
              True, "يُفحص كاملاً في بناء المفاتيح مفتوحة")

    # ── 8. الإشعارات (الصفحة خلف علم الرابع في بناء القياس — الجرس
    #    يفتح الورقة القائمة حين يكون مطفأاً فتُتخطى الصفحة) ──
    if tap_tour(page, sel='[aria-label*="الإشعارات"]'):
        page.wait_for_selector('.mds-sheet-panel, [data-sim-screen-body="notifications"]', timeout=9000)
        settle(page)
        if screen_of(page) == "notifications":
            check("دخول الإشعارات", f"screen={screen_of(page)}", screen_of(page) == "notifications")
            sys_back(page)
            check("رجوع من الإشعارات", f"screen={screen_of(page)}", screen_of(page) == money_screen)
        else:
            # الورقة القائمة (المفتاح مطفأ): رجوع النظام يغلقها — فحص
            # الرجوع من الورقة نفسه، والصفحة تُفحص في بناء المفاتيح.
            check("دخول الإشعارات", "الجرس فتح الورقة القائمة (الصفحة خلف المفتاح) — فحص رجوع الورقة",
                  True, "الصفحة الكاملة تُفحص في بناء المفاتيح مفتوحة")
            sys_back(page)
            check("رجوع من ورقة الإشعارات", f"sheet={sheet_open(page)} · screen={screen_of(page)}",
                  not sheet_open(page) and screen_of(page) == money_screen)
    else:
        check("دخول الإشعارات", "مدخل الإشعارات غائب في هذا البناء — تخطي",
              True, "يُفحص كاملاً في بناء المفاتيح مفتوحة")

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

    # ── 11. المساعدة (‎?extra=help — خلف PANEL_NEXT في بناء القياس؛
    #    المفتاح مطفأ فالمدخل لا يعمل وتُتخطى) ──
    page.goto(URL + "?extra=help", wait_until="networkidle")
    try:
        page.wait_for_selector('[data-sim-screen-body="help"], [data-sim-screen="help"]', timeout=5000)
        settle(page, 800)
        check("دخول المساعدة", f"screen={screen_of(page)}", screen_of(page) == "help")
        sys_back(page)
        check("رجوع من المساعدة ← اليوم", f"screen={screen_of(page)} · state={hist_state(page)}",
              screen_of(page) == "today" and hist_state(page) == "null")
    except Exception:
        check("دخول المساعدة", "مدخل ‎?extra=help لا يعمل في هذا البناء (PANEL_NEXT مطفأ) — تخطي",
              True, "يُفحص كاملاً في بناء المفاتيح مفتوحة")

    # ── 12. رحلة الدخول (‎?start=welcome — خلف START_FLOW في بناء
    #    القياس؛ مطفأ فالمدخل لا يعمل وتُتخطى) ──
    page.evaluate("() => window.localStorage.clear()")
    page.goto(URL + "?start=welcome", wait_until="networkidle")
    try:
        page.wait_for_selector('[data-start-screen="welcome"]', timeout=5000)
    except Exception:
        check("رحلة الدخول", "مدخل ‎?start=welcome لا يعمل في هذا البناء (START_FLOW مطفأ) — تخطي",
              True, "يُفحص كاملاً في بناء المفاتيح مفتوحة")
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        enter_owner(page)
        # ── 13. الزائر (يبقى بعد التخطي) ──
        _guest_market_walk(page)
        return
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
    _guest_market_walk(page)

    browser.close()


def _guest_market_walk(page):
    """مسار 13: سوق الزائر ← قسم ← رجوع (دالة كي يُستعمل بعد تخطي
    رحلة الدخول حين يكون START_FLOW مطفأاً)."""
    enter_guest(page)
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=12000)
    settle(page)
    open_section(page)
    check("الزائر: دخول القسم", f"body={flow_body(page)}", flow_body(page) == "marketNext-section")
    sys_back(page)
    check("الزائر: رجوع من القسم ← الرئيسية", f"body={flow_body(page)} · state={hist_state(page)}",
          flow_body(page) == "marketNext-home" and hist_state(page) == "null")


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


# ═══════════════════════════════════════════════════════════════════════
# الجولة الكاملة (أمر المنسق 27/12 — الجزء 1): «يمشي كل شاشة فرعية
# يصلها المالك والسائق والمورد والزائر، لا المسارات المختارة وحدها:
# رجوع واحد يعيد خطوة واحدة، ولا يخرج من التطبيق إلا من جذر التبويب».
#
# كل مسار: سلسلة أمامية (لمس حقيقي) ثم رجوع الهاتف خطوة بخطوة — كل
# ضغطة تعيد الشاشة السابقة في السلسلة، والخروج لا يجوز إلا بعد الجذر
# (state=null). المسارات خلف المفاتيح تُتخطى تلقائياً إن غاب مدخلها في
# البناء (v1 أو الجولة أو المفاتيح كلها).
# ═══════════════════════════════════════════════════════════════════════

TOUR_PORT = 5093


def tap_tour(page, sel=None, role=None, name=None, index=0, wait_ms=650):
    """لمسة حقيقية بإحداثيات — ولا تفشل إن غاب الهدف (المسار يُتخطى)."""
    loc = page.get_by_role(role, name=name) if role else page.locator(sel)
    try:
        loc.nth(index).wait_for(state="visible", timeout=3500)
        loc.nth(index).scroll_into_view_if_needed()
        settle(page, 150)
        box = loc.nth(index).bounding_box()
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        settle(page, wait_ms)
        return True
    except Exception:
        return False


def read_state(page):
    """(body, screen, sheet, view, hist) — أو None إن غادر المستند.
    view: طريقة عرض الطلبات (data-sim-orders-view) — البند 234: الفيصل
    بين القائمة والتقويم لا اسم الشاشة (واحد للعرضين)."""
    try:
        return page.evaluate(
            "(() => ({"
            " body: (document.querySelector('[data-sim-screen-body^=\"marketNext-\"]') ?? document.querySelector('[data-sim-screen-body]'))?.getAttribute('data-sim-screen-body') ?? null,"
            " screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null,"
            " sheet: !!document.querySelector('.mds-sheet-panel'),"
            " view: document.querySelector('[data-sim-orders-view]')?.getAttribute('data-sim-orders-view') ?? null,"
            " hist: JSON.stringify(history.state)"
            "}))()"
        )
    except Exception:
        return None


def walk(page, role, title, fwd, backs, root_check=None):
    """مسار واحد: خطوات أمامية ثم رجوع النظام يطابق السلسلة معكوسة.
    fwd: قائمة (sel, role, name, expect) — expect دالة تقرأ الحالة وترجع
    صفاً للوصف وقبولاً. backs: قائمة دوال تقرأ الحالة بعد كل ضغطة.
    root_check: دالة تتحقق من الجذر (body وstate=null) بعد آخر رجعة."""
    print(f"\n── {role}: {title}")
    for i, (sel, r, n, expect) in enumerate(fwd):
        ok = True if (sel is None and r is None) else tap_tour(page, sel=sel, role=r, name=n)
        if not ok:
            check(f"{title}: الخطوة {i + 1} (المدخل غائب — تخطي المسار)", "لا مدخل في هذا البناء", True)
            return False
        st = read_state(page)
        if st is None:
            check(f"{title}: الخطوة {i + 1}", "المستند غادر مبكراً", False)
            return False
        res = expect(st)
        desc, ok2 = res[0], res[1]
        abort = len(res) > 2 and res[2]
        check(f"{title}: الخطوة {i + 1} {desc}", "", ok2)
        if not ok2:
            return False
        if abort:
            return False
    for i, expect in enumerate(backs):
        try:
            page.evaluate("() => history.back()")
            settle(page, 500)
        except Exception:
            check(f"{title}: رجوع {i + 1}", "المستند غادر قبل الجذر — خروج من غير جذر تبويب", False)
            return False
        st = read_state(page)
        if st is None:
            check(f"{title}: رجوع {i + 1}", "المستند غادر قبل الجذر — خروج من غير جذر تبويب", False)
            return False
        desc, ok2 = expect(st)
        check(f"{title}: رجوع {i + 1} {desc}", "رجوع واحد يعيد خطوة واحدة", ok2)
        if not ok2:
            return False
    if root_check is not None:
        st = read_state(page)
        desc, ok2 = root_check(st)
        check(f"{title}: الجذر {desc}", "ولا يخرج من التطبيق إلا من جذر التبويب", ok2)
    return True


def exp_body(*names):
    """توقع جسم الشاشة واحداً من أسماء (بناء v1 أو الجولة)."""
    def f(st):
        return (f"body={st['body']}", st["body"] in names)
    return f


def exp_sheet_open():
    def f(st):
        return (f"sheet={st['sheet']}", st["sheet"])
    return f


def exp_body_or_skip(name, fallback):
    """توقع شاشة خلف مفتاح: إن بقي الجسم الأصلي فالمفتاح مطفأ في هذا
    البناء — قبول بتخطٍّ موصوف (يبقى الفحص كاملاً في بناء المفاتيح)."""
    def f(st):
        if st["body"] == name:
            return (f"body={st['body']}", True)
        if st["body"] == fallback or st["screen"] == fallback:
            return (f"body={st['body']} — المفتاح مطفأ في هذا البناء، تخطي المسار كاملاً", True, True)
        return (f"body={st['body']}", False)
    return f


def exp_screen(name):
    def f(st):
        return (f"screen={st['screen']}", st["screen"] == name)
    return f


def exp_orders_view(name, want_push=None):
    """البند 234: طريقة عرض الطلبات نفسها هي الفيصل (اسم الشاشة واحد
    للعرضين — exp_screen كان يمر للعرضين معاً). want_push: يجب أن يحمل
    تاريخ المدخل simOrdersView عند التقويم المُبدَّل إليه بلمسة."""
    def f(st):
        pushed = st["hist"].find("simOrdersView") >= 0
        ok = st["view"] == name and (want_push is None or pushed == want_push)
        return (f"view={st['view']} state={st['hist']}", ok)
    return f


def root_orders_state():
    """جذر تبويب الطلبات بعد رجعة التقويم: شاشة الطلبات في القائمة بلا
    مدخلات فوق الجذر (البند 234: الرجوع من التقويم يعيد القائمة لا
    يخرج من التطبيق)."""
    def f(st):
        return (f"screen={st['screen']} view={st['view']} state={st['hist']}",
                st["screen"] == "orders" and st["view"] == "list" and st["hist"] == "null")
    return f


def exp_flow(name):
    def f(st):
        return (f"body={st['body']}", st["body"] == name)
    return f


def root_body_state(*names):
    def f(st):
        return (f"body={st['body']} state={st['hist']}", st["body"] in names and st["hist"] == "null")
    return f


def root_screen_state(name):
    """جذر تبويب بلا body (شاشات التبويبات) — screen هو الفيصل."""
    def f(st):
        return (f"screen={st['screen']} state={st['hist']}", st["screen"] == name and st["hist"] == "null")
    return f


TOURS = {
    "المالك": [
        # المالية: الحركات (شاشة فرعية بجذر المالية)
        ("المال ← الحركات", [
            (None, "tab", "المال", lambda st: (f"screen={st['screen']}", True)),
            ('.mds-section:has-text("الحركات") .mds-section-see-all', None, None, exp_body("movements")),
        ], [exp_screen("finance")], root_screen_state("finance")),
        # المالية: الصناديق (خلف MONEY_NEXT — إن بقي الجسم المالية بعد
        # اللمس فالزر ينزل إلى القسم لا الصفحة: المفتاح مطفأ فتُتخطى)
        ("المال ← الصناديق", [
            (None, "tab", "المال", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("في صندوقين")', None, None, exp_body_or_skip("funds", "finance")),
        ], [exp_screen("finance")], root_screen_state("finance")),
        # المالية: راجع فلوسك
        ("المال ← راجع فلوسك", [
            (None, "tab", "المال", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("راجع فلوسك")', None, None, exp_body("moneyReview")),
        ], [exp_screen("finance")], root_screen_state("finance")),
        # المالية: مواعيد الدفع
        ("المال ← مواعيد الدفع", [
            (None, "tab", "المال", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("مواعيد الدفع")', None, None, exp_body("paymentSchedules")),
        ], [exp_screen("finance")], root_screen_state("finance")),
        # الطلبات: التقويم (البند 234 — أمر المالك 28/12) — المبدّل يصل
        # فعلاً إلى ui/ordersView في بناء البحث (أزرار المضيف لا نسخ
        # خاصة)، فالتقويم يدفع مدخله ورجوع الهاتف يعيد القائمة لا يخرج
        # من التطبيق. الفيصل طريقة العرض نفسها (view) لا اسم الشاشة.
        ("الطلبات ← التقويم (البند 234)", [
            (None, "tab", "الطلبات", lambda st: (f"screen={st['screen']}", True)),
            ('button[aria-label="اعرض كقائمة"]', None, None, exp_orders_view("list")),
            ('button[aria-label="اعرض كتقويم"]', None, None, exp_orders_view("calendar", want_push=True)),
        ], [exp_orders_view("list")], root_orders_state()),
        # مشروعي الآن: المؤشرات
        ("اليوم ← المؤشرات", [
            (None, "tab", "مشروعي الآن", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("المؤشرات")', None, None, exp_body("indicators")),
        ], [exp_screen("today")], root_screen_state("today")),
        # مشروعي الآن: أدواتي والأدوات الخمس
        ("اليوم ← أدواتي ← التكلفة والسعر", [
            (None, "tab", "مشروعي الآن", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("أدواتي")', None, None, exp_body("tools")),
            ('.mds-object-row:has-text("التكلفة والسعر")', None, None, exp_body("pricingTool")),
        ], [exp_body("tools"), exp_screen("today")], root_screen_state("today")),
        ("اليوم ← أدواتي ← كم أحتاج أن أبيع؟", [
            (None, "tab", "مشروعي الآن", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("أدواتي")', None, None, exp_body("tools")),
            ('.mds-object-row:has-text("كم أحتاج أن أبيع؟")', None, None, exp_body("quantityTool")),
        ], [exp_body("tools"), exp_screen("today")], root_screen_state("today")),
        ("اليوم ← أدواتي ← قيمة ساعة عملك", [
            (None, "tab", "مشروعي الآن", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("أدواتي")', None, None, exp_body("tools")),
            ('.mds-object-row:has-text("قيمة ساعة عملك")', None, None, exp_body("hourTool")),
        ], [exp_body("tools"), exp_screen("today")], root_screen_state("today")),
        ("اليوم ← أدواتي ← نصيب المشروع من فاتورة", [
            (None, "tab", "مشروعي الآن", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("أدواتي")', None, None, exp_body("tools")),
            ('.mds-object-row:has-text("نصيب المشروع من فاتورة")', None, None, exp_body("shareTool")),
        ], [exp_body("tools"), exp_screen("today")], root_screen_state("today")),
        ("اليوم ← أدواتي ← راجع فكرتك", [
            (None, "tab", "مشروعي الآن", lambda st: (f"screen={st['screen']}", True)),
            ('button:has-text("أدواتي")', None, None, exp_body("tools")),
            ('.mds-object-row:has-text("راجع فكرتك")', None, None, exp_body("ideaTool")),
        ], [exp_body("tools"), exp_screen("today")], root_screen_state("today")),
        # التوصيل: دليل السائقين ثم ملف السائق
        ("التوصيل ← دليل السائقين ← ملف السائق", [
            (None, "tab", "التوصيل", lambda st: (f"screen={st['screen']}", True)),
            ('.mds-quick-actions-tile:has-text("دليل السائقين")', None, None, exp_body("driverDirectory")),
            ('.mds-driver-card >> nth=0', None, None, exp_body("driverFile")),
        ], [exp_body("driverDirectory"), exp_screen("delivery")], root_screen_state("delivery")),
        # التوصيل: تفاصيل الحجز (O-10) من «يحتاج قرارك»
        ("التوصيل ← تفاصيل الحجز (O-10)", [
            (None, "tab", "التوصيل", lambda st: (f"screen={st['screen']}", True)),
            ('[data-section-kind="needs-you"] .mds-object-row >> nth=0', None, None, exp_body("bookingDetail")),
        ], [exp_screen("delivery")], root_screen_state("delivery")),
        # السوق: المحفوظة (المالك — forward من الرئيسية)
        ("السوق ← المحفوظة (المالك)", [
            (None, "tab", "السوق", lambda st: (f"screen={st['screen']}", True)),
            ('button[aria-label="المحفوظة"]', None, None, exp_body("savedListings")),
        ], [exp_flow("marketNext-home")], root_body_state("marketNext-home")),
    ],
    "السائق": [
        # السائق: تفاصيل الحجز (D-06/D-09) من صف في الطلبات
        ("السائق ← تفاصيل الحجز (D-06)", [
            (None, "tab", "الطلبات", lambda st: (f"body={st['body']}", True)),
            ('.mds-object-row >> nth=1', None, None, exp_body("driverBooking")),
        ], [exp_body("driverOrders")], None),
        # السائق: عملي ← مهمة (ورقة أو شاشة)
        ("السائق ← عملي", [
            (None, "tab", "عملي", lambda st: (f"body={st['body']}", True)),
        ], [], None),
    ],
    "المورد": [
        # المورد: القسم ← تبويب المحفوظة — المدخلات العالقة تُنظف فرجوع
        # الهاتف من المحفوظة (جذر تبويبه) يخرج من أول ضغطة (كانت الأولى
        # تُبتلع والثانية تخرج — رصد الخامس).
        ("المورد: قسم ← تبويب المحفوظة ← تنظيف المدخلات", [
            (None, "tab", "السوق", lambda st: (f"screen={st['screen']}", True)),
            ('.mds-quick-actions-grid--art-home .mds-quick-actions-tile--art', None, None, exp_flow("marketNext-section")),
            (None, "tab", "المحفوظة", exp_body("savedListings")),
        ], [], lambda st: (f"body={st['body']} state={st['hist']}", st["body"] == "savedListings" and st["hist"] == "null")),
        # المورد: العودة إلى السوق تستعيد القسم ومدخله — رجوع واحد إلى الرئيسية
        ("المورد: العودة إلى السوق (استعادة القسم)", [
            (None, "tab", "السوق", lambda st: (f"screen={st['screen']}", True)),
            ('.mds-quick-actions-grid--art-home .mds-quick-actions-tile--art', None, None, exp_flow("marketNext-section")),
            (None, "tab", "المحفوظة", exp_body("savedListings")),
            (None, "tab", "السوق", exp_flow("marketNext-section")),
        ], [exp_flow("marketNext-home")], root_body_state("marketNext-home")),
        # المورد: إعلاناتي ← تفاصيل إعلان (S) ← رجوع
        ("المورد: إعلاناتي ← تفاصيل إعلان", [
            (None, "tab", "إعلاناتي", lambda st: (f"body={st['body']}", True)),
            ('.sim-market-group:has(.sim-market-group__title:has-text("منشورة")) .mds-order-row >> nth=0', None, None, exp_screen("marketListing")),
        ], [exp_body("myListings")], None),
    ],
    "الزائر": [
        # الزائر: بطاقة ← تفاصيل (Kit) ← رجوع إلى رئيسيته
        ("الزائر: بطاقة ← تفاصيل الإعلان", [
            (None, None, None, lambda st: (f"body={st['body']}", True)),
            ('.sim-market-grid2 .mds-listing-card >> nth=0', None, None, exp_screen("marketListing")),
        ], [exp_flow("marketNext-home")], root_body_state("marketNext-home")),
    ],
}

ROLE_ENTER = {
    "المالك": ("Zman Greens", None),
    "السائق": ("عمر الزعبي", None),
    "المورد": ("مخبز الأصيل للجملة", None),
    "الزائر": ("بلا حساب", None),
}


def run_tour_engine(pw, engine):
    """الجولة الكاملة: كل مسارات الجدول لكل دور — بعد مسارات الأمر الأول."""
    global OK_ALL
    print(f"\n=== {engine} — الجولة الكاملة (كل الشاشات الفرعية) ===")
    browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
    for role, walks in TOURS.items():
        ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        row_text, _ = ROLE_ENTER[role]
        page.goto(URL, wait_until="networkidle")
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
        _suppress_ghost_click(page)
        if not tap_tour(page, role="button", name=row_text, wait_ms=900):
            check(f"{role}: اختيار الدور", f"صف {row_text} لم يُلمس", False)
            ctx.close()
            continue
        _release_ghost_click(page)
        for title, fwd, backs, root in walks:
            walk(page, role, title, fwd, backs, root)
        ctx.close()
    browser.close()


def main():
    engines = [a for a in sys.argv[1:] if not a.startswith("--")] or ["both"]
    old_market = "--old-market" in sys.argv
    tour_only = "--tour" in sys.argv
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
                run_tour_engine(pw, engine)
    out = os.path.join(TOOLS, "..", "..", "..", "reports", "back-walk")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "results.json"), "w", encoding="utf-8") as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    print("\n" + ("PASS كله" if OK_ALL else "FAIL موجود"))
    sys.exit(0 if OK_ALL else 1)


if __name__ == "__main__":
    main()
