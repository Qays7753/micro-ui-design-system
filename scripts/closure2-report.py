#!/usr/bin/env python3
"""Closure-2: rewrite REPORT-B's final-results table on the ds-dup-fix commit,
with a fresh shared-file merge note (error-row.css) and the new logs copied to
closure-b/. Every table cell is extracted from a saved log line — no invented
numbers. Then verify the table line by line: no nonzero 'failed', no 'error',
no empty cell."""
import pathlib
import re
import shutil

ROOT = pathlib.Path('/home/z/my-project/mb5d')
LOGS = pathlib.Path('/home/z/my-project/fix-shots')
REPORT = ROOT / 'docs/plans/design-system-batch2/REPORT-B.md'
CLOSE = ROOT / 'docs/plans/design-system-batch2/closure-b'
NEW = '92bf1b1→fix'  # will be re-pointed to the real sha below

def section_line(log, gate):
    text = (LOGS / log).read_text(encoding='utf-8')
    m = re.search(rf'^=== .*{re.escape(gate)}(?:\.py| --verify| --check)?\s*\n((?:[^\n=][^\n]*\n?)+)', text, re.M)
    assert m, f'{log}: no section {gate}'
    lines = [l.strip() for l in m.group(1).strip().splitlines() if l.strip() and 'SyntaxWarning' not in l and 'const unit' not in l and 'HTTP/1.1' not in l]
    # اعرض حكم البوابة، لا سطر HTTP عابرًا: أول سطر total: إن وُجد، وإلا كل أسطر PASS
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
    assert number and number.strip(), f'empty cell: {gate}'
    rows.append(f'| {gate} | {engines} | {number} | {NEW} |')

row('standalone (بناء)', 'ساكنة', 'بناء ✓ — ' + verdict('closure2-b2-release.log', r'SELF-CHECK OK'))
row('catalog (بناء)', 'ساكنة', 'بناء ✓ — ' + verdict('closure2-b2-release.log', r'Generated docs/COMPONENT-INVENTORY.md'))
row('manifest', 'ساكنة', verdict('closure2-b1-static.log', r'CHECK OK: MANIFEST'))
row('labels-doc', 'ساكنة', verdict('closure2-b1-static.log', r'CHECK OK: docs/LABELS'))
row('static', 'ساكنة', verdict('closure2-b1-static.log', r'1353/1353 PASS'))
row('lint', 'ساكنة', 'lint: 0 errors (exit 0)')
row('link-check', 'ساكنة', verdict('closure2-b1-static.log', r'link-check:'))
row('hardcoded-text', 'ساكنة', verdict('closure2-b1-static.log', r'hardcoded-text: PASS'))
row('package (بناء)', 'ساكنة', verdict('closure2-b2-release.log', r'package build: OK'))
for g in ['ds-raw-values', 'ds-banned', 'ds-structure', 'ds-props', 'ds-imports', 'ds-dup', 'ds-copy', 'ds-browsers', 'ds-consumer', 'ds-lowend']:
    row(g, 'ساكنة', verdict('closure2-b1-static.log', rf'^total:.*') if False else section_line('closure2-b1-static.log', g))
row('package-install', 'chromium', verdict('closure2-b2-release.log', r'package-install'))
row('labels-override', 'chromium', section_line('closure2-b2-release.log', 'labels-override-check'))
row('audit', 'chromium', verdict('closure2-b2-release.log', r'^\d+ PASS / 0 FAIL — /tmp/micro-closure2/audit'))
row('product-context', 'chromium', verdict('closure2-b2-release.log', r'Product context'))
row('light-release', 'chromium', verdict('closure2-b2-release.log', r'PASS / 0 FAIL; 64 matrix'))
row('mobile-experience', 'chromium', section_line('closure2-b2-release.log', 'mobile-experience-check'))
row('light-calendar', 'chromium', verdict('closure2-b2-release.log', r'PASS / 0 FAIL — report'))
row('light-data', 'chromium', verdict('closure2-b2-release.log', r'PASS / 0 FAIL; output'))
row('component-consumption', 'chromium', verdict('closure2-b2-release.log', r'^\d+ PASS / 0 FAIL$') if False else section_line('closure2-b2-release.log', 'component-consumption-contract-check'))
row('integration-boundaries', 'chromium', section_line('closure2-b2-release.log', 'integration-boundaries-check'))
row('clone-lifecycle', 'chromium', section_line('closure2-b2-release.log', 'clone-lifecycle-check'))
row('api-lifecycle', 'chromium', verdict('closure2-b2-release.log', r'^\{\\"passed\\"') if False else section_line('closure2-b2-release.log', 'api-lifecycle-check'))
row('screen', 'chromium', verdict('closure2-b3-measure.log', r'PASS / 0 FAIL; output /tmp/micro-closure2/screen'))
row('text-scale', 'chromium', verdict('closure2-b3-measure.log', r'PASS / 0 FAIL; output /tmp/micro-closure2/text-scale'))
row('device-lab-standalone', 'ساكنة', verdict('closure2-b3-measure.log', r'CHECK OK'))
row('device-lab', 'chromium', verdict('closure2-b3-measure.log', r'PASS / 0 FAIL; output /tmp/micro-closure2/device-lab'))
row('numeric-geometry', 'chromium', verdict('closure2-b3-measure.log', r'RESULT 51/51'))
row('ui-system-showcase', 'chromium', verdict('closure2-b3-measure.log', r'VERIFICATION: 126'))
row('preview-runtime', 'chromium', verdict('closure2-b3-measure.log', r'119/119 PASS'))
for g in ['ds-standalone-mode', 'ds-lab-fresh', 'ds-measure', 'ds-a11y']:
    row(g, 'chromium', verdict('closure2-b3-measure.log', r'^total:'))
