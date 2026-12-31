# جولة إصلاح المكتبة (المنسق، 31/12/2026)

تحل محل `ROUND-LIB.md` و`ROUND-COMPONENTS.md` و`LIBRARY-WORK.md`. تتقدم على كل جدول ملكية سابق.

## 1. الهدف والترتيب (قرار المالك)
1. **الآن: كل المكوّنات صحيحة وكاملة، بلا استثناء** (عدا المؤجل في القسم 4).
2. **بعدها: التركيب.** نرجع إلى المحاكي لترتيب المكوّنات بجانب بعضها في كل صفحة.
3. **ثم مايكرو.**

**المحاكي هو مرجع التركيب:** ترتيب الأقسام، والمسافات، ومكان كل مكوّن، والشريط العلوي. عدّله المالك مرات كثيرة حتى وصل إلى هذا الشكل. لذلك:
- حين تضع مكوّناً مكان رسم يدوي، يبقى ترتيب الصفحة ومسافاتها كما هي. قِس قبل وبعد على 360 وخط 100%: موضع كل قسم وارتفاعه. كل فرق لم يطلبه هذا الملف: أصلحه، أو اكتبه.
- لا تعيد ترتيب صفحة، ولا تحذف قسماً، ولا تنقل عنصراً.
- المكتبة تحدد شكل المكوّن. المحاكي يحدد مكانه بين غيره.

## 2. قرارات المالك
| # | القرار |
|---|---|
| ق1 | «اتصل» يمين و«واتساب» يسار دائماً، ممتلئان، بلا خط سفلي. وفوقهما سطر واحد حين يوجد تفضيل: «يفضّل المورد واتساب» أو «يفضّل المورد الاتصال». المكان لا يتبدل |
| ق2 | القرار 85 يُعدَّل: السهم لما وصل أو خرج فعلاً. اليد لما لم يصل بعد: يد التحصيل لـ«لك» ويد السداد لـ«عليك» (`hand-arrow-down` و`hand-arrow-up`، من `docs/design-system/money/MICRO-MONEY-3.0.md`). ومنها دين «يحتاجك»: `hand-arrow-down` مكان `hand-coins`، فتكون للدين علامة واحدة. الألوان لا تتغير |
| ق3 | الفعل الذي لا رجعة فيه: زر أحمر ممتلئ تحت «رجوع»، في كل مكان |
| ق4 | الخسارة: كلمة «خسارة» والرقم بلا إشارة ناقص. الناقص للرصيد تحت الصفر وحده |
| ق5 | `SlideName` مع إيقاف الحركة: يبقى كما هو |
| ق6 | «أوقف الحساب» في لوحة الإدارة: أحمر ممتلئ |
| ق7 | لا حذف. 15 مكوّناً مرشحة للأرشيف (القسم 5) تنتظر المالك |
| ق8 | زرا القرار (حفظ، موافقة، إرسال): الأساسي يسار. صف البدء («أضف طلباً» و«المنتجات»): الأساسي يمين. وحين تتكدس الأزرار: الأساسي فوق، عدا ق3 |
| ق9 | الجرس: رقم على مربع أبيض، من 1 إلى 9 ثم «9+». سهم الرجوع بذيل. الحفظ إشارة مرجعية. كلمة التراجع «رجوع» |
| ق10 | كل ما فيه مبلغ أو اسم قسم يُقرأ كاملاً على 360 وخط 200% |
| ق11 | الأسماء والنصوص من `docs/design-system/ui-texts/MICRO-UI-TEXTS-2026-12-31.md` كما هي، ومنها أسماء أقسام «لك» و«عليك». إن لم يتسع النص يتغير المكوّن لا النص |

## 3. المراجع
- المراجعة: `docs/design-system/lib-review/1` إلى `5`. «م2/7» = الدفعة 2، التفصيل 7. **كل صف حكمه «عدّله» لمكوّناتك يُنفَّذ، ولو لم يُذكر في القسم 6.** ملاحظات المنسق في `lib-review/2` و`5` تتقدم على التقرير.
- الشكل المعتمد لكل مكوّن: `coordinator/REVIEW-SCOPE.md`، الأقسام 0 و3 و4 و5. الناقص من المكتبة: `coordinator/AUDIT-APPROVED.md`، القسم 1. **ما له كود معتمد يُنسخ حرفياً.**
- لوحة الإدارة: `docs/design-system/micro-admin/A/components`.
- القيم المكتوبة باليد: `lib-review/1/VALUES.csv`. ما له رمز يُربط به. ما ليس له رمز يُترك ويُذكر.
- طلبات بين الوكلاء: DIAGNOSIS، البنود 269 إلى 285. «276/7» = البند 276، السطر 7.

