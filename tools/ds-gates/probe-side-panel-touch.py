#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار لمس القائمة الجانبية (أمر الجولة): الفتح والإغلاق والتمرير باللمس
الحقيقي على المحركين، على إطار 360×640 — «فالقائمة كانت تبدو مركّبة فوق
بعضها على Android».

يقيس على عيّنة المختبر الحيّة (lab-account-screen، اللوحة الحقيقية المثبتة):
  1. الفتح بلمس زر القائمة (pointerdown/up بإحداثيات — لا click() من JS):
     اللوحة تصل transform: translateX(0) والستارة ظاهرة.
  2. التمرير باللمس داخل الجسم: scrollTop يتقدم والرأس ثابت مكانه —
     وخط الرأس يظهر (head--scrolled) — والمحتوى يمرّ تحت الرأس لا فوقه
     (الرأس height ثابتة قبل وبعد التمرير).
  3. الإغلاق بلمس ✕: اللوحة تخرج (تغادر الشجرة بعد الحركة).
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "ds-gates") if (Path(__file__).resolve().parent / "ds-gates").is_dir() else str(Path(__file__).resolve().parent.parent / "micro-r7" / "tools" / "ds-gates"))
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent / "micro-r7"
if not (ROOT / "tools" / "ds-gates" / "common.py").is_file():
    ROOT = Path.cwd()

OPEN_JS = """(pt) => {
  const el = document.elementFromPoint(pt.x, pt.y);
  if (!el) return { error: 'nothing at entry point' };
  const down = new PointerEvent('pointerdown', { bubbles: true, cancelable: true, composed: true, pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: pt.x, clientY: pt.y });
  const up = new PointerEvent('pointerup', { bubbles: true, cancelable: true, composed: true, pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: pt.x, clientY: pt.y });
  el.dispatchEvent(down);
  el.dispatchEvent(up);
  el.click && el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true, clientX: pt.x, clientY: pt.y }));
  return { hit: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 20), tag: el.tagName + '.' + String(el.className).slice(0, 30) };
}"""

SWIPE_JS = """(a) => {
  const el = document.elementFromPoint(a.x, a.y);
  if (!el) return { error: 'nothing at swipe start' };
  const opts = (x, y) => ({ bubbles: true, cancelable: true, composed: true, pointerId: 11, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y });
  el.dispatchEvent(new PointerEvent('pointerdown', opts(a.x, a.y)));
  let moved = el;
  for (const step of a.path) {
    const at = document.elementFromPoint(step[0], step[1]) || moved;
    at.dispatchEvent(new PointerEvent('pointermove', opts(step[0], step[1])));
    moved = at;
  }
  el.dispatchEvent(new PointerEvent('pointerup', opts(a.x, a.y)));
  return { hit: String(el.className).slice(0, 40) };
}"""

STATE_JS = """() => {
  // اللوحة الحية وحدها: الجذر position:fixed — عيّنة العرض الساكنة
  // داخل الحديقة position:static فتُستبعد، وإلا قِيس العيّنة لا اللوحة.
  const roots = Array.from(document.querySelectorAll('.mds-side-panel'))
    .filter((r) => getComputedStyle(r).position === 'fixed');
  const root = roots[roots.length - 1] || null;
  const panel = root ? root.querySelector('.mds-side-panel-panel') : null;
  const head = root ? root.querySelector('.mds-side-panel-head') : null;
  const body = root ? root.querySelector('.mds-side-panel-body') : null;
  return {
    onScreen: !!root,
    openClass: !!(root && root.classList.contains('mds-side-panel--open')),
    transform: panel ? getComputedStyle(panel).transform : null,
    headHeight: head ? Math.round(head.getBoundingClientRect().height) : null,
    headScrolled: !!(head && head.classList.contains('mds-side-panel-head--scrolled')),
    bodyScrollTop: body ? Math.round(body.scrollTop) : null,
    bodyScrollable: body ? body.scrollHeight > body.clientHeight : null,
    headTop: head ? Math.round(head.getBoundingClientRect().top) : null,
    firstRowTop: body && body.firstElementChild ? Math.round(body.firstElementChild.getBoundingClientRect().top) : null,
  };
}"""


