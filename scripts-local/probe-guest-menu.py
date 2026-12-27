#!/usr/bin/env python3
"""مسبر البند القادم: أين يظهر زر القائمة (aria-label يضم «القائمة»)
للزائر؟ يفتح كل شاشات الزائر (الأدوار guest) ويعدّ الأزرار الظاهرة.
Usage: probe-guest-menu.py [--engine chromium|webkit] [--url http://...]
"""
import argparse
import json
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = Path(__file__).resolve().parent.parent / "ds" / "sim" / "dist"


def snapshot(page, where):
    return page.evaluate(
        """(where) => {
          const vis = (el) => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
          const btns = [...document.querySelectorAll('button')]
            .filter(vis)
            .map((b) => ({
              label: b.getAttribute('aria-label'),
              text: b.textContent.trim().slice(0, 24),
              cls: b.className.slice(0, 60),
            }));
          const menu = btns.filter((b) => (b.label || '').includes('القائمة'));
          return {
            where,
            screen: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')
              ?? document.body.textContent.match(/data-sim-screen="([^"]+)"/)?.[1] ?? null,
            menuButtons: menu,
            projectSwitcher: !!document.querySelector('.mds-project-switcher'),
            hasContextBar: !!document.querySelector('.mds-context-bar'),
            hasGuestShell: !!document.querySelector('.mds-guest-shell'),
            tel: /\\+962|07\\d{7}/.test(document.body.innerText || ''),
          };
        }""",
        where,
    )


GUEST_SCREENS = [
    ("سوق الزائر", "market"),
    ("دليل السائقين", "directory"),
    ("تفاصيل الإعلان", "marketListing"),
    ("القسم", "marketCategory"),
    ("النتائج", "marketResults"),
    ("كل الأقسام", "marketAllCats"),
]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="both", choices=["both", "chromium", "webkit"])
    args = ap.parse_args()

    engines = ["chromium", "webkit"] if args.engine == "both" else [args.engine]
    # الأداة الرسمية تخدم sim من symlink باسم المستودع (base path GitHub Pages)
    import os
    import tempfile
    serve_root = Path(tempfile.mkdtemp(prefix="guest-menu-probe-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    out = []
    try:
        for engine in engines:
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=2, has_touch=True, is_mobile=True)
                page.goto(url, wait_until="load")
                page.evaluate(
                    "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                    " for (const r of regs) await r.unregister();"
                    " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
                # دخول الزائر بالطريقة الرسمية (localStorage نظيف + tap على الصف)
                page.evaluate("() => window.localStorage.clear()")
                page.reload(wait_until="networkidle")
                page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
                time.sleep(0.5)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
                time.sleep(1.5)
                out.append(snapshot(page, f"{engine}: سوق الزائر (الدخول)"))
                # مبدّل دليل السائقين
                try:
                    seg = page.locator('.mds-segmented button:has-text("دليل السائقين")')
                    if seg.count():
                        seg.first.tap()
                        time.sleep(0.8)
                        out.append(snapshot(page, f"{engine}: دليل السائقين"))
                        back = page.locator('.mds-segmented button:has-text("السوق")')
                        if back.count():
                            back.first.tap()
                            time.sleep(0.6)
                except Exception as e:
                    out.append({"where": f"{engine}: directory failed", "err": str(e)})
                # بطاقة → تفاصيل → رجوع
                card = page.locator(".sim-market-grid2 .mds-listing-card")
                if card.count():
                    card.first.tap()
                    time.sleep(1.0)
                    out.append(snapshot(page, f"{engine}: تفاصيل الإعلان marketListing"))
                    back = page.locator('[aria-label="رجوع إلى السوق"]')
                    if back.count():
                        back.first.tap()
                        time.sleep(0.6)
                # G-01 / V-04: من دليل السائقين
                seg = page.locator('.mds-segmented button:has-text("دليل السائقين")')
                if seg.count():
                    seg.first.tap()
                    time.sleep(0.7)
                    drv = page.locator('.mds-driver-card:has-text("عمر الزعبي")')
                    if drv.count():
                        drv.first.tap()
                        time.sleep(0.8)
                        out.append(snapshot(page, f"{engine}: ملف السائق V-02"))
    finally:
        server.stop()

    print(json.dumps(out, ensure_ascii=False, indent=1))
    menu_seen = [o for o in out if any("menuButtons" in o and o["menuButtons"] for _ in [0])]
    print("\n=== أزرار قائمة رآها الزائر ===")
    for o in out:
        if o.get("menuButtons"):
            print(f"{o.get('where')}: {len(o['menuButtons'])} زر — {o['menuButtons']}")


if __name__ == "__main__":
    main()