## 4. أصحاب المكوّنات (146 كلها)
| الوكيل | مكوّناته |
|---|---|
| 1 | `lib/isolate.tsx`، ContactBar، ActionBar، QuantityStepper، InlineBanner، StepList، Tile، SlotPicker، Gallery، FilterChips، SearchFilters، PageSearch، ListingCard، SupplierHeader، LockedDetails، ListingStatusBadge، PriceTierBuilder، PriceTierTable، ReviewQueueItem، ReviewCard، ReportItem، ReportSheet، DecisionCard، StartArt، StartCard، GuestShell |
| 2 | Money، Metric، MetricSmall، HeroSurface، AmountField، AmountKeypad، TextArea، BeforeAfter، InsightCard، كل Chart*، `chart-kit`، MoneyQuad، FundCard، FundPicker، DebtCard، DebtSummary، LedgerRow، MovementRow، TransferRow، BalanceRow، PaymentProgress، NeedsYou، Statement، MovementTypeControl، AmountVisibilityToggle |
| 3 | ObjectRow، OrderRow، OrderCard، AgendaList، MonthGrid، WeekStrip، DayTimeline، DatePicker، DateLine، TimePicker، DurationPicker، DateQuickChips، PeriodSwitcher، ToolRow، كل Notification* وNotifications*، `notification-kit`، ContextBar، PageHeader، SidePanel، ErrorState، EmptyState، Toast، PhotoCrop، ProjectSwitcher، SlideName، LineItemRow |
| 4 | Button، IconButton، Surface، Well، Section، Sheet، ConfirmSheet، AdminFrame، SplitView، SearchField، TextField، NameField، TabBar، StatusBadge، SaveState، ObjectSheet، PermissionNotice، LinkedObjects، `base.css`، `card-shell.css`، `tokens.json`، الحزمة، المختبر المشترك، البوابات |
| 5 | كل Ask*، VoiceInput، MicroLogo، MicroLogoFirst، ObjectCard، NextActionCard، QuickActions، Toggle، Switch، Checkbox، Radio، ChoiceGrid، SegmentedControl، Skeleton، GoogleSignInSlot، KeyValueList، ActivityLog، Disclosure، DataTable، EntityMark، PartyPicker، PhotoUploader، والنصوص |

**مؤجل، لا يعمل عليه أحد:** DriverCard، DriverApprovalCard، DriverApprovalStatus، RouteLine، StatusTrack، RatingStars، SlideToConfirm.

- عيّنة المختبر وREADME المكوّن وقاعدته في CSS الشاشات: على صاحب المكوّن.
- مكوّن ليس لك: لا تلمسه. سجّل بنداً لصاحبه وأكمل.
- بنود DIAGNOSIS الجديدة: الأول 300–319، الثاني 320–339، الثالث 340–359، الرابع 360–379، الخامس 380–399.
- `config.json` و`ar.ts` و`index.ts`: أضف سطورك فقط. رقم البوابة ينزل ولا يرتفع.
- الخيار الجديد اختياري، واسمه من معجم 23.18، ومعه اختبار وعيّنة وسطر في README.

## 5. لا يعمل أحد على هذه
مرشحة للأرشيف، والقرار للمالك: ChartCard، ChartCompare، ChartLine، DebtSummary، LedgerRow، ListingStatusBadge، InsightCard، DayTimeline، DecisionCard، DebtCard، FundCard، OrderCard، NotificationCenter، SupplierHeader، LockedDetails.
لا إصلاح لها ولا حذف ولا استعمال جديد. وكذلك أنماط `FilterChips` `cells` و`links`، و`ContactBar pair="links"`، و`AgendaList headerFormat="legacy"`، وملف `micro-r8/3/8-quick-filters`.

## 6. العمل، بالترتيب، وكل بند رفعة

