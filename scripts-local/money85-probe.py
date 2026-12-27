#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""فحوص القرار 85 بالقياس الحي (chromium ‏360×780 بخط 100%): ألوان رأس
اليوم والمبالغ والدوائر بالقيم المحسوبة لا بالعين، وشارة ح9، وبلاطتا
لك/عليك، والمحفظة، وورقة الدين، وف16 (الأشكال الثلاثة بالأبيض والأسود)."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds/sim/tools"))
import sim_server  # noqa: E402

sim_server.serve(str(ROOT / "ds/sim/dist"), 5077)
URL = "http://127.0.0.1:5077/micro-ui-design-system/"

from playwright.sync_api import sync_playwright  # noqa: E402

sys.path.insert(0, str(ROOT / "tools"))
from browser_support import chromium_launch_options  # noqa: E402

OUT = Path("/tmp/money85-shots")
OUT.mkdir(exist_ok=True)

PROBE = """(sel) => {
  const el = document.querySelector(sel);
  if (!el) return null;
  return { color: getComputedStyle(el).color, text: (el.textContent ?? '').slice(0, 60) };
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(**chromium_launch_options())
    page = browser.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
    page.goto(URL)
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)

    def tap(sel, timeout=8000):
        el = page.locator(sel).first
        el.scroll_into_view_if_needed(timeout=timeout)
        el.tap(timeout=timeout)

    def enter_owner():
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("مالك")').first.tap()
        page.wait_for_selector('.mds-context-bar', timeout=10000)
        page.wait_for_timeout(600)

    enter_owner()
    tap('[role="tab"]:has-text("المالية")')
    page.wait_for_timeout(900)

    print("== المالية ==")
    print("بلاطة لك:", page.evaluate(PROBE, '.mds-tile .mds-money--in'))
    print("بلاطة عليك:", page.evaluate(PROBE, '.mds-tile .mds-money--out'))
    print("محفظة (سالب):", page.evaluate(PROBE, '.sim-funds-wallet .mds-money--below'))
    print("محفظة شارة:", page.evaluate(
        "() => { const b = [...document.querySelectorAll('.sim-funds-wallet .mds-status-badge')].map((x) => x.textContent + '/' + getComputedStyle(x).color); return b; }"
    ))
    print("دين لك صف:", page.evaluate(PROBE, '#finance-for-you .mds-balance-row .mds-money--in'))
    print("دين عليك صف:", page.evaluate(PROBE, '#finance-against-you .mds-balance-row .mds-money--out'))
    print("مسودة صف فئة:", page.evaluate(
        "() => { const r = [...document.querySelectorAll('.mds-movement-row')].find((x) => x.textContent.includes('طباعة ملصق')); return r ? r.className : null; }"
    ))
    print("شارة ح9 في قسم الحركات:", page.evaluate(
        "() => { const b = [...document.querySelectorAll('.mds-status-badge')].find((x) => x.textContent === 'صارت تحت الصفر'); return b ? getComputedStyle(b).color + ' | ' + b.closest('.mds-movement-row')?.className : null; }"
    ))
    # ف11: البطاقة الغامقة بلا شارة (الكلي موجب والمحفظة تحت الصفر)
    print("ف11 بطل بلا شارة:", page.evaluate(
        "() => { const h = document.querySelector('.mds-hero-surface'); return { badges: [...h.querySelectorAll('.mds-status-badge')].map((b) => b.textContent) }; }"
    ))

    print("== الحركات ==")
    tap('button:has-text("الكل")')
    page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=10000)
    page.wait_for_timeout(900)
    # يوم 27/11: رأس اليوم
    print("رأس يوم 27 دخل:", page.evaluate(PROBE, '.sim-mov-head .mds-money--in'))
    print("رأس يوم 27 خرج:", page.evaluate(PROBE, '.sim-mov-head .mds-money--out'))
    print("رأس الوحدة مخفية:", page.evaluate(
        "() => { const u = document.querySelector('.sim-mov-head .mds-money-unit'); return u ? getComputedStyle(u).display : 'no-unit-el'; }"
    ))
    # صف داخل/خارج/تحويل — الألوان المحسوبة
    print("صف داخل لون:", page.evaluate(PROBE, '.mds-movement-row--in .mds-money--in'))
    print("صف خارج لون:", page.evaluate(PROBE, '.mds-movement-row--out .mds-money--out'))
    print("صف تحويل لون:", page.evaluate(PROBE, '.mds-transfer-row .mds-money--transfer'))
    # ف16: الأشكال الثلاثة بالرمادي — الامتلاء يفرّق
    print("ف16 أشكال:", page.evaluate(
        """() => {
          const svgOf = (row) => {
            const svg = row?.querySelector('.mds-movement-row-icon svg, .mds-transfer-row-icon svg, svg.mds-icon');
            if (!svg) return null;
            const paths = [...svg.querySelectorAll('path')];
            return { fill: paths.map((p) => p.getAttribute('fill')).join(','), stroke: getComputedStyle(svg).color };
          };
          const inRow = [...document.querySelectorAll('.mds-movement-row--in')][0];
          const outRow = [...document.querySelectorAll('.mds-movement-row--out')][0];
          const trRow = document.querySelector('.mds-transfer-row');
          return { inRow: svgOf(inRow), outRow: svgOf(outRow), trRow: svgOf(trRow) };
        }"""
    ))
    # يوم 22/11: شارة ح9
    print("ح9 شارة (يوم 22):", page.evaluate(
        """() => {
          const head = [...document.querySelectorAll('.sim-mov-head')].find((h) => h.textContent.includes('22/11/2026'));
          if (!head) return 'day-not-in-dom';
          head.scrollIntoView();
          const g = head.closest('.sim-mov-group');
          const b = [...g.querySelectorAll('.mds-status-badge')].find((x) => x.textContent === 'صارت تحت الصفر');
          return b ? getComputedStyle(b).color : null;
        }"""
    ))
    page.wait_for_timeout(400)
    # لقطة يوم 22 (ح9 وشارة العبور) ويوم 26 (التحويل)
    page.evaluate(
        """() => {
          const head = [...document.querySelectorAll('.sim-mov-head')].find((h) => h.textContent.includes('22/11/2026'));
          head?.scrollIntoView({ block: 'start' });
        }"""
    )
    page.wait_for_timeout(500)
    page.screenshot(path=str(OUT / "18-movements-day22.png"))
    page.evaluate(
        """() => {
          const head = [...document.querySelectorAll('.sim-mov-head')].find((h) => h.textContent.includes('26/11/2026'));
          head?.scrollIntoView({ block: 'start' });
        }"""
    )
    page.wait_for_timeout(500)
    page.screenshot(path=str(OUT / "19-movements-day26-transfer.png"))

    print("== ورقة الدين (لك متأخرة) ==")
    page.keyboard.press("Escape")
    page.wait_for_timeout(400)
    page.go_back()
    page.wait_for_timeout(700)
    tap('#finance-for-you .mds-balance-row:has-text("أبو محمد")')
    page.wait_for_timeout(800)
    print("متأخر شارة:", page.evaluate(
        "() => { const b = [...document.querySelectorAll('.mds-object-sheet .mds-status-badge')].map((x) => x.textContent + '/' + getComputedStyle(x).color); return b; }"
    ))
    print("دين المتبقي:", page.evaluate(PROBE, '.mds-object-sheet .mds-object-row .mds-money--in'))
    page.keyboard.press("Escape")
    page.wait_for_timeout(500)

    browser.close()
print("PROBE DONE")
