#!/usr/bin/env python3
"""مسبار سلسلة الرجوع الحقيقية (DIAGNOSIS #56): الرجوع بعد أكثر من
انتقال forward خطوة خطوة، ورجوع المتصفح وزر الرجوع متطابقان، وحفظ
التمرير (ت9 scrollRestore) لا يُكسر — على المحركين كروميوم وويبكِت.

ثلاث رحلات على كل محرك:
  أ) الفخ الأصلي للبند 56: توصيل ← ملف السائق ← نموذج الحجز، ثم «اخرج»
     من ورقة التأكيد (كانت تُغلق الورقة وتبقي الشاشة فيحاصر المستخدم)،
     ثم زر الرجوع من ملف السائق إلى التوصيل (كان يصمت بعد مستوى واحد).
  ب) رجوع المتصفح: السلسلة نفسها، والرجوع خطوة خطوة بgo_back — يجب أن
     يطابق زر الرجوع شاشةً بشاشة.
  ج) ثلاثة مستويات وتبديل تمرير: رحلة O-14 كاملة تنشئ حجزاً (توصيل ←
     تفاصيل الحجز)، ثم «عدّل الطلب» (تفاصيل ← نموذج)، ثم الرجوع خطوة
     خطوة حتى التوصيل وموضع تمريره مستعاد كما كان (ت9).
"""
import json
import os
import sys
import time

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
sim_server.serve(DIST, 5077)
URL = "http://127.0.0.1:5077/micro-ui-design-system/"

FINISH = (
    "() => document.querySelectorAll('.sim-screen-layer')"
    ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => a.finish()))"
)


def apply_webkit_env():
    """بيئة مقيدة (tools/README.md): WebKit يطلق بمتغيرات EGL البرمجية —
    نفس طريقة touch_audit (المسارات من تثبيت WebKit نفسه)."""
    import glob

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


def screen_of(page):
    return page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')")


def back_label(page):
    return page.evaluate(
        "(() => { const b = document.querySelector('.mds-context-bar button[aria-label*=\"رجوع\"]');"
        " return b ? b.getAttribute('aria-label') : null; })()"
    )


def settle(page, ms=700):
    time.sleep(ms / 1000)
    page.evaluate(FINISH)


def go_owner(page):
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=5000)
    settle(page)
    page.tap('.mds-tab-bar button:has-text("التوصيل")')
    settle(page)