### الوكيل 1
1. الهاتف المقلوب (م1/1 وم2/1): `isolate.tsx` يعرف كل أشكال كتابة الرقم، ومنها 3-3-4، واختبار لكل شكل. ثم ابحث عن كل رقم أو تاريخ أو لوحة بلا عزل.
2. ContactBar: ق1، وم5/6.
3. PriceTierTable: البطاقات تحت بعضها حين لا تتسع (م5/1). ثم PriceTierBuilder (م2/13).
4. الاختبار الأحمر quickProject للمورد (البند 271): السبب في الشاشة، ولا يُضعف الاختبار.
5. Gallery: الأيقونة فوق خلفيتها (م3/3)، ثم رقعة لوحة الإدارة بعد الرابع. `tone` و`indent` يبقيان.
6. QuantityStepper (م2/10، و276/7). ReviewCard: شرط الحاوية بقيمة لا برمز، والكلمات لا تنكسر (م2/7).
7. StepList: الحالات (م1/16)، وأيقونة آخر الخطوة والخط الفاصل (م3/8)، و276/2. Tile (م3/10، و276/9، و272). SlotPicker (م1/15). InlineBanner (276/3).
8. ActionBar: 276/8، ورقعة لوحة الإدارة. ReviewQueueItem: رقعتها. ListingCard (م5/7).
9. المعتمد الناقص (AUDIT القسم 1، البنود 4 و5 و7): تفاصيل الإعلان، وسطرا الموقع والبائع، وStartCard لبطاقات أول يوم. وسطر عدد النتائج مع الترتيب و«لا نتائج» من `micro-r7/3/10-search`.
10. قيم VALUES.csv، وابدأ بـPageSearch. ثم عيّنات المختبر: SearchFilters في صفحة السوق.

### الوكيل 2
1. المبلغ لا يُقص على خط 200%، بحل واحد مشترك لـMetric (م1/2) وHeroSurface (م3/1) وAmountField (م2/2). ثم كل مكوّن لك فيه مبلغ. ومعه اختبار أو بوابة تمنع رجوعه.
2. ChartBars: مبلغ الخسارة (م4/1).
3. FundPicker: صفوف كاملة، والاسم كاملاً (م2/3).
4. Money: ما هو أقل من دينار يأخذ لونه (م3/2)، وحجم title (272)، ووحدة «د» (276/6).
5. ق2 في كل مكوّناتك، من مصدر واحد. ثم سجّل طلباً لصاحب كل مكوّن آخر يعرض ديناً أو موعد دفع.
6. ق4 في كل مكوّناتك.
7. HeroSurface: الخطان ودخل وخرج. ChartBars: الأسبوع السابق والمحور (م4/3). من `design-kit/4-dashboard`. ثم صفوف «يحتاجك» في لوحة الأرقام (281). واستعملها في الشاشة مكان الرسم اليدوي.
8. عناوين الرسوم لا تُقص (م4/2). القص في `ChartCard.css`: انقل العنوان إلى مكان الرسم المعتمد، ولا تعدّل ChartCard.
9. BeforeAfter: البطاقة (م3/6)، ثم BeforeAfter وTextArea من لوحة الإدارة بعد الرابع. ورقة «ألغِ الحركة» بـConfirmSheet حسب ق3.
10. «كيف حُسبت» في فلوسك (AUDIT، البند 9). MoneyQuad التحميل (م4/5). قيم VALUES.csv، ومنها chart-kit. عيّنة ChartQuad.

### الوكيل 3
1. ObjectRow: المبلغ لا يختفي (م1/12)، والصف الحالي (284)، وعلامة 64 (280)، والدائرة الملونة بثلاث نغمات (م3/4)، و276/5 و276/10، وكثافة التقويم مع OrderRow (269). ثم رقعة لوحة الإدارة بعد الرابع.
2. SidePanel: محتواه المعتمد من ObjectRow وSurface، بلا مكوّن جديد، ثم صفوف صفحات الحساب (AUDIT، البندان 1 و2). الاستدارة `xl` من الرابع.
3. WeekStrip: السهمان (م1/5) وارتفاع اليوم (م4/6). PeriodSwitcher (م2/5).
4. MonthGrid: أسماء الأيام (م4/4). DateQuickChips: الأيقونة والسنة (م2/11). ToolRow (م2/15). ProjectSwitcher (م2/14).
5. NotificationRow: الوقت في سطر، والزران من Button، والأساسي يسار (م1/6 وم3/9). NotificationsPage (م1/7).
6. الجرس: `NotificationsButton` يأخذ شكل ق9، ويستعمله الشريط العلوي مكان التركيب اليدوي، بالموضع والمقاس نفسيهما. `NotificationsBell` يبقى ولا يُستعمل.
7. ErrorState (م1/14). DateLine وLineItemRow المعطّلان (م2/18). TimePicker: الخطأ بأيقونة (م2/19). ContextBar (م2/20). DatePicker: رقعة لوحة الإدارة، ورسالة الخطأ بأيقونتها.
8. سطر اليوم الهادئ من `micro-r7/2/07-today-tomorrow`.
9. قيم VALUES.csv، ومنها notification-kit وPhotoCrop. ثم عيّنات المختبر: SidePanel، وAgendaList، والشريط العلوي القديم.

