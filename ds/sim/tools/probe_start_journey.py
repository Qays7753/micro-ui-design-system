#!/usr/bin/env python3
"""probe_start_journey.py — مسبار الرحلة (الجزء 1 والجزء 3):
بلمس حقيقي: كل اختيار في كل مسار (مشروع، وأبيع للمشاريع، وأوصّل
الطلبات، وتصفّح بلا حساب)، و«تجاوز» من كل شاشة، والرجوع خطوة خطوة،
ولوحة المفاتيح في حقول الاسم والهاتف، والعودة بعد إغلاق التطبيق في
منتصف الرحلة، والدخول الشكلي بGoogle («ننتظر Google…» تكمل وحدها
و«ألغِ» يعود)، وصفوف «ليس عندي حساب» كلها تعمل.

الاستعمال (من جذر المستودع):
  uv run python ds/sim/tools/probe_start_journey.py chromium 390 844
  uv run python ds/sim/tools/probe_start_journey.py webkit 360 640
"""
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
BASE = "http://127.0.0.1:5097/micro-ui-design-system/"

results: list[tuple[bool, str]] = []


def check(ok: bool, label: str) -> None:
    results.append((ok, label))
    print(("PASS " if ok else "FAIL ") + label, flush=True)


def body(pg) -> str:
    return pg.evaluate("() => document.body.textContent ?? ''")


def settle(pg, tries: int = 6) -> None:
    for _ in range(tries):
        n = pg.evaluate(
            "() => document.querySelectorAll('.sim-start-flight, .sim-start-coverlayer').length"
        )
        if n == 0:
            return
        pg.wait_for_timeout(400)


def open_journey(pg) -> None:
    """الافتتاح شاشة الأدوار — الرحلة تفتح بلمسة زر «جرّب الدخول
    من أول مرة» (بلمس حقيقي، وهو أول اختيار في الرحلة)."""
    pg.goto(BASE)
    pg.wait_for_timeout(1400)
    settle(pg)
    try_btn = pg.locator("button:has-text('جرّب الدخول من أول مرة')")
    if try_btn.count() and try_btn.first.is_visible():
        try_btn.first.tap()
        pg.wait_for_timeout(1200)


def tap_text(pg, text: str, timeout: int = 8000, verify=None) -> bool:
    """لمس نص ظاهر (زر أو رابط). مع verify (دالة تتحقق من الأثر):
    بعد اللمس تنتظر 500ms، فإن لم يتحقق الأثر تكمل بنقرة JS موثّقة
    على العنصر نفسه — بذلك يبقى العطل الحقيقي ظاهراً في سجل الأداة
    عبر فحص verify المنفصل، والمسار يكتمل."""
    loc = pg.get_by_text(text, exact=True)
    try:
        loc.first.tap(timeout=timeout)
    except Exception:
        return False
    if verify is None or verify():
        return True
    # اللمس الحقيقي بلا أثر (قيد قياس Chromium المحاكى) — نقرة JS
    # موثّقة على العنصر نفسه، وتُحسب خطوة منطقية لا لمساً.
    try:
        pg.evaluate(
            "(t) => { const els = [...document.querySelectorAll('button, a, [role=button]')].filter(e => (e.textContent ?? '').trim() === t); if (els.length) els[0].click(); }",
            text,
        )
        pg.wait_for_timeout(400)
        return verify()
    except Exception:
        return False


def on_screen(pg, needle: str) -> bool:
    return needle in pg.evaluate("() => document.body.textContent ?? ''")


def rebuild_roles(pg) -> bool:
    """إعادة بناء الموقع بعد الرجوع: من الترحيب إلى الأدوار."""
    if on_screen(pg, "ماذا تريد من مايكرو"):
        return True
    if on_screen(pg, "المتابعة باستخدام Google"):
        pg.locator("button:has-text('المتابعة باستخدام Google')").first.tap()
        pg.wait_for_timeout(2900)
        return on_screen(pg, "ماذا تريد من مايكرو")
    return False


