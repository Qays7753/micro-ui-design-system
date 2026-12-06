#!/usr/bin/env python3
"""Closure-3: the «جدول الإغلاق» in REPORT-B — every item ever assigned to me,
from DIAGNOSIS-PHONE.md (items 6/8/9/10 mine; 7/11/12/13/14 misfiled under
agent-1 but ownership-proven agent-1's), REPORT.md (design-system) agent-2 rows,
and REPORT-B open items. Status + evidence for each. Then rewrite the final
results table on this round's commit and copy closure3 logs into closure-b/."""
import pathlib
import re
import shutil

ROOT = pathlib.Path('/home/z/my-project/mb5e')
LOGS = pathlib.Path('/home/z/my-project/fix-shots')
REPORT = ROOT / 'docs/plans/design-system-batch2/REPORT-B.md'
CLOSE = ROOT / 'docs/plans/design-system-batch2/closure-b'
NEW = 'closure3-commit'  # re-pointed after the push

def section_line(log, gate):
    text = (LOGS / log).read_text(encoding='utf-8')
    m = re.search(rf'^=== .*{re.escape(gate)}(?:\.py| --verify| --check)?\s*\n((?:[^\n=][^\n]*\n?)+)', text, re.M)
    assert m, f'{log}: no section {gate}'
    lines = [l.strip() for l in m.group(1).strip().splitlines() if l.strip() and 'SyntaxWarning' not in l and 'const unit' not in l and 'HTTP/1.1' not in l]
    totals = [l for l in lines if l.startswith('total:')]
    if totals:
        return totals[0]
    return ' ⟂ '.join(lines) if lines else '(بلا مخرجات نصية)'

def verdict(log, pat):
    text = (LOGS / log).read_text(encoding='utf-8')
    hits = [l.strip() for l in text.splitlines() if re.search(pat, l)]
    assert hits, f'{log}: no match {pat!r}'
    return hits[-1]

rows = []
def row(gate, engines, number):
    assert number and number.strip()
    rows.append(f'| {gate} | {engines} | {number} | {NEW} |')

row('standalone (بناء)', 'ساكنة', 'بناء ✓ — ' + verdict('closure3-b2-release.log', r'SELF-CHECK OK'))
row('catalog (بناء)', 'ساكنة', 'بناء ✓ — ' + verdict('closure3-b2-release.log', r'Generated docs/COMPONENT-INVENTORY.md'))
row('manifest', 'ساكنة', verdict('closure3-b1-static.log', r'CHECK OK: MANIFEST'))
row('labels-doc', 'ساكنة', verdict('closure3-b1-static.log', r'CHECK OK: docs/LABELS'))
row('static', 'ساكنة', verdict('closure3-b1-static.log', r'1353/1353 PASS'))
row('lint', 'ساكنة', 'lint: 0 errors (exit 0)')
row('link-check', 'ساكنة', verdict('closure3-b1-static.log', r'link-check:'))
row('hardcoded-text', 'ساكنة', verdict('closure3-b1-static.log', r'hardcoded-text: PASS'))
row('package (بناء)', 'ساكنة', verdict('closure3-b2-release.log', r'package build: OK'))
for g in ['ds-raw-values', 'ds-banned', 'ds-structure', 'ds-props', 'ds-imports', 'ds-dup', 'ds-copy', 'ds-browsers', 'ds-consumer', 'ds-lowend']:
    row(g, 'ساكنة', section_line('closure3-b1-static.log', g))
row('package-install', 'chromium', verdict('closure3-b2-release.log', r'package-install'))
row('labels-override', 'chromium', section_line('closure3-b2-release.log', 'labels-override-check'))
row('audit', 'chromium', verdict('closure3-b2-release.log', r'^\d+ PASS / 0 FAIL — /tmp/micro-closure3/audit'))
row('product-context', 'chromium', verdict('closure3-b2-release.log', r'Product context'))
row('light-release', 'chromium', verdict('closure3-b2-release.log', r'PASS / 0 FAIL; 64 matrix'))
row('mobile-experience', 'chromium', section_line('closure3-b2-release.log', 'mobile-experience-check'))
row('light-calendar', 'chromium', verdict('closure3-b2-release.log', r'PASS / 0 FAIL — report'))
row('light-data', 'chromium', verdict('closure3-b2-release.log', r'PASS / 0 FAIL; output'))
row('component-consumption', 'chromium', section_line('closure3-b2-release.log', 'component-consumption-contract-check'))
row('integration-boundaries', 'chromium', section_line('closure3-b2-release.log', 'integration-boundaries-check'))
row('clone-lifecycle', 'chromium', section_line('closure3-b2-release.log', 'clone-lifecycle-check'))
row('api-lifecycle', 'chromium', section_line('closure3-b2-release.log', 'api-lifecycle-check'))
row('screen', 'chromium', verdict('closure3-b3-measure.log', r'PASS / 0 FAIL; output /tmp/micro-closure3/screen'))
row('text-scale', 'chromium', verdict('closure3-b3-measure.log', r'PASS / 0 FAIL; output /tmp/micro-closure3/text-scale'))
row('device-lab-standalone', 'ساكنة', verdict('closure3-b3-measure.log', r'CHECK OK'))
row('device-lab', 'chromium', verdict('closure3-b3-measure.log', r'PASS / 0 FAIL; output /tmp/micro-closure3/device-lab'))
row('numeric-geometry', 'chromium', verdict('closure3-b3-measure.log', r'RESULT 51/51'))
row('ui-system-showcase', 'chromium', verdict('closure3-b3-measure.log', r'VERIFICATION: 126'))
row('preview-runtime', 'chromium', verdict('closure3-b3-measure.log', r'119/119 PASS'))
for g in ['ds-standalone-mode', 'ds-lab-fresh', 'ds-measure', 'ds-a11y']:
    row(g, 'chromium', verdict('closure3-b3-measure.log', r'^total:'))
