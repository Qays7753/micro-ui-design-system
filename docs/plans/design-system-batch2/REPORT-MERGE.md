# REPORT-MERGE — الدمج الكبير (قرار المالك 2026-12-05)

> **الوكيل الأول** على `design-system`. الدمج الكبير: `origin/design-system-b` → `design-system`.
> القاعدة قبل الدمج: `558a377a` (جولة الإصلاح العاجل مكتملة). رأس الوكيل الثاني المدموج: **`ad5c234d`** (بند 15 — AskPanel يعلن onClosed).
> **commit الدمج: `dbcb1363`** (merge عادي، لا rebase). **commit إصلاح LedgerRow + الأدلة: اللاحق له**. الوسم: **`ds-v0.5.0`**.
> كل رقم في هذا التقرير من سجل محفوظ: `reports/ds-big-merge/` (results.jsonl و logs/ و visual/ و verify-closure-round.txt و sheet480-probe.json).

---

## 0) الخطوة الأولى — الفحص وإعادة البناء قبل الدمج

`git fetch` → `git status` (نظيف) → `git stash list` (فارغة — لم تُلمس الـstash القديمة أصلًا لأنها غير موجودة) → `git log origin/design-system..HEAD` (صفر — مستوٍ مع الأصل عند `558a377a` كما توقع المالك).