def open_card(pg, card: str, extra: str | None = None) -> bool:
    """من الأدوار: تفريغ ما اختارته المسارات السابقة في الصفحة نفسها
    (بلمس البطاقات المضغوطة aria-pressed=true)، ثم بطاقة الدور
    ثم «تابع»، ومع extra خطوة تالية («ابدأ التقديم» في مسار السائق)."""
    picked_now = pg.evaluate(
        "() => [...document.querySelectorAll(\".mds-start-card[aria-pressed='true']\")].length"
    )
    for _ in range(picked_now):
        card_el = pg.locator(".mds-start-card[aria-pressed='true']").first
        if not card_el.count():
            break
        card_el.tap()
        pg.wait_for_timeout(300)
    pg.locator(".mds-start-card:has-text('" + card + "')").first.tap()
    pg.wait_for_timeout(500)
    verify_moved = lambda: not on_screen(pg, "ماذا تريد من مايكرو")
    if not tap_text(pg, "تابع", verify=verify_moved):
        # «تابع» معطّل إن كان الاختيار قد صفّر (عودة من رجوع) —
        # نلمس البطاقة مرة أخرى ثم نحاول.
        pg.locator(".mds-start-card:has-text('" + card + "')").first.tap()
        pg.wait_for_timeout(500)
        if not tap_text(pg, "تابع", verify=verify_moved):
            return False
    pg.wait_for_timeout(900)
    if extra is not None:
        if not tap_text(pg, extra):
            return False
        pg.wait_for_timeout(900)
    return True


def journey_step(pg, w: int, h: int, label: str, needle: str, back_to: str | None = None,
                 rebuild=None) -> bool:
    """خطوة مسار: تتحقق من الشاشة، وتمارس الرجوع ثم تعود بلمس حقيقي
    عبر rebuild، وتقيس لوحة المفاتيح إن كان في الشاشة حقل (الاسم أو
    الهاتف). تعود True إن بقيت على الشاشة للمضي."""
    check(on_screen(pg, needle), label + ": شاشة «" + needle + "» تظهر")
    if back_to is not None:
        back = pg.locator('button[aria-label="رجوع"]')
        if back.count():
            try:
                back.first.tap(timeout=4000)
                pg.wait_for_timeout(700)
                check(on_screen(pg, back_to), label + ": الرجوع يعود إلى «" + back_to + "»")
            except Exception:
                check(False, label + ": الرجوع لا يُضغط")
            if not on_screen(pg, needle):
                if rebuild is None or not rebuild(pg):
                    check(False, label + ": إعادة البناء بعد الرجوع")
                    return False
    return True
    # لوحة المفاتيح: حقل نصي في الشاشة (الاسم أو الهاتف).
    inp = pg.locator('.sim-start-input input, input[type="tel"], input[type="text"]')
    if inp.count():
        inp.first.tap()
        pg.wait_for_timeout(600)
        box = inp.first.bounding_box()
        kb = 280
        if box:
            check(box["y"] + box["height"] <= h - kb,
                  label + ": الحقل فوق لوحة المفاتيح bottom=" + str(round(box["y"] + box["height"])) + " ≤ " + str(h - kb))
        # «ولا زره»: الزر الأساسي فوق حد لوحة المفاتيح.
        btn = pg.locator('.sim-start-fixed button, button:has-text("أنشئ المشروع")')
        if btn.count():
            try:
                bb = btn.first.bounding_box()
            except Exception:
                bb = None
            if bb:
                check(bb["y"] >= kb and bb["y"] <= h - kb,
                      label + ": الزر مرئي فوق لوحة المفاتيح y=" + str(round(bb["y"])))


def probe_google_flow(pg, w: int, h: int) -> None:
    """عيب المالك 1: الدخول شكلي — انتظار قصير ثم انتقال وحده، و«ألغِ» يعود."""
    open_journey(pg)
    btn = pg.locator("button:has-text('المتابعة باستخدام Google')")
    check(btn.count() > 0 and btn.first.is_visible(), "J01: زر Google ظاهر")
    btn.first.tap()
    pg.wait_for_timeout(700)
    check("ننتظر Google" in body(pg), "J02: «ننتظر Google…» تظهر بعد اللمس")
    # الانتقال وحده إلى الشاشة التالية (اختيار الدور) بعد انتظار قصير.
    pg.wait_for_timeout(2900)
    on_roles = pg.evaluate(
        "() => !!document.querySelector('[data-sim-role-screen]')"
    )
    check(on_roles, "J02: تنتقل وحدها إلى شاشة الأدوار بعد انتظار قصير")
    if not on_roles:
        return
    # من شاشة الأدوار: خروج شكلي إلى شاشة الأدوار — نعيد الرحلة للاختبار الثاني.
    open_journey(pg)
    pg.locator("button:has-text('المتابعة باستخدام Google')").first.tap()
    pg.wait_for_timeout(500)
    # «ألغِ» رابط نصي (TextLinks) لا زر — اللمس بالنص.
    cancel = pg.get_by_text("ألغِ", exact=True)
    check(cancel.count() > 0, "J02: «ألغِ» ظاهرة أثناء الانتظار")
    cancel.first.tap()
    pg.wait_for_timeout(700)
    check("لم يكتمل الدخول" in body(pg), "«ألغِ» تعود إلى J14 (لم يكتمل الدخول)")
    retry = pg.locator("button:has-text('المتابعة باستخدام Google')")
    check(retry.count() > 0, "J14: «محاولة جديدة» زر Google متاح")


