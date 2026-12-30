# COMPONENTS-AUDIT — جولة المكوّنات (30/12/2026)

كل وكيل يكتب قسمه وحده: جدول (الشاشة، والجزء، والحالة، وما عُمل)، ثم «مرشحون لمكوّن»، ثم «مكوّنات لا تُستعمل» مع السبب. الحالات من جدول `coordinator/ROUND-COMPONENTS.md`: **A** مكوّن كما هو · **B** الشاشة تغيّر شكل المكوّن من خارجه (المكوّن ينقصه خيار) · **C** الشاشة ترسم بيدها ما له مكوّن · **D** رسم متكرر بلا مكوّن (مرشح) · **E** تركيب خاص بالشاشة.

---

## قسم الوكيل الرابع — السائق والمراجع والتوصيل عند المالك، وكل المشترك، والرسوم البيانية، و`tokens.json` والمختبر والبوابات

### 1. البند 1 — تغيير من مكان واحد (قلب الرموز محلياً ثم ردّها)

**الطريقة:** قُلبت خمس مجموعات في `docs/design-system/tokens.json` مؤقتاً (brand-anchor/pressed ← بنفسجي، brand-text ← أخضر، brand-signal ← أزرق، font.text ← DejaVu Sans Mono، radius lg/xl/signature-outer/money-tile/notification-card ← 2px)، وبُني المختبر والمحاكي بالمفاتيح كلها مفتوحة، ومشى المسبار الدائم `tools/ds-gates/probe-token-flip.py` كل شاشات الأدوار الخمسة وشاشات `?start=` و`?panel=` و`?dash=` و`?extra=`، وقرأ لكل عنصر ظاهر قيمه المحسوبة. ثم أُعيدت القيم: `sha256` لـ`tokens.json` قبل القلب وبعده واحد (`f7f18c3b…`).

| ما بقي على القديم | قبل | بعد | الحكم |
|---|---|---|---|
| **الألوان** (anchor/الفعل/البرتقالي): عناصر ما زالت على القيم القديمة | 0 في المختبر و0 في 88 شاشة محاكاة | 0 | كل لون يجري من الرمز. القيم الخام الوحيدة في `ds/sim/src` خارج ملفات هذه الجولة: `screens/panel/PanelScreens.css:451` ‏`#0E3E46` و`:516` و`:576` ‏`#0B6A75` و`:557` ‏`#0E7550` (الثالث) — لم تظهر في الشاشات الممسوحة فتُسجَّل له بالموضع |
| **خط الأساس**: عناصر صريحة على «IBM Plex Sans Arabic» بعد قلب `font.text` | 655 في المختبر و219 في المحاكاة | **0** | **عيب في ds/src أُصلح من أصله:** `fonts/fonts.css` كان يعيد كتابة `--mds-font-text` و`--mds-font-display` بنص حرفي (`'IBM Plex Sans Arabic', 'MDS Fallback Text', sans-serif`) فوق قيمة الرمز، فأي تغيير لـ`font.*` لا يصل الصفحة. الآن `generate-tokens.mjs` يخرج أجزاء كل مكدّس (`--mds-font-text-family-1` و`-generic`) و`generate-fonts.mjs` و`fonts.css` يركّبان المكدّس منها مع إدخال الخط الاحتياطي بعد خط الويب نفسه (الترتيب والقيم كما كانت) |
| **استدارة البطاقات** (16/20/24/28px) | 24: إطوار المختبر `lab-*-stage` فقط (أداة لا تصميم) · 20: `span.mds-page-search-cap--right/left` (PageSearch.css:109-124 — قيمة خام معفاة بقرار المالك 91 «أطراف مربع البحث (20 و21) ليست رموزاً» في `raw_values_allowlist`) · 16: `button.kit-sf.kit-rw` و`div.kit-sf` في `screens/market/MarketDetailKit.css` (الخامس) | كما هي | بطاقات المكتبة كلها تتبع الرمز؛ الباقي معفى موثق أو عند صاحبه |
| **خط الأساس حجم 16px** | 430 عنصرًا | — | لم يُقلب الحجم (الثابت 1)؛ القيمة من `type.body` وغيره، فليست عيبًا |

**قائمة المستثنين (رسوم الصور والشعار):** `ds/src/components/QuickActions/art/*.svg` (21 ملفاً)، `ds/src/icons/assets/ask-symbol.svg`، `ds/sim/src/symbol.ts:14-17` (رمز مايكرو بألوانه)، `assets/brand/micro-logo/**`، رسوم `StartArt` و`MicroLogoFirst`، وكل رموز `color.art-*` في `tokens.json`، وخيار `art` في `EmptyState`. ومعها أدوات لا تصميم: أطراف `lab-*-stage` في المختبر.

