#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار هـ.2 — قياس تشريح بطاقة الإعلان حياً بالمحركين بخطي 100 و200%:
(1) الشكل 4:3 (النسبة المحسوبة من boundingBox)، (2) الجسم أربعة صفوف فقط:
عنوان/سعر/سطر ميتا واحد (لا صفوف caption قديمة ولا صف وقت)، (3) الشارة
الوحيدة «موثّق» داخل سطر الميتا لا فوق الصورة، (4) الفجوات:
row-line-gap=4 بين الأسطر وcard-media-padding=12 تحت الصورة.
Usage: .venv/bin/python scripts-local/probe-he2-cards.py
"""
import json
import os
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

MEASURE = """() => {
  const cards = [...document.querySelectorAll('.sim-market-grid2 .mds-listing-card')];
  if (!cards.length) return { card: false };
  const card = cards[0];
  const fig = card.querySelector('.mds-listing-card-figure');
  const fr = fig ? fig.getBoundingClientRect() : null;
  const body = card.querySelector('.mds-listing-card-body');
  const meta = card.querySelector('.mds-listing-card-meta');
  const rows = body ? [...body.children].filter((c) => !c.classList.contains('mds-listing-card-tag-inline')) : [];
  const gaps = [];
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1].getBoundingClientRect(), b = rows[i].getBoundingClientRect();
    gaps.push(Math.round(b.top - a.bottom));
  }
  const cs = body ? getComputedStyle(body) : null;
  // الشارة الوحيدة «موثّق»: داخل سطر ميتا لبطاقة موثّقة، وفوق الصورة لا
  // توجد في أي بطاقة من الشبكة (أول بطاقة قد تكون لمورد غير موثّق —
  // الشارة تُقاس على الشبكة كلها لا على البطاقة الأولى).
  const anyInlineVerified = cards.some((c) => c.querySelector('.mds-listing-card-meta-verified'));
  const anyOverPhoto = cards.some((c) => c.querySelector('.mds-listing-card-verified'));
  return {
    card: true,
    cardsCount: cards.length,
    figure: fr ? { w: Math.round(fr.width), h: Math.round(fr.height),
                   ratio: +(fr.width / fr.height).toFixed(3) } : null,
    figureSquare: card.querySelector('.mds-listing-card-figure--square') !== null,
    overPhotoVerified: anyOverPhoto,
    anyInlineVerified,
    bodyRowCount: rows.length,
    rowClasses: rows.map((r) => r.className.split(' ')[0]),
    meta: meta ? {
      oneLine: getComputedStyle(meta).whiteSpace === 'nowrap',
      text: meta.textContent,
    } : null,
    oldLineRows: card.querySelectorAll('.mds-listing-card-line, .mds-listing-card-time').length,
    gapsBetweenRows: gaps,
    bodyGapToken: cs ? cs.gap : null,
    bodyMarginTop: cs ? cs.marginTop : null,
  };
}"""


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="probe-he2-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds/sim/dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    results = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 390, "height": 844},
                                    device_scale_factor=2, has_touch=True, is_mobile=True)
                for font in (100, 200):
                    page.goto(url, wait_until="load")
                    page.evaluate(
                        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                        " for (const r of regs) await r.unregister();"
                        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                    import re
                    v = 2
                    m = re.search(r"DATA_VERSION\s*=\s*(\d+)",
                                  (REPO / "ds/sim/src/state/storage.ts").read_text(encoding="utf-8"))
                    if m:
                        v = int(m.group(1))
                    page.evaluate(
                        "(args) => { const key = args.key; let env = { version: args.version, state: {} };"
                        " try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }"
                        " env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };"
                        " localStorage.setItem(key, JSON.stringify(env)); }",
                        {"key": f"micro-sim:v{v}", "version": v, "font": font})
                    page.reload(wait_until="networkidle")
                    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                    time.sleep(1.6)
                    page.locator('.mds-tab-bar .mds-tab:has-text("السوق")').first.tap()
                    time.sleep(1.4)
                    page.locator('.sim-market-grid2').first.scroll_into_view_if_needed()
                    page.locator('.sim-market-grid2 .mds-listing-card').first.wait_for(
                        state="visible", timeout=8000)
                    time.sleep(0.7)
                    results[f"{engine}-f{font}"] = page.evaluate(MEASURE)
    finally:
        server.stop()
    print(json.dumps(results, ensure_ascii=False, indent=1))
    ok = all(
        r["card"]
        and abs(r["figure"]["ratio"] - 4 / 3) < 0.01
        and not r["figureSquare"]
        and not r["overPhotoVerified"]
        and r["bodyRowCount"] == 3  # title + price + meta (tag-inline مخفية بالـCSS بالعمودية)
        and r["oldLineRows"] == 0
        and r["meta"]["oneLine"]
        and r["anyInlineVerified"]
        and all(abs(g - 4) <= 1 for g in r["gapsBetweenRows"])
        and abs(float(r["bodyMarginTop"].replace("px", "")) - 12) <= 0.5
        for r in results.values()
    )
    print("PROBE-HE2 " + ("PASS" if ok else "FAIL"))


if __name__ == "__main__":
    main()
