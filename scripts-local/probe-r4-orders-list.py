#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r4-orders-list.py — قياس قائمة الطلبات وشريط الزائر (الأمر الرابع).
قبل/بعد: شريط الأدوات، عناوين المجموعات، الكمية المقصوصة، صف المتأخر،
وهامش مبدّل الزائر في السوق.

Usage: uv run python probe-r4-orders-list.py [dist_dir]
"""
import json
import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "ds", "sim", "tools")))
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

BASE = sim_server.SIM_URL


def enter_owner_orders(page):
    page.goto(BASE)
    page.wait_for_timeout(2600)
    page.evaluate(
        "() => {[...document.querySelectorAll('.mds-object-row')]"
        ".filter((x) => (x.textContent||'').includes('مالك'))"
        ".find((x)=>x.getBoundingClientRect().width>0)?.click()}"
    )
    page.wait_for_timeout(2400)
    page.evaluate(
        "() => [...document.querySelectorAll('.mds-tab')]"
        ".find((x) => (x.textContent||'').includes('الطلبات'))?.click()"
    )
    page.wait_for_timeout(2000)


def open_list_view(page):
    """من التقويم إلى القائمة بزر «اعرض كقائمة»."""
    page.evaluate(
        "() => [...document.querySelectorAll('button')]"
        ".find((x) => (x.getAttribute('aria-label')||'').includes('اعرض كقائمة'))?.click()"
    )
    page.wait_for_timeout(1400)


def orders_list_state(page):
    return page.evaluate(
        """() => {
      const out = {};
      // شريط الأدوات: أول صف ثابت بعد الشريط
      const tools = document.querySelector('.sim-ordcal-tools');
      const actions = document.querySelector('.sim-actions-row');
      const bar = document.querySelector('.mds-context-bar');
      const tb = tools || actions;
      if (tb) {
        const r = tb.getBoundingClientRect();
        out.toolbar = {
          cls: tb.className.split(' ')[0],
          h: Math.round(r.height), top: Math.round(r.top),
          left: Math.round(r.left), right: Math.round(r.right),
          w: Math.round(r.width),
          buttons: [...tb.querySelectorAll('button')].map((b) => ({
            label: b.getAttribute('aria-label') || (b.textContent||'').trim().slice(0,20),
            w: Math.round(b.getBoundingClientRect().width),
            h: Math.round(b.getBoundingClientRect().height),
          })),
        };
      }
      if (bar) { const r = bar.getBoundingClientRect(); out.bar = {top: Math.round(r.top), sticky: getComputedStyle(bar).position}; }
      // العناوين
      const heads = [...document.querySelectorAll('.mds-agenda-list-heading, .mds-section-label, .mds-section-title, h2, h4')].filter((h) => h.checkVisibility());
      out.headings = heads.slice(0, 8).map((h) => {
        const cs = getComputedStyle(h);
        const dot = h.querySelector('i, .sim-today-dot');
        return {
          text: (h.textContent||'').replace(/\\s+/g,' ').trim().slice(0, 40),
          font: `${cs.fontSize}/${cs.fontWeight}`,
          color: cs.color,
          h: Math.round(h.getBoundingClientRect().height),
          dot: dot ? Math.round(dot.getBoundingClientRect().width) : 0,
        };
      });
      // أول سطح صفوف: هل الصفوف ObjectRow؟
      const firstRow = document.querySelector('.mds-agenda-list .mds-object-row, .mds-agenda-list .mds-order-row');
      if (firstRow) {
        const cs = getComputedStyle(firstRow);
        out.firstRow = { cls: firstRow.className.split(' ')[0], h: Math.round(firstRow.getBoundingClientRect().height) };
      }
      // الصف ذو الكمية 600
      const rows = [...document.querySelectorAll('.mds-object-row, .mds-order-row')];
      const q600 = rows.find((r) => (r.textContent||'').includes('600'));
      out.q600 = q600 ? {
        title: (q600.querySelector('.mds-object-row-title, .mds-order-row-name')?.textContent||'').trim(),
        hasEnd: !!q600.querySelector('.mds-object-row-title-end, .mds-order-row-name-end'),
        rowW: Math.round(q600.getBoundingClientRect().width),
      } : null;
      // المتأخر: أول مجموعة مثبتة
      const pinned = document.querySelector('.mds-agenda-list > .mds-section, [data-ds-section]');
      const odRow = rows.find((r) => (r.textContent||'').includes('متأخر'));
      out.overdue = odRow ? {
        text: (odRow.textContent||'').replace(/\\s+/g,' ').trim().slice(0, 90),
        badgeEnd: !!odRow.querySelector('.mds-order-row-trailing, .mds-object-row-trailing'),
      } : null;
      return out;
    }"""
    )


def guest_seg_state(page, width):
    return page.evaluate(
        """() => {
      const seg = document.querySelector('.sim-guest-seg');
      if (!seg) return null;
      const ctl = seg.querySelector('.mds-segmented');
      const segs = [...seg.querySelectorAll('.mds-segmented-segment')];
      const on = segs.find((s) => s.getAttribute('aria-checked') === 'true' || s.classList.contains('on'));
      const r = ctl ? ctl.getBoundingClientRect() : seg.getBoundingClientRect();
      const or_ = on ? on.getBoundingClientRect() : null;
      return {
        ctl: { left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) },
        on: or_ ? { left: Math.round(or_.left), right: Math.round(or_.right) } : null,
        body: (() => { const b = document.querySelector('.sim-screen__body'); if (!b) return null;
          const br = b.getBoundingClientRect(); return { left: Math.round(br.left), right: Math.round(br.right) }; })(),
      };
    }"""
    )


def main():
    dist = sys.argv[1] if len(sys.argv) > 1 else os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "ds", "sim", "dist"))
    server = sim_server.serve(dist)
    result = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for width in (360, 390, 320):
            p = b.new_page(viewport={"width": width, "height": 780}, is_mobile=True, has_touch=True)
            try:
                enter_owner_orders(p)
                open_list_view(p)
                result[f"orders_list_{width}"] = orders_list_state(p)
            except Exception as e:  # noqa: BLE001
                result[f"orders_list_{width}"] = {"error": str(e)[:120]}
            p.close()
        # شريط الزائر على 360 و320
        for width in (360, 320):
            p = b.new_page(viewport={"width": width, "height": 780}, is_mobile=True, has_touch=True)
            try:
                p.goto(BASE)
                p.wait_for_timeout(2600)
                p.wait_for_selector('[data-sim-role-screen]', timeout=10000)
                p.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
                p.wait_for_timeout(2400)
                result[f"guest_{width}"] = guest_seg_state(p, width)
            except Exception as e:  # noqa: BLE001
                result[f"guest_{width}"] = {"error": str(e)[:120]}
            p.close()
        b.close()
    server.shutdown()
    print(json.dumps(result, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