### الوكيل 4
1. **أولاً وبسرعة، لأن غيرك ينتظره:** `0-common.patch` من لوحة الإدارة، وحده. ثم Surface باستدارة `xl` (م3/4).
2. التثبيت (م1/3): الدليل صحيح، واختبار يجهّز الحزمة من `ds` وحده ويثبّتها في تطبيق React فارغ ويبني مكوّناً. لا وسم ولا npm.
3. `base.css` (م1/4): محصور في مكوّنات مايكرو. انتبه للأوراق التي تُرسم خارج الحاوية. الدليل: زر ونص من خارج المكتبة لا يتغيران.
4. TabBar: `micro-r8/3/7-tab-bar`، حرفياً.
5. Button: الثانوي يظهر على أرضية الشاشة وحده (م1/13)، و276/1، و272. وق3 في ConfirmSheet.
6. لوحة الإدارة: AdminFrame وSplitView وSheet وConfirmSheet وSearchField. أضف الجديدين إلى القائمة المغلقة في الموجز وإلى المختبر. لا تركّب `all.patch`.
7. بوابتان جديدتان: `var()` داخل شرط `@container` أو `@media`، وأيقونة تُرسم تحت خلفية زرها.
8. شكل واحد للمعطّل في SearchField (م2/18)، وNameField (م2/19). عنوان Sheet الطويل (272).
9. المختبر: عيّنات قديمة في م1/18 وم2 وم3، والصفحات الخمس المنتهية بـ`-compose` بالشريط العلوي المعتمد وترتيب المحاكي، والصور بلا إنترنت، و278 و279 و283. ثم قيم VALUES.csv.

### الوكيل 5
1. **أولاً وبسرعة، قبل أي ملف آخر:** النصوص الـ177 في `ar.ts` و`ar-domains.ts`، ومعها الاختبارات والعيّنات. استثناء البوابة لأحد عشر مفتاحاً بالمفتاح وحده، ولا يُرفع سقف عام ولا يُحذف محظور: debt.oneOverdue، market.tierMinOrder، l.kind_customer_refund، hero.stateStopped، sheet.allTitle، askDraft.offlineLine، chart.empty، manage.emptyPeriod، photo.moveEarlier، photo.moveLater، f.refund_now.
2. النصوص المكتوبة باليد في المحاكي بالكلمات القديمة نفسها (170 موضعاً على الأقل): من القاموس، لا نسخة ثانية. راجع كل موضع.
3. قِس اتساع كل نص طال على 320 و360 و390. ما لا يتسع: سجّله لصاحب المكوّن.
4. AskPanel وVoiceInput: رسالة الميكروفون سطر فوق المربع (م5/2). AskDraftCard: التاريخ والحالة (م5/3)، و274، وق3. AskAnswer: `micro-r8/3/3-open-question` حرفياً (م5/4). AskConsent: ق8. AskTrial (275).
5. ق2 وق4 في مكوّناتك.
6. QuickActions (م2/8). SegmentedControl (م2/9، و272). ChoiceGrid: شرط الحاوية بقيمة لا برمز. Checkbox وRadio (م2/19).
7. KeyValueList سطر واحد، وActivityLog ببطاقات (م3/5، من `design-kit/8-edit-movement`). Disclosure بطاقة أسئلة (م3/7). DataTable (م3/12). EntityMark (م3/11). استعملها في الشاشة مكان الرسم اليدوي.
8. «كم مبيعات اليوم؟» يخالف البطاقة: احذف daySalesOf من `ask/answers.ts`، واستعمل دالة `indicators/figures`.
9. عيّنات «اسأل» في المختبر بالرأس المعتمد، وكل الحالات الناقصة لمكوّناتك. ثم قيم VALUES.csv.

## 7. الختام
لكل بند: رقم الـcommit، والقياس قبل وبعد. ثم: ما لا يعمل، وما سجّلته لغيرك، وأسئلة للمالك، وآخر commit على main حسب ls-remote، ورقم الحفظ.
المكوّن لا يُغلق بتقريرك: يشغّله المنسق على main.
