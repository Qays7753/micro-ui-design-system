#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""debug_edit_write.py — سيناريو التعديل بالكتابة: هل يظهر «عدّلتها:» بلا بطاقته؟"""
import os
import sys
import time

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
URL = "http://127.0.0.1:5077/micro-ui-design-system/"


def main():
    sys.path.insert(0, HERE)
    import sim_server
    sim_server.serve(os.path.join(HERE, "..", "dist"), 5077)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={"width": 360, "height": 740}, has_touch=True, is_mobile=True, locale="ar")
        page = ctx.new_page()
        page.on("pageerror", lambda e: print("PAGEERROR:", str(e)[:300]))
        page.goto(URL, wait_until="networkidle")
        page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
        time.sleep(0.9)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=9000)
        time.sleep(1.2)

        def tap(sel):
            box = page.locator(sel).first.bounding_box(timeout=6000)
            page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)

        def turns():
            return page.evaluate("""() => [...document.querySelectorAll('.sim-ask-turn')].map((t, i) => {
              const a = t.querySelector('.mds-ask-answer');
              const c = t.querySelector('.mds-ask-draft-card');
              return `${i}: msg=${(t.querySelector('.mds-ask-user-message')?.textContent||'').slice(0,18)} ans=${a ? (a.textContent||'').slice(0,20) : 'NONE'} card=${c ? c.className.toString().slice(0,44) : 'NONE'}`;
            })""")

        tap("[data-sim-ask-target]")
        page.wait_for_selector(".mds-ask-panel", timeout=9000)
        time.sleep(1.2)
        page.locator(".mds-ask-panel-field").first.fill("سجّل مصروف طباعة ملصقات")
        tap(".mds-ask-panel-send")
        page.wait_for_selector(".mds-ask-answer:has-text('كم دفعت؟')", timeout=12000)
        page.wait_for_selector(".mds-ask-panel-keypad", timeout=6000)
        tap(".mds-ask-panel-keypad button:has-text('7')")
        page.wait_for_selector(".mds-ask-panel-send", timeout=6000)
        time.sleep(0.3)
        tap(".mds-ask-panel-send")
        page.wait_for_selector(".mds-ask-replies", timeout=12000)
        tap(".mds-ask-reply")
        page.wait_for_selector(".mds-ask-draft-card", timeout=12000)
        time.sleep(0.5)
        print("== card pending ==")
        for t in turns():
            print(" ", t)
        # التعديل بالكتابة: «خليها 8»
        page.locator(".mds-ask-panel-field").first.fill("خليها 8")
        tap(".mds-ask-panel-send")
        time.sleep(2.2)
        print("== after edit-by-writing (2.2s) ==")
        for t in turns():
            print(" ", t)
        browser.close()


main()
