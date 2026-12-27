#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""conf75-g-diag.py — تشخيص حجب زر المصدر في رصيدك (اليوم): من يغطي نقطة الإصابة؟"""
import json, os, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
os.chdir(ROOT)
import importlib.util
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from playwright.sync_api import sync_playwright

DIST = (ROOT / "ds/sim/dist").resolve()
tmp = Path(tempfile.mkdtemp(prefix="gdiag-"))
link = tmp / "micro-ui-design-system"
os.symlink(DIST, link)
from common import LocalServer
server = LocalServer(tmp)
base = server.start()
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    dsc.enter_role(page, "owner", 100)
    page.wait_for_timeout(1500)
    print(json.dumps(page.evaluate(
        """() => {
          const btn = document.querySelector('[data-sim-screen-body="today"] .mds-metric-source');
          if (!btn) return { btn: null };
          const r = btn.getBoundingClientRect();
          const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          const stack = document.elementsFromPoint(cx, cy).slice(0, 5).map((el) => el.tagName + '.' + (el.className || '').toString().slice(0, 40));
          const cs = getComputedStyle(btn);
          return {
            btn: btn.textContent,
            rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
            inViewport: r.top >= 0 && r.bottom <= window.innerHeight,
            stackAtPoint: stack,
            btnPointerEvents: cs.pointerEvents,
            zIndex: cs.zIndex,
            parentChain: (() => { let n = btn.parentElement; const out = []; while (n && out.length < 6) { const s = getComputedStyle(n); out.push({ cls: (n.className || '').toString().slice(0, 30), pos: s.position, z: s.zIndex, pe: s.pointerEvents }); n = n.parentElement; } return out; })(),
          };
        }"""), ensure_ascii=False, indent=1))
    b.close()
server.stop()

# الجولة الثانية: مرّر الزر إلى المدى ثم افحص المكدس
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(base + "/micro-ui-design-system/", wait_until="load")
    dsc.enter_role(page, "owner", 100)
    page.wait_for_timeout(1500)
    out = page.evaluate(
        """() => {
          const btn = document.querySelector('[data-sim-screen-body="today"] .mds-metric-source');
          btn.scrollIntoView({ block: 'center' });
          return new Promise((resolve) => setTimeout(() => {
            const r = btn.getBoundingClientRect();
            const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            resolve({
              rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
              inViewport: r.top >= 0 && r.bottom <= window.innerHeight,
              stack: document.elementsFromPoint(cx, cy).slice(0, 6).map((el) => el.tagName + '.' + (el.className || '').toString().slice(0, 36)),
            });
          }, 400));
        }""")
    import json as _j
    print(_j.dumps(out, ensure_ascii=False, indent=1))
    b.close()
server.stop()
