#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-104-rows — قياس فواصل الفحص 9 في صفوف البند 104 محركين،
بمنطق الأداة نفسه حرفياً (Range.getClientRects)، مع اختبار لحم nbsp
مرشّحاً داخل الصفحة قبل كتابة الكود. للقياس فقط — لا يعدّل الأداة."""
import argparse
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

# فحص 9 من ds/tools/design-standard-check.py كما هو (قياس فقط)
CHECK9_JS = r"""
(scopeSel) => {
  const scope = document.querySelector(scopeSel);
  if (!scope) return { missing: true, scope: scopeSel };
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
  const out = [];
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
        for (const x of r2) {
          for (const s of sepRects) {
            if (!sameBand(x, s)) continue;
            if (!hasBefore && isBefore(x, s)) hasBefore = true;
            if (!hasAfter && isAfter(x, s)) hasAfter = true;
          }
        }
      }
      const pre = txt.slice(0, i), post = txt.slice(i + 1);
      if (pre.trim()) {
        for (const x of rectsOf(node, 0, i)) for (const s of sepRects) {
          if (sameBand(x, s) && isBefore(x, s)) hasBefore = true;
        }
      }
      if (post.trim()) {
        for (const x of rectsOf(node, i + 1, txt.length)) for (const s of sepRects) {
          if (sameBand(x, s) && isAfter(x, s)) hasAfter = true;
        }
      }
      if (!hasBefore || !hasAfter) {
        const path = [];
        let el = node.parentElement;
        while (el && el !== scope.parentElement && path.length < 4) {
          path.unshift(el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : ''));
          el = el.parentElement;
        }
        let blk = node.parentElement;
        while (blk && blk !== scope.parentElement) {
          const d = getComputedStyle(blk).display;
          if (d !== 'inline' && d !== 'inline-block') break;
          blk = blk.parentElement;
        }
        out.push({
          ch,
          starts: !hasBefore, ends: !hasAfter,
          text: txt.replace(/\u00A0/g, '⍽'),
          path: path.join(' > '),
          block: blk ? {
            w: Math.round(blk.getBoundingClientRect().width),
            clientW: blk.clientWidth, scrollW: blk.scrollWidth,
          } : null,
        });
      }
    }
  }
  return { bad: out };
}
"""

# لحم مرشّح داخل عقد النص (اختبار حي لا يمس الكود):
#  · كلا الجانبين: « · » → «⍽·⍽» (الفاصل لا يتيماً أبداً)
#  · ، للأمام: «، » → «،⍽» (الفاصلة ملحومة بما بعدها — نمط السوق #104/4)
FIX_JS = r"""
() => {
  let n = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let t;
  while ((t = walker.nextNode())) {
    const s = t.textContent;
    if (!s) continue;
    let m = s.replace(/ \u00B7 /g, '\u00A0\u00B7\u00A0')
             .replace(/\u00A0\u00B7 /g, '\u00A0\u00B7\u00A0')
             .replace(/ \u00B7\u00A0/g, '\u00A0\u00B7\u00A0')
             .replace(/\u060C /g, '\u060C\u00A0');
    if (m !== s) { t.textContent = m; n++; }
  }
  return n;
}
"""

CATALOG_SCOPES = ["delivery-compose", "review-compose", "finance-compose",
                  "market-compose", "manage-compose"]

# هندسة الصفوف الفاشلة: أعمدة السطر وأسطر النص المرسومة (أين كسر التفاف؟)
GEOM_JS = r"""
(sel) => {
  const el = document.querySelector(sel);
  if (!el) return { missing: true };
  const out = { sel, tag: el.tagName + '.' + String(el.className).split(' ')[0] };
  const row = el.closest('.mds-object-row, .mds-order-row, .mds-balance-row, .mds-tile');
  if (row) {
    out.rowW = Math.round(row.getBoundingClientRect().width);
    for (const c of row.children) {
      const cs = getComputedStyle(c);
      if (cs.display === 'none') continue;
      out[(c.className || c.tagName).toString().split(' ')[0]] = Math.round(c.getBoundingClientRect().width);
    }
  }
  const blk = el.closest('div, section, span');
  out.cw = blk.clientWidth; out.sw = blk.scrollWidth;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n;
  out.lines = [];
  while ((n = walker.nextNode())) {
    if (!n.textContent || !n.textContent.trim()) continue;
    const r = document.createRange();
    r.setStart(n, 0); r.setEnd(n, n.textContent.length);
    const rects = [...r.getClientRects()].filter((x) => x.width > 0 && x.height > 0);
    const byTop = new Map();
    for (const x of rects) {
      const k = Math.round(x.top / 4);
      if (!byTop.has(k)) byTop.set(k, { top: x.top, bottom: x.bottom, left: x.left, right: x.right, n: 0 });
      const b = byTop.get(k);
      b.left = Math.min(b.left, x.left); b.right = Math.max(b.right, x.right);
      b.n++;
    }
    for (const [k, b] of byTop) out.lines.push({
      top: Math.round(b.top), w: Math.round(b.right - b.left), pieces: b.n,
      text: n.textContent.replace(/\u00A0/g, '⍽').slice(0, 40),
    });
  }
  return out;
}
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engines", default="chromium,webkit")
    ap.add_argument("--views", default="catalog,compose")
    ap.add_argument("--combos", default="320-100,360-100,320-200,360-200")
    ap.add_argument("--fix", action="store_true", help="طبّق لحم nbsp المرشّح ثم أعد القياس")
    ap.add_argument("--geom", default=None,
                    help="اطبع هندسة عناصر بهذه المحددات مفصولة بفاصلة منقوطة")
    args = ap.parse_args()

    root = REPO / "previews" / "ds-lab"
    server = LocalServer(root)
    base = server.start()
    try:
        for engine in args.engines.split(","):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
                for view in args.views.split(","):
                    for combo in args.combos.split(","):
                        w, f = combo.split("-")
                        w, f = int(w), int(f)
                        page.set_viewport_size({"width": w, "height": 780})
                        page.goto(f"{base}/standalone.html?view={view}&tools=1", wait_until="load")
                        wait_lab_ready(page)
                        page.evaluate("() => { document.documentElement.style.fontSize = '100%'; }")
                        if f == 200:
                            page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
                        scopes = (CATALOG_SCOPES if view == "catalog" else ["compose"])
                        if args.geom:
                            for gsel in args.geom.split(";"):
                                g = page.evaluate(GEOM_JS, gsel)
                                if g.get("missing"):
                                    print(f"GEOM {engine} {view}@{combo} {gsel}: MISSING")
                                else:
                                    cols = {k: v for k, v in g.items() if isinstance(v, int)}
                                    print(f"GEOM {engine} {view}@{combo} {g['tag']} | {cols} | "
                                          + " || ".join(f"L{L['top']}(w{L['w']}x{L['pieces']}):{L['text']}"
                                                        for L in g.get("lines", [])))
                            continue
                        for sc in scopes:
                            d = page.evaluate(CHECK9_JS, f'[data-ds-check="{sc}"]')
                            if d.get("missing"):
                                print(f"{engine} {view}@{combo} {sc}: SCOPE MISSING")
                                continue
                            for b in d["bad"]:
                                kind = "يبدأ" if b["starts"] else "ينهي"
                                print(f"{engine} {view}@{combo} {sc} | {b['ch']} {kind} | "
                                      f"{b['path']} | w={b['block'] and b['block']['w']} "
                                      f"cw={b['block'] and b['block']['clientW']} "
                                      f"sw={b['block'] and b['block']['scrollW']} | «{b['text']}»")
                        if args.fix and view == "catalog" and combo in ("320-200", "360-200"):
                            nfix = page.evaluate(FIX_JS)
                            print(f"--- after live nbsp fix {engine} {combo} ({nfix} nodes) ---")
                            for sc in scopes:
                                d = page.evaluate(CHECK9_JS, f'[data-ds-check="{sc}"]')
                                for b in d.get("bad", []):
                                    kind = "يبدأ" if b["starts"] else "ينهي"
                                    print(f"AFTER {engine} {sc} | {b['ch']} {kind} | "
                                          f"cw={b['block'] and b['block']['clientW']} "
                                          f"sw={b['block'] and b['block']['scrollW']} | «{b['text']}»")
    finally:
        server.stop()


if __name__ == "__main__":
    main()


def geom_deep(sel, view="catalog", engines="chromium", combos="320-200,360-100"):
    """تفريغ أعمدة الصف الفاشل عمقاً."""
    import json
    root = REPO / "previews" / "ds-lab"
    server = LocalServer(root)
    base = server.start()
    TREE_JS = r"""
    (sel) => {
      const el = document.querySelector(sel);
      if (!el) return { missing: true };
      const dump = (e, d) => {
        const cs = getComputedStyle(e);
        return {
          tag: e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ')[0] : ''),
          w: Math.round(e.getBoundingClientRect().width),
          shrink: cs.flexShrink, minW: cs.minWidth, minIS: cs.minInlineSize,
          basis: cs.flexBasis, wrap: cs.flexWrap, ovx: cs.overflowX, oww: cs.overflowWrap,
          kids: d > 0 ? [...e.children].slice(0, 8).map((c) => dump(c, d - 1)) : undefined,
        };
      };
      return dump(el, 3);
    }
    """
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
                    d = page.evaluate(TREE_JS, sel)
                    print(f"TREE {engine} {view}@{combo}:")
                    print(json.dumps(d, ensure_ascii=False, indent=1)[:2600])
    finally:
        server.stop()
