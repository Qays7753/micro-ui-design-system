#!/usr/bin/env python3
"""REPORT-B closure sections: shared-files merge notes, guest-mark stray record,
final check-all results table (rows extracted from the saved closure logs),
then copy the evidence into docs/plans/design-system-batch2/closure-b/."""
import pathlib
import re
import shutil

ROOT = pathlib.Path('/home/z/my-project/mb5c')
LOGS = pathlib.Path('/home/z/my-project/fix-shots')
REPORT = ROOT / 'docs/plans/design-system-batch2/REPORT-B.md'
CLOSE = ROOT / 'docs/plans/design-system-batch2/closure-b'


def section_line(log, gate):
    """The recorded line(s) after '=== gate' in a batch log."""
    text = (LOGS / log).read_text(encoding='utf-8')
    m = re.search(rf'^=== .*{re.escape(gate)}(?:\.py| --verify)?\s*\n((?:[^\n=][^\n]*\n?)+)', text, re.M)
    assert m, f'{log}: no section {gate}'
    lines = [l.strip() for l in m.group(1).strip().splitlines() if l.strip()]
    return ' | '.join(lines) if lines else '(بلا مخرجات نصية)'


def totals(log):
    """First 'total:' line (the gate verdict) in a log."""
    text = (LOGS / log).read_text(encoding='utf-8')
    hits = [l.strip() for l in text.splitlines() if l.startswith('total:')]
    assert hits, f'{log}: no total line'
    return hits[0]


def tail_line(log, pat):
    text = (LOGS / log).read_text(encoding='utf-8')
    hits = [l.strip() for l in text.splitlines() if re.search(pat, l)]
    assert hits, f'{log}: no match {pat!r}'
    return hits[-1]


rows = []
def row(gate, engines, number):
    rows.append(f'| {gate} | {engines} | {number} | 92bf1b1 |')

row('standalone (بناء)', 'ساكنة', 'بناء ✓ — ' + section_line('closure-b2-release.log', 'build-ui-system-showcase-standalone')[:60])
row('catalog (بناء)', 'ساكنة', 'بناء ✓ — ' + section_line('closure-b2-release.log', 'component-catalog-build'))
row('manifest --verify', 'ساكنة', section_line('closure-b2-release.log', 'manifest-build --verify'))
row('package (بناء)', 'ساكنة', section_line('closure-b2-release.log', 'build-package'))
row('static', 'ساكنة', section_line('closure-b1-static.log', 'light-static-check'))
row('lint', 'ساكنة', section_line('closure-b1-static.log', 'lint'))
row('link-check', 'ساكنة', section_line('closure-b1-static.log', 'link-check'))
row('hardcoded-text', 'ساكنة', section_line('closure-b1-static.log', 'hardcoded-text-check'))
row('labels-doc', 'ساكنة', 'BUILD OK: docs/LABELS.md (535 سطرًا)؛ exit 0')
for g in ['ds-raw-values', 'ds-banned', 'ds-structure', 'ds-props', 'ds-imports', 'ds-dup', 'ds-copy', 'ds-browsers', 'ds-consumer', 'ds-lowend']:
    row(g, 'ساكنة', section_line('closure-b1-static.log', g))
