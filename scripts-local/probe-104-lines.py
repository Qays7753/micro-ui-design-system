#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-104-lines — أسطر النص المرسومة فعلاً لكل عنصر فاشل في الفحص 9:
كل سطر بنصه الحرفي (الجزء المرسوم منه) وحجم خطه، لتحديد هل تتسع وحدات
اللحم في العمود المتاح. للقياس فقط."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

LINES_JS = r"""
(sel) => {
  const el = document.querySelector(sel);
  if (!el) return { missing: true };
  const fs = getComputedStyle(el).fontSize;
  const out = { fs, lines: [] };
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const txt = n.textContent;
    if (!txt || !txt.trim()) continue;
    // أسطر العقدة: كل حرف في نطاق، مجموعة بالسطر، مع نص السطر
    const chars = [];
    for (let i = 0; i < txt.length; i++) {
      const r = document.createRange();
      r.setStart(n, i); r.setEnd(n, i + 1);
      const rects = [...r.getClientRects()].filter((x) => x.width >= 0 && x.height > 0);
      if (rects.length) chars.push({ i, top: rects[0].top, left: rects[0].left, right: rects[0].right });
    }
    if (!chars.length) continue;
    chars.sort((a, b) => a.top - b.top || b.right - a.right);
    let cur = null;
    for (const c of chars) {
      if (!cur || Math.abs(c.top - cur.top) > 4) {
        cur = { top: c.top, from: c.i, to: c.i + 1, right: c.right, left: c.left };
        out.lines.push(cur);
      } else {
        cur.to = c.i + 1; cur.left = Math.min(cur.left, c.left); cur.right = Math.max(cur.right, c.right);
      }
    }
  }
  return {
    fs,
    elW: Math.round(el.getBoundingClientRect().width),
    lines: out.lines.map((L) => ({
      w: Math.round(L.right - L.left),
      text: (n2(L) || '').replace(/\u00A0/g, '⍽'),
    })),
  };
  function n2(L) { return null; }
}
"""


def main(sels, view, combos, engines="chromium"):
    # أعِد بناء النص لكل سطر من حدود الأحرف
    LINES_JS2 = r"""
    (sel) => {
      const els = [...document.querySelectorAll(sel)].slice(0, 4);
      return els.map((el) => {
      const cs = getComputedStyle(el);
      const res = { fs: cs.fontSize, elW: Math.round(el.getBoundingClientRect().width), lines: [] };
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const txt = n.textContent;
        if (!txt || !txt.trim()) continue;
        const segs = [];
        for (let i = 0; i < txt.length; i++) {
          const r = document.createRange();
          r.setStart(n, i); r.setEnd(n, i + 1);
          const rects = [...r.getClientRects()].filter((x) => x.height > 0);
          if (!rects.length) continue;
          segs.push({ ch: txt[i], top: rects[0].top, left: rects[0].left, right: rects[0].right });
        }
        if (!segs.length) continue;
        segs.sort((a, b) => a.top - b.top || b.right - a.right);
        let cur = null;
        for (const s of segs) {
          if (!cur || Math.abs(s.top - cur.top) > 4) { cur = { top: s.top, str: s.ch, l: s.left, r: s.right }; res.lines.push(cur); }
          else { cur.str += s.ch; cur.l = Math.min(cur.l, s.left); cur.r = Math.max(cur.r, s.right); }
        }
      }
      res.lines.sort((a, b) => a.top - b.top);
      res.lines = res.lines.map((L) => ({ w: Math.round(L.r - L.l), text: L.str.replace(/\u00A0/g, '⍽').replace(/\s+$/,'') }));
      return res;
      });
    }
    """
    root = REPO / "previews" / "ds-lab"
    server = LocalServer(root)
    base = server.start()
    try:
        for engine in engines.split(","):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
                for combo in combos.split(","):
                    w, f = combo.split("-")
                    page.set_viewport_size({"width": int(w), "height": 780})
                    page.goto(f"{base}/standalone.html?view={view}&tools=1", wait_until="load")
                    wait_lab_ready(page)
                    if f == "200":
                        page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                    for sel in sels:
                        ds = page.evaluate(LINES_JS2, sel)
                        for k, d in enumerate(ds):
                            lines = " || ".join(f"[{L['w']}px]{L['text']}" for L in d["lines"])
                            print(f"{engine} {view}@{combo} #{k} fs={d['fs']} elW={d['elW']} :: {lines}")
    finally:
        server.stop()


if __name__ == "__main__":
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--sels", required=True)
    ap.add_argument("--view", default="catalog")
    ap.add_argument("--combos", default="320-200")
    ap.add_argument("--engines", default="chromium")
    a = ap.parse_args()
    main(a.sels.split(";"), a.view, a.combos, a.engines)
