#!/usr/bin/env python3
"""smoke-dist-0174.py — فحص دخان للبناء المعاد توليده (بعد الدمج): النسخة
وشاشة الأدوار وصفر كونسول."""
import os
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

serve_root = Path(tempfile.mkdtemp(prefix="smoke0174-"))
os.symlink((ROOT / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
server = LocalServer(serve_root)
url = server.start() + "/micro-ui-design-system/"

with browser_session("chromium") as session:
    page = session.page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    errs = []
    page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errs.append(str(e)))
    page.goto(url, wait_until="load")
    page.wait_for_timeout(2000)
    ver = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || 'NOT_FOUND'")
    roles = page.evaluate("() => Boolean(document.querySelector('[data-sim-role-screen]'))")
    print("SMOKE: version=", ver, "role_screen=", roles, "console_errors=", len(errs), errs[:3])