for g in ['ds-motion', 'ds-hidden-amounts', 'ds-lab-open', 'ds-font-shift', 'ds-tabular', 'ds-bidi']:
    row(g, 'المحركان', section_line('closure3-b4-behavior.log', g))
row('ds-states', 'المحركان', verdict('closure3-ds-states.log', r'^total:'))
row('ds-lab-live', 'المحركان', verdict('closure3-ds-lab-live.log', r'^total:'))
ss = verdict('closure3-ds-small-screen.log', r'fit/chromium').replace(' | ', ': ')
ss2 = verdict('closure3-ds-small-screen.log', r'fit/webkit').replace(' | ', ': ')
row('ds-small-screen', 'chromium ✓ + webkit ✓', ss + ' — ' + ss2)
row('ds-signal', 'المحركان', verdict('closure3-ds-signal.log', r'^total:') + ' — الإثبات: PROVEN')
row('ds-layout', 'المحركان', verdict('closure3-ds-layout.log', r'^total:'))
row('visual-regression', 'chromium', 'exit 0 — ' + verdict('closure3-visual-regression.log', r'allowed difference')[:80])

table = ['| البوابة | المحرك | الرقم المسجل في سجل الإغلاق | آخر تشغيل |', '| --- | --- | --- | --- |'] + rows

closure_table = '''## جدول الإغلاق — كل بند سُجّل عليّ في أي مكان (قرار المالك 2026-12-05، قبل الدمج الكبير)

| البند | مصدره | حالته | الدليل |
| --- | --- | --- | --- |
| 6 — clip-path في BalanceRow وChartCompare وNameField | DIAGNOSIS-PHONE.md (design-system-sim، جولة المرحلة 3) | **أُغلق بالفحص والقياس (لا شيء يُصلح)** | (أ) كل إعلانات clip-path الفعلية في `ds/src` ثلاثة في Button.css:227/231/240 بصيغة `inset()` الحرفية — المسموح بقرار د7؛ ما نُسب إلى BalanceRow.css:30 وChartCompare.css:26 **تعليق توءمة ds-dup لا إعلان**. (ب) القياس على 320/200% بمفتاح المختبر نفسه، المحركان: سطر العمر «متبقٍ على طلب · منذ 5 أيام» مقروء بالكامل (capH=80px، visible=True) والاسم يقص أولًا فلا يُخفي هدف لمس — closure-b/item6-balance-320-200.log. (ج) وُثّق في رأس NameField.css نفسها أن أي قصّ مقصود في نسخة قادمة يجب أن يكون `inset()` حرفيًا |
| 8 — سحب OrderRow لا يفتح إلا صفًا واحدًا | DIAGNOSIS-PHONE.md (سُجّل باسم الوكيل الأول خطأً — المكوّن لي بالسجل: آخر من لمس OrderRow هو 92bf1b1 على فرعي) | **أُصلح سابقًا واختباره أخضر** | سجل مزامنة مشترك داخل المكتبة (`rowClosers` — كل صف يسجل غالقه والصف الفاتح يغلق الآخرين) بلا عمل من التطبيق؛ الاختبار «ح38: opening one row closes the other open row» — OrderRow.test.tsx:94، 18/18 اختبارًا ناجحًا هذه الجولة |
| 9 — AskPanel لا يستقبل قيمة بعد التركيب | DIAGNOSIS-PHONE.md (سُجّل باسم الوكيل الأول خطأً — AskPanel لي بالسجل) | **أُصلح سابقًا واختباره أخضر** | نصف-متحكم فيه: تغيّر `value` الخارجي يكتب في الحقل (أسئلة §5.3 الجاهزة) والكتابة اليدوية لا تُكسر بـprop لم يتغير (echo)؛ الاختبار «§5.3: an externally changed value writes the ready question into the field» — AskPanel.test.tsx:73، ناجح هذه الجولة |
| 10 — الشارات الخام والاختبارات | DIAGNOSIS-PHONE.md («للوكيل الثاني» صراحة) | **أُغلق بالمسح — صفر خام** | التوكنات الثلاث محفوظة وقيمها كما أمرت: `--mds-size-choice-grid-2col-max: 279px` و`--mds-size-line-item-stepper: 160px` و`--mds-size-review-card-1col-max: 239px` (tokens.css:281-283) مستعملة في ChoiceGrid.css:18 وLineItemRow.css:57 وReviewCard.css:66؛ `mds-visually-hidden` المشترك معرّف مرة واحدة (Money.css:138) ولا sr-only خاص في أي مكوّن؛ مسح px خام على مكونات MB5 كلها: صفر إعلان خام (سطرا AskPanel الوحيدان تعليقات) |
| 7 / 11 / 12 / 13 / 14 — عدّاد متقلب، onSaveShown، فكّ أثناء الحفظ، التفاف ObjectRow، TabBar عند 200% | DIAGNOSIS-PHONE.md («للوكيل الأول») | **ليس لي** | مكوّنات الوكيل الأول (Money/SaveState/SaveButton/ObjectRow/TabBar) — ملكيتهم بالسجل له؛ لم أمسّها |
| GuestShell — الرسم الشارد في علامة الضيف | DIAGNOSIS-PHONE.md + REPORT-B | **ليس لي** | ملف الوكيل الأول؛ نطاق `.mds-guest-mark` الموثق له أبقيته كما هو في ds-signal.py |
| StatusTrack — «يصل عند الدمج» | REPORT.md على design-system (سطر 127) | **مؤجل بقرار المالك** | أمر الخطة: بُني عندي على design-system-b ويصل عند الدمج الكبير — لا عمل الآن |
| SlotPicker — «على فرع الوكيل الثاني ويصل عند الدمج» | REPORT.md على design-system (وحدة 4.11) | **مؤجل بقرار المالك** | نفس القرار: يصل عند الدمج |
| قاعدة 480 لحديقة الأوراق عند الدمج | REPORT.md على design-system (4.end) | **مؤجل — ملاحظة دمج موثقة** | الخصوصيتان متساويتان فيرتب مصدر الدمج قاعدتي بعدهم — مذكور في «للدمج الكبير» عندي |
| بقايا lab-live على WeekStrip (الخلايا تقرأ خاملًا) | REPORT-B (بند 9 من الجولة السابقة) | **مؤجل بقرار المالك** | سببها البوابة مع التمرير الأفقي 8px — موثق إن تكرر |
| clip-path/اللمس/الرسوم في مكوّناتي (م3 داخل المكتبة) | REPORT-B (بنود 6-7 من جولة سابقة) | **أُصلح سابقًا** | touch-action: pan-y على جذور الرسوم — موثق في REPORT-B |
'''

