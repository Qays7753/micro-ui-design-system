#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح — عيب 40: ActionBar بلا خانة معلومات في بدايته.

DIAGNOSIS-PHONE (جولة التصليح، عيب 40): مواصفة التوصيل 3.3 (O-05
§الترتيب العام 5) تطلب في بداية الشريط سطر سعر من سطرين — «caption»
«السعر المتوقع» وتحته `Money` compact «4 د» — والمتاح كان زرًا نصيًا
بفعل واحد بسطر واحد: لا يقبل ReactNode (فلا سطران)، وكل نص معلوماتي
يصير زرًا قابلًا للتركيز بلا فعل حين لا يُمرَّر onRetry (فخ القلب
الميت في #39).

المسبار يثبت الإصلاح حيًّا على المحركين (360، خط 100% و200%):
  - عيّنة سطر السعر (`action-bar-price`): خانة معلومات في بداية
    الشريط من سطرين (caption فوق وMoney تحت)، صفر عناصر تفاعلية
    داخلها، والزر الأساسي يملأ ما تبقى (23.20)؛ ولمسة حقيقية على
    «راجع الطلب» تقلب السعر «4 د» ⇄ «3.5 د» — الخانة تتحدث ولا
    تُلمس.
  - عيّنة الثانوي المعلوماتي (`action-bar-caption-info`): caption بلا
    onRetry نص ساكن (SPAN بطلية الزر) لا زر ميت — زر الشريط واحد.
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
    raise SystemExit('probe-bar-info: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
(sel) => {
  const row = document.querySelector(sel);
  if (!row) return null;
  const bar = row.querySelector('.mds-action-bar');
  if (!bar) return null;
  const info = bar.querySelector('.mds-action-bar-info');
  const caption = bar.querySelector('.mds-action-bar-caption');
  const barRect = bar.getBoundingClientRect();
  const overflow = (el) => {
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return Math.round((Math.max(0, barRect.left - r.left) + Math.max(0, r.right - barRect.right)) * 10) / 10;
  };
  return {
    buttons: bar.querySelectorAll('button').length,
    hasInfo: !!info,
    infoFirst: bar.firstElementChild === info,
    infoButtons: info ? info.querySelectorAll('button, a, input, [tabindex]').length : null,
    infoInteractiveCount: info ? info.querySelectorAll('[role="button"]').length : null,
    infoLines: info ? Array.from(info.children).map((c) => c.textContent.trim()) : null,
    infoOverflow: overflow(info),
    captionOverflow: overflow(caption),
    hasCaptionSpan: !!caption,
    captionTag: caption ? caption.tagName : null,
    deadSecondary: !!bar.querySelector('.mds-action-bar-secondary') && !bar.querySelector('.mds-action-bar-secondary').textContent,
    // the VISUAL money text only — .textContent over the whole mds-money
    // would glue the screen-reader sentence («4 دينار») onto the glyphs
    moneyText: info ? (info.querySelector('.mds-money-visual') ? info.querySelector('.mds-money-visual').textContent.trim() : null) : null,
    primaryW: bar.querySelector('.mds-action-bar-primary')
      ? Math.round(bar.querySelector('.mds-action-bar-primary').getBoundingClientRect().width * 10) / 10
      : null,
    barW: Math.round(barRect.width * 10) / 10,
  };
}
"""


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
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="action-bar-price"]', state='attached', timeout=15000)
                page.wait_for_timeout(400)
                price100 = page.evaluate(MEASURE_JS, '[data-ds-check="action-bar-price"]')
                caption100 = page.evaluate(MEASURE_JS, '[data-ds-check="action-bar-caption-info"]')
                # a REAL touch on «راجع الطلب» — the price must refresh
                tapRefreshed = None
                if price100 and price100['hasInfo']:
                    btn = page.query_selector('[data-ds-check="action-bar-price"] .mds-action-bar-primary')
                    if btn:
                        before = page.evaluate(MEASURE_JS, '[data-ds-check="action-bar-price"]')['moneyText']
                        btn.tap(timeout=5000)
                        page.wait_for_timeout(300)
                        after = page.evaluate(MEASURE_JS, '[data-ds-check="action-bar-price"]')['moneyText']
                        tapRefreshed = before != after
                # 200%: the two-line block grows inside the bar, no escape
                page.evaluate(
                    "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                    ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                )
                page.wait_for_timeout(500)
                price200 = page.evaluate(MEASURE_JS, '[data-ds-check="action-bar-price"]')
                results[engine] = {
                    'price100': price100,
                    'caption100': caption100,
                    'price200': price200,
                    'tapRefreshed': tapRefreshed,
                }
                page.close()
    finally:
        server.stop()

    for engine, per in results.items():
        p100, c100, p200 = per['price100'], per['caption100'], per['price200']
        if not p100:
            problems.append(f'{engine}: the price specimen did not measure')
            continue
        if phase == 'before' and not p100['hasInfo']:
            problems.append(f'{engine}: DEFECT LIVE — no info slot exists (leadingContent absent before the fix)')
        if phase == 'after':
            if not p100['hasInfo']:
                problems.append(f'{engine}: the info slot did not render')
            elif not p100['infoFirst']:
                problems.append(f'{engine}: the info block is not at the bar\'s start')
            elif p100['infoButtons'] > 0:
                problems.append(f"{engine}: the info block carries {p100['infoButtons']} interactive elements")
            elif p100['buttons'] != 1:
                problems.append(f'{engine}: the bar carries {p100["buttons"]} buttons (the primary must be the only one)')
            elif not per['tapRefreshed']:
                problems.append(f"{engine}: a real touch did not refresh the price ({p100['moneyText']!r} stuck)")
            if p200 and p200['infoOverflow'] > 0.5:
                problems.append(f"{engine}@200%: the info block escapes the bar by {p200['infoOverflow']}px")
            # Money compact's visible glyphs: the number and its unit —
            # the spacing between them is the LAYOUT token gap (a flex
            # gap, not a text space), so textContent reads «4د».
            if p100['moneyText'] != '4د':
                problems.append(f"{engine}: Money compact renders {p100['moneyText']!r} not «4د» (number + unit)")
        if c100:
            if phase == 'after':
                if not c100['hasCaptionSpan']:
                    problems.append(f'{engine}: the informational caption renders no static span')
                elif c100['buttons'] != 1:
                    problems.append(f'{engine}: the informational caption still rides a button ({c100["buttons"]} buttons)')
                elif c100['captionOverflow'] > 0.5:
                    problems.append(f"{engine}: the informational caption escapes the bar by {c100['captionOverflow']}px")
            if phase == 'before' and c100['buttons'] > 1:
                problems.append(f'{engine}: DEFECT LIVE — caption without onRetry rides a dead button ({c100["buttons"]} buttons)')

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / f'bar-info-{phase}.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-bar-info/{phase}] wrote {out}')
    for engine, per in results.items():
        if engine in ('problems', 'out'):
            continue
        p, c = per['price100'], per['caption100']
        print(
            f"  {engine}: info={p['hasInfo'] if p else None} lines={p['infoLines'] if p else None} money={p['moneyText'] if p else None} "
            f"tapRefreshed={per['tapRefreshed']} | caption-span={c['hasCaptionSpan'] if c else None} buttons={c['buttons'] if c else None} "
            f"overflow200={per['price200']['infoOverflow'] if per['price200'] else None}"
        )
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if phase == 'after':
            raise SystemExit(1)
        print(f'[probe-bar-info/{phase}] the defect is live (as the before evidence should show)')
    else:
        print(f'[probe-bar-info/{phase}] the contract holds: the info slot rides the bar\'s start, never a button')


if __name__ == '__main__':
    main()
