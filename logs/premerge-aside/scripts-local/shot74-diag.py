#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""shot74-diag.py — تشخيص هندسة شاشة «اسأل» في المحاكي قبل إصلاح (ب)."""
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path("/home/z/my-project")
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
shutil.copytree(REPO / "ds" / "sim" / "dist", serve_root / "micro-ui-design-system")
server = LocalServer(serve_root)
base = server.start() + "/micro-ui-design-system/"
try:
    with browser_session("chromium") as s:
        page = s.page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
        page.goto(base, wait_until="networkidle")
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
        page.wait_for_selector(".sim-ask-anchor .mds-ask-button", timeout=10000)
        page.locator(".sim-ask-anchor .mds-ask-button").first.tap()
        page.wait_for_selector(".mds-ask-panel", timeout=8000)
        page.wait_for_timeout(600)
        field = page.locator(".mds-ask-panel-field")
        field.fill("كم الداخل هذا الأسبوع؟")
        page.locator(".mds-ask-panel-send").first.tap()
        page.wait_for_timeout(1900)
        field.fill("وكم الخارج كذلك في نفس الأسبوع؟")
        page.locator(".mds-ask-panel-send").first.tap()
        page.wait_for_timeout(1900)
        m = page.evaluate(
            """() => {
          const panel = document.querySelector('.mds-ask-panel');
          const body = document.querySelector('.mds-ask-panel-sheet--screen .mds-sheet-body');
          const conv = document.querySelector('.mds-ask-panel-conversation');
          const writing = document.querySelector('.mds-ask-panel-writing');
          const sheet = document.querySelector('.mds-sheet-panel');
          const r = (e) => e.getBoundingClientRect();
          return {
            panelH: Math.round(r(panel).height), bodyScrollTop: body.scrollTop,
            bodyOverflow: Math.round(body.scrollHeight - body.clientHeight),
            convH: Math.round(r(conv).height), convOverflow: Math.round(conv.scrollHeight - conv.clientHeight),
            convScrollTop: conv.scrollTop,
            convLeft: Math.round(r(conv).left), bodyLeft: Math.round(r(body).left), sheetLeft: Math.round(r(sheet).left),
            writingTop: writing ? Math.round(r(writing).top) : null,
            writingBottom: writing ? Math.round(r(writing).bottom) : null,
            vh: window.innerHeight,
          };
        }"""
        )
        print(m)
        m2 = page.evaluate(
            """() => {
          const q = document.querySelector('.mds-ask-user-message');
          const conv = document.querySelector('.mds-ask-panel-conversation');
          const cs = getComputedStyle(conv);
          const body = document.querySelector('.mds-ask-panel-sheet--screen .mds-sheet-body');
          const bs = getComputedStyle(body);
          return {
            qLeft: q ? Math.round(q.getBoundingClientRect().left) : null,
            qW: q ? Math.round(q.getBoundingClientRect().width) : null,
            convPadInline: cs.paddingInline, bodyPadInline: bs.paddingInline,
            bodyPadBlock: bs.paddingBlock, bodyOverflowY: bs.overflowY,
          };
        }"""
        )
        print(m2)
        page.screenshot(path="/home/z/my-project/logs/sim-ask-74-before.png")
finally:
    server.stop()
