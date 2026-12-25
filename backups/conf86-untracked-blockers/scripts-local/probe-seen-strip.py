#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار شريط «شاهدتها مؤخراً» في السوق: ارتفاعات بطاقاته الصغيرة
(هل هي بارتفاع واحد ±0؟) وفجواتها، مع مساحة شريط التمرير — محركين
بخطي 100 و200%.
Usage: .venv/bin/python scripts-local/probe-seen-strip.py
"""
import json
import os
import re
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

MEASURE = """(() => {
  const strip = document.querySelector('.sim-market-strip');
  if (!strip) return { strip: false };
  const cs = getComputedStyle(strip);
  const cards = [...strip.children].map((c) => {
    const b = c.getBoundingClientRect();
    return { w: Math.round(b.width), h: Math.round(b.height), top: Math.round(b.top) };
  });
  const hs = cards.map((c) => c.h);
  const gaps = cards.slice(1).map((c, i) =>
    Math.round(Math.abs(c.w ? Math.abs(cards[i].top - c.top) : 0)));
  // الفجوات الأفقية في RTL: المسافة بين يسار بطاقة ويمين التي قبلها.
  const hGaps = cards.slice(1).map((c, i) => {
    const a = cards[i], b = c;
    return a.top === b.top ? Math.round(Math.abs(a.w - b.w) === 0 ? Math.abs(b.w) && 0 : 0) || Math.round(a.top === b.top ? Math.abs((b.w)) : 0) : null;
  });
  return {
    strip: true,
    hbarSpace: strip.offsetHeight - strip.clientHeight,
    scrollbarWidth: cs.scrollbarWidth,
    over: strip.scrollWidth - strip.clientWidth,
    n: cards.length,
    heights: hs,
    spread: Math.max(...hs) - Math.min(...hs),
    tops: cards.map((c) => c.top),
    cardWs: cards.map((c) => c.w),
  };
})()"""


def _sim_version_args(font):
    v = 2
    try:
        src = REPO / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
        if m:
            v = int(m.group(1))
    except Exception:
        pass
    return {"key": f"micro-sim:v{v}", "version": v, "font": font}


SET_FONT = """(args) => { const key = args.key;
  let env = { version: args.version, state: {} };
  try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def fresh(page, url, font):
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.evaluate(SET_FONT, _sim_version_args(font))
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(0.4)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="probe-seen-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    report = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 390, "height": 844},
                                    device_scale_factor=2, has_touch=True, is_mobile=True)
                report[engine] = {}
                for font in (100, 200):
                    fresh(page, url, font)
                    # المالك ← السوق ← افتح ثلاثة إعلانات مختلفة ثم ارجع:
                    # يظهر شريط «شاهدتها مؤخراً» بثلاث بطاقات صغيرة.
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.4)
                    for i in range(3):
                        card = page.locator('.mds-listing-card').nth(i)
                        card.scroll_into_view_if_needed()
                        time.sleep(0.2)
                        card.tap()
                        time.sleep(0.9)
                        back = page.locator('[aria-label="رجوع إلى السوق"]')
                        if back.count():
                            back.first.tap()
                            time.sleep(1.0)
                    time.sleep(0.5)
                    strip = page.locator('.sim-market-strip').first
                    strip.scroll_into_view_if_needed()
                    time.sleep(0.6)
                    report[engine][f"f{font}"] = page.evaluate(MEASURE)
        print(json.dumps(report, ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
