#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a4-2c-four-pages.py — الجزء 2 بند 3: فحص العناوين/الصفوف الثابتة
في الصفحات الأربع الأخرى داخل البحث (المالية، مشروعي الآن، التوصيل،
السوق) للعطل نفسه: صف ثابت يحجز مكان شريط سياق ليس داخل حاوية التمرير
(يلتصق 56 تحت شريط البحث) أو يرسم فوقه غيره أو يختفي تحته.
Usage: uv run python probe-a4-2c-four-pages.py
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

BASE = sim_server.SIM_URL

STICKY_JS = """() => {
  const scroller = document.querySelector('.mds-page-search-page');
  if (!scroller) return { err: 'no search page (المفتاح مطفأ؟)' };
  const sTop = scroller.getBoundingClientRect().top;
  // كل ذرية ثابتة ظاهرة داخل صفحة البحث
  const out = [];
  for (const el of scroller.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    if (cs.position !== 'sticky') continue;
    const b = el.getBoundingClientRect();
    if (b.width <= 0 || b.height <= 0) continue;
    // هل علِق فعلاً (وصل حد التثبيت) — قربه من أعلى الحاوية
    out.push({
      cls: (el.className || '').toString().split(' ')[0].slice(0, 42),
      topCss: cs.top, y: Math.round(b.top), delta: Math.round(b.top - sTop),
      h: Math.round(b.height), z: cs.zIndex,
    });
  }
  // فريد أول 10
  const seen = new Set();
  const uniq = out.filter((x) => { const k = x.cls + x.topCss; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 10);
  return { scrollerTop: Math.round(sTop), scrollTop: scroller.scrollTop, sticky: uniq };
}"""


def open_tab(p, name):
    p.evaluate(
        "(n) => [...document.querySelectorAll('.mds-tab')]"
        ".find((x) => (x.textContent||'').includes(n))?.click()", name)
    p.wait_for_timeout(2200)


def main():
    dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))
    server = sim_server.serve(dist)
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        p = b.new_page(viewport={"width": 360, "height": 780}, is_mobile=True, has_touch=True)
        p.goto(BASE)
        p.wait_for_timeout(2600)
        p.evaluate(
            "() => {[...document.querySelectorAll('.mds-object-row')]"
            ".filter((x) => (x.textContent||'').includes('مالك'))"
            ".find((x)=>x.getBoundingClientRect().width>0)?.click()}"
        )
        p.wait_for_timeout(2400)
        for tab, scroll in (("المالية", 500), ("مشروعي الآن", 400), ("التوصيل", 300), ("السوق", 600)):
            open_tab(p, tab)
            # تمرير داخل صفحة البحث إلى منتصف الشاشة
            p.evaluate(
                "(s) => { const sc = document.querySelector('.mds-page-search-page'); if (sc) sc.scrollTop = s; }",
                scroll)
            p.wait_for_timeout(500)
            res = p.evaluate(STICKY_JS)
            print(f"── {tab}")
            if "err" in (res or {}):
                print("   ", res["err"])
                continue
            print(f"    scrollerTop={res['scrollerTop']} scrollTop={res['scrollTop']}")
            for s in res["sticky"]:
                mark = "  ← يلتصق تحت شريط البحث تماماً" if s["delta"] in (0, 8) else ("  ← تحت حد الشريط!" if 0 < s["delta"] < 0 or s["delta"] > 0 and s["delta"] >= 56 else "")
                print(f"    sticky {s['cls']}: top={s['topCss']} y={s['y']} delta={s['delta']} h={s['h']} z={s['z']}{mark}")
        p.close()
        b.close()
    server.shutdown()


main()
