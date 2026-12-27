#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-ask-peek — قياس شريط اقتراحات «اسأل» لتفسير فشل 13.38 (البند 185):
هل يفيض الشريط بلا رقاقة مقطوعة عند الحافة (لا إطلالة من التالي)؟
الطقم صباحي قبل 12 ونهاري بعدها (AskScreen: hour < 12) — والوسيط --hour
يزيّف ساعة الصفحة لتكرار القياس على الطقمين في أي وقت.

Usage: uv run python scripts-local/probe-ask-peek.py [--hour 11]
"""
import os
import sys
import time

TOOLS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ds', 'sim', 'tools')
sys.path.insert(0, os.path.abspath(TOOLS))
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ds', 'sim', 'dist'))
sim_server.serve(DIST, 5077)
URL = 'http://127.0.0.1:5077/micro-ui-design-system/'

HOUR = 11
if '--hour' in sys.argv:
    HOUR = int(sys.argv[sys.argv.index('--hour') + 1])

MEASURE = r"""(() => {
  const strip = document.querySelector('.mds-ask-panel-suggestions');
  if (!strip) return { found: false };
  const r = strip.getBoundingClientRect();
  const cs = getComputedStyle(strip);
  const peekMin = 24;
  const chips = [...strip.children].map((c) => {
    const b = c.getBoundingClientRect();
    return {
      text: (c.textContent || '').slice(0, 24),
      w: Math.round(b.width),
      left: Math.round(b.left), right: Math.round(b.right),
      cutLeft: b.left < r.left - 1 && (b.right - r.left) >= peekMin,
      cutRight: (r.right - b.left) >= peekMin && b.right > r.right + 1,
    };
  });
  return {
    found: true,
    hour: new Date().getHours(),
    container: { w: Math.round(r.width), left: Math.round(r.left), right: Math.round(r.right) },
    scrollW: strip.scrollWidth, clientW: strip.clientWidth,
    overflow: strip.scrollWidth - strip.clientWidth,
    padEnd: cs.paddingInlineEnd,
    snap: cs.scrollSnapType,
    peek: chips.some((c) => c.cutLeft || c.cutRight),
    chips,
  };
})()"""

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={'width': 360, 'height': 780}, has_touch=True, is_mobile=True, locale='ar')
    page = ctx.new_page()
    # تزييف الساعة قبل أي سكربت (AskScreen يقرأ new Date().getHours())
    page.clock.install(time=f'2026-12-23T{HOUR:02d}:30:00')
    page.goto(URL, wait_until='networkidle')
    page.evaluate("async () => { try { const rs = await navigator.serviceWorker.getRegistrations(); for (const r of rs) await r.unregister(); const ks = await caches.keys(); for (const k of ks) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=8000)
    time.sleep(0.6)
    ask_btn = page.locator('button[aria-label*="اسأل"], .sim-ask-fab, [data-ds-check*="ask"]').first
    if ask_btn.count() == 0:
        ask_btn = page.locator('button:has-text("اسأل")').last
    ask_btn.tap(timeout=6000)
    time.sleep(1.2)
    m = page.evaluate(MEASURE)
    print(f'== hour(faked): {HOUR} ==')
    if not m.get('found'):
        print('strip NOT FOUND')
    else:
        print('page-hour:', m['hour'], '| container:', m['container'], '| scrollW:', m['scrollW'], '| clientW:', m['clientW'], '| overflow:', m['overflow'])
        print('padEnd:', m['padEnd'], '| snap:', m['snap'], '| PEEK:', m['peek'])
        for c in m['chips']:
            print('  chip:', c)
    page.screenshot(path=f'/tmp/ask-peek-h{HOUR}.png')
    browser.close()