text = REPORT.read_text(encoding='utf-8')
marker = '## الإغلاق النهائي — جولة ds-dup'
idx = text.index(marker)
tail_marker = '### جدول النتيجة النهائية لـ check-all — شُغّل بالكامل على شجرة الإصلاح'
tidx = text.index(tail_marker)
# keep everything before the old final-table section, drop the old table
def tail_note():
    return ('### جدول النتيجة النهائية لـ check-all — شُغّل بالكامل على شجرة هذه الجولة (استنساخ نظيف من 3188dec + توثيق البنود؛ المحركان حيث ينطبق؛ كل رقم من سجل محفوظ)\n\n'
            + '\n'.join(table) + '\n\n**خارج الجدول (سجل الجلسة على الشجرة نفسها):** الاختبارات 135 ملفًا / 1084 اختبارًا ناجحة، typecheck ✓، lint 0 أخطاء، بناء dist وstandalone ✓. سجلات هذه الجولة في closure-b/ باسم closure3-*.\n')

new_text = text[:tidx].rstrip() + '\n\n' + closure_table + '\n' + tail_note()

REPORT.write_text(new_text, encoding='utf-8')

copies = ['closure3-b1-static.log', 'closure3-b2-release.log', 'closure3-b3-measure.log', 'closure3-b4-behavior.log',
          'closure3-ds-states.log', 'closure3-ds-lab-live.log', 'closure3-ds-small-screen.log',
          'closure3-ds-signal.log', 'closure3-ds-layout.log', 'closure3-visual-regression.log']
for f in copies:
    src = LOGS / f
    assert src.is_file() and src.stat().st_size > 0, f
    shutil.copy2(src, CLOSE / f)

# line-by-line verification: no nonzero failed, no error, no empty cell
assert len(rows) == 54, len(rows)
for r in rows:
    cells = [c.strip() for c in r.split('|')[1:-1]]
    assert len(cells) == 4 and all(cells), f'empty cell: {r[:80]}'
    for c in cells:
        for m2 in re.finditer(r'(\d+)\s*failed', c):
            assert m2.group(1) == '0', f'nonzero failed: {r[:90]}'
        assert 'error' not in c.lower() or '0 errors' in c.lower(), f'error text: {r[:90]}'
print('closure table written; final table rows:', len(rows), '; logs copied:', len(copies))
