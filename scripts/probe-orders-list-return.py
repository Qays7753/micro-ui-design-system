#!/usr/bin/env python3
"""Probe: reproduce the touch_audit O-14 journey state at the فستان خطوبة tap.

Same entry as touch_audit (owner role), visit الطلبات (leave it as list),
go to التوصيل, come back to الطلبات, and dump what the screen actually
holds (month grid? agenda rows? which order rows exist?).
"""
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

    # enter owner (same as touch_audit's enter_owner_with_devbar)
    page.locator('.mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    time.sleep(1.0)

    def body():
        return page.evaluate("document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')")

    # الطلبات tab
    page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
    time.sleep(0.8)
    print("after tab:", body())

    # switch to list (same as audit)
    list_already = page.evaluate("(() => !document.querySelector('.mds-month-grid'))()")
    print("list_already:", list_already)
    if not list_already:
        page.locator('button[aria-label="اعرض كقائمة"]').first.tap()
        time.sleep(0.6)
    rows = page.evaluate("(() => [...document.querySelectorAll('.mds-order-row')].map((r) => r.textContent.slice(0, 30)))()")
    print("orders rows now:", rows[:6], "count:", len(rows))

    # التوصيل tab
    page.locator('.mds-tab-bar button:has-text("التوصيل")').first.tap()
    time.sleep(0.8)
    print("delivery body:", body())

    # back to الطلبات tab
    page.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
    time.sleep(0.8)
    print("back at:", body())
    state = page.evaluate("""(() => ({
      layers: [...document.querySelectorAll('.sim-screen-layer')].map((l) => l.getAttribute('data-ds-screen')),
      monthGrid: Boolean(document.querySelector('.mds-month-grid')),
      agenda: Boolean(document.querySelector('.mds-agenda-list')),
      toggleLabel: document.querySelector('button[aria-label="اعرض كقائمة"], button[aria-label="اعرض كتقويم"]')?.getAttribute('aria-label') ?? null,
      orderRows: [...document.querySelectorAll('.mds-order-row')].map((r) => r.textContent.slice(0, 30)),
    }))()""")
    print("state after return:", state)
    b.close()

srv.shutdown()
