#!/usr/bin/env python3
"""measure-searchbox-0173-official.py — القياس الرسمي قبل النشر: عرض مربع البحث
في الشريطين (الرئيسي «المالية» والفرعي «الحركات») على 390×844 لدور المالك،
على المنشور 0.17.3 (أرشيف gh-pages يُخدَّم محلياً — ويبكِت المقيد بلا TLS)،
محركين كروميوم وويبكِت."""
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
import os  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session, LocalServer  # noqa: E402

MEASURE_JS = """() => {
  const box = document.querySelector('.mds-context-bar-box');
  if (!box) return { found: false };
  const r = box.getBoundingClientRect();
  const ask = [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label') || '').includes('اسأل'));
  const askRect = ask ? ask.getBoundingClientRect() : null;
  return { found: true, boxW: Math.round(r.width * 10) / 10,
           askLabel: ask ? ask.getAttribute('aria-label') : null,
           askW: askRect ? Math.round(askRect.width * 10) / 10 : null,
           askText: ask ? ask.textContent.trim() : null, vw: window.innerWidth };
}"""

# أرشيف gh-pages المنشور (0.17.3) يُخدَّم محلياً — نفس محتوى المنشور الحي
serve_root = Path(tempfile.mkdtemp(prefix="measure-0173-pages-"))
sub = serve_root / "micro-ui-design-system"
sub.mkdir()
arch = subprocess.run(["git", "archive", "origin/gh-pages"], cwd=ROOT, check=True, capture_output=True)
subprocess.run(["tar", "-x", "-C", str(sub)], input=arch.stdout, check=True, capture_output=True)
server = LocalServer(serve_root)
url = server.start() + "/micro-ui-design-system/"

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
        page.goto(url, wait_until="load")
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="load")
        page.wait_for_timeout(1500)
        version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || 'NOT_FOUND'")
        print(f"[0.17.3/{engine}] VERSION: {version}")
        dsc.enter_role(page, "owner", 100)
        page.wait_for_timeout(800)
        dsc.tap(page, '[role="tab"]:has-text("المالية")', "تبويب المالية")
        page.wait_for_timeout(900)
        main = page.evaluate(MEASURE_JS)
        print(f"[0.17.3/{engine}] MAIN(finance): box={main.get('boxW')} askLabel={main.get('askLabel')!r} askW={main.get('askW')} askText={main.get('askText')!r}")
        dsc.tap(page, 'text=الحركات', "قسم الحركات")
        page.wait_for_timeout(900)
        sub_m = page.evaluate(MEASURE_JS)
        print(f"[0.17.3/{engine}] SUB(movements): box={sub_m.get('boxW')} askLabel={sub_m.get('askLabel')!r} askW={sub_m.get('askW')} askText={sub_m.get('askText')!r}")
