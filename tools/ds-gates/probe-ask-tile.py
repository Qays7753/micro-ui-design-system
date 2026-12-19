#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح 8 — علامة AskButton بشكل MAIN-SCREENS-1.1 في المكتبة.

النموذج المؤقت في المحاكاة (ds/sim/src/motion/askButton) دخل المكتبة
بنفس الأسماء والخصائص (سجل النقل في REPORT-MOTION)، ثم قرر المالك 78(أ)
(19/12/2026، بعد مراجعة 0.17.5 على هاتفه) أن العلامة المرئية هي شعار
مايكرو **وحده** بلا مربع ولا خلفية ولا حد، يملأ مربع زر الإشعارات
المجاور نفسه (size.bar-button 40) داخل منطقة لمس 48 فعلية — تحديث
توقّع لا إرخاء: القياسات كما صارمة كما كانت (المنطقة والوجه والملء
والنقطة والدعوة كلها مفحوصة).

المسبار يقيس حديقة المختبر الحية على المحركين: هندسة الوجه والمنطقة،
وأن الشعار يملأ الوجه كاملا (40)، وشفافية الوجه (بلا خلفية وبلا حد
وبلا radius)، والتسمية داخل الكبسولة، ومركز النقطة على مركز الشعار،
واسم قارئ الشاشة، ومسار الدعوة كاملًا (سلّح ← انتظار ← لعب ← نهاية).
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
        if (cand / 'tools' / 'ds-gates' / 'common.py').is_file():
            return cand
    raise SystemExit('probe-ask-tile: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const section = document.getElementById('ask-button');
  if (!section) return null;
  const rows = Array.from(section.querySelectorAll('.lab-row'));
  const plain = rows[0].querySelector('.mds-ask-button');
  const unread = rows[1].querySelector('.mds-ask-button');
  const labeled = rows[2].querySelector('.mds-ask-button');
  if (!plain || !labeled || !unread) return null;
  const r = (el) => el.getBoundingClientRect();
  const b = r(plain), f = r(plain.querySelector('.mds-ask-face'));
  const s = r(plain.querySelector('.mds-ask-symbol svg'));
  const face = plain.querySelector('.mds-ask-face');
  const cs = getComputedStyle(face);
  const lb = r(labeled.querySelector('.mds-ask-face'));
  const lbl = labeled.querySelector('.mds-ask-label');
  const dot = unread.querySelector('.mds-ask-dot');
  const dr = dot ? r(dot) : null;
  const symUnread = r(unread.querySelector('.mds-ask-symbol'));
  return {
    zoneW: Math.round(b.width * 10) / 10, zoneH: Math.round(b.height * 10) / 10,
    faceW: Math.round(f.width * 10) / 10, faceH: Math.round(f.height * 10) / 10,
    symbol: Math.round(s.width * 10) / 10,
    border: cs.borderTopWidth + ' ' + cs.borderTopColor,
    radius: cs.borderRadius,
    background: cs.backgroundColor,
    name: plain.getAttribute('aria-label'),
    unreadName: unread.getAttribute('aria-label'),
    dotCentered: dr
      ? Math.abs((dr.left + dr.width / 2) - (symUnread.left + symUnread.width / 2)) < 1
        && Math.abs((dr.top + dr.height / 2) - (symUnread.top + symUnread.height / 2)) < 1
      : null,
    label: lbl ? lbl.textContent : null,
    labeledW: Math.round(lb.width * 10) / 10,
    labeledAttr: labeled.getAttribute('data-ds-ask-labeled'),
    plainLabeled: plain.getAttribute('data-ds-ask-labeled'),
  };
}
"""

INVITE_JS = """
() => {
  const section = document.getElementById('ask-button');
  const rows = Array.from(section.querySelectorAll('.lab-row'));
  const btn = rows[3].querySelector('.mds-ask-button');
  const svg = btn.querySelector('svg');
  return { phase: btn.getAttribute('data-ds-invite'), transform: svg.style.transform };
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
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('#ask-button .mds-ask-button', state='attached', timeout=15000)
                page.wait_for_timeout(400)
                form = page.evaluate(MEASURE_JS)

                # the invite's full path: arm → wait → play → end
                invite = {}
                page.evaluate(
                    "() => { const s = document.getElementById('ask-button');"
                    " const b = Array.from(s.querySelectorAll('button')).find(k => k.textContent.trim() === 'سلّح الدعوة');"
                    " if (b) b.click(); }"
                )
                page.wait_for_timeout(300)
                invite['armed'] = page.evaluate(INVITE_JS)
                # the quiet: 3000ms of no interaction
                page.wait_for_timeout(3400)
                invite['afterQuiet'] = page.evaluate(INVITE_JS)
                # the play's full length: the turn + the signal extra + settle
                page.wait_for_timeout(1600)
                invite['afterPlay'] = page.evaluate(INVITE_JS)
                page.close()
                results[engine] = {'form': form, 'invite': invite}
    finally:
        server.stop()

    # the verdict: the tile form's own geometry, the capsule, the dot, the
    # names, and the invite's full path — on both engines.
    for engine, per in results.items():
        f = per['form']
        i = per['invite']
        if not f or not i:
            problems.append(f'{engine}: the garden did not measure')
            continue
        if abs(f['zoneW'] - 48) > 0.5 or abs(f['zoneH'] - 48) > 0.5:
            problems.append(f"{engine}: the touch zone is {f['zoneW']}×{f['zoneH']}, must be 48×48")
        if abs(f['faceW'] - 40) > 0.5 or abs(f['faceH'] - 40) > 0.5:
            problems.append(f"{engine}: the frame is {f['faceW']}×{f['faceH']}, must be 40×40 (the bell tile's own box)")
        # 78أ: the logo FILLS the frame — 40, not the old 24
        if abs(f['symbol'] - 40) > 0.5:
            problems.append(f"{engine}: the logo is {f['symbol']}, must fill the 40 box (78أ)")
        # 78أ: no border, no background, no radius on the face
        if not f['border'].startswith('0px'):
            problems.append(f"{engine}: the face paints a border ({f['border']}), must have none (78أ)")
        if f['radius'] != '0px':
            problems.append(f"{engine}: the face carries a radius ({f['radius']}), must have none (78أ)")
        if f['background'] not in ('rgba(0, 0, 0, 0)', 'transparent'):
            problems.append(f"{engine}: the face paints a background ({f['background']}), must be bare (78أ)")
        if f['name'] != 'اسأل Micro':
            problems.append(f"{engine}: the name is {f['name']!r}, must be «اسأل Micro»")
        if f['unreadName'] != 'اسأل Micro، فيه جواب جديد':
            problems.append(f"{engine}: the unread name is {f['unreadName']!r}")
        if f['dotCentered'] is not True:
            problems.append(f"{engine}: the unread dot is not centered on the symbol")
        if f['plainLabeled'] is not None:
            problems.append(f"{engine}: the plain tile carries a label attribute")
        if f['labeledAttr'] is None or f['label'] != 'اسأل':
            problems.append(f"{engine}: the capsule's label is {f['label']!r}")
        if f['labeledW'] <= f['faceW']:
            problems.append(f"{engine}: the capsule {f['labeledW']} is not wider than the tile {f['faceW']}")
        if i['armed']['phase'] != 'waiting':
            problems.append(f"{engine}: the armed invite reads {i['armed']}, must be waiting")
        if i['afterQuiet']['phase'] != 'playing':
            problems.append(f"{engine}: after the quiet the invite reads {i['afterQuiet']}, must be playing")
        if not (i['afterQuiet']['transform'] or '').startswith('rotate'):
            problems.append(f"{engine}: the play's rotation is {i['afterQuiet']['transform']!r}")
        if i['afterPlay']['phase'] is not None:
            problems.append(f"{engine}: after the play the invite reads {i['afterPlay']}, must have ended")

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / 'ask-tile.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-ask-tile] wrote {out}')
    for engine, per in results.items():
        if engine in ('problems', 'out'):
            continue
        f = per['form']
        print(f"  {engine}: zone {f and f['zoneW']}×{f and f['zoneH']}, tile {f and f['faceW']}×{f and f['faceH']}, "
              f"symbol {f and f['symbol']}, capsule {f and f['labeledW']}, label {f and f['label']!r} | "
              f"invite: {per['invite']['armed'] and per['invite']['armed']['phase']} → "
              f"{per['invite']['afterQuiet'] and per['invite']['afterQuiet']['phase']} → "
              f"{per['invite']['afterPlay'] and per['invite']['afterPlay']['phase']}")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        raise SystemExit(1)
    print('[probe-ask-tile] the bar tile, the capsule, and the invite all hold, on both engines')


if __name__ == '__main__':
    main()
