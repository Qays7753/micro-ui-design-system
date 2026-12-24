#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""config-green-money.py — إدخالان في tools/ds-gates/config.json يجعلان بوابتي
ds-props وds-raw-values خضرتين على ملفات Money:

1. srDebt في unified_props (+ ملاحظته): كلمة الدين للقارئ وحدها («لك 45 ديناراً»)
   من القرار 85 §6 — خاصية بيانات نصية من التطبيق، لا قيمة تصميم.
   (وصلت في 9e3c983a0 بلا قاموس — البوابة حمراء على main منذها.)
2. 350px في raw_values_allowlist لـMoney.css: شرط media query لدرجة التقليص
   الثانية داخل بلاطات 2×2 وحدها (ف18) — نقطة كسر عرض الشاشة لا قيمة تصميم،
   ولا نقاط كسر في tokens.json. (وصلت في 75625b293 بلا إعفاء — البوابة حمراء
   على main منذها.)
"""
import json
from pathlib import Path

CFG = Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates' / 'config.json'
c = json.loads(CFG.read_text(encoding='utf-8'))

# 1) srDebt — unified_props (alphabetical) + note
props = c['unified_props']
if 'srDebt' not in props:
    props.insert(props.index('srLabel'), 'srDebt')
notes = c['unified_props_notes']
notes['srDebt'] = ("Money's screen-reader debt word («لك 45 ديناراً» — القرار 85 §6: "
                   "العين ترى الرقم الملوّن بلا كلمة والعناوين تحمل المعنى؛ كلمة الدين "
                   "للقارئ وحده) — نص بيانات من التطبيق، لا قيمة تصميم. وصل في 9e3c983a0 "
                   "ونُسي في القاموس فاحمرّت بوابة ds-props على main.")

# 2) 350px — raw_values_allowlist for Money.css
al = c.setdefault('raw_values_allowlist', {})
money_key = 'ds/src/components/Money/Money.css'
entry = {
    "value": "350px",
    "reason": ("The @media (max-width: 350px) CONDITION of the second shrink step — a "
               "VIEWPORT BREAKPOINT, not a design value: breakpoints are not on the token "
               "scale (tokens.json carries no breakpoints) and the container-query lesson "
               "(ListingCard ق5) does not apply to a viewport media query. The rule itself "
               "is scoped to .mds-tile .mds-money--lg.mds-money--shrunk ALONE — the 2×2 "
               "tile's own second step to amount-row 16 so «1,472.000 د» never leaves the "
               "«عليك» tile on narrow screens; money outside tiles never touches it."),
    "refs": ("القرار 85 ف18 + §8-1 (MICRO-MONEY-3.0)؛ قياس المسبار tile-money-escapes "
             "(122px في منطقة قيمة 104px على عرض 320) في reports/money-longname-85؛ "
             "النمط: إعفاء ContextBar ‏240px بنفس السبب (شرط لا قيمة)"),
}
lst = al.setdefault(money_key, [])
if not any(e.get('value') == '350px' for e in lst):
    lst.append(entry)

CFG.write_text(json.dumps(c, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('srDebt in unified_props:', 'srDebt' in c['unified_props'])
print('350px allowlisted:', any(e.get('value') == '350px'
      for e in c['raw_values_allowlist'].get(money_key, [])))
print('config valid JSON, keys:', len(c))
