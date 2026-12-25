#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-120-ghost-back.py — البند 120: النقرة المصنّعة بعد رجوع الشاشة.
المشهد نفسه من الدياغنوزس: المالك في السوق يفتح تفاصيل إعلان (M-09) ثم
يلمس «رجوع إلى السوق» بلمس حقيقي (CDP) — كروميوم يولّد بعد اللمسة نقرة
مصنّعة تسقط على بلاطة قسم في السوق الداخل فتفتحها. يقيس المسبر: الشاشة
النهائية، وهل فُتح قسم (marketCategory)، وسجل كل نقرة وقعت على بلاطات
QuickActions أثناء نافذة الانتقال."""
import json
import os
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

import importlib.util  # noqa: E402
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
sys.modules["dsc"] = dsc
_spec.loader.exec_module(dsc)

SIM_DIST = Path(os.environ.get("PROBE_SIM_DIST", ROOT / "ds" / "sim" / "dist"))
LABEL = os.environ.get("PROBE_LABEL", "shielded")
REPORT = ROOT / "reports" / "ds-a14" / f"probe-120-ghost-{LABEL}.json"

MEASURE_JS = """() => {
  const scr = document.querySelector('.sim-shell-screen');
  const layer = document.querySelector('[data-ds-screen]');
  const vw = document.documentElement.clientWidth;
  // كل بلاطة QuickActions مضغوطة الآن أو مقصودة الاتساع؟ نقرات الانتقال
  const tiles = [...document.querySelectorAll('.mds-quick-actions-tile')].map((t) => ({
    label: (t.getAttribute('aria-label') || t.textContent || '').trim().slice(0, 24),
    pressed: t.classList.contains('mds-quick-actions-tile--pressed') || t.getAttribute('aria-pressed') === 'true',
  }));
  const cl = document.querySelector('.mds-context-bar');
  return {vw, screen: scr ? scr.getAttribute('data-sim-screen') : null,
          layerAttr: layer ? layer.getAttribute('data-ds-screen') : null,
          h1: ((document.querySelector('h1') || {}).textContent || '').trim().slice(0, 40),
          tiles: tiles.slice(0, 10), barText: cl ? cl.textContent.trim().slice(0, 60) : null};
}"""


def run_scene(page, engine):
    out = {}
    dsc.enter_role(page, "owner", 100)
    ok = dsc._goto_screen(page, "owner", "market")
    out["goto_market"] = ok
    page.wait_for_timeout(700)
    # افتح أول بطاقة إعلان: M-09 التفاصيل
    card = page.locator(".mds-listing-card").first
    card.tap(timeout=6000)
    page.wait_for_timeout(800)
    after_card = page.evaluate(MEASURE_JS)
    out["m09"] = after_card
    # زر الرجوع بلمس حقيقي — كروميوم يولّد النقرة المصنّعة بعده
    back = page.locator("button", has_text="رجوع إلى السوق").first
    if back.count() == 0:
        # رجوع بالزر النصي في الشريط الفرعي إن غاب النص
        back = page.locator(".mds-context-bar button").first
    out["back_visible"] = back.is_visible()
    # مسجّل الأحداث: كل ما يقع حول لحظة الرجيع — أنواعه وأهدافه
    page.evaluate("""() => {
      window.__ev = [];
      const rec = (type) => (e) => {
        const el = e.target;
        window.__ev.push({type, cls: (el.className || el.tagName || '').toString().slice(0, 46),
                          pid: e.pointerId, x: Math.round(e.clientX), y: Math.round(e.clientY),
                          t: Math.round(performance.now())});
      };
      for (const ty of ['pointerdown','pointerup','mousedown','mouseup','click','touchstart','touchend']) {
        document.addEventListener(ty, rec(ty), true);
      }
    }""")
    t0 = page.evaluate("() => performance.now()")
    back.tap(timeout=6000)
    page.wait_for_timeout(1000)  # نافذة الانتقال كاملة ثم الاستقرار
    out["after_back"] = page.evaluate(MEASURE_JS)
    out["events"] = page.evaluate(
        "() => (window.__ev || []).map((e) => ({...e, dt: e.t - Math.round(" + str(0) + ")}))")
    out["t0"] = t0
    # ومرة ثانية بعد استقرار تام: لمسة رجيع حقيقية تمر عبر الدرع (المس الحقيقي)
    return out


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="ds-probe-serve-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = base + "/micro-ui-design-system/"
    out = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 360, "height": 780},
                                    device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(url, wait_until="load")
                page.evaluate(
                    "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                    " for (const r of regs) await r.unregister();"
                    " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                page.wait_for_timeout(400)
                out[engine] = run_scene(page, engine)
    finally:
        server.stop()
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(out, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