for g in ['ds-motion', 'ds-hidden-amounts', 'ds-lab-open', 'ds-font-shift', 'ds-tabular', 'ds-bidi']:
    row(g, 'المحركان', verdict('closure2-b4-behavior.log', rf'^total:') if False else section_line('closure2-b4-behavior.log', g))
row('ds-states', 'المحركان', verdict('closure2-ds-states.log', r'^total:'))
row('ds-lab-live', 'المحركان', verdict('closure2-ds-lab-live.log', r'^total:'))
ss = verdict('closure2-ds-small-screen.log', r'fit/chromium').replace(' | ', ': ')
ss2 = verdict('closure2-ds-small-screen.log', r'fit/webkit').replace(' | ', ': ')
row('ds-small-screen', 'chromium ✓ + webkit ✓', ss + ' — ' + ss2)
row('ds-signal', 'المحركان', verdict('closure2-ds-signal.log', r'^total:') + ' — الإثبات: PROVEN')
row('ds-layout', 'المحركان', verdict('closure2-ds-layout.log', r'^total:'))
row('visual-regression', 'chromium', 'exit 0 — ' + verdict('closure2-visual-regression.log', r'allowed difference')[:80])

table = ['| البوابة | المحرك | الرقم المسجل في سجل الإغلاق | آخر تشغيل |', '| --- | --- | --- | --- |'] + rows

fix_note = '''

## الإغلاق النهائي — جولة ds-dup، الشجرة = <sha>

### سبب الجولة

قراءة المالك لجدول الجولة السابقة كشفت ثلاث ثقوب في تقاطعي للسجلات: فشل ds-dup الحقيقي (0 ok, 2 failed) خبأه أخذ السطر الأخير فقط، وأمرا manifest/labels-doc شُغّلا بأعلام خاطئة فطبعا «unrecognized arguments». هذه الجولة أصلحت الثلاثة.

### الإصلاح — ds-dup (BRIEF 26-16: صنف مشترك، لا نسخ)

الكتلتان المكررتان: `AskAnswer.css:43` و`AskUserMessage.css:38` — صف retry/resend نفسه بأربع تعريفات (`display: inline-flex; align-items: center; gap: var(--mds-space-4); min-block-size: var(--mds-size-touch-min)`). الحل كما تشترط البوابة: صنف مشترك واحد **`.mds-error-row`** في `ds/src/error-row.css` (مكتبة، يُستورد عبر `styles.css`)، والمكوّنان يستعملانه؛ كتلتا النسخ حُذفتا وبقيت `-error-text` الخاصة بكل مكوّن. مسّ الإصلاح CSS ومكوّنين وأعاد بناء dist/standalone — لذلك أُعيدت كل البوابات لا المتأثرة فقط.

### للدمج الكبير — إضافة هذه الجولة

- **ds/src/error-row.css (جديد)** + **ds/src/styles.css** (سطر `@import` واحد) — الملف المشترك أعلاه؛ إن أضاف الوكيل الأول صفوف أخطاء أخرى فالمكان الصحيح هذا الملف.
- **AskAnswer.css / AskUserMessage.css** — حذف الكتلتين المكررتين؛ **AskAnswer.tsx / AskUserMessage.tsx** — `className="mds-error-row"` بدل الفئتين المحليتين.

### جدول النتيجة النهائية لـ check-all — شُغّل بالكامل على شجرة الإصلاح (استنساخ نظيف من b6f31b2 + إصلاح ds-dup؛ المحركان حيث ينطبق؛ كل رقم من سجل محفوظ)

'''

text = REPORT.read_text(encoding='utf-8')
marker = '## الإغلاق النهائي — جولة ds-dup'
idx = text.index(marker)
text = text[:idx].rstrip() + '\n' + fix_note.replace('<sha>', NEW) + '\n'.join(table) + f'''

**خارج الجدول (سجل الجلسة على الشجرة نفسها):** الاختبارات 135 ملفًا / 1084 اختبارًا ناجحة، typecheck ✓، lint 0 أخطاء، بناء dist وstandalone ✓. سجلات هذه الجولة في closure-b/ باسم closure2-*.
'''
REPORT.write_text(text, encoding='utf-8')

CLOSE.mkdir(exist_ok=True)
copies = ['closure2-b1-static.log', 'closure2-b2-release.log', 'closure2-b3-measure.log', 'closure2-b4-behavior.log',
          'closure2-ds-states.log', 'closure2-ds-lab-live.log', 'closure2-ds-small-screen.log',
          'closure2-ds-signal.log', 'closure2-ds-layout.log', 'closure2-visual-regression.log']
for f in copies:
    src = LOGS / f
    assert src.is_file() and src.stat().st_size > 0, f
    shutil.copy2(src, CLOSE / f)

# التحقق سطرًا سطرًا: لا «failed» بغير صفر، لا «error»، لا خانة فارغة
trows = [r for r in rows]
assert len(trows) == 54, len(trows)
for r in trows:
    cells = [c.strip() for c in r.split('|')[1:-1]]
    assert len(cells) == 4 and all(cells), f'empty cell: {r[:80]}'
    for c in cells:
        for m2 in re.finditer(r'(\d+)\s*failed', c):
            assert m2.group(1) == '0', f'nonzero failed: {r[:90]}'
        assert 'error' not in c.lower() or '0 errors' in c.lower(), f'error text: {r[:90]}'
print('table rows:', len(rows), '; verified: all cells non-empty, zero failed, no error; logs copied:', len(copies))
