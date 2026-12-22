# TRANSFER-CLEANUP — جرد النقل من المحاكاة إلى المكتبة

**الوكيل الخامس (جولة النقل والتنظيف) — 2026-12-23.** المبدأ الحاكم: `ds/src` هي المنتج
الذي سيستعمله تطبيق Micro، و`ds/sim` تركّب مكوّناتها فقط؛ كل شكل أو حركة تعيش في
المحاكاة وحدها ستضيع عند النقل. هذه الوثيقة الجرد الكامل (قراءة فقط) قبل أي تعديل.

**منهج الجرد:** مسح آلي لكل `<button`/`<input`/`role="dialog"` في `ds/sim/src` عدا
الاختبارات (103 موضعاً، لا «نحو 50» — الرقم الحقيقي أعلى من التقدير)، ولكل قاعدة CSS
تستهدف صنفاً يبدأ بـ`.mds-` (53)، ولكل قيمة خام px/hex/ms خارج التعليقات في CSS
المحاكاة (157)، ثم قراءة كل موضع في سياقه والحكم من الكود لا من اسم العنصر. أرقام
الأسطر من نسخة main عند الجرد (commit ‏d4cc013e).

---

## جدول 1 — العناصر الخام (103)

الحكم: **استبدال** (مكوّن قائم يكفي) / **ينتقل إلى المكتبة** (مع المكوّن والخيار) /
**يبقى في التطبيق** (ترتيب/تنقّل/بيانات) / **خاص بالمحاكاة** (أدوات المحاكاة) /
**غير محسوم**.

### 1أ. shell والمختبر وأدوات المحاكاة (53) — خاص بالمحاكاة

| الملف:السطر | الوظيفة | الحكم والسبب (من الكود) |
|---|---|---|
| motion/lab/MotionLab.tsx: ‏89، 124، 174، 180، 206، 244، 294، 297، 300، 319، 337، 376، 380، 384، 415، 450، 453، 510، 513، 516، 561، 584، 603، 619، 622، 642، 650، 691، 699، 711، 736، 765، 820، 834، 958، 976، 992، 1055، 1066، 1093، 1285، 1288 (42) | أزرار تشغيل عروض مختبر الحركة (ح01–ح41) بصفة `sim-motion-lab__run` وصفات `data-lab-*` | **خاص بالمحاكاة** — كلها تقود عروض المختبر وقياساته (`run/remove/advance/morph…`)؛ لا وجود لها في المنتج، والمختبر أداة مالك لا شاشة تطبيق. |
| shell/SimPanel.tsx: ‏45، 176، 183، 195، 207، 219، 231، 270 (8) | صفوف لوحة المحاكاة: المهام، المختبر، أدواتي 1–5، تغيير الدور | **خاص بالمحاكاة** — لوحة جهاز المحاكاة وأدوات المالك (`sim-panel__row`). |
| shell/SimBar.tsx:44 | شريط المهام أعلى المحاكاة | **خاص بالمحاكاة** — شريط التطوير نفسه. |
| shell/TasksSheet.tsx:53 | صف مهمة في ورقة مهام المحاكاة | **خاص بالمحاكاة** — قائمة مهام الجولات (`task/start`). |
| screens/parts.tsx:124 | `SimLater` — بديل «لاحقاً» لما لم يُبنَ (بما فيه `sim-later--tap` لأداة اللمس) | **خاص بالمحاكاة** — علامة غير المبنيّ في المحاكاة؛ التطبيق يبني الحقيقي فلا معنى لنقلها. |

### 1ب. ملفات الوكيل الخامس (23 موضعاً في market/ وsettings/ وDriverManageScreens)

