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

كل رد من المشرف يُختم بـ: `انتهى __ من __ | قيد التنفيذ: __ | لم يبدأ: __ | ينتظر قراري: __`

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

## وضع المفاتيح في كل بناء وصورة
كما في النسخة المنشورة 0.20.7: كل المفاتيح في `featureFlags.ts` مفتوحة (و`VITE_MARKET_NEXT=1` و`VITE_MONEY_NEXT=1`)، و`PROJECT_SWITCH_READY` وحده مطفأ. تحققت من ذلك في ملفات `gh-pages`.

## الجدول
المسارات من `ds/sim/src/`. «شُوهد» = عدد الأشكال التي ظهرت فعلاً في المتصفح من مجموع أشكال الجزء في الكود.

| الرقم | الاسم | الملف في المحاكي | المقابل في المكتبة | أين الأحدث المعتمد | ماذا ينتقل | ماذا يبقى | شُوهد | الحالة |
|---|---|---|---|---|---|---|---|---|
| P01 | تقويم الطلبات | screens/owner/OrdersScreen.tsx | OrdersCalendar | المحاكي | الشهر والطي والصف العلوي وعنوان اليوم والصفوف | البيانات والحالة والأحداث والقائمة | — | نُقل على فرع one-copy، غير مدموج |
| P02 | القائمة الجانبية «حسابي» | screens/panel/PanelScreens.tsx، PanelScreens.css | SidePanel (إطار)، ProjectSwitcher، ObjectRow | المحاكي | بطاقة الحساب، الصف بدائرته الملونة، ورقة الصورة، عناوين الأقسام | الصفوف وترتيبها، الأحداث | 25/25 | لم يبدأ |
| P03 | صفحات الحساب الداخلية ومسح البيانات | screens/panel/PanelScreens.tsx، ProjectDataSheets.tsx | ObjectRow، Surface، EntityMark، StepList؛ لا مقابل للصف والبطاقة | المحاكي | صف الصفحة وبطاقتها، صورة الحساب، الأجهزة، أرقام المسح وتحذيره | بيانات الحساب، خطوات المسح | 22/24 | لم يبدأ |
| P04 | شاشات الإعدادات القديمة | screens/settings/SettingsScreens.tsx | ObjectRow، EntityMark | P02 وP03 يحلان محلها | لا شيء إن وافق المالك على الحذف | — | 6/6 | ينتظر قرار المالك (لم أجد لها مدخلاً في النسخة المنشورة) |
| P05 | لوحة المؤشرات | screens/indicators/DashboardNext.tsx، dashboardNext.css، IndicatorPages.tsx | ChartQuad، ChartRing، ChartTanks، ChartRanked، ChartBars؛ لا مقابل لبطاقة الربح بخطين | المحاكي | بطاقة الربح برسمها، أعمدة الأسبوعين وفقاعتها، صفوف يتطلب إجراء، الحالة الفارغة | الأرقام والمدة والأحداث | 32/35 | لم يبدأ |
| P06 | زر Google | screens/start/GoogleSlotSim.tsx | GoogleSignInSlot (مكان للزر الحقيقي، لا يرسمه) | غير معروف | الزر التجريبي وانتظاره وإطاره | حدث الضغط | 1/3 | ينتظر قرار المالك |
| P07 | شاشات البداية والدخول | screens/start/StartFlow.tsx، StartShell.tsx، StartProjectName.tsx، StartFlow.css | StartArt، StartCard، StepList، SidePanel، Sheet | المحاكي؛ وصور الأدوار من المكتبة (مكسورة في المحاكي) | إطار الشاشة وزر الرجوع والعنوان والأزرار المثبتة، شارة الانتظار، بطاقة الحساب، قائمة الجهاز المشترك | ترتيب الشاشات والانتقال بينها والنصوص | 31/32 | لم يبدأ |
| P08 | أول يوم والمشروع الفارغ | screens/start/StartHome.tsx، screens/owner/firstProject.tsx | StartCard tile، StartArt، QuickActions | المحاكي | بطاقة «كم معك الآن؟» الفاتحة والداكنة، شريط الشاشة، الأيقونات | المبالغ والحالة والأحداث | 10/10 | لم يبدأ |
| P09 | بطاقة الزائر وأوراق طلب الدخول | screens/market/MarketNextHome.tsx، MarketSheets.tsx، GuestDelivery.tsx | GuestShell، HeroSurface | غير معروف | البطاقة الداكنة، عنوان القسم، نص ورقة الدخول والنصيحة | الأحداث ومتى تظهر | 5/6 | لم يبدأ |
| P10 | المساعدة | screens/help/HelpScreen.tsx | Disclosure، ObjectRow | المحاكي | صف «اسأل مايكرو»، بطاقة الأسئلة وفتحها، «تواصل معنا» | الأسئلة والأجوبة والأحداث | 10/10 | لم يبدأ |
| P11 | تنزيل التطبيق | screens/help/InstallSheet.tsx | StepList، Sheet | المحاكي | رأس التطبيق، الخطوات بالأرقام والأيقونات، زر «فهمت» الأبيض | معرفة الجهاز والأحداث | 7/7 | لم يبدأ |
| P12 | اختيار الصورة قبل القص | screens/help/PhotoCropScreen.tsx | PhotoCrop، PhotoUploader | القص: المكتبة. شاشة الاختيار: غير معروف | شاشة «اختر صورة» وخطؤها | ملف الصورة والأحداث | 6/8 | لم يبدأ |
| P13 | رئيسية السوق وكل الأقسام | screens/market/MarketNext*.tsx، MarketScreens.tsx، market.css | QuickActions، ChoiceGrid، SellerLine، SearchField | المحاكي للصف؛ صور الأقسام: المكتبة | صف «كل الأردن» وعداده، رأس القسم، قائمة الأقسام، زر كل الفلاتر | الإعلانات والفلاتر وترتيب الصفحة | 5/11 | لم يبدأ |
| P14 | تفاصيل الإعلان | screens/market/MarketDetailKit.tsx، MarketDetailKit.css | ListingHeader، Gallery، PriceTierTable، ContactBar، SupplierHeader | المحاكي؛ بطاقة المورد: المكتبة | الشريط العلوي وأزراره، السطوح، «كيف تشتري»، الإحصاءات، الوصف | بيانات الإعلان والأحداث | 25/27 | لم يبدأ |
| P15 | إضافة إعلان وتعديله | screens/market/ListingEditorScreen.tsx | PageHeader، PhotoUploader، PriceTierBuilder؛ لا مقابل لشريط الخطوات | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | الرأس وشريط الخطوات، الملاحظات والملخص، المعاينة، ورقة الخروج، خيارات الإعلان | المسودة والتحقق والخطوات | 12/16 | لم يبدأ |
| P16 | إعلاناتي | screens/market/SupplierListings.tsx | OrderRow cover، MetricSmall، EmptyState | غير معروف (مسجل أن قوائمها قديمة) | عنوان المجموعة وعددها، الحالة الفارغة، بداية البائع | الإعلانات والأحداث | 3/5 | لم يبدأ |
| P17 | أوراق السوق وسطر النتائج | screens/market/MarketSheets.tsx، MarketNextSection.tsx، delivery/parts.tsx | ResultLine، SearchFilters (لا يستعملهما المحاكي) | سطر النتائج والفلاتر: المكتبة. الباقي: غير معروف | علامة الاختيار، حرف الموقع، عنوان المجموعة، «أُبلغ عنه» | الفلاتر المختارة والنتائج | 5/8 | لم يبدأ |
| P18 | البحث | screens/search/SearchNext.tsx، screens/barSearch.tsx | PageSearch | المحاكي للنتائج؛ حقل البحث: المكتبة | مجموعة النتائج وصفها وصورتها، «بحثت عنه»، لا نتائج، شارة الكلمة، أقسام السوق | البحث نفسه والنتائج | 10/18 | لم يبدأ |
| P19 | شعار الشريط ونقطة القائمة | shell/BarLogo.tsx، screens/parts.tsx | AskButton، MicroLogo، NotificationsButton، ContextBar | غير معروف | نقطة «غير مقروء» على القائمة، شكل الشعار في الشريط | متى تظهر النقطة | 2/2 | لم يبدأ |
| P20 | إذن الصوت | ask/AskScreen.tsx | AskConsent، PermissionNotice | غير معروف | بطاقة طلب الإذن وزراها | حالة الإذن | 0/6 | لم يبدأ |
| P21 | أجوبة «اسأل» وقائمة الأسئلة | ask/AskScreen.tsx، ask/Answer84View.tsx | AskAnswer، AskPoints، AskSection، AskReplies، AskComputedResult | المكتبة لأجوبة «اسأل 2»؛ الباقي: غير معروف | جدول الجواب، «قبل والآن»، المتأخر، التلميح، صف السؤال، محادثة جديدة | المحادثة والأجوبة والأحداث | 4/18 | لم يبدأ |
| P22 | رأس اليوم في الحركات | screens/owner/MovementsScreen.tsx | AgendaList (رأس قريب) | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | سطر التاريخ والدخل والخرج | المبالغ والحركات | 3/3 | لم يبدأ |
| P23 | الصناديق | screens/owner/FundsScreen.tsx | Tile، Money؛ لا مقابل لرسم الدمج والفصل | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | رقم المجموع، رسم دمج الصندوقين وفصلهما، «غير معروف»، التلميحات | الأرصدة والأحداث | 5/7 | لم يبدأ |
| P24 | تعديل الحركة وإلغاؤها وسجلها | screens/owner/EditMovementSheets.tsx، screens/Sheets.tsx | BeforeAfter، KeyValueList، SegmentedControl، ActivityLog | المحاكي لـ«قبل وبعد»؛ الباقي: غير معروف | أسطر الحركة، الخط الزمني، المبدّل، خانة الموعد، أزرار الإجراء | بيانات الحركة والأحداث | 14/18 | لم يبدأ |
| P25 | مطابقة الرصيد ومراجعة الفلوس | screens/owner/MoneyReviewScreen.tsx، ReconSheet.tsx | ReviewCard، Surface | غير معروف | سطر الفرق، النتيجة، آخر مراجعة | الحساب والخطوات | 2/6 | لم يبدأ |
| P26 | صفحة الطلب والمنتجات | screens/owner/forms/OrderPage.tsx، products/ProductsScreen.tsx | ObjectSheet، EmptyState | غير معروف | رقم الطلب، سطر الزبون، الحالة الفارغة | بيانات الطلب | 3/3 | لم يبدأ |
| P27 | تفاصيل الشاشات الرئيسية | screens/parts.tsx، TodayScreen.tsx، FinanceScreen.tsx، DriverScreens.tsx | HeroSurface، StatusBadge، ObjectRow | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | سطر المقارنة، رابط البطاقة الداكنة، «ينتهي قريباً»، سطر الوضع، رسم «كيف حُسب» في فلوسك | الأرقام ومتى تظهر | 3/6 | لم يبدأ |
| P28 | أدواتي | screens/tools/*.tsx، pricing.css، tools.css | Metric، AmountField، Toast | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | نتيجة الأداة، أسطر المكونات ومجموعها، الخطوة، الرسالة | الحساب والمسودات | 3/11 | لم يبدأ |
| P29 | رسالة «تم الحفظ» | screens/SavedNotice.tsx | Toast | المحاكي؛ والمكتبة عُدّلت عليه، فتُقارنان | الشكل والمقاس والحركة إن بقي فرق | متى تظهر و«تراجع» و«عرض» | 0/3 | لم يبدأ |
| P30 | رسالة الصباح في الإشعارات | screens/NotificationsScreen.tsx | NotificationsPage، Surface | غير معروف | البطاقة وعنوانها وسطرها | النص والأحداث | 3/3 | لم يبدأ |
| P31 | شريط خطوات النماذج | screens/driver/DriverApplyScreens.tsx، owner/BookingFormScreen.tsx | لا مقابل (StepList قائمة، وStatusTrack لا يستعمله المحاكي) | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | العدد والشريط | رقم الخطوة | 3/3 | لم يبدأ |
| P32 | ملف السائق | screens/owner/DriverFileScreen.tsx، DriverScreens.tsx، AdminScreens.tsx | EntityMark، RatingStars، Gallery، KeyValueList | غير معروف (موجود في المحاكي وحده، ولا اعتماد مسجل وجدته) | الرأس والتقييم، الصورة البديلة، الحقائق، الوثائق | بيانات السائق | 14/14 | لم يبدأ |
| P33 | قطع التوصيل والسائق | delivery/parts.tsx، screens/driver/*، DriverPickSheet.tsx | SearchFilters، IconButton، RouteLine، PhotoUploader | غير معروف | زر الحفظ، خانات الفلتر، صف الوثيقة، التنبيه المثبت، سطر الطريق، الملاحظة | الحجوزات والأحداث | 2/10 | لم يبدأ |
| P34 | نصوص وحالات مشتركة | screens/common/CommonScreens.tsx، App.tsx، screens/reviewer/*، BookingFormScreen.tsx | Section، EmptyState، InlineBanner، TextField (رسالة الخطأ)، Money | غير معروف | نص المساعدة والخطأ، عنوان قسم النموذج، الفراغ، شريط انقطاع الإنترنت | محتواها ومكانها وهيكل الصفحة | 13/16 | لم يبدأ |
| P35 | حركة الانتقال وتبدّل القيم | motion/motion.css، screenPresence.tsx، edgeBack.tsx، valueSwap.tsx، saveButton.tsx | رموز الحركة في tokens.json؛ لا مقابل للمكوّنات | غير معروف | ينتظر القرار | ينتظر القرار | 3/7 | ينتظر قرار المالك |
| P36 | أشكال موجودة في المكتبة ولا يعرضها معرضها | لا نسخة مرسومة في المحاكي | 16 مكوّناً، القائمة في الملحق 2 | المكتبة | لا كود ينتقل؛ الأشكال تُضاف إلى المعرض | استعمالها كما هو | — | لم يبدأ |
| P37 | النسخ القديمة خلف المفاتيح المطفأة | AccountPanel.tsx، DashboardScreen.tsx، ListingDetailScreen.tsx، أجزاء من MarketScreen.tsx وparts.tsx وSheets.tsx | المكوّنات القديمة المقررة للأرشيف | النسخة المنشورة | لا شيء؛ تُحذف وتُفتح المفاتيح على main إن وافق المالك | — | — | ينتظر قرار المالك |
| P38 | أدوات المحاكي نفسه | shell/SimPanel.tsx، TasksSheet.tsx، WhatsNewSheet.tsx، RoleScreen.tsx، VersionBadge.tsx، StartShow.tsx، motion/lab/MotionLab.tsx | لا مقابل | لا ينطبق | ينتظر القرار | ينتظر القرار | 6/64 | ينتظر قرار المالك |

**العدد:** 38 جزءاً. انتهى 0، قيد التنفيذ 1 (P01)، لم يبدأ 32، ينتظر قرار المالك 5 (P04، P06، P35، P37، P38).

## ما فُحص وما لم يُفحص
- الكود: كل أصناف `sim-` و`kit-` في ملفات CSS كلها. 764 صنفاً، منها 451 شكلاً مرئياً داخل نسخة ببنية المنشورة.
- المتصفح (Chromium، 360×780): 264 شاشة وورقة ثم 71 حالة، مع المحرر والقص والإعلان الحي والبحث المفتوح والتوصيل وشاشات البداية. ظهر 298 من 451.
- لم يظهر الباقي في المتصفح، وهو معروف من الكود وحده: أغلبه أدوات المحاكي، وإذن الصوت، ونتائج الأدوات، و«تم الحفظ»، وبعض أجوبة «اسأل»، و«بحثت عنه».
- لم يُفحص: iPhone وWebKit، وخط 200%، والحركة نفسها. وصور التقويم قبل وبعد لم أجد تسجيلاً لوضع المفاتيح فيها، فتُعاد على وضع النسخة المنشورة قبل دمج P01.
- قواعد تغيّر مكوّن المكتبة من خارجه: 55، في الملحق 3. كل واحدة تتبع جزءها.

## الملحق 1: أصناف كل جزء (المنشور)
`°` = من الكود وحده، لم يظهر في المتصفح.

- **P02** `sim-apanel-account` `sim-apanel-avatar-badge` `sim-apanel-avatar-letter` `sim-apanel-caption` `sim-apanel-card` `sim-apanel-layer` `sim-apanel-pad` `sim-apanel-photo` `sim-apanel-photo-head` `sim-apanel-photo-ic` `sim-apanel-photo-img` `sim-apanel-photo-note` `sim-apanel-photo-title` `sim-apanel-picked` `sim-apanel-row` `sim-apanel-row--f24` `sim-apanel-row-circle` `sim-apanel-row-danger` `sim-apanel-row-icon` `sim-apanel-row-line` `sim-apanel-row-square` `sim-apanel-row-square-letter` `sim-apanel-row-title` `sim-apanel-section` `sim-apanel-version`
- **P03** `sim-ppage` `sim-ppage-avatar` `sim-ppage-avatar--photo` `sim-ppage-card--center` `sim-ppage-card--lede` `sim-ppage-card--logo` `sim-ppage-card--photo` `sim-ppage-caret` `sim-ppage-dl-done` `sim-ppage-name-edit`° `sim-ppage-note` `sim-ppage-photo-lg` `sim-ppage-row` `sim-ppage-row-ic` `sim-ppage-section` `sim-ppage-textbtn` `sim-ppage-textbtn--primary`° `sim-ppage-title` `sim-ppage-value-editable` `sim-ppage-value-fixed` `sim-ppage-version` `sim-wipe-count` `sim-wipe-keep` `sim-wipe-what`
- **P04** `sim-settings-doc` `sim-settings-field` `sim-settings-logo` `sim-settings-logo__text` `sim-settings-reason` `sim-settings-value`
- **P05** `sim-dash` `sim-dash-bar-now` `sim-dash-bar-prev` `sim-dash-bars-axis` `sim-dash-bubble` `sim-dash-card` `sim-dash-day` `sim-dash-day-name--today` `sim-dash-days` `sim-dash-delta` `sim-dash-empty` `sim-dash-eye` `sim-dash-gridline` `sim-dash-hero` `sim-dash-hero-area` `sim-dash-hero-axis` `sim-dash-hero-big` `sim-dash-hero-legend` `sim-dash-hero-line-draw` `sim-dash-hero-now` `sim-dash-hero-two` `sim-dash-hero-value` `sim-dash-legend` `sim-dash-legend-i--prev` `sim-dash-legend-i--this` `sim-dash-links` `sim-dash-needs-dot` `sim-dash-needs-dot--problem` `sim-dash-needs-row` `sim-dash-sales-total` `sim-dash-sub` `sim-dash-title` `sim-position-caption`° `sim-sheet-note`° `sim-sheet-period`°
- **P06** `sim-start-gbutton` `sim-start-gbutton--here`° `sim-start-gspinner`°
- **P07** `sim-start` `sim-start-account-avatar` `sim-start-account-card` `sim-start-account-email` `sim-start-account-name` `sim-start-back` `sim-start-backflow` `sim-start-body` `sim-start-fixed` `sim-start-gear-icon` `sim-start-gear-row` `sim-start-j11-backdrop` `sim-start-j11-backrow` `sim-start-j11-backtitle` `sim-start-j11-dim` `sim-start-j11-handle` `sim-start-j11-sheet` `sim-start-j12` `sim-start-j12-danger` `sim-start-j12-group` `sim-start-j12-icon` `sim-start-j12-row` `sim-start-j12-shell` `sim-start-linkrow` `sim-start-section` `sim-start-skip` `sim-start-sub` `sim-start-terms` `sim-start-time` `sim-start-title` `sim-start-title-welcome` `sim-start-waiting-pill`°
- **P08** `sim-first-later` `sim-first-money` `sim-start-j07` `sim-start-j07--embedded` `sim-start-j07-amount` `sim-start-j07-amount-line` `sim-start-j07-amount-title` `sim-start-j07-bar` `sim-start-j07-bar-title` `sim-start-j07-icon`
- **P09** `sim-delivery-cta`° `sim-guest-h2` `sim-guest-hero` `sim-login-sheet` `sim-login-sheet__body` `sim-login-sheet__title`
- **P10** `sim-help-ask` `sim-help-ask__text` `sim-help-contact` `sim-help-faq` `sim-help-faq__a` `sim-help-faq__chev` `sim-help-faq__chev--open` `sim-help-faq__item` `sim-help-faq__q` `sim-help-heading`
- **P11** `sim-install-act--white` `sim-install-app__icon` `sim-install-app__text` `sim-install-steps` `sim-install-steps__key` `sim-install-steps__no` `sim-install-steps__text`
- **P12** `sim-photocrop` `sim-photocrop__input` `sim-photocrop__pick` `sim-photocrop__pick-btn` `sim-photocrop__pick-cancel` `sim-photocrop__pick-error`° `sim-photocrop__pick-title` `sim-photocrop__source`°
- **P13** `sim-market-empty` `sim-market-search-line`° `sim-next-allfilters` `sim-next-catalog__group`° `sim-next-categories` `sim-next-toolrow` `sim-next-toolrow__count` `sim-next-topbar`° `sim-next-topbar__back`° `sim-next-topbar__title`° `sim-usage-exit`°
- **P14** `kit-act` `kit-av` `kit-b` `kit-b--ask` `kit-banner` `kit-body` `kit-bt` `kit-bt--primary` `kit-bt--secondary` `kit-bt--whatsapp` `kit-cap` `kit-desc` `kit-h` `kit-ib` `kit-kv-m` `kit-kv-row` `kit-missing`° `kit-pc` `kit-pressed`° `kit-rw` `kit-rw-e` `kit-rw-m` `kit-sf` `kit-stats` `kit-tb` `kit-title` `kit-verified`
- **P15** `sim-editor-bar` `sim-editor-bar__title` `sim-editor-body` `sim-editor-error`° `sim-editor-exit` `sim-editor-exit__title` `sim-editor-help`° `sim-editor-note` `sim-editor-preview__label` `sim-editor-preview__line` `sim-editor-progress` `sim-editor-progress__part` `sim-editor-summary__group` `sim-editor-summary__value` `sim-market-option`° `sim-market-option__name`°
- **P16** `sim-market-group__count` `sim-market-group__title` `sim-market-mine__empty`° `sim-market-start__title`° `sim-market-stats`
- **P17** `sim-allfilters__group-label`° `sim-filter-check` `sim-location-letter`° `sim-market-count-line` `sim-market-detail__fixed` `sim-market-detail__note` `sim-market-reported`° `sim-result-line__count`
- **P18** `sim-barsearch-cat`° `sim-barsearch-cats`° `sim-barsearch-hit`° `sim-searchnext-applied__chip`° `sim-searchnext-applied__count`° `sim-searchnext-cat` `sim-searchnext-group` `sim-searchnext-group__count` `sim-searchnext-group__title` `sim-searchnext-hit` `sim-searchnext-recent__press`° `sim-searchnext-recent__remove`° `sim-searchnext-recents-head`° `sim-searchnext-scope` `sim-searchnext-state` `sim-searchnext-state--hint` `sim-searchnext-thumb` `sim-sr-only`
- **P19** `sim-bar-logo` `sim-bell-dot`
- **P20** `sim-voice-ask`° `sim-voice-ask-allow`° `sim-voice-ask-caption`° `sim-voice-ask-card`° `sim-voice-ask-deny`° `sim-voice-ask-title`°
- **P21** `sim-a84-new` `sim-a84-note`° `sim-a84-q-caption`° `sim-a84-q-row`° `sim-a84-q-slot`° `sim-a84-tile` `sim-ask-first` `sim-ask-hint`° `sim-ask-late`° `sim-ask-pair`° `sim-ask-pair-now`° `sim-ask-sentence` `sim-ask-table-age`° `sim-ask-table-head`° `sim-ask-table-label`° `sim-ask-table-row`° `sim-ask-table-value`° `sim-ask-topic`°
- **P22** `sim-mov-head` `sim-mov-head__date` `sim-mov-head__word`
- **P23** `sim-funds-add-hint`° `sim-funds-box` `sim-funds-hint` `sim-funds-merge` `sim-funds-total` `sim-funds-unknown` `sim-funds-unknown--tile`°
- **P24** `sim-edit-act` `sim-edit-act--confirm` `sim-edit-amount-icon` `sim-edit-amount-value` `sim-edit-field` `sim-edit-hint` `sim-edit-history-row`° `sim-edit-history-row__text`° `sim-edit-lines` `sim-edit-ln` `sim-edit-reason`° `sim-edit-seg` `sim-edit-seg__btn` `sim-edit-seg__btn--on` `sim-edit-timeline` `sim-edit-timeline__now` `sim-edit-when-box` `sim-form-help--error`°
- **P25** `sim-recon-diff-fund`° `sim-recon-diff-line`° `sim-review-absence`° `sim-review-footer` `sim-review-last` `sim-review-result`°
- **P26** `sim-order-customer-line` `sim-order-number` `sim-products-empty`
- **P27** `sim-expiry__badge`° `sim-expiry__state`° `sim-hero-delta` `sim-hero-link` `sim-object-row-caption-inline` `sim-situation-line`°
- **P28** `sim-pricing__components-sum`° `sim-pricing__danger`° `sim-pricing__field-label`° `sim-pricing__line`° `sim-pricing__live-caption` `sim-pricing__old`° `sim-pricing__toast`° `sim-tool__hint-line` `sim-tool__result`° `sim-tool__sr-only`° `sim-tool__step`
- **P29** `sim-saved-notice`° `sim-saved-notice--closing`° `sim-saved-notice__text`°
- **P30** `sim-morning-message-button` `sim-morning-message-line` `sim-morning-message-title`
- **P31** `sim-steps__count` `sim-steps__fill` `sim-steps__track`
- **P32** `sim-driverfile-doc` `sim-driverfile-fact` `sim-driverfile-fact-label` `sim-driverfile-fact-value` `sim-driverfile-meta` `sim-driverfile-name` `sim-driverfile-photo` `sim-driverfile-photo__initial` `sim-driverfile-prices-note` `sim-driverfile-rating` `sim-driverfile-star` `sim-entity-header__name` `sim-entity-header__ratingcount` `sim-entity-header__ratingnum`
- **P33** `sim-apply-doc`° `sim-apply-line` `sim-bookingdetail-note` `sim-delivery-cells`° `sim-driver-acceptall`° `sim-driver-pinned`° `sim-driverpick-caption`° `sim-driverpick-route`° `sim-fav-toggle`° `sim-fav-toggle--on`°
- **P34** `sim-account-notif` `sim-app` `sim-app--shell` `sim-danger` `sim-delivery-empty` `sim-delivery-empty__line` `sim-entity-title` `sim-form-errors` `sim-form-help` `sim-form-section__caption` `sim-form-section__error`° `sim-form-section__title` `sim-money`° `sim-screen__body` `sim-sheet__section`° `sim-status-banner`
- **P35** `sim-edge-layer` `sim-edge-underlay`° `sim-screen-layer` `sim-screen-layer--leaving`° `sim-value-swap__flash`° `sim-value-swap__new` `sim-value-swap__old`°
- **P38** `sim-answer-msg`° `sim-arrival-target`° `sim-bar`° `sim-bar__task`° `sim-chart__bar`° `sim-chart__labels`° `sim-expiry__actions`° `sim-lab-scrollbox`° `sim-lab-scrollbox__row`° `sim-later` `sim-later--tap`° `sim-later__name` `sim-later__note` `sim-motion-lab`° `sim-motion-lab__body`° `sim-motion-lab__fake-row`° `sim-motion-lab__head`° `sim-motion-lab__kb-bar`° `sim-motion-lab__kb-dock`° `sim-motion-lab__label`° `sim-motion-lab__meta`° `sim-motion-lab__note`° `sim-motion-lab__row-info`° `sim-motion-lab__run`° `sim-motion-lab__stats`° `sim-motion-lab__title`° `sim-panel__body`° `sim-panel__footer`° `sim-panel__note`° `sim-panel__row`° `sim-panel__row-end`° `sim-pay__bar`° `sim-pay__fill`° `sim-role`° `sim-role__body`° `sim-role__footer`° `sim-role__icon-mark`° `sim-skeleton-to-content`° `sim-startshow` `sim-startshow-bar` `sim-startshow-count` `sim-symbol-grid__bounds`° `sim-symbol-grid__canvas`° `sim-task-current__none`° `sim-task-current__role`° `sim-task-current__sentence`° `sim-task-row`° `sim-task-row__id`° `sim-task-row__sentence`° `sim-tasks-sheet__body`° `sim-track__dot`° `sim-track__fill`° `sim-track__line`° `sim-track__text`° `sim-version`° `sim-whatsnew__badge`° `sim-whatsnew__chip`° `sim-whatsnew__date`° `sim-whatsnew__entry`° `sim-whatsnew__list`° `sim-whatsnew__role`° `sim-whatsnew__section-title`° `sim-whatsnew__try`° `sim-whatsnew__try-row`°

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

## الملحق 3: قواعد في المحاكي تغيّر مكوّناً من المكتبة

- `.sim-screen-layer[data-ds-screen='enter-back'] .mds-action-bar`
- `.sim-screen-layer[data-ds-screen='enter-forward'] .mds-action-bar`
- `.sim-screen-layer[data-ds-screen^='exit-'] .mds-action-bar`
- `[data-ds-motion-profile='driver'] .sim-screen-layer[data-ds-screen='en`
- `.sim-product-component .mds-amount-field`
- `.sim-dash-hero .mds-amount-visibility-toggle`
- `.mds-balance-facts`
- `.mds-balance-head`
- `.sim-ask-first .mds-button`
- `.sim-market-mine .sim-actions-row > .mds-button:only-child`
- `.sim-market-start .sim-actions-row > .mds-button:only-child`
- `.sim-edit-act:not(.sim-edit-act--confirm) .mds-button--danger`
- `.sim-start-fixed .mds-button--primary`
- `.sim-start-j07-amount .mds-button--text`
- `.sim-start-j07-amount .mds-button--text .mds-button-label`
- `.mds-card-grid`
- `.sim-app--shell[data-sim-dev-bar] .mds-context-bar`
- `.sim-screen[data-ordcal-view] > .mds-context-bar`
- `.mds-day-quiet`
- `.sim-product-component .mds-icon-button`
- `.kit-banner .mds-inline-banner`
- `.sim-delivery-selection .mds-inline-banner`
- `.sim-ppage-security > .mds-inline-banner`
- `.sim-screen[data-sim-screen-body='notifications'] > .mds-notifications`
- `.sim-ask-first .mds-object-row`
- `.sim-searchnext-group .mds-object-row`
- `.sim-account-driver-apply .mds-object-row-label`
- `.sim-searchnext-group .mds-object-row > .mds-object-row-text`
- `.mds-ordcal`
- `.sim-screen--searchnext .mds-ordcal`
- `[data-sim-font='200'] .mds-ordcal`
- `.sim-screen--searchnext > .mds-page-search`
- `.sim-searchnext-guest > .mds-page-search`
- `.kit-pc .mds-quantity-stepper`
- `.sim-review-step .mds-review-card + .mds-review-card`
- `.sim-ppage-security > .mds-section`
- `body .mds-sheet`
- `[data-ds-motion-profile='driver'] .mds-sheet .mds-sheet-panel`
- `[data-ds-motion-profile='driver'] .mds-sheet--closing .mds-sheet-panel`
- `[data-ds-motion-profile='driver'] .mds-sheet .mds-sheet-scrim`
- `[data-ds-motion-profile='driver'] .mds-sheet--closing .mds-sheet-scrim`
- `.mds-sheet--size-full .mds-sheet-title-full`
- `.sim-start-j12-shell .mds-side-panel-body`
- `html[data-ds-motion-reduced='true'] .mds-skeleton`
- `.sim-start .mds-step-list`
- `.sim-start[data-start-screen='browser'] .mds-step-list`
- `.sim-start[data-start-screen='createAccount'] .mds-step-list`
- `.sim-start[data-start-screen='driverWait'] .mds-step-list`
- `.sim-start-j07 .mds-tab-bar`
- `.sim-product-component .mds-text-field`
- `.sim-guest-tiles .mds-tile-action-text`
- `.sim-notifications-undo .mds-toast`
- `.sim-a84-new .mds-type-caption`
- `.sim-a84-tile .mds-type-caption`
- `.sim-ask-pair .mds-type-caption`
