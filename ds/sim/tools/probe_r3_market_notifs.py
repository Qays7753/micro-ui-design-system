#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_r3_market_notifs — أمر الجولة 3 البند 4: إشعارات السوق في
NotificationsScreen — كل إشعار يفتح وجهته ويرجع (بلمس حقيقية على
chromium ‏360×780، ببناء NOTIFY_ORDERS_NEXT_READY=1 مؤقت — المفتاح
false على main).

الوجهات (النص والوجهة من الأمر):
- نُشر إعلانك … ← الإعلان (تفاصيله)
- إعلانك … يحتاج تعديلاً قبل النشر ← إعلاناتي
- أوقفت الإدارة إعلانك … ← إعلاناتي
- أُخفي … لعدم تأكيد التوفر ← إعلاناتي
- وُثّق نشاطك … ← صفحة المورد (إعلانات المخبز)
- لم يُقبل التوثيق ← شاشة التوثيق (وثّق نشاطك)
- إعلاناتك الجديدة ستُنشر فوراً ← إعلاناتي
- راجعنا بلاغك (وجهاه) ← الإعلان — للمالك
Usage: uv run python ds/sim/tools/probe_r3_market_notifs.py
"""
import json
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5106
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

RESULTS = []
OK_ALL = True


def check(title, ok, note=""):
    global OK_ALL
    RESULTS.append({"الخطوة": title, "ماذا حدث": note, "النتيجة": bool(ok)})
    print(f"[{'OK ' if ok else 'FAIL'}] {title}" + (f" — {note}" if note else ""))
    if not ok:
        OK_ALL = False


def settle(page, ms=650):
    page.wait_for_timeout(ms)
    page.evaluate(
        "() => document.querySelectorAll('.sim-screen-layer')"
        ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
        " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
        " catch (e) {} }))"
    )


def tap(page, loc, settle_ms=700):
    loc.scroll_into_view_if_needed()
    settle(page, 150)
    box = loc.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, settle_ms)


def body_now(page):
    return page.evaluate(
        "() => { const els=[...document.querySelectorAll('[data-sim-screen-body]')].filter(e=>e.getBoundingClientRect().width>0);"
        " return els.length?els[els.length-1].getAttribute('data-sim-screen-body'):null }"
    )


def go_back(page):
    page.go_back()
    settle(page, 800)


def enter_role(page, role_text):
    role = page.locator(".mds-object-row", has_text=role_text).first
    role.wait_for(state="visible", timeout=9000)
    tap(page, role, 900)


def open_notifications(page, expected_unread):
    bell = page.locator('button[aria-label^="الإشعارات"]').first
    label = bell.get_attribute("aria-label") or ""
    check(f"الجرس بعدد غير المقروء ({expected_unread})", f"{expected_unread} غير مقروءة" in label, label)
    tap(page, bell, 900)


def notif_row(page, part):
    """زر الصف شفاف فوق شبكته — اسمه المتاح (aria-label) يحمل الجملة."""
    return page.locator(f'button[aria-label*="{part}"]').first


def run_supplier(pw):
    print("\n=== المورد ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)
    enter_role(page, "مخبز الأصيل للجملة")
    open_notifications(page, 6)

    # المنشور ← الإعلان (تفاصيل 20931)
    tap(page, notif_row(page, "نُشر إعلانك"), 900)
    body = body_now(page)
    check("«نُشر إعلانك» فتح تفاصيل الإعلان", body in ("marketListing", "marketListing-kit"), f"body={body}")
    go_back(page)
    check("الرجوع أعاد صفحة الإشعارات", body_now(page) == "notifications", f"body={body_now(page)}")

    # يحتاج تعديلاً ← إعلاناتي
    tap(page, notif_row(page, "يحتاج تعديلاً قبل النشر"), 900)
    body = body_now(page)
    check("«يحتاج تعديلاً قبل النشر» فتح إعلاناتي", body == "myListings", f"body={body}")
    listings = page.evaluate("() => document.body.innerText.includes('سكر ناعم للتزيين')")
    check("إعلاناتي فيها السكر (مجموع يحتاج إجراء)", listings is True)
    go_back(page)

    # أوقفت الإدارة ← إعلاناتي
    tap(page, notif_row(page, "أوقفت الإدارة إعلانك"), 900)
    body = body_now(page)
    check("«أوقفت الإدارة إعلانك» فتح إعلاناتي", body == "myListings", f"body={body}")
    go_back(page)

    # أُخفي لعدم تأكيد التوفر ← إعلاناتي
    tap(page, notif_row(page, "لعدم تأكيد التوفر"), 900)
    body = body_now(page)
    check("«أُخفي لعدم تأكيد التوفر» فتح إعلاناتي", body == "myListings", f"body={body}")
    go_back(page)

    # وُثّق نشاطك ← صفحة المورد
    tap(page, notif_row(page, "وُثّق نشاطك"), 900)
    body = body_now(page)
    title_ok = page.evaluate("() => document.body.innerText.includes('إعلانات مخبز الأصيل للجملة')")
    check("«وُثّق نشاطك» فتح صفحة المورد", body == "marketResults" and title_ok is True, f"body={body}")
    go_back(page)

    # لم يُقبل التوثيق ← شاشة التوثيق
    tap(page, notif_row(page, "لم يُقبل التوثيق"), 900)
    sheet = page.evaluate("() => [...document.querySelectorAll('.mds-sheet')].some((s) => (s.getAttribute('aria-label')||'').includes('وثّق نشاطك'))")
    check("«لم يُقبل التوثيق» فتح شاشة التوثيق", sheet is True)
    close = page.locator(".mds-sheet button[aria-label]").first
    if close.count():
        tap(page, close, 700)
    check("إغلاق ورقة التوثيق أعاد صفحة الإشعارات", body_now(page) == "notifications", f"body={body_now(page)}")

    # إعلاناتك الجديدة ستُنشر فوراً ← إعلاناتي
    tap(page, notif_row(page, "ستُنشر فوراً"), 900)
    body = body_now(page)
    check("«ستُنشر فوراً» فتح إعلاناتي", body == "myListings", f"body={body}")
    go_back(page)

    page.close()
    ctx.close()
    browser.close()


def run_owner(pw):
    print("\n=== المالك ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)
    enter_role(page, "مالك")
    # شاشة المالك الرئيسية: الجرس من الشريط
    open_notifications(page, 4)

    # البلاغ الأول: اتخذنا إجراءً ← الإعلان 20942
    tap(page, notif_row(page, "واتخذنا إجراءً"), 900)
    body = body_now(page)
    check("«واتخذنا إجراءً» فتح الإعلان المُبلّغ عنه", body in ("marketListing", "marketListing-kit"), f"body={body}")
    title_ok = page.evaluate("() => document.body.innerText.includes('ورق كب كيك')")
    check("الإعلان المفتوح هو ورق الكب كيك (20942)", title_ok is True)
    go_back(page)
    check("الرجوع أعاد صفحة الإشعارات", body_now(page) == "notifications", f"body={body_now(page)}")

    # البلاغ الثاني: لم نجد مخالفة ← الإعلان 20943
    tap(page, notif_row(page, "ولم نجد مخالفة"), 900)
    body = body_now(page)
    check("«ولم نجد مخالفة» فتح الإعلان المُبلّغ عنه", body in ("marketListing", "marketListing-kit"), f"body={body}")
    title_ok = page.evaluate("() => document.body.innerText.includes('شرنك تغليف')")
    check("الإعلان المفتوح هو شرنك التغليف (20943)", title_ok is True)
    go_back(page)

    page.close()
    ctx.close()
    browser.close()


def main():
    with sync_playwright() as pw:
        run_supplier(pw)
        run_owner(pw)
    out = os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "notifications" if os.path.isdir(os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "notifications")) else "..", "r3-market-notifs.json")
    out = os.path.normpath(os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "r7-round2", "r3-market-notifs.json"))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"pass": OK_ALL, "checks": RESULTS}, f, ensure_ascii=False, indent=1)
    print(("PASS" if OK_ALL else "FAIL") + " — " + out)
    sys.exit(0 if OK_ALL else 1)


main()
