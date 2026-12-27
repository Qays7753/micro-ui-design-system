#!/usr/bin/env python3
"""verify-live-0171.py — التحقق الحي بعد نشر 0.17.1: الرقم «0.17.1 · 17/12/2026»،
شاشة كل دور تفتح (المالك today والسائق driverOrders والمراجع review والمورد
market والزائر market)، والبند 127 على المنشور نفسه (الزائر في تفاصيل الإعلان
بلا زر إشعارات وبلا زر اسأل — الفحص 13.35 حياً)، وصفر أخطاء كونسول."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session  # noqa: E402

URL = "https://qays7753.github.io/micro-ui-design-system/"

# علامة شاشة الدور الأولى بعد الدخول (تبويب أو عنوان يعرفه كل دور).
ROLE_MARKER = {
    "owner": "مشروعي الآن",  # تبويب شاشة اليوم عند المالك
    "driver": "الطلبات",
    "reviewer": "المراجعة",
    "supplier": "السوق",
    "guest": "",  # الزائر بلا TabBar — يُثبت ببطاقات السوق أسفل
}

errors = []
with browser_session("chromium") as session:
    page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(URL, wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="load")
    page.wait_for_timeout(1500)

    version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || document.body.textContent.match(/0\\.\\d+\\.\\d+[^·]*·[^\\s]+/)?.[0] || 'NOT_FOUND'")
    print("LIVE_VERSION:", version)

    for role in ("owner", "driver", "reviewer", "supplier", "guest"):
        dsc.enter_role(page, role, 100)
        marker = page.evaluate(
            """(m) => {
              const tabs = [...document.querySelectorAll('[role=tab]')].map(t => t.textContent.trim());
              const h = document.querySelector('.sim-screen__body h1, .sim-screen__body h2');
              return { tabs, head: h ? h.textContent.trim() : null,
                       screen: Boolean(document.querySelector('[data-sim-screen]')) };
            }""", ROLE_MARKER[role])
        # شارات الأعداد تلتصق بنص التبويب («1الطلبات») فالمطابقة احتواء في النص المجمع.
        joined = " | ".join(marker["tabs"] or []) + " | " + (marker["head"] or "")
        ok = marker["screen"] and (not ROLE_MARKER[role] or ROLE_MARKER[role] in joined)
        print(f"ROLE {role}: screen={marker['screen']} tabs={marker['tabs'][:6]} head={marker['head']} opens_ok={ok}")

    # البند 127 على المنشور: الزائر في تفاصيل الإعلان (M-09) بلا زر إشعارات
    # وبلا زر اسأل — والمالك في الشاشة نفسها يراهما (الفرع الرئيسي خارج البند).
    dsc.enter_role(page, "guest", 100)
    page.wait_for_timeout(800)
    cards = page.eval_on_selector_all(
        ".sim-market-grid2 .mds-listing-card:not(.mds-listing-card--unavailable)", "els => els.length")
    print("GUEST_MARKET_CARDS:", cards, "— شاشة الزائر " + ("فتحت" if cards else "فارغة!"))
    if cards:
        dsc.tap(page, ".sim-market-grid2 .mds-listing-card:not(.mds-listing-card--unavailable)", "guest first listing")
        page.wait_for_selector('[data-sim-screen-body="marketListing"]', timeout=8000)
        page.wait_for_timeout(600)
        counts = page.evaluate(
            """() => ({
              notif: document.querySelectorAll('.mds-notifications-button').length,
              ask: document.querySelectorAll('.mds-ask-button').length,
            })""")
        print("GUEST_LISTING_127 (13.35 live): notifications:", counts["notif"], "ask:", counts["ask"])

    print("CONSOLE_ERRORS:", len(errors))
    for e in errors[:5]:
        print("  ERR:", e[:150])
