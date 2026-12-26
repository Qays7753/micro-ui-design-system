#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-fe-calendar — قياس هندسة تقويم «الطلبات» (القرار 73أ) قبل/بعد.
يقيس على 390×844 و384×832 بخط 100% (الافتراضي)، دور المالك، شاشة الطلبات:
ارتفاعات المقاطع من الأعلى (L6، صف الأفعال، المبدّل، الشبكة، المقبض، رأس
اليوم المختار)، وموضع أول طلب لليوم المختار بالنسبة للطية (الشريط السفلي)."""
import argparse
import importlib.util
import json
import shutil
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)

MEASURE_JS = r"""
() => {
  const doc = document.documentElement;
  const vh = doc.clientHeight;
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || doc;
  const q = (sel) => layer.querySelector(sel);
  const rect = (el) => el ? el.getBoundingClientRect() : null;
  const l6 = rect(q('[data-section-kind="now"]'));
  const actions = rect(layer.querySelector('.sim-actions-row'));
  const switcher = rect(layer.querySelector('.mds-period-switcher'));
  const grid = rect(layer.querySelector('.mds-month-grid'));
  const collapse = rect(layer.querySelector('[data-ds-check="month-grid-collapse"]'));
  const weekRows = [...layer.querySelectorAll('.mds-month-week')].map((w) => Math.round(w.getBoundingClientRect().height));
  const dayNames = rect(layer.querySelector('.mds-month-days'));
  const dayHead = rect(layer.querySelector('.sim-ord-day-head'));
  const dayBody = rect(layer.querySelector('.sim-ord-day'));
  const firstOrder = rect(layer.querySelector('.sim-ord-day .mds-order-row'));
  const tabbar = rect(document.querySelector('.mds-tab-bar'));
  const foldY = tabbar ? Math.round(tabbar.top) : vh;
  const sx = window.scrollY || 0;
  const pos = (r) => r ? { top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height) } : null;
  const visible = (r) => r ? (r.top + sx) < (foldY + sx) && (r.bottom + sx) > (0 + sx) : false;
  return {
    vh, foldY, scrollY: Math.round(sx),
    sections: {
      l6: pos(l6), actions: pos(actions), switcher: pos(switcher),
      grid: pos(grid), dayNames: pos(dayNames), collapse: pos(collapse),
      dayHead: pos(dayHead), dayBody: pos(dayBody), firstOrder: pos(firstOrder),
      weekRows, weekCount: weekRows.length,
    },
    firstOrderAboveFold: firstOrder ? visible(firstOrder) : null,
    firstOrderFullyAboveFold: firstOrder ? (firstOrder.bottom + sx) <= (foldY + sx) : null,
    collapsed: Boolean(layer.querySelector('.mds-month-grid--collapsed')),
  };
}
"""


def enter_role_font(page, role, font):
    """دخول الدور بخط معيّن — مفتاح التخزين يُقرأ ديناميكياً من مصدر
    المحاكاة (dsc.sim_data_version) لأن الكتابة الحرفية 'micro-sim:v2'
    صارت بعد القرار 75ج (قفزة الإصدار 2←3) قبراً صامتاً: الكتابة تذهب
    إلى مفتاح لم يعد يقرؤه التطبيق فيبقى خط الجذر 100% في كل جلسة
    «بخط 200%» مزعومة (16px بدل 32px)."""
    _ver = dsc.sim_data_version()
    page.evaluate("() => window.localStorage.clear()")
    page.evaluate(
        """(args) => { const key = args.key;
             let env = { version: args.version, state: {} };
             try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
             env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
             localStorage.setItem(key, JSON.stringify(env)); }""",
        {"key": f"micro-sim:v{_ver}", "version": _ver, "font": font})
    page.reload(wait_until="load")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.wait_for_timeout(600)
    dsc.tap(page, f'[data-sim-role-screen] .mds-object-row:has-text("{dsc.ROLE_ROWS[role]}")', role)
    page.wait_for_selector("[data-sim-screen]", timeout=10000)
    t0 = time.time()
    while time.time() - t0 < 12:
        if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
            break
        page.wait_for_timeout(200)
    page.wait_for_timeout(2500)
    if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet');"
            " const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));"
            " if (b) b.click(); }")
        page.wait_for_timeout(700)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("tag")
    args = ap.parse_args()
    tag = args.tag
    out_dir = REPO / "reports" / "fe-a1"
    out_dir.mkdir(parents=True, exist_ok=True)
    sim_dist = REPO / "ds" / "sim" / "dist"
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to(sim_dist.resolve())
    results = {}
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        with browser_session("chromium") as session:
            for (w, h, vname) in [(390, 844, "v390"), (384, 832, "v384")]:
                page = session.page(viewport={"width": w, "height": h},
                                    device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(url, wait_until="load")
                page.evaluate(
                    "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                    " for (const r of await regs) await r.unregister();"
                    " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                enter_role_font(page, "owner", 100)
                ok = False
                try:
                    ok = dsc._goto_screen(page, "owner", "orders")
                except Exception as exc:
                    print("  goto EXCEPTION", type(exc).__name__, flush=True)
                if not ok:
                    page.evaluate("() => window.scrollBy(0, 240)")
                    page.wait_for_timeout(300)
                    try:
                        ok = dsc._goto_screen(page, "owner", "orders")
                    except Exception:
                        ok = False
                print(f"  {vname} goto orders ok={ok}", flush=True)
                page.wait_for_timeout(900)
                data = page.evaluate(MEASURE_JS)
                results[vname] = data
                page.screenshot(path=str(out_dir / f"calendar-{tag}-{vname}-f100.png"))
                print(json.dumps(data, ensure_ascii=False)[:700], flush=True)
                page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    with open(out_dir / f"calendar-{tag}.json", "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=1)
    print("SAVED", out_dir / f"calendar-{tag}.json")


if __name__ == "__main__":
    main()
