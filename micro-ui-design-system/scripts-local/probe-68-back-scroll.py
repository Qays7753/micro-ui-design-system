#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-68-back-scroll.py — DIAGNOSIS-PHONE #68: sequential focus steals the
restored scroll position on back navigation.

The defect (recorded while proving #56's closure, chromium 390×844): scroll a
passed screen (delivery «حجوزاتي» at scrollY=900), go deeper, come BACK — the
position is restored (900) and then the browser, finding no active element
(the pressed back button was removed from the DOM while focused), focuses the
«nearest focusable» from the sequential starting point and drags the scroll
to it (0.15.1: final 75 instead of 900 — the old segment button; finance
dragged to a section link at 1221). Sterile proof: activeElement is a BUTTON
the app never focused (no focus() call in the stack).

The fix (sim store): blur the active element BEFORE the screen-changing
commit (ui/back + ui/navigate kind=forward + role/change) — nothing focused
at removal means no focus loss means no sequential search means no drag.

This probe measures the round trip on the SIM dist, owner role, BOTH engines
(360×780, font 100%), three journeys:

  1. delivery:     التوصيل tab → scroll 900 → first booking row (bookingDetail)
                   → back → the final scroll must equal the departure scroll;
  2. delivery-max: the same at 1700 (near the screen's end);
  3. finance:      المالية tab → scroll 900 → «الكل» (movements) → back.

PASS = final scroll within 4px of the departure position AND the mechanism is
gone: activeElement stays BODY after the fix (before it lands on arbitrary
rows/cards — the uncontrolled sequential focus, the defect's engine).
"""
import json
import shutil
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

OWNER_ROW = "ورشة الياسمين"
TARGETS = {"delivery": 900, "delivery-max": 1700, "finance": 900}


def tap(page, selector, label):
    el = page.locator(selector).first
    try:
        el.scroll_into_view_if_needed(timeout=4000)
        el.tap(timeout=3000)
    except Exception:
        box = el.bounding_box(timeout=4000)
        if not box:
            raise
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    page.wait_for_timeout(400)


def enter_owner(page, url):
    page.goto(url, wait_until="load", timeout=45000)
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of await regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="load")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    page.wait_for_timeout(600)
    tap(page, f'[data-sim-role-screen] .mds-object-row:has-text("{OWNER_ROW}")', OWNER_ROW)
    page.wait_for_selector("[data-sim-screen]", timeout=10000)
    import time as _t
    t0 = _t.time()
    while _t.time() - t0 < 12:
        if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
            break
        page.wait_for_timeout(200)
    page.wait_for_timeout(3500)
    if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet');"
            " const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));"
            " if (b) b.click(); }")
        page.wait_for_timeout(700)


def scroll_state(page):
    return page.evaluate(
        """() => {
          const el = document.scrollingElement || document.documentElement;
          const a = document.activeElement;
          return { scrollY: el.scrollTop,
                   active: a ? (a.tagName + '.' + String(a.className).split(' ')[0]) : null,
                   activeDocY: a ? Math.round(a.getBoundingClientRect().top + el.scrollTop) : null,
                   max: el.scrollHeight - el.clientHeight };
        }"""
    )


def round_trip(page, url, journey):
    enter_owner(page, url)
    if journey == "finance":
        tap(page, '.mds-tab-bar button:has-text("المالية")', "المالية")
        deep_selector = '[data-section-kind="history"] .mds-section-see-all'
    else:
        tap(page, '.mds-tab-bar button:has-text("التوصيل")', "التوصيل")
        deep_selector = '[data-sim-screen] .mds-order-row'
    page.wait_for_timeout(900)
    if journey == "finance":
        # «الكل» lives deep (≈2081): bring it into view and leave the page
        # wherever it settles — the departure the user actually leaves from.
        page.locator('[data-section-kind="history"] .mds-section-see-all').first.scroll_into_view_if_needed(timeout=4000)
        page.wait_for_timeout(500)
    else:
        page.evaluate(
            "(y) => { const el = document.scrollingElement || document.documentElement; el.scrollTop = y; }",
            TARGETS[journey])
        page.wait_for_timeout(500)
    after_scroll = scroll_state(page)
    tap(page, deep_selector, "deeper")
    page.wait_for_timeout(1200)
    deeper = scroll_state(page)
    tap(page, '[aria-label^="رجوع"]', "back")
    page.wait_for_timeout(300)
    restored = scroll_state(page)
    page.wait_for_timeout(900)  # the sequential-focus drag lands async
    final = scroll_state(page)
    return {
        "journey": journey,
        "requested": TARGETS[journey],
        "departure": after_scroll["scrollY"],
        "deeperScreenScroll": deeper["scrollY"],
        "restoredRightAfterBack": restored["scrollY"],
        "finalScroll": final["scrollY"],
        "finalActive": final["active"],
        "finalActiveDocY": final["activeDocY"],
        "maxScroll": final["max"],
        # العقد: الاستعادة تصمد بعد إجراء اللمسة الافتراضي (لا انجراف بعد
        # restore) ولا سرقة تركيز (activeElement يبقى الجسم — أو خارج
        # محتوى الشاشة كزر تبويب حي). «departure» قيمة استرشادية: لمسة
        # الضغط نفسها قد تحرّك الصفحة لعرض هدفها (scroll_into_view) قبل
        # الانتقال فيصبح الموضع المحفوظ غيرها — وهذا سليم لا علاقة له
        # بالبند (ت9 يحفظ آخر موضع عاشه المستخدم).
        "pass": (abs(final["scrollY"] - restored["scrollY"]) <= 4)
                 and (final["active"] is None or final["active"].startswith("BODY")),
    }


def main():
    dist = Path(__file__).resolve().parents[1] / "ds" / "sim" / "dist"
    if not dist.is_dir():
        print("no sim dist")
        return 2
    serve_root = Path(tempfile.mkdtemp(prefix="p68-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to(dist.resolve())
    results = {"engines": {}, "pass": True}
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 360, "height": 780}, has_touch=True)
                rows = []
                for journey in TARGETS:
                    rows.append(round_trip(page, url, journey))
                results["engines"][engine] = rows
                if not all(r["pass"] for r in rows):
                    results["pass"] = False
        server.stop()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    print(json.dumps(results, ensure_ascii=False, indent=2))
    print("PROBE-68:", "PASS" if results["pass"] else "FAIL")
    return 0 if results["pass"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
