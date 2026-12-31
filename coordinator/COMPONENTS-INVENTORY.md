# جرد المكوّنات (المنسق، 31/12/2026)

146 مكوّناً على main، ومعها 2 من الدفعة أ (`AdminFrame` و`SplitView`). العدّ من الكود: من يستورد المكوّن في المحاكاة وفي المكتبة، بلا الاختبارات. **«مرشح للدمج» = أغراض متقاربة في README، ويحتاج نظرة وقرار المالك. لا حذف ولا دمج قبله.**

## حسب النوع
- **أزرار وأفعال (11):** Button، IconButton، ActionBar، QuickActions، ToolRow، Toggle، Switch، SlideToConfirm، ContactBar، AmountVisibilityToggle، GoogleSignInSlot
- **تنقل وإطار (14):** TabBar، ContextBar، PageHeader، GuestShell، SidePanel، SegmentedControl، PeriodSwitcher، ProjectSwitcher، NotificationsButton، NotificationsBell، AskButton، StepList، MicroLogo، MicroLogoFirst
- **حاويات وتقسيم (10):** Surface، Well، HeroSurface، Section، Disclosure، Sheet، ConfirmSheet، Tile، StartCard، StartArt
- **نصوص وبيانات (18):** Money، Metric، MetricSmall، KeyValueList، DataTable، DateLine، StatusBadge، StatusTrack، EntityMark، SlideName، BeforeAfter، ActivityLog، LinkedObjects، ObjectRow، ObjectCard، ObjectSheet، Gallery، RatingStars
- **حقول (22):** TextField، TextArea، NameField، AmountField، AmountKeypad، SearchField، PageSearch، SearchFilters، FilterChips، Checkbox، Radio، ChoiceGrid، QuantityStepper، DatePicker، DateQuickChips، TimePicker، DurationPicker، SlotPicker، PartyPicker، PhotoUploader، PhotoCrop، VoiceInput
- **ردود النظام (13):** Toast، InlineBanner، EmptyState، ErrorState، Skeleton، SaveState، PermissionNotice، LockedDetails، NotificationBanner، NotificationRow، NotificationCenter، NotificationsPage، NeedsYou
- **رسوم (10):** ChartBalance، ChartBars، ChartCard، ChartCompare، ChartLine، ChartQuad، ChartRanked، ChartRing، ChartStacked، ChartTanks
- **مالية (15):** BalanceRow، DebtCard، DebtSummary، FundCard، FundPicker، InsightCard، LedgerRow، MoneyQuad، MovementRow، MovementTypeControl، PaymentProgress، Statement، TransferRow، DecisionCard، NextActionCard
- **طلبات وتقويم (7):** OrderCard، OrderRow، LineItemRow، AgendaList، MonthGrid، WeekStrip، DayTimeline
- **سوق ومراجعة (10):** ListingCard، ListingStatusBadge، PriceTierBuilder، PriceTierTable، SupplierHeader، ReviewCard، ReviewQueueItem، ReportItem، ReportSheet، RouteLine
- **توصيل، مؤجل (3):** DriverCard، DriverApprovalCard، DriverApprovalStatus
- **اسأل (13):** AskAboutThis، AskAnswer، AskComputedResult، AskConsent، AskContextChip، AskDraftCard، AskLimit، AskNavResult، AskPanel، AskReplies، AskThinking، AskTrial، AskUserMessage

## مبنية ولا يستعملها أحد (6)
ChartCard، ChartCompare، ChartLine، DayTimeline، SearchFilters، StartCard. (SearchFilters في R8-3 فلاترها؛ DayTimeline ينتظر قرار البند 13.)

**تصحيح 31/12:** SearchFilters مستعمل (بأسماء FilterBar وFilterGroup وFilterRow)، وStartCard صار مستعملاً. الباقي بلا استعمال في المحاكاة: أربعة.

## مرشحة للدمج (تحتاج نظرة ثم قرار المالك)
1. NotificationsBell مع NotificationsButton
2. NotificationsPage مع NotificationCenter
3. Metric مع MetricSmall (README: «نفس تشريح Metric»)
4. ChartQuad مع MoneyQuad (كلاهما أربع قطع حول رقم في الوسط)
5. LedgerRow وMovementRow وTransferRow وBalanceRow: صفوف مال
6. NeedsYou وNextActionCard وDecisionCard: بطاقة «ماذا أفعل الآن»
7. MicroLogo مع MicroLogoFirst
8. RecordTable (القادم) مع DataTable: يُسأل Claude Design لماذا لا يكفي DataTable

Switch وToggle ليسا مكررين: الأول الزر وحده، والثاني سطر كامل.

## ناقص
- RecordTable، وخيارا MetricSmall (الدفعة ب).
- مرشحو البندين 13 و37 في OPEN-LIST.
- المختبر مرتب حسب الشاشات (مالية، وطلبات، وسوق…)، لا حسب النوع. لا «متى يُستعمل ومتى لا» فيه للمالك.
- كل READMEs المكوّنات تقول «مسودة»: لا مكوّن اعتمده المالك رسمياً.
- عناصر `button`/`input` خام في المحاكاة خارج MotionLab: حوالي 60، أكثرها PanelScreens (12) وStartFlow (10) وSimPanel (8) وDashboardNext (7).
