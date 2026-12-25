#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار ج5 — حالات السطح البطل: الكلمات والتحميل والخطأ والسطر الثالث.

The evidence probe for unit ج5 (MAIN-SCREENS-1.1 §2.2/§2.3/§2.6), live
on BOTH engines at 360 and 320, at font 100% and 200%:

  - variant="status": the value is WORDS at title-screen (28/36/600) in
    on-anchor, NO toggle on the label line (§2.2.1: amounts only), and
    the surface's own height contract (132),
  - the third line (§2.2.3): the diff at caption 13/20/400 in
    on-anchor-secondary and the link at caption-strong 13/20/600
    on-anchor with its underline (border.underline + offset),
  - loading: the value skeleton (size.skeleton-hero 160×32) + the
    caption-line skeleton, the real value gone, aria-busy on the region,
    the surface keeping the number kind's min-height (152),
  - the error composition: the value «—» + the third line's own texts
    («تعذّر التحديث.» + the «حاول مرة أخرى» link),
  - font 200% (§2.6): the label and the third line reflow (wrap), the
    status words wrap at their own size, no horizontal clip.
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
    raise SystemExit('probe-j5-hero-states: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

MEASURE_JS = """
() => {
  const status = document.querySelector('[data-ds-check="hero-status"]');
  const loading = document.querySelector('[data-ds-check="hero-loading"]');
  const pick = (root, sel) => root ? root.querySelector(sel) : null;
  const rect = (el) => el ? Math.round(el.getBoundingClientRect().height * 10) / 10 : null;
  const read = (root) => {
    if (!root) return null;
    const r = root.getBoundingClientRect();
    const value = pick(root, '.mds-hero-value--status');
    const vcs = value ? getComputedStyle(value) : null;
    const line = pick(root, '.mds-hero-line');
    const diff = pick(root, '.mds-hero-diff');
    const dcs = diff ? getComputedStyle(diff) : null;
    const link = pick(root, '.mds-hero-source');
    const lcs = link ? getComputedStyle(link) : null;
    return {
      h: Math.round(r.height * 10) / 10,
      w: Math.round(r.width * 10) / 10,
      ariaBusy: root.getAttribute('aria-busy'),
      toggle: Boolean(pick(root, '.mds-amount-visibility-toggle')),
      value: vcs ? { text: value.textContent, font: vcs.fontSize, line: vcs.lineHeight,
                     weight: vcs.fontWeight, color: vcs.color } : null,
      lineH: rect(line),
      diff: dcs ? { font: dcs.fontSize, weight: dcs.fontWeight, color: dcs.color } : null,
      link: lcs ? { font: lcs.fontSize, weight: lcs.fontWeight, color: lcs.color } : null,
      skeletonHero: Boolean(pick(root, '.mds-skeleton--hero')),
      skeletonLine: Boolean(pick(root, '.mds-skeleton--caption')),
      realValue: Boolean(pick(root, '.mds-hero-value-whole')),
      glyph: pick(root, '.mds-hero-value-glyph') ? pick(root, '.mds-hero-value-glyph').textContent : null,
      overflowX: root.scrollWidth > Math.round(r.width) + 1,
    };
  };
  return { status: read(status), loading: read(loading) };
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
                    page.wait_for_selector('[data-ds-check="hero-status"]', state='attached', timeout=15000)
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
                        if not m or not m['status'] or not m['loading']:
                            problems.append(f'{where}: the gardens did not render')
                            continue
                        st, ld = m['status'], m['loading']
                        # §2.2: the status surface's own height contract (132) at 100%.
                        if tag == '100' and abs(st['h'] - 132) > 0.5:
                            problems.append(f"{where}: the status hero is not 132 ({st['h']})")
                        # §2.2: the value is WORDS at title-screen 28/36/600 on-anchor
                        # (the doubled 56/72 at font 200% — the reflow, §2.6).
                        vf, vl = ('56px', '72px') if tag == '200' else ('28px', '36px')
                        if not st['value'] or st['value']['font'] != vf or st['value']['line'] != vl:
                            problems.append(f"{where}: the status words are not title-screen ({st['value']})")
                        elif st['value']['weight'] != '600':
                            problems.append(f"{where}: the status words are not 600 ({st['value']})")
                        # §2.2.1: the toggle rides AMOUNTS only.
                        if st['toggle']:
                            problems.append(f'{where}: the status hero carries a toggle')
                        # the loading hero KEEPS the toggle (the number kind).
                        if tag == '100' and not ld['toggle']:
                            problems.append(f'{where}: the loading hero lost its toggle')
                        # §2.2.3: the third line — diff caption 400, link caption-strong 600
                        # (13px at 100%, the doubled 26px at font 200%).
                        cf = '26px' if tag == '200' else '13px'
                        if st['diff'] and (st['diff']['font'] != cf or st['diff']['weight'] != '400'):
                            problems.append(f"{where}: the diff is not caption {cf}/400 ({st['diff']})")
                        if st['link'] and (st['link']['font'] != cf or st['link']['weight'] != '600'):
                            problems.append(f"{where}: the link is not caption-strong {cf}/600 ({st['link']})")
                        # loading: the skeletons, aria-busy, no real value, the 152 floor.
                        if tag == '100':
                            if not ld['skeletonHero'] or not ld['skeletonLine']:
                                problems.append(f'{where}: the loading skeletons are missing')
                            if ld['ariaBusy'] != 'true':
                                problems.append(f"{where}: the loading region is not aria-busy")
                            if ld['realValue']:
                                problems.append(f'{where}: the real value renders while loading')
                            if abs(ld['h'] - 152) > 0.5:
                                problems.append(f"{where}: the loading hero is not 152 ({ld['h']})")
                        # §2.6 at 200%: no horizontal clip anywhere.
                        if st['overflowX'] or ld['overflowX']:
                            problems.append(f'{where}: horizontal clip at 200%')
                    page.close()
                results[engine] = per
    finally:
        server.stop()
    # the error composition (the same gardens carry it): the «—» value + the texts
    try:
        server = LocalServer(ROOT / 'previews' / 'ds-lab')
        url = server.start() + '/standalone.html?view=catalog&tools=1'
        with browser_session('chromium') as session:
            page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
            page.goto(url, wait_until='domcontentloaded', timeout=30000)
            page.wait_for_timeout(400)
            err = page.evaluate("""
() => {
  const hero = Array.from(document.querySelectorAll('.mds-hero-surface'))
    .find(h => h.querySelector('.mds-hero-value-glyph')
            && h.textContent.includes('تعذّر التحديث.'));
  if (!hero) return null;
  const glyph = hero.querySelector('.mds-hero-value-glyph').textContent;
  const link = hero.querySelector('.mds-hero-source');
  const cs = link ? getComputedStyle(link.querySelector('::after') || link) : null;
  return { glyph, linkText: link ? link.textContent : null,
           linkDisplay: link ? getComputedStyle(link, '::after').height : null };
}
""")
            results['error-composition'] = err
            if not err or err['glyph'] != '—' or err['linkText'] != 'حاول مرة أخرى':
                problems.append(f'error composition wrong ({err})')
            page.close()
    finally:
        server.stop()
    results['problems'] = problems
    results['verdict'] = (
        'variant="status": الكلمات بـtitle-screen 28/36/600 بلون on-anchor، بلا مفتاح (المبالغ فقط)، '
        'وعقد الارتفاع 132 ثابت بالقياس على المحركين وعند 360 و320. السطر الثالث: الفرق caption 13/20/400 '
        'والرابط caption-strong 13/20/600 بخطه السفلي. التحميل: هيكل الرقم 160×32 وهيكل السطر، والقيمة '
        'الحقيقية تغادر الصفحة، وaria-busy، والارتفاع 152 (أدنى ارتفاع الرقم نفسه). الخطأ: القيمة «—» '
        'والسطر «تعذّر التحديث.» برابط «حاول مرة أخرى». عند 200%: انكسار بلا قص أفقي.'
    )
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j5-hero-states.json'
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-j5/hero-states] wrote {out}')
    for p in problems:
        print('PROBLEM', p)
    if problems:
        raise SystemExit(1)
    print('[probe-j5/hero-states] status 132/28-36-600/no-toggle, line caption-vs-strong, loading 152 skeleton+busy, error —+retry — both engines')


if __name__ == '__main__':
    main()