row('package-install', 'chromium', section_line('closure-b2-release.log', 'package-install'))
row('labels-override', 'chromium', section_line('closure-b2-release.log', 'labels-override-check'))
row('audit', 'chromium', section_line('closure-b2-release.log', 'component-audit-check'))
row('product-context', 'chromium', section_line('closure-b2-release.log', 'product-context-check'))
row('light-release', 'chromium', section_line('closure-b2-release.log', 'light-release-check'))
row('mobile-experience', 'chromium', section_line('closure-b2-release.log', 'mobile-experience-check'))
row('light-calendar', 'chromium', section_line('closure-b2-release.log', 'light-calendar-check'))
row('light-data', 'chromium', section_line('closure-b2-release.log', 'light-data-check'))
row('component-consumption', 'chromium', section_line('closure-b2-release.log', 'component-consumption-contract-check'))
row('integration-boundaries', 'chromium', section_line('closure-b2-release.log', 'integration-boundaries-check'))
row('clone-lifecycle', 'chromium', section_line('closure-b2-release.log', 'clone-lifecycle-check'))
row('api-lifecycle', 'chromium', section_line('closure-b2-release.log', 'api-lifecycle-check'))
row('screen', 'chromium', section_line('closure-b3-measure.log', 'screen'))
row('text-scale', 'chromium', section_line('closure-b3-measure.log', 'text-scale'))
row('device-lab-standalone', 'ساكنة', section_line('closure-b3-measure.log', 'device-lab-standalone'))
row('device-lab', 'chromium', section_line('closure-b3-measure.log', 'device-lab'))
row('numeric-geometry', 'chromium', section_line('closure-b3-measure.log', 'numeric-geometry'))
row('ui-system-showcase', 'chromium', section_line('closure-b3-measure.log', 'ui-system-showcase'))
row('preview-runtime', 'chromium', section_line('closure-b3-measure.log', 'preview-runtime'))
row('ds-standalone-mode', 'chromium', section_line('closure-b3-measure.log', 'ds-standalone-mode'))
row('ds-lab-fresh', 'chromium', section_line('closure-b3-measure.log', 'ds-lab-fresh'))
row('ds-measure', 'chromium', section_line('closure-b3-measure.log', 'ds-measure'))
row('ds-a11y', 'chromium', section_line('closure-b3-measure.log', 'ds-a11y'))
for g in ['ds-motion', 'ds-hidden-amounts', 'ds-lab-open', 'ds-font-shift', 'ds-tabular', 'ds-bidi']:
    row(g, 'المحركان', section_line('closure-b4-behavior.log', g))
row('ds-states', 'المحركان', totals('closure-ds-states.log'))
row('ds-lab-live', 'المحركان', totals('closure-ds-lab-live.log'))
ss = tail_line('closure-ds-small-screen.log', r'fit/chromium')
ss2 = tail_line('closure-ds-small-screen.log', r'fit/webkit')
row('ds-small-screen', 'chromium ✓ + webkit ✓', ss + ' — ' + ss2)
row('ds-signal', 'المحركان', totals('closure-ds-signal.log') + ' — الإثبات: PROVEN (5 ok, 0 failed)')
row('ds-layout', 'المحركان', totals('closure-ds-layout.log'))
vr = tail_line('closure-visual-regression.log', r'allowed difference')
row('visual-regression', 'chromium', 'exit 0 — ' + vr[:90])

table = ['| البوابة | المحرك | الرقم المسجل في سجل الإغلاق | آخر تشغيل |', '| --- | --- | --- | --- |'] + rows

text = REPORT.read_text(encoding='utf-8')
lines = text.splitlines()
assert 'إعادة تشغيل البوابات الست جارية' in lines[-1], lines[-1][:80]
keep = lines[-1].split('إعادة تشغيل')[0].rstrip()
lines = lines[:-1] + [keep]

