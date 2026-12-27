#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار هـ.3: قياس M-09 الحي بالمحركين بخطي 100 و200% — سطح الأساسيات
الواحد (العنوان ثم السعر ثم السطر الزمني داخل سطح واحد)، وصف المورد
القابل للضغط (مساس ≥48 وrole=button والمدينة المشتقة وذيل «إعلانات
أخرى» والضغط يفتح النتائج)، ومعلومات التعامل بخليتين وعمودين (عرضا
العمودين متساويان) والصفوف الطويلة بعدها، ولا فيض أفقي.
Usage: .venv/bin/python scripts-local/probe-he3-m09.py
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
  const body = document.querySelector('.sim-screen__body');
  const surface = document.querySelector('.sim-market-detail .mds-surface');
  const r = { surface: !!surface };
  if (!surface) return r;
  const h2 = surface.querySelector('h2.sim-market-detail__title');
  const price = surface.querySelector('.sim-market-price, .sim-market-price__label, .mds-price-tier');
  const meta = surface.querySelector('.sim-market-detail__meta');
  r.essentials = { h2: !!h2, h2Text: h2 ? h2.textContent.slice(0, 22) : null,
                   price: !!price, meta: !!meta, metaText: meta ? meta.textContent : null };
  if (h2 && price && meta) {
    const f = (a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    r.essentials.order = f(h2, price) && f(price, meta);
  }
  const row = document.querySelector('.mds-supplier-header--pressable');
  r.supplier = { row: !!row };
  if (row) {
    const rr = row.getBoundingClientRect();
    const mark = row.querySelector('.mds-entity-mark');
    const mr = mark ? mark.getBoundingClientRect() : null;
    r.supplier = { row: true, role: row.getAttribute('role'), height: Math.round(rr.height),
                   mark: mr ? Math.round(mr.width) + 'x' + Math.round(mr.height) : null,
                   city: row.querySelector('.mds-supplier-header-caption')?.textContent ?? null,
                   verified: !!row.querySelector('.mds-supplier-header-verified'),
                   action: row.querySelector('.mds-supplier-header-action')?.textContent ?? null };
  }
  const cells = document.querySelector('.mds-key-value--cols-2');
  r.dealing = { cells: !!cells };
  if (cells) {
    const cs = getComputedStyle(cells);
    const pairs = [...cells.querySelectorAll('.mds-key-value-pair')].map((p) => {
      const b = p.getBoundingClientRect();
      return { x: Math.round(b.x), w: Math.round(b.width), h: Math.round(b.height) };
    });
    r.dealing = { cells: true, display: cs.display, cols: cs.gridTemplateColumns.split(' ').length,
                  colGap: cs.columnGap, pairs, inSurface: !!cells.closest('.mds-surface') };
    const ws = new Set(pairs.map((p) => p.w));
    r.dealing.equalWidths = ws.size === 1;
  }
  const supplierHead = [...document.querySelectorAll('.mds-section-title')]
    .find((e) => e.textContent === 'المورد');
  const dealingHead = [...document.querySelectorAll('.mds-section-title')]
    .find((e) => e.textContent === 'معلومات التعامل');
  if (supplierHead && dealingHead) {
    r.identityBeforeDealing = (supplierHead.compareDocumentPosition(dealingHead)
      & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
  }
  r.overflowX = body ? body.scrollWidth - body.clientWidth : null;
  return r;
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


def open_listing(page, title):
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
    time.sleep(1.6)
    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
    time.sleep(1.4)
    card = page.locator(f'.mds-listing-card:has-text("{title}")').first
    card.scroll_into_view_if_needed()
    time.sleep(0.3)
    card.tap()
    page.wait_for_selector('[data-sim-screen-body="marketListing"]', timeout=15000)
    time.sleep(0.8)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="probe-he3-"))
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
                    open_listing(page, "شرنك تغليف شفاف 50 سم")
                    m = page.evaluate(MEASURE)
                    # الضغط على صف المورد يفتح نتائج المورد (M-04 بنطاقه).
                    try:
                        row = page.locator('.mds-supplier-header--pressable').first
                        row.scroll_into_view_if_needed()
                        time.sleep(0.3)
                        row.tap()
                        time.sleep(1.0)
                        m['supplierTapOpensResults'] = bool(
                            page.locator('[data-sim-screen-body="marketResults"]').count())
                    except Exception as e:
                        m['supplierTapOpensResults'] = f"ERR {type(e).__name__}"
                    report[engine][f"f{font}"] = m
        print(json.dumps(report, ensure_ascii=False, indent=1))
    finally:
        server.stop()


if __name__ == "__main__":
    main()
