#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-104-row4 — حكم الصف 4 بالقياس على ويبكِت (وكروميوم): مرشّحا
overflow-wrap (anywhere/break-word/normal) على عنوان بطاقة الإعلان،
بفحص 9 بنمط الأداة حرفياً + قياس القص (C2.1: سطران ثم «…»). للقياس فقط."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

CHECK9_JS = r"""
() => {
  const scope = document.querySelector('[data-ds-check="market-compose"]');
  if (!scope) return { missing: true };
  const drawnEl = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
    if ((cs.position === 'absolute' || cs.position === 'fixed')
        && el.getBoundingClientRect().width <= 2) return false;
    return true;
  };
  const drawnNode = (node) => {
    let el = node.parentElement;
    while (el && el !== scope.parentElement) {
      if (!drawnEl(el)) return false;
      el = el.parentElement;
    }
    return true;
  };
  const rectsOf = (node, from, to) => {
    try {
      const r = document.createRange();
      r.setStart(node, from); r.setEnd(node, to);
      return [...r.getClientRects()].filter((x) => x.width > 0 && x.height > 0);
    } catch { return []; }
  };
  const rtl = getComputedStyle(scope).direction === 'rtl'
    || getComputedStyle(document.documentElement).direction === 'rtl';
  const sameBand = (a, b) => a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const isBefore = (a, s) => rtl ? a.right > s.right - 1 : a.left < s.left + 1;
  const isAfter = (a, s) => rtl ? a.left < s.left + 1 : a.right > s.right - 1;
  const texts = [];
  {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      if (!n.textContent || !n.textContent.trim()) continue;
      if (!drawnNode(n)) continue;
      texts.push({ node: n, rects: rectsOf(n, 0, n.textContent.length) });
    }
  }
  const bad = [];
  for (const { node, rects } of texts) {
    const txt = node.textContent;
    for (let i = 0; i < txt.length; i++) {
      const ch = txt[i];
      if (ch !== '·' && ch !== '،') continue;
      const sepRects = rectsOf(node, i, i + 1);
      if (!sepRects.length) continue;
      let hasBefore = false, hasAfter = false;
      for (const { node: n2, rects: r2 } of texts) {
        if (n2 === node) continue;
        for (const x of r2) for (const s of sepRects) {
          if (!sameBand(x, s)) continue;
          if (!hasBefore && isBefore(x, s)) hasBefore = true;
          if (!hasAfter && isAfter(x, s)) hasAfter = true;
        }
      }
      const pre = txt.slice(0, i), post = txt.slice(i + 1);
      if (pre.trim()) for (const x of rectsOf(node, 0, i)) for (const s of sepRects)
        if (sameBand(x, s) && isBefore(x, s)) hasBefore = true;
      if (post.trim()) for (const x of rectsOf(node, i + 1, txt.length)) for (const s of sepRects)
        if (sameBand(x, s) && isAfter(x, s)) hasAfter = true;
      if (!hasBefore || !hasAfter)
        bad.push((!hasBefore ? 'يبدأ' : 'ينهي') + ':«' + txt.replace(/\u00A0/g, '⍽').slice(0, 30) + '»');
    }
  }
  // هندسة العنوان: الأسطر والقص
  const titles = [...scope.querySelectorAll('.mds-listing-card-title')].slice(0, 3).map((t) => {
    const lines = [...new Set([...t.getClientRects()].map((r) => Math.round(r.top)))]
      .filter((top) => [...t.getClientRects()].some((r) => Math.round(r.top) === top && r.width > 2));
    return {
      text: t.textContent.replace(/\u00A0/g, '⍽').slice(0, 26),
      cw: t.clientWidth, sw: t.scrollWidth,
      lines: lines.length, h: Math.round(t.getBoundingClientRect().height),
      ellip: t.scrollHeight > t.clientHeight + 1 || lines.length >= 2,
    };
  });
  return { bad, titles };
}
"""

SET_CSS = r"""
(v) => { for (const t of document.querySelectorAll('[data-ds-check="market-compose"] .mds-listing-card-title'))
  t.style.overflowWrap = v; }
"""


def main():
    root = REPO / "previews" / "ds-lab"
    server = LocalServer(root)
    base = server.start()
    try:
        for engine in ("webkit", "chromium"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
                for w in (320, 360):
                    page.set_viewport_size({"width": w, "height": 780})
                    page.goto(f"{base}/standalone.html?view=catalog&tools=1", wait_until="load")
                    wait_lab_ready(page)
                    page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                    for cand in ("anywhere", "break-word", "normal"):
                        page.evaluate(SET_CSS, cand)
                        d = page.evaluate(CHECK9_JS)
                        bad = "; ".join(d["bad"]) or "خالٍ"
                        tt = " | ".join(
                            f"{t['text']} lines={t['lines']} cw={t['cw']} sw={t['sw']} ellip={t['ellip']}"
                            for t in d["titles"])
                        print(f"{engine} {w}-f200 overflow-wrap={cand}: فحص9: {bad} :: {tt}")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
