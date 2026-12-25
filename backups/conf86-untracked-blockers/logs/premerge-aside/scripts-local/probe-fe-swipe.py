#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-fe-swipe — إثبات حي لقذف 73أ: السحب لأعلى على قائمة اليوم يطوي
الشهر إلى صف أسبوع، والسحب لأسفل يعيده، والتخزين يبقى بين الزيارات.
على 390×844 كروميوم، دور المالك، شاشة الطلبات."""
import importlib.util
import json
import shutil
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)


def enter_owner(page, keep_storage=False):
    if not keep_storage:
        page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="load")
    page.wait_for_selector("[data-sim-role-screen], [data-sim-screen]", timeout=15000)
    if page.evaluate("() => Boolean(document.querySelector('[data-sim-role-screen]'))"):
        # الجلسة لم تبقَ (بيئة نظيفة) — دخول الدور من جديد
        page.wait_for_timeout(600)
        dsc.tap(page, '[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")', "owner")
        page.wait_for_selector("[data-sim-screen]", timeout=10000)
    t0 = time.time()
    while time.time() - t0 < 12:
        if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
            break
        page.wait_for_timeout(200)
    page.wait_for_timeout(2500)
    if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet');"
            " const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));"
            " if (b) b.click(); }")
        page.wait_for_timeout(700)


def state(page):
    return page.evaluate(
        """() => ({
          collapsed: Boolean(document.querySelector('.mds-month-grid--collapsed')),
          weeks: document.querySelectorAll('.mds-month-week').length,
          stored: localStorage.getItem('micro-sim:orders-collapse'),
          selectedWeekHasSelected: Boolean(
            document.querySelector('.mds-month-week--collapsed button[aria-pressed],'
            + ' .mds-month-week--collapsed .mds-month-cell-button--selected')),
        })""")


def main():
    out_dir = REPO / "reports" / "fe-a1"
    out_dir.mkdir(parents=True, exist_ok=True)
    sim_dist = REPO / "ds" / "sim" / "dist"
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to(sim_dist.resolve())
    results = {}
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=3, has_touch=True, is_mobile=True)
            page.goto(url, wait_until="load")
            page.evaluate(
                "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                " for (const r of await regs) await r.unregister();"
                " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
            enter_owner(page)
            dsc._goto_screen(page, "owner", "orders")
            page.wait_for_timeout(900)
            results["before"] = state(page)
            page.screenshot(path=str(out_dir / "swipe-1-month-v390.png"))
            box = page.evaluate(
                "() => { const r = document.querySelector('.sim-month-strip').getBoundingClientRect();"
                " return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }")
            # القذفة لأعلى
            page.mouse.move(box["x"], box["y"])
            page.mouse.down()
            page.mouse.move(box["x"], box["y"] - 70, steps=3)
            page.mouse.up()
            page.wait_for_timeout(700)
            results["after_up"] = state(page)
            page.screenshot(path=str(out_dir / "swipe-2-collapsed-v390.png"))
            # القذفة لأسفل — أعِد قياس صندوق المنطقة بعد انكماش الشهر
            box = page.evaluate(
                "() => { const r = document.querySelector('.sim-month-strip').getBoundingClientRect();"
                " return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }")
            page.mouse.move(box["x"], box["y"])
            page.mouse.down()
            page.mouse.move(box["x"], box["y"] + 80, steps=3)
            page.mouse.up()
            page.wait_for_timeout(700)
            results["after_down"] = state(page)
            page.screenshot(path=str(out_dir / "swipe-3-month-back-v390.png"))
            # التخزين بين الزيارات: أعد التحميل بعد طي جديد
            page.mouse.move(box["x"], box["y"])
            page.mouse.down()
            page.mouse.move(box["x"], box["y"] - 70, steps=3)
            page.mouse.up()
            page.wait_for_timeout(600)
            # إعادة الزيارة: التخزين يبقى (لا مسح) — والدور قد يحتاج دخولاً
            if page.evaluate("() => Boolean(document.querySelector('[data-sim-role-screen]'))"):
                dsc.tap(page, '[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")', "owner")
                page.wait_for_selector("[data-sim-screen]", timeout=10000)
                page.wait_for_timeout(2500)
            dsc._goto_screen(page, "owner", "orders")
            page.wait_for_timeout(900)
            results["after_reload"] = state(page)
            page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    with open(out_dir / "swipe-73a.json", "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=1)
    print(json.dumps(results, ensure_ascii=False))
    print("SAVED", out_dir / "swipe-73a.json")


if __name__ == "__main__":
    main()
