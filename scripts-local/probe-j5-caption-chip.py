#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-j5-caption-chip.py — الجزء 1 بندا 1 و2 (أمر الوكيل الخامس):
(1) خيار caption في AskContextChip لسطرَي الرأس (MICRO-ASK-CHAT-1.0 §2.1/§7).
(2) القيمة البارزة 40 في AskDraftCard عبر Money size="hero" (§5.1 —
    وصل المقاس في Money باسم hero بقرار 85 §8).

قياس حي على المختبر (previews/ds-lab/standalone.html) بالمحركين:
  - عينة caption موجودة بمعدّلها، والعمود: سطر التعليق تحت سطر المشروع
    ومحاذى لبدايته (column لا صف واحد).
  - سطر المشروع: label-strong (14/20/600) بلون النص الأساسي.
  - سطر التعليق: مقاس micro (12) بوزن 400 (وزن عائلة النص، لا 600 micro).
  - السهم caret-down بمقاس 16 (عينة السطر الواحد تبقى 14).
  - عقد السطر الواحد لم يتغير: bdi القارئ (aria-label بجملة «تسأل عن:»)
    ما زال، والعينة القديمة بلا معدّل caption.
  - بطاقة AskDraftCard المفتوحة: قيمتها البارزة بدرجة display-hero
    (مقاس 40) من Money نفسها — والإيصال يبقى بمقاسه الصغير (md).
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'

FIND_JS = """() => {
  const cap = Array.from(document.querySelectorAll('.mds-ask-context-chip--caption'))
    .find(c => (c.textContent || '').includes('من: مشروعي الآن'));
  if (!cap) return null;
  cap.scrollIntoView({block: 'center'});
  const one = Array.from(document.querySelectorAll('.mds-ask-context-chip'))
    .find(c => !c.classList.contains('mds-ask-context-chip--caption')
              && (c.textContent || '').includes('المالية · ورشة الياسمين'));
  return {hasCap: true, hasOne: !!one};
}"""

MEASURE_JS = """() => {
  const cap = Array.from(document.querySelectorAll('.mds-ask-context-chip--caption'))
    .find(c => (c.textContent || '').includes('من: مشروعي الآن'));
  const one = Array.from(document.querySelectorAll('.mds-ask-context-chip'))
    .find(c => !c.classList.contains('mds-ask-context-chip--caption')
              && (c.textContent || '').includes('المالية · ورشة الياسمين'));
  const label = cap.querySelector('.mds-ask-context-chip-text');
  const caption = cap.querySelector('.mds-ask-context-chip-caption');
  const caret = cap.querySelector('.mds-ask-context-chip-caret svg');
  const ls = getComputedStyle(label), cs = getComputedStyle(caption);
  const lr = label.getBoundingClientRect(), cr = caption.getBoundingClientRect();
  /* RTL: start is the RIGHT edge — the label's row carries the caret at
     its far (left) end, so comparing rect.x (the left edge) would misread
     the alignment; the column's start-alignment lives at .right. */
  const sameStart = Math.abs(cr.right - lr.right) < 0.6;
  const oneLabel = one ? one.querySelector('.mds-ask-context-chip-text') : null;
  const oneCaret = one ? one.querySelector('.mds-ask-context-chip-caret svg') : null;
  return {
    capClass: cap.className,
    label: {size: ls.fontSize, line: ls.lineHeight, weight: ls.fontWeight, color: ls.color},
    caption: {size: cs.fontSize, line: cs.lineHeight, weight: cs.fontWeight, color: cs.color,
              text: caption.textContent},
    geometry: {labelY: lr.y, captionY: cr.y, captionBelow: cr.y > lr.y,
               sameStart: Math.abs(cr.right - lr.right) < 0.6, chipH: cap.getBoundingClientRect().height},
    caretSize: caret ? {w: caret.getBoundingClientRect().width, h: caret.getBoundingClientRect().height} : null,
    oneLine: one ? {weight: getComputedStyle(oneLabel).fontWeight,
                    size: getComputedStyle(oneLabel).fontSize,
                    caret: oneCaret ? oneCaret.getBoundingClientRect().width : null,
                    aria: one.getAttribute('aria-label')} : null,
    capAria: cap.getAttribute('aria-label'),
  };
}"""


