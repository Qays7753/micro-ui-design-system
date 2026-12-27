#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a4-3-tools320.py — الجزء 3: شريط أدوات الطلبات على 320 —
يلتف إلى سطرين؟ مقارنة بالنموذج O03 (سطر واحد)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

BASE = sim_server.SIM_URL
KIT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "docs", "design-system", "design-kit", "6-orders", "screens"))

TOOLBAR_JS = """(sel) => {
  const root = document.querySelector(sel);
  if (!root) return { err: 'no ' + sel };
  const btns = [...root.querySelectorAll('button')];
  return {
    h: Math.round(root.getBoundingClientRect().height),
    rows: [...new Set(btns.map((b) => Math.round(b.getBoundingClientRect().top / 8) * 8))],
    btns: btns.map((b) => {
      const bb = b.getBoundingClientRect();
      const cs = getComputedStyle(b);
      return { label: (b.getAttribute('aria-label') || (b.textContent || '').slice(0, 12)).slice(0, 28),
               w: Math.round(bb.width), h: Math.round(bb.height), top: Math.round(bb.top) };
    }),
    label: (() => { const l = root.querySelector('.mds-period-label-text'); return l ? { text: l.textContent, w: Math.round(l.getBoundingClientRect().width) } : null; })(),
  };
}"""


def main():
    dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))
    server = sim_server.serve(dist)
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # النموذج O03 على 320
        for w in (320, 360):
            pm = b.new_page(viewport={"width": w, "height": 780}, is_mobile=True, has_touch=True)
            pm.goto(f"file://{KIT}/O03.html")
            pm.wait_for_timeout(350)
            print(f"── O03 النموذج @{w}")
            print("  ", pm.evaluate(TOOLBAR_JS, ".tr"))
            pm.close()
        # البناء
        for w in (320, 360):
            p = b.new_page(viewport={"width": w, "height": 780}, is_mobile=True, has_touch=True)
            p.goto(BASE)
            p.wait_for_timeout(2600)
            p.evaluate(
                "() => {[...document.querySelectorAll('.mds-object-row')]"
                ".filter((x) => (x.textContent||'').includes('مالك'))"
                ".find((x)=>x.getBoundingClientRect().width>0)?.click()}"
            )
            p.wait_for_timeout(2400)
            p.evaluate(
                "() => [...document.querySelectorAll('.mds-tab')]"
                ".find((x) => (x.textContent||'').includes('الطلبات'))?.click()"
            )
            p.wait_for_timeout(2000)
            for view in ("list", "calendar"):
                p.evaluate(
                    f"() => [...document.querySelectorAll('button')]"
                    f".find((x) => (x.getAttribute('aria-label')||'').includes('اعرض ك{view if view=='list' else 'تقويم'}'))?.click()"
                )
                p.wait_for_timeout(1400)
            print(f"── البناء @{w} (قائمة)")
            print("  ", p.evaluate(TOOLBAR_JS, ".sim-ordcal-tools"))
            p.close()
        b.close()
    server.shutdown()


main()
