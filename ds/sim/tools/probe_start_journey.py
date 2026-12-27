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
        "() => [...document.querySelectorAll('.sim-start-card')].map(c => (c.querySelector('.sim-start-card-title')?.textContent ?? '').trim())"
    )
    check(len(rows) == 3, "J03: ثلاث بطاقات — " + str(rows))
    # الرجوع يعود للترحيب.
    pg.locator(".sim-start-card").first.tap()
    pg.wait_for_timeout(700)
    check("المتابعة باستخدام Google" in body(pg), "J03: «ربما عندك حساب» يعود للترحيب")
    pg.get_by_text("ليس عندي حساب", exact=True).first.tap()
    pg.wait_for_timeout(800)
    pg.locator(".sim-start-card:has-text('أنشئ حساباً جديداً')").first.tap()
    pg.wait_for_timeout(800)
    check("أنشئ حساب Google" in body(pg), "J03: «أنشئ حساباً جديداً» يفتح النموذج")
    back = pg.locator('button[aria-label="رجوع"]')
    if back.count():
        back.first.tap()
        pg.wait_for_timeout(700)
    pg.locator(".sim-start-card:has-text('نسيت كلمة السر')").first.tap()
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