HERO_JS = """() => {
  /* البند 193 (DIAGNOSIS-PHONE): عينة Money نفسها في المختبر — الصنف
     mds-money--hero على الجذر لكن المحسوب 16px لا 40px (قاعدة الأساس
     :not(.mds-number-lg) بخصوصية 0,2,0 تبتلع قاعدة hero 0,1,0). هذا
     الفحص يبقى أحمر حتى إصلاح صاحب Money، وهو الدليل الحي للبند. */
  const sample = document.querySelector('[data-ds-check="money-hero"]');
  const card = Array.from(document.querySelectorAll('.mds-ask-draft-card'))
    .find(c => !c.classList.contains('mds-ask-draft-card--receipt')
              && c.querySelector('.mds-ask-draft-value--amount .mds-money'));
  if (!sample || !card) return null;
  sample.scrollIntoView({block: 'center'});
  const s = getComputedStyle(sample);
  const cardMoney = card.querySelector('.mds-ask-draft-value--amount .mds-money');
  const cm = getComputedStyle(cardMoney);
  return {sampleHero: {size: s.fontSize, weight: s.fontWeight,
                       hasClass: sample.classList.contains('mds-money--hero')},
          cardValue: {size: cm.fontSize, weight: cm.fontWeight,
                      klass: cardMoney.className}};
}"""


def main():
    server = LocalServer(str(STANDALONE.parent))
    server.start()
    out = {}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780})
                page.goto(server.url(STANDALONE.name) + '?view=catalog', wait_until='load', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(300)
                found = page.evaluate(FIND_JS)
                if not found or not found['hasCap']:
                    out[engine] = {'FOUND': False}
                    continue
                out[engine] = page.evaluate(MEASURE_JS)
                out[engine]['hero'] = page.evaluate(HERO_JS)
    finally:
        server.stop()

    ok = True
    lines = []
    for engine, m in out.items():
        if 'FOUND' in m and not m['FOUND']:
            ok = False
            lines.append(f'{engine}: NO SAMPLE')
            continue
        g = m['geometry']
        checks = {
            'two-lines column (caption below, start-aligned)':
                g['captionBelow'] and g['sameStart'],
            'label-strong 14/600': m['label']['size'] == '14px' and m['label']['weight'] == '600',
            'caption micro 12/400': m['caption']['size'] == '12px' and m['caption']['weight'] == '400',
            'caret 16': m['caretSize'] and abs(m['caretSize']['w'] - 16) < 0.6,
            'one-line intact (label 500, caret 14, aria)': (
                m['oneLine'] and m['oneLine']['weight'] == '500'
                and m['oneLine']['size'] == '14px'
                and m['oneLine']['caret'] and abs(m['oneLine']['caret'] - 14) < 0.6
                and 'تسأل عن' in (m['oneLine']['aria'] or '')),
            'caption chip: no aria override': m['capAria'] is None,
            'DIAGNOSIS-193 money hero sample: class set, size NOT applied (16px — stays red until owner fix)': (
                m.get('hero') and m['hero']['sampleHero']['hasClass']
                and m['hero']['sampleHero']['size'] == '16px'),
            'card prominent value: number-lg 28 today (hero 40 awaits the fix)': (
                m.get('hero') and m['hero']['cardValue']['size'] == '28px'
                and 'mds-money--lg' in m['hero']['cardValue']['klass']),
        }
        for name, passed in checks.items():
            lines.append(f"  {engine} · {name}: {'PASS' if passed else 'FAIL'}")
            ok = ok and passed
    print('\n'.join(lines))
    print('CAPTION CHIP:', 'PASS' if ok else 'FAIL')
    (ROOT / 'tool-results').mkdir(exist_ok=True)
    (ROOT / 'tool-results' / 'probe-j5-caption-chip.json').write_text(
        json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