| الملف:السطر | الوظيفة | البديل في المكتبة | الحكم والسبب |
|---|---|---|---|
| market/MarketSheets.tsx:291 | صف «الموقع» في «كل الفلاتر» (M-06): تسمية + القيمة المختارة + سهم | `ObjectRow` (label/value/trailing) | **استبدال** — صف ورقة خيارات، والنمط المعتمد 2.2.5 «صفوف ObjectRow» معتمد في الملف نفسه (SortSheet/CategoryPickerSheet). |
| market/MarketSheets.tsx:555 | رقاقة موقع مختار بـ«✕» تزيله (2.2.3) | لا يوجد | **ينتقل إلى المكتبة** — رقائق المختار القابلة للإزالة لا مقابل لها: خلايا `FilterChips` بلا «✕» عمداً (قرار الملحق ب: المسح من قائمة الخلية)؛ الخيار المطلوب: مكوّن/خيار «رقائق مختارة بفعل إزالة» لصف المختار تحت البحث. |
| market/MarketSheets.tsx:569 | زر رجوع الصفحة الثانية `← {المدينة}` | `ObjectRow` | **استبدال** — صف رجوع داخل الورقة (2.1.12)؛ ObjectRow بزر onPress يغطيه. |
| market/MarketSheets.tsx:578 | صف نتيجة بحث الموقع: المنطقة + المدينة + علامة المختار | `ObjectRow` (label + caption المدينة + trailing ‏SelectedIcon) | **استبدال** — المواصفة M-08/5 تحدد الشكل حرفياً: «المنطقة body، و« · {المدينة}» caption»، والمختار `selected` — وهو عين بنية ObjectRow. |
| market/MarketSheets.tsx:596 | صف «كل {المدينة}» في وضع cities بصندوق محاكاة `sim-check` | `Checkbox` داخل `sim-filter-row` | **استبدال** — الصفحة الأولى للوضع نفسه في الورقة ذاتها (السطران 616–623) تستعمل `Checkbox`، والمواصفة M-08/3 لوضع cities: «Checkbox، والاسم»؛ الصف المخالف هو الشاذ. |
| market/MarketSheets.tsx:606 | صف منطقة في وضع picker: صندوق محاكاة + اسم + SelectedIcon | `ObjectRow` (selected + trailing ‏SelectedIcon) | **استبدال** — المواصفة M-08/4: «في picker الاسم، والمختار عليه selected، والضغط يختار ويغلق» — وهو نمط SortSheet في الملف نفسه؛ صندوق المحاكاة زائد عن النمط. |
| market/MarketSheets.tsx:627 | صف مدينة (filter): الاسم + ملخص المختار + العدد + سهم، والصفرية معطلة | `ObjectRow` (label + caption الملخص + value العدد + trailing السهم + disabled) | **استبدال** — المواصفة M-08/3 تحدد الشكل: «الاسم، وتحته caption بالمختار منها… والعدد «(84)»، وforward. المدن الصفرية معطلة» — مطابقة حرفية لبنية ObjectRow. |
| market/MarketSheets.tsx:636 | صف مدينة (picker/cities): الاسم + سهم | `ObjectRow` | **استبدال** — M-08/3: «picker: الاسم وforward». |
| market/MarketSheets.tsx:732 | صف سبب في M-15: اسم + علامة المختار | `ObjectRow` (selected + trailing ‏SelectedIcon) | **استبدال** — قائمة اختيار واحد تغلق بالضغط؛ نمط SortSheet نفسه. |
| market/MarketSheets.tsx:779، 786، 791، 800 | صفوف ورقة ⋮: شارك/أوقف/احذف/بلّغ | `ObjectRow` (label + onPress) | **استبدال** — صفوف قائمة إجراءات في ورقة؛ ObjectRow هو صف القوائم (23.4/23.24(7)). |
| market/MarketSheets.tsx:1106 | زر رجوع صفحة فروع القسم `← {القسم}` | `ObjectRow` | **استبدال** — كالسطر 569. |
| market/MarketSheets.tsx:1153، 1165 | صفوف اختيار الوحدة (ووحدة أخرى) | `ObjectRow` | **استبدال** — قائمة اختيار واحد تغلق بالضغط (2.2.5). |
| market/ListingEditorScreen.tsx:181 | زر «رجوع» شريط المحرر (نص، 48 لمس) | `Button variant="text"` | **استبدال** — زر نصي بمنطقة لمس 48؛ النص والسلوك يبقيان، والشكل من المكتبة. |
| market/ListingEditorScreen.tsx:196 | زر إغلاق المحرر (أيقونة X ‏20 داخل 48) | `IconButton` (label=«إغلاق») | **استبدال** — `IconButton` هو زر الأيقونة الوحيد (دائرة 48 عارية بلا حد — فرق المكتبة يوثق في اللقطات). |
| market/ListingEditorScreen.tsx:383 | زر «عدّل» خام بلا صنف داخل سطر خيار | `Button variant="text" size="sm"` | **استبدال** — فعل نصي صغير داخل سطر؛ `Button` هو الزر الوحيد (23.18). |
| market/ListingEditorScreen.tsx:563 | `role="dialog"` — حوار الخروج بتغييرات (S-07): ستارة + عنوان + **ثلاثة** أزرار | لا يوجد (ConfirmSheet فعل واحد) | **ينتقل إلى المكتبة** — حوار بثلاثة أفعال (احفظ كمسودة/واصل التحرير/اخرج)؛ `ConfirmSheet` يحمل تأكيداً بفعل واحد فلا يكفي. الخيار المطلوب: حوار خيارات متعددة (تعميم ConfirmSheet بأفعال إضافية أو «ExitSheet» لسوابق الخروج S-07). |
| settings/SettingsScreens.tsx:159 | مدخل شعار المشروع: EntityMark ‏lg + نص الفعل، زر كامل العرض | لا يوجد | **ينتقل إلى المكتبة** — ObjectRow علامته 44 (md) والنص بجوارها لا تحتها؛ النمط (علامة 64 + فعل صورة، P-11/§6) يحتاج خياراً: صف إعدادات بعلامة كبيرة أو مكوّن «مدخل صورة/شعار». |
| settings/SettingsScreens.tsx:318 | مدخل صورة الحساب (النمط نفسه) | لا يوجد | **ينتقل إلى المكتبة** — كالسابق (ACCOUNT-PANEL ‏§4/§6). |
| settings/SettingsScreens.tsx:346 | زر «غيّر الرقم» في طرف صف الهاتف | `Button variant="text" size="sm"` | **استبدال** — المواصفة M-08/3.3 حرفياً: «وفي نهايته Button variant="text" size="sm» — والسابقة في ResultsLine (MarketScreens.tsx:156). |
| driver/DriverManageScreens.tsx:89 | حقل «داخل {المحافظة}»: إدخال سعر خام `sim-apply-price` | `AmountField` | **استبدال** — إدخال مبلغ بعملة د؛ AmountField هو حقل المبلغ (يستعمل في M-05 وQuickUpdate في الملفات نفسها)، ويملك التطبيع والوحدة وقاعدة «ابدأ فارغاً». |
| driver/DriverManageScreens.tsx:155 | زر «تراجع» خام داخل Toast الحذف | `Button variant="text" size="sm"` في خانة `trailing` | **استبدال** — التوست يملك معالجة on-dark لأي زر في الخانة (`.mds-toast-action button` في Toast.css: لون on-dark-action ووزن 600)، ووجوده يمدّد المؤقت إلى 5000 (23.12) — عقد التوست نفسه. |
| driver/DriverManageScreens.tsx:197 | حقل «السعر» في ورقة «أضف سعراً» | `AmountField` | **استبدال** — كالسطر 89 (ت8: السعر أولاً). |
| driver/DriverManageScreens.tsx:290 | مختار نوع السيارة: أزرار `aria-pressed` بصنف `sim-apply-doc` + SelectedIcon + شارة «تغيّر» | لا يوجد مطابق | **ينتقل إلى المكتبة** — الاختيار الواحد يغطيه `Radio` (نمط الخطوة 2 نفسها في DriverApplyScreens:511) لكن دون شارة الحالة «تغيّر» (R4-22: شارة فقط على مختارٍ يخالف المسجّل)؛ `ChoiceGrid` بلا caption للبند. الخيار المطلوب: شارة/تسمية حالة على البند المختار في Radio/ChoiceGrid (أو ObjectRow كقائمة اختيار بخيار شارة). |

