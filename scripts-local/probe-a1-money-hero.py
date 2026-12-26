#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a1-money-hero.py — بند 193 (الوكيل الأول): size="hero" يُرسم 16
بدل 40 في Money لأن قاعدة الأساس .mds-money:not(.mds-number-lg) ‏(0,2,0)
أقوى من قاعدة hero القديمة (0,1,0).

الإصلاح: الصنف المركّب .mds-money.mds-money--hero (0,2,0) بعد قاعدة
الأساس في الملف نفسه فيغلبها، وقواعد التصغير §8-1 بعده تبقى غالبة.

قياس حي على المختبر (previews/ds-lab/standalone.html) بالمحركين،
وبعرضَي 360 و320، وبخط 100% و200% (ف18 — توكنز النوع بالـrem فتتضاعف):
  - عينة money-hero: ‏40px/48px بوزن 500 (و80px/96px على 200%).
  - الرقم فوق 7 خانات (hero-shrunk): يهبط إلى number-lg ‏28 (و56).
  - lg الطويل (money-shrunk): يبقى title-section ‏22 (و44).
  - أساس md (money-md): يبقى amount-row ‏16 (و32) — لا انكسار.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'

MEASURE_JS = """(scale) => {
  document.documentElement.style.fontSize = scale === 200 ? '200%' : '100%';
  const pick = (sel) => document.querySelector(sel);
  const m = (el) => {
    if (!el) return null;
    const cs = getComputedStyle(el);
    return {size: cs.fontSize, line: cs.lineHeight, weight: cs.fontWeight,
            klass: el.className};
  };
  const hero = pick('[data-ds-check="money-hero"]');
  if (hero) hero.scrollIntoView({block: 'center'});
  return {
    hero: m(hero),
    heroShrunk: m(pick('[data-ds-check="money-hero-shrunk"]')),
    lgShrunk: m(pick('[data-ds-check="money-shrunk"]')),
    md: m(pick('[data-ds-check="money-md"]')),
  };
}"""


def main():
    server = LocalServer(str(STANDALONE.parent))
    server.start()
    out = {}
    try:
        for engine in ('chromium', 'webkit'):
            engine_out = {}
            for width in (360, 320):
                for scale in (100, 200):
                    with browser_session(engine) as session:
                        page = session.page(viewport={'width': width, 'height': 780})
                        page.goto(server.url(STANDALONE.name) + '?view=catalog',
                                  wait_until='load', timeout=30000)
                        wait_lab_ready(page, timeout_ms=15000)
                        page.wait_for_timeout(300)
                        engine_out[f'{width}@{scale}'] = page.evaluate(MEASURE_JS, scale)
            out[engine] = engine_out
    finally:
        server.stop()

    ok = True
    lines = []
    # 100%: hero 40/48/500, hero-shrunk 28, lg-shrunk 22, md 16.
    # 200%: everything doubles (rem tokens).
    expect = {
        100: {'hero': ('40px', '48px'), 'heroShrunk': '28px', 'lgShrunk': '22px', 'md': '16px'},
        200: {'hero': ('80px', '96px'), 'heroShrunk': '56px', 'lgShrunk': '44px', 'md': '32px'},
    }
    for engine, widths in out.items():
        for key, m in widths.items():
            scale = int(key.split('@')[1])
            e = expect[scale]
            checks = {
                f'hero display-hero {e["hero"][0]}/{e["hero"][1]} w500':
                    m['hero'] and m['hero']['size'] == e['hero'][0]
                    and m['hero']['line'] == e['hero'][1]
                    and m['hero']['weight'] == '500'
                    and 'mds-money--hero' in m['hero']['klass'],
                f'hero >7 خانات steps to number-lg {e["heroShrunk"]}':
                    m['heroShrunk'] and m['heroShrunk']['size'] == e['heroShrunk']
                    and 'mds-money--shrunk' in m['heroShrunk']['klass'],
                f'lg long keeps its step {e["lgShrunk"]}':
                    m['lgShrunk'] and m['lgShrunk']['size'] == e['lgShrunk'],
                f'md base stays amount-row {e["md"]}':
                    m['md'] and m['md']['size'] == e['md'],
            }
            for name, passed in checks.items():
                lines.append(f"  {engine} {key} · {name}: {'PASS' if passed else 'FAIL'}")
                ok = ok and passed
    print('\n'.join(lines))
    print('MONEY HERO 193:', 'PASS' if ok else 'FAIL')
    (ROOT / 'tool-results').mkdir(exist_ok=True)
    (ROOT / 'tool-results' / 'probe-a1-money-hero.json').write_text(
        json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
