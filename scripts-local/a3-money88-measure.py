#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a3-money88-measure.py — قياس قبول بطاقات المال (القرار 88 —
MICRO-MONEY-TILES-1.0 §7) على البناء الحي، chromium بمس حقيقي:

(أ) «فلوسك» في «المالية» على 360 و320: الأربع بارتفاع 136، وأرقام كل
    صف على خط واحد بفرق 0، وحجم المبلغ من الشريط (26/22 — a في بذرة
    البيانات)، والمبلغ داخل البطاقة (هوامش ≥4 داخل الحشوة).
(ب) «رصيدك» في «مشروعي الآن» على 360 و320: بطاقتان بلا Surface على
    خلفية الصفحة (عرض البطاقة نحو 158 على 360 والمبلغ 26 — الشريط
    العريض بعد أن فتح حذف السطح الشبكة)، والرقمان على خط واحد.
(ج) المختبر (previews/ds-lab/standalone.html) على 360 و320: صفّا
    money-tiles (شريط a — «1,472.000 د») وmoney-tiles-big (شريط c —
    «112,472.000 د»): المبلغان داخل البطاقة (القبول الحرفي §7).
(د) الأبيض والأسود: «لك» من «عليك» بالدائرة وحدها — الممتلئة fill
    والمفرّغة stroke (فحص بنيوي للرمزين).
(هـ) جولة الإخفاء على الشاشتين: كل مبلغ «••••»، والدائرتان رماديتان
    (لون text-secondary)، وشارة «تحت الصفر» لا تُرى، وشارة «متأخر
    واحد» على «لك» في «رصيدك» باقية (ليست مبلغاً).