### 1ج. بقية الملفات (27 موضعاً — تُجرد هنا ولا يعدّلها هذا الوكيل)

| الملف:السطر | الوظيفة | البديل | الحكم والسبب |
|---|---|---|---|
| screens/ScreenRouter.tsx:72 | مخرج ثابت أعلى «كيف تريد استعمال مايكرو؟» (G-01) — دائرة 48 بحدّ | `IconButton` | **استبدال** — زر أيقونة بمنطقة لمس 48 واسم مقروء «إغلاق»؛ الفرق: `IconButton plain` بلا حد ولا خلفية (شكل المحاكاة المشغول يدوياً) — فرضه المكتبة ويوثق. إن أراد المالك الدائرة المحدودة فخيار مكتبة جديد. |
| screens/Sheets.tsx:1082 | مفتاح «إظهار المزيد/أطوِ» بسهم يدوي (`sim-expand__toggle`) | `Disclosure` | **استبدال** — Disclosure هو مكوّن التوسيع والطي (ح39 بنصه وسهمه وحركته من المكتبة)؛ المفتاح اليدوي يعيد إنتاجه. |
| screens/Sheets.tsx:1748 | حقل سعر خام لكل خط توصيل | `AmountField` | **استبدال** — إدخال مبلغ؛ كنمط أسعار السائق. |
| screens/barSearch.tsx:637 | شريط اختصارات الأقسام (12 رقاقة تنقّل إلى الأقسام) | `FilterChips layout="links"` لا يكفي | **ينتقل إلى المكتبة** — شريط الروابط في FilterChips محدود بستة روابط (قرار 75(و))، والشريط 12؛ الخيار: رفع سقف شريط الروابط أو مكوّن اختصارات تنقّل. |
| screens/tools/QuantityScreen.tsx:131 | صف «الفترة» مُطلِق ورقة اختيار | `ObjectRow` | **استبدال** — صف مُطلِق ورقة (تسمية + قيمة + أيقونة توسيع)؛ نمط صفوف الإعدادات المفتوحة للأوراق. |
| screens/tools/PricingScreen.tsx:512 | خيار طلب (name + hint) قابل للضغط | لا يوجد مطابق | **ينتقل إلى المكتبة** — `ChoiceGrid` بندُه بلا caption/تلميح؛ الخيار: caption لبند ChoiceGrid. |
| screens/tools/PricingSheets.tsx:310، 312 | زرا «−»/«+» لعدّاد خام | `QuantityStepper` | **استبدال** — العدّاد مكوّن قائم بأسمائه المقروءة («أنقص»/«زد»). |
| screens/AccountPanel.tsx:152 | مدخل صورة اللوحة: زر يلفّ EntityMark + نص الفعل | لا يوجد | **ينتقل إلى المكتبة** — نمط «مدخل صورة» نفسه المطلوب للإعدادات (1ب)؛ الخيار ذاته. |
| delivery/decisionToast.tsx:55 | زر «تراجع» خام داخل Toast القرار | `Button variant="text" size="sm"` في trailing | **استبدال** — عقد التوست نفسه (Toast.css يملك on-dark). |
| owner/forms/SaleOrderForm.tsx:379 | سطر بند بيع قابل للتعديل: الوصف + الكمية·السعر | `ObjectRow` (label + caption عقدة بمبالغ Money — و-2 بند 8) | **استبدال** — صف كائن في قائمة؛ المبالغ في السطر الثاني تمر عبر Money كما يفرض بوابة ds-money. |
| owner/OrdersScreen.tsx:775 | زر «تراجع» خام داخل Toast إلغاء التتبع | `Button variant="text" size="sm"` | **استبدال** — كنمط التوست. |
| owner/DeliveryScreen.tsx:284 | رقاقة تبديل «♡ المفضلون» (aria-pressed) في سطر النتيجة | `FilterChips` (رقاقة toggle واحدة في leading) | **استبدال** — التعليق في الكود يسميها «رقاقة تبديل» عمداً («التشغيل والإطفاء ليس خلية»)، ورقائق FilterChips الافتراضية هي المفتاح on/off بعلامة Check عند الاختيار؛ القلب يبقى داخل نص الرقاقة، والفرق (Check بدل التظليل) فرض المكتبة. |
| driver/DriverApplyScreens.tsx:187، 440، 494، 497، 533، 585 | روابط أفعال نصية (`sim-apply-link`): اعرض ما أرسلت/تخطَّ/صوّر/اختر/غيّر/أضف خطاً | `Button variant="text" size="sm"` | **استبدال** — أفعال نصية صغيرة؛ الزر النصي هو مكوّنها. |
| driver/DriverApplyScreens.tsx:565، 598 | حقلا سعر خام (داخل المحافظة/اليوم الكامل) | `AmountField` | **استبدال** — إدخال مبالغ. |
| driver/DriverScreens.tsx:611 | رابط «اعترض» على تقييم | `Button variant="text" size="sm"` | **استبدال** — فعل نصي. |
| driver/DriverScreens.tsx:687 | رابط «أوقف/استأنف الاستقبال» على البطل الداكن (`sim-hero-link`) | لا يوجد مطابق | **ينتقل إلى المكتبة** — الهندسة (نص label-strong تسطيره + منطقة لمس 48 عبر ::before) منسوخة من `mds-hero-source::before` في المكتبة نفسها، لكن لا ممرّ لرابط ثانٍ على البطل؛ الخيار: زر/ممرّ رابط on-dark على البطل بهندسة المصدر. |

