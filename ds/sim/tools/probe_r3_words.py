#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_r3_words — أمر الجولة 3 البند 2: كلمتا TEXTS الدفعة 3:
(1) عنوان صفحة السائقين «السائقون» بدل «دليل السائقين»؛ (2) بعد «عند»
«سائقين» لا «سائقان» — في مربع التوصيل الثاني وفي بطاقة المجموع
(صفحة المبالغ)، و«سائقان» في سطر النتيجة تبقى كما هي.

يقيس بلمس حقيقية على chromium ‏360×780: المالك يدخل التوصيل فيقرأ
المربعين، يفتح الدليل فيقرأ عنوان الشريط، يدخل صفحة المبالغ فيقرأ
بطاقة المجموع، ويعود للدليل فيقرأ سطر النتيجة (المثنى مرفوعاً).
Usage: uv run python ds/sim/tools/probe_r3_words.py
"""
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5099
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
    box = loc.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, settle_ms)


def run():
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        settle(page, 400)

        # دور المالك
        owner = page.locator(".mds-object-row", has_text="مالك").first
        owner.wait_for(state="visible", timeout=9000)
        tap(page, owner, 900)

        # تبويب التوصيل
        tab = page.locator(".mds-tab", has_text="التوصيل").first
        tab.wait_for(state="visible", timeout=9000)
        tap(page, tab, 900)

        # (2) مربع المبالغ: «عند سائقين» (المثنى مجروراً بعد الجار)
        money_tile = page.locator(".sim-delivery-tiles .mds-tile").filter(has_text="عند سائقين").first
        tile_text = money_tile.inner_text()
        check("مربع المبالغ: «عند سائقين» لا «عند سائقان»", "عند سائقين" in tile_text and "سائقان" not in tile_text, tile_text.replace("\n", " · "))

        # بطاقة المجموع في صفحة المبالغ
        tap(page, money_tile, 900)
        facts = page.locator(".mds-balance-facts").first
        facts_text = facts.inner_text()
        check("بطاقة المجموع: «عند سائقين»", "عند سائقين" in facts_text and "سائقان" not in facts_text, facts_text.replace("\n", " · "))
        # الرجوع إلى التوصيل
        back = page.locator('button[aria-label="رجوع إلى التوصيل"]').first
        tap(page, back, 900)

        # (1) عنوان صفحة السائقين: «السائقون» — المربع الغامق يفتح الدليل
        book_tile = page.locator(".sim-delivery-tiles .mds-tile", has_text="احجز توصيلاً").first
        tap(page, book_tile, 900)
        title_el = page.locator('.mds-context-bar-h1').first
        title_text = title_el.inner_text() if title_el.count() else ""
        check("عنوان صفحة السائقين: «السائقون»", "السائقون" in title_text and "دليل" not in title_text, f"title={title_text}")

        # سطر النتيجة كما هو (كلمة العدد بلا «عند») — لم يُمسّ
        result_line = page.locator(".mds-result-line").first
        rl_text = result_line.inner_text() if result_line.count() else ""
        check("سطر النتيجة كما هو (بلا «عند»)", bool(rl_text) and "عند" not in rl_text.split("\n")[0] and "سائق" in rl_text, rl_text.replace("\n", " · ")[:80])

        page.close()
        ctx.close()
        browser.close()


run()
out = os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "drivers-guide", "r3-words.json")
with open(out, "w", encoding="utf-8") as f:
    import json
    json.dump({"pass": OK_ALL, "checks": RESULTS}, f, ensure_ascii=False, indent=1)
print(("PASS" if OK_ALL else "FAIL") + " — " + out)
sys.exit(0 if OK_ALL else 1)
