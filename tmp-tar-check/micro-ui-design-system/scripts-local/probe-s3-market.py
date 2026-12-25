#!/usr/bin/env python3
"""probe-s3-market.py — فحص بالشاشة الواحدة: بحث مربع الشريط في السوق
(مالك): فتح المربع، النتائج الحية، الاعتماد، سطر البحث، الفلترة، المسح،
والسجلّ مع امسح الكل."""
import importlib.util
import os
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import LocalServer, browser_session  # noqa: E402

serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
os.symlink((ROOT / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
server = LocalServer(serve_root)
base = server.start()

errors = []
with browser_session("chromium") as session:
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    dsc.enter_role(page, "owner", 100)
    dsc._goto_screen(page, "owner", "market")
    page.wait_for_timeout(600)

    state = page.evaluate("""() => ({
      cards: document.querySelectorAll('.mds-listing-card').length,
      searchFieldInContent: !!document.querySelector('.mds-search-field'),
      box: !!document.querySelector('.mds-context-bar-box'),
      boxLabel: document.querySelector('.mds-context-bar-box')?.getAttribute('aria-label'),
    })""")
    print("BEFORE:", state)

    # افتح المربع واكتب
    page.tap(".mds-context-bar-box")
    page.wait_for_timeout(500)
    opened = page.evaluate("""() => ({
      field: !!document.querySelector('.mds-context-bar-input'),
      placeholder: document.querySelector('.mds-context-bar-input')?.getAttribute('placeholder'),
      scrim: !!document.querySelector('.mds-context-bar-scrim'),
    })""")
    print("OPENED:", opened)

    page.fill(".mds-context-bar-input", "خيوط")
    page.wait_for_timeout(600)
    live = page.evaluate("""() => ({
      rows: document.querySelectorAll('.mds-context-bar-panel .mds-object-row').length,
      hit: document.querySelector('.sim-barsearch-hit')?.textContent,
      hitWeight: document.querySelector('.sim-barsearch-hit') ? getComputedStyle(document.querySelector('.sim-barsearch-hit')).fontWeight : null,
    })""")
    print("LIVE:", live)

    # Enter يعتمد
    page.press(".mds-context-bar-input", "Enter")
    page.wait_for_timeout(300)
    applied_open = page.evaluate("() => ({ cards: document.querySelectorAll('.mds-listing-card').length })")
    print("AFTER_ENTER(expanded):", applied_open)

    # اخرج من البحث بزر الرجوع
    page.tap(".mds-context-bar-back")
    page.wait_for_timeout(800)
    after_back = page.evaluate("""() => ({
      appliedRow: document.querySelector('.mds-context-bar-applied')?.textContent?.trim(),
      cards: document.querySelectorAll('.mds-listing-card').length,
    })""")
    print("AFTER_BACK:", after_back)

    # امسح البحث من سطره
    page.tap(".mds-context-bar-applied-clear")
    page.wait_for_timeout(400)
    cleared = page.evaluate("() => ({ cards: document.querySelectorAll('.mds-listing-card').length, applied: !!document.querySelector('.mds-context-bar-applied') })")
    print("CLEARED:", cleared)

    print("CONSOLE_ERRORS:", len(errors))
    for e in errors[:5]:
        print("  ERR:", e[:140])
server.stop()
