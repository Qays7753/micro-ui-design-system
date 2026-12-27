#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار الختام لملاحظتي المالك على شريط السوق: (أ) لا مساحة شريط تمرير
تحت الرقاقات ولا تحت بطاقات «شاهدتها مؤخراً» مع بقاء التمرير باللمس
ولوحة المفاتيح (تركيز آخر رقاقة يجلبها للمنطقة المرئية)، (ب) كل رقاقات
الشريط بارتفاع واحد ±0px والفجوات رمزاً واحداً (8) — محركين بخطي
100 و200%. يكتب reports/ds-standard/he-strip-{engine}.json.
Usage: .venv/bin/python scripts-local/probe-strip-final.py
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
  const out = {};
  const row = document.querySelector('.mds-filter-chips--links');
  if (row) {
    const cs = getComputedStyle(row);
    const chips = [...row.querySelectorAll('.mds-filter-chip')];
    const hs = chips.map((c) => Math.round(c.getBoundingClientRect().height));
    // الفجوات الأفقية (RTL): يسار البطاقة التالية إلى يمين السابقة.
    const gaps = [];
    for (let i = 1; i < chips.length; i++) {
      const a = chips[i - 1].getBoundingClientRect();
      const b = chips[i].getBoundingClientRect();
      if (a.top === b.top) gaps.push(Math.round(a.left - b.right));
    }
    out.chips = {
      hbarSpace: row.offsetHeight - row.clientHeight,
      clientH: row.clientHeight, scrollH: row.scrollHeight,
      scrollW: row.scrollWidth, clientW: row.clientWidth,
      scrollbarWidth: cs.scrollbarWidth,
      n: chips.length, heights: hs,
      spread: Math.max(...hs) - Math.min(...hs),
      gaps, gapValues: [...new Set(gaps)],
    };
  }
  const strip = document.querySelector('.sim-market-strip');
  if (strip) {
    const cards = [...strip.children].map((c) => Math.round(c.getBoundingClientRect().height));
    const cs = getComputedStyle(strip);
    out.seenStrip = {
      hbarSpace: strip.offsetHeight - strip.clientHeight,
      scrollbarWidth: cs.scrollbarWidth,
      over: strip.scrollWidth - strip.clientWidth,
      n: cards.length, heights: cards,
      spread: Math.max(...cards) - Math.min(...cards),
    };
  }
  const body = document.querySelector('.sim-screen__body');
  out.bodyOverX = body ? body.scrollWidth - body.clientWidth : null;
  return out;
})()"""

FOCUS_LAST = """(() => {
  const row = document.querySelector('.mds-filter-chips--links');
  if (!row) return null;
  const chips = [...row.querySelectorAll('.mds-filter-chip')];
  const last = chips[chips.length - 1];
  last.focus();
  const b = last.getBoundingClientRect();
  const r = row.getBoundingClientRect();
  return { focusable: true, visible: b.left >= r.left - 1 && b.right <= r.right + 1,
           chipRight: Math.round(b.right), rowLeft: Math.round(r.left), rowRight: Math.round(r.right) };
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
    serve_root = Path(tempfile.mkdtemp(prefix="probe-final-"))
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
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.4)
                    m = page.evaluate(MEASURE)
                    # لوحة المفاتيح: تركيز آخر رقاقة يجلبها للمنطقة المرئية.
                    m['keyboardFocusBringsLastChip'] = page.evaluate(FOCUS_LAST)
                    # «شاهدتها مؤخراً»: افتح إعلاناً وارجع.
                    card = page.locator('.mds-listing-card').first
                    card.tap()
                    time.sleep(0.9)
                    back = page.locator('[aria-label="رجوع إلى السوق"]')
                    if back.count():
                        back.first.tap()
                        time.sleep(1.1)
                    page.locator('.sim-market-strip').first.scroll_into_view_if_needed()
                    time.sleep(0.5)
                    seen = page.evaluate(MEASURE)
                    m['seenStrip'] = seen.get('seenStrip')
                    report[engine][f"f{font}"] = m
        for engine in ("chromium", "webkit"):
            out = REPO / "reports" / "ds-standard" / f"he-strip-{engine}.json"
            out.write_text(json.dumps(report[engine], ensure_ascii=False, indent=1), encoding="utf-8")
            print(f"wrote {out}")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
