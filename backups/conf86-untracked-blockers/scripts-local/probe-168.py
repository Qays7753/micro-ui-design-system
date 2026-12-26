#!/usr/bin/env python3
"""probe-168.py — يحدد الزوجين المتجاورين بفجوة < 12 في عراضيّ التركيب
(orders-compose وdelivery-compose) بتفصيل يكفي لتحديد مصدر الفجوة:
الأب، النص، الأبعاد، الهوامش المحسوبة، وسباق العناصر.
يخدم previews/ds-lab/standalone.html (file:// لا يصلح مع LocalServer —
نستخدم http عبر common.py)."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

JS = r"""
(sels) => {
  const out = [];
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    const c = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && c.visibility !== 'hidden' && c.display !== 'none';
  };
  for (const sel of sels) {
    const scope = document.querySelector(sel);
    if (!scope) { out.push({scope: sel, missing: true}); continue; }
    const surfaceEls = [...scope.querySelectorAll('.mds-surface, .mds-card-shell')].filter(vis);
    const T = 12;
    for (let i = 0; i < surfaceEls.length; i++) {
      for (let j = i + 1; j < surfaceEls.length; j++) {
        const a = surfaceEls[i], b = surfaceEls[j];
        if (a.contains(b) || b.contains(a)) continue;
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        const xOv = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
        const yOv = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
        let gap = null, dir = null;
        if (xOv > 1 && yOv <= 1) { gap = Math.max(rb.top, ra.top) - Math.min(ra.bottom, rb.bottom); dir = 'v'; }
        else if (yOv > 1 && xOv <= 1) { gap = Math.max(rb.left, ra.left) - Math.min(ra.right, ra.right); dir = 'h'; }
        if (gap !== null && gap > 0 && gap < T) {
          const info = (el) => ({
            tag: el.tagName.toLowerCase() + '.' + [...el.classList].join('.'),
            text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40),
            rect: {t: Math.round(el.getBoundingClientRect().top), b: Math.round(el.getBoundingClientRect().bottom), l: Math.round(el.getBoundingClientRect().left), r: Math.round(el.getBoundingClientRect().right)},
            parent: el.parentElement ? el.parentElement.tagName.toLowerCase() + '.' + [...el.parentElement.classList].join('.') : null,
            childIdx: el.parentElement ? [...el.parentElement.children].indexOf(el) : -1,
            margin: getComputedStyle(el).margin,
          });
          out.push({scope: sel, dir, gap: +gap.toFixed(2), a: info(a), b: info(b)});
        }
      }
    }
  }
  return out;
}
"""

def main():
    root = ROOT / "previews" / "ds-lab"
    server = LocalServer(root)
    base = server.start()
    try:
        for engine in ("chromium",):
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 360, "height": 780})
                page.goto(f"{base}/standalone.html?view=catalog&tools=1", wait_until="load")
                page.wait_for_timeout(1200)
                data = page.evaluate(JS, [
                    '[data-ds-check="orders-compose"]',
                    '[data-ds-check="delivery-compose"]',
                ])
                print(json.dumps(data, ensure_ascii=False, indent=1))
    finally:
        server.stop()

if __name__ == "__main__":
    main()
