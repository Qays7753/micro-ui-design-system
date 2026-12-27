#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r6-logo-compare — المقارنة البصرية لحركة الشعار (micro-r6، القرار 93).

يثبّت كل حركة عند لحظات screens/ نفسها في بناء المختبر
(previews/ds-lab/standalone.html?r6scene=...&r6at=...) ويقارن موضع القطع
الأربع والاسم ومقاسها بصفحة التجرة MICRO-R6-demo.html (?scene=...&at=...&bare=1)
على 390×844 — الفرق المسموح أقل من بكسل واحد (أمر المالك 25/12/2026).

التقنية: نفس محرّك الحركة في الطرفين (نسخ حرفي من المرجع نفسه)، فالمقارنة
تقبض على خطأ النسخ وخطوة الرموز وتركيبة المسرح. المفاتيح: كل مجموعة قطع
تُنسب إلى حاملها (moving/opening/logo) ولموضع حاملها المدوّر، فيطابق
الطرفان حتى حين تتعدد النسخ في المشهد. المخرج JSON في
reports/r6-logo-copy/measure-compare.json ويسجل أكبر فرق لكل صنف.

Usage: uv run python tools/ds-gates/probe-r6-logo-compare.py [--quick]
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), 'ds', 'sim', 'tools'))

import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SCREENS = os.path.join(ROOT, 'docs', 'design-system', 'micro-r6', 'screens')
OUT_DIR = os.path.join(ROOT, 'reports', 'r6-logo-copy')

# مجلد اللقطات → اسم المشهد في صفحة التجربة
FOLDER_SCENE = {
    '01-open-first': 'first',
    '02-open-daily': 'daily',
    '03-open-return': 'back',
    '04-ask-button': 'btn',
    '05-ask-tip': 'tip',
    '06-start': 'start',
    '07-long-press-1-press': 'press',
    '07-long-press-2-ready': 'arm',
    '08-listen': 'hear',
    '09-think': 'think',
    '10-answer': 'answer',
    '11-waiting': 'confirm',
    '12-saved': 'saved',
}

VIEW = {'width': 390, 'height': 844}

MEASURE_JS = """
() => {
  const px = (r) => [r.left, r.top, r.width, r.height].map((v) => Math.round(v * 100) / 100);
  const out = { groups: {}, name: null, tip: null };
  for (const p of document.querySelectorAll('[data-piece]')) {
    const mv = p.closest('.mds-micro-logo-moving');
    const op = p.closest('.mds-micro-logo-opening');
    const lg = p.closest('.mds-micro-logo');
    const root = mv || op || lg;
    if (!root) continue;
    const tag = mv ? 'mv' : op ? 'op' : 'lg';
    const rr = root.getBoundingClientRect();
    const key = `${tag}@${Math.round(rr.left)},${Math.round(rr.top)}:${p.getAttribute('data-piece')}`;
    out.groups[key] = px(p.getBoundingClientRect());
  }
  const name = document.querySelector('.mds-micro-logo-name');
  if (name) {
    const letters = name.querySelector('.mds-micro-logo-letters');
    const dots = [...name.querySelectorAll('.mds-micro-logo-dot')].map((d) => d.getAttribute('transform'));
    out.name = {
      svg: px(name.getBoundingClientRect()),
      letters: letters ? px(letters.getBoundingClientRect()) : null,
      clip: name.style.clipPath || null,
      opacity: name.style.opacity === '' ? null : Number(name.style.opacity),
      dots,
    };
  }
  const tip = document.querySelector('.mds-micro-logo-tip');
  if (tip) out.tip = px(tip.getBoundingClientRect());
  return out;
}
"""


def moments(folder):
    """[(moment_ms, reduced)] من أسماء ملفات لقطات المجلد."""
    found = []
    for fn in sorted(os.listdir(os.path.join(SCREENS, folder))):
        m = re.match(r'^.*?-?reduced-(\d{4})ms\.png$', fn)
        if m:
            found.append((int(m.group(1)), True))
            continue
        m = re.match(r'^.*?(\d{4})ms\.png$', fn)
        if m:
            found.append((int(m.group(1)), False))
    return sorted(set(found))


def clip_numbers(clip):
    if not clip:
        return None
    return [float(x) for x in re.findall(r'-?\d+(?:\.\d+)?', clip)]


def diff_rect(a, b):
    return max((abs(x - y) for x, y in zip(a, b)), default=0.0)


