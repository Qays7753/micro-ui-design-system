#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""debug_focus.py — لماذا لا تصل الكتابة الثانية إلى الحقل؟"""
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
        page.on("console", lambda m: print("CONSOLE:", m.type, m.text[:200]) if m.type in ("error", "warning") else None)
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

        tap("[data-sim-ask-target]")
        page.wait_for_selector(".mds-ask-panel", timeout=9000)
        time.sleep(1.2)
        page.locator(".mds-ask-panel-field").first.tap()
        page.keyboard.type("كم دخل هذا الأسبوع؟", delay=14)
        print("typed1:", page.evaluate("() => document.querySelector('.mds-ask-panel-field').value"))
        tap(".mds-ask-panel-send")
        page.wait_for_selector(".mds-ask-computed", timeout=15000)
        time.sleep(0.6)
        state = page.evaluate("""() => ({
          active: document.activeElement ? document.activeElement.className.toString().slice(0,40) : 'none',
          val: document.querySelector('.mds-ask-panel-field').value,
        })""")
        print("after answer:", state)
        page.locator(".mds-ask-panel-field").first.tap()
        page.wait_for_timeout(200)
        state = page.evaluate("""() => ({
          active: document.activeElement ? document.activeElement.className.toString().slice(0,40) : 'none',
          val: document.querySelector('.mds-ask-panel-field').value,
        })""")
        print("after tap2:", state)
        page.keyboard.type("سجّل مصروف طباعة ملصقات", delay=14)
        state = page.evaluate("""() => ({
          active: document.activeElement ? document.activeElement.className.toString().slice(0,40) : 'none',
          val: document.querySelector('.mds-ask-panel-field').value,
        })""")
        print("after typing2:", state)

        def tap(sel):
            box = page.locator(sel).first.bounding_box(timeout=6000)
            page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)

        tap(".mds-ask-panel-send")
        page.wait_for_selector(".mds-ask-panel-amount-input", timeout=12000)
        print("amount mode reached")
        page.wait_for_selector(".mds-ask-panel-keypad", timeout=6000)
        tap(".mds-ask-panel-keypad button:has-text('7')")
        page.wait_for_selector(".mds-ask-panel-send", timeout=6000)
        print("send visible after 7 · input value:", page.evaluate("() => document.querySelector('.mds-ask-panel-amount-input').value"))
        box = page.locator(".mds-ask-panel-send").first.bounding_box()
        print("send box:", box)
        time.sleep(0.4)
        tap(".mds-ask-panel-send")
        print("amount sent · input value after:", page.evaluate("() => { const i = document.querySelector('.mds-ask-panel-amount-input'); return i ? i.value : 'GONE'; }"))
        time.sleep(3.0)
        html = page.evaluate("""() => {
          const t = [...document.querySelectorAll('.mds-ask-panel-conversation > *')].map(e => e.className.toString().slice(0,50) + ' :: ' + (e.textContent||'').trim().slice(0,30));
          return t.join(' | ');
        }""")
        print("conversation:", html[:800])
        browser.close()


main()
