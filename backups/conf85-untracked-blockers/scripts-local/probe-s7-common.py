#!/usr/bin/env python3
"""probe-s7-common.py — مسبر S7 للشاشات المشتركة التي لا تستهدفها أداة
الجزء 13 كشاشات مسجلة (خريطتها شاشات الأدوار بعد الدخول): الدخول
(شاشة البدء)، وشاشة الأدوار، ولوحة المحاكاة، ومركز الإشعارات (الجرس)
لكل دور له جرس — محركين، على البناء المبني (dist) بلا أي إخفاء.
Usage: probe-s7-common.py [--engine chromium|webkit]
"""
import argparse
import os
import sys
import tempfile
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = Path(__file__).resolve().parent.parent / "ds" / "sim" / "dist"

ROLE_ROWS = [
    ("owner", "ورشة الياسمين"),
    ("driver", "عمر الزعبي"),
    ("supplier", "مخبز الأصيل"),
    ("reviewer", "مراجعة المنصة"),
    ("guest", "بلا حساب"),
]

# الأدوار التي لها جرس على شريطها الرئيسي (الزائر بلا شريط أصلاً — قرار 40).
BELL_ROLES = ["owner", "driver", "supplier", "reviewer"]


def hard_load(page, url, reduced=False):
    page.evaluate("() => window.localStorage.clear()")
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="load")