def main():
    quick = '--quick' in sys.argv
    srv = sim_server.serve(ROOT, 5079)
    base = 'http://127.0.0.1:5079/micro-ui-design-system/'
    rows = []
    worst = {'piece': 0.0, 'name': 0.0, 'tip': 0.0}
    failures = []

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport=VIEW, device_scale_factor=3, is_mobile=True,
                                   has_touch=True, locale='ar')
        page = ctx.new_page()
        pairs = []
        for folder, scene in FOLDER_SCENE.items():
            for moment, reduced in moments(folder):
                pairs.append((scene, moment, reduced))
        if quick:
            pairs = pairs[::4]
        for scene, moment, reduced in pairs:
            demo_q = f'?scene={scene}&at={moment}&bare=1' + ('&reduced=1' if reduced else '')
            mine_q = f'?r6scene={scene}&r6at={moment}' + ('&r6reduced=1' if reduced else '')
            page.goto(base + 'docs/design-system/micro-r6/MICRO-R6-demo.html' + demo_q,
                      wait_until='networkidle')
            page.wait_for_timeout(180)
            demo = page.evaluate(MEASURE_JS)
            page.goto(base + 'previews/ds-lab/standalone.html' + mine_q, wait_until='networkidle')
            page.wait_for_timeout(240)
            mine = page.evaluate(MEASURE_JS)

            row = {'scene': scene, 'at': moment, 'reduced': reduced,
                   'demo_keys': sorted(demo['groups']), 'mine_keys': sorted(mine['groups'])}
            piece_d = 0.0
            for k in demo['groups']:
                if k in mine['groups']:
                    piece_d = max(piece_d, diff_rect(demo['groups'][k], mine['groups'][k]))
                else:
                    failures.append(f'{scene}@{moment}: piece group {k} absent in the lab build')
            for k in mine['groups']:
                if k not in demo['groups']:
                    failures.append(f'{scene}@{moment}: extra piece group {k} in the lab build')
            row['piece_max_px'] = round(piece_d, 3)
            worst['piece'] = max(worst['piece'], piece_d)

            name_d = None
            name_note = None
            if demo['name'] or mine['name']:
                if demo['name'] and mine['name']:
                    d = diff_rect(demo['name']['letters'] or [0], mine['name']['letters'] or [0])
                    op_d = abs((demo['name']['opacity'] or 0) - (mine['name']['opacity'] or 0))
                    cd = clip_numbers(demo['name']['clip'] or '')
                    cm = clip_numbers(mine['name']['clip'] or '')
                    clip_d = max((abs(x - y) for x, y in zip(cd or [0], cm or [0])), default=0.0) if (cd or cm) else 0.0
                    dots_d = 0.0 if demo['name']['dots'] == mine['name']['dots'] else 999.0
                    name_d = max(d, op_d * 100, clip_d, dots_d)
                    name_note = {'letters_px': round(d, 3), 'opacity': round(op_d, 4),
                                 'clip_pts': round(clip_d, 3), 'dots_equal': demo['name']['dots'] == mine['name']['dots']}
                else:
                    name_d = 999.0
                    name_note = 'name present in one side only'
            row['name_max'] = None if name_d is None else round(name_d, 3)
            row['name_note'] = name_note
            if name_d is not None:
                worst['name'] = max(worst['name'], name_d)

            if demo['tip'] or mine['tip']:
                if demo['tip'] and mine['tip']:
                    tip_d = diff_rect(demo['tip'], mine['tip'])
                else:
                    tip_d = 999.0
                    failures.append(f'{scene}@{moment}: tip present in one side only')
                row['tip_max_px'] = round(tip_d, 3)
                worst['tip'] = max(worst['tip'], tip_d)

            rows.append(row)
            if piece_d >= 1 or (name_d is not None and name_d >= 1):
                failures.append(f'{scene}@{moment}{" (reduced)" if reduced else ""}: '
                                f'piece {piece_d:.3f}px, name {name_d}px — exceeds the <1px contract')
        browser.close()

    os.makedirs(OUT_DIR, exist_ok=True)
    report = {
        'contract': 'أقل من بكسل واحد — موضع القطع الأربع والاسم ومقاسها مقابل MICRO-R6-demo.html على 390×844',
        'pairs_compared': len(rows),
        'worst': {k: round(v, 3) for k, v in worst.items()},
        'failures': failures,
        'rows': rows,
    }
    out_path = os.path.join(OUT_DIR, 'measure-compare.json')
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    print(f'pairs: {len(rows)}  worst: {report["worst"]}  failures: {len(failures)}')
    for x in failures[:20]:
        print(' -', x)
    print('wrote', out_path)
    sys.exit(1 if failures else 0)


if __name__ == '__main__':
    main()
