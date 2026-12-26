#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Locate exact m24 rows + m21/m23 elements with the gate's own logic."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready

PROBE = """
(args) => {
  const BARS = ['mds-context-bar', 'mds-tab-bar', 'mds-action-bar'];
  const insideAny = (el, classes) => classes.some((c) => el.closest('.' + c));
  const visible = (el) => el.getClientRects().length > 0;
  const out = {m24: [], m21: [], m23: []};
  const where = (el) => {
    const sec = el.closest('section');
    let head = sec && sec.querySelector('h2,h3') ? sec.querySelector('h2,h3').textContent.trim().slice(0, 40) : '(no section)';
    let comp = el.closest('[class*="mds-"]');
    let trail = [];
    let p = el;
    for (let i = 0; i < 5 && p && p !== document.body; i++) { trail.push(p.tagName.toLowerCase() + (typeof p.className === 'string' && p.className ? '.' + p.className.split(/\\s+/)[0] : '')); p = p.parentElement; }
    return head + ' :: ' + trail.join(' < ');
  };
  // m24 exact mirror
  const seen = new Set();
  for (const parent of document.querySelectorAll('*')) {
    if (!visible(parent)) continue;
    if (insideAny(parent, BARS)) continue;
    const kids = Array.from(parent.children).filter(visible);
    if (kids.length < 2) continue;
    const band = kids.filter((k) => k.getBoundingClientRect().height > 0);
    if (!band.length) continue;
    const tops = band.map((k) => k.getBoundingClientRect().top);
    const bottoms = band.map((k) => k.getBoundingClientRect().bottom);
    const bandTop = Math.min(...tops), bandBottom = Math.max(...bottoms);
    if (bandBottom - bandTop > Math.max(...bottoms.map((b, i) => b - tops[i])) + 1) continue;
    const groups = new Map();
    for (const k of band) {
      const cls = typeof k.className === 'string' ? k.className.split(/\\s+/).filter(Boolean) : [];
      const key = cls[0] || k.tagName.toLowerCase();
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(k);
    }
    for (const [key, members] of groups) {
      if (members.length < 2) continue;
      const hs = members.map((m) => m.offsetHeight || m.getBoundingClientRect().height);
      const spread = Math.max(...hs) - Math.min(...hs);
      if (spread > 0.5) {
        out.m24.push(key + ' row: heights ' + hs.map((h) => h.toFixed(1)).join('/') + 'px @ ' + where(parent));
      }
    }
  }
  // m21 exact: overlapping text leaf pairs
  const all = Array.from(document.querySelectorAll('body *'));
  const texts = all.filter(el => visible(el) && el.children.length === 0 && el.textContent.trim());
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      if (a.contains(b) || b.contains(a)) continue;
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const ox = Math.max(0, Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left));
      const oy = Math.max(0, Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top));
      if (ox > 1 && oy > 1) {
        out.m21.push((a.tagName.toLowerCase() + '.' + (typeof a.className === 'string' ? a.className.split(/\\s+/)[0] : '')) + '("' + a.textContent.trim().slice(0, 15) + '") × ' + (b.tagName.toLowerCase() + '.' + (typeof b.className === 'string' ? b.className.split(/\\s+/)[0] : '')) + '("' + b.textContent.trim().slice(0, 15) + '") @ ' + where(a));
      }
    }
  }
  // m23 exact: covered interactive centers
  const inter = Array.from(document.querySelectorAll('button, [role="button"], a, input, select, textarea')).filter(visible);
  for (const el of inter) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const hit = document.elementFromPoint(cx, cy);
    if (hit && hit !== el && !el.contains(hit)) {
      out.m23.push((el.tagName.toLowerCase() + '.' + (typeof el.className === 'string' ? el.className.split(/\\s+/).slice(0,2).join('.') : '')) + ' covered by ' + (hit.tagName.toLowerCase() + '.' + (typeof hit.className === 'string' ? hit.className.split(/\\s+/)[0] : '')) + ' @ ' + where(el));
    }
  }
  return out;
}
"""

import os
def main():
    kind, val = resolve_page_target(os.environ.get("PROBE_TARGET"))
    server = None
    if kind == "url":
        url = val
    else:
        server, url = val
    try:
        for engine in ["chromium"]:
            with browser_session(engine) as session:
                page = session.page(**DEFAULT_CONTEXT)
                import os as _os
                u2 = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
                page.goto(u2, wait_until="load", timeout=20000)
                wait_lab_ready(page)
                page.wait_for_timeout(200)
                r = page.evaluate(PROBE, {})
                for k in ("m21", "m23", "m24"):
                    print("== %s (%d) ==" % (k, len(r[k])))
                    for x in r[k][:20]:
                        print("  ", x)
    finally:
        if server:
            server.stop()

main()
