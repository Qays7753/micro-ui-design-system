#!/usr/bin/env python3
"""verify-live-0172.py — التحقق الحي بعد نشر 0.17.2: الرقم «0.17.2 · 18/12/2026»،
شاشة كل دور تفتح (المالك today والسائق driverOrders والمراجع review والمورد
market والزائر market)، وشبكة أقسام السوق أربعة بلاطات في كل صف على 390
(إصلاح مراجعة الهاتف 136 — البند نفسه الذي جاء بهذه النسخة)، وصفر أخطاء
كونسول. (نمط verify-live-0171.py نفسه.)"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session  # noqa: E402

URL = "https://qays7753.github.io/micro-ui-design-system/"

# علامة شاشة الدور الأولى بعد الدخول (تبويب أو عنوان يعرفه كل دور).
ROLE_MARKER = {
    "owner": "مشروعي الآن",
    "driver": "الطلبات",
    "reviewer": "المراجعة",
    "supplier": "السوق",
    "guest": "",
}

errors = []
with browser_session("chromium") as session:
    page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(URL, wait_until="load")
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of await keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until="load")
    page.wait_for_timeout(1500)

    version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || document.body.textContent.match(/0\\.\\d+\\.\\d+[^·]*·[^\\s]+/)?.[0] || 'NOT_FOUND'")
    print("LIVE_VERSION:", version)

    for role in ("owner", "driver", "reviewer", "supplier", "guest"):
        dsc.enter_role(page, role, 100)
        marker = page.evaluate(
            """(m) => {
              const tabs = [...document.querySelectorAll('[role=tab]')].map(t => t.textContent.trim());
              const h = document.querySelector('.sim-screen__body h1, .sim-screen__body h2');
              return { tabs, head: h ? h.textContent.trim() : null,
                       screen: Boolean(document.querySelector('[data-sim-screen]')) };
            }""", ROLE_MARKER[role])
        joined = " | ".join(marker["tabs"] or []) + " | " + (marker["head"] or "")
        ok = marker["screen"] and (not ROLE_MARKER[role] or ROLE_MARKER[role] in joined)
        print(f"ROLE {role}: screen={marker['screen']} tabs={marker['tabs'][:6]} head={marker['head']} opens_ok={ok}")

    # شبكة أقسام السوق أربعة في الصف على 390 (إصلاح 136 — عمود 0.17.2):
    # المالك ← تبويب السوق ← بلاطات الأقسام (rows=2): 8 بلاطات، صفّان × 4.
    dsc.enter_role(page, "owner", 100)
    page.wait_for_timeout(800)
    dsc.tap(page, '[role="tab"]:has-text("السوق")', "سوق المالك")
    page.wait_for_timeout(1200)
    grid = page.evaluate(
        """() => {
          const g = document.querySelector('[data-ds-check="quick-actions"].mds-quick-actions-grid--rows-2');
          if (!g) return null;
          const tiles = [...g.querySelectorAll('.mds-quick-actions-tile')];
          const rows = {};
          tiles.forEach((t) => {
            const y = Math.round(t.getBoundingClientRect().y / 40);
            (rows[y] = rows[y] || []).push(Math.round(t.getBoundingClientRect().x));
          });
          const keys = Object.keys(rows).sort((a, b) => a - b);
          return { count: tiles.length, perRow: keys.map((k) => [...new Set(rows[k])].length), width: window.innerWidth };
        }""")
    print("MARKET_SECTIONS_GRID:", grid, "— أربعة بالصف " + ("محققة" if grid and grid["count"] == 8 and grid["perRow"][:1] == [4] else "غير محققة!"))

    print("CONSOLE_ERRORS:", len(errors))
    for e in errors[:5]:
        print("  ERR:", e[:150])