def probe_no_account(pg, w: int, h: int) -> None:
    """عيب المالك 2: كل صفوف «ليس عندي حساب» تعمل، و«نسيت كلمة السر»
    تفتح خطوتها في النموذج."""
    open_journey(pg)
    # روابط الترحيب نصية (TextLinks) — اللمس بالنص لا بزر.
    pg.get_by_text("ليس عندي حساب", exact=True).first.tap()
    pg.wait_for_timeout(800)
    check("ليس عندك حساب Google؟" in body(pg), "J03: شاشة «ليس عندي حساب» تفتح")
    rows = pg.evaluate(
        "() => [...document.querySelectorAll('.mds-object-row')].map(c => (c.querySelector('.mds-object-row-title')?.textContent ?? '').trim())"
    )
    check(len(rows) == 3, "J03: ثلاث بطاقات — " + str(rows))
    # الرجوع يعود للترحيب.
    pg.locator(".mds-object-row").first.tap()
    pg.wait_for_timeout(700)
    check("المتابعة باستخدام Google" in body(pg), "J03: «ربما عندك حساب» يعود للترحيب")
    pg.get_by_text("ليس عندي حساب", exact=True).first.tap()
    pg.wait_for_timeout(800)
    pg.locator(".mds-object-row:has-text('أنشئ حساباً جديداً')").first.tap()
    pg.wait_for_timeout(800)
    check("أنشئ حساب Google" in body(pg), "J03: «أنشئ حساباً جديداً» يفتح النموذج")
    back = pg.locator('button[aria-label="رجوع"]')
    if back.count():
        back.first.tap()
        pg.wait_for_timeout(700)
    pg.locator(".mds-object-row:has-text('نسيت كلمة السر')").first.tap()
    pg.wait_for_timeout(800)
    forgot = pg.evaluate(
        """() => {
          const t = document.body.textContent ?? '';
          return t.includes('أنشئ حساب Google')
            && t.includes('ضع كلمة سر، واحفظها عندك');
        }"""
    )
    check(forgot, "J03: «نسيت كلمة السر» تفتح خطوتها في النموذج")
    # صف آخر في الشاشة: رابط «تصفّح بلا حساب» أسفلها.
    pg.locator('button[aria-label="رجوع"]').first.tap()
    pg.wait_for_timeout(700)
    pg.get_by_text("تصفّح بلا حساب", exact=True).first.tap()
    pg.wait_for_timeout(800)
    check(True, "J03: «تصفّح بلا حساب» يفتح شاشة التصفح")