**ما لم تصلْه الجولة:** `owner/driverFile` و`owner/bookingForm` و`owner/balances` (رحلة الأداة لم تصلها في البناءين تحت حمل الجهاز) — شاشات من مكوّنات المكتبة، وتُقاس في جولة مستقلة.

### 2. البند 2 — بوابة دائمة: `tools/ds-gates/ds-sim-raw.py`

تعدّ في `ds/sim/src` (الاختبارات وأدوات المحاكير مستثناة **بالاسم**: `shell/RoleScreen.tsx` و`SimPanel.tsx` و`SimBar.tsx` و`TasksSheet.tsx` و`VersionBadge.tsx` و`tasks/tasks.ts` و`motion/lab/**`، ومنتقيات `.sim-panel` و`.sim-bar` و`.sim-motion-lab`): الأزرار الخام `<button>`، وقواعد CSS التي تصيب صنف مكتبة معرَّفاً في `ds/src` (تغيير المكوّن من خارجه)، وقيم اللون الخام، و`px` الخام. **الأرقام المثبّتة لكل ملف في `config.json` ← `sim_raw_pins`: 221 ملفاً؛ المجاميع: أزرار خام 66، تجاوزات من خارج المكوّن 93، قيم لون 23، px خام 437.** الرقم ينزل ولا يزيد: فوق المثبّت فشل، وتحته فشل حتى يُنزل المثبّت، وملف بلا سطر فشل، وسطر لملف محذوف فشل. مثبتة بشواهد خمسة (`--prove`: bad وclean وstale وunpinned وdeadpin) ومسجّلة في `run-ds-gates.py` و`check-all.py`.

### 3. البند 3 — الأحمر الباقي في المكتبة

| البند | ما عُمل | الدليل |
|---|---|---|
| **13.21** PeriodSwitcher | عنوان بطاقة الأسبوع («8 إلى 14/11») كان نصًا خامًا؛ صار عبر `IsolatedText` (`PeriodSwitcher.tsx:151`) | أداة 13 على المختبر محركين: صفر 13.21 في PeriodSwitcher |
| **13.21** NotificationRow | الوقت والسياق والموعد والنتيجة نصوص خام؛ صارت عبر `IsolatedText` (`NotificationRow.tsx:63-80`) | كما أعلاه |
| **13.21** الباقي | `span.mds-ask-draft-row-value` «23/12/2026» ×10 (محركان) — `AskDraftCard` ملف الخامس | مسجَّل له |
| **13.9** الفواصل المرسومة | (1) `IsolatedText` يلصق « · » بجيرتيه بفراغين غير قابلين للكسر (U+00A0) — مساعد واحد يخدم كل مكوّن؛ صُحّحت ستة اختبارات حرفية وفق قاعدة U+00A0. (2) `FundCard` (caption نصي) و`ReviewCard` (label في مساريه الثلاثة) صارت عبر المساعد. (3) `OrderRow`: الفاصلة بعد جزء نصي يسبقها رابط كلمات U+2060، وبعد جزء Money (سطر ذرّي inline-flex — قيس على المحركين أن U+00A0 لا يمنع الكسر بعده) المال وفاصلتها وحدة واحدة `mds-order-row-caption-unit` والفراغ بعدها خارجها؛ مفتاح قاموس جديد `order.captionComma`. (4) عيّنتا `FundCard` في `ds/lab/src/domains/finance.tsx` (عقد ReactNode لا يستطيع المكوّن لمسها): المبلغ والفاصل في `span` بلا التفاف | أداة 13 على المختبر: 13.9 صفر في كل شاشات compose على المحركين (كان 13 فشلاً)؛ m24 خضراء |
| **13.41** وشهاداته | الفحص يستنسخ الحالة المضادة بحذف صنف الحالة وحده؛ Toggle يحمل حالته في `input:checked` فقيس الحالة بنفسها (0 قناة) وأسقط الشهادتين النظيفتين. الآن يُلغي اختيار كل إدخال في النسخة، وشهادتا `clean` و`money-tiles-clean` صارتا بتشريح Toggle الحقيقي | `--prove`: 7 ok، 0 failed — PROVEN |
| **13.38** ×4 | `.mds-filter-bar-quick` على 360 بمجموعة L06 — البند 261 | قرار المالك |

