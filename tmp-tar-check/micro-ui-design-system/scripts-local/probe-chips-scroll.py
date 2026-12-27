#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار ملاحظتي المالك على شريط فلاتر السوق: (أ) شريط تمرير يظهر تحت
الرقاقات عند التمرير يميناً ويساراً — أي حاوية تمرير أفقي في السوق تحجز
مساحة شريط أو ترسمه؟ (ب) الرقاقات ليست بارتفاع واحد — قياس ارتفاعات
رقاقات الشريط وفجواتها محركين بخطي 100 و200%.
Usage: .venv/bin/python scripts-local/probe-chips-scroll.py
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
  // كل حاويات التمرير الأفقي في شاشة السوق: الرقاقات وشريط «شاهدتها
  // مؤخراً» وجسم الشاشة نفسه.
  const row = document.querySelector('.mds-filter-chips--links');
  if (row) {
    const cs = getComputedStyle(row);
    out.chipsRow = {
      hbarSpace: row.offsetHeight - row.clientHeight,
      vbarSpace: row.offsetWidth - row.clientWidth,
      scrollH: row.scrollHeight, clientH: row.clientHeight,
      scrollW: row.scrollWidth, clientW: row.clientWidth,
      scrollbarWidth: cs.scrollbarWidth, overflowX: cs.overflowX,
      touchesKeyboard: row.querySelector('.mds-filter-chip')?.tabIndex ?? null,
    };
    const chips = [...row.querySelectorAll('.mds-filter-chip')];
    const hs = chips.map((c) => Math.round(c.getBoundingClientRect().height));
    const pills = chips.map((c) => {
      const p = c.closest('[data-market-quick]') ? null : null;
      return p;
    });
    out.chips = {
      n: chips.length,
      heights: hs,
      heightSpread: Math.max(...hs) - Math.min(...hs),
      // الفجوات الأفقية بين رقاقة والتي تليها (سالب = فوق بعض في DOM
      // غير مرتب؛ نحسب فجوات الأزواج المتجاورة على المحور X).
      gaps: chips.slice(1).map((c, i) => {
        const a = chips[i].getBoundingClientRect();
        const b = c.getBoundingClientRect();
        return a.top === b.top ? Math.round(b.left - a.right) : null;
      }),
    };
    // البطاقة الأولى: هل حشوتها الافتتاحية (peek-lead) تلتهم نصها؟
    const first = chips[0]?.getBoundingClientRect();
    out.chips.firstRect = first ? { w: Math.round(first.width), h: Math.round(first.height) } : null;
  }
  // شريط «شاهدتها مؤخراً» — يظهر بعد زيارة إعلان.
  const strip = document.querySelector('.sim-market-strip');
  if (strip) {
    const cs = getComputedStyle(strip);
    out.seenStrip = {
      hbarSpace: strip.offsetHeight - strip.clientHeight,
      scrollbarWidth: cs.scrollbarWidth, overflowX: cs.overflowX,
      scrollW: strip.scrollWidth, clientW: strip.clientWidth,
    };
  }
  const body = document.querySelector('[data-sim-screen-body="market"] .sim-screen__body')
    ?? document.querySelector('.sim-screen__body');
  out.body = body ? { overX: body.scrollWidth - body.clientWidth } : null;
  return out;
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
    serve_root = Path(tempfile.mkdtemp(prefix="probe-chips-"))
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
                    # المالك ← تبويب السوق (شريط الفلاتر السريعة هـ.1).
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.4)
                    m = page.evaluate(MEASURE)
                    # زر إعلان ثم رجوع: يظهر شريط «شاهدتها مؤخراً».
                    card = page.locator('.mds-listing-card').first
                    card.tap()
                    time.sleep(1.0)
                    back = page.locator('[aria-label="رجوع إلى السوق"]')
                    if back.count():
                        back.first.tap()
                        time.sleep(1.2)
                    m.update(page.evaluate(MEASURE))
                    # قياس الإحداثيات الرأسية للرقاقات بعد التمرير حياً:
                    # مرر الشريط يساراً ثم يميناً وقس مجدداً (هل يظهر
                    # مقبض تمرير أو تتغير الحاوية؟).
                    row = page.locator('.mds-filter-chips--links').first
                    try:
                        page.evaluate(
                            "() => { const r = document.querySelector('.mds-filter-chips--links');"
                            " if (r) { r.scrollLeft = 80; } }")
                        time.sleep(0.3)
                        m['afterScroll'] = page.evaluate(
                            "() => { const r = document.querySelector('.mds-filter-chips--links');"
                            " return r ? { hbarSpace: r.offsetHeight - r.clientHeight,"
                            "  scrollLeft: r.scrollLeft } : null; }")
                    except Exception as e:
                        m['afterScroll'] = f"ERR {type(e).__name__}"
                    report[engine][f"f{font}"] = m
        print(json.dumps(report, ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
