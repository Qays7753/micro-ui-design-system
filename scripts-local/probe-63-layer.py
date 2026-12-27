#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-63-layer.py — دليل متصفح البند 63 (F12: z-index من layer.* فقط).

على المحركين، على المختبر (catalog):
  1. الفحص 28 الثابت نفسه (z-index خارج layer.*) صفر في ds/src.
  2. الرسم الحقيقي: شارة اللمس فوق العمود الممسوح (ChartBars)، وشارة
     ChartCompare فوق أعمدتها، وشارة ChartLine فوق نقاطها، وعمود DataTable
     الأول اللاصق فوق الخلايا المتحركة — كلها ما زالت تعمل بعد الانتقال
     من z-index: 1 إلى var(--mds-layer-content) (القيمة 0).
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, resolve_page_target  # noqa: E402


def above(page, cover_sel, under_sel):
    """True إذا كان أول عنصر عند نقطة مركز cover_sel هو غطاؤه نفسه (فوق under)."""
    result = page.evaluate(
        """([cover, under]) => {
      const c = document.querySelector(cover);
      const u = document.querySelector(under);
      if (!c || !u) return { ok: false, why: 'missing ' + (c ? under : cover) };
      const cr = c.getBoundingClientRect();
      const x = cr.left + cr.width / 2, y = cr.top + cr.height / 2;
      const hit = document.elementFromPoint(x, y);
      return { ok: !!hit && (c === hit || c.contains(hit)),
               hit: hit ? hit.className.toString().slice(0, 60) : 'none' };
    }""",
        [cover_sel, under_sel],
    )
    return result


def main():
    kind, value = resolve_page_target(None)
    assert kind == "server", f"target: {kind}"
    server, url = value
    print("target:", url)
    try:
        # الفحص 28 الثابت
        import re
        bad = []
        for css in sorted((REPO / "ds" / "src").rglob("*.css")):
            for i, line in enumerate(css.read_text(encoding="utf-8").splitlines()):
                m = re.match(r"^\s*z-index\s*:\s*(.+?)\s*;?\s*$", line.strip())
                if m and "var(--mds-layer-" not in m.group(1):
                    bad.append(f"{css.relative_to(REPO)}:{i+1} ({m.group(1)})")
        print("check28 static — raw z-index outside layer.*:", len(bad), bad[:5])

        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(has_touch=True, viewport={"width": 360, "height": 780})
                page.set_viewport_size({"width": 360, "height": 780})
                page.goto(url)
                page.wait_for_selector("[data-ds-check]", state="attached", timeout=8000)
                page.wait_for_timeout(500)

                # DataTable: مرّر الجدول أفقياً ثم تحقق أن العمود الأول فوق الخلايا
                page.evaluate("""() => {
          const th = document.querySelector('.mds-data-table-table th:first-child');
          if (th) th.scrollIntoView({ block: 'center' });
        }""")
                page.wait_for_timeout(200)
                page.evaluate("""() => {
          const el = document.querySelector('.mds-data-table-scroll');
          if (el) el.scrollLeft = el.scrollLeft === 0 ? 80 : el.scrollLeft;
        }""")
                page.wait_for_timeout(200)
                res = above(page, ".mds-data-table-table th:first-child", ".mds-data-table-table td")
                print(f"[{engine}] DataTable sticky th paints above cells:", res)

                # ChartCompare: فعّل scrub بلمسة (pointer) ثم افحص الشارة فوق الأعمدة
                page.evaluate("""() => {
          const el = document.querySelector('.mds-chart-compare');
          if (el) el.scrollIntoView({ block: 'center' });
        }""")
                page.wait_for_timeout(200)
                cc = page.evaluate("""() => {
          const el = document.querySelector('.mds-chart-compare');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
        }""")
                if cc:
                    page.mouse.move(cc["x"], cc["y"])
                    page.mouse.down()
                    page.wait_for_timeout(250)
                res = above(page, ".mds-chart-compare-badge", ".mds-chart-compare-bar")
                page.mouse.up()
                print(f"[{engine}] ChartCompare badge above bars:", res)

                # ChartLine: كذلك بلمسة على الرسم
                page.evaluate("""() => {
          const el = document.querySelector('.mds-chart-line');
          if (el) el.scrollIntoView({ block: 'center' });
        }""")
                page.wait_for_timeout(200)
                cl = page.evaluate("""() => {
          const el = document.querySelector('.mds-chart-line-plot') || document.querySelector('.mds-chart-line');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.4 };
        }""")
                if cl:
                    page.mouse.move(cl["x"], cl["y"])
                    page.mouse.down()
                    page.wait_for_timeout(250)
                # الشارة تختفي عند رفع الإصبع (pointerup يلغي scrub) — القياس أثناء الضغط
                res = above(page, ".mds-chart-line-badge", ".mds-chart-line-plot")
                page.mouse.up()
                print(f"[{engine}] ChartLine badge above plot:", res)

                # ChartBars: لمسة على أول عمود تفعّل شارة scrub
                page.evaluate("""() => {
          const el = document.querySelector('.mds-chart-bars');
          if (el) el.scrollIntoView({ block: 'center' });
        }""")
                page.wait_for_timeout(200)
                cb = page.evaluate("""() => {
          const el = document.querySelector('.mds-chart-bars');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.left + r.width * 0.2, y: r.top + r.height * 0.5 };
        }""")
                if cb:
                    page.mouse.move(cb["x"], cb["y"])
                    page.mouse.down()
                    page.wait_for_timeout(250)
                res = above(page, ".mds-chart-bars-badge", ".mds-chart-bars-bar")
                page.mouse.up()
                print(f"[{engine}] ChartBars scrub badge above bar:", res)
    finally:
        server.stop()


if __name__ == "__main__":
    main()
