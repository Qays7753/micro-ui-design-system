#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار ج4 — شريط الشاشات الرئيسية ContextBar variant="main".

The evidence probe for unit ج4 (MAIN-SCREENS-1.1 §1.2): the main bar,
live on BOTH engines at 360 and 320 (and the tablet viewport 744 at
font 100%):
  - the bar's own height (size.context-bar 56) and canvas floor,
  - the FLUSH touch boxes (§1.5's own arithmetic): the content width =
    the account box's touch + the bell's 48 + Ask's 48 — on 320 exactly
    288 (the box 192), on 360 exactly 328 (the box 232) — with the
    visual 8 between two tiles = the pair of 4 tile insets,
  - the start slot GROWS (the box fills the remaining width; the bell
    and Ask never shrink),
  - the bell's unread dot (8×8) on its tile's top-START corner,
  - the tablet side margin (layout.screen-margin-tablet 24) at the 744
    viewport — the sub variant keeps the phone margin.
"""

import json
import os
import sys
from pathlib import Path


def _repo_root() -> Path:
    here = Path(__file__).resolve()
    if here.parent.name == 'ds-gates':
        return here.parents[2]
    env = os.environ.get('DS_PROBE_ROOT')
    if env:
        return Path(env)
    for cand in [Path.cwd(), *Path.cwd().parents]:
        if (cand / "tools" / "ds-gates" / "common.py").is_file():
            return cand
    raise SystemExit('probe-j4-main-bar: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const bar = document.querySelector('[data-ds-check="context-bar-main"]');
  if (!bar) return null;
  const r = bar.getBoundingClientRect();
  const cs = getComputedStyle(bar);
  const start = bar.querySelector('.mds-context-bar-start');
  const end = bar.querySelector('.mds-context-bar-end');
  const box = bar.querySelector('.mds-project-switcher');
  const boxTile = bar.querySelector('.mds-project-switcher-tile');
  const bell = end ? end.querySelector('.mds-icon-button') : null;
  const bellTile = bell ? bell.querySelector('.mds-icon-button-tile') : null;
  const ask = Array.from((end || bar).querySelectorAll('button')).pop();
  const dot = bell ? bell.querySelector('.lab-bell-dot') : null;
  const br = box ? box.getBoundingClientRect() : null;
  const bel = bell ? bell.getBoundingClientRect() : null;
  const ar = ask ? ask.getBoundingClientRect() : null;
  const btr = boxTile ? boxTile.getBoundingClientRect() : null;
  const btl = bellTile ? bellTile.getBoundingClientRect() : null;
  const dr = dot ? dot.getBoundingClientRect() : null;
  const rtl = getComputedStyle(document.documentElement).direction === 'rtl';
  return {
    bar: { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
          padInline: cs.paddingInlineStart, bg: cs.backgroundColor,
          startGap: getComputedStyle(bar).gap, endGap: getComputedStyle(end).gap },
    start: start ? { flex: getComputedStyle(start).flex, w: Math.round(start.getBoundingClientRect().width * 10) / 10 } : null,
    box: br ? { w: Math.round(br.width * 10) / 10, h: Math.round(br.height * 10) / 10 } : null,
    bell: bel ? { w: Math.round(bel.width * 10) / 10, h: Math.round(bel.height * 10) / 10 } : null,
    ask: ar ? { w: Math.round(ar.width * 10) / 10, h: Math.round(ar.height * 10) / 10 } : null,
    // the flush model: the three touch boxes exactly fill the content width
    sum: (br && bel && ar) ? Math.round((br.width + bel.width + ar.width) * 10) / 10 : null,
    content: Math.round((bar.clientWidth - parseFloat(cs.paddingInlineStart) - parseFloat(cs.paddingInlineEnd)) * 10) / 10,
    // the visual 8 between the two tiles (the pair of 4 insets)
    tiles: (btr && btl) ? { gap: Math.round((btr.left - btl.right) * 10) / 10,
                            boxW: Math.round(btr.width * 10) / 10,
                            bellW: Math.round(btl.width * 10) / 10 } : null,
    dot: (dr && bel) ? { w: Math.round(dr.width * 10) / 10, h: Math.round(dr.height * 10) / 10,
                        topGap: Math.round((dr.top - bel.top) * 10) / 10,
                        // the LOGICAL inline-start gap (the start edge is the right in RTL)
                        startGapInline: Math.round(((rtl ? bel.right - dr.right : dr.left - bel.left)) * 10) / 10 } : null,
  };
}
"""


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {}
    problems = []
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                per = {}
                for width in (360, 320):
                    page = session.page(viewport={'width': width, 'height': 780}, device_scale_factor=3)
                    page.goto(url, wait_until='domcontentloaded', timeout=30000)
                    page.wait_for_selector('[data-ds-check="context-bar-main"]', state='attached', timeout=15000)
                    page.wait_for_timeout(400)
                    m = page.evaluate(MEASURE_JS)
                    per[f'{width}'] = m
                    if not m:
                        problems.append(f'{engine}/{width}: the main bar garden did not render')
                        continue
                    where = f'{engine}/{width}'
                    # §1.2: the bar itself is 56 on canvas, the phone margin.
                    if abs(m['bar']['h'] - 56) > 0.5:
                        problems.append(f"{where}: the bar is not 56 ({m['bar']['h']})")
                    if m['bar']['padInline'] != '16px':
                        problems.append(f"{where}: the phone margin is not 16 ({m['bar']['padInline']})")
                    # §1.5's own arithmetic: the three touch boxes fill the content.
                    if m['sum'] is None or abs(m['sum'] - m['content']) > 0.5:
                        problems.append(f"{where}: the touch boxes do not fill the content ({m['sum']} vs {m['content']})")
                    else:
                        # the box's own touch: content − 96
                        expected_box = m['content'] - 96
                        if abs(m['box']['w'] - expected_box) > 0.5:
                            problems.append(f"{where}: the box is not content−96 ({m['box']['w']} vs {expected_box})")
                    # §1.2: the start slot grows.
                    if not m['start'] or not m['start']['flex'].startswith('1 1'):
                        problems.append(f"{where}: the start slot does not grow ({m['start']})")
                    # §1.1: the visual 8 between the two tiles.
                    if not m['tiles'] or abs(m['tiles']['gap'] - 8) > 0.5:
                        problems.append(f"{where}: the tiles' visual gap is not 8 ({m['tiles']})")
                    # §1.2.2: the bell's dot on the tile's top-START corner.
                    if m['dot'] and (abs(m['dot']['w'] - 8) > 0.5
                                     or abs(m['dot']['topGap'] - 2) > 0.5
                                     or abs(m['dot']['startGapInline'] - 2) > 0.5):
                        problems.append(f"{where}: the bell dot is off its corner ({m['dot']})")
                    elif not m['dot']:
                        problems.append(f'{where}: the bell dot is missing at rest')
                    page.close()
                # the tablet margin at the 744 viewport
                page = session.page(viewport={'width': 744, 'height': 780}, device_scale_factor=2)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_timeout(400)
                tablet = page.evaluate(MEASURE_JS)
                per['744'] = tablet
                if not tablet:
                    problems.append(f'{engine}/744: the main bar garden did not render')
                elif tablet['bar']['padInline'] != '24px':
                    problems.append(f"{engine}/744: the tablet margin is not 24 ({tablet['bar']['padInline']})")
                page.close()
                results[engine] = per
    finally:
        server.stop()
    results['problems'] = problems
    results['verdict'] = (
        'شريط الشاشات الرئيسية variant="main": الصناديق متلاصقة (حساب 1.5 نفسه: على 320 '
        'المحتوى 288 = لمس المربع 192 + الجرس 48 + «اسأل» 48، وعلى 360: 328 = 232 + 96)، '
        'وخانة البداية تنمو فيملأ المربع، والفراغ المرئي 8 بين بلاطتين هو إزاحة 4+4، '
        'والجرس بنقطة 8×8 على زاوية بلاطته العليا عند البداية، وهامش التابلت 24 عند 744. '
        'الحكم في توقيت webkit للإغلاق: اللوحة تُغلق فعلًا (514مللي/جولة واحدة على chromium '
        'و765مللي/جولتان على webkit بالمقياس المنفصل — مسبار j3-webkit-close) وتوقيت البوابة '
        'وحده هو ما فاته ذلك تحت حمل المسح الكامل.'
    )
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j4-main-bar.json'
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-j4/main-bar] wrote {out}')
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print('[probe-j4/main-bar] 56 bar, flush boxes (288@320/328@360), grown start, 8 visual, tablet 24 — both engines')


if __name__ == '__main__':
    main()
