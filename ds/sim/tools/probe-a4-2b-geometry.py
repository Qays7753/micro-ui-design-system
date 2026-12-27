#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a4-2b — هندسة العناصر عند scrollTop=0 داخل صفحة البحث."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

BASE = sim_server.SIM_URL

JS = """() => {
  const scroller = document.querySelector('.mds-page-search-page');
  const q = (sel) => { const el = document.querySelector(sel); if (!el) return null;
    const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    return { sel, top: Math.round(b.top), h: Math.round(b.height), pos: cs.position, topCss: cs.top, overflowY: cs.overflowY, marginTop: cs.marginTop, marginBottom: cs.marginBottom, z: cs.zIndex }; };
  return {
    scroller: { top: Math.round(scroller.getBoundingClientRect().top), clientH: scroller.clientHeight, scrollH: scroller.scrollHeight, paddingTop: getComputedStyle(scroller).paddingTop },
    items: ['.sim-ordcal', '.sim-ordcal-tools', '.mds-agenda-list', '.mds-agenda-list-scroll', '.mds-agenda-list-group', '.mds-agenda-list-heading--day', '.sim-screen--searchnext', '.mds-page-search', '.mds-page-search-bar'].map(q),
  };
}"""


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
        p.evaluate(
            "() => [...document.querySelectorAll('.mds-tab')]"
            ".find((x) => (x.textContent||'').includes('الطلبات'))?.click()"
        )
        p.wait_for_timeout(2000)
        p.evaluate(
            "() => [...document.querySelectorAll('button')]"
            ".find((x) => (x.getAttribute('aria-label')||'').includes('اعرض كقائمة'))?.click()"
        )
        p.wait_for_timeout(1600)
        res = p.evaluate(JS)
        print("scroller:", res["scroller"])
        for it in res["items"]:
            print(" ", it)
        p.close()
        b.close()
    server.shutdown()


main()