**عدّ جدول 1:** استبدال ‏41 · ينتقل إلى المكتبة ‏9 · يبقى في التطبيق ‏0 · خاص بالمحاكاة ‏53 · غير محسوم ‏0 — المجموع 103.

> ملاحظة «يبقى في التطبيق» صفر: كل عنصر خام وجدناه إما له مكوّن قائم، أو يحتاج خياراً
> موثقاً أعلاه، أو هو أداة محاكاة. الأزرار التي هي تنقّل/بيانات بحتة لم توجد خاماً —
> التنقّل في المحاكاة يمر أصلاً عبر مكوّني المكتبة.

---

## جدول 2 — تجاوزات الشكل

### 2أ. قواعد CSS تستهدف صنفاً يبدأ بـ`.mds-` (53 قاعدة)

**sim.css (13):**

| السطر | القاعدة | الحكم والسبب |
|---|---|---|
| 470 | `[data-sim-dev-bar] .mds-context-bar { padding-block-start: 0 }` | **خاص بالمحاكاة** — إزاحة شريط التطوير (أداة المحاكاة). |
| 1513 | `.sim-account-signout .mds-object-row-title { color: status-problem-fg }` | **ينتقل إلى المكتبة** — قرار 75(ح): «سجّل الخروج» بلون المشكلة؛ صبغ عمق مكوّن بلا خيار tone. الخيار: ‏`tone`/`danger` لـObjectRow (يغلق أيضاً pricing.css:137). |
| 1779 | `.sim-account-driver-apply .mds-object-row-label { color: brand-text }` | **ينتقل إلى المكتبة** — 5.5أ «قدّم كسائق» بلون الحبر؛ الخيار tone نفسه. |
| 2215 | `.sim-needs-row > .mds-object-row { flex:1; min-width:0 }` | **يبقى في التطبيق** — ترتيب شاشة (صفّان يتقاسمان السطر). |
| 2262، 2268 | هوامش سالبة لـ`.mds-quick-actions-grid` و`.mds-section` في شاشة التوصيل | **يبقى في التطبيق** — إيقاع شاشة التوصيل (بي1)؛ قيمه من الرموز بالحساب. |
| 2336 | `.sim-delivery-selection .mds-inline-banner { flex:1 1 0 }` | **يبقى في التطبيق** — ترتيب التفاف صف التحذير. |
| 2751 | `.sim-recon-questions > .mds-surface + .mds-surface { margin-top: space-4 }` | **يبقى في التطبيق** — إيقاع مجموعات أسئلة المطابقة. |
| 2836، 2840، 2843، 2851، 2854 | `.sim-product-component .mds-text-field/.mds-amount-field/.mds-icon-button` (flex-basis ‏120px، هامش 22px، عمود واحد عند 360) | **يبقى في التطبيق** — تركيب صف المنتج (اسم + سعر + حذف) فوق حقول المكتبة؛ ملاحظة نقل: ‏120px و22px قيمتان خامتان بلا رمز — يحملهما مبرمج التطبيق كما هما حتى ظهور رمز/خيار صف منتج. |