**بنود DIAGNOSIS-PHONE.md (تحقق على main اليوم):** 203 مغلق سابقًا ومؤكد (ds-copy أخضر) · 204: جزء البطل وأيام MonthGrid أُصلحا في 30/12، وبقي قياس الشرائح على بناء ساكن (تُقاس في بطارية هذه الجولة) · 236: ds-dup أخضر (كتلة caption زالت) · 238: ds-raw-values أخضر (0px معفى موثق) · 239: `delivery/parts.tsx:1105-1112` يمرّر «امسح الكل» في `headerActions` بالفعل (الحل المؤقت زال) · 240: ds-copy أخضر (النصوص الثلاثة في القاموس) · 156 (تحديث 77): رحلة touch_audit للمالك في قسم التوصيل — رحلة هذه الجولة بلمس حقيقي قطعت الحجز والقبول والتسليم والفلوس (أدناه) · 159: `drafts.ts:102-104` و`Sheets.tsx:750` عبر `filsToMoneyString` · 160: الخياران `contentHeight` و`corner` في Tile ولا مستعمل لهما اليوم في شاشات المحاكاة (فinance صارت MoneyQuad) · 162: «نقداً ·» في بطاقة الإعلان — IsolatedText يلصق الفاصل الآن.

### 4. البند 4 — جرد السائق والمراجع والتوصيل عند المالك

الجرد قرائي كامل (كل موضع بملف وسطر)؛ وفيما يلي ما عُمل وما بقي مرتبًا بالحالة. القاعدة: لا يتغير الشكل المعتمد، وكل خيار جديد في المكوّن اختياري.

| الشاشة | الجزء | الحالة | الموضع | ما عُمل / ما بقي |
|---|---|---|---|---|
| DriverApplyScreens | حالة التقديم (شارة + سبب) | C | `DriverApplyScreens.tsx:174-187` | بقي: `DriverApprovalStatus` يرسم الشارة والجملة والسبب، والشاشة تزيد `PageHeader` «لم يُقبل طلبك» — الاستبدال يغيّر الشكل فيحتاج قرار شكل (انظر المرشحين) |
| DriverScreens | وصلة نصية في البطل («أوقف الاستقبال») | B | `DriverScreens.tsx:651` زر خام `sim-hero-link` داخل HeroSurface | بقي: HeroSurface بلا خيار وصلة نصية في `actions` (الأفعال أيقونات) — مطلوب خيار في المكتبة |
| DriverScreens/Reviewer/DriverFile/Admin | رأس الكيان (علامة + اسم + تعليق + تقييم) | D | 6 مواضع: `DriverScreens.tsx:678-697`، `DriverFileScreen.tsx:210-234`، `AdminScreens.tsx:331-337` و`438-444` و`633-658` و`1318-1329` | مرشح لمكوّن |
| parts.tsx و5 شاشات | سطر النتيجة (عدد + فرز/خلايا/مسح/مفضلة) | D | `delivery/parts.tsx:756-774` و`1049-1055`، `DriverScreens.tsx:483-518`، `ReviewerScreens.tsx:203-238`، `AdminTasks.tsx:134-161`، `AdminScreens.tsx:208-238` و`896-926` | مرشح لمكوّن؛ زرّاه الخامان `parts.tsx:764` و`:1051` مثبّتان في البوابة (66) |
| DriverManageScreens | اختيار المركبة | C | `DriverManageScreens.tsx:301` زر خام `aria-pressed` | بقي: `Radio`/`ChoiceGrid` — يحتاج مطابقة شكل قبل وبعد |
| 13 موضعًا | أجسام الأوراق `sim-sheet__body` وأكواد الأزرار `sim-sheet__actions` | B | `DriverSheets.tsx` و`OwnerDecisionSheets.tsx` و`AdminScreens.tsx` و`parts.tsx` | بقي: Sheet بلا كثافة قائمة ولا مقعد أزرار سفلية — خياران مطلوبان في المكتبة |
| 10 مواضع | تأكيدات «نعم/لا» غير هدمية مبنية يدويًا | C | `DriverSheets.tsx:293-311` و`510-527` و`538-564`، `OwnerDecisionSheets.tsx:100-121` و`132-152` و`163-188` و`338-355` و`417-435` | بقي: `ConfirmSheet destructive={false}` موجود؛ التعليق القائل إنه هدمي فقط متقادم |
| DeliveryScreen | لافتة الاختيار | B/C | `sim.css:2534-2537` على `.mds-inline-banner` | بقي: `InlineBanner` بلا `actions`/`trailing` تفي بالشكل |
| ReviewerScreens | أيقونة الشخص في صف الدليل | B | `sim.css:2182-2185` على `ProfileIcon` | بقي: خانة بداية ObjectRow بلا حجم أيقونة |
| DriverManageScreens/decisionToast | صنف خروج `mds-toast--closing` من الخارج | B | `DriverManageScreens.tsx:151-170`، `decisionToast.tsx:70` | بقي: Toast بلا خاصية خروج |
| sim.css | عنوان الورقة الكاملة يلتف | B | `sim.css:2460-2462` | بقي: Sheet `size=full` بلا خيار التفاف العنوان |
| DeliveryScreen/DriverScreens/… | الفراغ «لا يوجد» نصيًا | C | `DeliveryScreen.tsx:370-385` و`406-418`، `DriverScreens.tsx:139-146` و`321-324`، `DeliveryAdminScreen.tsx:145` و`171` | بقي: `EmptyState` موجود |

