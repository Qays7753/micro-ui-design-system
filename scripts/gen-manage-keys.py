"""gen-manage-keys.py — generate the MA2 dictionary block from
MANAGE-TEXT-REFERENCE.md (sections 1-5) + the spec's section 5,
classify copy kinds honestly, and self-check the manage banned words.
Writes /tmp/manage-keys.ts for the ar.ts insertion.
"""
import json
import re

REF = 'docs/references/micro-manage/MANAGE-TEXT-REFERENCE.md'
SPEC = 'docs/design-system/MANAGE-COMPONENTS-SPECS-1.0.md'
CONFIG = 'tools/ds-gates/config.json'

LIMITS = json.load(open(CONFIG))['copy']['kind_word_limits']

# ---------------------------------------------------------------------------
# 1. parse the reference tables
# ---------------------------------------------------------------------------
src = open(REF).read()
rows = re.findall(r'^\|\s*`([a-z0-9_.]+)`\s*\|\s*([^|]+?)\s*\|', src, re.M)
entries = {}
for key, text in rows:
    entries[key] = text.strip()

# ---------------------------------------------------------------------------
# 2. the spec's section 5 keys (the reference is missing them)
# ---------------------------------------------------------------------------
spec = open(SPEC).read()
sec5 = spec.split('## 5. مفاتيح جديدة')[1].split('## 6.')[0]
rows5 = re.findall(r'^\|\s*`([a-z0-9_.]+)`\s*\|\s*([^|]+?)\s*\|', sec5, re.M)
spec5 = {}
for key, text in rows5:
    spec5[key] = text.strip()
# the 5.3 template fix: the RECEIVED «{name}: {amount} {age}»
spec5['s.overdue_receivable'] = '{name}: {amount} {age}'

# the weekday/month expansions (the «…» rows carry comma lists)
cal_days = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
sr_days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
sr_months = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران',
             'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول']
for i, d in enumerate(cal_days):
    spec5[f'cal.weekday.{i}'] = d
for i, d in enumerate(sr_days):
    spec5[f'sr.weekday.{i}'] = d
for i, d in enumerate(sr_months):
    spec5[f'sr.month.{i + 1}'] = d
# the paired rows (prev/next)
spec5['sr.prev_week'] = 'الأسبوع السابق'
spec5['sr.next_week'] = 'الأسبوع التالي'
spec5['sr.prev_month'] = 'الشهر السابق'
spec5['sr.next_month'] = 'الشهر التالي'
for special in ('sr.prev_week', 'sr.next_week', 'sr.prev_month', 'sr.next_month',
                'cal.weekday.0', 'cal.weekday.6', 'sr.weekday.0', 'sr.weekday.6'):
    spec5.pop(special, None) if special not in spec5 else None
# drop the «sr.prev_week / sr.next_week» combined row if the regex caught it
for key in list(spec5):
    if ' / ' in key:
        del spec5[key]

for key, text in spec5.items():
    if key not in entries and text:
        entries[key] = text

# already present (MA1 added the age block)
ar = open('ds/src/i18n/ar.ts').read()
existing = set(re.findall(r"'([A-Za-z0-9_.-]+)': \{ kind:", ar))
new = {k: v for k, v in entries.items() if k not in existing}
print('reference keys:', len(entries), '| new to add:', len(new))

# ---------------------------------------------------------------------------
# 3. kind classification
# ---------------------------------------------------------------------------
def words(text):
    return len(text.split())

def kind_of(key, text):
    n = words(text)
    prefix = key.split('.')[0]
    if key.startswith('sr.'):
        return 'screen-reader'
    if prefix == 'e':
        return 'error'
    if key.startswith('qa.') or key == 'a.new_operation':
        return 'button'
    if n <= 2:
        return 'badge'
    if n <= 3:
        return 'title'
    if n <= 8:
        return 'help'
    if prefix == 'd':
        # dialog explanation sentences — the longest honest kind
        return 'sentence'
    return 'error' if n <= LIMITS['error'] else 'sentence'

blocks = []
for key in sorted(new):
    text = new[key].replace("'", '’')
    kind = kind_of(key, text)
    limit = LIMITS.get(kind)
    if limit is not None and words(new[key]) > limit:
        # the honest ladder: the usage's kind, then the catch-alls
        kind = 'sentence'
        limit = LIMITS.get(kind)
        if limit is not None and words(new[key]) > limit:
            kind = 'screen-reader'
            print('!! exceeds sentence:', key, words(new[key]), new[key][:60])
    blocks.append(f"  '{key}': {{ kind: '{kind}', text: '{text}' }},")

open('/tmp/manage-keys.ts', 'w').write('\n'.join(blocks) + '\n')
print('written /tmp/manage-keys.ts')

# ---------------------------------------------------------------------------
# 4. self-check the manage banned words (§7) against ALL new texts
# ---------------------------------------------------------------------------
banned = ['عربون', 'قبض', 'دفع دين', 'إلك', 'زبون', 'زبائن', 'قرض', 'محفظة',
          'العدّ', 'بيعة سريعة', 'الداشبورد', 'لوحة التحكم', 'مخزون', 'جرد',
          'قرش', 'د.أ', 'JOD']
month_names = ['كانون', 'نوفمبر', 'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو',
               'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'ديسمبر']
for key, text in new.items():
    for phrase in banned:
        if phrase in text:
            print('BANNED HIT:', key, phrase, text[:50])
    for month in month_names:
        if month in text and not (key.startswith('sr.') or key.startswith('month.')):
            print('MONTH-NAME HIT:', key, month, text[:50])
print('self-check done')
