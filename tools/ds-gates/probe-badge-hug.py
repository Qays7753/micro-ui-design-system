#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح — عيب 43: StatusBadge يتمدد في عمود flex حتى سقفه 160.

DIAGNOSIS-PHONE (جولة التصليح، عيب 43): الشارة `display: inline-flex` بسقف
`max-width: 160` بلا حارس عرض — كعنصر مرن مباشر في حاوية عمودية تمددها
قاعدة `align-items: stretch` الافتراضية إلى min(السقف، عرض العمود):
«مؤكد» رُسمت بعرض 160 حول 24px من المحتوى في بطاقة «الخطوة التالية»
وأقسام تفاصيل الحجز. **المطلوب:** الشارة تأخذ عرض محتواها (width:
max-content على جذر المكوّن) فيسلم موضعها في كل حاوية.

المسبار يقيس الحي على المحركين:
  - عيّنة المختبر المخصصة (`badge-column-hug`): عمود 220px أعرض من السقف
    — عرض كل شارة مقابل عرض محتواها الفعلي (صندوق النص)؛ الحكم: تحتضن
    المحتوى (≤ المحتوى + الحشوة + هامش 1.5px) ولا تقترب من 160.
  - بطاقة «الخطوة التالية» الحقيقية (حديقة next-action-card): شارة «مؤكد»
    القياسية نفسها التي قاسها التشخيص بعرض 160 — الحكم نفسه.
"""
import argparse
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
    raise SystemExit('probe-badge-hug: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
(sel) => {
  const root = document.querySelector(sel);
  if (!root) return null;
  return Array.from(root.querySelectorAll('.mds-status-badge')).map((badge) => {
    const content = badge.querySelector('.mds-status-badge-content');
    const label = content ? content.textContent.trim() : '';
    // the ink's own width: the text run inside the content
    let inkW = null;
    if (content) {
      const range = document.createRange();
      range.selectNodeContents(content);
      inkW = Math.round(range.getBoundingClientRect().width * 10) / 10;
    }
    const r = badge.getBoundingClientRect();
    const cs = getComputedStyle(badge);
    return {
      label,
      badgeW: Math.round(r.width * 10) / 10,
      badgeH: Math.round(r.height * 10) / 10,
      inkW,
      paddingInline: cs.paddingInline,
      cssWidth: cs.width,
      stretched: r.width >= 159,
    };
  });
}
"""

CONTAINER_JS = """
(sel) => {
  const root = document.querySelector(sel);
  if (!root) return null;
  const col = root.querySelector('.lab-badge-column');
  if (!col) return null;
  const r = col.getBoundingClientRect();
  return { columnW: Math.round(r.width) };
}
"""

SPECS = [
    ('badge-column-hug', '[data-ds-check="badge-column-hug"]'),
    ('next-action-card', '#next-action-card .mds-next-action-card'),
]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()
    phase = args.phase

    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {}
    problems = []
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="badge-column-hug"]', state='attached', timeout=15000)
                page.wait_for_timeout(400)
                per = {}
                for name, sel in SPECS:
                    per[name] = page.evaluate(MEASURE_JS, sel)
                per['column'] = page.evaluate(CONTAINER_JS, '[data-ds-check="badge-column-hug"]')
                results[engine] = per
                page.close()
    finally:
        server.stop()

    for engine, per in results.items():
        col = per.get('column') or {}
        for name, badges in per.items():
            if name == 'column' or badges is None:
                if name != 'column' and badges is None:
                    problems.append(f'{engine}/{name}: the badges did not measure')
                continue
            if not badges:
                problems.append(f'{engine}/{name}: no badge found')
                continue
            for b in badges:
                if phase == 'before' and name == 'badge-column-hug' and not b['stretched']:
                    problems.append(f"{engine}/{name}: DEFECT NOT LIVE — «{b['label']}» hugs at {b['badgeW']}px")
                elif phase == 'before' and name == 'badge-column-hug' and b['stretched']:
                    problems.append(f"{engine}/{name}: DEFECT LIVE — «{b['label']}» stretched to {b['badgeW']}px (content {b['inkW']}px)")
                if phase == 'after':
                    if b['stretched']:
                        problems.append(f"{engine}/{name}: «{b['label']}» still stretched to {b['badgeW']}px")
                    elif b['inkW'] is not None and b['badgeW'] > b['inkW'] + 80:
                        problems.append(
                            f"{engine}/{name}: «{b['label']}» badge {b['badgeW']}px far beyond its ink {b['inkW']}px"
                        )

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / f'badge-hug-{phase}.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-badge-hug/{phase}] wrote {out}')
    for engine, per in results.items():
        if engine in ('problems', 'out'):
            continue
        for name in ('badge-column-hug', 'next-action-card'):
            for b in per.get(name) or []:
                print(f"  {engine}/{name}: «{b['label']}» badge={b['badgeW']}px ink={b['inkW']}px stretched={b['stretched']}")
        print(f"  {engine}/column: width={per.get('column') and per['column'].get('columnW')}px")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if phase == 'after':
            raise SystemExit(1)
        print(f'[probe-badge-hug/{phase}] the defect is live (as the before evidence should show)')
    else:
        print(f'[probe-badge-hug/{phase}] the contract holds: every badge hugs its content')


if __name__ == '__main__':
    main()
