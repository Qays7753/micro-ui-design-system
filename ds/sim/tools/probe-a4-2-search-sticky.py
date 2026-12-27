#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a4-2-search-sticky.py — تشخيص أمر المالك 27/12 الجزء 2:
شريط أدوات القائمة يختفي داخل mds-page-search-page (عنوان «اليوم»
الثابت يُرسم فوقه). يقيس على بناء SEARCH_NEXT_READY=1 (sed مؤقت):
- عرض القائمة: موضع الشريط والعنوان الثابت عند تمريرات مختلفة،
  وأي عنصر يظهر فعلاً عند نقاط أزرار الشريط (elementsFromPoint).
- التمرير إلى آخر القائمة (هل الشريط يبقى؟ هل يختفي؟).
Usage: uv run python probe-a4-2-search-sticky.py
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

BASE = sim_server.SIM_URL

MEASURE_JS = """(scrollTop) => {
  const scroller = document.querySelector('.mds-page-search-page');
  if (!scroller) return { err: 'no .mds-page-search-page' };
  if (scrollTop !== null) scroller.scrollTop = scrollTop;
  const tools = document.querySelector('.sim-ordcal-tools');
  const heads = [...document.querySelectorAll('.mds-agenda-list-heading--day')];
  const head = heads[0];
  const r = (el) => { const b = el.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom), Math.round(b.left), Math.round(b.right)]; };
  const out = {
    scroller: { top: Math.round(scroller.getBoundingClientRect().top), h: scroller.clientHeight, scrollH: scroller.scrollHeight, scrollTop: scroller.scrollTop },
    tools: tools ? { rect: r(tools), pos: getComputedStyle(tools).position, top: getComputedStyle(tools).top, z: getComputedStyle(tools).zIndex } : null,
    head: head ? { rect: r(head), pos: getComputedStyle(head).position, top: getComputedStyle(head).top, z: getComputedStyle(head).zIndex, text: (head.textContent||'').slice(0,20) } : null,
  };
  // elementsFromPoint عند مراكز أزرار الشريط (لو ظاهرة)
  if (tools) {
    const btns = [...tools.querySelectorAll('button')];
    out.buttons = btns.map((b) => {
      const bb = b.getBoundingClientRect();
      const cx = bb.left + bb.width / 2, cy = bb.top + bb.height / 2;
      const stack = document.elementsFromPoint(cx, cy).map((e) => e.className && typeof e.className === 'string' ? e.className.split(' ')[0] : (e.tagName || ''));
      const label = b.getAttribute('aria-label') || (b.textContent || '').slice(0, 10);
      const inView = bb.top < (window.innerHeight || 780) && bb.bottom > 0 && bb.width > 0;
      const hit = stack[0] || '';
      return { label, rect: [Math.round(bb.top), Math.round(bb.bottom)], inView, hitFirst: hit.slice(0, 40), covered: !stack.some((c) => c === 'mds-icon-button') };
    });
  }
  return out;
}"""


def dump(tag, res):
    print(f"── {tag}")
    if not isinstance(res, dict):
        print("  ", res)
        return
    sc = res["scroller"]
    print(f"  scroller: top={sc['top']} h={sc['h']} scrollH={sc['scrollH']} scrollTop={sc['scrollTop']}")
    t = res.get("tools")
    if t:
        print(f"  tools: rect={t['rect']} pos={t['pos']} top={t['top']} z={t['z']}")
    else:
        print("  tools: NULL")
    h = res.get("head")
    if h:
        print(f"  head: rect={h['rect']} pos={h['pos']} top={h['top']} z={h['z']} text={h['text']}")
    else:
        print("  head: NULL")
    for b in res.get("buttons", []):
        print(f"    btn «{b['label']}» rect={b['rect']} inView={b['inView']} hit={b['hitFirst']} covered={b['covered']}")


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
        # إلى الطلبات
        p.evaluate(
            "() => [...document.querySelectorAll('.mds-tab')]"
            ".find((x) => (x.textContent||'').includes('الطلبات'))?.click()"
        )
        p.wait_for_timeout(2000)
        # إلى عرض القائمة
        p.evaluate(
            "() => [...document.querySelectorAll('button')]"
            ".find((x) => (x.getAttribute('aria-label')||'').includes('اعرض كقائمة'))?.click()"
        )
        p.wait_for_timeout(1600)
        print("view =", p.evaluate("() => document.querySelector('.sim-ordcal')?.getAttribute('data-sim-orders-view')"))
        for st in (0, 120, 300, 800):
            res = p.evaluate(MEASURE_JS, st)
            dump(f"scrollTop={st}", res)
            p.wait_for_timeout(150)
        # آخر القائمة
        res = p.evaluate("() => { const s = document.querySelector('.mds-page-search-page'); if (s) s.scrollTop = s.scrollHeight; return 1; }")
        p.wait_for_timeout(400)
        dump("bottom (jump)", p.evaluate(MEASURE_JS, None))
        # فتح البحث ثم إلغاؤه — هل الشريط بقي؟
        p.evaluate("() => document.querySelector('.mds-page-search-opener')?.click()")
        p.wait_for_timeout(700)
        print("searchOpen:", p.evaluate("() => document.querySelector('.mds-page-search')?.className"))
        p.evaluate("() => [...document.querySelectorAll('button')].find((x)=>(x.textContent||'').trim()==='إلغاء')?.click()")
        p.wait_for_timeout(700)
        dump("after open+cancel at scrollTop=bottom", p.evaluate(MEASURE_JS, None))
        p.close()
        b.close()
    server.shutdown()


main()
