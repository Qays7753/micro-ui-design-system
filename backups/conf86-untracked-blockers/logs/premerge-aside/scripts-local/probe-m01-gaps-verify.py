#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 2ب: التحقق من عدم تغير باقي الفجوات.
يقيس كل فجوات جسم M-01 للأدوار الثلاثة بعد إصلاح الموضع الوحيد (الأفعال←الفلاتر 16):
فجوة الفلاتر←الأقسام، والأقسام←شاهدتها، وشاهدتها←أحدث، وفجوة الزائر (بحث←فلاتر)."""
import json
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = REPO / "ds" / "sim" / "dist"

GAPS = """() => {
  const body = document.querySelector('.sim-screen__body') ?? document.querySelector('.mds-guest-content');
  if (!body) return null;
  const kids = [...body.children].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.height > 0 && getComputedStyle(el).position !== 'fixed';
  });
  const gaps = [];
  for (let i = 1; i < kids.length; i++) {
    const a = kids[i - 1].getBoundingClientRect();
    const b = kids[i].getBoundingClientRect();
    gaps.push({
      from: (kids[i - 1].className || kids[i - 1].tagName || '').toString().slice(0, 40),
      to: (kids[i].className || kids[i].tagName || '').toString().slice(0, 40),
      gap: Math.round(b.top - a.bottom),
    });
  }
  return gaps;
}"""


def enter_role(page, label, market_tab=False):
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(0.4)
    page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{label}")').first.tap()
    time.sleep(1.8)
    if market_tab:
        page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
        time.sleep(1.4)


def main():
    import os
    import tempfile
    serve_root = Path(tempfile.mkdtemp(prefix="m01-verify-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink(SIM_DIST.resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    out = {}
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            for role, label, tab in (("owner", "ورشة", True), ("supplier", "مخبز الأصيل", False), ("guest", "بلا حساب", False)):
                page.goto(url, wait_until="load")
                page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                page.evaluate("() => window.localStorage.clear()")
                page.reload(wait_until="networkidle")
                enter_role(page, label, tab)
                out[role] = page.evaluate(GAPS)
    finally:
        server.stop()
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