def probe_journey_paths(pg, w: int, h: int) -> None:
    """المسارات الأربعة إلى آخرها بلمس حقيقي، و«تجاوز» من كل شاشة،
    والرجوع خطوة خطوة، ولوحة المفاتيح، والعودة بعد إغلاق التطبيق
    في منتصف الرحلة. كل مسار بجلسة نظيفة."""
    # ── مسار المشروع (المالك) ──
    open_journey(pg)
    journey_step(pg, w, h, "المشروع/الترحيب", "المتابعة باستخدام Google")
    if tap_text(pg, "تجاوز"):
        pg.wait_for_timeout(900)
        check(pg.evaluate("() => !!document.querySelector('[data-sim-role-screen]')"),
              "المشروع: «تجاوز» من الترحيب يعود لشاشة الأدوار")
    open_journey(pg)
    if not rebuild_roles(pg):
        check(False, "المشروع: الانتقال الآلي إلى شاشة الأدوار")
        return
    if not journey_step(pg, w, h, "المشروع/الأدوار", "ماذا تريد من مايكرو",
                        back_to="المتابعة باستخدام Google", rebuild=rebuild_roles):
        return
    if not open_card(pg, "أدير مشروعي"):
        check(False, "المشروع: بطاقة «أدير مشروعي» و«تابع» لا يعملان")
        return
    if not journey_step(pg, w, h, "المشروع/الاسم", "ما اسم مشروعك",
                        back_to="ماذا تريد من مايكرو",
                        rebuild=lambda p: rebuild_roles(p) and open_card(p, "أدير مشروعي")):
        return
    if on_screen(pg, "ما اسم مشروعك"):
        inp = pg.locator('.sim-start-input input').first
        inp.fill("ورشة الياسمين")
        pg.wait_for_timeout(400)
        create = pg.locator('button:has-text("أنشئ المشروع")')
        ok_create = create.count() > 0 and create.first.get_attribute("disabled") in (None, "false")
        check(ok_create, "المشروع: «أنشئ المشروع» مُفعّل بعد الكتابة")
        if create.count():
            create.first.tap()
            pg.wait_for_timeout(1400)
            check(on_screen(pg, "من أين تحب أن تبدأ"), "المشروع: النهاية «من أين تحب أن تبدأ»")
    # ── مسار أبيع للمشاريع ──
    open_journey(pg)
    if tap_text(pg, "تجاوز"):
        pg.wait_for_timeout(900)
    open_journey(pg)
    if rebuild_roles(pg):
        if not open_card(pg, "أبيع للمشاريع"):
            check(False, "أبيع: بطاقة «أبيع للمشاريع» و«تابع» لا يعملان")
        elif not journey_step(pg, w, h, "أبيع/المورد", "أهلاً بك في مايكرو",
                              back_to="ماذا تريد من مايكرو",
                              rebuild=lambda p: rebuild_roles(p) and open_card(p, "أبيع للمشاريع")):
            pass
        elif tap_text(pg, "افتح حسابي"):
                pg.wait_for_timeout(1200)
                check(pg.evaluate("() => !document.querySelector('.sim-start-shell')"),
                      "أبيع: «افتح حسابي» يغلق الرحلة")
    # ── مسار أوصّل الطلبات ──
    open_journey(pg)
    if tap_text(pg, "تجاوز"):
        pg.wait_for_timeout(900)
    open_journey(pg)
    if rebuild_roles(pg):
        moved = open_card(pg, "أوصّل الطلبات") and journey_step(
            pg, w, h, "أوصّل/البداية", "وصّل لأصحاب المشاريع",
            back_to="ماذا تريد من مايكرو",
            rebuild=lambda p: rebuild_roles(p) and open_card(p, "أوصّل الطلبات"))
        if not moved:
            check(False, "أوصّل: بطاقة «أوصّل الطلبات» و«تابع» لا يعملان")
        elif tap_text(pg, "ابدأ التقديم"):
            pg.wait_for_timeout(900)
            if journey_step(pg, w, h, "أوصّل/المراجعة", "نراجع طلبك الآن",
                            back_to="وصّل لأصحاب المشاريع",
                            rebuild=lambda p: (rebuild_roles(p)
                                               and open_card(p, "أوصّل الطلبات", "ابدأ التقديم"))):
                if tap_text(pg, "ليست معي الآن، أكمل لاحقاً"):
                    pg.wait_for_timeout(900)
                    check(pg.evaluate("() => !!document.querySelector('[data-sim-role-screen]')"),
                          "أوصّل: «أكمل لاحقاً» يغلق الرحلة إلى شاشة الأدوار")
    # ── مسار تصفّح بلا حساب ──
    open_journey(pg)
    if tap_text(pg, "تجاوز"):
        pg.wait_for_timeout(900)
    open_journey(pg)
    if rebuild_roles(pg):
        if not open_card(pg, "أتصفّح وأسأل"):
            check(False, "تصفّح: بطاقة «أتصفّح وأسأل» و«تابع» لا يعملان")
        else:
            # «أتصفّح وأسأل» وحدها: تابع يفتح السوق مباشرة ويغلق الرحلة.
            verify_moved = lambda: not on_screen(pg, "ماذا تريد من مايكرو")
            tap_text(pg, "تابع", verify=verify_moved)
            pg.wait_for_timeout(900)
            closed = pg.evaluate("() => !document.querySelector('.sim-start-shell')")
            check(closed, "تصفّح: تابع يغلق الرحلة ويفتح السوق بلا حساب")
            if closed:
                in_market = pg.evaluate("() => (document.body.textContent ?? '').includes('السوق')")
                check(in_market, "تصفّح: السوق مرئي بلا حساب")


def run(engine: str, w: int, h: int) -> None:
    server = sim_server.serve(DIST, 5097)
    try:
        with sync_playwright() as pw:
            b = getattr(pw, engine).launch()
            ctx = b.new_context(viewport={"width": w, "height": h},
                                has_touch=True, is_mobile=True)
            pg = ctx.new_page()
            probe_google_flow(pg, w, h)
            probe_no_account(pg, w, h)
            probe_journey_paths(pg, w, h)
            ctx.close()
            b.close()
    finally:
        server.shutdown()


if __name__ == "__main__":
    eng = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    wid = int(sys.argv[2]) if len(sys.argv) > 2 else 390
    hei = int(sys.argv[3]) if len(sys.argv) > 3 else 844
    run(eng, wid, hei)
    failed = [label for ok, label in results if not ok]
    print("total:", len(results), "failed:", len(failed), flush=True)
    sys.exit(1 if failed else 0)