**motion/motion.css (34):** كلها قواعد الحركة تحت قنوات `data-ds-motion-tier/profile/reduced`
تُحرّك أعماق مكوّنات المكتبة (sheet-panel/scrim، context-bar، money-visual،
object-row--landed، toast، notifications-dot، ask-button، skeleton، action-bar). الحكم
الواحد: **يبقى في التطبيق** — محرّك الحركة (MotionProvider + طبقاته وأدراجه) ملك
التطبيق بقرار ت1 («التطبيق يجلبه معه» في رأس ds/src/motion/motion.css)، والقيم كلها
من رموز MOTION في tokens.json عبر `--ds-motion-*` — فلا تضيع. تفصيل الأقسام في جدول 3.

**screens/tools/pricing.css (1):** السطر 137 `.sim-pricing__danger-row .mds-object-row-title`
(عنوان «احذف الحساب» بلون المشكلة) — **ينتقل إلى المكتبة** (خيار tone لObjectRow،
كما sim.css:1513).

**screens/market/market.css (5) — ملف هذا الوكيل:**

| السطر | القاعدة | الحكم والسبب |
|---|---|---|
| 229 | `.sim-market-detail .mds-supplier-header { width:100% }` | **يبقى في التطبيق** — صف المورد يملأ سطحه (ترتيب السطح هـ.3). |
| 295، 299 | `[data-sim-font='200'] .mds-order-row-content/-action` (عمودية الصف وعرض الزر عند خط 200%) | **ينتقل إلى المكتبة** — سلوك 200% لصف الطلب مقرر في المواصفة (§5 MICRO-POLISH-R2: «الصورة المصغرة تنتقل فوق النص») ويُطبق على أعماق OrderRow؛ الأنظف أن يملكه OrderRow (خيار/قاعدة 200%). حتى تنفيذه تبقى قاعدة التطبيق. |
| 319 | `.sim-market-start .sim-actions-row > .mds-button:only-child { flex:1 }` | **يبقى في التطبيق** — قاعدة P6.1 «الفرد الوحيد يتمدد» على صف أفعال يركّبه التطبيق؛ لا مكوّن صف أفعال في المكتبة. |
| 607 | `.sim-filter-row .mds-checkbox { flex:1 1 auto; padding-inline:0 }` | **ينتقل إلى المكتبة** — تركيب «مربع + عداد النتائج في النهاية» يتكرر في M-05/M-08/cities؛ خيار عداد (trailing) في Checkbox يغني عن لمس أعماقه. حتى تنفيذه يبقى التركيب في التطبيق. |

