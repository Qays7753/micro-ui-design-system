#!/usr/bin/env python3
"""measure-searchbox-0174.py — قياس استباقي لعرض مربع البحث (الشريطان الرئيسي
والفرعي) على 390×844، قبل تجميد نص سجل 0.17.4:
- البناء المحلي (محتوى 0.17.4 — زر «اسأل» رمز وحده بالقرار 74أ).
- المنشور الحي 0.17.3 (زر «اسأل» بلاطة بتسمية).
القياس على شاشة المالية (شريط رئيسي) وشاشة الحركات (شريط فرعي) لدور المالك —
كلاهما ذا مربع بحث في شريطه (barSearch: finance وmovements)."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
import os  # noqa: E402
import tempfile  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session, LocalServer  # noqa: E402

MEASURE_JS = """() => {
  const box = document.querySelector('.mds-context-bar-box');
  if (!box) return { found: false };
  const r = box.getBoundingClientRect();
  const bar = document.querySelector('.mds-context-bar') || box.closest('header,[class*=context-bar]');
  const ask = [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label') || '').includes('اسأل'));
  const askRect = ask ? ask.getBoundingClientRect() : null;
  return { found: true, boxW: Math.round(r.width * 10) / 10, boxH: Math.round(r.height * 10) / 10,
           askLabel: ask ? ask.getAttribute('aria-label') : null,
           askW: askRect ? Math.round(askRect.width * 10) / 10 : null,
           askText: ask ? ask.textContent.trim() : null,
           vw: window.innerWidth };
}"""


def measure(page, url, tag):
    page.goto(url, wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="load")
    page.wait_for_timeout(1500)
    version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || document.body.textContent.match(/0\\.\\d+\\.\\d+[^·]*·[^\\s]+/)?.[0] || 'NOT_FOUND'")
    print(f"[{tag}] LIVE_VERSION: {version}")
    dsc.enter_role(page, "owner", 100)
    page.wait_for_timeout(800)
    # الشريط الرئيسي: تبويب «المالية»
    dsc.tap(page, '[role="tab"]:has-text("المالية")', "تبويب المالية")
    page.wait_for_timeout(900)
    main = page.evaluate(MEASURE_JS)
    print(f"[{tag}] MAIN(finance): box={main.get('boxW')}x{main.get('boxH')} askLabel={main.get('askLabel')!r} askW={main.get('askW')} askText={main.get('askText')!r} vw={main.get('vw')}")
    # الشريط الفرعي: قسم «الحركات» في المالية
    dsc.tap(page, 'text=الحركات', "قسم الحركات")
    page.wait_for_timeout(900)
    sub = page.evaluate(MEASURE_JS)
    print(f"[{tag}] SUB(movements): box={sub.get('boxW')}x{sub.get('boxH')} askLabel={sub.get('askLabel')!r} askW={sub.get('askW')} askText={sub.get('askText')!r} vw={sub.get('vw')}")
    return main, sub


if __name__ == "__main__":
    live_url = "https://qays7753.github.io/micro-ui-design-system/"
    # الخادم المحلي الرسمي: symlink باسم المستودع (مسار قاعدة gh-pages)
    serve_root = Path(tempfile.mkdtemp(prefix="measure-searchbox-0174-"))
    os.symlink((ROOT / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
    server = LocalServer(serve_root)
    local_url = server.start() + "/micro-ui-design-system/"
    with browser_session("chromium") as session:
        page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
        live_main, live_sub = measure(page, live_url, "0.17.3-live")
        loc_main, loc_sub = measure(page, local_url, "0.17.4-local")
    print("\n=== الخلاصة ===")
    print(f"الرئيسي (المالية): {live_main.get('boxW')} ← {loc_main.get('boxW')}  (اسأل: {live_main.get('askW')} ← {loc_main.get('askW')})")
    print(f"الفرعي (الحركات): {live_sub.get('boxW')} ← {loc_sub.get('boxW')}  (اسأل: {live_sub.get('askW')} ← {loc_sub.get('askW')})")
