#!/usr/bin/env python3
"""Probe: tap «اخرج» in the booking-form exit ConfirmSheet and observe."""
import os
import sys
import time

SIM = "/home/z/my-project/micro-ui-design-system/ds/sim"
sys.path.insert(0, os.path.join(SIM, "tools"))
import sim_server

srv = sim_server.serve(os.path.join(SIM, "dist"), 5077)
print("serving", sim_server.SIM_URL, flush=True)

from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(args=["--force-device-scale-factor=3"])
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True,
                        is_mobile=True, device_scale_factor=3, locale="ar")
    page = ctx.new_page()
    page.goto(sim_server.SIM_URL, wait_until="networkidle")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await regs.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="networkidle")

    page.locator('.mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    time.sleep(1.2)
    page.locator('.mds-tab-bar button:has-text("التوصيل")').first.tap()
    time.sleep(0.8)
    page.locator('.sim-delivery-grid .mds-driver-card >> nth=0').first.tap()
    time.sleep(0.8)
    print("driverFile:", page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')"))

    bar = page.locator('.mds-action-bar button').first
    print("bar button text:", bar.inner_text())
    bar.tap()
    time.sleep(0.8)
    print("after booking tap:", page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')"))

    page.locator('.mds-context-bar button[aria-label="رجوع"]').first.tap()
    time.sleep(0.7)
    sheets = page.evaluate("(() => [...document.querySelectorAll('.mds-sheet')].map((s) => ({ label: s.getAttribute('aria-label'), cls: s.className.slice(0, 80) })))()")
    print("sheets after back:", sheets)

    btn = page.locator('.mds-sheet button:has-text("اخرج")').first
    print("btn count:", page.locator('.mds-sheet button:has-text("اخرج")').count())
    box = btn.bounding_box()
    print("btn box:", box)
    if box:
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    time.sleep(1.0)
    print("after اخرج tap — screen:", page.evaluate("document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')"))
    print("sheets:", page.evaluate("(() => [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label'))])()" if False else "(() => [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label')))()"))
    b.close()

srv.shutdown()
