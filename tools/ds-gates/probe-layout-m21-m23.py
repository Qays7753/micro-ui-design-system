#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Find exactly where m21/m23/m24 violations live in the lab page."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready, Gate, CONFIG

PROBE_JS = """
(payload) => {
  const out = {overlap: [], covered: [], heightIssues: []};
  const vis = (el) => el.getClientRects().length > 0;
  const all = Array.from(document.querySelectorAll('body *'));
  const label = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.className && typeof el.className === 'string') s += '.' + el.className.split(' ').slice(0,2).join('.');
    let p = el.closest('[data-ds-page],[data-ds-section],[data-ds-compare]');
    if (p) s += ' @page=' + (p.getAttribute('data-ds-page') || p.getAttribute('data-ds-section') || p.getAttribute('data-ds-compare'));
    let sec = el.closest('section');
    if (sec && sec.querySelector('h2,h3')) s += ' @h=' + (sec.querySelector('h2,h3').textContent || '').trim().slice(0, 30);
    return s;
  };
  // m21: overlapping visible text pairs
  const texts = all.filter(el => vis(el) && el.children.length === 0 && el.textContent.trim() &&
    ['SPAN','P','A','BUTTON','H1','H2','H3','H4','LABEL','TD','TH','LI','DIV'].includes(el.tagName));
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      if (a.contains(b) || b.contains(a)) continue;
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const ox = Math.max(0, Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left));
      const oy = Math.max(0, Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top));
      if (ox > 1 && oy > 1) out.overlap.push(label(a) + ' × ' + label(b) + ' :: "' + a.textContent.trim().slice(0,20) + '" × "' + b.textContent.trim().slice(0,20) + '"');
    }
  }
  // m23: covered interactive centers
  const inter = all.filter(el => vis(el) && (el.matches('button, [role="button"], a, input, select, textarea') || el.closest('button, [role="button"]')));
  const tops = inter.filter(el => el.matches('button, [role="button"], a, input, select, textarea'));
  for (const el of tops) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const hit = document.elementFromPoint(cx, cy);
    if (hit && hit !== el && !el.contains(hit) && !hit.contains(el)) {
      out.covered.push(label(el) + ' center covered by ' + label(hit));
    }
  }
  // m24: uneven same-type rows (mirror gate logic: siblings of same tag in same flex row)
  const rows = new Map();
  for (const el of all) {
    if (!vis(el)) continue;
    const parent = el.parentElement;
    if (!parent) continue;
    const pr = parent.getBoundingClientRect();
    if (pr.width <= 0) continue;
    const key = parent.tagName + '|' + (typeof parent.className === 'string' ? parent.className : '');
    if (!rows.has(key)) rows.set(key, parent);
  }
  for (const [key, parent] of rows) {
    const kids = Array.from(parent.children).filter(vis);
    if (kids.length < 2) continue;
    const byTag = new Map();
    for (const k of kids) {
      const t = k.tagName;
      if (!byTag.has(t)) byTag.set(t, []);
      byTag.get(t).push(k);
    }
    for (const [tag, group] of byTag) {
      if (group.length < 2) continue;
      const hs = group.map(k => Math.round(k.getBoundingClientRect().height * 10) / 10);
      const uniq = new Set(hs.map(h => Math.round(h)));
      if (uniq.size > 1) {
        const h2 = parent.closest('section');
        const ctx = h2 && h2.querySelector('h2,h3') ? (h2.querySelector('h2,h3').textContent || '').trim().slice(0, 40) : '?';
        out.heightIssues.push(tag + ' row in ' + (typeof parent.className === 'string' ? parent.className : parent.tagName) + ' @h=' + ctx + ' :: heights ' + hs.join('/'));
      }
    }
  }
  return out;
}
"""

def main():
    gate = Gate("ds-layout-probe")
    kind, val = resolve_page_target(None)
    if kind == "url":
        server, url = None, val
    else:
        server, url = val
    try:
        for engine in ["chromium"]:
            with browser_session(engine) as session:
                page = session.page(**DEFAULT_CONTEXT)
                page.goto(url, wait_until="load", timeout=20000)
                wait_lab_ready(page)
                page.wait_for_timeout(200)
                r = page.evaluate(PROBE_JS, {})
                print("== m21 overlap (%d) ==" % len(r["overlap"]))
                for x in r["overlap"][:15]:
                    print("  ", x)
                print("== m23 covered (%d) ==" % len(r["covered"]))
                for x in r["covered"][:15]:
                    print("  ", x)
                print("== m24 uneven (%d) ==" % len(r["heightIssues"]))
                for x in r["heightIssues"][:25]:
                    print("  ", x)
    finally:
        if server:
            server.stop()

main()
