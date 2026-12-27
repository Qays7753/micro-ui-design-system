#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r4-model-geometry.py — قياس نموذج 6-orders (O01–O03) نفسه في
المتصفح: الشريط، العناوين، الصفوف، الشارات — الجدول المرجعي للبناء.

Usage: uv run python probe-r4-model-geometry.py [width]
"""
import json
import os
import sys

from playwright.sync_api import sync_playwright

KIT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "docs", "design-system", "design-kit", "6-orders", "screens"))

EXTRACT = """() => {
  const on = document.querySelector('.vw.on') || document.querySelector('.vw');
  const out = {};
  const R = (el) => { const r = el.getBoundingClientRect(); return {t: Math.round(r.top), b: Math.round(r.bottom), h: Math.round(r.height), w: Math.round(r.width)}; };
  // الشريط العلوي
  const tb = document.querySelector('.tb');
  out.tb = tb ? R(tb) : null;
  // صف الأدوات (شريط الشهر)
  const tr = on.querySelector('.tr');
  if (tr) {
    out.tr = R(tr);
    out.trButtons = [...tr.querySelectorAll('.ib')].map((b) => {
      const span = b.querySelector('span');
      const svg = b.querySelector('svg');
      return { label: b.getAttribute('aria-label'), box: span ? R(span) : null, icon: svg ? svg.getAttribute('width') : null };
    });
    const mo = tr.querySelector('.mo');
    out.month = mo ? { ...R(mo), font: getComputedStyle(mo).font.replace(/\\n/g,' ') } : null;
    const g1 = tr.querySelector('.g');
    out.g1Margin = g1 ? getComputedStyle(g1).marginInlineStart : null;
  }
  // العناوين
  out.headings = [...on.querySelectorAll('.dh')].map((h) => {
    const cs = getComputedStyle(h);
    const small = h.querySelector('small');
    const i = h.querySelector('i');
    return {
      text: (h.textContent||'').replace(/\\s+/g,' ').trim(),
      box: R(h), font: `${cs.fontSize}/${cs.fontWeight}`, color: cs.color,
      small: small ? { text: small.textContent.trim(), font: getComputedStyle(small).fontSize, color: getComputedStyle(small).color } : null,
      dot: i ? { size: Math.round(i.getBoundingClientRect().width), color: getComputedStyle(i).backgroundColor, mr: getComputedStyle(h.querySelector('.dh.t')||h).color } : null,
    };
  });
  // البطاقات
  const sfs = [...on.querySelectorAll('.sf')];
  out.sheets = sfs.map((sf) => { const cs = getComputedStyle(sf); return { box: R(sf), radius: cs.borderRadius, border: cs.border.replace(/\\n/g,' ') }; });
  // الصفوف
  out.rows = [...on.querySelectorAll('.rw')].map((rw) => {
    const cs = getComputedStyle(rw);
    const b = rw.querySelector('.m b');
    const small = rw.querySelector('.m small');
    const e = rw.querySelector('.e');
    const cap = rw.querySelector('.e .cap');
    const bdg = rw.querySelector('.e .bdg');
    const sep = getComputedStyle(rw, '::before');
    return {
      box: R(rw), minH: cs.minHeight, pad: cs.padding, gap: cs.gap,
      title: b ? { text: b.textContent.slice(0,30), font: getComputedStyle(b).font.replace(/\\n/g,' ') } : null,
      caption: small ? { text: small.textContent.slice(0,30), font: getComputedStyle(small).font.replace(/\\n/g,' ') } : null,
      end: e ? { box: R(e), gap: getComputedStyle(e).gap } : null,
      cap: cap ? { text: cap.textContent, font: getComputedStyle(cap).font.replace(/\\n/g,' ') } : null,
      badge: bdg ? { text: bdg.textContent.trim(), box: R(bdg), font: getComputedStyle(bdg).font.replace(/\\n/g,' '), bg: getComputedStyle(bdg).backgroundColor, radius: getComputedStyle(bdg).borderRadius } : null,
      sep: { top: sep.top, inset: sep.insetInline, h: sep.height },
    };
  });
  // فراغات المجموعات: بين بطاقة والعنوان الذي يليها
  const kids = [...on.querySelector('.pd')?.children || []];
  out.pdChildren = kids.map((k) => ({ cls: k.className.split(' ')[0], box: R(k) }));
  const pd = on.querySelector('.pd');
  out.pdPad = pd ? getComputedStyle(pd).padding : null;
  return out;
}"""


def main():
    width = int(sys.argv[1]) if len(sys.argv) > 1 else 360
    result = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for name in ("O01", "O02", "O03"):
            p = b.new_page(viewport={"width": width, "height": 780}, is_mobile=True, has_touch=True)
            p.goto(f"file://{KIT}/{name}.html")
            p.wait_for_timeout(400)
            try:
                result[name] = p.evaluate(EXTRACT)
            except Exception as e:  # noqa: BLE001
                result[name] = {"error": str(e)[:150]}
            p.close()
        b.close()
    print(json.dumps(result, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