### 2ب. القيم الخام (px/hex/ms) خارج التعليقات في CSS المحاكاة (157)

توزيعها: sim.css ‏62 · motion/motion.css ‏49 · market.css ‏41 · pricing.css ‏3 ·
tools.css ‏2 · tailwind-bridge/Splash ‏0.

**أصنافها وأحكامها:**

1. **قيم مضمنة في var() كاحتياط (`var(--mds-…, 14px)` أو `var(--ds-…, 240ms)`)** —
   الغالبية العظمى (ومنها كل قيم motion.css الـ49 تقريباً): القيمة الفعالة من الرمز
   المزروع، والاحتياط نسخة دفاعية منه. **الحكم: تبقى مع رموزها** — لا قيمة فعلية تضيع؛
   توصية: حذف الاحتياطات في market.css عند استبدالها بالاسم (منفذ في الجزء 2).
2. **قيم مطابقة لرموز موجودة مكتوبة خاماً** (14px=type.label.size، 16px=type.body.size،
   20px/30px أسطر الأنواع، 48px=size.touch-min، 56px=size.context-bar، 1px=border.hairline،
   4px=radius.2xs، 20px=size.icon-20، #a3352a احتياط مغلوط القيمة لـstatus-problem-fg
   ‏#B3261E): **الحكم: استبدال بالرمز بالاسم** — منفذ في market.css (الجزء 2)؛ وفي
   sim.css/motion.css تُترك لأصحابها وتوثق هنا.
3. **قيم بلا رمز مطابق — لا يُقرّبها أحد:**
   - `112px` في market.css:150 و:384 (حجز شريط التواصل/الفعل: `calc(112px + safe-bottom)`) —
     **لا رمز لحجز شريط ثابت**؛ يُقترح رمز «حجز شريط» في دورة قادمة، وتبقى القيمة.
   - `22px`/`120px` في sim.css:2843-2851 (تركيب صف المنتج) — انظر 2أ.
   - `-32px` في motion.css:901 (إزاحة تجمّع الرمز = brand.assemble.offset=32 مكتوبة خاماً
     داخل keyframes) و`±96px` (1010–1040: مركز دوران وحدات SVG الرئيسي `(96,96)` هندسة
     ملف لا تصميم). **الحكم: تبقى** — keyframes المحاكاة تملكها، والقيم محفوظة في
     tokens.json (brand.assemble.offset) وفي هندسة الملف؛ تُنقل مع محرّك الحركة.
   - `160px/192px/360px/640px…` في sim.css (شاشة الجهاز/الهيكل/المعاينات) و`0px` داخل
     `env(safe-area-inset-top, 0px)` (market.css:584): قيم قياسية للبيئة/المحاكاة —
     **تبقى**.
   - tools.css:21-22 (‏`1px/1px` لأداة الإخفاء عن قارئ الشاشة `sr-only`): نمط HTML
     قياسي — **يبقى في التطبيق**.

**عدّ جدول 2أ (موحّد):** ينتقل إلى المكتبة ‏6 (خيار tone لـObjectRow يغلق ‏3 قواعد: sim.css:1513/1779 وpricing.css:137؛ ‏200% لصف الطلب ‏2: market.css:295/299؛ عداد Checkbox ‏1: market.css:607) · يبقى في التطبيق ‏46 (منها ‏34 قاعدة محرّك الحركة في motion.css — ملك المضيف بقرار ت1، وتفصيلها في جدول 3، ومنها تركيب صف المنتج ‏5 وقواعد الترتيب في sim.css ‏5 وmarket.css ‏2) · خاص بالمحاكاة ‏1 (شريط التطوير). المجموع ‏53.
**عدّ جدول 2ب:** 157 قيمة: 120 لها رمز أو هي var() احتياط · 37 بلا رمز (موثقة أعلاه،
لا تُقرّب).

---

## جدول 3 — الحركات

المصدر: أقسام `ds/sim/src/motion/motion.css` (1407 أسطراً) والملفات المجاورة في
`ds/sim/src/motion/`. المقابل: `ds/src/motion/motion.css` (606 أسطر) وCSS المكوّنات
و`ds/src/motion/tokens.ts` (مولّد من tokens.json — عائلة motion كاملة فيها، ومنها
brand/swipe/landed/track/toast/skeleton). **قاعدة القيم:** المحاكاة تقرأ الرموز عبر
متغيرات `--ds-motion-*` يزرعها MotionProvider من MOTION نفسه (css-vars.ts)، فكل قيمة
تمر عبر الرمز **متطابقة بالبناء** مع المكتبة (مصدر واحد: tokens.json). الاستثناءات
القيمية موثقة في 2ب/3.

| قسم sim/motion/motion.css | المحتوى | المقابل في ds/src | الحكم | تطابق القيم |
|---|---|---|---|---|
| «بدون» (12) | إيقاف كل حركة فوري | لا يطلب — قناة محاكاة | خاص بالمحاكاة | — |
| «تقليل الحركة» (23) | القناة data-ds-motion-reduced | المكوّنات تملك prefers-reduced-motion؛ القناة المزروعة أداة معاينة | يبقى في التطبيق | — |
| M3 الضغط والعلامة ح01–ح04 (26) | ضغط الأزرار والصفوف والعلامات | Button.css/IconButton.css/ObjectRow.css + lib/use-press (سلم press ‏80/160 وscale) | استبدال (منقول أصلاً مع المكوّنات) | متطابقة — السلم نفسه |
| M4 الأوراق ح05–ح07 (62) و[93–175] | فتح/سحب/إغلاق الورقة + أدراج driver/reduced | Sheet.css (‏7 استعمالات للسلم) + vaul | استبدال (مع Sheet)؛ قنوات tier/profile يزرعها التطبيق | متطابقة — السلم نفسه |
| M5 الشاشات ح08–ح11 (180) | انتقال الشاشات forward/back وطبقاتها | لا مكوّن شاشات في المكتبة (قرار: الشاشات لل تطبيق) | يبقى في التطبيق (ScreenRouter + motion.css وscreenPresence.tsx) | متطابقة — MOTION.screen ‏280/200 |
| M6 الأرقام والإخفاء ح17/ح18 (362) | تبديل الأرقام والإخفاء والإضاءة | ds/src/motion/motion.css ح17 (منقول A10) + use-value-swap + AmountVisibilityToggle | استبدال (منقول A10)؛ أغلفة data-sim-value-swap للمحاكاة تبقى | متطابقة — MOTION.value |
| M7 الحالات ح24–ح29/ح31/ح40 (514) | skeleton، توست، «وصل هنا» ح26، نقطة الإشعارات، الحفظ ح40 | Skeleton.css/Toast.css + ح26 في ds/motion/motion.css (A10) + NotificationsButton.css + Button ‏loading + SaveState | استبدال (منقول)؛ ح40 (saveButton.tsx) دورته منطق تطبيق فوق مكوّني المكتبة | متطابقة — MOTION.skeleton/toast/landed/save-hold |
| M8 القوائم ح13–ح16/ح38 (632) | تتابع الدخول/الخروج وصفوف القوائم والسحب على صف الطلب | use-presence/use-flip-rows (A10: ح14/ح15) + stagger.ts؛ **السحب ح38 (useSwipeAction.ts) بلا مقابل** | ح13–ح16 استبدال (منقول)؛ **ح38 ينتقل إلى المكتبة** (hook السحب + قواعده؛ رموزه في tokens.json: motion.swipe) | متطابقة — MOTION.presence/stagger/swipe |
| M9 البيانات ح19–ح23/ح39 (772) | ظهور/تلاشي/تبديل الرسوم والانتهاء والتوسيع | ChartBars/ChartLine/ChartStacked.css + ح39 (A10: use-expand-in-place + ds/motion/motion.css) | استبدال (منقول) | متطابقة — MOTION.chart/track |
| M10 الرمز ح34/ح35 (976) | تجمّع الرمز والتفكير | MicroSymbol علامة المحاكاة (Lockup.tsx/MicroSymbol.tsx) — طبقة العلامة للهوية لا للمكتبة | يبقى في التطبيق (طبقة العلامة)؛ القيم في tokens.json ‏brand.assemble/think | متطابقة بالبناء؛ استثناء: ‑32px خاماً داخل keyframes = brand.assemble.offset |
| ح32/ح33 طبقة الوصول (1006) | الشعار الكامل: انفصال/التئام/طيران | لا مقابل (وصول التطبيق) | يبقى في التطبيق (arrival.tsx/arrivalGate.tsx/Lockup.tsx) | متطابقة — MOTION.brand.first-launch/handoff؛ ‏96px هندسة SVG لا رمز |
| بند 1 تلاشي العروض (1226) | تلاشٍ بين طريقتي عرض الطلبات | لا مقابل — اختيار عرض شاشة | يبقى في التطبيق | متطابقة (xs/sm من السلم) |
| M11 دليل التطبيق المضيف (1291) | قواعد الدليل للطبقة السفلية | لا مقابل | يبقى في التطبيق (توثيق للمضيف) | متطابقة |
| M12 المستويات (1316) | أدراج full/light (§3.9) وdriver-factor | MotionProvider/reducedSim/tierMeasure — قنوات التطبيق | يبقى في التطبيق | متطابقة — MOTION.tier/driver-factor |
| FLASH-AUDIT-1 (1347) | طبقة الانتقالات | توثيق جولة | خاص بالمحاكاة (سجل) | — |

**الملفات المجاورة وحالتها:** المنقول إلى المكتبة فعلاً (A10): `landed.ts`→use-landed،
`screenPresence.tsx`→use-presence، `valueSwap.tsx`→use-value-swap،
`expandInPlace.ts`→use-expand-in-place، ومقابض الصف في `motionMath.ts`→row-motion/use-flip-rows.
يبقى في التطبيق (ملك المضيف): `MotionProvider.tsx` (ت1)، `css-vars.ts`، `motionPrefs.ts`،
`reducedSim.ts`، `tierMeasure.ts`، `historyBridge.tsx`، `scrollRestore.ts`، `useEdgeBack.ts`
(رموز الإيماءة في tokens.json ‏gesture)، `useKeyboardOffset.ts`، `focusNext.ts`،
`skeletonGate.ts`، `useOpenedMark.ts`، `useLiveExpiry.ts`، `saveButton.tsx` (ح40 فوق
Button ‏loading + SaveState)، `toastMotion.ts` (خروج التوست فوق Toast)،
`chartMorph.ts` (فوق رسوم المكتبة)، `sheetMotionBridge.ts` (جسر vaul)،
`arrival.tsx/arrivalGate.tsx/Lockup.tsx/MicroSymbol.tsx/symbol-metrics.ts` (طبقة العلامة)،
`stagger.ts` (قيمه MOTION.stagger). **بلا مقابل ويقترح نقله:** `useSwipeAction.ts`
(ح38 — السحب على صف الطلب؛ رموزه motion.swipe جاهزة). مختبر فقط: `MotionLab.tsx`،
`useFrameStats.ts`، `inviteGate.tsx`/`askWatcher.tsx` (تعيشان فوق AskButton الذي نقل
ح41 معه).

**عدّ جدول 3:** استبدال (منقول أصلاً) ‏6 أقسام · ينتقل إلى المكتبة ‏1 (ح38 السحب) ·
يبقى في التطبيق ‏7 · خاص بالمحاكاة ‏1 + سجل ‏1 — وكل القيم متطابقة المصدر (tokens.json)
ما عدا الاستثناءات الموثقة (‑32px خاماً = رمز موجود؛ ‏96px هندسة ملف).

---

## ما نُفّذ (يحدَّث بعد الجزء 2 و3)

- الجزء 1 (هذا الجرد): رفع قبل أي تعديل.

## ترتيب مقترح لما بقي بعد 0.19.0

1. **خيارات المكتبة المطلوبة للجرد أعلاه (بالأولوية):** (أ) tone/danger لـObjectRow
   (يغلق 3 قاعدات تجاوز)؛ (ب) حوار أفعال متعددة (S-07 خروج المحرر)؛ (ج) رقائق مختار
   بفعل إزالة (M-08 2.2.3)؛ (د) شارة حالة على البند المختار (D-16 نوع السيارة)؛
   (هـ) مدخل صورة/شعار بعلامة كبيرة (الإعدادات واللوحة)؛ (و) caption لبند ChoiceGrid؛
   (ز) عداد في نهاية Checkbox (يغني تركيب صف الفلتر)؛ (ح) 200% لصف OrderRow؛
   (ط) hook السحب useSwipeAction (ح38)؛ (ي) رابط on-dark على البطل؛ (ك) رفع سقف
   شريط روابط FilterChips أو مكوّن اختصارات؛ (ل) رمز «حجز شريط ثابت» بدل 112px.
2. **استبدالات صغيرة متبقية على أصحاب الملفات** (كلها موثقة في 1ج): زرا العدّاد في
   PricingSheets، Disclosure في Sheets، IconButton لمخرج G-01، AmountFields
   (Sheets/DriverApply)، أزرار التوست الثلاثة (Orders/decisionToast)، FilterChips
   لـ«المفضلون»، ObjectRow لسطر البند في SaleOrderForm و«الفترة» في QuantityScreen،
   والروابط النصية في DriverApply/DriverScreens.
3. **تنظيف القيم الخام في sim.css/motion.css** على أصحابها بعد اعتماد الخيارات
   (الاحتياطات في var تُحذف حين يثبت الرمز).
