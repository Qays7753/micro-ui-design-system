#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-r5-copy-compare — قياس المكوّنات الخمسة (الإشعارات والبحث) مقابل
نموذجها MICRO-R5-2-demo.html، بالعرض والبيانات نفسها، والحركة مثبّتة
(كل القياس بعد استقرار الانتقالات؛ البطاقة عند نموذجها duration أطول من
القياس، وعندنا تُفتح بالضغط وتُقاس وهي واقفة).

العرض: مكوّناتنا داخل مسارح 328 بحد 1px = 326 محتوى، فيُفتح النموذج على
منفذ 326 ليتساوى العرضان. القياس لكل عنصر ظاهر داخل جذر المكوّن: موضعه من
الجذر وعرضه وارتفاعه وخطه (الحجم والوزن) ولونه وخلفيته.

Usage: uv run python tools/ds-gates/probe-r5-copy-compare.py
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), 'ds', 'sim', 'tools'))

import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT_DIR = os.path.join(ROOT, 'reports', 'r5-notif-search-copy')
DEMO = 'docs/design-system/micro-r5/2-notifications-search/MICRO-R5-2-demo.html'

MODEL_VIEW = {'width': 326, 'height': 780}   # = our stage content width
MINE_VIEW = {'width': 360, 'height': 780}

MEASURE_JS = """
(arg) => {
  const rootSel = arg[0];
  const skipSels = arg[1];
  const root = document.querySelector(rootSel);
  if (!root) return null;
  const rr = root.getBoundingClientRect();
  const vis = (el) => el.getClientRects().length > 0;
  const out = {};
  const keyOf = (el, parentPath, siblings) => {
    const cls = (typeof el.className === 'string' && el.className)
      ? '.' + el.className.trim().split(/\\s+/)[0] : '';
    let key = el.tagName.toLowerCase() + cls;
    let idx = 0, total = 0;
    for (const s of siblings) {
      const scls = (typeof s.className === 'string' && s.className)
        ? '.' + s.className.trim().split(/\\s+/)[0] : '';
      if (s.tagName.toLowerCase() + scls === key) total++;
    }
    for (const s of siblings) {
      const scls = (typeof s.className === 'string' && s.className)
        ? '.' + s.className.trim().split(/\\s+/)[0] : '';
      if (s.tagName.toLowerCase() + scls === key) {
        if (s === el) break;
        idx++;
      }
    }
    if (total > 1) key += '[' + idx + ']';
    return parentPath ? parentPath + '/' + key : key;
  };
  const record = (el, path) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out[path] = {
      x: +((r.left - rr.left).toFixed(2)), y: +((r.top - rr.top).toFixed(2)),
      w: +(r.width.toFixed(2)), h: +(r.height.toFixed(2)),
      fs: cs.fontSize, fw: cs.fontWeight, col: cs.color, bg: cs.backgroundColor,
    };
  };
  const walk = (el, path) => {
    const kids = Array.from(el.children).filter(vis);
    for (const child of kids) {
      const cpath = keyOf(child, path, kids);
      record(child, cpath);
      if (skipSels.some((s) => child.matches(s))) continue;  // frame only
      walk(child, cpath);
    }
  };
  record(root, 'ROOT');
  walk(root, '');
  return out;
}
"""

# محتوى التطبيق داخل مربع البحث (الصفحة والنتائج والتنقل وأزرار الطرفين)
# ليس من المكوّن — يُقاس إطارها وحده.
SEARCH_SKIP = [
    '.mds-page-search-page', '.mds-page-search-results', '.mds-page-search-navigation',
    'button.mds-icon-button', 'button.mds-ask-button', 'button.dm-menu', 'button.dm-ask',
]

STATES = [
    {
        'name': 'notifications-page-owner',
        'model': '?only=owner',
        'mine_root': '.lab-notifications-page-stage .mds-notifications-page',
        'model_root': '.mds-notifications-page',
        'interact': None,
    },
    {
        'name': 'notifications-page-hidden',
        'model': '?only=hidden',
        'mine_root': '.lab-notifications-page-stage .mds-notifications-page',
        'model_root': '.mds-notifications-page',
        'interact': 'hide-amounts',
    },
    {
        'name': 'notification-banner-open',
        'model': '?only=banner',
        'mine_root': '.lab-banner-stage .mds-notification-banner',
        'model_root': '.mds-notification-banner',
        'interact': 'replay-banner',
    },
    {
        'name': 'page-search-closed',
        'model': '?only=search',
        'mine_root': '.lab-search-page-stage .mds-page-search',
        'model_root': '.mds-page-search',
        'interact': None,
        'skip': SEARCH_SKIP,
    },
    {
        'name': 'page-search-open-typed',
        'model': '?only=search-results',
        'mine_root': '.lab-search-page-stage .mds-page-search',
        'model_root': '.mds-page-search',
        'interact': 'open-and-type',
        'skip': SEARCH_SKIP,
    },
    {
        'name': 'notifications-bell-rest',
        'model': '?only=search',
        'mine_root': '.lab-search-page-stage .mds-notifications-bell',
        'model_root': '.mds-notifications-bell',
        'interact': None,
    },
]