**مرشحون لمكوّن (لا يُنشأ مكوّن — القرار للمالك وClaude Design):** (1) رأس الكيان (6 مواضع أعلاه)؛ (2) سطر النتيجة مع فرزه وخلاياه (7 مواضع)؛ (3) عنوان الكائن `sim-entity-title` (`DriverBookingScreen.tsx:108`، `BookingDetailScreen.tsx:183`، `AdminScreens.tsx:810` و`1039`)؛ (4) رأس خطوات أفقي `sim-steps` (`BookingFormScreen.tsx:75-89`، `DriverApplyScreens.tsx:415-427`)؛ (5) غلاف «تترك ما كتبته؟» المتكرر (10 مواضع)؛ (6) شريط رجوع فرعي (ContextBar + رجوع + شعار) (`AdminScreens.tsx:81-97` وغيرها)؛ (7) ورقة اختيار من قائمة (Sheet + صفوف + علامة الاختيار) (3 مواضع)؛ (8) صف أفعال الكائن `sim-admin-links` (3 مواضع)؛ (9) سطر نص ثانوي واحد بثلاثة أسماء (`sim-form-section__caption` ×50 و`sim-delivery-empty__line` ×31 و`sim-apply-line` ×16)؛ (10) ورقة السبب (راديو + نص + زر) (7 مواضع)؛ (11) زوج وقت من/إلى (`BookingFormScreen.tsx:442-457`).

**مكوّنات لا تُستعمل (تسعة):** `DriverApprovalStatus` — الشاشة ترسمه بيدها (`DriverApplyScreens.tsx:174-187`) ← يُستعمل بعد قرار الشكل. `ChartCard` — `WeekBars` في `screens/parts.tsx:1304-1365` (الأول) ترسمه بيدها ← يستعمله. `ChartCompare` — `DashboardNext.tsx:886-956` (الثالث) ترسمه بيدها ← يستعمله. `ChartLine` — `DashboardNext.tsx:726-768` يرسم خط البطل بيده (سطح داكن لا يناسب ChartCard… ChartLine كما صُمّم) ← قرار المالك. `SlideToConfirm` — إتمام التسليم زر عادي (`Sheets.tsx:1406-1436`) ونص المهمة `tasks/tasks.ts:176-177` يذكره ← قرار المالك. `SlotPicker` — لا شاشة مواعيد متاحة؛ `TimePicker` شبكته الخاصة ← قرار المالك. `DebtSummary` — `MoneyQuad` يعرض الرقمين (`FinanceScreen.tsx:267` و`309-330`) ← قرار المالك. `LedgerRow` — `MovementRow` يغطيه ← قرار المالك. `LockedDetails` — لا حالة مقفلة في المحاكاة، وأخوته (`ListingCard.tsx:385-388` و`ContactBar.tsx:147-148` و`PriceTierTable.tsx:49-51`) يرسمون أقفالهم بيدهم ← قرار المالك.

### 5. البند 5 — الرحلة بلمس حقيقي على 360×740

`ds/sim/tools/probe_delivery_journey.py` (لمس بإحداثيات، `hasTouch/isMobile`، على بناء `ds/sim/dist`): حجز من المالك (O-14 ← O-05 ← O-07 ← O-10) ← تبديل الدور بلا مسح البيانات ← قبول السائق بورقة D-06 (يحدد سعره) ← موافقة المالك على السعر (ص3، ورقة قرار 34) ← «استلمت» ← «وصّلت» مع سؤال المبلغ ← «سلّمت المبلغ» من «مبالغ لديك» ← «تمام» ← «استلمت 25 د» بقرار فوري وToast «تراجع». **46/46 سليماً** (`reports/delivery-journey/journey-360x740-chromium.json`).

**عيبان وُجدا وأُصلاا من أصلهما:**
1. زر ورقة القبول كان يعرض نص الحقل خامًا «وافق بـ 3.5 د» (مخالف 79ز) — صار `moneyD` «وافق بـ 3.500 د» (`DriverSheets.tsx:156`) مع اختبار كاسر (`driver.test.tsx`).
2. رقم اللوحة في بطاقة «مؤكد» يُرسم معكوسًا «55021-13» (الواصلة محايدة في خوارزمية الاتجاه) — `IsolatedText` يعزل الآن `أرقام-أرقام` كوحدة LTR واحدة (`lib/isolate.tsx`) مع اختبار.
