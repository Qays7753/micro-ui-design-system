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