def probe_engine(engine, url):
    results = []
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=2,
                            has_touch=True, is_mobile=True)
        errors = []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))

        # ── 1) الدخول: شاشة البدء تظهر ثم تتلاشى إلى شاشة الأدوار ──
        page.goto(url, wait_until="load")
        page.evaluate(
            "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
            " for (const r of regs) await r.unregister();"
            " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="load")
        splash_seen = page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))")
        lockup = page.evaluate(
            "() => { const l = document.querySelector('.sim-splash .sim-lockup');"
            " return l ? { w: Math.round(l.clientWidth), h: Math.round(l.clientHeight), svg: Boolean(l.querySelector('svg')) } : null; }")
        # الشاشة تظهر فوق شاشة الأدوار (طبقة) — الانتظار لانفصالها هو الدليل الصادق
        page.wait_for_selector("[data-sim-splash]", state="detached", timeout=6000)
        splash_gone = page.evaluate("() => !document.querySelector('[data-sim-splash]')")
        results.append(("الدخول (شاشة البدء)", f"ظهرت ({splash_seen}) بشعارها الكامل 240×75 ({lockup}) ثم انفصلت إلى شاشة الأدوار ({splash_gone})",
                        splash_seen and bool(lockup) and lockup["w"] >= 200 and lockup["svg"] and splash_gone))

        # تقليل الحركة: ثبات 300 بلا تجمع — نفس السلوك أسرع.
        page.emulate_media(reduced_motion="reduce")
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="load")
        t0 = time.time()
        page.wait_for_selector("[data-sim-role-screen]", timeout=5000)
        dt_ms = int((time.time() - t0) * 1000)
        results.append(("الدخول (تقليل الحركة)", f"وصلت شاشة الأدوار خلال {dt_ms}ms من إعادة التحميل", dt_ms < 4000))
        page.emulate_media(reduced_motion="no-preference")

        # ── 2) شاشة الأدوار: الصفوف الخمسة والنسخة وزر «ما الجديد» ──
        rows = page.evaluate(
            "() => [...document.querySelectorAll('[data-sim-role-screen] .mds-object-row')].map(r => r.textContent.trim())")
        version = page.evaluate("() => document.querySelector('[data-sim-version]')?.textContent.trim() ?? null")
        whatsnew = page.evaluate("() => Boolean(document.querySelector('[data-sim-whatsnew-open]'))")
        # §5.8: بلا عنوان مكتوب أصلاً (رمز 64 ثم Surface بالصفوف الخمسة بلا شرح)
        # — الفحص على البنية التي رسمتها المواصفة، لا على h1 لم تطلبه.
        mark = page.evaluate("() => { const m = document.querySelector('.sim-role__mark svg, .sim-role__mark canvas'); return m ? m.clientWidth : 0; }")
        surface = page.evaluate("() => Boolean(document.querySelector('[data-sim-role-screen] .mds-surface'))")
        roles_ok = all(any(row in r for r in rows) for _, row in ROLE_ROWS)
        results.append(("شاشة الأدوار", f"الصفوف ({len(rows)}): {rows[:5]}… · النسخة «{version}» · زر «ما الجديد» ({whatsnew}) · رمز 64 ({mark}px) · Surface للصفوف ({surface})",
                        roles_ok and bool(version and '0.17.1' in version) and whatsnew and mark >= 60 and surface))

        # ── 3) لوحة المحاكاة: ضغطة مطوّلة على النسخة تفتحها وتُغلق ──
        # (نمط touch_audit المعتمد: locator click بdelay=700 بعد رؤية العنصر)
        badge = page.locator("[data-sim-version]").first
        badge.scroll_into_view_if_needed()
        badge.wait_for(state="visible", timeout=8000)
        time.sleep(0.3)
        badge.click(delay=700)
        page.wait_for_selector(".sim-panel", timeout=8000)
        panel_txt = page.evaluate("() => document.querySelector('.sim-panel')?.textContent ?? ''")
        panel_has = {
            "devBarToggle": "إظهار شريط المطوّر" in panel_txt,
            "resetData": "أعد البيانات" in panel_txt,
            "tasks": "المهام" in panel_txt,
        }
        page.locator(".sim-panel .mds-sheet-close button").first.tap(timeout=8000)
        time.sleep(0.8)
        panel_gone = page.evaluate("() => !document.querySelector('.sim-panel')")
        results.append(("لوحة المحاكاة", f"ضغطة النسخة المطوّلة تفتحها · مفاتيحها (شريط المطوّر {panel_has['devBarToggle']}/أعد البيانات {panel_has['resetData']}/المهام {panel_has['tasks']}) · الإغلاق بزرها ({panel_gone})",
                        all(panel_has.values()) and panel_gone))

        # ── 4) مركز الإشعارات: الجرس لكل دور له جرس، والزائر بلا شريط ──
        for role, row_text in ROLE_ROWS:
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="load")
            page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
            time.sleep(0.6)
            page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{row_text}")').first.tap()
            if role == "guest":
                page.wait_for_selector(".mds-guest-shell", timeout=8000)
                no_bar = page.evaluate("() => !document.querySelector('.mds-context-bar')")
                results.append((f"الإشعارات ({role})", "الزائر بلا شريط سياق أصلاً فلا جرس (القرار 40)", no_bar))
                continue
            page.wait_for_selector(".mds-context-bar", timeout=8000)
            time.sleep(2.8)
            # إغلاق أي ورقة فتحها توست المهام آلياً (3s) قبل الجرس
            page.evaluate(
                "() => { const s = document.querySelector('.mds-sheet');"
                " const b = s && (s.querySelector('.mds-sheet-close button')); if (b) b.click(); }")
            time.sleep(0.6)
            # الجرس يحمل نقطة غير مقروءة نابضة فلا «يستقر» لفحص الاستقرار —
            # لمسة الإحداثيات الحقيقية مباشرة (نمط touch_audit — نفس الإصبع).
            bell = page.locator('.mds-context-bar [aria-label*="الإشعارات"]').first
            box = bell.bounding_box(timeout=8000)
            page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
            time.sleep(0.9)
            sheet_label = page.evaluate(
                "() => { const t = document.querySelector('.mds-sheet-title')?.textContent.trim() ?? null;"
                " const empty = document.querySelector('.mds-sheet .mds-sheet-body')?.textContent.trim().slice(0, 40) ?? ''; return { t, empty }; }")
            opened = page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))")
            page.locator(".mds-sheet .mds-sheet-close button").first.tap(timeout=8000)
            time.sleep(0.6)
            results.append((f"الإشعارات ({role})", f"الجرس يفتح المركز ({opened} · عنوان الورقة «{sheet_label['t']}» · الحالة «{sheet_label['empty']}»)",
                            opened and (sheet_label["t"] or "").strip() != ""))

        results.append(("أخطاء الصفحة/الكونسول", f"{len(errors)} خطأ" + (f" — أولها: {errors[0][:100]}" if errors else ""), len(errors) == 0))
    return results


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="both", choices=["both", "chromium", "webkit"])
    args = ap.parse_args()
    engines = ["chromium", "webkit"] if args.engine == "both" else [args.engine]
    serve_root = Path(tempfile.mkdtemp(prefix="s7-common-probe-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    all_ok = True
    try:
        for engine in engines:
            print(f"\n===== {engine} =====")
            for where, evidence, ok in probe_engine(engine, url):
                mark = "PASS" if ok else "FAIL"
                all_ok = all_ok and ok
                print(f"{mark} | {where} | {evidence}")
    finally:
        server.stop()
    print(f"\nPROBE {'OK' if all_ok else 'FAILED'}")


if __name__ == "__main__":
    main()