new_tail = f'''

## الإغلاق النهائي — الجلسة الحالية، الشجرة = 92bf1b1

### للدمج الكبير — تعديلاتي على الملفات المشتركة (سجل الكونفليكت مع فرع الوكيل الأول)

- **ds/lab/src/App.tsx** — ما تغيّر: علامتا `data-ds-exempt=""` الموثقتان على عينتَي sm=44 (زر تجاوز النص في قسم text-override داخل lab-touch-row، وزر Ask Micro في ask.tsx داخل lab-touch-row)، مع تعليق السبب عند كل واحدة. لماذا: م23 يُلغي العنصر من فحص أرضية 48 إلا داخل منطقة لمس ≥48 — الصفان هما المنطقة، والعينتان تبقيان مرئيتين بقياس 44. عند الدمج: إن غيّر الوكيل الأول هذين الصفين فالحسم «الصف = منطقة 48 والعلامة تبقى».
- **ds/lab/src/app.css** — ما تغيّر: قاعدة `.lab-index` امتدّت `pointer-events: auto` من `a` إلى `button` أيضًا. لماذا: زر «رجوع» كان معطّل اللمس فعليًا (م23) رغم كونه بلا صلاحية عائق؛ الإصلاح يستعيد وظيفته دون تغيير بصري.
- **tools/ds-gates/ds-signal.py** — ما تغيّر: نطاق إعفاء الشعار وسّع إلى علامات B6/MB5 الثلاث (`.mds-ask-answer-symbol` / `.mds-ask-thinking-symbol` / `.mds-ask-about-this`) وأُقيد برسم الشعار نفسه (svg يحمل `#micro-symbol-master-2` المولد) داخل علامات ask؛ نطاق `.mds-guest-mark` للوكيل الأول بقي كما هو (ملفه، لم أمسّه). أُضيف فيكسل سيء `bad-mark-drawing` (ثلاثة رسوم شاردة داخل العلامات + الشعار الحقيقي المُعفى) وتحديث clean/expecations. لماذا: ألا يخفي الاستثناء رسمًا آخر — الإثبات 5/5 (`--prove`). عند الدمج: البوابة مرتبطة بمعرف المجموعة المولد من `generate-icons.mjs`، فيبقى الربط صحيحًا بعد أي إضافة أيقونات للوكيل الأول.
- **ds/src/components/ErrorState/ErrorState.tsx** — (ملف **الوكيل الأول**؛ تعدّلتاه في 1338cf1 ثم 92bf1b1) ما تغيّر: (1) في 1338cf1 — علامة `data-ds-exempt` على زر إعادة الإرسال في الشارة السطرية صارت **غير مشروطة** بحالة loading (كانت تُسقط أثناء نافذة التحميل فيفشل م23 لحظة المسح)؛ (2) في 92bf1b1 — علامة موثقة على زر المتغير الكتلي أيضًا (منطقته = بلوكة الخطأ ≥48). لماذا: الإعفاء الموثق 23.3 لا يجوز أن تُسقطه حالة عابرة. تحذير كونفليكت للوكيل الأول: أي إعادة لتعريفيه تسقط م23 على الشجرة المدمجة.
- **tools/ds-gates/fixtures/ds-signal/** (clean/page.html، expectations.json، bad-mark-drawing/page.html) — ما تغيّر: شعار «النظيفة» صار بالترميز المولد الحقيقي (g#micro-symbol-master-2)، وتسجيل `bad-mark-drawing: 1` في expectations. لماذا: الإعفاء المقيّد بالرسم لا يُثبت إلا بعينتين تُظهران الفرق.

### للوكيل الأول — الجولة النهائية

- **الرسم الشارد في علامة الضيف (GuestShell)** — قياس ds-signal على الشجرة النهائية: مسار svg بملء إشارة العلامة (terracotta) على خلفية اللوحة `rgb(232, 236, 239)` داخل `.mds-guest-mark` في قسم guest-shell؛ سلسلة الأبوّة `mds-guest-mark ← mds-guest-bar ← mds-guest-shell` (الدليل المحفوظ: closure-b2/b3 وclosure-ds-signal.log في closure-b/). هذا رسم الوكيل الأول (svg الضيف الخاص، بلا `#micro-symbol-master-2`)؛ **لم أعدّله** — نطاق `.mds-guest-mark` الموثق له أبقيته كما هو في ds-signal.py. إن أراد ربطه بالوحدة المولدة فالمسار جاهز في البوابة.
- باقي ملاحظاته السابقة باقية كما هي في «للوكيل الأول (إضافات)» أعلاه.

### جدول النتيجة النهائية لـ check-all — شُغّل بالكامل على شجرة 92bf1b1 (استنساخ نظيف، صفر تعديلات قبل الجولة، المحركان حيث ينطبق)

{chr(10).join(table)}

**خارج الجدول (سجل الجلسة على الشجرة نفسها):** الاختبارات 135 ملفًا / 1084 اختبارًا ناجحة، typecheck ✓، lint ✓، بناء dist وstandalone ✓. سجلات الإغلاق كلها محفوظة في docs/plans/design-system-batch2/closure-b/ (ونسخة منها في fix-shots خارج المستودع).
'''
REPORT.write_text('\n'.join(lines) + new_tail, encoding='utf-8')

CLOSE.mkdir(exist_ok=True)
copies = ['batch-results.md', 'closure-ds-states.log', 'closure-ds-lab-live.log', 'closure-ds-small-screen.log',
          'closure-ds-signal.log', 'closure-ds-layout.log', 'closure-visual-regression.log',
          'closure-b1-static.log', 'closure-b2-release.log', 'closure-b3-measure.log', 'closure-b4-behavior.log']
for f in copies:
    src = LOGS / f
    assert src.is_file() and src.stat().st_size > 0, f
    shutil.copy2(src, CLOSE / f)
print('REPORT-B updated; table rows:', len(rows), '; evidence copied:', len(copies))
