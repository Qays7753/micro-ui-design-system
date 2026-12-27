#!/usr/bin/env python3
"""probe-168b.py — يرسم خريطة الكتل العلوية في عرضمي التركيب (orders/delivery)
مع الفجوات بين كل كتلتين متتاليتين ومصدرها (gap/هامش) وطبقات الأبناء داخل
الأقسام المعنية، ليتبين أين تأتي الفجوة 8 ومن أين يجب أن تأتي 12."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

JS = r"""
() => {
  const out = {};
  for (const scr of ['orders-compose', 'delivery-compose']) {
    const scope = document.querySelector(`[data-ds-check="${scr}"]`);
    if (!scope) { out[scr] = {missing: true}; continue; }
    const row = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase() + '.' + [...el.classList].slice(0, 3).join('.'),
        top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height),
        marginB: cs.marginBottom, gap: cs.gap,
        text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 26),
      };
    };
    const chain = [];
    const kids = [...scope.children];
    for (let i = 0; i < kids.length; i++) {
      const k = row(kids[i]);
      if (i > 0) k.gapFromPrev = k.top - chain[i-1].bottom;
      chain.push(k);
    }
    // أقسام «القادمة» و«تحتاج منك» بالتفصيل: أبناؤها الداخليون
    const sections = {};
    for (const sec of scope.querySelectorAll('.mds-section')) {
      const title = (sec.querySelector('.mds-section-title')?.textContent || '').trim();
      const kids2 = [...sec.children].map(row);
      for (let i = 1; i < kids2.length; i++) kids2[i].gapFromPrev = kids2[i].top - kids2[i-1].bottom;
      sections[title] = kids2;
    }
    out[scr] = { topChildren: chain, sections };
  }
  return out;
}
"""

def main():
    root = ROOT / "previews" / "ds-lab"
    server = LocalServer(root)
    base = server.start()
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 360, "height": 780})
            page.goto(f"{base}/standalone.html?view=catalog&tools=1", wait_until="load")
            page.wait_for_timeout(1200)
            data = page.evaluate(JS)
            print(json.dumps(data, ensure_ascii=False, indent=1))
    finally:
        server.stop()

if __name__ == "__main__":
    main()
