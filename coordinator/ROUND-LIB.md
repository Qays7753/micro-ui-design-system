> **منتهٍ (31/12/2026): حل محله `ROUND-FIX.md`.**

# جولة المكتبة (المنسق، 31/12/2026)

**الهدف:** مكتبة كاملة وصحيحة. المحاكاة مجمّدة: لا شاشة ولا رحلة ولا حساب جديد. نغيّر الشاشة فقط لتستعمل المكوّن بدل رسم أو قاعدة خاصة بها.

## المراجع
- المراجعة المستقلة: `docs/design-system/lib-review/1/MICRO-LIB-REVIEW-1.md` وصورها. رقم الملاحظة أدناه من تفاصيلها. الأخطاء المؤكدة تُنفَّذ، والآراء لا تُنفَّذ إلا إن ذكرها أمرك.
- القيم المكتوبة باليد: `docs/design-system/lib-review/1/VALUES.csv`. «له رمز ولم يستعمله» يُربط برمزه. «ليس له رمز» يُترك ويُذكر في التقرير. شرط عرض الشاشة يُترك.
- مكوّنات لوحة الإدارة: `docs/design-system/micro-admin/A/components`. التصميم المعتمد: `docs/design-system/micro-r8/3`.
- الطلبات بين الوكلاء: DIAGNOSIS-PHONE.md، البنود 269 إلى 285.

## قواعد
1. الشكل المعتمد لا يتغير على 360 وخط 100%، إلا فيما يذكره أمرك أو ملاحظة مؤكدة في المراجعة.
2. الخيار الجديد في المكوّن اختياري، واسمه من معجم 23.18 في الموجز. اختره أنت. ومعه اختبار، وعيّنة في المختبر، وسطر في README المكوّن.
3. كل ما فيه مبلغ أو اسم قسم يُقرأ كاملاً على 360 وخط 200%.
4. لا مكوّن جديد غير ما في الأمر، ولا حذف مكوّن ولا دمجه. ذلك ينتظر باقي المراجعة وقرار المالك.
5. مكوّن ليس لك: لا تلمسه، ولو كان التعديل سطراً. سجّل بنداً لصاحبه وأكمل غيره.
6. التوصيل والسائق: لا عمل جديد. إصلاح مكوّن مشترك يصل إليها تلقائياً.
7. كل بند رفعة مستقلة.

## أصحاب المكوّنات (يحل محل كل جدول سابق في هذه الجولة)
| الوكيل | مكوّناته |
|---|---|
| 1 | `lib/isolate.tsx`، ContactBar، ActionBar، QuantityStepper، InlineBanner، StepList، Tile، SlotPicker، Gallery، FilterChips، SearchFilters، PageSearch، ListingCard، SupplierHeader، PriceTier*، ReviewQueueItem، ReviewCard، StartArt، StartCard، GuestShell |
| 2 | Money، Metric، MetricSmall، HeroSurface، AmountField، AmountKeypad، TextArea، BeforeAfter، SegmentedControl، InsightCard، كل Chart* و`chart-kit`، MoneyQuad، Fund*، Debt*، LedgerRow، MovementRow، TransferRow، BalanceRow، PaymentProgress، NeedsYou |
| 3 | ObjectRow، OrderRow، OrderCard، AgendaList، MonthGrid، WeekStrip، DayTimeline، DatePicker، TimePicker، DurationPicker، DateQuickChips، PeriodSwitcher، ToolRow، كل Notification* و`notification-kit`، ContextBar، PageHeader، SidePanel، ErrorState، EmptyState، Toast، PhotoCrop، ProjectSwitcher |
| 4 | Button، IconButton، Surface، Well، Section، Sheet، ConfirmSheet، AdminFrame، SplitView، SearchField، TextField، TabBar، `base.css`، `card-shell.css`، `tokens.json`، الحزمة، المختبر المشترك، البوابات |
| 5 | كل Ask*، VoiceInput، MicroLogo*، ObjectCard، NextActionCard، QuickActions، RatingStars، Toggle، Switch، Checkbox، Radio، ChoiceGrid، Skeleton، RouteLine، GoogleSignInSlot |

- عيّنة المختبر يعدّلها صاحب مكوّنها. `config.json` و`ar.ts` و`index.ts`: أضف سطورك فقط، وأنزل رقم البوابة حين ينزل ولا ترفعه.
- قاعدة في CSS شاشة تغيّر مكوّناً من خارجه: صاحب المكوّن يضيف الخيار، ثم يحوّل الشاشة ويحذف القاعدة بنفسه، في أي شاشة كانت.

## ترقيم بنود DIAGNOSIS
بند جديد من نطاقك وحده: الأول 300–319، الثاني 320–339، الثالث 340–359، الرابع 360–379، الخامس 380–399.

## الحالة على main عند بداية الجولة (ba3632157)
اختبار المحاكاة quickProject أحمر، ويصلحه الأول. `tabbar21` يفشل أحياناً تحت الحمل، وينجح وحده.

## الفلاتر (تصحيح، 31/12/2026)
- **المعتمد للسوق ودليل السائقين:** `SearchFilters` (زر «حدّد بحثك»، وصف سريع، وصفحة كاملة)، من `docs/design-system/micro-r7/3/10-search`. مكوّن مبني ومستعمل، ولا يُحذف.
- **قديم في السوق:** `FilterChips` بـ`layout="cells"` و`layout="links"`. لا يُحسَّن، ولا يُحذف الآن. زر السهم في `micro-r8/3/8-quick-filters` رُسم على رئيسية السوق القديمة: **لا يُركَّب.**
- `FilterChips` العادي يبقى للتصفية الصغيرة داخل قسم، وللاختيارات داخل صفحة الفلاتر.
- **على الأول في المختبر:** عيّنة `SearchFilters` في صفحة السوق بدل عيّنة الخلايا، وعبارة «قديم، بديله SearchFilters» فوق عيّنات `cells` و`links`.

## المعتمد الناقص في المكتبة (تدقيق المنسق، وافق المالك 31/12/2026)
القائمة الكاملة وأصحابها: `coordinator/AUDIT-APPROVED.md`. القواعد:
1. القسم 1: الشكل المعتمد يدخل المكتبة كما هو، بلا تصميم جديد. الأصل خيار في مكوّن موجود، ثم تستعمله الشاشة ويُحذف الرسم اليدوي. ما يحتاج مكوّناً جديداً لا يُنشأ: يُكتب اسمه وسببه في التقرير، والقرار للمالك.
2. القسم 2: عيّنة المختبر تعرض المعتمد.
3. القسم 3: القديم يُكتب عليه في المختبر وفي README المكوّن «قديم، بديله كذا». لا حذف ولا دمج الآن.
4. لا يبدأ أحد بهذا القسم قبل أمر جديد من المالك.