الناتج: tool-results/money88-measure.json + لقطات logs/money88/.
"""
import json
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

OUT_JSON = REPO / "tool-results" / "money88-measure.json"
OUT_SHOTS = REPO / "logs" / "money88"
OUT_SHOTS.mkdir(parents=True, exist_ok=True)

# ── قياس شبكة بطاقات المال في المحاكاة (فلوسك أو رصيدك) ──
MEASURE_GRID = r"""((sel) => {
  const grid = document.querySelector(sel);
  if (!grid) return null;
  const gr = grid.getBoundingClientRect();
  const tiles = [...grid.querySelectorAll(':scope > .mds-tile')].map((t) => {
    const r = t.getBoundingClientRect();
    const label = t.querySelector('.mds-tile-header-label')?.textContent ?? '';
    const value = t.querySelector('.mds-tile-value');
    const cs = value ? getComputedStyle(value) : null;
    const vr = value ? value.getBoundingClientRect() : null;
    const money = t.querySelector('.mds-tile-value .mds-money-value');
    const mr = money ? money.getBoundingClientRect() : null;
    const line = t.querySelector('.mds-tile-line');
    const lr = line ? line.getBoundingClientRect() : null;
    const badge = t.querySelector('.mds-tile-line .mds-status-badge');
    return {
      label,
      x: +r.x.toFixed(1), y: +r.y.toFixed(1),
      w: +r.width.toFixed(1), h: +r.height.toFixed(1),
      fontPx: cs ? Math.round(parseFloat(cs.fontSize) * 10) / 10 : null,
      amountText: money ? (money.textContent || '') : (value?.textContent ?? ''),
      valueTop: mr ? +mr.top.toFixed(2) : null,
      valueW: mr ? +mr.width.toFixed(1) : null,
      startMargin: vr ? +(r.right - vr.right).toFixed(1) : null,
      endMargin: vr ? +(vr.left - r.left).toFixed(1) : null,
      lineH: lr ? +lr.height.toFixed(1) : null,
      lineText: line ? (line.textContent ?? '') : null,
      badgeText: badge ? badge.textContent : null,
      inside: vr ? (vr.left >= r.left - 0.5 && vr.right <= r.right + 0.5) : null,
    };
  });
  const rows = [];
  for (let i = 0; i + 1 < tiles.length; i += 2) {
    const a = tiles[i] ? tiles[i].valueTop : null;
    const b = tiles[i + 1] ? tiles[i + 1].valueTop : null;
    rows.push(a !== null && b !== null ? Math.round(Math.abs(a - b) * 100) / 100 : null);
  }
  // لا سطح حول الشبكة: أقرب سلف .mds-surface بينها وبين القسم؟
  const surfaceAncestor = grid.closest('.mds-surface');
  return {
    gridW: +gr.width.toFixed(1), gridH: +gr.height.toFixed(1),
    tiles, rowTopsDiff: rows,
    inSurface: !!surfaceAncestor,
    oldP3: document.querySelectorAll('.sim-p3-cells').length,
  };
})"""

# ── الدائرتان: الممتلئة والمفرّغة (الأبيض والأسود §7) ──
CIRCLES = r"""(() => {
  const out = [];
  for (const c of document.querySelectorAll('.mds-tile-money-circle')) {
    const svg = c.querySelector('svg');
    const p = svg?.querySelector('path, circle');
    const cs = svg ? getComputedStyle(svg) : null;
    out.push({
      cls: c.className,
      color: cs ? cs.color : null,
      hasFill: p ? (p.getAttribute('fill') ?? 'missing') : null,
      hasStroke: p ? (p.getAttribute('stroke') ?? 'missing') : null,
    });
  }
  return out;
})"""

# ── صفوف المختبر: القياس على data-ds-check ──
LAB_ROWS = r"""(() => {
  const rows = {};
  for (const id of ['money-tiles', 'money-tiles-big', 'money-tiles-balance', 'money-tiles-hidden']) {
    const host = document.querySelector(`[data-ds-check="${id}"]`);
    if (!host) { rows[id] = null; continue; }
    const grid = host.querySelector('.mds-tile-grid');
    const gr = grid ? grid.getBoundingClientRect() : null;
    rows[id] = {
      gridW: gr ? +gr.width.toFixed(1) : null,
      tiles: [...(grid ? grid.querySelectorAll(':scope > .mds-tile') : [])].map((t) => {
        const r = t.getBoundingClientRect();
        const value = t.querySelector('.mds-tile-value');
        const cs = value ? getComputedStyle(value) : null;
        const vr = value ? value.getBoundingClientRect() : null;
        return {
          label: t.querySelector('.mds-tile-header-label')?.textContent ?? '',
          w: +r.width.toFixed(1), h: +r.height.toFixed(1),
          fontPx: cs ? Math.round(parseFloat(cs.fontSize) * 10) / 10 : null,
          amount: value?.textContent ?? '',
          startMargin: vr ? +(r.right - vr.right).toFixed(1) : null,
          endMargin: vr ? +(vr.left - r.left).toFixed(1) : null,
          inside: vr ? (vr.left >= r.left - 0.5 && vr.right <= r.right + 0.5) : null,
        };
      }),
    };
  }
  return rows;
})"""


def tap(page, sel, timeout=9000):
    el = page.locator(sel).first
    el.scroll_into_view_if_needed(timeout=timeout)
    el.tap(timeout=timeout)


def close_any_sheet(page):
    page.keyboard.press("Escape")
    page.wait_for_timeout(450)


def main():
    result = {"generated": time.strftime("%Y-%m-%d %H:%M:%S"), "widths": {}}

    # أساس PWA /micro-ui-design-system/: جذر خدمة مؤقت برابط رمزي إلى بناء
    # المحاكاة (النمط نفسه في أداة 13 عند خدمة sim dist).
    serve_root = Path(tempfile.mkdtemp(prefix="a3-money88-serve-"))
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
    sim_server = LocalServer(serve_root)
    sim_base = sim_server.start() + "/micro-ui-design-system/"
    print("sim target:", sim_base)

    # المختبر: ملف واحد يُخدم من previews/ds-lab
    lab_server = LocalServer(REPO / "previews" / "ds-lab")
    lab_base = lab_server.start()
    print("lab target:", lab_base)

    try:
        with browser_session("chromium") as s:
            for width in (360, 320):
                ctx = s._browser.new_context(viewport={"width": width, "height": 780},
                                             has_touch=True, is_mobile=True, locale="ar")
                page = ctx.new_page()
                errors = []
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.goto(sim_base, wait_until="networkidle", timeout=40000)
                page.evaluate("async () => { try { const rs = await navigator.serviceWorker.getRegistrations(); for (const r of await rs) await r.unregister(); const ks = await caches.keys(); for (const k of ks) await caches.delete(k); } catch {} }")
                page.reload(wait_until="networkidle")
                page.evaluate("() => window.localStorage.clear()")
                page.reload(wait_until="networkidle")
                page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
                tap(page, '[data-sim-role-screen] .mds-object-row:has-text("مالك")')
                page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
                page.wait_for_timeout(4200)
                close_any_sheet(page)
                page.wait_for_timeout(600)

                w = {}

                # (ب) رصيدك في «مشروعي الآن» — قبل الانتقال
                page.locator("#finance-funds, [data-sim-screen-body='today']").first.wait_for(timeout=8000)
                w["todayBalance"] = page.evaluate(MEASURE_GRID, "[data-sim-screen-body='today'] #now-balance .mds-tile-grid, [data-sim-screen-body='today'] .mds-tile-grid")
                # معرّف القسم: نستخدم أول tile-grid في اليوم (رصيدك وحدها هناك)
                shot = page.screenshot(path=str(OUT_SHOTS / f"today-{width}.png"), full_page=True)
                del shot

                # (أ) فلوسك في «المالية»
                tap(page, '[role="tab"]:has-text("المالية")')
                page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=15000)
                page.wait_for_timeout(900)
                w["financeFunds"] = page.evaluate(MEASURE_GRID, "#finance-funds .mds-tile-grid")
                w["circles"] = page.evaluate(CIRCLES)
                page.locator("#finance-funds").scroll_into_view_if_needed(timeout=8000)
                page.wait_for_timeout(400)
                page.screenshot(path=str(OUT_SHOTS / f"finance-{width}.png"), full_page=True)

                # (هـ) جولة الإخفاء: عين البطل ثم قياس الشاشتين
                eye = page.locator('.mds-hero-surface button[aria-label*="إخفاء"], .mds-hero-surface button[aria-label*="المبالغ"]').first
                if eye.count() == 0:
                    tap(page, 'button[aria-label="القائمة"]')
                    page.wait_for_timeout(600)
                    page.locator('.mds-side-panel .mds-toggle-input').first.click()
                    page.wait_for_timeout(400)
                    page.keyboard.press("Escape")
                    page.wait_for_timeout(600)
                else:
                    eye.tap()
                    page.wait_for_timeout(700)
                hidden_hero = page.evaluate("() => document.querySelector('.mds-hero-surface .mds-money')?.textContent?.trim()")
                w["hidden"] = {
                    "heroValue": hidden_hero,
                    "financeFunds": page.evaluate(MEASURE_GRID, "#finance-funds .mds-tile-grid"),
                    "circles": page.evaluate(CIRCLES),
                }
                page.screenshot(path=str(OUT_SHOTS / f"finance-hidden-{width}.png"), full_page=True)
                # واليوم مخفياً كذلك
                tap(page, '[role="tab"]:has-text("مشروعي الآن")')
                page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
                page.wait_for_timeout(900)
                w["hidden"]["todayBalance"] = page.evaluate(MEASURE_GRID, "[data-sim-screen-body='today'] .mds-tile-grid")
                page.screenshot(path=str(OUT_SHOTS / f"today-hidden-{width}.png"), full_page=True)

                result["widths"][str(width)] = w
                print(f"[{width}] finance tiles:", json.dumps(
                    [{"l": t["label"], "h": t["h"], "font": t["fontPx"], "in": t["inside"]} for t in (w["financeFunds"] or {}).get("tiles", [])], ensure_ascii=False))
                print(f"[{width}] today tiles:", json.dumps(
                    [{"l": t["label"], "w": t["w"], "font": t["fontPx"]} for t in (w["todayBalance"] or {}).get("tiles", [])], ensure_ascii=False))
                print(f"[{width}] rowTopsDiff finance:", (w["financeFunds"] or {}).get("rowTopsDiff"),
                      "today:", (w["todayBalance"] or {}).get("rowTopsDiff"))
                ctx.close()

            # (ج) المختبر على 360 و320 — صفوف البطاقات والشريطان a وc
            for width in (360, 320):
                ctx = s._browser.new_context(viewport={"width": width, "height": 900},
                                             has_touch=False, is_mobile=True, locale="ar")
                page = ctx.new_page()
                page.goto(lab_base + "/standalone.html?view=catalog", wait_until="networkidle", timeout=60000)
                page.wait_for_selector('[data-ds-check="money-tiles"]', timeout=20000)
                page.locator('[data-ds-check="money-tiles-big"]').scroll_into_view_if_needed(timeout=10000)
                page.wait_for_timeout(500)
                lab = page.evaluate(LAB_ROWS)
                result.setdefault("lab", {})[str(width)] = lab
                page.screenshot(path=str(OUT_SHOTS / f"lab-{width}.png"), full_page=False)
                print(f"[lab {width}] big row:", json.dumps(
                    [{"l": t["label"], "font": t["fontPx"], "in": t["inside"], "m": [t["startMargin"], t["endMargin"]]} for t in (lab["money-tiles-big"] or {}).get("tiles", [])], ensure_ascii=False))
                ctx.close()

            result["pageErrors"] = errors[:10]
    finally:
        sim_server.stop()
        lab_server.stop()

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    print("written:", OUT_JSON)


if __name__ == "__main__":
    main()