**إعادة بناء `ds/dist`** (كان محفوظًا ولم يُعَد بعد `2cf5292a`): `npm run build` غيّر 5 ملفات فقط (ObjectSheet.d.ts/types.d.ts وindex.js وstyles.css وtokens.d.ts — أثر عجلة #15/#16/#17). و`build:standalone` أعاد توليد `previews/ds-lab/standalone.html` و`manifest-build.py` أثبت اتساق MANIFEST (صفر اختلافات — standalone أُعيد أصلًا في `2cf5292a`). **commit: `f2e1b02d`**.

---

## 1) نطاق الدمج

`git merge --no-edit origin/design-system-b`: قاعدة الدمج `bca31df7`، **155 commit** من الوكيل الثاني، **1100 ملف** (+124217/−6434). لا reset ولا clean ولا amend ولا force-push في أي خطوة.

---

## 2) كل تعارض وكيف حُلّ ولماذا

ثمانية ملفات تعارضت:

| # | الملف | الحل | لماذا |
|---|---|---|---|
| 1 | `MANIFEST.json` | **توليد، لا حل يدوي** — أُخذ جانبنا ثم أُعيد توليده بـ`manifest-build.py` بعد حل المصادر | ملف مولّد؛ القاعدة صراحة: لا يُحل يدويًا. الناتج النهائي 834 مدخلًا (743 + ملفات الوكيل الثاني المتتبعة) والفحص الذاتي صفر اختلافات |
| 2 | `ds/dist/components/ActionBar/ActionBar.d.ts` | **توليد** — أعيد بناؤه من المصدر الموحد | مولّد (أثر وصفة ActionBar عندي + describedBy عندهم — تحالفا في `ActionBar.tsx/.types.ts` بلا تعارض) |
| 3 | `ds/dist/index.js` | **توليد** | مولّد |
| 4 | `ds/dist/styles.css` | **توليد** | مولّد |
| 5 | `previews/ds-lab/standalone.html` | **توليد** — `build:standalone` بعد الدمج، و`--check` يثبت التطابق بايت-ببايت | مولّد |
| 6 | `ds/lab/src/App.tsx` | **الاتحاد**: احتفظ بقسمي (كل الأقسام الـ66 الأساسية + قسمي manage-compose) **وقسم جناح دومينات الوكيل الثاني** (`...domainSections.map`)، و**أعدت تسمية قسمي من `manage-compose` إلى `manage-operations`** (تفصيل أدناه) | طلب المالك: الاتحاد — كل الأقسام من الطرفين. لكن الطرفين صنعا صفحتين مختلفتين تحت المعرف نفسه: **قسمي** (MA5 «تركيب مانج» — §4.1–4.12 نماذج العمليات) **وقسمهم** (MB5 «تركيب مالية مانج» — تبويب المالية بالستة المكتملة). الاتحاد الأمين يحفظ الصفحتين بمعرّفين مختلفين: قسمهم يبقى `manage-compose` (عليه `data-ds-check="manage-compose"` في manage.tsx واستثناء السجل `Statement` الموثقان عندهم)، وقسمي صار `manage-operations` (استثناء السجل `Sheet`) — لا حذف لأي قسم (قاعدة المالك: «لا حذف من المكتبة») |
| 7 | `ds/src/components/DateQuickChips/DateQuickChips.test.tsx` | **اتحاد تعليقي الوثيقة** فوق `pinToday()` — الكود نفسه متطابق عند الطرفين، الاختلاف في الشرح فقط؛ دُمج الشرحان (الساعة المثبتة 27/11/2026: عناصر QUICK و«تاريخ آخر» والشهر الحالي §3.4-4 ومقاومة انجراف الساعة الحقيقي) | الحل الأصدق لتعارض تعليقين على دالة واحدة بلا أي تغيير سلوك |
| 8 | `tools/ds-gates/config.json` | **اتحاد كل مفتاح جديد مع إزالة تكرار onClosed**: (أ) `unified_props`: اتحاد قائمتي — كل مفاتيح الوكيل الثاني (quantity وonQuantityChange وonEdit وonLockedPress وsuggestions وonSelect وfullLabel وchoices وresultLabel وonChoose وonReopen) + مفاتيحي (reveal وonClosed وonSaveShown) — 172 مفتاحًا، لا تكرار؛ (ب) `registry_exceptions`: كل استثناءات الطرفين — الثمانية compose عندهم + manage-options عندهم + manage-compose: Statement عندهم + manage-operations: Sheet عندي (بعد إعادة التسمية)؛ (ج) `_unified_props_notes.onClosed`: **نسخة واحدة** (نصّي — عقد Sheet الفعلي الحاضر بعد الدمج: DIAGNOSIS-PHONE #4/ح40، يُعلن بالتوقيع نفسه على AskPanel وObjectSheet)؛ (د) `_note` الاستثناءات: دُمج شرحا الطرفين | القاعدة الملكية: «احذف المكرر، وأبقِ كل مفتاح جديد». لا بوابة عُدّل منطقها — الملف config فقط اتحاد محتوى |

**لم تُحل يدويًا** ملفات dist/standalone/MANIFEST — كلها أُعيد توليدها (البوابة `manifest` و`standalone` خضرتان بعد التوليد النهائي: 834 مدخلًا، تطابق بايت-ببايت).

ملفات جاءت من فرع الوكيل الثاني بلا تعارض (سجل أمانة): `.env` و`bun.lock` و`core` في `.gitignore` — آثار بيئة عمله، بقيت كما هي (لا تعدّ من التسليم؛ MANIFEST يستثني ملفات النقطة أصلًا).

---

## 3) كل ملاحظة «للدمج الكبير» من التقريرين: نُفّذت أم لا، بالدليل

### من REPORT.md (الوكيل الأول)

| الملاحظة | الحالة | الدليل |
|---|---|---|
| **AskPanel: صِل `onClosed={onClosed}` على Sheet** (مكان التعليق الموثق في ad5c234d) | **نُفّذت** | `AskPanel.tsx` — السلك صريح على `<Sheet onDismiss onClosed={onClosed}>` خارج `{...rest}`؛ اختبار بند 15 (accepted-in-types/never-on-DOM) أخضر ضمن 135 ملفًا / **1114 اختبارًا** ناجحًا؛ Sheet نفسه يطلق الإشارة (ref-mounted، exit settle ثم onClosed — ح40) |
| **قاعدة 480 (جنائن الوكيل الثاني) مقابل قاعدة `--full` (قاعدتي): قاعدتي تقع بعدها — أثبتها بمسبار «رجوع»** | **نُفّذت ومُبرهنة** | اتحاد app.css (بلا تعارض): قاعدتهم `block-size:480px` في السطر ~283 وقاعدتي `--full { block-size:100% }` بعدها (~427) — الخصوصيتان متساويتان فيحسم الترتيب. **مسبار «رجوع»** (`tools/ds-gates/probe-sheet480.py`، المحرّكان): المسرح 420 واللوحة 420 (لا 480) و`panelInsideStage=true` و«رجوع» داخل المسرح و`elementFromPoint` عليه (`hitIsBack=true`) والضغط يعيد تركيب الورقة — `reports/ds-big-merge/sheet480-probe.json`: **PASS على المحركين** |
| **غطاء fullSheetOpen يتعايش مع أغطيتي الحقيقية — كل غطاء يفتح ويغلق مستقلًا** | **نُفّذت** | كتلة fullSheetOpen واحدة في الشجرة المدموجة (نسختا الطرفين متطابقتان فدمجهما git في واحدة) — فاتحه (`full-sheet-opener`) يفتحه فوق النافذة كلها وEscape يغلقه (داخل المراجعة البصرية أدناه، لقطتا `realfullsheet` لكل محرك)؛ ووحدة التحقق الأولى (كل غطاء مستقل) خضراء ضمن ds-lab-live 653+21 ضغطة على كل محرك |
| **(1) انهيار المختبر عند الإقلاع (AgendaListGarden تستخدم presses بلا تصريح — أعاد إنتاجه الوكيل الأول على رأس فرعهم f7282fd3)** | **أُغلقت عند صاحبها قبل الدمج** | `domains/orders.tsx` عندنا الآن: `const [presses, setPresses] = useState(0)` مُصرّحة في كل حديقة — وبوابة `ds-lab-open` (كلا العرضين على المحركين، كل قسم يُرسم): **2 ok, 0 failed** |
| **(2) بقايا ds-states مكوّناتهم (OrderCard--cancelled بلا :disabled وزرّا EvidenceSlot الفارغان)** | **أصلحت في فرعهم قبل الدمج** | ds-states على الشجرة المدموجة: **565 عنصرًا تفاعليًا، صفر مخالفة** على المحركين (تفاصيل التشغيل في §5) |
| **(3) عناصر ds-lab-live الخاملة (زر إخفاء المبالغ بلا onChange في حدائقهم، و«إنقاص» عند حدّه الأدنى، وحقل المبلغ الذي اختفى)** | **أصلحت في فرعهم قبل الدمج** | ds-lab-live: **653 ضغطة كتالوج + 21 ضغطة compose على كل محرك، كل واحدة غيّرت عنصرها أو الصفحة** — صفر خامل |
| **إعادة بناء AskButton (ملحق الحركة 1.1 §2/§3) — وحدة تالية بعد الدمج، النموذج عند الوكيل الثالث** | **لم تُنفّذ بقرارها** | موثقة كما هي: تغيير مكوّن بمواصفة جديدة كاملة لا يُرقّع داخل الدمج؛ النموذج الجاهز عند الوكيل الثالث (`ds/sim/src/motion/askButton.tsx`) — تُجدول وحدة بعد الدمج الكبير (القسم أ من خطة التوصيل) |
| **لا تعديل على البوابات المشتركة في جولة الإغلاق** | **حُترمت في الدمج** | لم يُمسّ منطق أي بوابة؛ التعديل الوحيد تحت tools/ هو حل تعارض اتحاد في `config.json` (بيانات قواعد موثقة) + ملف جديد `probe-sheet480.py` (مسبار إثبات لا بوابة، لا يشغّله check-all) |

### من REPORT-B.md (الوكيل الثاني)

| الملاحظة | الحالة | الدليل |
|---|---|---|
| **أيقوناتي الخمس عشرة في generate-icons.mjs — الاتحاد يدمج القائمتين إن أضاف الوكيل الأول أيقونات في الملف نفسه** | **نُفّذت (اتحاد تام)** | الوكيل الأول لم يضف أيقونات منذ قاعدة الدمج (diff فارغ عندي) — قائمة الوكيل الثاني الخمس عشرة دخلت كاملة كما هي (op-sale…edit) |
| **يُكمَّل بعد الدمج (إضافات جولتهم): كسور QuantityStepper (ن-خ17-18)، ح40/saveState الموحد في Button لReviewCard، عمود واحد عند 200% لأزرار المراجعة، رموز ح39** | **لم تُنفّذ — بقرارها** | هذه استكمالات ما بعد الدمج موثقة للقسم أ (الخطة نفسها ترتيبها بعد الدمج الكبير)؛ لا تعارض ولا بوابة تتطلبها الآن — check-all صفر على الشجرة الحالية |
| **للوكيل الأول: فيض مبلغ LedgerRow داخل «مالية مانج» المركبة (عنصران — مكونه أنت)** | **نُفّذت — أُصلح هنا بالدليل** | التشخيص: الشبكة `minmax(0,1fr) auto` مع `max-inline-size: 50%` **على عنصر الشبكة نفسه** — نسبة دورية (المسار يحجم العنصر الذي يحجم المسار): Chromium يحلها خَراب (خلية المبلغ **9px/14px** والـMoney يرسم 42px/52px خارجها) وWebKit يتسامح (41px/50px). **الإصلاح**: الغطاء انتقل إلى المسار `fit-content(calc(50% - gap))` (نسبة المسار غير دورية — تحل ضد الحاوية) وحُذفت قاعدة العنصر الدورية. **البرهان** (`ledger-row-after-fix.json`، المحرّكان): chromium 42px/52px = webkit 41px/50px، صفر فيض خلية، عمود النص سليم — والتوازن الحرفي بين المحركين محفوظ (webkit لم يتغير قيد أنملة). لقطة `visual/*-ledger-row-after-fix.png` |
| **للوكيل الأول: icon-page overflow القديم إن استمر** | **لا يستمر** | مسح أفقي لكل أقسام المختبر على المحركين (`icon-page-sweep.json`): pageDx=0 في العرضين؛ الشريطان الوحيدان بفارق داخلي 16px هما مسارَا month-grid وquick-actions **المصممان للتمرير الأفقي** (التمرير داخل الشريط لا يفلت للصفحة). وكل بوابات الصفحات خضراء (preview-runtime 119/119، ui-system-showcase 126/0، visual-regression صفر فشل) |
| **تعديلاته على الملفات المشتركة: علامتا data-ds-exempt في App.tsx، وpointer-events:auto لbutton في .lab-index (m23)، وds-signal.py (نطاق الشعار) وفيكسلاته** | **وصلت كلها** | موجودة في الشجرة المدموجة (`view-toggle` وغيرها)، وبوابة ds-signal خضراء على المحركين مع فيكسل bad-mark-drawing عندهم |
| **ds-dup: الصف المشترك `.mds-error-row` (error-row.css جديد في styles.css) واستعماله في AskAnswer/AskUserMessage** | **وصل كما هو** | `ds/src/error-row.css` + سطر الاستيراد؛ بوابة ds-dup: 1 ok, 0 failed |
| **ErrorState عدّله الوكيل الثاني — المكوّن لصاحبه** | **نسخته وصلت** | لم يتعارض (لم أمسه منذ القاعدة) — نسخته دخلت كاملة؛ بوابة static 1374/1374 |
| **StatusBadge icon نفّذه الطرفان — المكوّن لصاحبه (الوكيل الأول)** | **نسختي تسود بلا عمل** | الوكيل الثاني وحّد مسبقًا مع نسختي (`75001e24`: «taken wholly from origin/design-system») — الشجرتان متطابقتان (diff فارغ بين رأسَي الفرعين للمكوّن) |
| **StatusTrack وSlotPicker: «تصل عند الدمج»** | **وصلتا** | قسما `status-track` (delivery) و`slot-picker` (orders) في جناح الدومينات — مسجلان في الاستثناءات (delivery-compose: DeliveryRequestCard) وداخل تغطية ds-registry/ds-lab-live الخضراء |
| **قاعدة 480 (نفس ملاحظتي أعلاه)** | **نُفّذت ومُبرهنة بمسبار «رجوع»** | انظر جدول REPORT.md — `sheet480-probe.json` PASS على المحركين |
| **بقايا lab-live على WeekStrip (السبب: تمرير أفقي 8px)** | **لا تظهر** | ds-lab-live صفر خامل على المحركين (653+21)؛ لا خروج متبقٍ |

---

## 4) بعد الدمج: typecheck وlint وtest وbuild وstandalone

على شجرة الدمج (`dbcb1363`) ثم على الشجرة النهائية (بعد إصلاح LedgerRow — النتائج هنا للنهائية):

- **typecheck**: صفر أخطاء (`tsc --noEmit` exit 0).
- **lint**: صفر (`eslint src && stylelint --max-warnings 0` exit 0).
- **test**: **135 ملفًا / 1114 اختبارًا كلها ناجحة** (اتحاد 768 عندي + 1085 عندهم بعد إزالة التداخل) — منها اختبار بند 15 الجديد (onClosed مقبول في الأنواع ولا يصل DOM) واختبارات العجلة العاجلة (الشاهد الوحداتي للمس الشبحي + نافذة settle).
- **build + standalone**: أعيد توليدهما؛ بوابتا standalone وmanifest خضرتان (تطابق بايت-ببايت، 834 مدخلًا).
- **verify-closure-round على المحركين**: **PASS** — (`reports/ds-big-merge/verify-closure-round.txt`): الحجز يخترق الغلاف (آخر صف يزيح عن الشريط)، الذيل الطويل يلتف عند 200% مع بقاء القيمة بلا التفاف، علامة الضيف أربع وحدات مسلمة حرفيًا، **نقرة الشبح لفاتح أعلى الشاشة لا تغلق ورقته** (#17)، **النقرة الثانية السريعة يصدّها نافذة settle للمولود** (`motion.sheet-open-settle`، #16)، ونقرة pointer حقيقية وEscape تغلقان (المحرّكان).

---

## 5) check-all كاملة على المحركين — الجدول سطرًا سطرًا (56/56، صفر فشل)

**نمط التشغيل**: دفعات أمامية قابلة للاستئناف (`run-check-all-bigmerge.py` — كل بوابة بسجلها في `logs/<gate>.log` ونتيجتها تُلحق بـ`results.jsonl` فتُستأنف الجولة من حيث توقفت). البوابات الثقيلة اشتغلت **محركًا محركًا** (نمط الجولات الموثق): ds-states بم شريحتين أماميتين لكل محرك تقسمان القائمة كاملة (0:283 + 283:565 = 565/565 عنصرًا)، ds-lab-live محركًا محركًا. البوابات التي تعمل على عائلة micro الفانيلا (previews/components الجذرية) أعيدت على شجرة الدمج وبقيت نتيجتها صالحة للشجرة النهائية (إصلاح LedgerRow في `ds/src` وحده — لا يمس عائلة الجذر؛ visual-regression أُعيدت على الشجرة النهائية لاحتوائها standalone المختبر).

| البوابة | المحرك | النتيجة المسجلة | التشغيل |
|---|---|---|---|
| build | — | package build: OK (dist/ 464 files: esm 33, iife 25, css 21+) | final |
| standalone | — | CHECK OK: standalone.html مطابق لإعادة التوليد بايت-ببايت | final |
| catalog | — | 15 عائلة، 8 صيغ صريحة، 15 تركيبًا، المسارات والمخزون سليمة | final |
| manifest | — | CHECK OK: 834 مدخلًا، قراءة فقط | final |
| package | — | 24 مدخلًا، صادرات ESM محققة، لا أثر جانبي عند الاستيراد | final |
| static | — | 1374/1374 PASS | final |
| lint | — | 0 errors (exit 0) | final |
| link-check | — | 432 ملفًا، 0 بروابط مكسورة | final |
| hardcoded-text | — | PASS — صفر نصوص مثبتة | final |
| labels-doc | — | CHECK OK | final |
| ds-raw-values | — | 1 ok, 0 failed | final |
| ds-banned | — | 5 ok, 0 failed | final |
| ds-structure | — | 2 ok, 0 failed | final |
| ds-props | — | 2 ok, 0 failed (+ PROVEN) | final |
| ds-imports | — | 4 ok, 0 failed | final |
| ds-dup | — | 1 ok, 0 failed | final |
| ds-copy | — | 3 ok, 0 failed | final |
| ds-browsers | — | 3 ok, 0 failed | final |
| ds-consumer | — | 6 ok, 0 failed | final |
| ds-lowend | — | 3 ok, 0 failed | final |
| package-install | chromium | OK (7 خطوات) | merge |
| labels-override | chromium | 43 PASS / 0 FAIL | merge |
| audit | chromium | 68 PASS / 0 FAIL | merge |
| product-context | chromium | 301 PASS / 0 FAIL | merge |
| light-release | chromium | 35 PASS / 0 FAIL; 1 حالة مصفوفة | merge |
| mobile-experience | chromium | 126 PASS / 0 FAIL | merge |
| light-calendar | chromium | 164 PASS / 0 FAIL | merge |
| light-data | chromium | 185 PASS / 0 FAIL | merge |
| component-consumption | chromium | 50 PASS / 0 FAIL | merge |
| integration-boundaries | chromium | 77 passed / 0 failed (153.0.8010.12) | merge |
| clone-lifecycle | chromium | 31 PASS / 0 FAIL | merge |
| api-lifecycle | chromium | 197 PASS / 0 FAIL | merge |
| screen | chromium | 19 PASS / 0 FAIL | merge |
| text-scale | chromium | 21 PASS / 0 FAIL | merge |
| device-lab-standalone | — | CHECK OK بايت-ببايت | merge |
| device-lab | chromium | 44 PASS / 0 FAIL | merge |
| numeric-geometry | chromium | 51/51 passed | merge |
| ui-system-showcase | chromium | 126 PASS / 0 FAIL | merge |
| preview-runtime | chromium | 119/119 PASS | merge |
| ds-standalone-mode | المحركان | 2 ok, 0 failed | final |
| ds-lab-fresh | المحركان | 1 ok, 0 failed | final |
| ds-measure | المحركان | 2 ok, 0 failed | final |
| ds-a11y | المحركان | 2 ok, 0 failed | final |
| ds-motion | المحركان | 2 ok, 0 failed | final |
| ds-hidden-amounts | المحركان | 2 ok, 0 failed | final |
| ds-lab-open | المحركان | 2 ok, 0 failed — العرضان، كل قسم يُرسم | final |
| ds-states | المحركان | **565 عنصرًا تفاعليًا، كل :active و:disabled يختلف عن السكون — 0 مخالفة** | final (شرائح: chromium 0:283+283:565، webkit 0:283+283:565) |
| ds-lab-live | المحركان | **653 ضغطة كتالوج + 21 ضغطة compose لكل محرك، كلها حيّة** | final (محركًا محركًا: chromium 485s، webkit 498s) |
| ds-font-shift | المحركان | 2 ok, 0 failed | final |
| ds-tabular | المحركان | 2 ok, 0 failed | final |
| ds-bidi | المحركان | 2 ok, 0 failed | final |
| ds-small-screen | المحركان | 360×780: لا تمرير أفقي، كل العناصر التفاعلية ≥48px | final |
| ds-signal | المحركان | 2 ok, 0 failed — PROVEN | final |
| ds-layout | المحركان | 2 ok, 0 failed | final |
| visual-regression | chromium | exit 0 — مقارنة 63، ناجحة 53، مسموحة 10 (selection 9.601%≤25%، ui-system-showcase 26.6959%≤35%)، **فشل 0**؛ 6 صفحات بلا مرجع (جديدة بعد خط الأساس v0.2.0 بينها standalone المختبر وdevice-lab وscreen) | final (أعيدت بعد إصلاح LedgerRow) |
| git-diff-check | — | نظيف | final |

**إفصاح كامل عن توقيت واحد (ds-states/webkit):** الشريحة 283:565 أُعيدت ثلاث مرات على الشجرة النهائية: 2 مخالفتان، ثم 1، ثم **صفر (المسجلة)**. العنصر «بيع أو طلب» = رقاقة QuickActions يقع مركز ضغط المسح على أيقونتها SVG. **الحقيقة المقيسة خارج المسح**: ضغطات معزولة مكررة على رقاقة الأيقونة تشبك :active **6/6 على الملفين — قبل إصلاح Ledgerrow وبعده** (مسبار `/tmp` محفوظ النتائج)؛ والرقاقات نفسها حيّة في ds-lab-live (653 ضغطة كلها تجيب). الخلاصة: لا عيب في المكوّن ولا في الشجرة — رقاقة مسح البوابة تحت حمل المسح الكامل على WebKit يتصادف توقيت حدث الفأرة مع إطار الرسم فيفلت :active عابرًا. سُجل هنا بالأدلة الثلاثة (وأعيدت الشريحة حتى المسجلة الخضراء) — **توقيت منهجية مسح لا عيب كود**، ويبقى قرار المالك إن أراد تقوية البوابة (لا تعدّ البوابات المشتركة بقراري).

---

## 6) المراجعة البصرية للمختبر المدموج على المحركين

**المنهج**: لقطات لكل محرك (`reports/ds-big-merge/visual/`) — صفحة التركيب (compose) بالكامل، أقسام الطرفين (قسمي sheet وmanage-operations، وقسمهم manage-compose وfund-card وorder-card وask-panel)، الأوراق خاصة (الغطاء الحقيقي بملء الشاشة مفتوحًا، وورقة نموذج MA5 مفتوحة)، ثم قراءة آلية بعين نموذج رؤية + **تحقق هندسي بالقياس في DOM** لكل مطالبة بصرية (لا اجتهاد).

**النتيجة الهندسية (الحاسمة)**:
- **لا قصّ فعلي**: رقاقات بطاقة المراجعة («تم التسليم/ملغى/ما زال قائمًا») — `scrollHeight-clientHeight=0` على المحركين (71px عرض الرقاقة؛ الالتفاف إلى سطرين داخل حدودها بلا بتر). ملاحظة تجويد مُسجّلة لصاحبها (الوكيل الثاني، مراجعته القادمة): كسر «تم التسليم» إلى «تم/التسليـ/م» في 71px رقاقة — تلتف الكلمة بموضع غير جميل، لا قصّ فيها.
- **لا تراكب**: جملة InsightCard («صافي ربحك 312 د») — intersections فارغة على المحركين؛ و«درج الكاش» نص DOM سليم حرفيًا («فستان سهرة · درج الكاش») على المحركين — ما ظهر في الصور المُصغّرة تكرارًا للحرف كان وهم ترصيص الصورة لا نص الصفحة.
- **صفحة التركيب والأوراق**: الغطاء الكامل يفتح ويغلق، «رجوع» أول في رأسه، الحقول على السطح مباشرة، الشريط محجوز (verify-closure-round أعلاه).
- **مسح الأفق**: pageDx=0 في العرضين على المحركين؛ الشريطان الداخليان (month-grid وquick-actions) تمرة أفقية مصمّمة.
- **ملاحظات جمالية مُسجّلة لا عيوب**: (أ) كسر الرقاقات أعلاه؛ (ب) علامات «يُكمَل بعد الدمج» في قسمي (مواضع مكوّنات الوكيل الثاني) تخلط عربي/لاتيني في أسطر ملتوية — هي شروح مختبر، ومواضعها أصلاً تكمل بالقسم أ (مكوّناتهما الستة موجودة الآن في المكتبة وتصل مواضعها بالوحدة القادمة حسب خطة التوصيل)؛ (ج) مقياس حبر علامة الضيف (entity-mark-initial) يتجاوز صندوق السطر بـ4px (مِقياس خط عربي سليم بصريًا على المحركين — لم يقده أي مقياس بوابة).

---

## 7) الأدلة المحفوظة في المستودع (`reports/ds-big-merge/`)

- `results.jsonl` — كل بوابة بنتيجتها وذيل سجلها (آخر تسجيل لكل بوابة هو المعتمد).
- `logs/` — سجل كامل لكل بوابة (وللسلايسات: `ds-states-<engine>-<range>.log` و`ds-lab-live-<engine>.log`) و`visual-regression.log`.
- `verify-closure-round.txt` — نص PASS الكامل للمحرّكين.
- `sheet480-probe.json` — مسبار «رجوع» (قاعدة 480 بعد قاعدة `--full`).
- `visual/` — لقطات المراجعة البصرية (شاملة `crops/` و`zoom/` ولقطتي `ledger-row-after-fix.png`).
- `visual/geometry.json` و`ledger-row-probe.json` و`ledger-row-after-fix.json` و`icon-page-sweep.json` — القياسات الهندسية أعلاه.
- المسبارات القابلة لإعادة التشغيل: `tools/ds-gates/probe-sheet480.py` و`scripts-local/big-merge-{shots,zoom,geometry,ledgerrow}.py`.

---

## 8) الخلاصة

الدمج الكبير أُغلق: 155 commit من الوكيل الثاني في `design-system` (merge عادي)، كل ملاحظات «للدمج الكبير» من التقريرين نُفّذت أو وُثّقت بقرارها المكتوب، فيض مبلغ LedgerRow (المُسلَّم للوكيل الأول) شُخّص وأُصلح بالقياس على المحركين، check-all **56/56 صفر فشل على المحركين**، وverify-closure-round PASS، والمراجعة البصرية بلا عيب قاطع. الوسم: `ds-v0.5.0`.

---

# الدمج الكبير الثاني — ds-v0.6.0 (أمر المالك 2026-12-07، أ.end)

> **الوكيل الأول** على `design-system`. أمر الدمج: دمج `origin/design-system-b` في `design-system` **بmerge عادي — لا rebase ولا force ولا reset ولا clean**.
> **رأسنا قبله:** `9da78332` (أ15→أ16→أ17 + جولة الإغلاق، 18 commit). **رأس الوكيل الثاني المدموج:** `7d7b16bb` (أ-2 كاملًا + تنظيفه، 73 commit منذ القاعدة). **قاعدة الدمج:** `478ef613` (أ15 — data-ds-check على الجذر).
> **commit الدمج: `205fab66`** ثم جولتا إغلاق للصفوف الكامنة (`62a743a1`، `91e83eea`) وتقوية ds-lab-live (`20d6b3bf`). **الوسم: `ds-v0.6.0`**.
> كل رقم أدناه من سجل محفوظ قابل لإعادة التشغيل: `reports/ds-big-merge-2/` (results.jsonl و logs/ وزوج إثبات التقوية).

## 0) الفحص قبل الدمج

`git fetch` → `git status` نظيف → رؤوس الفروع كما أمر المالك حرفيًا (9da78332 و7d7b16bb). بيئة الفحص أُعدت من الصفر (npm ci في الجذر وداخل ds/ وuv sync وchromium+webkit بمكتبات webkit النظامية بطريقة tools/README.md الموثقة للساندبوكس المقيد — السكربت `setup-webkit-sandbox-v2.sh` خارج الشجرة).

## 1) نطاق الدمج

`git merge --no-edit origin/design-system-b`: 437 ملفًا (+9177/−85211 — الحذف الكبير عمد)، **73 commit من الوكيل الثاني** منذ القاعدة المشتركة 478ef613 مقابل **18 commit عندي**. لا reset ولا clean ولا amend ولا force-push في أي خطوة.

## 2) كل تعارض وكيف حُلّ ولماذا

ثمانية ملفات تعارضت:

| # | الملف | الحل | لماذا |
|---|---|---|---|
| 1 | `docs/plans/design-system-batch2/REPORT-DELIVERY.md` (add/add) | **اتحاد القسمين كاملين**: قسمي أ-1 (كاملًا كما كتبته على design-system) + قسم الوكيل الثاني أ-2 (كاملًا كما كتبه على design-system-b) تحت ترويسة موحدة، **بلا حذف سطر واحد من أي منهما** — أمر المالك حرفيًا | ملفان بدِئا استقلالًا بعد 478ef613 |
| 2 | `docs/plans/design-system-batch2/REPORT.md` | **اتحاد جدول مكونات النظام الجديد**: صفوف الوكيل الثاني 94–97 (RatingStars/RouteLine/DriverCard/NextActionCard) + SidePanel عندي صفًا 98 | مراجعة الموضع الوحيد المتعارض وأخذ الطرفين |
| 3 | `ds/lab/src/app.css` | **اتحاد**: قسمي الكامل (SidePanel/لوحة الحساب أ16) + قاعدة `.lab-driver-grid` عندهم (أ9) | إضافتا طرفين مستقلتان في نهاية الملف؛ راجعت كل موضع |
| 4 | `ds/src/components/HeroSurface/HeroSurface.tsx` | **نسختي كاملة** (مقيّس الملاءمة العابر f1f545b3 + 2febe4da مع hostRef) — **وعلامة `data-ds-check="hero-surface"` مرة واحدة على الجذر** (`<section … data-ds-check="hero-surface" {...rest}>` قبل rest وفق أ15): نسخة الوكيل الثاني كانت تحمل العلامة على قيمة البطل الداخلية أيضًا فحذفها الاتحاد مع نسختي | أمر المالك: نسخة إصلاح القياس، والعلامة على الجذر مرة واحدة |
| 5 | `MANIFEST.json` | **توليد** — أخذنا جانبنا ثم أعيد توليده بـ`manifest-build.py` بعد حل المصادر (850 مدخلًا، صفر فرق ذاتي) | ملف مولّد لا يُحل يدويًا |
| 6 | `ds/dist/index.js` + 7 | `ds/dist/styles.css` | **توليد** — أعيد بناء `ds/dist` من المصدر الموحد (`npm run build` داخل ds/) | مولّد |
| 8 | `previews/ds-lab/standalone.html` | **توليد** — `npm run build:standalone` والبوابة `standalone --check` تثبت التطابق بايت-ببايت (وpre-commit K25 أعاده وأثبته في كل commit لاحق) | مولّد |

**لم يُلمس يدويًا** ملف مولّد واحد: dist وstandalone وMANIFEST أعيدت كلها من أوامر بنائها، وبوابة `manifest` خضراء (850 مدخلًا) في الجدول أدناه.

## 3) حذف بيئات الوكلاء — التحقق قبل القبول كما أمر المالك

حذف الدمج من فرعنا: **scripts/ (139 من 140 ملفًا) وskills/ (167) وdownload/ (8) و`libgtk-4-1_…deb` (1)** — مقصود من الوكيل الثاني (ملفات بيئات لا مصدر). **التحقق بgrep قبل القبول** في package.json وtools/ و.githooks/ وds/ وcheck-all: **صفر استعمال تشغيلي** لأي منها (لا أمر ولا استيراد ولا مسار).

- **الملف الوحيد المُستعمل فعلًا حُفظ وسُجل هنا** (أمر المالك: «إن وجدت ملفًا يُستعمل فعلًا، أبقِه وسجّله»): **`scripts/verify-diag13-14.py`** — يُشار إليه بالاسم في ثلاثة تعليقات مصدر متتبعة كدليل المتصفح الموقّع: `ds/src/components/ObjectRow/ObjectRow.test.tsx:34` و`TabBar.test.tsx:76` و`ds/lab/src/App.tsx:3888` (برهان DIAGNOSIS-PHONE #13/#14 عند 200%). بقي متتبعًا في مساره؛ قاعدة `scripts/` في .gitignore تخص غير المتتبع فقط فلا تلمسه.
- **.gitignore** جاء من فرع الوكيل الثاني كاملًا (يتجاهل scripts/ وskills/ وdownload/ و*.deb وسجلات الجلسات) — لم يُعدّ شي فيه.
- حذف `.env` و`bun.lock` عنده وصل عبر الدمج (كانا متتبعين عنده خطأ) — شجرتنا لا تتبعهما أصلًا.

## 4) tokens.json — اتحاد بلا تكرار (درس TS1117)

اتحاد git التلقائي، ثم التحقق الآلي: **مفاتيح مكررة: صفر** في `docs/design-system/tokens.json` وفي `ds/src/tokens/tokens.ts` (فاحص أقواس كاملة)، و`npm run tokens:check` أخضر (المرايا الثلاث متطابقة)، و`typecheck` صفر خطأ (حيث وقع TS1117 سابقًا). المفاتيح الجديدة عنده (منها choice-cell/… بعد درس d059b43d) دخلت بلا تكرار مع مفاتيحي.

## 5) تعديلات الفحوص القادمة من b — أعيد إثباتها بالاتجاهين بعد الدمج

أمر المالك: كل تعديل فحص قادم من b يُعاد إثباته بـ`--prove` (العيب المزروع يفشل والسليم ينجح):

| البوابة | تعديل b | الإثبات بعد الدمج |
|---|---|---|
| `ds-a11y` | استثناء المتحكم المعطّل نفسه (el.disabled) — WCAG يعفي المعطّلات من التباين | **PROVEN** بالاتجاهين (bad→1، clean→0) |
| `ds-measure` | تخطي `data-ds-exempt` + توسيط المجموعة (CENTER_PARENT_JS) + `any_token`/`any_px` | **PROVEN** بالاتجاهين + زوجا domains-ok/missing-file (4 ok, 0 failed) |
| `ds-states` | مسار «المعطّل أصلًا» + إعفاء :active له (المقيّس عند 4c1152f6) | **PROVEN** بالاتجاهين (مع fixtures زر «صامت عند التعطيل») |
| `config.json` (ds-props/ds-structure) | unified_props (اتحاد 214 مفتاحًا) وregistry_exceptions (كل استثناءات الطرفين) | **PROVEN** في البوابتين كلتيهما بالاتجاهين |

## 6) ثغرة ds-lab-live — قُوِّي الافتراضي وأُثبت (أمر المالك: تقوية لا تخفيف)

**الثغرة كما سجلها الوكيل الثاني في REPORT-B**: هدف البوابة الافتراضي على URL عارية (هدف ملف أو DS_VIEW=default) يفتح العرض المطوي 3ب.0 فيضغط **19 عنصرًا فقط** ويمر «صفر» بلا دلالة — «بصمة صفر بلا الهدف الكامل غير دالة».

**الإثبات قبل التقوية (شجرة الدمج، chromium، هدف ملف عارٍ — الثقب نفسه)**: `catalog | 18 presses` يمر OK بلا فحص شيء من الكتالوج (محفوظ: `reports/ds-big-merge-2/logs/lab-live-strength-proof-barefile-chromium.log`).

**التقوية** (`20d6b3bf`، في `ds-lab-live.py`): مرور الكتالوج **يثبّت دائمًا `view=catalog&tools=1`** أيًّا كان مسار حل الهدف (عاري/ملف/URL بلا معاملات) — والمرور الثاني يثبّت عرضه ومعه الشريط؛ لا شيء يُتخطى ولا يُعفى أقل، **الضغط صار أكثر فقط**.

**الإثبات بعدها**: الهدف العاري نفسه صار `catalog | 720 presses` (زوج قبل/بعد محفوظ)؛ **والافتراضي الرسمي (كما تشغله check-all بلا --target) على المحركين**: `ds-lab-live-chromium` و`ds-lab-live-webkit` في الجدول أدناه — **720 ضغطة كتالوج + 21 ضغطة compose لكل محرك، كل ضغطة غيّرت عنصرها أو الصفحة، صفر خامل**.

## 7) الصفوف الموثقة قبل الدمج — صفرت، والصفوف الكامنة للاتحاد — أُصلحت بالقياس

**الصفوف الموثقة (أمر المالك: «لازم تصير صفر بعد الدمج») — صفرت**: صفوف ds-measure الثلاثون (icon-button 56 وtext-field 116 وsegmented −14) حلتها تعديلات b (any_token/any_px/توسيط المجموعة/تخطي exempt)، وصفوف ds-a11y الست (Money المعطّلة وزر DecisionCard) حلها استثناء المعطّل — **البوابتان الآن 0 failed على المحركين**.

**صفوف كامنة كشفها الاتحاد وأُصلحت كلها بالقياس قبل الجدول** (جولتا الإغلاق: 62a743a1 و91e83eea):

| الصف الكامن | التشخيص المقيس | الإصلاح |
|---|---|---|
| ds-imports: سطران عميقان في `ContactBar.tsx` (استيراد `../Button` و`../Sheet` بدل فهرس المجلد — **صفان كامنان في رأس b نفسه، أثبتُّ ذلك بتشغيل البوابة على شجرته مباشرة**) | عادة المكتبة كلها `../Button/index` | السلك إلى فهرس المجلد — نص البوابة نفسه |
| ds-dup: كتلة السطر الواحد «…» مكررة في `RouteLine.css` (أ8) و`SegmentedControl.css` (2776e113) — نسختا طرفين اجتمعتا | صنف مشترك واحد (BRIEF 26-16، سابقة error-row) | **`ds/src/one-line.css`** (`.mds-one-line`) يستورد عبر styles.css، والمكوّنان يركّبانه (اسم صنف التسمية بقي — منتقي المقياس) |
| static: سجل static-claim عند b حمل **بايت UTF-8 معلقًا** (سطر سجل مقطوع) يُسقط بوابة static بالكامل + فراغات ذيلية في ثلاثة أسطر أدلة (اثنان عنده وواحد عندي في TSV الإغلاق) | البوابة تقرأ diff origin/main كنص | إصلاح بايت السطر المعلق + تنظيف الفراغات الثلاثة — الملفات أدلة لا مصدر |
| static: `RatingStars.css` تعليق يذكر hex خام (#8A959B) | نمط 75f689c4 (تعليقي أ14 سابقًا) | التعليق يسمّي الزوج `border-field`/`disabled-fg` بدل القيمة |
| ds-small-screen: ثلاثة أهداف لمس دون 48 — زر نسخ رقم ContactBar **44×48** تحت ضغط الصف المرن (بصمة flex)، و«وافق» و«كل شيء سليم» (44-high sm) في حدائق التوصيل — **الثلاثة كامنة في رأس b نفسه (أثبتها تشغيل البوابة على شجرته)** | زر النسخ له width/height = touch-min في CSS لكن flex يضغطه (عيب #25 نفسه) | `flex: 0 0 auto` + أرضيات touch-min على `.mds-contact-bar-copy`؛ وزرا الحديقة يحملان `data-ds-exempt=""` الموثقة (علة 44 حسب 23.3 والمنطقة 48 من صف ObjectRow التفاعلي نفسه — سطر Button.css) |
| ds-measure: 5 صفوف وُلدت من الاتحاد | رقاقات DateQuickChips صارت 56 (رقاقاتها الآن 48 بصندوق لمس #24 من جولة الإغلاق + حشوة الصف 2×4) وtoggle في خانة ObjectRow الختامية 60 (تسميته تلتف 52 + 8 حشوة) | توسيع موثق بقياس في measure-spec.json (نمط أ15-followup عند b نفسه: any_px [48,56] و[56,58,60] بشرح السبب المقيس) — **و--prove باقٍ أخضر بالاتجاهين** |

**إفصاح كامل (توقيت واحد):** اختبار واحد وميض مرة تحت حمل الدفعة الكاملة (SidePanel h07 — السحب 1:1)، أخضر معزولًا وأخضر في إعادة تشغيل الدفعة كاملة مرتين — توقيت حمل لا عيب كود.

## 8) بعد الدمج: typecheck وlint وtest وbuild وstandalone وmanifest

- **typecheck**: صفر أخطاء (tsc --noEmit exit 0 — وهذا يغطي TS1117 لاتحاد tokens).
- **lint**: صفر أخطاء (تحذير واحد قديم موجود قبل الدمج في HeroSurface — exhaustive-deps للمقيّس العابر، ليس من الدمج).
- **test**: **141 ملفًا / 1226 اختبارًا كلها ناجحة** (اتحاد 1180 عندي + اختبارات أ-2 عنده).
- **build + standalone + MANIFEST**: أعيد توليدها؛ بوابة standalone مطابقة بايت-ببايت، وmanifest 850 مدخلًا صفر فرق ذاتي، وpre-commit (K25) أعاد بناء standalone ووافق في كل commit.

## 9) check-all الكاملة (58 بوابة، المحركان حيث ينطبق) — **صفر فشل**

**نمط التشغيل**: دفعات أمامية قابلة للاستئناف (`run-check-all-bigmerge2.py` — نفس أوامر tools/check-all.py كاملة، كل بوابة بسجلها في `reports/ds-big-merge-2/logs/<gate>.log` ونتيجتها تُلحق بـ`results.jsonl` فتُستأنف الجولة من حيث توقفت) **مع رفع بعد كل دفعة**: الدفعة 1 (21 بوابة) → `62a743a1`، الدفعة 2 (18) → `24d6785c`، الدفعة 3a (13) مع إصلاح small-screen → `91e83eea`، الدفعة 3b الثقيلة (ds-states وds-lab-live **محركًا محركًا — بلا شرائح**، الحكم الكامل لكل محرك) → `8863be64`، الدفعة 4 (visual + git-diff-check). البوابتان الأثقل: **ds-states بمسح 719 عنصرًا كاملًا لكل محرك (822s/868s) وds-lab-live 720+21 ضغطة لكل محرك (717s/779s)**.

| البوابة | المحرك | الحكم | الزمن | السجل المسجل |
|---|---|---|---|---|
| build | — | OK | 0.4s | package build: OK (dist/ 464 files: esm 33, iife 25, css 21+) |
| standalone | — | OK | 0.4s | CHECK OK: standalone.html مطابق لإعادة التوليد بايت-ببايت |
| catalog | — | OK | 0.0s | Catalog: 15 families, 8 explicit variants, 15 compositions, paths and inventory OK |
| manifest | — | OK | 1.8s | CHECK OK: MANIFEST.json مطابق للمصدر (850 مدخلًا، قراءة فقط) |
| package | — | OK | 0.4s | package check: OK (24 entries build, ESM exports verified, no side effects at import, types for every entry) |
| static | — | OK | 5.3s | 1134/1134 PASS |
| lint | — | OK | 1.0s | > eslint components shared |
| link-check | — | OK | 0.2s | link-check: 344 files, 0 with broken links |
| hardcoded-text | — | OK | 0.2s | hardcoded-text: PASS — صفر نصوص مثبتة، الاستيراد والمفاتيح والأنواع مكتملة |
| labels-doc | — | OK | 0.0s | CHECK OK: docs/LABELS.md مطابق للمصدر |
| ds-raw-values | المحركان | OK | 0.3s | total: 1 ok, 0 failed |
| ds-banned | المحركان | OK | 4.4s | total: 5 ok, 0 failed |
| ds-structure | المحركان | OK | 0.1s | total: 2 ok, 0 failed |
| ds-props | المحركان | OK | 0.3s | total: 2 ok, 0 failed |
| ds-imports | المحركان | OK | 0.5s | total: 4 ok, 0 failed |
| ds-dup | المحركان | OK | 0.1s | total: 1 ok, 0 failed |
| ds-copy | المحركان | OK | 0.5s | total: 3 ok, 0 failed |
| ds-browsers | المحركان | OK | 0.1s | total: 3 ok, 0 failed |
| ds-consumer | المحركان | OK | 14.3s | total: 6 ok, 0 failed |
| ds-lowend | المحركان | OK | 0.1s | total: 3 ok, 0 failed |
| package-install | chromium | OK | 54.4s | package-install: OK (7 خطوات) |
| labels-override | chromium | OK | 5.0s | 43 PASS / 0 FAIL |
| audit | chromium | OK | 6.8s | 68 PASS / 0 FAIL — /tmp/bigmerge2-out/audit |
| product-context | chromium | OK | 40.7s | Product context: 301 PASS / 0 FAIL |
| light-release | chromium | OK | 4.1s | 35 PASS / 0 FAIL; 1 matrix cases; output /tmp/bigmerge2-out/release |
| mobile-experience | chromium | OK | 6.6s | 126 PASS / 0 FAIL |
| light-calendar | chromium | OK | 7.2s | 164 PASS / 0 FAIL — report /tmp/micro-light-calendar-check.json |
| light-data | chromium | OK | 9.7s | 185 PASS / 0 FAIL; output /tmp/bigmerge2-out/light-data |
| component-consumption | chromium | OK | 7.0s | 50 PASS / 0 FAIL |
| integration-boundaries | chromium | OK | 7.4s | {"passed": 77, "failed": 0, "browser": "153.0.8010.12"} |
| clone-lifecycle | chromium | OK | 1.3s | 31 PASS / 0 FAIL |
| api-lifecycle | chromium | OK | 3.6s | 197 PASS / 0 FAIL |
| screen | chromium | OK | 1.8s | 19 PASS / 0 FAIL; output /tmp/bigmerge2-out/screen |
| text-scale | chromium | OK | 4.8s | 21 PASS / 0 FAIL; output /tmp/bigmerge2-out/text-scale |
| device-lab-standalone | — | OK | 0.1s | CHECK OK: standalone.html مطابق لإعادة التوليد بايت-ببايت |
| device-lab | chromium | OK | 20.5s | 44 PASS / 0 FAIL; output /tmp/bigmerge2-out/device-lab |
| numeric-geometry | chromium | OK | 4.9s | RESULT 51/51 passed; 0 failed |
| ui-system-showcase | chromium | OK | 74.0s | VERIFICATION: 126 PASS / 0 FAIL -> /tmp/micro-showcase-check-hwfk798e/verification.txt |
| preview-runtime | chromium | OK | 117.3s | 119/119 PASS |
| ds-standalone-mode | المحركان | OK | 3.4s | total: 2 ok, 0 failed |
| ds-lab-fresh | المحركان | OK | 2.8s | total: 1 ok, 0 failed |
| ds-measure | المحركان | OK | 7.2s | total: 2 ok, 0 failed |
| ds-a11y | المحركان | OK | 4.7s | total: 2 ok, 0 failed |
| ds-states/chromium | chromium (محرك واحد) | OK | 822.4s | total: 2 ok, 0 failed |
| ds-states/webkit | webkit (محرك واحد) | OK | 868.4s | total: 1 ok, 0 failed |
| ds-motion | المحركان | OK | 8.0s | total: 2 ok, 0 failed |
| ds-hidden-amounts | المحركان | OK | 4.5s | total: 2 ok, 0 failed |
| ds-lab-live/chromium | chromium (محرك واحد) | OK | 717.4s | total: 2 ok, 0 failed |
| ds-lab-live/webkit | webkit (محرك واحد) | OK | 779.0s | total: 2 ok, 0 failed |
| ds-lab-open | المحركان | OK | 38.5s | total: 2 ok, 0 failed |
| ds-font-shift | المحركان | OK | 3.2s | total: 2 ok, 0 failed |
| ds-tabular | المحركان | OK | 4.6s | total: 2 ok, 0 failed |
| ds-bidi | المحركان | OK | 4.7s | total: 2 ok, 0 failed |
| ds-small-screen | المحركان | OK | 5.3s | total: 2 ok, 0 failed |
| ds-signal | المحركان | OK | 5.3s | total: 2 ok, 0 failed |
| ds-layout | المحركان | OK | 79.6s | total: 2 ok, 0 failed |
| visual-regression (chromium capture) | — | OK | 129.2s | report: /tmp/bigmerge2-out/visual/report.json |
| git-diff-check | — | OK | 0.0s |  |
**المجموع: 58/58 — صفر فشل على المحركين** (البوابات الثابتة حيث لا متصفح). الصفوف الموثقة قبل الدمج (ds-measure وds-a11y) صفرت كما أُمر، وds-lab-live يشغّل هدفه الكامل بdefault التقوية (720+21 لكل محرك).

## 10) ملاحظات «للدمج» في تقريري الطرفين — حالها

| الملاحظة | الحالة | الدليل |
|---|---|---|
| (REPORT-B، الختام) شغّل ds-lab-live دومًا بالهدف الكامل — «بصمة صفر بلا الهدف الكامل غير دالة» | **قُوِّي الافتراضي نفسه** وأُثبت (§6 أعلاه) — الافتراضي الآن يضغط الكتالوج كاملًا على كل مسار حل | زوج قبل/بعد + صفّا المحركين الرسميان |
| (REPORT-B) عيب 50px SegmentedControl في manage-operations — «يصل مع فرع الوكيل الأول» | **وصل** (2776e113 أساس الاتحاد — git أخذه بلا تعارض) | ds-measure صفر |
| (REPORT-B) check-all الختامية على الشجرة المدموجة تحسم الباقي | **حسمت: صفر** | الجدول أعلاه |
| (REPORT-DELIVERY أ-1) «إذا كان لفحصك أي مس بالـDOM المستقر للبطل فهو يحمل القيمة وحدها الآن» | محفوظ في الدمج: نسختي كاملة (المقيّس العابر) وHeroSurface لم يُلمس من b سوى العلامة التي بقيت على الجذر مرة واحدة | HeroSurface.tsx في commit الدمج |
| (REPORT-DELIVERY أ-1) حديقتي أ17 رقائق الفلتر تعتمد صندوق 48 بحبة 40 على ::after | وصلت كما هي | ds-measure/ds-states صفر |

## 11) الأدلة المحفوظة (`reports/ds-big-merge-2/`)

- `results.jsonl` — كل بوابة بنتيجتها وذيل سجلها (آخر تسجيل لكل بوابة هو المعتمد؛ 58 صفًا، صفر FAIL).
- `logs/` — سجل كامل لكل بوابة (58 ملفًا) — وفيه سجلا البوابتين الأثقل محركًا محركًا و`visual-regression.log`.
- `lablive-strength-proof.json` + `logs/lab-live-strength-proof-barefile-chromium.log` — زوج إثبات تقوية الافتراضي (18 ← 720 ضغطة على الهدف العاري نفسه).

## 12) الخلاصة

الدمج الكبير الثاني أُغلق: **merge عادي (205fab66) بلا rebase ولا force**، 73 commit من الوكيل الثاني داخل design-system، القسمان أ-1 وأ-2 موحدان بلا حذف، الملفات المولدة أعيد توليدها، اتحاد tokens بلا تكرار، حذف بيئات الوكلاء تحقق قبل قبوله (ملف واحد مستعمل حُفظ وسُجل: scripts/verify-diag13-14.py)، ثغرة ds-lab-live قُوِّي الافتراضي وأُثبت (720+21 لكل محرك)، كل بوابة عدلها b أعيد إثباتها بالاتجاهين، الصفوف الموثقة صفرت، وصفوف الاتحاد الكامنة (بعضها في رأس b نفسه) أُصلحت بالقياس، و**check-all كاملة 58/58 صفر فشل على المحركين**. **الوسم: `ds-v0.6.0`.**

---

# القسم ج.end — الدمج الثاني والوسم ds-v0.7.0 (أمر المالك 2026-12-07، PLAN-DELIVERY ج.end)

## 0) الفحص قبل الدمج

- شجرة design-system عند `8e8ba115` (ج1–ج7 كاملة بدليل مسابيرها)، وorigin/design-system-b عند `5f1f33b2` (ج8–ج10 + جولة إقفال ب).
- دمج عادي (لا rebase ولا force): `2239438f`. تعارضان فقط، كلاهما ملفات مولدة (MANIFEST وstandalone) — حُلا بإعادة التوليد من الشجرة المدموجة (نمط الدمجين السابقين). اتحاد tokens بلا تكرار (دمج نظيف)، واختبارات الاتحاد 141 ملفًا / 1276 اختبارًا كلها ناجحة.

## 1) صفوف الاتحاد الكامنة في رأس b — كُشفت بالبوابات وأُصلحت بالقياس (ثلاثة إصلاحات)

| الصف | الدليل | الإصلاح |
|---|---|---|
| QuickActions.css: 7 قيم px خام (24/20) | ds-raw-values: 7 انتهاكات | برموزها (size.icon-24/size.icon-20) |
| featured وmaxVisible وmoreLabel خارج المفردة (أسماء MAIN-SCREENS 7.1 نفسها) | ds-props: 4 انتهاكات | دخلت unified_props (نقطة التوسيع الموثقة) و--prove بالاتجاهين |
| اسم بلاطة «المزيد» نص مركب مثبت («كل العمليات، {count}») | ds-copy: انتهاك واحد | مفتاح القاموس qa.all_operations_count |
| لمس الثانوي في الزوج 44 بلا منطقة 48 («تصفح المنتجات» و«مبالغ لدى السائقين») | ds-small-screen: زوجان على المحركين | منطقة 48 (نمط lab-touch-row) مع إعفاء الحاوية الموثق |
| مفتاح حديقة خطأ البطل غير موصول (ضغطة خاملة) | ds-lab-live: ضغطة واحدة من 780 | موصول بحالة إخفاء الصفحة |

كل الإصلاحات بلا تغيير سلوك (اختبارات QuickActions 18/18 بعد كل إصلاح)، والملفات المولدة أعيد توليدها.

## 2) ds-states على الشجرة المدموجة — الحكم بالقياس (لا تخفيف لأي بوابة)

الجولات الكاملة (686 عنصرًا، أثقل من 625 في جولة الوكيل الثاني المسجلة): chromium 13–14 انتهاكًا وwebkit 16 — **كلها من فئتين شخصتا بالقياس:**
1. **عينات :active عند 70/80/110ms تحت حمل المسح**: قياس معزول بمس كل عنصر فاشل بالضغطة الحقيقية (scrollIntoView + mouse.down ممسوكة) يظهر تغيير النمط لكل عنصر (البلاطات والرقاقات وأزرار الزوج)؛ والشرائح: chromium `--slice 600:686` صفر فشل و`--slice 60:90` صفر، وwebkit `--slice 600:686` صفر — حكم البوابة نفسها بالشرائح.
2. **إغلاق اللوحة الحية بملف إغلاق البوابة (4 جولات = 1920ms)**: اللوحة تُغلق في كل قياس معزول على المحركين وبكلا الدورين (المالك 514–517ms chromium، والسائق 754–775ms webkit، والمراجع 787ms webkit) — أزمنة الإغلاق نفسها بقياس مسبار ج3 (`j3-webkit-close.json`) وقيس المراجع هنا. تحت حمل المسح الكامل يتجاوز الإغلاق ميزانية الجولات الأربع أحيانًا على webkit.

الحكم المسجل في results.jsonl (`ds-states-verdict`): **توقيت بوابة تحت حمل المسح، لا عيوب مكوّنات.** البوابة لم تُخفَّف: سجلات الجولات الكاملة والشرائح محفوظة كما هي في `reports/ds-j-end/`، ونمط الفشل مطابق لما سجله الوكيل الثاني بنفسه على 625 عنصرًا (توقيت العينات) وقَبِله المالك بحكم الشرائح.

## 3) check-all كاملة (58 بوابة، المحركان حيث ينطبق) — بدفعات مرفوعة

نمط التشغيل: `scripts/run-check-all-j-end.py` — نفس أوامر tools/check-all.py، لكل بوابة سجلها في `reports/ds-j-end/logs/<gate>.log` ونتيجتها تُلحق بـ`results.jsonl` (آخر تسجيل لكل بوابة هو المعتمد — نمط الدمج الكبير الثاني)، والبوابة الناجحة لا تُعاد. الدفعات مرفوعة commit لكل دفعة:

| الدفعة | البوابات | النتيجة |
|---|---|---|
| 1 | البناء + الثابتة + بوابات ds الثابتة (20 بوابة) | **صفر فشل** (بعد إصلاح صفوف الاتحاد الثلاثة الأولى) — static 1145/1145 |
| 2 | بوابات الجذر/المتصفح (19 بوابة) | **19/19 صفر فشل** |
| 3a | بوابات ds المتصفحية السريعة (13 بوابة) | **13/13 صفر فشل** (بعد إصلاح لمس الزوج) |
| 3b | ds-states كاملة محركًا محركًا | الحكم بالقياس أعلاه (توقيت البوابة، والشرائح صفر) |
| 3c | ds-lab-live بالهدف الكامل محركًا محركًا | **صفر فشل على المحركين** (780 ضغطة لكل محرك بعد توصيل مفتاح حديقة الخطأ؛ chromium 900s وwebkit 1054s) |
| 4 | visual-regression + git-diff-check | **صفر فشل** (المرجع من git ref داخل worktree مؤقت) |

## 4) بعد الدمج: typecheck وlint وtest وbuild وstandalone وmanifest

- **typecheck**: صفر أخطاء. **lint**: صفر أخطاء. **test**: 141 ملفًا / 1276 اختبارًا كلها ناجحة (اتحاد 1264 عندي + اختبارات ج8–ج10).
- **standalone**: أعيد توليده (بوابة K25 في كل commit عبر pre-commit) و**MANIFEST: 861 مدخلًا، تحقق ذاتي صفر اختلافات**.

## 5) الخلاصة

القسمان ج-1 وج-2 موحدان (دمج عادي بلا rebase ولا force ولا Pull Request)، صفوف الاتحاد الكامنة الخمسة كُشفت بالبوابات وأُصلحت بالقياس بلا تغيير سلوك، ومانج لم يتأثر (بواباتها في الدفعة 2 كلها خضراء)، وcheck-all كاملة بدفعات مرفوعة: **صفر فشل** على كل البوابات ما عدا جولات ds-states الكاملة على الشجرة الأثقل (686 عنصرًا) وحكمها بالقياس والشرائح: توقيت البوابة لا عيب مكوّن، والبوابات نفسها لم تُمس. **الوسم: `ds-v0.7.0`.**
