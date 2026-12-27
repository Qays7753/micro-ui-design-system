#!/usr/bin/env python3
"""verify-live-0163.py — التحقق الحي بعد نشر 0.16.3: النسخة، لا أخطاء كونسول،
شارات المراجع على التبويبين، وحشوة آخر الشاشة."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session  # noqa: E402

URL = "https://qays7753.github.io/micro-ui-design-system/"

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(URL, wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="load")
    page.wait_for_timeout(1500)

    version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || document.body.textContent.match(/0\\.\\d+\\.\\d+[^·]*·[^\\s]+/)?.[0] || 'NOT_FOUND'")
    print("LIVE_VERSION:", version)

    # شارات المراجع: ادخل دور المراجع وافحص التبويبين
    import importlib.util
    spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
    dsc = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(dsc)
    dsc.enter_role(page, "reviewer", 100)
    page.wait_for_timeout(700)
    badges = page.evaluate("""() => {
      const out = [];
      for (const t of document.querySelectorAll('[role=tab]')) {
        out.push({ text: t.textContent, badge: t.getAttribute('data-badge') || null, label: t.getAttribute('aria-label') || null });
      }
      return out;
    }""")
    for b in badges:
        print("TAB:", b["text"], "| data-badge:", b["badge"], "| aria-label:", b["label"])

    # حشوة آخر الشاشة: padding-bottom لجسم الشاشة == ارتفاع الشريط + 16 (لا مضاعف)
    pad = page.evaluate("""() => {
      const body = document.querySelector('.sim-screen__body');
      const bar = document.querySelector('.sim-tabbar-host');
      return { pad: body ? getComputedStyle(body).paddingBottom : null, barH: bar ? bar.offsetHeight : null };
    }""")
    print("BODY_PAD:", pad)

    print("CONSOLE_ERRORS:", len(errors))
    for e in errors[:5]:
        print("  ERR:", e[:150])
