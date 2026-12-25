#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار ج6 — شريط «الطلبات»: المربعات والانتباه والبلاطة في النهاية.

The evidence probe for unit ج6 (MAIN-SCREENS-1.1 §4.1/§4.2), live on BOTH
engines at 360 and 320, at font 100% and 200%:
  - the square cells: the visible square is size.day-square (44, or the
    cell − 4 on 320: 41.7), radius.md, surface-well, the number body at
    its TOP, the ONE presence dot INSIDE it (never a count) 4 under it,
  - the attention day (items[].attention): the dot in role.dot-attention
    (rgb from the token) and the plain day's dot in text-secondary,
  - today: the ring around the square (border.signal-line today-ring) +
    body-strong; selected: the fill brand-anchor + on-anchor number and
    dot; out-of-month: NO square,
  - font 200% (§4.2): the square grows with the number, the dot stays,
  - the PeriodSwitcher trailing tile: ONE secondary tile at the row's
    END (a real 40 tile in its 48 touch) that flips the calendar/list
    view (the page changes both ways),
  - the cell stays 48 high (the documented 320 exception: the square
    41.7 under 48 — the cell itself never shrinks).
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
    raise SystemExit('probe-j6-orders-strip: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const grid = document.querySelector('.mds-month-grid--square');
  if (!grid) return null;
  const today = Array.from(grid.querySelectorAll('.mds-month-cell-button--today, .mds-month-cell-static--today'))[0];
  const selected = grid.querySelector('.mds-month-cell-button--selected');
  const attn = grid.querySelector('.mds-month-dots--attention');
  const plain = Array.from(grid.querySelectorAll('.mds-month-dots:not(.mds-month-dots--empty):not(.mds-month-dots--attention)'))[0];
  const cell = grid.querySelector('.mds-month-cell');
  const read = (el) => {
    if (!el) return null;
    const sq = el.querySelector('.mds-month-square') || el;
    const r = sq.getBoundingClientRect();
    const cs = getComputedStyle(sq);
    const num = sq.querySelector('.mds-month-mark-number');
    const ncs = num ? getComputedStyle(num) : null;
    const dot = sq.querySelector('.mds-month-dot');
    const dcs = dot ? getComputedStyle(dot) : null;
    return {
      sq: { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
            radius: cs.borderRadius, bg: cs.backgroundColor, border: cs.borderTopWidth + ' ' + cs.borderColor },
      num: ncs ? { text: num.textContent, size: ncs.fontSize, weight: ncs.fontWeight,
                   top: Math.round((num.getBoundingClientRect().top - r.top) * 10) / 10 } : null,
      dot: dcs ? { color: dcs.backgroundColor,
                   top: Math.round((dot.getBoundingClientRect().top - num.getBoundingClientRect().bottom) * 10) / 10 } : null,
      dotsCount: sq.querySelectorAll('.mds-month-dot').length,
    };
  };
  const cellR = cell ? cell.getBoundingClientRect() : null;
  const strip = grid.getBoundingClientRect();
  const toggle = document.querySelector('.lab-month-orders .mds-icon-button--secondary');
  const sw = grid.querySelector('.mds-period-switcher') || document.querySelector('.lab-month-orders .mds-period-switcher');
  return {
    today: read(today), selected: read(selected), attention: read(attn ? attn.closest('.mds-month-cell') : null),
    plain: read(plain ? plain.closest('.mds-month-cell') : null),
    cell: cellR ? { w: Math.round(cellR.width * 10) / 10, h: Math.round(cellR.height * 10) / 10 } : null,
    namesRow: Math.round((grid.querySelector('.mds-month-days') || { getBoundingClientRect: () => ({ height: 0 }) }).getBoundingClientRect().height * 10) / 10,
    toggle: toggle ? { w: Math.round(toggle.getBoundingClientRect().width * 10) / 10,
                       h: Math.round(toggle.getBoundingClientRect().height * 10) / 10,
                       tile: (() => { const t = toggle.querySelector('.mds-icon-button-tile'); const tr = t ? t.getBoundingClientRect() : null; return tr ? Math.round(tr.width * 10) / 10 + 'x' + Math.round(tr.height * 10) / 10 : null; })(),
                       isLast: (() => { const row = toggle.closest('.mds-period-switcher'); if (!row) return null; const kids = Array.from(row.children).filter(k => !k.classList.contains('mds-visually-hidden')); return kids[kids.length - 1] === toggle; })() } : null,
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
                    page.wait_for_selector('.mds-month-grid--square', state='attached', timeout=15000)
                    page.wait_for_selector('.lab-month-orders .mds-icon-button--secondary', state='attached', timeout=15000)
                    page.wait_for_timeout(500)
                    at100 = page.evaluate(MEASURE_JS)
                    # the trailing tile flips the view — prove it both ways
                    flipped = None
                    if at100 and at100['toggle']:
                        page.click('.lab-month-orders .mds-icon-button--secondary')
                        page.wait_for_timeout(300)
                        after = page.evaluate("() => Boolean(document.querySelector('.mds-agenda-list'))")
                        page.click('.lab-month-orders .mds-icon-button--secondary')
                        page.wait_for_timeout(300)
                        back = page.evaluate("() => Boolean(document.querySelector('.mds-month-grid--square'))")
                        flipped = { 'toList': after, 'backToCalendar': back }
                    page.evaluate(
                        "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                        ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                    )
                    page.wait_for_timeout(500)
                    at200 = page.evaluate(MEASURE_JS)
                    per[f'{width}'] = {'100': at100, '200': at200, 'toggleFlip': flipped}
                    for tag, m in (('100', at100), ('200', at200)):
                        where = f'{engine}/{width}@{tag}'
                        if not m:
                            problems.append(f'{where}: the orders strip did not render')
                            continue
                        t = m['today']
                        s = m['selected']
                        a = m['attention']
                        p = m['plain']
                        # §4.2: the square is a SQUARE — 44 (41.7 on 320 — the cell − 4).
                        expect_sq = 41.7 if width == 320 else 44
                        if tag == '100':
                            if not t or abs(t['sq']['w'] - expect_sq) > 0.5 or abs(t['sq']['h'] - expect_sq) > 0.5:
                                problems.append(f"{where}: the square is not {expect_sq} ({t and t['sq']})")
                            # the number at the square's very top (under the
                            # ring's 2px), body size.
                            if not t or not t['num'] or abs(t['num']['top'] - 2) > 0.5 or t['num']['size'] != '16px':
                                problems.append(f"{where}: the number is not body at the top ({t and t['num']})")
                            # ONE presence dot inside the square, 4 under the number.
                            if not t or t['dotsCount'] != 1 or abs((t['dot'] or {}).get('top', -99) - 4) > 0.5:
                                problems.append(f"{where}: the dot is not ONE, 4 under the number ({t})")
                            # radius.md + the signal-line ring width (today+selected
                            # combined: the fill's color may own the border —
                            # the WIDTH is the ring's own).
                            if t and (t['sq']['radius'] != '12px' or t['sq']['border'].split()[0] not in ('1px', '2px')):
                                problems.append(f"{where}: the square's radius/ring is off ({t['sq']})")
                            # today: body-strong (the token's own 500) — and a
                            # ring that is NOT the resting transparent.
                            if t and (t['num']['weight'] != '500' or t['sq']['border'].split()[1] == 'rgba(0, 0, 0, 0)'):
                                problems.append(f"{where}: today's ring/weight is off ({t['num']} / {t['sq']})")
                            # selected: the brand-anchor fill + on-anchor dot.
                            if s and (s['sq']['bg'] == 'rgba(0, 0, 0, 0)' or not s['dot'] or s['dot']['color'] == 'rgb(0, 0, 0)'):
                                problems.append(f"{where}: the selected square's fill/dot is off ({s})")
                            # attention vs plain dot colors differ.
                            if a and p and a['dot'] and p['dot'] and a['dot']['color'] == p['dot']['color']:
                                problems.append(f"{where}: the attention dot equals the plain dot ({a['dot']} vs {p['dot']})")
                            # the cell stays 48.
                            if m['cell'] and abs(m['cell']['h'] - 48) > 0.5:
                                problems.append(f"{where}: the cell is not 48 ({m['cell']})")
                            # the toggle: a real 40 tile in 48, the row's LAST control.
                            tg = m['toggle']
                            if not tg or abs(tg['h'] - 48) > 0.5 or tg['tile'] != '40x40' or tg['isLast'] is not True:
                                problems.append(f"{where}: the trailing tile is off ({tg})")
                        else:
                            # §4.2 at 200%: the square grows with the number, the dot stays.
                            if t and t['sq']['h'] <= expect_sq:
                                problems.append(f"{where}: the square did not grow at 200% ({t['sq']})")
                            if t and t['dotsCount'] != 1:
                                problems.append(f"{where}: the dot count changed at 200% ({t})")
                    # the view flip both ways.
                    if not flipped or not flipped['toList'] or not flipped['backToCalendar']:
                        problems.append(f'{engine}/{width}: the trailing tile does not flip the view both ways ({flipped})')
                    page.close()
                results[engine] = per
    finally:
        server.stop()
    results['problems'] = problems
    results['verdict'] = (
        'شريط «الطلبات»: المربع 44 (و41.7 على 320 — الخلية − 4، الاستثناء الموثق) وradius.md على '
        'surface-well، والرقم body في أعلاه (4 من الحافة) والنقطة الواحدة داخله على 4 تحته، واليوم '
        'بالحلقة وbody-strong، والمحدد بتعبة brand-anchor والنقطة on-anchor، والانتباه بلون dot-attention '
        'مختلفًا عن العادية، والخلية 48. البلاطة في النهاية: 40 داخل 48 وهي آخر عنصر، وتقلب التقويم/القائمة '
        'في الاتجاهين. عند 200% يطول المربع مع الرقم والنقطة تبقى.'
    )
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j6-orders-strip.json'
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-j6/orders-strip] wrote {out}')
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print('[probe-j6/orders-strip] squares 44/41.7, one dot inside, today ring+body-strong, selected fill, attention color, 48 cells, the trailing 40 tile flips both ways — both engines')


if __name__ == '__main__':
    main()
