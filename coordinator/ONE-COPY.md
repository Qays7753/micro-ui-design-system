# نسخة واحدة: القواعد والجدول

كُتب 2027-01-02 على الفرع `one-copy` (main `5c93b1242`، والتقويم `cffe43d96`). **هذا هو الملف الوحيد للمتابعة**، ويحل محل جداول `MOVE-FROM-SIM.md`.
يُقرأ من جديد قبل كتابة أي أمر وقبل فحص أي نتيجة، ويُحدّث بعد كل دمج. المشرف يكتب الأوامر ويفحص ويدمج، ولا ينفّذ التعديل بنفسه.

## القواعد (نص المالك)

1. كل ما له شكل مكانه ds/src: اللون والخط والحدود والظل والزوايا والأيقونة والمسافات داخل القطعة. يبقى في ds/sim: البيانات والحالة والأحداث وترتيب القطع في الصفحة. إذا لم تكن متأكداً من شيء، فاسأل المالك.
2. الكود المعتمد يُنقل كما هو، مثل التقويم. ممنوع إعادة الرسم أو التحسين أثناء النقل.
3. إذا كان الأحدث المعتمد في المكتبة، فالمحاكي يتبعها.
4. من ينقل جزءاً يحذف نسخته من المحاكي في الأمر نفسه، ولا يحذف غيرها.
5. لا تؤجل شيئاً ولا تُسقطه إلا بموافقة المالك.
6. الجزء ينتهي عندما يستدعيه المحاكي من المكتبة، وتختفي نسخته القديمة، وتتطابق الصور قبل وبعد، ويتحقق المشرف من الكود لا من تقرير الوكيل.

**قاعدة دائمة (موافقة المالك 2027-01-02):** أي تصميم جديد يدخل المكتبة أولاً، والمحاكي يستدعيه منها. لا يُطلب من وكيل تركيب تصميم في المحاكي وحده.

كل رد من المشرف يُختم بـ: `انتهى __ من __ | قيد التنفيذ: __ | لم يبدأ: __ | ينتظر قراري: __ | أشكال الفحص: المحاكي __، المعرض __`

## قرارات المالك (2027-01-02، بعد اعتماد الجدول كقائمة عمل)

1. **P04 وP37:** خطوتان منفصلتان. المفاتيح على `main` تصبح مثل النسخة المنشورة في أول أمر، قبل النقل. حذف النسخ القديمة آخر خطوة، بأمر منفصل لـManus، وبعد التأكد أن التطبيق الحقيقي لا يستعملها.
2. **P06:** موافق، للعرض فقط، ولا يُستعمل مكان زر Google الحقيقي.
3. **P35:** موافق، يُنقل كما هو، في النهاية وبأمر منفصل، ويفحصه المالك على iPhone.
4. **P38:** يبقى في المحاكي. يستثني الفحص التلقائي ملفاته بقائمة أسماء محددة.
5. **«غير معروف»:** لا موافقة بالجملة.
   - أ. لا يوجد في المكتبة شكل مقابل، أو الشكلان متطابقان: تُعتمد النسخة المنشورة.
   - ب. الشكلان مختلفان: صورة لكل جزء، المحاكي بجانب المكتبة، مع الرقم. المالك يختار، ولا يُنقل الجزء قبل اختياره.
6. الأشكال الميتة لا تُنقل، وتُسجّل مع P37.
7. الأجزاء التي تشترك في ملف تذهب إلى وكيل واحد.
8. **P01:** تُعاد الصور والمفاتيح على وضع النسخة المنشورة، ثم رابط يفتحه المالك على iPhone. يُدمج بعد موافقته وقبل أن يبدأ أول وكيل.
9. **أول أمر لوكيل واحد:** الفحص التلقائي على GitHub، ثم المفاتيح، ثم P10 فقط.

## اعتماد الخطة وتعديلاتها (المالك، 2027-01-02)

**الفحص `sim-shape`:** يشمل `ds/sim/src` و`ds/lab/src`، وخصائص CSS المخصصة (`--*`)، والعرض والارتفاع، وأصناف Tailwind. الموجود يُسجَّل ولا يزيد. القائمة سطر لكل عنصر، وأداتها تحذف فقط. المشرف يولّدها من جديد عند كل دمج.
**حماية main:** لا يدخل commit إلا إذا نجح عليه `sim-shape`، بلا استثناء للمالك.
**الرفع:** الوكيل على فرعه وحده. المشرف يفحص كل جزء ويدمجه.

**لكل أوامر النقل:**
1. الرمز إذا ساوت قيمته تماماً وناسب معناه. وإلا يبقى الرقم ويُسجَّل في `raw_values_allowlist` مع السبب. ممنوع التقريب.
2. من ينقل جزءاً يستبدل نسخته المرسومة في `ds/lab` باستدعاء المكوّن (الملحق 13).
3. كل مكوّن مشترك له وكيل واحد (الملحق 12). غير المالك يكتب طلبه في التقرير.
4. قواعد الملحق 3: كل واحدة بجزء ووكيل، أو بسبب بقائها.
5. الأشكال الـ89 التي لم تظهر في المتصفح تُفتح وتُصوَّر قبل النقل (الملحق 4).
6. الملفات المولّدة يولّدها المشرف بعد الدمج.

**التوزيع:** الملحق 7.

## تعديلات المالك على الأوامر الخمسة (2027-01-02، الأوامر معتمدة بها)

1. الدفعة الثانية (ORDER-4 و5 و6) تُرسل بعد فحص ودمج أول جزأين من الأول (P02 وOPTIONS) ومن الرابع (P14 وOPTIONS). السبب: P09 يحتاج خيار Tile، وP21 يحتاج خيار ObjectRow. الوكيلان يرفعان صور «بعد» لأول جزأين معاً.
2. لا يُرسل ORDER-2 وORDER-3 قبل أن تصير `sim-shape` شرطاً على `main`، وتُجرَّب: `main` يرفض commit فحصه أحمر.
3. كل EXPECTED CHANGE في commit وحده. المشرف يعرض على المالك صورة قبل وصورة بعد مع رقم الجزء، ولا يدمجه قبل موافقته. في P21 يُسمّى كل جواب يتغير. أي فرق آخر خطأ يُصلح.
4. كل «waiting» في التقارير يُسجَّل في الملحق 14، ويُغلق الجدول كله في خطوة قبل P34.
5. عند التعارض في `config.json` والقوائم المشتركة تبقى إضافات الطرفين، والمشرف يتأكد عند الدمج أنه لم يسقط اسم. في قائمة الفحص: نسخة origin ثم `--prune`.
6. المشرف يشغّل الاختبارات كاملة بنفسه قبل دمج ORDER-1.

## وضع المفاتيح في كل بناء وصورة
كما في النسخة المنشورة 0.20.7: كل المفاتيح في `featureFlags.ts` مفتوحة (و`VITE_MARKET_NEXT=1` و`VITE_MONEY_NEXT=1`)، و`PROJECT_SWITCH_READY` وحده مطفأ. تحققت من ذلك في ملفات `gh-pages`.

## الجدول
المسارات من `ds/sim/src/`. «شُوهد» = عدد الأشكال التي ظهرت فعلاً في المتصفح من مجموع أشكال الجزء في الكود.

