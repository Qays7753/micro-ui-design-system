#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-74a-ask-icon-alone.py — القرار 74(أ): زر «اسأل» بالرمز وحده.

على شاشة المالك في المحاكي (dist المبنية): زر «اسأل» في الشريط الرئيسي
بلا عقدة تسمية (.mds-ask-label) على المحركين وبخطي 100% و200% — والبلاطة
ما زالت بأرضية اللمس 48. المحدد: .sim-ask-anchor .mds-ask-button.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, LocalServer  # noqa: E402

MEASURE_JS = """
() => {
  const tile = document.querySelector('.sim-ask-anchor .mds-ask-button');
  if (!tile) return { error: 'no ask tile' };
  const r = tile.getBoundingClientRect();
  const zone = tile.closest('[data-ds-touch], .mds-touch-zone') || tile;
  const labels = tile.querySelectorAll('.mds-ask-label').length;
  const labeled = tile.getAttribute('data-ds-ask-labeled');
  const sr = tile.getAttribute('aria-label');
  return {
    labels,
    labeledAttr: labeled,
    ariaLabel: sr,
    tileW: Math.round(r.width * 10) / 10,
    tileH: Math.round(r.height * 10) / 10,
  };
}
"""


def main():
    # The sim's Pages-like layout: it must live under the
    # /micro-ui-design-system/ prefix (the SW scope) — the harness the
    # sim probes always used (probe-104's own).
    import os
    import tempfile

    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), serve_root / "micro-ui-design-system")
    server = LocalServer(serve_root)
    base = server.start() + "/micro-ui-design-system/"
    print("target:", base)
    report = {"target": "sim dist / المالك — القرار 74(أ)", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
                page.goto(base, wait_until="networkidle", timeout=30000)
                # touch_audit's own entry: fresh storage, the role screen,
                # the owner's row (ورشة الياسمين للخياطة).
                page.evaluate("() => window.localStorage.clear()")
                page.reload(wait_until="networkidle")
                page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
                page.wait_for_selector(".sim-ask-anchor .mds-ask-button", state="attached", timeout=15000)
                page.wait_for_timeout(500)
                at100 = page.evaluate(MEASURE_JS)
                # tool 13's own channel (line 1882-1884): the root font
                # percent rides documentElement — the sim persists it.
                page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                page.wait_for_timeout(600)
                at200 = page.evaluate(MEASURE_JS)
                ok100 = at100.get("labels") == 0 and at100.get("labeledAttr") is None
                ok200 = at200.get("labels") == 0 and at200.get("labeledAttr") is None
                report["engines"][engine] = {
                    "font-100%": {"pass": ok100, "raw": at100},
                    "font-200%": {"pass": ok200, "raw": at200},
                }
                print(f"--- {engine} ---")
                print("100%:", json.dumps(at100, ensure_ascii=False))
                print("200%:", json.dumps(at200, ensure_ascii=False))
                page.close()
        all_pass = all(
            v["pass"] for engine_out in report["engines"].values() for v in engine_out.values()
        )
        report["pass"] = all_pass
        out = REPO / "reports" / "ds-standard" / "probe-74a-ask-icon-alone.json"
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS" if all_pass else "FAIL")
        return 0 if all_pass else 1
    finally:
        server.stop()


if __name__ == "__main__":
    sys.exit(main())
