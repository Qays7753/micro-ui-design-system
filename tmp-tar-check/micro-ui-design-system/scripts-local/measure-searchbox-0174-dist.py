#!/usr/bin/env python3
"""measure-searchbox-0174-dist.py — قياس بناء نقطة التجميد 0.17.4 محركين:
نفس القياس الرسمي (المالية الرئيسي والحركات الفرعي، 390×844، دور المالك)."""
import os
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session, LocalServer  # noqa: E402

serve_root = Path(tempfile.mkdtemp(prefix="measure-0174-dist-"))
os.symlink((ROOT / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
server = LocalServer(serve_root)
url = server.start() + "/micro-ui-design-system/"

MEASURE_JS = """() => {
  const box = document.querySelector('.mds-context-bar-box');
  if (!box) return { found: false };
  const r = box.getBoundingClientRect();
  const ask = [...document.querySelectorAll('button')].find(b => (b.getAttribute('aria-label') || '').includes('اسأل'));
  const askRect = ask ? ask.getBoundingClientRect() : null;
  return { found: true, boxW: Math.round(r.width * 10) / 10,
           askW: askRect ? Math.round(askRect.width * 10) / 10 : null,
           askText: ask ? ask.textContent.trim() : null };
}"""

for engine in ("chromium", "webkit"):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
        page.goto(url, wait_until="load")
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="load")
        page.wait_for_timeout(1500)
        version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || 'NOT_FOUND'")
        print(f"[0.17.4-dist/{engine}] VERSION: {version}")
        dsc.enter_role(page, "owner", 100)
        page.wait_for_timeout(800)
        dsc.tap(page, '[role="tab"]:has-text("المالية")', "المالية")
        page.wait_for_timeout(900)
        m = page.evaluate(MEASURE_JS)
        print(f"[0.17.4-dist/{engine}] MAIN(finance): box={m.get('boxW')} askW={m.get('askW')} askText={m.get('askText')!r}")
        dsc.tap(page, 'text=الحركات', "الحركات")
        page.wait_for_timeout(900)
        s = page.evaluate(MEASURE_JS)
        print(f"[0.17.4-dist/{engine}] SUB(movements): box={s.get('boxW')} askW={s.get('askW')} askText={s.get('askText')!r}")
