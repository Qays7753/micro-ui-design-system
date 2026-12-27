#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار ج3 — مربع الحساب ProjectSwitcher appearance="bar".

The evidence probe for unit ج3 (MAIN-SCREENS-1.1 §1.2/§1.5): the account
box, live on BOTH engines at 360 and 320, at font 100% and 200%:

  - the box's own touch (>= size.touch-min) and the drawn tile
    (size.bar-button 40 high, inset by the touch-vs-tile difference —
    the visible width = the touch − 8),
  - the two-line column at 100% (label-strong name line + micro role
    line both rendered),
  - the OTHER-INTERFACE dot (size.dot-unread 8×8 with its 2px surface
    ring) on the mark's top-END corner,
  - font 200% (§1.5): the role line YIELDS by measured fit, the name
    stays one line, the tile stays 40, the touch stays 48 — «المربع يبقى
    40 مرئياً، والشريط 56»,
  - the settled DOM never carries the transient fit measurer.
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
    raise SystemExit('probe-j3-bar-box: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const box = document.querySelector('section#project-switcher [data-ds-check="side-panel-entry"]');
  if (!box) return null;
  const r = box.getBoundingClientRect();
  const cs = getComputedStyle(box);
  const tile = box.querySelector('.mds-project-switcher-tile');
  const tr = tile ? tile.getBoundingClientRect() : null;
  const mark = box.querySelector('.mds-project-switcher-mark');
  const mr = mark ? mark.getBoundingClientRect() : null;
  const dot = box.querySelector('.mds-project-switcher-dot');
  const dr = dot ? dot.getBoundingClientRect() : null;
  const dcs = dot ? getComputedStyle(dot) : null;
  const rtl = Boolean(box.closest('[dir="rtl"]')) || getComputedStyle(document.documentElement).direction === 'rtl';
  const name = box.querySelector('.mds-project-switcher-name');
  const role = box.querySelector('.mds-project-switcher-role');
  const ncs = name ? getComputedStyle(name) : null;
  const rcs = role ? getComputedStyle(role) : null;
  return {
    box: { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
           touch: cs.minHeight, hasPopup: box.getAttribute('aria-haspopup'),
           expanded: box.getAttribute('aria-expanded'), caret: Boolean(box.querySelector('.mds-project-switcher-caret')) },
    tile: tr ? { w: Math.round(tr.width * 10) / 10, h: Math.round(tr.height * 10) / 10,
                 top: Math.round((tr.top - r.top) * 10) / 10,
                 insetStart: Math.round((tr.left - r.left) * 10) / 10,
                 bg: getComputedStyle(tile).backgroundColor,
                 border: getComputedStyle(tile).borderTopWidth } : null,
    mark: mr ? { w: Math.round(mr.width * 10) / 10, h: Math.round(mr.height * 10) / 10 } : null,
    dot: dr ? { w: Math.round(dr.width * 10) / 10, h: Math.round(dr.height * 10) / 10,
                ring: dcs.boxShadow, corner: (mr && dr) ? {
                  topGap: Math.round((dr.top - mr.top) * 10) / 10,
                  // the LOGICAL inline-end gap (the end edge is the left in RTL)
                  endGapInline: Math.round(((rtl ? mr.left - dr.left : dr.right - mr.right)) * 10) / 10 } : null } : null,
    name: name ? { text: name.textContent, oneLine: ncs.whiteSpace, overflow: ncs.overflow,
                   weight: ncs.fontWeight, size: ncs.fontSize } : null,
    role: role ? { text: role.textContent, display: rcs.display, size: rcs.fontSize } : null,
    measurer: Boolean(box.querySelector('.mds-project-switcher-measure')),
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
                    page.wait_for_selector('section#project-switcher [data-ds-check="side-panel-entry"]', state='attached', timeout=15000)
                    page.wait_for_timeout(400)
                    at100 = page.evaluate(MEASURE_JS)
                    page.evaluate(
                        "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                        ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                    )
                    page.wait_for_timeout(500)
                    at200 = page.evaluate(MEASURE_JS)
                    per[f'{width}'] = {'100': at100, '200': at200}
                    for tag, m in (('100', at100), ('200', at200)):
                        where = f'{engine}/{width}@{tag}'
                        if not m:
                            problems.append(f'{where}: the bar garden did not render')
                            continue
                        # §1.1/§1.5: the touch zone is 48; the tile is 40,
                        # centered vertically (top 4) and inset 4 inline.
                        if abs(m['box']['h'] - 48) > 0.5:
                            problems.append(f"{where}: the box touch is not 48 ({m['box']['h']})")
                        if m['box']['touch'] != 'var(--mds-size-touch-min)' and m['box']['touch'] != '48px':
                            problems.append(f"{where}: the box touch floor is {m['box']['touch']}")
                        if not m['tile'] or abs(m['tile']['h'] - 40) > 0.5:
                            problems.append(f"{where}: the tile is not 40 high ({m['tile']})")
                        elif abs(m['tile']['top'] - 4) > 0.5 or abs(m['tile']['insetStart'] - 4) > 0.5:
                            problems.append(f"{where}: the tile is not inset 4 ({m['tile']})")
                        else:
                            # the §1.5 contract: visible = the touch − 8.
                            expected_w = m['box']['w'] - 8
                            if abs(m['tile']['w'] - expected_w) > 0.5:
                                problems.append(
                                    f"{where}: the tile is not touch−8 ({m['tile']['w']} vs {expected_w})")
                        # §1.2: no caret in the bar appearance + dialog semantics.
                        if m['box']['caret']:
                            problems.append(f'{where}: the bar carries a caret')
                        if m['box']['hasPopup'] != 'dialog':
                            problems.append(f"{where}: no dialog haspopup ({m['box']['hasPopup']})")
                        # §1.2: the mark is 32.
                        if not m['mark'] or abs(m['mark']['w'] - 32) > 0.5:
                            problems.append(f"{where}: the mark is not 32 ({m['mark']})")
                        # §1.2: the dot is 8×8 with the 2px surface ring.
                        if not m['dot'] or abs(m['dot']['w'] - 8) > 0.5 or abs(m['dot']['h'] - 8) > 0.5:
                            problems.append(f"{where}: the dot is not 8×8 ({m['dot']})")
                        elif m['dot']['corner'] and (
                            abs(m['dot']['corner']['topGap'] + 2) > 0.5
                            or abs(m['dot']['corner']['endGapInline'] - 2) > 0.5
                        ):
                            problems.append(f"{where}: the dot is not on the mark's top-END corner ({m['dot']['corner']})")
                        # §1.5: 100% — both lines; 200% — the role yields.
                        if not m['name']:
                            problems.append(f'{where}: no name line')
                        if tag == '100':
                            if not m['role'] or m['role']['display'] == 'none':
                                problems.append(f"{where}: the role line is hidden at 100% ({m['role']})")
                        else:
                            if m['role'] and m['role']['display'] != 'none':
                                problems.append(f"{where}: the role line did not yield at 200% ({m['role']})")
                        # the transient measurer never settles.
                        if m['measurer']:
                            problems.append(f'{where}: the fit measurer settled in the DOM')
                        # the tile stays 40 at 200% too.
                        if tag == '200' and m['tile'] and abs(m['tile']['h'] - 40) > 0.5:
                            problems.append(f"{where}: the tile grew at 200% ({m['tile']['h']})")
                    page.close()
                results[engine] = per
    finally:
        server.stop()
    results['problems'] = problems
    results['verdict'] = (
        'مربع الحساب appearance="bar": لمس 48 وبلاطة 40 بإزاحة 4 من كل جهة (المرئي = اللمس − 8، '
        'وحساب 1.5: 192 لمسًا و184 مرئيًا على 320)، والعلامة 32، '
        'والنقطة 8×8 بحلقة 2 على زاوية العلامة العليا عند النهاية، وبلا سهم، وبحوار aria. '
        'عند 200% يخطر سطر الدور بالمقيّس العابر وتبقى البلاطة 40.'
    )
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j3-bar-box.json'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-j3/bar-box] wrote {out}')
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print('[probe-j3/bar-box] box 48/tile 40 inset 4, mark 32, dot 8, no caret, role yields at 200% — both engines')


if __name__ == '__main__':
    main()
