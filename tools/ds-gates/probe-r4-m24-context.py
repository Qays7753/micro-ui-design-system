#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار m24 بالسياق: أين كل صف غير متساوٍ — القسم والعناصر ونصوصها.

يكرر منطق m24 من ds-layout.py على المختبر (view=catalog) ويضيف لكل
مخالفة: معرف قسم المختبر الذي تقع فيه، ووصف كل عنصر (صنفه، نصه
المقتطع، ارتفاعه) لبيان هل هي نص ملتف أم عيب تخطيط.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

JS = r"""
() => {
  const BARS = ['mds-context-bar', 'mds-action-bar', 'mds-tab-bar', 'mds-page-header', 'pg-top'];
  const insideAny = (el, list) => list.some((c) => el.closest('.' + c));
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && getComputedStyle(el).visibility !== 'hidden';
  };
  const out = [];
  for (const parent of document.querySelectorAll('*')) {
    if (!visible(parent)) continue;
    if (insideAny(parent, BARS)) continue;
    const kids = Array.from(parent.children).filter(visible);
    if (kids.length < 2) continue;
    const band = kids.filter((k) => k.getBoundingClientRect().height > 0);
    const tops = band.map((k) => k.getBoundingClientRect().top);
    const bottoms = band.map((k) => k.getBoundingClientRect().bottom);
    const bandTop = Math.min(...tops), bandBottom = Math.max(...bottoms);
    if (bandBottom - bandTop > Math.max(...bottoms.map((b, i) => b - tops[i])) + 1) continue;
    const inSvg = band.some((k) => k.closest('svg') !== null);
    if (inSvg) continue;
    const groups = new Map();
    for (const k of band) {
      const cls = typeof k.className === 'string' ? k.className.split(/\s+/).filter(Boolean) : [];
      const key = cls[0] || k.tagName.toLowerCase();
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(k);
    }
    for (const [, members] of groups) {
      if (members.length < 2) continue;
      const hs = members.map((m) => m.offsetHeight || m.getBoundingClientRect().height);
      const spread = Math.max(...hs) - Math.min(...hs);
      if (spread > 0.5) {
        const section = parent.closest('.lab-section');
        const check = parent.closest('[data-ds-check]');
        out.push({
          section: section ? section.id : null,
          check: check ? check.getAttribute('data-ds-check') : null,
          parentClass: typeof parent.className === 'string' ? parent.className : parent.tagName,
          key: members[0].className ? members[0].className.split(/\s+/)[0] : members[0].tagName,
          members: members.map((m) => ({
            tag: m.tagName,
            cls: typeof m.className === 'string' ? m.className : '',
            h: m.offsetHeight,
            w: Math.round(m.getBoundingClientRect().width),
            text: (m.textContent || '').trim().slice(0, 60),
            childCount: m.children.length,
          })),
        });
      }
    }
  }
  return out;
}
"""

srv = LocalServer(ROOT)
srv.start()
try:
    with browser_session(engine='chromium') as session:
        page = session.page(viewport={'width': 360, 'height': 780})
        page.goto(srv.url('previews/ds-lab/standalone.html?view=catalog'), wait_until='domcontentloaded', timeout=30000)
        page.wait_for_timeout(2500)
        res = page.evaluate(JS)
        print(json.dumps(res, ensure_ascii=False, indent=1))
finally:
    srv.stop()
