#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-104-wj — هل يصمد اللحم على ويبكِت؟ سلاسل مرشّحة (nbsp وحده،
nbsp+WJ) في صندوق 114px بخط 32px على المحركين، بالقياس المرسوم.
لتحديد علاج الصف 4 وكل لحم الفواصل (الفاصلة والنقطة)."""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

# في صفحة فارغة: صندوق RTL بعرض معين وخط معين، وكل سلسلة تُقاس أسطرها
TEST_JS = r"""
(args) => {
  const { width, font, strings } = args;
  document.body.innerHTML = '';
  document.documentElement.dir = 'rtl';
  const css = document.createElement('style');
  css.textContent = 'body{margin:0;padding:8px;} .box{width:' + width +
    'px;font-size:' + font + 'px;line-height:1.5;overflow:hidden;' +
    '-webkit-line-clamp:2;display:-webkit-box;-webkit-box-orient:vertical;' +
    'font-family:sans-serif;}';
  document.head.appendChild(css);
  const out = [];
  for (const s of strings) {
    const d = document.createElement('div');
    d.className = 'box';
    d.textContent = s;
    document.body.appendChild(d);
    const n = d.firstChild;
    const segs = [];
    for (let i = 0; i < n.textContent.length; i++) {
      const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1);
      const rects = [...r.getClientRects()].filter((x) => x.height > 0 && x.width >= 0);
      if (rects.length) segs.push({ ch: n.textContent[i], top: rects[0].top, left: rects[0].left, right: rects[0].right });
    }
    segs.sort((a, b) => a.top - b.top || b.right - a.right);
    const lines = []; let cur = null;
    for (const g of segs) {
      if (!cur || Math.abs(g.top - cur.top) > 4) { cur = { top: g.top, str: g.ch, l: g.left, r: g.right }; lines.push(cur); }
      else { cur.str += g.ch; cur.l = Math.min(cur.l, g.left); cur.r = Math.max(cur.r, g.right); }
    }
    out.push({ s: s.replace(/\u00A0/g, '~').replace(/\u2060/g, '⨝'),
      lines: lines.map((L) => L.str.replace(/\u00A0/g, '~').replace(/\u2060/g, '⨝')) });
  }
  return out;
}
"""

NB = '\u00A0'
WJ = '\u2060'

STRINGS = [
    # الفاصلة العربية: nbsp وحدها (الحالي) ثم +WJ بين الفاصلة والفراغ
    f'قماش ساتان،{NB}لفّة 25 م',
    f'قماش ساتان،{WJ}{NB}لفّة 25 م',
    f'قماش ساتان،{WJ} لفّة 25 م',
    # النقطة الوسطية: nbsp على الجانبين، ثم WJ على الجانبين
    f'درج الكاش{NB}·{NB}تفصيل قميص',
    f'درج الكاش{NB}{WJ}·{WJ}{NB}تفصيل قميص',
    f'درج الكاش{WJ}{NB}·{NB}{WJ}تفصيل قميص',
    f'عرض جديد{NB}·{NB}مخبز الأصيل',
    f'عرض جديد{WJ}{NB}·{NB}{WJ}مخبز الأصيل',
]


def main():
    for engine in ("webkit", "chromium"):
        with browser_session(engine) as s:
            page = s.page(viewport={"width": 360, "height": 780})
            page.goto("about:blank")
            for width, font in ((114, 32), (100, 32), (160, 32)):
                ds = page.evaluate(TEST_JS, {"width": width, "font": font, "strings": STRINGS})
                print(f"== {engine} box={width}px font={font}px ==")
                for d in ds:
                    print(f"  «{d['s']}» -> {' | '.join(d['lines'])}")


if __name__ == "__main__":
    main()