| الرقم | الاسم | الملف في المحاكي | المقابل في المكتبة | أين الأحدث المعتمد | ماذا ينتقل | ماذا يبقى | شُوهد | الحالة |
|---|---|---|---|---|---|---|---|---|
| P01 | تقويم الطلبات | screens/owner/OrdersScreen.tsx | OrdersCalendar | المحاكي | الشهر والطي والصف العلوي وعنوان اليوم والصفوف | البيانات والحالة والأحداث والقائمة | — | انتهى. المحاكي يستدعيه من المكتبة، والنسخة القديمة محذوفة، و32 صورة متطابقة. الطي بالسحب: المشكلة 93، في أمر الوكيل الرابع |
| P02 | القائمة الجانبية «حسابي» | screens/panel/PanelScreens.tsx، PanelScreens.css | SidePanel (إطار)، ProjectSwitcher، ObjectRow | المحاكي | بطاقة الحساب، الصف بدائرته الملونة، ورقة الصورة، عناوين الأقسام | الصفوف وترتيبها، الأحداث | 25/25 | لم يبدأ |
| P03 | صفحات الحساب الداخلية ومسح البيانات | screens/panel/PanelScreens.tsx، ProjectDataSheets.tsx | ObjectRow، Surface، EntityMark، StepList؛ لا مقابل للصف والبطاقة | المحاكي | صف الصفحة وبطاقتها، صورة الحساب، الأجهزة، أرقام المسح وتحذيره | بيانات الحساب، خطوات المسح | 22/24 | لم يبدأ |
| P04 | شاشات الإعدادات القديمة | screens/settings/SettingsScreens.tsx | ObjectRow، EntityMark | P02 وP03 يحلان محلها | لا شيء إن وافق المالك على الحذف | — | 6/6 | لم يبدأ. لا يُنقل، يُحذف مع P37 في آخر خطوة (Manus) |
| P05 | لوحة المؤشرات | screens/indicators/DashboardNext.tsx، dashboardNext.css، IndicatorPages.tsx | ChartQuad، ChartRing، ChartTanks، ChartRanked، ChartBars (ومنه أعمدة الأسبوعين)، HeroSurface (ومنه بطاقة الربح بخطين والخسارة)؛ لا مقابل لصفوف «يحتاج انتباهك» بالنقطة. صُحح بعد مقارنة الصور: البطاقة موجودة في المكتبة | المحاكي | بطاقة الربح برسمها، أعمدة الأسبوعين وفقاعتها، صفوف يتطلب إجراء، الحالة الفارغة | الأرقام والمدة والأحداث | 32/35 | لم يبدأ |
| P06 | زر Google | screens/start/GoogleSlotSim.tsx | GoogleSignInSlot (مكان للزر الحقيقي، لا يرسمه) | غير معروف | الزر التجريبي وانتظاره وإطاره | حدث الضغط | 1/3 | لم يبدأ. يُنقل للعرض فقط |
| P07 | شاشات البداية والدخول | screens/start/StartFlow.tsx، StartShell.tsx، StartProjectName.tsx، StartFlow.css | StartArt، StartCard، StepList، SidePanel، Sheet | المحاكي؛ وصور الأدوار من المكتبة (مكسورة في المحاكي) | إطار الشاشة وزر الرجوع والعنوان والأزرار المثبتة، شارة الانتظار، بطاقة الحساب، قائمة الجهاز المشترك | ترتيب الشاشات والانتقال بينها والنصوص | 31/32 | لم يبدأ |
| P08 | أول يوم والمشروع الفارغ | screens/start/StartHome.tsx، screens/owner/firstProject.tsx | StartCard tile، StartArt، QuickActions | المحاكي | بطاقة «كم معك الآن؟» الفاتحة والداكنة، شريط الشاشة، الأيقونات | المبالغ والحالة والأحداث | 10/10 | لم يبدأ |
| P09 | بطاقة الزائر وأوراق طلب الدخول | screens/market/MarketNextHome.tsx، MarketSheets.tsx، GuestDelivery.tsx | GuestShell، HeroSurface | غير معروف | البطاقة الداكنة، عنوان القسم، نص ورقة الدخول والنصيحة | الأحداث ومتى تظهر | 5/6 | لم يبدأ. اختيار المالك: المحاكي |
| P10 | المساعدة | screens/help/HelpScreen.tsx | Disclosure، ObjectRow | المحاكي | صف «اسأل مايكرو»، بطاقة الأسئلة وفتحها، «تواصل معنا» | الأسئلة والأجوبة والأحداث | 10/10 | قيد التنفيذ (ORDER-1). الكود والصور فُحصت من المشرف ومتطابقة (16 من 16). لم يُدمج: الفحص `sim-shape` يرفض كل نقل صحيح، والإصلاح في `ORDER-1-FIX.md` |
| P11 | تنزيل التطبيق | screens/help/InstallSheet.tsx | StepList، Sheet | المحاكي | رأس التطبيق، الخطوات بالأرقام والأيقونات، زر «فهمت» الأبيض | معرفة الجهاز والأحداث | 7/7 | لم يبدأ |
| P12 | اختيار الصورة قبل القص | screens/help/PhotoCropScreen.tsx | PhotoCrop، PhotoUploader | القص: المكتبة. شاشة الاختيار: غير معروف | شاشة «اختر صورة» وخطؤها | ملف الصورة والأحداث | 6/8 | لم يبدأ |
| P13 | رئيسية السوق وكل الأقسام | screens/market/MarketNext*.tsx، MarketScreens.tsx، market.css | QuickActions، ChoiceGrid، SellerLine، SearchField | المحاكي للصف؛ صور الأقسام: المكتبة | صف «كل الأردن» وعداده، رأس القسم، قائمة الأقسام، زر كل الفلاتر | الإعلانات والفلاتر وترتيب الصفحة | 5/11 | لم يبدأ |
| P14 | تفاصيل الإعلان | screens/market/MarketDetailKit.tsx، MarketDetailKit.css | ListingHeader، Gallery، PriceTierTable، ContactBar، SupplierHeader | المحاكي؛ بطاقة المورد: المكتبة | الشريط العلوي وأزراره، السطوح، «كيف تشتري»، الإحصاءات، الوصف | بيانات الإعلان والأحداث | 25/27 | لم يبدأ |
| P15 | إضافة إعلان وتعديله | screens/market/ListingEditorScreen.tsx | PageHeader، PhotoUploader، PriceTierBuilder؛ لا مقابل لشريط الخطوات | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | الرأس وشريط الخطوات، الملاحظات والملخص، المعاينة، ورقة الخروج، خيارات الإعلان | المسودة والتحقق والخطوات | 12/16 | لم يبدأ. اختيار المالك: المكتبة (ورقة من الأسفل)، بالأزرار الثلاثة نفسها |
| P16 | إعلاناتي | screens/market/SupplierListings.tsx | OrderRow cover، MetricSmall، EmptyState | غير معروف (مسجل أن قوائمها قديمة) | عنوان المجموعة وعددها، الحالة الفارغة، بداية البائع | الإعلانات والأحداث | 3/5 | لم يبدأ. اختيار المالك: عنوان المجموعة المحاكي، القائمة الفاضية المكتبة |
| P17 | أوراق السوق وسطر النتائج | screens/market/MarketSheets.tsx، MarketNextSection.tsx، delivery/parts.tsx | ResultLine، SearchFilters (لا يستعملهما المحاكي) | سطر النتائج والفلاتر: المكتبة. الباقي: غير معروف | علامة الاختيار، حرف الموقع، عنوان المجموعة، «أُبلغ عنه» | الفلاتر المختارة والنتائج | 5/8 | لم يبدأ. اختيار المالك: عنوان المجموعة المحاكي |
| P18 | البحث | screens/search/SearchNext.tsx، screens/barSearch.tsx | PageSearch | المحاكي للنتائج؛ حقل البحث: المكتبة | مجموعة النتائج وصفها وصورتها، «بحثت عنه»، لا نتائج، شارة الكلمة، أقسام السوق | البحث نفسه والنتائج | 10/18 | لم يبدأ |
| P19 | شعار الشريط ونقطة القائمة | shell/BarLogo.tsx، screens/parts.tsx | AskButton، MicroLogo، NotificationsButton، ContextBar | غير معروف | نقطة «غير مقروء» على القائمة، شكل الشعار في الشريط | متى تظهر النقطة | 2/2 | لم يبدأ |
| P20 | إذن الصوت | ask/AskScreen.tsx | AskConsent، PermissionNotice | غير معروف | بطاقة طلب الإذن وزراها | حالة الإذن | 0/6 | لم يبدأ. يبقى في المحاكي (تقليد نافذة الهاتف)، ويُسجَّل في الأمر 1 |
| P21 | أجوبة «اسأل» وقائمة الأسئلة | ask/AskScreen.tsx، ask/Answer84View.tsx | AskAnswer، AskPoints، AskSection، AskReplies، AskComputedResult | المكتبة لأجوبة «اسأل 2»؛ الباقي: غير معروف | جدول الجواب، «قبل والآن»، المتأخر، التلميح، صف السؤال، محادثة جديدة | المحادثة والأجوبة والأحداث | 4/18 | لم يبدأ. اختيار المالك: جدول الجواب وسطر السؤال المحاكي |
| P22 | رأس اليوم في الحركات | screens/owner/MovementsScreen.tsx | AgendaList (رأس قريب) | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | سطر التاريخ والدخل والخرج | المبالغ والحركات | 3/3 | لم يبدأ. اختيار المالك: المحاكي |
| P23 | الصناديق | screens/owner/FundsScreen.tsx | Tile، Money؛ لا مقابل لرسم الدمج والفصل | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | رقم المجموع، رسم دمج الصندوقين وفصلهما، «غير معروف»، التلميحات | الأرصدة والأحداث | 5/7 | لم يبدأ |
| P24 | تعديل الحركة وإلغاؤها وسجلها | screens/owner/EditMovementSheets.tsx، screens/Sheets.tsx | BeforeAfter، KeyValueList، SegmentedControl، ActivityLog | المحاكي لـ«قبل وبعد»؛ الباقي: غير معروف | أسطر الحركة، الخط الزمني، المبدّل، خانة الموعد، أزرار الإجراء | بيانات الحركة والأحداث | 14/18 | لم يبدأ. اختيار المالك: الصندوق المكتبة (ترك الاختيار للمشرف)، التفاصيل وكيف كانت قبل المحاكي |
| P25 | مطابقة الرصيد ومراجعة الفلوس | screens/owner/MoneyReviewScreen.tsx، ReconSheet.tsx | ReviewCard، Surface | غير معروف | سطر الفرق، النتيجة، آخر مراجعة | الحساب والخطوات | 2/6 | لم يبدأ |
| P26 | صفحة الطلب والمنتجات | screens/owner/forms/OrderPage.tsx، products/ProductsScreen.tsx | ObjectSheet، EmptyState | غير معروف | رقم الطلب، سطر الزبون، الحالة الفارغة | بيانات الطلب | 3/3 | لم يبدأ |
| P27 | تفاصيل الشاشات الرئيسية | screens/parts.tsx، TodayScreen.tsx، FinanceScreen.tsx، DriverScreens.tsx | HeroSurface، StatusBadge، ObjectRow | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | سطر المقارنة، رابط البطاقة الداكنة، «ينتهي قريباً»، سطر الوضع، رسم «كيف حُسب» في فلوسك | الأرقام ومتى تظهر | 3/6 | لم يبدأ |
| P28 | أدواتي | screens/tools/*.tsx، pricing.css، tools.css | Metric، AmountField، Toast | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | نتيجة الأداة، أسطر المكونات ومجموعها، الخطوة، الرسالة | الحساب والمسودات | 3/11 | لم يبدأ. اختيار المالك: المكتبة (Toast الداكن) |
| P29 | رسالة «تم الحفظ» | screens/SavedNotice.tsx | Toast | المحاكي؛ والمكتبة عُدّلت عليه، فتُقارنان | الشكل والمقاس والحركة إن بقي فرق | متى تظهر و«تراجع» و«عرض» | 0/3 | لم يبدأ |
| P30 | رسالة الصباح في الإشعارات | screens/NotificationsScreen.tsx | NotificationsPage، Surface | غير معروف | البطاقة وعنوانها وسطرها | النص والأحداث | 3/3 | لم يبدأ |
| P31 | شريط خطوات النماذج | screens/driver/DriverApplyScreens.tsx، owner/BookingFormScreen.tsx | لا مقابل (StepList قائمة، وStatusTrack لا يستعمله المحاكي) | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | العدد والشريط | رقم الخطوة | 3/3 | لم يبدأ |
| P32 | ملف السائق | screens/owner/DriverFileScreen.tsx، DriverScreens.tsx، AdminScreens.tsx | EntityMark، RatingStars، Gallery، KeyValueList | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | الرأس والتقييم، الصورة البديلة، الحقائق، الوثائق | بيانات السائق | 14/14 | لم يبدأ. اختيار المالك: المحاكي |
| P33 | قطع التوصيل والسائق | delivery/parts.tsx، screens/driver/*، DriverPickSheet.tsx | SearchFilters، IconButton، RouteLine، PhotoUploader | غير معروف | زر الحفظ، خانات الفلتر، صف الوثيقة، التنبيه المثبت، سطر الطريق، الملاحظة، رأس «مبالغ عند السائقين» (BalancesScreen.tsx) | الحجوزات والأحداث | 2/10 | لم يبدأ. اختيار المالك: المكتبة |
| P34 | نصوص وحالات مشتركة | screens/common/CommonScreens.tsx، App.tsx، screens/reviewer/*، BookingFormScreen.tsx | Section، EmptyState، InlineBanner، TextField (رسالة الخطأ)، Money | غير معروف | نص المساعدة والخطأ، عنوان قسم النموذج، الفراغ، شريط انقطاع الإنترنت | محتواها ومكانها وهيكل الصفحة | 16/20 | لم يبدأ. آخر النقل وحده. القائمة الفاضية والمبلغ المكتبة، عنوان القسم المحاكي، ونصوص المساعدة والخطأ مكوّن جديد واحد بإذن المالك |
| P35 | حركة الانتقال وتبدّل القيم | motion/motion.css، screenPresence.tsx، edgeBack.tsx، valueSwap.tsx، saveButton.tsx | رموز الحركة في tokens.json؛ لا مقابل للمكوّنات | غير معروف | ينتظر القرار | ينتظر القرار | 3/7 | لم يبدأ. في النهاية وبأمر منفصل |
| P36 | أشكال موجودة في المكتبة ولا يعرضها معرضها | لا نسخة مرسومة في المحاكي | 16 مكوّناً، القائمة في الملحق 2 | المكتبة | لا كود ينتقل؛ الأشكال تُضاف إلى المعرض | استعمالها كما هو | — | لم يبدأ |
| P37 | النسخ القديمة خلف المفاتيح المطفأة | AccountPanel.tsx، DashboardScreen.tsx، ListingDetailScreen.tsx، أجزاء من MarketScreen.tsx وparts.tsx وSheets.tsx | المكوّنات القديمة المقررة للأرشيف | النسخة المنشورة | لا شيء؛ تُحذف وتُفتح المفاتيح على main إن وافق المالك | — | — | لم يبدأ. آخر خطوة، بأمر منفصل لـManus |
| P38 | أدوات المحاكي نفسه | shell/SimPanel.tsx، TasksSheet.tsx، WhatsNewSheet.tsx، RoleScreen.tsx، VersionBadge.tsx، StartShow.tsx، motion/lab/MotionLab.tsx | لا مقابل | لا ينطبق | ينتظر القرار | ينتظر القرار | 3/60 | لم يبدأ. يبقى في المحاكي، ويُستثنى بالاسم في الفحص (الأمر 1) |
| P39 | عدّاد الأحرف في خانة الكتابة | لا نسخة في المحاكي | TextArea | Claude Design، لوحة الإدارة الدفعة أ (معتمدة 31/12) | الحد الأقصى `maxLength` والعدّاد وعدد الأسطر `rows`، من `docs/design-system/micro-admin/A/components/TextArea` كما هي | — | — | لم يبدأ. اكتُشف في 2027-01-02: الكود وصل ولم يُركَّب |
| P40 | مكوّنات في المكتبة ومعرضها يخفيها | لا ينطبق | RecordTable، DriverCard، RatingStars، RouteLine، StatusTrack، DriverApprovalCard؛ وأيضاً DriverApprovalStatus وSlideToConfirm (لا يستعملهما المحاكي) | المكتبة | إظهارها في المعرض بشكلها الحالي، بلا رسم جديد. سببه المكتوب في `gallery/navigation.ts` «توصيل»، والمالك قرر أن التوصيل داخل النطاق. RecordTable بلا مدخل في أي قائمة | — | — | لم يبدأ. اكتُشف في مقارنة الصور 2027-01-02. التقييم وبطاقة السائق بعد P32 |

**العدد:** 40 جزءاً. انتهى 1 (P01)، قيد التنفيذ 0، لم يبدأ 39، ينتظر المالك 0.

## ما فُحص وما لم يُفحص
- الكود: كل أصناف `sim-` و`kit-` في ملفات CSS كلها. 764 صنفاً، منها 451 شكلاً مرئياً داخل نسخة ببنية المنشورة.
- المتصفح (Chromium، 360×780): 264 شاشة وورقة ثم 71 حالة، مع المحرر والقص والإعلان الحي والبحث المفتوح والتوصيل وشاشات البداية. ظهر 298 من 451.
- لم يظهر الباقي في المتصفح، وهو معروف من الكود وحده: أغلبه أدوات المحاكي، وإذن الصوت، ونتائج الأدوات، و«تم الحفظ»، وبعض أجوبة «اسأل»، و«بحثت عنه».
- لم يُفحص: iPhone وWebKit، وخط 200%، والحركة نفسها. وصور التقويم قبل وبعد لم أجد تسجيلاً لوضع المفاتيح فيها، فتُعاد على وضع النسخة المنشورة قبل دمج P01.
- قواعد تغيّر مكوّن المكتبة من خارجه: 55، في الملحق 3. كل واحدة تتبع جزءها.

## الملحق 1: كل شكل من الـ451 ورقم جزئه

بلا رقم: **0**. مكرر في جزأين: 0. العلامة ° = لم يظهر في المتصفح. الميت مسجل في الملحق 4 ولا يُنقل.

- **P02** (25) `sim-apanel-account` `sim-apanel-avatar-badge` `sim-apanel-avatar-letter` `sim-apanel-caption` `sim-apanel-card` `sim-apanel-layer` `sim-apanel-pad` `sim-apanel-photo` `sim-apanel-photo-head` `sim-apanel-photo-ic` `sim-apanel-photo-img` `sim-apanel-photo-note` `sim-apanel-photo-title` `sim-apanel-picked` `sim-apanel-row` `sim-apanel-row--f24` `sim-apanel-row-circle` `sim-apanel-row-danger` `sim-apanel-row-icon` `sim-apanel-row-line` `sim-apanel-row-square` `sim-apanel-row-square-letter` `sim-apanel-row-title` `sim-apanel-section` `sim-apanel-version`
- **P03** (24) `sim-ppage` `sim-ppage-avatar` `sim-ppage-avatar--photo` `sim-ppage-card--center` `sim-ppage-card--lede` `sim-ppage-card--logo` `sim-ppage-card--photo` `sim-ppage-caret` `sim-ppage-dl-done` `sim-ppage-name-edit`° `sim-ppage-note` `sim-ppage-photo-lg` `sim-ppage-row` `sim-ppage-row-ic` `sim-ppage-section` `sim-ppage-textbtn` `sim-ppage-textbtn--primary`° `sim-ppage-title` `sim-ppage-value-editable` `sim-ppage-value-fixed` `sim-ppage-version` `sim-wipe-count` `sim-wipe-keep` `sim-wipe-what`
- **P04** (6) `sim-settings-doc` `sim-settings-field` `sim-settings-logo` `sim-settings-logo__text` `sim-settings-reason` `sim-settings-value`
- **P05** (35) `sim-dash` `sim-dash-bar-now` `sim-dash-bar-prev` `sim-dash-bars-axis` `sim-dash-bubble` `sim-dash-card` `sim-dash-day` `sim-dash-day-name--today` `sim-dash-days` `sim-dash-delta` `sim-dash-empty` `sim-dash-eye` `sim-dash-gridline` `sim-dash-hero` `sim-dash-hero-area` `sim-dash-hero-axis` `sim-dash-hero-big` `sim-dash-hero-legend` `sim-dash-hero-line-draw` `sim-dash-hero-now` `sim-dash-hero-two` `sim-dash-hero-value` `sim-dash-legend` `sim-dash-legend-i--prev` `sim-dash-legend-i--this` `sim-dash-links` `sim-dash-needs-dot` `sim-dash-needs-dot--problem` `sim-dash-needs-row` `sim-dash-sales-total` `sim-dash-sub` `sim-dash-title` `sim-position-caption`° `sim-sheet-note`° `sim-sheet-period`°
- **P06** (3) `sim-start-gbutton` `sim-start-gbutton--here`° `sim-start-gspinner`°
- **P07** (32) `sim-start` `sim-start-account-avatar` `sim-start-account-card` `sim-start-account-email` `sim-start-account-name` `sim-start-back` `sim-start-backflow` `sim-start-body` `sim-start-fixed` `sim-start-gear-icon` `sim-start-gear-row` `sim-start-j11-backdrop` `sim-start-j11-backrow` `sim-start-j11-backtitle` `sim-start-j11-dim` `sim-start-j11-handle` `sim-start-j11-sheet` `sim-start-j12` `sim-start-j12-danger` `sim-start-j12-group` `sim-start-j12-icon` `sim-start-j12-row` `sim-start-j12-shell` `sim-start-linkrow` `sim-start-section` `sim-start-skip` `sim-start-sub` `sim-start-terms` `sim-start-time` `sim-start-title` `sim-start-title-welcome` `sim-start-waiting-pill`°
- **P08** (10) `sim-first-later` `sim-first-money` `sim-start-j07` `sim-start-j07--embedded` `sim-start-j07-amount` `sim-start-j07-amount-line` `sim-start-j07-amount-title` `sim-start-j07-bar` `sim-start-j07-bar-title` `sim-start-j07-icon`
- **P09** (6) `sim-delivery-cta`° `sim-guest-h2` `sim-guest-hero` `sim-login-sheet` `sim-login-sheet__body` `sim-login-sheet__title`
- **P10** (10) `sim-help-ask` `sim-help-ask__text` `sim-help-contact` `sim-help-faq` `sim-help-faq__a` `sim-help-faq__chev` `sim-help-faq__chev--open` `sim-help-faq__item` `sim-help-faq__q` `sim-help-heading`
- **P11** (7) `sim-install-act--white` `sim-install-app__icon` `sim-install-app__text` `sim-install-steps` `sim-install-steps__key` `sim-install-steps__no` `sim-install-steps__text`
- **P12** (8) `sim-photocrop` `sim-photocrop__input` `sim-photocrop__pick` `sim-photocrop__pick-btn` `sim-photocrop__pick-cancel` `sim-photocrop__pick-error`° `sim-photocrop__pick-title` `sim-photocrop__source`°
- **P13** (11) `sim-market-empty` `sim-market-search-line`° `sim-next-allfilters` `sim-next-catalog__group`° `sim-next-categories` `sim-next-toolrow` `sim-next-toolrow__count` `sim-next-topbar`° `sim-next-topbar__back`° `sim-next-topbar__title`° `sim-usage-exit`°
- **P14** (27) `kit-act` `kit-av` `kit-b` `kit-b--ask` `kit-banner` `kit-body` `kit-bt` `kit-bt--primary` `kit-bt--secondary` `kit-bt--whatsapp` `kit-cap` `kit-desc` `kit-h` `kit-ib` `kit-kv-m` `kit-kv-row` `kit-missing`° `kit-pc` `kit-pressed`° `kit-rw` `kit-rw-e` `kit-rw-m` `kit-sf` `kit-stats` `kit-tb` `kit-title` `kit-verified`
- **P15** (16) `sim-editor-bar` `sim-editor-bar__title` `sim-editor-body` `sim-editor-error`° `sim-editor-exit` `sim-editor-exit__title` `sim-editor-help`° `sim-editor-note` `sim-editor-preview__label` `sim-editor-preview__line` `sim-editor-progress` `sim-editor-progress__part` `sim-editor-summary__group` `sim-editor-summary__value` `sim-market-option`° `sim-market-option__name`°
- **P16** (5) `sim-market-group__count` `sim-market-group__title` `sim-market-mine__empty`° `sim-market-start__title`° `sim-market-stats`
- **P17** (8) `sim-allfilters__group-label`° `sim-filter-check` `sim-location-letter`° `sim-market-count-line` `sim-market-detail__fixed` `sim-market-detail__note` `sim-market-reported`° `sim-result-line__count`
- **P18** (18) `sim-barsearch-cat`° `sim-barsearch-cats`° `sim-barsearch-hit`° `sim-searchnext-applied__chip`° `sim-searchnext-applied__count`° `sim-searchnext-cat` `sim-searchnext-group` `sim-searchnext-group__count` `sim-searchnext-group__title` `sim-searchnext-hit` `sim-searchnext-recent__press`° `sim-searchnext-recent__remove`° `sim-searchnext-recents-head`° `sim-searchnext-scope` `sim-searchnext-state` `sim-searchnext-state--hint` `sim-searchnext-thumb` `sim-sr-only`
- **P19** (2) `sim-bar-logo` `sim-bell-dot`
- **P20** (6) `sim-voice-ask`° `sim-voice-ask-allow`° `sim-voice-ask-caption`° `sim-voice-ask-card`° `sim-voice-ask-deny`° `sim-voice-ask-title`°
- **P21** (18) `sim-a84-new` `sim-a84-note`° `sim-a84-q-caption`° `sim-a84-q-row`° `sim-a84-q-slot`° `sim-a84-tile` `sim-ask-first` `sim-ask-hint`° `sim-ask-late`° `sim-ask-pair`° `sim-ask-pair-now`° `sim-ask-sentence` `sim-ask-table-age`° `sim-ask-table-head`° `sim-ask-table-label`° `sim-ask-table-row`° `sim-ask-table-value`° `sim-ask-topic`°
- **P22** (3) `sim-mov-head` `sim-mov-head__date` `sim-mov-head__word`
- **P23** (7) `sim-funds-add-hint`° `sim-funds-box` `sim-funds-hint` `sim-funds-merge` `sim-funds-total` `sim-funds-unknown` `sim-funds-unknown--tile`°
- **P24** (18) `sim-edit-act` `sim-edit-act--confirm` `sim-edit-amount-icon` `sim-edit-amount-value` `sim-edit-field` `sim-edit-hint` `sim-edit-history-row`° `sim-edit-history-row__text`° `sim-edit-lines` `sim-edit-ln` `sim-edit-reason`° `sim-edit-seg` `sim-edit-seg__btn` `sim-edit-seg__btn--on` `sim-edit-timeline` `sim-edit-timeline__now` `sim-edit-when-box` `sim-form-help--error`°
- **P25** (6) `sim-recon-diff-fund`° `sim-recon-diff-line`° `sim-review-absence`° `sim-review-footer` `sim-review-last` `sim-review-result`°
- **P26** (3) `sim-order-customer-line` `sim-order-number` `sim-products-empty`
- **P27** (6) `sim-expiry__badge`° `sim-expiry__state`° `sim-hero-delta` `sim-hero-link` `sim-object-row-caption-inline` `sim-situation-line`°
- **P28** (11) `sim-pricing__components-sum`° `sim-pricing__danger`° `sim-pricing__field-label`° `sim-pricing__line`° `sim-pricing__live-caption` `sim-pricing__old`° `sim-pricing__toast`° `sim-tool__hint-line` `sim-tool__result`° `sim-tool__sr-only`° `sim-tool__step`
- **P29** (3) `sim-saved-notice`° `sim-saved-notice--closing`° `sim-saved-notice__text`°
- **P30** (3) `sim-morning-message-button` `sim-morning-message-line` `sim-morning-message-title`
- **P31** (3) `sim-steps__count` `sim-steps__fill` `sim-steps__track`
- **P32** (14) `sim-driverfile-doc` `sim-driverfile-fact` `sim-driverfile-fact-label` `sim-driverfile-fact-value` `sim-driverfile-meta` `sim-driverfile-name` `sim-driverfile-photo` `sim-driverfile-photo__initial` `sim-driverfile-prices-note` `sim-driverfile-rating` `sim-driverfile-star` `sim-entity-header__name` `sim-entity-header__ratingcount` `sim-entity-header__ratingnum`
- **P33** (10) `sim-apply-doc`° `sim-apply-line` `sim-bookingdetail-note` `sim-delivery-cells`° `sim-driver-acceptall`° `sim-driver-pinned`° `sim-driverpick-caption`° `sim-driverpick-route`° `sim-fav-toggle`° `sim-fav-toggle--on`°
- **P34** (20) `sim-account-notif` `sim-app` `sim-app--shell` `sim-danger` `sim-delivery-empty` `sim-delivery-empty__line` `sim-entity-title` `sim-form-errors` `sim-form-help` `sim-form-section__caption` `sim-form-section__error`° `sim-form-section__title` `sim-money`° `sim-screen__body` `sim-sheet__section`° `sim-status-banner` `sim-later` `sim-later--tap`° `sim-later__name` `sim-later__note`
- **P35** (7) `sim-edge-layer` `sim-edge-underlay`° `sim-screen-layer` `sim-screen-layer--leaving`° `sim-value-swap__flash`° `sim-value-swap__new` `sim-value-swap__old`°
- **P38** (60) `sim-answer-msg`° `sim-arrival-target`° `sim-bar`° `sim-bar__task`° `sim-chart__bar`° `sim-chart__labels`° `sim-expiry__actions`° `sim-lab-scrollbox`° `sim-lab-scrollbox__row`° `sim-motion-lab`° `sim-motion-lab__body`° `sim-motion-lab__fake-row`° `sim-motion-lab__head`° `sim-motion-lab__kb-bar`° `sim-motion-lab__kb-dock`° `sim-motion-lab__label`° `sim-motion-lab__meta`° `sim-motion-lab__note`° `sim-motion-lab__row-info`° `sim-motion-lab__run`° `sim-motion-lab__stats`° `sim-motion-lab__title`° `sim-panel__body`° `sim-panel__footer`° `sim-panel__note`° `sim-panel__row`° `sim-panel__row-end`° `sim-pay__bar`° `sim-pay__fill`° `sim-role`° `sim-role__body`° `sim-role__footer`° `sim-role__icon-mark`° `sim-skeleton-to-content`° `sim-startshow` `sim-startshow-bar` `sim-startshow-count` `sim-symbol-grid__bounds`° `sim-symbol-grid__canvas`° `sim-task-current__none`° `sim-task-current__role`° `sim-task-current__sentence`° `sim-task-row`° `sim-task-row__id`° `sim-task-row__sentence`° `sim-tasks-sheet__body`° `sim-track__dot`° `sim-track__fill`° `sim-track__line`° `sim-track__text`° `sim-version`° `sim-whatsnew__badge`° `sim-whatsnew__chip`° `sim-whatsnew__date`° `sim-whatsnew__entry`° `sim-whatsnew__list`° `sim-whatsnew__role`° `sim-whatsnew__section-title`° `sim-whatsnew__try`° `sim-whatsnew__try-row`°

## الملحق 2: P36، أشكال لا يعرضها المعرض

- Button: نص على الخلفية، ثانوي كبير، على سطح داكن
- ContactBar: كبير
- DurationPicker: بعرض محتواه
- EntityMark: متوسط على الخلفية
- Gallery: بعرض الشاشة والنقاط فوق الصورة، وصورة واحدة
- InlineBanner: انتظار داخل السطر، بلا إنترنت صغير، محايد صغير
- ListingCard: غير متاح، ومعاينة
- MicroLogo وMicroLogoFirst: قطع الحركة
- Money: مصغّر، عنوان، كبير خارج، تحويل
- NextActionCard: كبيرة
- ObjectRow: الحالي، الخطر، الدائرة المحايدة، مشاركة، غير متاح
- OrderRow: بصورة
- PageSearch: مفتوح وفيه كتابة
- Sheet: اختيار، وملء الشاشة بنوعيه
- StartArt: رسوم البداية بأشكالها
- Tile: سطر متأخر

## الملحق 3: الـ55 قاعدة في المحاكي تغيّر مكوّناً من المكتبة

كل قاعدة لها جزء ووكيل، أو سبب بقائها. التي تبقى ترتب القطع في الصفحة ولا تغيّر شكلها، فتبقى مسجّلة في قائمة الفحص.

| القاعدة | الجزء | الوكيل | أين تذهب، أو لماذا تبقى |
|---|---|---|---|
| `.sim-screen-layer[data-ds-screen='enter-back'] .mds-action-bar` | P35 | 2 | تنتقل مع حركة الانتقال |
| `.sim-screen-layer[data-ds-screen='enter-forward'] .mds-action-bar` | P35 | 2 | تنتقل مع حركة الانتقال |
| `.sim-screen-layer[data-ds-screen^='exit-'] .mds-action-bar` | P35 | 2 | تنتقل مع حركة الانتقال |
| `[data-ds-motion-profile='driver'] .sim-screen-layer[data-ds-screen='en` | P35 | 2 | تنتقل مع حركة الانتقال |
| `.sim-product-component .mds-amount-field` | — | يبقى | عرض الخانات جنب بعض في سطر المكوّنات (P26) |
| `.sim-dash-hero .mds-amount-visibility-toggle` | P05 | 2 | تختفي مع استعمال HeroSurface |
| `.mds-balance-facts` | P33 | 3 | رأس «مبالغ عند السائقين»، في BalancesScreen |
| `.mds-balance-head` | P33 | 3 | رأس «مبالغ عند السائقين»، في BalancesScreen |
| `.sim-ask-first .mds-button` | P21 | 5 | العرض الكامل: خيار `stretch` الموجود في Button إن تطابقت الصورة |
| `.sim-market-mine .sim-actions-row > .mds-button:only-child` | — | يبقى | زر وحيد يملأ السطر (P16) |
| `.sim-market-start .sim-actions-row > .mds-button:only-child` | — | يبقى | زر وحيد يملأ السطر (P16) |
| `.sim-edit-act:not(.sim-edit-act--confirm) .mds-button--danger` | P24 | 4، والخيار عند 2 | Button خطر هادئ |
| `.sim-start-fixed .mds-button--primary` | P07 | 2 | داخل إطار شاشات البداية وStepList |
| `.sim-start-j07-amount .mds-button--text` | P08 | 2 | داخل بطاقة «كم معك الآن؟» |
| `.sim-start-j07-amount .mds-button--text .mds-button-label` | P08 | 2 | داخل بطاقة «كم معك الآن؟» |
| `.mds-card-grid` | P37 | Manus | ميتة: أول اثنتين لا يستعملهما أي ملف، والثالثة في AccountPanel القديم |
| `.sim-app--shell[data-sim-dev-bar] .mds-context-bar` | — | يبقى | شريط المطوّر، أداة المحاكي (P38) |
| `.sim-screen[data-ordcal-view] > .mds-context-bar` | — | يبقى | تثبيت الشريط أعلى الصفحة |
| `.mds-day-quiet` | P27 | 3 | سطر اليوم الفارغ، في TodayScreen وPanelScreens |
| `.sim-product-component .mds-icon-button` | — | يبقى | محاذاة الزر مع الخانة (P26) |
| `.kit-banner .mds-inline-banner` | P14 | 4 | داخل تنبيه الإعلان وبطاقة «كيف تشتري» |
| `.sim-delivery-selection .mds-inline-banner` | — | يبقى | توزيع العرض بين قطعتين (P33) |
| `.sim-ppage-security > .mds-inline-banner` | — | يبقى | المسافة بين قطعتين (P03) |
| `.sim-screen[data-sim-screen-body='notifications'] > .mds-notifications` | — | يبقى | القائمة تملأ ارتفاع الصفحة |
| `.sim-ask-first .mds-object-row` | P21 | 5، والخيار عند 1 | ObjectRow بلا حشوة جانبية |
| `.sim-searchnext-group .mds-object-row` | P18 | 3، والخيار عند 1 | ObjectRow في نتائج البحث |
| `.sim-account-driver-apply .mds-object-row-label` | P37 | Manus | ميتة: أول اثنتين لا يستعملهما أي ملف، والثالثة في AccountPanel القديم |
| `.sim-searchnext-group .mds-object-row > .mds-object-row-text` | P18 | 3، والخيار عند 1 | ObjectRow في نتائج البحث |
| `.mds-ordcal` | — | يبقى | الصفحة تخبر التقويم بارتفاع شريط التبويبات |
| `.sim-screen--searchnext .mds-ordcal` | — | يبقى | الصفحة تخبر التقويم أن لا شريط فوقه |
| `[data-sim-font='200'] .mds-ordcal` | P01، مع المشكلة 93 | 4 | ارتفاع صف الأدوات مكتوب رقماً (138) في المحاكي وحده. المكوّن يقيسه بنفسه، وإلا أخطأ في التطبيق مع الخط الكبير |
| `.sim-screen--searchnext > .mds-page-search` | — | يبقى | البحث يملأ ارتفاع الصفحة |
| `.sim-searchnext-guest > .mds-page-search` | P37 | Manus | ميتة: أول اثنتين لا يستعملهما أي ملف، والثالثة في AccountPanel القديم |
| `.kit-pc .mds-quantity-stepper` | P14 | 4 | داخل تنبيه الإعلان وبطاقة «كيف تشتري» |
| `.sim-review-step .mds-review-card + .mds-review-card` | — | يبقى | المسافة بين قطعتين (P25) |
| `.sim-ppage-security > .mds-section` | — | يبقى | المسافة بين قطعتين (P03) |
| `body .mds-sheet` | P03 | 1 | طبقة الورقة فوق صفحة الحساب |
| `[data-ds-motion-profile='driver'] .mds-sheet .mds-sheet-panel` | P35 | 2 | تنتقل مع حركة الانتقال |
| `[data-ds-motion-profile='driver'] .mds-sheet--closing .mds-sheet-panel` | P35 | 2 | تنتقل مع حركة الانتقال |
| `[data-ds-motion-profile='driver'] .mds-sheet .mds-sheet-scrim` | P35 | 2 | تنتقل مع حركة الانتقال |
| `[data-ds-motion-profile='driver'] .mds-sheet--closing .mds-sheet-scrim` | P35 | 2 | تنتقل مع حركة الانتقال |
| `.mds-sheet--size-full .mds-sheet-title-full` | P17 | 3، والخيار عند 1 | Sheet: العنوان الطويل ينكسر |
| `.sim-start-j12-shell .mds-side-panel-body` | P07 | 2، والخيار عند 1 | SidePanel بلا حشوة |
| `html[data-ds-motion-reduced='true'] .mds-skeleton` | P35 | 2 | تنتقل مع حركة الانتقال |
| `.sim-start .mds-step-list` | P07 | 2 | داخل إطار شاشات البداية وStepList |
| `.sim-start[data-start-screen='browser'] .mds-step-list` | P07 | 2 | داخل إطار شاشات البداية وStepList |
| `.sim-start[data-start-screen='createAccount'] .mds-step-list` | P07 | 2 | داخل إطار شاشات البداية وStepList |
| `.sim-start[data-start-screen='driverWait'] .mds-step-list` | P07 | 2 | داخل إطار شاشات البداية وStepList |
| `.sim-start-j07 .mds-tab-bar` | P08 | 2 | الارتفاع 84 إلى TabBar؛ مكانه أسفل الصفحة يبقى |
| `.sim-product-component .mds-text-field` | — | يبقى | عرض الخانات جنب بعض (P26) |
| `.sim-guest-tiles .mds-tile-action-text` | P09 | 3، والخيار عند 4 | Tile |
| `.sim-notifications-undo .mds-toast` | P30 | 1 | Toast |
| `.sim-a84-new .mds-type-caption` | P21 | 5 | لون السطر الثانوي داخل القطعة |
| `.sim-a84-tile .mds-type-caption` | P21 | 5 | لون السطر الثانوي داخل القطعة |
| `.sim-ask-pair .mds-type-caption` | P21 | 5 | لون السطر الثانوي داخل القطعة |

**العدد:** 55. تنتقل 37، وتبقى 15، وميتة 3.

قواعد وجدتها عند مراجعة الملفات ولم تكن في القائمة:
- `[data-sim-ask-loading] .mds-ask-button svg` (دوران الشعار أثناء التفكير، قاعدتان): P35، الوكيل 2.
- `.sim-start-fixed .mds-button-icon svg` (22): P07، الوكيل 2. و`.sim-start .mds-inline-banner + .sim-start-gslot`: P07، الوكيل 2.
- `.sim-ppage-security .mds-section > .sim-ppage-note`: P03، الوكيل 1.
- `#finance-funds .mds-tile-grid > .sim-money-tile-span-row`: تبقى، ترتيب القطع.
- `html[data-sim-motion='off'] .ds-motion-root`: تبقى، أداة المحاكي (P38).

## الملحق 4: الكود الميت (لا يُنقل، ويُسجّل مع P37)

غير الظاهر في المتصفح: 153 شكلاً. منها 57 من أدوات المحاكي، و7 ميتة، والباقي 89 مستعمل وله طريق في الكود.

- `sim-expiry__badge` `sim-expiry__state`: المكوّن `QuoteExpiry` لا تستدعيه أي شاشة.
- `sim-fav-toggle` `sim-fav-toggle--on`: المستدعي الوحيد لـ`DirectoryFilters` يطفئ الزر.
- `sim-barsearch-cat` `sim-barsearch-cats`: سوق النسخة المنشورة بحثه في SearchNext.
- `sim-market-search-line`: لا أحد يفتح النتائج بنطاق «search».
- أشكال P04 الستة: ظهرت لأنني فتحتها مباشرة؛ مدخلها الوحيد `AccountPanel` القديم.

المستعمل الذي لم يظهر:
- **P03** `sim-ppage-name-edit` `sim-ppage-textbtn--primary`
- **P05** `sim-position-caption` `sim-sheet-note` `sim-sheet-period`
- **P06** `sim-start-gbutton--here` `sim-start-gspinner`
- **P07** `sim-start-waiting-pill`
- **P09** `sim-delivery-cta`
- **P12** `sim-photocrop__pick-error` `sim-photocrop__source`
- **P13** `sim-next-catalog__group` `sim-next-topbar` `sim-next-topbar__back` `sim-next-topbar__title` `sim-usage-exit`
- **P14** `kit-missing` `kit-pressed`
- **P15** `sim-editor-error` `sim-editor-help` `sim-market-option` `sim-market-option__name`
- **P16** `sim-market-mine__empty` `sim-market-start__title`
- **P17** `sim-allfilters__group-label` `sim-location-letter` `sim-market-reported`
- **P18** `sim-barsearch-hit` `sim-searchnext-applied__chip` `sim-searchnext-applied__count` `sim-searchnext-recent__press` `sim-searchnext-recent__remove` `sim-searchnext-recents-head`
- **P20** `sim-voice-ask` `sim-voice-ask-allow` `sim-voice-ask-caption` `sim-voice-ask-card` `sim-voice-ask-deny` `sim-voice-ask-title`
- **P21** `sim-a84-note` `sim-a84-q-caption` `sim-a84-q-row` `sim-a84-q-slot` `sim-ask-hint` `sim-ask-late` `sim-ask-pair` `sim-ask-pair-now` `sim-ask-table-age` `sim-ask-table-head` `sim-ask-table-label` `sim-ask-table-row` `sim-ask-table-value` `sim-ask-topic`
- **P23** `sim-funds-add-hint` `sim-funds-unknown--tile`
- **P24** `sim-edit-history-row` `sim-edit-history-row__text` `sim-edit-reason` `sim-form-help--error`
- **P25** `sim-recon-diff-fund` `sim-recon-diff-line` `sim-review-absence` `sim-review-result`
- **P27** `sim-situation-line`
- **P28** `sim-pricing__components-sum` `sim-pricing__danger` `sim-pricing__field-label` `sim-pricing__line` `sim-pricing__old` `sim-pricing__toast` `sim-tool__result` `sim-tool__sr-only`
- **P29** `sim-saved-notice` `sim-saved-notice--closing` `sim-saved-notice__text`
- **P33** `sim-apply-doc` `sim-delivery-cells` `sim-driver-acceptall` `sim-driver-pinned` `sim-driverpick-caption` `sim-driverpick-route`
- **P34** `sim-form-section__error` `sim-money` `sim-sheet__section` `sim-later--tap`
- **P35** `sim-edge-underlay` `sim-screen-layer--leaving` `sim-value-swap__flash` `sim-value-swap__old`

**توزيعها:** الوكيل 1: 7، 2: 14، 3: 28، 4: 12، 5: 14. ثم P34: 4 (الوكيل 1)، وP35: 4 (الوكيل 2)، وP20: 6 لا تنتقل.
**قبل النقل:** تُفتح حالة كل شكل وتُصوَّر. ما لا يمكن فتحه يُكتب اسمه في التقرير، ولا يُحسب متطابقاً.

## الملحق 5: P27 وP33 وP34 بالتفصيل

| الجزء | الشكل | الملف | أين يذهب |
|---|---|---|---|
| P27 | `sim-hero-delta` | screens/owner/TodayScreen.tsx، FinanceScreen.tsx، driver/DriverScreens.tsx | HeroSurface |
| P27 | `sim-hero-link` | driver/DriverScreens.tsx | HeroSurface |
| P27 | `sim-object-row-caption-inline` | driver/DriverScreens.tsx | ObjectRow (السطر الثاني) |
| P27 | `sim-situation-line` | owner/TodayScreen.tsx | Surface (نص بطاقة التركيز) |
| P27 | `sim-expiry__badge`، `sim-expiry__state` | screens/parts.tsx | ميت: P37 |
| P33 | `sim-apply-doc` | driver/DriverApplyScreens.tsx، DriverManageScreens.tsx، DriverScreens.tsx | ObjectRow (المسافة حول الصف) |
| P33 | `sim-apply-line` | screens/Sheets.tsx، driver/DriverApplyScreens.tsx، DriverManageScreens.tsx | النص المشترك (مع P34) |
| P33 | `sim-bookingdetail-note` | driver/DriverBookingScreen.tsx، owner/BookingDetailScreen.tsx | النص المشترك (مع P34) |
| P33 | `sim-delivery-cells` | delivery/parts.tsx | FilterChips (أرضية الخانات) |
| P33 | `sim-driver-acceptall` | driver/DriverSheets.tsx | Sheet (مسافة المحتوى) |
| P33 | `sim-driver-pinned` | driver/DriverScreens.tsx | InlineBanner، حسب اختيار المالك |
| P33 | `sim-driverpick-caption` | owner/DriverPickSheet.tsx، BookingFormScreen.tsx | النص المشترك (مع P34) |
| P33 | `sim-driverpick-route` | owner/DriverPickSheet.tsx | ObjectRow (نهاية الصف) |
| P33 | `sim-fav-toggle`، `sim-fav-toggle--on` | delivery/parts.tsx | ميت: P37 |
| P34 | `sim-app`، `sim-app--shell`، `sim-screen__body`، `sim-status-banner` | App.tsx وكل الشاشات | اللون والخط: أساس المكتبة. المسافات وترتيب الصفحة: تبقى في المحاكي |
| P34 | `sim-delivery-empty`، `sim-delivery-empty__line` | owner/DeliveryScreen.tsx، BookingFormScreen.tsx، driver/*، common/CommonScreens.tsx | EmptyState، حسب اختيار المالك |
| P34 | `sim-form-section__title` | owner/BookingFormScreen.tsx | Section، حسب اختيار المالك |
| P34 | `sim-money` | reviewer/ReviewerSheets.tsx | Money، حسب اختيار المالك |
| P34 | `sim-form-help`، `sim-form-section__caption` | ask/AskScreen.tsx، screens/Sheets.tsx، owner/*، driver/*، common/* | النص المشترك |
| P34 | `sim-form-errors`، `sim-form-section__error` | driver/DriverApplyScreens.tsx، DriverSheets.tsx، owner/BookingFormScreen.tsx | النص المشترك (حالة الخطأ) |
| P34 | `sim-account-notif` | reviewer/AdminScreens.tsx (وAccountPanel.tsx القديم) | النص المشترك |
| P34 | `sim-entity-title` | common/CommonScreens.tsx، driver/DriverBookingScreen.tsx، owner/BookingDetailScreen.tsx، reviewer/AdminScreens.tsx | PageHeader (الخط نفسه، يُؤكد بالصورة عند النقل) |
| P34 | `sim-sheet__section` | reviewer/ReviewerSheets.tsx | Section |
| P34 | `sim-danger` | panel/PanelScreens.tsx | ينتقل مع P03 لأن ملفه وحيد |
| P34 | `sim-later`، `sim-later--tap`، `sim-later__name`، `sim-later__note` | screens/parts.tsx (يستعملها PanelScreens.tsx وSheets.tsx) | تبقى في المحاكي: لافتة «يُركَّب لاحقاً» ليست من التطبيق |

## الملحق 6: «غير معروف» بعد التقسيم

**أ. لا مقابل أو متطابق، فيُعتمد المنشور:** P12 (شاشة الاختيار)، P19، P23، P25، P26، P27، P30، P31، وما بقي من P09 وP15 وP16 وP17 وP21 وP24 وP28 وP32 وP33 وP34 خارج القائمة ب.

**ب. الشكلان مختلفان، ولا يُنقل قبل اختيار المالك.** الصور على فرع المنسق: `coordinator/preview/one-copy/`.
- P09: بطاقة الزائر
- P15: نافذة الخروج
- P16: عنوان المجموعة، قائمة فاضية
- P17: عنوان المجموعة
- P21: جدول الجواب، سطر السؤال
- P22: رأس اليوم
- P24: اختيار الصندوق، أسطر التفاصيل، كيف كانت قبل
- P28: رسالة فُرّغت الحقول
- P32: التقييم
- P33: تنبيه توقف الاستقبال
- P34: قائمة فاضية، عنوان قسم، المبلغ

P20: النافذة تقليد لنافذة إذن الهاتف نفسها، ولا مقابل لها. بانتظار قرار المالك.

## الملحق 7: التوزيع والترتيب (اعتمده المالك 2027-01-02)

| الخطوة | من | الأجزاء |
|---|---|---|
| 1 | الوكيل 1 وحده | ORDER-1: المشكلتان 94 و95، والفحص، والمفاتيح، وP10. يسجّل استثناء P38 وبقاء P20 |
| 2 | المالك والمشرف | تفعيل شرط `sim-shape` على `main`، وتجربة أنه يرفض commit أحمر |
| 3 | الوكيلان 1 و4 (ORDER-2 وORDER-3) | الأول يبدأ بـP02 ثم OPTIONS، والرابع يبدأ بـP14 ثم OPTIONS |
| 4 | الوكلاء 2 و3 و5 (ORDER-4 و5 و6)، بعد فحص ودمج أول جزأين من 1 و4 | الجدول التالي |
| 5 | الوكيل 4 بعد انتهاء 3 | P11 وP24 (يشتركان مع السوق والتوصيل في FinanceScreen.tsx وSheets.tsx) |
| 6 | أصحاب الأسطر | إغلاق الملحق 14 كله، ومنه RatingStars وDriverCard في المعرض. لا يبدأ P34 وفيه سطر مفتوح |
| 7 | الوكيل 1 وحده | P34. يملك في هذه الخطوة كل مكوّن يلمسه |
| 8 | الوكيل 2 وحده | P35، ويفحصه المالك على iPhone |
| 9 | Manus، بأمر منفصل | حذف P04 وP37 والميت، بعد التأكد أن التطبيق الحقيقي لا يستعمله |

| الوكيل | أجزاؤه بالترتيب |
|---|---|
| 1 | P02، P03، P12، P29، P30 |
| 2 | P05، P07، P06، P08، P28 |
| 3 | P09، P13، P15، P16، P17، P18، P19، P31، P32، P33، P27 |
| 4 | P14، P22، P23، P25، P26، والمشكلة 93، ثم P11 وP24 في الخطوة 5 |
| 5 | P21، P36، P39، P40 (بلا RatingStars وDriverCard قبل انتهاء P32) |

- المشرف يدمج وكيلاً بعد الآخر، لا الخمسة معاً، ويولّد بعد كل دمج: dist وstandalone وMANIFEST وقائمة الفحص.
- `sim.css` مشترك: كل وكيل يحذف أسطر أجزائه وحدها، ولا يرتب الملف.

## الملحق 8: فحص التقويم P01 (2027-01-02، مفاتيح المنشور)

- قبل = `5c93b1242`، بعد = `cffe43d96`. 32 صورة: القائمة والشهر والتمرير ويوم فاضٍ، بعرض 320 و360 و390، وخط 200%. صفر بكسل مختلف.
- **مشكلة قديمة 93:** الشهر لا ينطوي إلى أسبوع عند السحب. السبب: الصفحة تتمرر داخل `mds-page-search-page`، والطي يستمع لتمرير النافذة. هي نفسها في 0.20.7 المنشورة وقبل النقل وبعده. المكوّن فيه الخيار `scroller`، والمحاكي لا يمرره.

## الملحق 9: المفاتيح والتطبيق الحقيقي

- `featureFlags.ts` يستورده `ds/sim/src` وحده. `ds/src` لا يقرأ أي مفتاح ولا يستورد من المحاكي، والحزمة `@micro/ds` لا تنشر إلا `dist`. لم أفتح مستودع التطبيق.
- فتح المفاتيح يكسر اختبارات 71 ملفاً تفحص الشاشات القديمة. جُرّب الحل: متغير اختبار يعيد القيم القديمة لهذه الملفات وحدها. الباقي 1194 اختباراً تنجح كلها، والقديمة تنجح كلها عدا `market/detail.test.tsx` الذي يفشل اليوم على main.

## الملحق 10: اختيارات المالك للأشكال المختلفة (2027-01-02)

| الشكل | اختيار المالك | المرجع أو ملاحظة المشرف |
|---|---|---|
| P09 بطاقة الزائر | المحاكي | متفق |
| P15 نافذة الخروج | المكتبة | متفق. ux-spec السوق S-07: `Sheet` بثلاثة أزرار، لا `ConfirmSheet` |
| P16 أ وP17 عنوان المجموعة | المحاكي | المشرف رأى المكتبة ثم أخذ باختيار المالك |
| P16 ب وP34 أ قائمة فاضية | المكتبة | متفق |
| P21 أ جدول الجواب | المحاكي | حُسم برأي المشرف. MICRO-POLISH-R2 (19/12) يطلبه «بلا صندوق» كالمحاكي |
| P21 ب سطر السؤال | المحاكي | حُسم برأي المشرف. المالك وافق عليه بشكل المحاكي في MICRO-R8 (30/12)، صورتا Q08 وQ09: الاسم ملوّن وسهم في آخر السطر |
| P22 رأس اليوم | المحاكي | حُسم برأي المشرف. MICRO-MONEY 3.0 §2.1 والقرار 85 يعتمدان شكل المحاكي، ولا مقابل له في المكتبة |
| P24 أ اختيار الصندوق | للمشرف | المكتبة: `SegmentedControl`، المستعمل في 13 ملفاً |
| P24 ب أسطر التفاصيل | المحاكي | متفق |
| P24 ج كيف كانت قبل | المحاكي | متفق |
| P28 رسالة فُرّغت الحقول | المكتبة | حُسم برأي المشرف. MICRO-TOOLS 1.0 يطلب `Toast`، وهو الداكن في باقي الشاشات |
| P32 التقييم | المحاكي | متفق |
| P33 تنبيه توقف الاستقبال | المكتبة | متفق. التوصيل 3.3 يطلب `InlineBanner` |
| P34 ب عنوان قسم في نموذج | للمشرف | المحاكي: العنوان الصغير |
| P34 ج المبلغ في المراجعة | المكتبة | متفق |

**وافق المالك أيضاً (2027-01-02):**
- دمج `one-copy` في `main`. لم يجرّب النسخة الجديدة على iPhone؛ جرّب التقويم سابقاً واكتفى بذلك. أمر بالدمج في 2027-01-02.
- إصلاح المشكلة 93 (طي الشهر بالسحب): في أمر الوكيل الرابع (الملحق 7).
- P20 تبقى في المحاكي.
- مكوّن جديد واحد في المكتبة لنصوص المساعدة والخطأ (P34).

## الملحق 11: ملفات Claude Design، أين ذهبت (فحص 2027-01-02)

**ما وصل كوداً جاهزاً** (micro-r5، r6، r7، r8، micro-ask-2، micro-admin أ وب وج): قورنت أسماء المكوّنات والأصناف والخصائص بـ`ds/src`. كل المكوّنات موجودة، وخيارات لوحة الإدارة كلها عدا `TextArea` (P39). هذا فحص وجود بالاسم، لا مقارنة شكل.
- أجزاء الشاشات داخل هذه الملفات دخلت المحاكي وحده، ومنها ما كتب ملف التصميم نفسه أن مكانه `sim.css`: بطاقة الزائر (P09)، وصفحات الحساب والمسح (P03)، وأول يوم (P08)، وأسئلة «اسأل» (P21).
- `micro-r8/3/8-quick-filters` غير مركّب عن قصد: ملغى.

**ما وصل رسماً وصفحات** (micro-final، r3-1، r3-2، r4، التقويم، الأدوات، محادثة «اسأل»): أغلبه رُسم في المحاكي، وهو أغلب أجزاء الجدول.

**السبب:** قائمة التسليم قالت «المكتبة أولاً، ثم المحاكاة»، وأوامر المنسق لم تفرضها. في جولة R8 أُعطي `ds/src` للوكيل الرابع وحده، والباقون ملفات المحاكي وحدها.

**لم يُفحص بعد:** مقارنة كل صورة معتمدة بالمكتبة. الجدول بُني من كود المحاكي، فما لم يُركَّب في أي مكان لا يظهر فيه. هذا الفحص لازم قبل أوامر باقي الوكلاء.

## الملحق 12: لكل مكوّن وكيل واحد يعدّله

- المالك وحده يعدّل ملفات المكوّن. غيره يستعمله، ويكتب في التقرير: المكوّن، والخيار الناقص، والقيم كما هي في المحاكي.
- المشرف يضع الطلبات المعروفة في أول أمر المالك، وينقل الجديد منها إليه.
- المكوّن الجديد يملكه من ينقله.

| المكوّن | المالك | من يحتاجه | الطلب المعروف من الآن |
|---|---|---|---|
| ObjectRow | 1 | 3 و5 | صف نتائج البحث (P18)، السطر الثاني والمسافة حول الوثيقة ونهاية الصف (P27 وP33)، بلا حشوة جانبية (P21) |
| Sheet | 1 | 3 | العنوان الطويل ينكسر (P17)، مسافة المحتوى (P33) |
| SidePanel | 1 | 2 | بلا حشوة (P07) |
| EntityMark | 1 | 3 | الصورة البديلة للسائق (P32) |
| EmptyState | 1 | 2 و3 و4 | الحالة الفارغة في P05 وP16 وP26 |
| Toast | 1 | 2 | رسالة «فُرّغت الحقول» (P28)، بلا تغيير متوقع |
| Button | 2 | 4 | خطر هادئ (P24) |
| StepList | 2 | 1 و4 | خطوات المسح (P03) وتنزيل التطبيق (P11) |
| HeroSurface | 2 | 3 | سطر المقارنة والرابط في البطاقة الداكنة (P27) |
| Tile | 4 | 3 | نص المربعات في صفحة الزائر (P09) |
| InlineBanner | 4 | 3 | تنبيه توقف الاستقبال (P33) |
| SegmentedControl | 4 | — | اختيار الصندوق (P24) |

**القائمة الكاملة (152):**
- **الوكيل 1:** ObjectRow، EntityMark، Toast، Surface، Section، TextField، Sheet، ConfirmSheet، ObjectSheet، SidePanel، ProjectSwitcher، EmptyState، ErrorState، Skeleton، Switch، Toggle، Checkbox، Radio، Well، PhotoCrop، NotificationsPage، NotificationBanner، NotificationCenter، NotificationRow، NotificationsBell، NotificationsButton، PermissionNotice
- **الوكيل 2:** Button، IconButton، ActionBar، StepList، StartArt، StartCard، SlideName، GoogleSignInSlot، MicroLogo، MicroLogoFirst، HeroSurface، TabBar، QuickActions، ChoiceGrid، Metric، AmountVisibilityToggle، ChartBalance، ChartBars، ChartCard، ChartLine، ChartQuad، ChartRanked، ChartRing، ChartStacked، ChartTanks، InsightCard، Statement، SaveState
- **الوكيل 3:** ContextBar، PageHeader، PageSearch، SearchField، SearchFilters، ResultLine، FilterChips، ListingCard، ListingStatusBadge، SellerLine، PlaceLine، PriceTierBuilder، PhotoUploader، GuestShell، ReportItem، ReportSheet، DecisionCard، DriverCard، DriverApprovalCard، DriverApprovalStatus، RatingStars، RouteLine، StatusTrack، SlideToConfirm، NeedsYou، NextActionCard، StatusBadge، OrderRow، OrderCard، Disclosure
- **الوكيل 4:** Money، MoneyQuad، AmountField، AmountKeypad، BalanceRow، BeforeAfter، MovementRow، MovementTypeControl، TransferRow، LineItemRow، FundCard، FundPicker، Tile، DebtCard، PaymentProgress، PeriodSwitcher، ReviewCard، SegmentedControl، DateLine، DatePicker، DateQuickChips، TimePicker، DurationPicker، SlotPicker، WeekStrip، MonthGrid، DayTimeline، OrdersCalendar، AgendaList، PartyPicker، NameField، KeyValueList، QuantityStepper، MetricSmall، InlineBanner، ListingHeader، Gallery، PriceTierTable، ContactBar، SupplierHeader، DataTable، ActivityLog
- **الوكيل 5:** AskAboutThis، AskAnswer، AskButton، AskComputedResult، AskConsent، AskContextChip، AskDraftCard، AskLimit، AskNavResult، AskPanel، AskPoints، AskReplies، AskSection، AskThinking، AskTrial، AskUserMessage، VoiceInput، TextArea، RecordTable، AdminFrame، SplitView، ReviewQueueItem، LinkedObjects، ObjectCard، ToolRow

## الملحق 13: النسخ المرسومة في المعرض

| الجزء | الوكيل | الملف في `ds/lab/src` |
|---|---|---|
| P02 وP03 | 1 | panel-pages.tsx، وعيّنتا الحساب والقائمة الجانبية في App.tsx (`lab-account-*` و`lab-side-panel-*` و`lab-panel-*`) |
| P07 وP08 | 2 | domains/start.tsx، screens/ask/start-j01 إلى start-j16، start-parts.tsx |
| P05 | 2 | domains/dashboard.tsx |
| P09 | 3 | screens/ask/guest-entry.tsx |
| P17 وP33 | 3 | domains/delivery.tsx (`lab-fav-*` و`lab-result-line` و`lab-driver-grid`) |
| P14 | 4 | domains/marketKit.tsx، domains/market.tsx (`lab-m09-*`) |
| P21 | 5 | screens/ask/ask-all-questions.tsx، ask-previous-chats.tsx |

هذه من قراءة الكود. كل وكيل يتأكد عند النقل، وأي نسخة أخرى لجزئه يستبدلها أيضاً.

## الملحق 14: ما ينتظر (يُغلق كله قبل P34)

يُكتب هنا كل «waiting» من تقارير الوكلاء عند الفحص. السطر يُغلق بعد التأكد من الكود.

| الجزء | ما بقي | صاحبه | ينتظر | الحالة |
|---|---|---|---|---|
| P40 | إظهار RatingStars وDriverCard في المعرض | الوكيل 5 | P32 (الوكيل 3) | مفتوح |

## الملحق 15: صور EXPECTED CHANGE

| الجزء | التغيير | الوكيل | الصورتان | قرار المالك |
|---|---|---|---|---|
| P07 | صور الأدوار (المكسورة في المحاكي) | 2 | لم تصل | — |
| P13 | صور الأقسام، إن اختلفت | 3 | لم تصل | — |
| P14 | بطاقة المورد، إن اختلفت | 4 | لم تصل | — |
| P15 | نافذة الخروج | 3 | لم تصل | — |
| P16 | القائمة الفاضية | 3 | لم تصل | — |
| P17 | سطر النتائج والفلاتر | 3 | لم تصل | — |
| P18 | حقل البحث، إن اختلف | 3 | لم تصل | — |
| P21 | أجوبة «اسأل»، كل جواب باسمه | 5 | لم تصل | — |
| P26 | قائمة المنتجات الفاضية | 4 | لم تصل | — |
| P28 | رسالة «فُرّغت الحقول» | 2 | لم تصل | — |
| P32 | RatingStars وDriverCard، في المعرض وحده | 3 | لم تصل | — |
| P33 | تنبيه «توقف الاستقبال» | 3 | لم تصل | — |
| P39 | حالات العدّاد، في المعرض وحده | 5 | لم تصل | — |
| 93 | الشهر ينطوي عند التمرير | 4 | لم تصل | — |

## مشاكل مسجلة خارج الأجزاء
- **94:** فحص الأنواع في `ds` يفشل: `lab/src/screens/ask/start-j05-roles.tsx` السطر 43 (TS7053). كان على main قبل دمج `one-copy`.
- **95:** فحص القواعد في `ds` يفشل: `ChartLine.tsx` السطر 129، `useLayoutEffect` بعد خروج مشروط. كان على main قبل الدمج.
- **96:** أربعة فحوص قديمة تفشل على `main` (ظهرت عند فحص ORDER-1، والوكيل الأول لم يزد عليها شيئاً):
  - `ds-structure`: سطران ناقصان في جدول المكوّنات، OrdersCalendar وRecordTable. الإصلاح في `ORDER-1-FIX.md`.
  - `ds-props`: 22 اسم خاصية غير مسجل. `ds-copy`: 5 نصوص أطول من الحد أو ببداية ممنوعة. `ds-dup`: كتلة CSS مكررة بين AmountField وOrdersCalendar. تنتظر قرار المالك.

مقارنة صور Claude Design مع المكتبة: `coordinator/DESIGN-VS-LIBRARY.md`.
