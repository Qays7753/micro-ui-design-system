#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار «بعد» لإصلاحات البنود 137-141 (مراجعة الهاتف) — على بناء المحاكاة
الحالي، شروط المشاكل المقيسة نفسها:

  137 القلب: market وmarketCategory وmarketResults على 360×130 و320×115
     محركين — عمود النص لا يتجوّع (البطاقة عمودية) وصفر تمرير أفقي.
  138 اسم الشريط: marketAllCats وsettingsApp وmovements على 390×100
     و390×130 محركين — لا قصّ صلب في الاسم (المبدّل يقتطع ب«…»).
  138 المربع: market على 320×200 و360×200 — عرض المربع ≥ 48.
  139 اسم المبالغ: balances على 360×130 — القص ب«…» لا صلباً.
  140 عنوان الصفحة: marketCategory على 320×200 — لا قصّ وسط الكلمة.
  141 رابط الإعدادات: settingsAccount على 390×100 — ارتفاع ≥ 48.

لكل حالة: قياسات ولقطة في reports/review-phone/ (بادئة after-fix-)،
ونتيجة JSON في reports/review-phone/probe-fixes-after.json.
"""
import importlib.util
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)
_sweep = importlib.util.spec_from_file_location(
    "sw", REPO / "scripts-local" / "review-phone-sweep.py")
sw = importlib.util.module_from_spec(_sweep)
_sweep.loader.exec_module(sw)

# (دور، شاشة، عرض، ارتفاع، خط، ماذا يفحص)
CASES = [
    # 137 القلب
    ("owner", "market", 360, 130), ("owner", "market", 320, 115),
    ("owner", "marketCategory", 360, 130), ("owner", "marketCategory", 320, 115),
    ("owner", "marketResults", 360, 130), ("owner", "marketResults", 320, 115),
    ("supplier", "market", 360, 130), ("supplier", "market", 320, 115),
    ("guest", "marketCategory", 360, 130), ("guest", "marketCategory", 320, 115),
    # 138 الاسم والمربع
    ("owner", "marketAllCats", 390, 100), ("owner", "marketAllCats", 390, 130),
    ("owner", "settingsApp", 390, 130), ("owner", "movements", 390, 130),
    ("owner", "savedListings", 390, 100), ("owner", "market", 320, 200),
    ("owner", "market", 360, 200),
    # 139 و140 و141
    ("owner", "balances", 360, 130),
    ("owner", "marketCategory", 320, 200),
    ("owner", "settingsAccount", 390, 100),
    ("driver", "settingsAccount", 390, 100),
]

EXTRA_JS = r"""
() => {
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || document;
  const out = { bar: null, box: null, firstCard: null, link: null, title: null };
  const bar = layer.querySelector('.mds-context-bar');
  if (bar) {
    const name = bar.querySelector('.mds-context-bar-name');
    const start = bar.querySelector('.mds-context-bar-start');
    const center = bar.querySelector('.mds-context-bar-center');
    out.bar = name ? {
      w: Math.round(name.getBoundingClientRect().width),
      scrollW: name.scrollWidth,
      clipped: name.scrollWidth - name.clientWidth,
      ellipsis: getComputedStyle(name).textOverflow,
      text: (name.textContent || '').trim().slice(0, 24),
      startW: start ? Math.round(start.getBoundingClientRect().width) : null,
      centerW: center ? Math.round(center.getBoundingClientRect().width) : null,
    } : null;
  }
  const box = layer.querySelector('.mds-context-bar-box');
  if (box) {
    const r = box.getBoundingClientRect();
    out.box = { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
  }
  const card = layer.querySelector('.sim-market-grid2 .mds-listing-card--market');
  if (card) {
    const stack = card.querySelector('.mds-listing-card-stack');
    const body = card.querySelector('.mds-listing-card-body');
    out.firstCard = {
      dir: getComputedStyle(stack).flexDirection,
      bodyW: body ? Math.round(body.getBoundingClientRect().width) : null,
      cardW: Math.round(card.getBoundingClientRect().width),
    };
  }
  const link = layer.querySelector('.sim-settings-link');
  if (link) {
    const r = link.getBoundingClientRect();
    out.link = { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
  }
  const title = layer.querySelector('.mds-page-header-title');
  if (title) {
    out.title = { text: (title.textContent || '').trim().slice(0, 20),
      clipped: title.scrollWidth - title.clientWidth,
      w: Math.round(title.getBoundingClientRect().width) };
  }
  return out;
}
"""


def main():
    out_dir = REPO / "reports" / "review-phone"
    rows = []
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                # تجميع الحالات حسب (دور، عرض، خط)
                groups = {}
                for (role, screen, w, font) in CASES:
                    groups.setdefault((role, w, font), []).append(screen)
                for (role, w, font), screens in groups.items():
                    page = session.page(viewport={"width": w, "height": 780},
                                         device_scale_factor=3, has_touch=True, is_mobile=True)
                    page.goto(url, wait_until="load")
                    page.evaluate(
                        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                        " for (const r of await regs) await r.unregister();"
                        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                    sw.enter_role_font(page, role, font)
                    for screen in screens:
                        ok = False
                        try:
                            ok = dsc._goto_screen(page, role, screen)
                        except Exception:
                            ok = False
                        if not ok:
                            page.evaluate("() => window.scrollBy(0, 240)")
                            page.wait_for_timeout(300)
                            try:
                                ok = dsc._goto_screen(page, role, screen)
                            except Exception:
                                ok = False
                        data = sw.MEASURE_JS and (page.evaluate(sw.MEASURE_JS) if ok else None)
                        extra = page.evaluate(EXTRA_JS) if ok else None
                        shot = out_dir / f"after-fix-{role}-{engine}-v{w}-f{font}-{screen}.png"
                        try:
                            page.screenshot(path=str(shot))
                        except Exception:
                            shot = None
                        rows.append({"role": role, "engine": engine, "viewport": w,
                                     "font": font, "screen": screen, "reached": bool(ok),
                                     "data": data, "extra": extra})
                        print(f"  {engine} {role} v{w} f{font} {screen}: reached={ok}"
                              + (f" hscroll={(data or {}).get('hscrollDoc')}" if ok else ""), flush=True)
                    page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    out = out_dir / "probe-fixes-after.json"
    out.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
