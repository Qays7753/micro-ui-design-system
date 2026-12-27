#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""debug_ask_walk.py — فحص تفصيلي لرحلة اسأل في البناء (مؤقت للتشخيص)."""
import os
import sys
import time

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
URL = "http://127.0.0.1:5077/micro-ui-design-system/"


def snap(page, label):
    txt = page.evaluate("""() => {
    const panel = document.querySelector('.mds-ask-panel');
    if (!panel) return 'NO PANEL';
    const out = [];
    for (const el of panel.querySelectorAll('textarea, input, button, .mds-ask-replies, .mds-ask-draft-card, .mds-ask-user-message, .mds-ask-answer, .mds-keypad')) {
      const r = el.getBoundingClientRect();
      const t = (el.textContent || '').trim().slice(0, 25);
      out.push(`${el.tagName}.${(el.className.toString()||'').slice(0,44)} «${t}» ${Math.round(r.width)}x${Math.round(r.height)} @${Math.round(r.x)},${Math.round(r.y)}`);
    }
    return out.slice(0, 40).join('\\n');
  }""")
    print(f"---- {label} ----")
    print(txt)


def main():
    sys.path.insert(0, HERE)
    import sim_server
    sim_server.serve(os.path.join(HERE, "..", "dist"), 5077)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={"width": 360, "height": 740}, has_touch=True, is_mobile=True, locale="ar")
        page = ctx.new_page()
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
        snap(page, "landing")
        page.locator(".mds-ask-panel-field").first.tap()
        page.wait_for_timeout(120)
        page.keyboard.type("سجّل مصروف طباعة ملصقات", delay=14)
        tap(".mds-ask-panel-send")
        time.sleep(2.0)
        tap(".mds-ask-panel-send")
        time.sleep(2.0)
        snap(page, "after send")
        page.wait_for_selector(".mds-ask-panel-amount-input", timeout=12000)
        snap(page, "amount mode")
        keys = page.evaluate("""() => [...document.querySelectorAll('.mds-keypad-key')].map(b => (b.textContent||'').trim())""")
        print("keypad keys:", keys)
        tap(".mds-ask-panel-keypad button:has-text('7')")
        time.sleep(0.6)
        snap(page, "after key tap 7")
        time.sleep(0.6)
        snap(page, "after key tap 1")
        tap(".mds-ask-panel-send")
        time.sleep(2.2)
        snap(page, "after amount send")
        page.wait_for_selector(".mds-ask-replies", timeout=12000)
        tap(".mds-ask-reply")
        page.wait_for_selector(".mds-ask-draft-card", timeout=12000)
        time.sleep(0.6)
        snap(page, "card")
        tap(".mds-ask-draft-card button:has-text('تعديل')")
        time.sleep(1.0)
        snap(page, "editing")
        btn = page.locator(".mds-ask-draft-card button:has-text('تم')")
        print("done btn count:", btn.count())
        if btn.count() > 0:
            tap(".mds-ask-draft-card button:has-text('تم')")
        time.sleep(1.0)
        snap(page, "after-done")
        tap(".mds-ask-draft-card button:has-text('تأكيد')")
        for i in range(9):
            time.sleep(0.4)
            st = page.evaluate("""() => {
              const c = document.querySelector('.mds-ask-draft-card');
              const panel = document.querySelector('.mds-ask-panel');
              return (c ? c.className.toString().slice(0,60) : 'no-card') + ' | panel=' + (panel ? 'yes' : 'no');
            }""")
            print(f"t+{0.4*(i+1):.1f}s:", st)
        browser.close()


main()