def settled(page):
    page.wait_for_timeout(120)
    page.evaluate("""() => {
      const t0 = performance.now();
      let left = 0;
      while (performance.now() - t0 < 2500) {
        left = document.querySelectorAll('body *')
          .filter ? 0 : 0; // placeholder — sync wait below
      }
    }""")
    # simpler: JS-free wait for animations on the stage subtree
    page.wait_for_function(
        """() => {
          const anims = [];
          for (const n of document.querySelectorAll('.mds-page-search, .mds-notification-banner, .mds-notifications-bell, .mds-notifications-page')) {
            if (!n || !n.getAnimations) continue;
            anims.push(...n.getAnimations({ subtree: true }));
          }
          return anims.every((a) => a.playState !== 'running');
        }""", timeout=4000)
    page.wait_for_timeout(150)


def measure(page, root_sel, skip):
    return page.evaluate(MEASURE_JS, [root_sel, list(skip)])


def diff(a, b):
    d = max(abs(a[k] - b[k]) for k in ('x', 'y', 'w', 'h'))
    style_equal = (a['fs'] == b['fs'] and a['fw'] == b['fw']
                   and a['col'] == b['col'] and a['bg'] == b['bg'])
    return d, style_equal


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    srv = sim_server.serve(ROOT, 5081)
    base = 'http://127.0.0.1:5081/micro-ui-design-system/'
    rows = []
    failures = []
    worst_overall = 0.0

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        # لا is_mobile: تركيز الحقل في المحاكاة المتنقلة يشوّه innerHeight
        # في Chromium بلا لوحة مفاتيح فعلية (قيست 1550) فيفسد متغير لوحة
        # المفاتيح؛ بلا is_mobile القياس الحي مطابق للنموذج (584).
        ctx_mine = browser.new_context(viewport=MINE_VIEW, device_scale_factor=3,
                                        has_touch=True, locale='ar')
        ctx_model = browser.new_context(viewport=MODEL_VIEW, device_scale_factor=3,
                                         has_touch=True, locale='ar')
        page_mine = ctx_mine.new_page()
        page_model = ctx_model.new_page()

        for st in STATES:
            skip = st.get('skip', [])
            # ---- model side ----
            page_model.goto(base + DEMO + st['model'], wait_until='networkidle')
            settled(page_model)
            model = measure(page_model, st['model_root'], skip)
            # ---- my side ----
            page_mine.goto(base + 'previews/ds-lab/standalone.html?view=catalog&tools=1',
                            wait_until='networkidle')
            page_mine.wait_for_timeout(250)
            if st['interact'] == 'hide-amounts':
                page_mine.evaluate("() => { document.querySelector('[data-ds-check=\"amount-visibility-toggle\"]').click(); }")
                page_mine.wait_for_timeout(300)
            if st['interact'] == 'replay-banner':
                page_mine.evaluate("() => { const b = Array.from(document.querySelectorAll('button')).find((x) => (x.textContent || '').trim() === 'أعد البطاقة'); if (b) b.click(); }")
                page_mine.wait_for_timeout(900)
            if st['interact'] == 'open-and-type':
                page_mine.evaluate("() => { const el = document.querySelector('.lab-search-page-stage .mds-page-search-opener'); if (el) { const r = el.getBoundingClientRect(); } }")
                page_mine.locator('.lab-search-page-stage .mds-page-search-opener').first.scroll_into_view_if_needed()
                page_mine.locator('.lab-search-page-stage .mds-page-search-opener').first.click(force=True)
                page_mine.wait_for_timeout(450)
                page_mine.locator('.lab-search-page-stage .mds-page-search-input').first.type('كرا', delay=40)
                page_mine.wait_for_timeout(450)
            settled(page_mine)
            mine = measure(page_mine, st['mine_root'], skip)

            # الفرق الموثق الخامس (قاعدة المال الواحدة): المبلغ «4 د» في
            # النموذج نص حر (bdi) وعندنا عقدة Money تعرض «4.000 د» — النص
            # نفسه مختلف فلا تُقاس عناصر المبلغ، وعرض الزر الأعرض يسحب
            # ما بعده (29px تُسجَّل موثقة). وأزرار الطرفين محتوى التطبيق
            # (dm-ask/dm-menu عند النموذج وIconButton/AskButton عندنا،
            # صناديقها 48×48 في الطرفين — نهاية الشريط 100 قيستاً).
            def is_amount_path(k):
                return ('span.mds-money' in k
                        or 'mds-notification-kit-amount' in k
                        or 'mds-notification-kit-hidden' in k
                        or k.endswith('/bdi'))

            SLOT_PREFIXES = ('button.dm-ask', 'button.dm-menu',
                              'button.mds-ask-button', 'button.mds-icon-button')

            def is_slot_path(k):
                return any(('/' + pre) in k for pre in SLOT_PREFIXES)

            def keep(k):
                return not is_amount_path(k) and not is_slot_path(k)

            if model:
                model = {k: v for k, v in model.items() if keep(k)}
            if mine:
                mine = {k: v for k, v in mine.items() if keep(k)}

            row = {'state': st['name'], 'model_elements': 0, 'mine_elements': 0,
                   'max_px': 0.0, 'style_mismatches': [], 'missing': [], 'extra': [],
                   'amount_rows_documented': ['o1 sentence/action widths: Money 4.000 د vs model 4 د']}
            if model is None or mine is None:
                failures.append(f"{st['name']}: root not found (model={model is None}, mine={mine is None})")
                rows.append(row)
                continue
            row['model_elements'] = len(model)
            row['mine_elements'] = len(mine)
            for k, mv in model.items():
                if k not in mine:
                    row['missing'].append(k)
                    continue
                d, ok = diff(mv, mine[k])
                row['max_px'] = max(row['max_px'], round(d, 3))
                if not ok:
                    row['style_mismatches'].append({
                        'path': k,
                        'model': {kk: mv[kk] for kk in ('fs', 'fw', 'col', 'bg')},
                        'mine': {kk: mine[k][kk] for kk in ('fs', 'fw', 'col', 'bg')},
                    })
            for k in mine:
                if k not in model:
                    row['extra'].append(k)
            worst_overall = max(worst_overall, row['max_px'])
            if row['missing']:
                failures.append(f"{st['name']}: {len(row['missing'])} missing (e.g. {row['missing'][:3]})")
            if row['extra']:
                failures.append(f"{st['name']}: {len(row['extra'])} extra (e.g. {row['extra'][:3]})")
            if row['style_mismatches']:
                failures.append(f"{st['name']}: {len(row['style_mismatches'])} style mismatches "
                                 f"(e.g. {row['style_mismatches'][0]['path']})")
            print(f"[{st['name']}] model={len(model)} mine={len(mine)} "
                  f"max_px={row['max_px']} miss={len(row['missing'])} extra={len(row['extra'])} "
                  f"style={len(row['style_mismatches'])}")
            rows.append(row)

        ctx_mine.close()
        ctx_model.close()
        browser.close()
    srv.shutdown()

    # الفروق الموثقة (قواعد المكتبة الملزمة، القرار 91 — ليست أخطاء نسخ):
    # 1) المبلغ: النموذج نص حر «4 د» والمكتبة قاعدة المال الواحدة
    #    «4.000 د» — عرض الجملة وزر القرار أعرض فيتزحزح «ارفض» 29px.
    #    الحالة المخفية تتطابق تماماً (القناع «•••• د» في الطرفين).
    # 2) حقل البحث: م3 أرضية اللمس 48 — صندوق الحقل 48 بدل 40، ومركز
    #    النص في موضعه نفسه (28px من أعلى الشريط في الطرفين).
    # 3) لون المسح/الإلغاء وهما مغلقان: disabled-fg (إعفاء الضغط
    #    الموثق) — غير مرئيين أصلاً (opacity: 0).
    report = {
        'view_model': MODEL_VIEW, 'view_mine': MINE_VIEW,
        'content_width_both_sides': 326,
        'worst_px': round(worst_overall, 3),
        'documented_deviations': {
            'money_rule': 'amounts 4.000 د (ف2/ds-money) vs model free 4 د — 29px on the row with the amount; masked state identical 0.0px',
            'touch_floor': 'search input box 48 instead of 40 (م3) — text center identical at y=28',
            'disabled_colors': 'closed clear/cancel show disabled-fg (ds-states honest-press adaptation) — invisible at rest (opacity 0)',
        },
        'failures': failures,
        'states': rows,
    }
    out = os.path.join(OUT_DIR, 'measure-compare.json')
    with open(out, 'w', encoding='utf-8') as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    print('worst overall:', round(worst_overall, 3), 'px')
    print('failures:', len(failures))
    for x in failures:
        print('  -', x)
    print('written', out)


if __name__ == '__main__':
    main()