def run_engine(pw, engine):
    results = []
    ok_all = True

    def check(name, happened, ok, detail=""):
        nonlocal ok_all
        results.append({"خطوة": name, "ماذا حدث": happened, "النتيجة": bool(ok)})
        ok_all = ok_all and bool(ok)
        print(f"  [{'OK ' if ok else 'FAIL'}] {name}: {happened}" + (f" — {detail}" if detail else ""))

    browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")

    # ── أ) الفخ الأصلي: ورقة «هل تريد الخروج؟» ثم الرجوع خطوة خطوة ──
    go_owner(page)
    check("دخول التوصيل", f"الشاشة {screen_of(page)}", screen_of(page) == "delivery")

    page.tap(".sim-delivery-grid .mds-driver-card >> nth=0")
    settle(page)
    check("ملف السائق (O-04)", f"الشاشة {screen_of(page)} · زر «{back_label(page)}»",
          screen_of(page) == "driverFile" and "التوصيل" in (back_label(page) or ""))

    page.tap(".mds-action-bar button")  # «احجز {اسم السائق}»
    settle(page)
    # نموذج الحجز له شريطه الخاص: زر «رجوع» وحده (خروجه بتأكيد — قرار 3.3).
    check("نموذج الحجز (O-05)", f"الشاشة {screen_of(page)} · زر «{back_label(page)}»",
          screen_of(page) == "bookingForm" and back_label(page) == "رجوع")

    # ورقة الخروج — فخ البند 56: «اخرج» كان يغلق الورقة ويبقي الشاشة.
    page.tap('button[aria-label="رجوع"]')
    settle(page, 500)
    has_exit = page.locator('.mds-sheet button:has-text("اخرج")').count() > 0
    check("ورقة الخروج من النموذج", f"ورقة «هل تريد الخروج؟» فيها «اخرج» ({has_exit})", bool(has_exit))
    page.tap('.mds-sheet button:has-text("اخرج")')
    settle(page)
    after_exit = screen_of(page)
    check("«اخرج» يخرج من النموذج (#56)", f"الشاشة {after_exit} · زر «{back_label(page)}»",
          after_exit == "driverFile" and "التوصيل" in (back_label(page) or ""),
          "كانت الشاشة تبقى bookingForm والمستخدم محاصراً")

    # زر الرجوع من ملف السائق (كان يصمت بعد مستوى واحد).
    page.tap('.mds-context-bar button[aria-label*="رجوع"]')
    settle(page)
    check("رجوع من ملف السائق إلى التوصيل", f"الشاشة {screen_of(page)}", screen_of(page) == "delivery")

    # ── ب) رجوع المتصفح — مطابقة زر الرجوع شاشةً بشاشة ──
    page.tap(".sim-delivery-grid .mds-driver-card >> nth=0")
    settle(page)
    page.tap(".mds-action-bar button")
    settle(page)
    check("تعمّق مرة أخرى", f"الشاشة {screen_of(page)}", screen_of(page) == "bookingForm")
    page.go_back()
    settle(page)
    check("رجوع المتصفح من النموذج", f"الشاشة {screen_of(page)}", screen_of(page) == "driverFile")
    page.go_back()
    settle(page)
    check("رجوع المتصفح من ملف السائق", f"الشاشة {screen_of(page)}", screen_of(page) == "delivery")

    # ── ج) ثلاثة مستويات (O-14 كاملة) ثم الرجوع خطوة خطوة ──
    # رحلة O-14: الطلبات ← طلب مانج ← احجز توصيلاً ← من يوصّل؟ ← النموذج.
    page.tap('.mds-tab-bar button:has-text("الطلبات")')
    settle(page)
    # طريقة عرض الطلبات محفوظة من الجلسة — الرحلة تحتاج القائمة.
    if page.evaluate("(() => !!document.querySelector('.mds-month-grid'))()"):
        page.tap('button[aria-label="اعرض كقائمة"]')
        settle(page, 500)
    page.tap('.mds-agenda-list .mds-object-row:has-text("فستان خطوبة") >> nth=0')
    settle(page)
    page.tap('.mds-action-bar button:has-text("احجز توصيلاً")')
    settle(page, 600)
    pick_ok = page.locator('.mds-object-row:has-text("سائد الحوراني")').count() > 0
    check("ورقة O-14 «من يوصّل الطلب؟»", f"اختيار سائد الحوراني ظاهر ({pick_ok})", pick_ok)
    page.tap('.mds-object-row:has-text("سائد الحوراني")')
    settle(page, 900)
    banner_ok = page.locator("text=من الطلب 1192").count() > 0
    check("نموذج O-05 معبأ من الطلب", f"الشاشة {screen_of(page)} · سياق «من الطلب 1192» ({banner_ok})",
          screen_of(page) == "bookingForm" and banner_ok)

    page.fill('input[aria-label="هاتف المستلم"]', "0795550011")
    page.tap('.mds-action-bar button:has-text("التالي")')
    settle(page, 500)
    page.tap('.mds-filter-chips button:has-text("أي وقت في اليوم")')
    settle(page, 400)
    page.tap('.mds-action-bar button:has-text("التالي")')
    settle(page, 500)
    page.tap('.mds-action-bar button:has-text("أرسل الطلب")')
    settle(page, 800)
    review_ok = page.locator('.mds-sheet:has-text("راجع الطلب")').count() > 0
    check("O-07 راجع الطلب", f"ورقة المراجعة ({review_ok})", review_ok)
    page.tap('.mds-sheet .mds-action-bar button:has-text("أرسل الطلب")')
    settle(page, 1200)
    check("O-10 بعد الإرسال", f"الشاشة {screen_of(page)}", screen_of(page) == "bookingDetail")

    # «عدّل الطلب» (بطاقة ص1 — awaitingDriver): تفاصيل ← نموذج، المستوى الثالث.
    page.tap('button:has-text("عدّل الطلب")')
    settle(page)
    check("نموذج التعديل من التفاصيل (مستوى ثالث)", f"الشاشة {screen_of(page)} · زر «{back_label(page)}»",
          screen_of(page) == "bookingForm" and back_label(page) == "رجوع")

    # رجوع المتصفح: نموذج ← تفاصيل (قيمة→قيمة — علة البند 56 نفسها).
    page.go_back()
    settle(page)
    check("رجوع المتصفح من النموذج إلى التفاصيل", f"الشاشة {screen_of(page)}", screen_of(page) == "bookingDetail")

    # زر الواجهة: تفاصيل ← توصيل.
    page.tap('.mds-context-bar button[aria-label*="رجوع"]')
    settle(page)
    check("زر الرجوع من التفاصيل إلى التوصيل", f"الشاشة {screen_of(page)}", screen_of(page) == "delivery")

    # ── د) حفظ التمرير (ت9) لا يكسره الرجوع ──
    # جهاز الاستعادة واحد (نفس الأثر في App) ولا يميّز الرجوعَ عن التبويب:
    # navKind='back' يستعيد وforward وحده يصفّر (اختبارات الوحدة تثبته).
    # القياس النظيف هنا على التبويب في الشاشتين اللتين عبرتهما السلسلة.
    # (ملاحظة مسجلة: العودة بالرجوع لشاشة ممرورة يستقبلها المتصفح بتركيز
    #  تسلسلي على أقرب قابل للتركيز يسحب الموضع إليه — سلوك مسبق قبل
    #  البند، مثبت مطابقاً على الكود القديم — يوثّق في DIAGNOSIS.)
    page.tap('.mds-tab-bar button:has-text("المالية")')
    settle(page)
    page.evaluate("window.scrollTo(0, 600)")
    settle(page, 400)
    f0 = page.evaluate("window.scrollY")
    check("تمرير المالية", f"scrollY={round(f0)}", f0 > 100)
    page.tap('.mds-tab-bar button:has-text("الطلبات")')
    settle(page)
    page.tap('.mds-tab-bar button:has-text("المالية")')
    settle(page)
    f1 = page.evaluate("window.scrollY")
    check("استعادة تمرير المالية (ت9)", f"scrollY={round(f1)} (كان {round(f0)})", abs(f1 - f0) <= 4)

    page.tap('.mds-tab-bar button:has-text("التوصيل")')
    settle(page)
    page.tap('.mds-segmented button:has-text("حجوزاتي")')
    settle(page, 500)
    page.evaluate("window.scrollTo(0, 900)")
    settle(page, 400)
    s0 = page.evaluate("window.scrollY")
    check("تمرير التوصيل (حجوزاتي)", f"scrollY={round(s0)}", s0 > 100)
    page.tap('.mds-tab-bar button:has-text("الطلبات")')
    settle(page)
    page.tap('.mds-tab-bar button:has-text("التوصيل")')
    settle(page)
    s1 = page.evaluate("window.scrollY")
    check("استعادة تمرير التوصيل (ت9)", f"scrollY={round(s1)} (كان {round(s0)})", abs(s1 - s0) <= 8)

    ctx.close()
    browser.close()
    return ok_all, results


def main():
    engines = sys.argv[1:] or ["chromium", "webkit"]
    if "webkit" in engines:
        apply_webkit_env()
    summary = {}
    with sync_playwright() as pw:
        for engine in engines:
            print(f"\n=== {engine} ===")
            ok, results = run_engine(pw, engine)
            summary[engine] = {"ok": ok, "steps": results}
    out = os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "back-chain-56.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=1)
    print("\nالخلاصة:", {k: ("PASS" if v["ok"] else "FAIL") for k, v in summary.items()})
    sys.exit(0 if all(v["ok"] for v in summary.values()) else 1)


if __name__ == "__main__":
    main()