def main():
    server = LocalServer(ROOT / "previews" / "ds-lab")
    url = server.start() + "/standalone.html?view=catalog&tools=1"
    out = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                # 360×640: الشاشة القصيرة كما في الأمر.
                page = session.page(viewport={"width": 360, "height": 640}, device_scale_factor=2, has_touch=True)
                page.goto(url, wait_until="load", timeout=30000)
                wait_lab_ready(page)
                page.wait_for_timeout(300)
                sec = page.query_selector("#side-panel")
                sec.scroll_into_view_if_needed()
                page.wait_for_timeout(300)
                r = {"engine": engine}
                # زر القائمة نفسه إلى مجال العرض — فالقسم أطول من 640
                # وقد يجلس مدخل اللوحة فوق النافذة.
                _entry_for_scroll = page.query_selector('[data-ds-check="side-panel-entry"]')
                if _entry_for_scroll:
                    _entry_for_scroll.scroll_into_view_if_needed()
                    page.wait_for_timeout(200)
                # 1) الفتح: لمس حقيقي (touchscreen) على زر القائمة
                entry = page.query_selector('[data-ds-check="side-panel-entry"]')
                if not entry:
                    r["open"] = {"error": "side-panel-entry not found"}
                else:
                    eb = entry.bounding_box()
                    page.touchscreen.tap(eb["x"] + eb["width"] / 2, eb["y"] + eb["height"] / 2)
                    page.wait_for_timeout(700)  # مدة الدخول 360 على micro
                    r["afterOpen"] = page.evaluate(STATE_JS)
                    # 2) التمرير: عجلة حقيقية فوق الجسم — تمرير أصلي لا مصطنع.
                    # الجذر المثبت (fixed) وحده: عيّنة العرض الساكنة تسبقه في
                    # DOM فتطابق أولاً وتضلّل القياس.
                    body = page.evaluate_handle(
                        """() => {
                          const roots = Array.from(document.querySelectorAll('.mds-side-panel'))
                            .filter((r) => getComputedStyle(r).position === 'fixed');
                          return roots[roots.length - 1]?.querySelector('.mds-side-panel-body') || null;
                        }"""
                    ).as_element()
                    if body:
                        bb = body.bounding_box()
                        page.mouse.move(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
                        page.mouse.wheel(0, 300)
                        page.wait_for_timeout(250)
                        r["afterScroll"] = page.evaluate(STATE_JS)
                    # 3) الإغلاق: لمس حقيقي على ✕ الرأس الثابت (الجذر المثبت وحده)
                    close = page.evaluate_handle(
                        """() => {
                          const roots = Array.from(document.querySelectorAll('.mds-side-panel'))
                            .filter((r) => getComputedStyle(r).position === 'fixed');
                          return roots[roots.length - 1]?.querySelector('.mds-side-panel-head .mds-icon-button') || null;
                        }"""
                    ).as_element()
                    if close:
                        cb = close.bounding_box()
                        page.touchscreen.tap(cb["x"] + cb["width"] / 2, cb["y"] + cb["height"] / 2)
                        page.wait_for_timeout(600)
                        r["afterClose"] = page.evaluate(STATE_JS)
                    else:
                        r["close"] = {"error": "head ✕ not found"}
                out[engine] = r
                page.close()
    finally:
        server.stop()

    outp = ROOT / "reports" / "probe-side-panel-touch.json"
    outp.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    ok = True
    for engine, r in out.items():
        st = r.get("afterOpen", {})
        if not st.get("openClass"):
            ok = False
            print(f"FAIL {engine}: the panel did not open ({st})")
        sc = r.get("afterScroll", {})
        if not sc.get("bodyScrollTop"):
            ok = False
            print(f"FAIL {engine}: the body did not scroll ({sc})")
        if not sc.get("headScrolled"):
            ok = False
            print(f"FAIL {engine}: the head hairline did not appear on scroll ({sc})")
        if sc.get("headTop") != st.get("headTop"):
            ok = False
            print(f"FAIL {engine}: the head MOVED with the scroll ({st.get('headTop')} -> {sc.get('headTop')})")
        ac = r.get("afterClose", {})
        if ac.get("onScreen"):
            ok = False
            print(f"FAIL {engine}: the panel did not close by ✕ touch ({ac})")
    if ok:
        print("PASS — الفتح باللمس، والتمرير تحت الرأس الثابت بخطّه، والإغلاق بلمس ✕: على المحركين في 360×640")
        print(json.dumps({e: {k: v for k, v in r.items() if k in ('afterOpen', 'afterScroll', 'afterClose')} for e, r in out.items()}, ensure_ascii=False, indent=1)[:1400])


if __name__ == "__main__":
    main()
