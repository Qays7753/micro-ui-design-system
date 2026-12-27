#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-fe-b1 — قياس B1 (انضباط التفاف OrderRow) قبل/بعد الإصلاح.
يقيس على 390×844 بخطي 100% و200%، دور السائق، شاشة الطلبات:
قسم «بانتظار موافقتهم على السعر»: هل الاسم مقصوص؟ هل بقي فراغ في سطر
الاسم الأول؟ هل الشارة على سطر مستقل تحته؟ (وصف الفاحص R2-B1)."""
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
  const sections = [...document.querySelectorAll('.mds-section')];
  const target = sections.find(s => (s.querySelector('.mds-section-title')||{}).textContent?.includes('موافقتهم على السعر'));
  if (!target) return { missing: true };
  const rows = [...target.querySelectorAll('.mds-order-row')].slice(0, 2);
  const out = [];
  for (const row of rows) {
    const first = row.querySelector('.mds-order-row-first');
    const name = row.querySelector('.mds-order-row-name');
    const badge = first?.querySelector('.mds-status-badge');
    if (!first || !name) continue;
    const fr = first.getBoundingClientRect();
    const nr = name.getBoundingClientRect();
    const out_row = {
      rowLabel: name.textContent.slice(0, 26),
      first: { top: Math.round(fr.top), height: Math.round(fr.height), width: Math.round(fr.width) },
      name: {
        top: Math.round(nr.top), height: Math.round(nr.height),
        left: Math.round(nr.left), right: Math.round(nr.right),
        clientW: name.clientWidth, scrollW: name.scrollWidth,
        truncated: name.scrollWidth > name.clientWidth + 1,
      },
      firstLineFreeTail: null,
      badge: null,
      nameWrapped: null,
    };
    // الفراغ بعد الاسم حتى نهاية سطر الاسم
    out_row.firstLineFreeTail = Math.round(fr.right - nr.right);
    if (badge) {
      const br = badge.getBoundingClientRect();
      out_row.badge = {
        top: Math.round(br.top), height: Math.round(br.height),
        left: Math.round(br.left), right: Math.round(br.right),
        text: (badge.textContent || '').slice(0, 30),
        belowName: br.top > nr.bottom - 2,
      };
      // الاسم والشارة في سطرين مختلفين؟ (مركز الشارة أسفل من مركز الاسم)
      out_row.nameWrapped = br.top + br.height / 2 > nr.top + nr.height;
    }
    out.push(out_row);
  }
  return { rows: out };
}
"""

FONTS = [100, 200]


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
    tag = sys.argv[1] if len(sys.argv) > 1 else "before"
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
            for font in FONTS:
                page = session.page(viewport={"width": 390, "height": 844},
                                    device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(url, wait_until="load")
                page.evaluate(
                    "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                    " for (const r of await regs) await r.unregister();"
                    " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                enter_role_font(page, "driver", font)
                ok = False
                try:
                    ok = dsc._goto_screen(page, "driver", "driverOrders")
                except Exception as exc:
                    print("  goto EXCEPTION", type(exc).__name__, flush=True)
                if not ok:
                    page.evaluate("() => window.scrollBy(0, 240)")
                    page.wait_for_timeout(300)
                    try:
                        ok = dsc._goto_screen(page, "driver", "driverOrders")
                    except Exception:
                        ok = False
                print(f"  font {font}% goto driverOrders ok={ok}", flush=True)
                # مرّر إلى القسم إن لزم
                page.evaluate(
                    "() => { const s = [...document.querySelectorAll('.mds-section')].find(x =>"
                    " (x.querySelector('.mds-section-title')||{}).textContent?.includes('موافقتهم على السعر'));"
                    " if (s) s.scrollIntoView({ block: 'start' }); }")
                page.wait_for_timeout(400)
                data = page.evaluate(MEASURE_JS)
                results[f"f{font}"] = data
                page.screenshot(path=str(out_dir / f"b1-{tag}-v390-f{font}.png"))
                print(json.dumps(data, ensure_ascii=False)[:900], flush=True)
                page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    with open(out_dir / f"b1-{tag}.json", "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=1)
    print("SAVED", out_dir / f"b1-{tag}.json")


if __name__ == "__main__":
    main()
