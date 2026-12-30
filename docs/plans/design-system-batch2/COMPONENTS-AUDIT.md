# جرد المكوّنات في المحاكي (جولة المكوّنات — 31/12/2026)

قاعدة الجولة وأسئلتها في `coordinator/ROUND-COMPONENTS.md`. كل وكيل يكتب قسمه وحده.
الحالات: **مكتبة كما هي** · **تغيير خارجي** (المكوّن ينقصه خيار) · **رسم له مكوّن** (استعماله) · **رسم متكرر بلا مكوّن** (مرشح) · **تركيب خاص بشاشة** (يبقى بقيم الرموز).

---

## الوكيل الثالث — المالك: الطلبات وصفحة الطلب ونماذجها، والقائمة والإعدادات (عدا «الخصوصية»)، والإشعارات، و«أدواتي»، ولوحة المؤشرات

**القياس على main ‏624a080e0 (قبل تعديلات هذا القسم):** 25 زراً خاماً `<button>` في شاشاتي (12 في PanelScreens، و7 في DashboardNext، و2 في SettingsScreens، و1 في كل من NotificationsScreen وOrdersScreen وPricingScreen)، و11 قاعدة تغيّر شكل مكوّن من خارجه (6 في الطلبات، و2 في القائمة، و1 في كل من الإشعارات/الحفظ والوقت ولوحة المؤشرات).

### الجرد (بلا تعديل)

#### الأزرار الخام — 25

| الشاشة | الموضع | الجزء | الحالة | ما عُمل |
|---|---|---|---|---|
| PanelScreens | ‏143 `SubRow` | صف صفحة فرعية (أيقونة 20 + عنوان + سطر + نهاية) — يتكرر في K05–K10 | رسم متكرر بلا مكوّن (ObjectRow ‏72 بعلامة 44 ليس هذا الصف؛ والصفوف 56/64 «أنماط تطبيق» بحسب README ‏ObjectRow) | مرشح «صف قائمة بإعدادات» |
| PanelScreens | ‏324 `sim-apanel-account` | بطاقة الحساب كزر — داخل `PROJECT_SWITCH_READY` ‏(false) | تركيب خاص بشاشة (بطاقة K01) | بلا مدخل حي؛ يبقى |
| PanelScreens | ‏412 صف المشروع الآخر | مبدّل المشروع K03 — داخل `PROJECT_SWITCH_READY` ‏(false) | رسم له مكوّن: `ProjectSwitcher` موجود ولا تستورده أي شاشة | سؤال للمالك (أسفل) |
| PanelScreens | ‏659، 667، 675 | صفوف ورقة «صورة المشروع» (صوّر الآن / اختر من الصور / احذف الصورة) | تركيب خاص بشاشة (K04) — لكنها بلا معالج: ضغطها بلا أثر | مرشح؛ والقياس الحي يقرأ ضغطاتها خاملة |
| PanelScreens | ‏684، 697 | زرا نص في ورقة الصورة | له بديل: `Button variant="text"` بلون brand لا text-primary | طلب خيار محايد (البند DIAGNOSIS أدناه) |
| PanelScreens | ‏775 | صف صورة «معلوماتي» (أفاتار 56 + شارة + نص) | تركيب خاص بشاشة | يبقى |
| PanelScreens | ‏1400 «غيّر الصورة» | زر نص | مثل 684 | مثل 684 |
| PanelScreens | ‏1418 «حفظ»، 1421 «إلغاء» | زران نص في تحرير الاسم | مثل 684 | مثل 684 |
| SettingsScreens | ‏162، 332 `sim-settings-logo` | صف الشعار/الصورة (EntityMark ‏lg + نص) | رسم له مكوّن: `ObjectRow` بـ`leading` (القاعدة تستعمل رموز الصف نفسها) | استعمال ObjectRow — انتظر قياس 360 |
| NotificationsScreen | ‏282 `sim-morning-message-button` | بطاقة «يومك في Zman Greens» (قرار 90) | تركيب خاص بشاشة واحدة | يبقى |
| OrdersScreen | ‏638 `sim-ordcal-late` | «N متأخرة» بجانب «ارجع لليوم» | له مكوّن: `Button variant="text"` (نفس الرموز: caption-strong وbrand-text ولمس 48) | استعمال Button |
| PricingScreen | ‏518 `DemandRow` | صف بند الطلب (اسم + تلميح) | له مكوّن: `ObjectRow` بlabel وcaption | استعمال ObjectRow — انتظر قياس 360 |
| DashboardNext | ‏679 `sim-dash-empty-btn` | «سجّل بيعاً» في المشروع الفارغ | له مكوّن: `Button` primary (52 مقابل ارتفاع الزر) | خلف `DASHBOARD_NEXT_READY=false`؛ مرشح |
| DashboardNext | ‏836 `sim-dash-needs-row` | صف «يحتاجك» (نقطة + جملتان + سهم) | له مكوّن: `NeedsYou` (M07 نقطة 5) | خلف المفتاح؛ استعمال NeedsYou عند فتحه |
| DashboardNext | ‏897 أيام الأعمدة (7 لكل أسبوع) | عمود اليوم بفقاعته وأعمدته | له مكوّن: `ChartBars` (محور «الماضي» وshortLabel) | خلف المفتاح؛ مع الـstyle التسعة |
| DashboardNext | ‏1078–1094 `sim-dash-link` ×4 | «التفاصيل»: أربعة مداخل بسهم | له مكوّن: `ObjectRow` بtrailing سهم | خلف المفتاح؛ مرشح |

#### ‏style مباشرة في Indicators — 9 (كلها في رسم الأعمدة اليدوي)

‏771 (فقاعة العمود)، 888–890 (خطوط الشبكة 0/50/100%)، 916 و921 (ارتفاع عمودي هذا الأسبوع والماضي + تأخير الحركة)، 932–934 (تسميات المحور). كلها تختفي باستعمال `ChartBars`؛ المفتاح مطفأ فلم تُمسّ في هذه الجولة.

#### قواعد تغيّر مكوّناً من خارجه — 11 (والباقي تركيب شاشة)

| الملف | القاعدة | المكوّن | الحالة | ما عُمل |
|---|---|---|---|---|
| sim.css | ‏1656 `.sim-ordcal-cal > .mds-month-grid { pointer-events:auto }` | MonthGrid | تركيب تمرير خاص بالشاشة (منطقة لاصقة) | يبقى — ليست شكلاً |
| sim.css | ‏1660 `.sim-ordcal-cal .mds-month-grid { margin-inline:-8 }` | MonthGrid | تغيير خارجي | طلب خيار `bleed` (أوّل مكونات الطلبات) |
| sim.css | ‏1785 `.sim-ordcal .mds-agenda-list { gap:0; isolation:isolate }` | AgendaList | تغيير خارجي | طلب خيار `gap="none"` والسياق |
| sim.css | ‏1809 `@media ≤359 .sim-ordcal-tools .mds-period-switcher { gap:0 }` | PeriodSwitcher | تغيير خارجي على 320 | خيار `compact` أو سلوك المكوّن الافتراضي على 320 |
| sim.css | ‏1815 `.sim-ordcal .mds-agenda-list-group { gap:0 }` | AgendaList | تغيير خارجي | مثل 1785 |
| sim.css | ‏1826–1833 `.sim-ordcal .mds-order-row/.mds-object-row { 64px; padding 10 }` و`gap:0` للنص | OrderRow (الثاني) وObjectRow (الثاني) | تغيير خارجي | طلب للثاني: كثافة «تقويم» (64) في ObjectRow/OrderRow |
| sim.css | ‏3799 `.sim-notifications-undo .mds-toast { pointer-events:auto }` | Toast | تركيب تمرير خاص بالشاشة (ليس شكلاً) | يبقى |
| sim.css | ‏3849 `.sim-saved-notice__actions .mds-button { color:on-dark-action }` | Button (الرابع) | تغيير خارجي: زر نص فوق خلفية داكنة | طلب خيار `onDark` للرابع |
| sim.css | ‏4501 `.sim-order-time > .mds-time-field/.mds-duration-field { inline-size:auto }` | TimeField/DurationField | تغيير خارجي: الحقلان بعرض المحتوى في سطر واحد | طلب خيار `inline` (الوقت من مكوناتي) |
| PanelScreens.css | ‏22 `.sim-kpanel .mds-side-panel-body { padding:0 }` | SidePanel | تغيير خارجي | خيار `bodyPadding="none"` في SidePanel (مكوّني) |
| PanelScreens.css | ‏776 `.sim-wipe .mds-button.sim-danger-fill` | Button (الرابع) | تغيير خارجي: زر خطر ممتلئ | طلب خيار `variant="danger"` ممتلئ للرابع |
| PanelScreens.css | ‏785–794 `.sim-ppage-security .mds-section/.mds-inline-banner` هوامش | Section/InlineBanner | هوامش تركيب الصفحة (قيم الرموز) | يبقى — تركيب خاص |
| dashboardNext.css | ‏240 `.sim-dash-hero .mds-amount-visibility-toggle` | AmountVisibilityToggle (الأول) | تغيير خارجي | خلف المفتاح؛ للرابع/الأول عند فتحه |
| dashboardNext.css | ‏77–79، 90، 231–232، 383–408 | صنف على عنصر صنف (`.sim-dash-delta--good` …) — ليست مكونات مكتبة | — | ليست تغييراً خارجياً؛ تصحيح العدّ |

العدّ: 6 (الطلبات) + 2 (القائمة) + 1 (الحفظ) + 1 (الوقت) + 1 (المؤشرات) = **11 قاعدة تغيير خارجي**؛ وقاعدتا `pointer-events` تركيب تمرير لا شكل، وقواعد هوامش «الدخول والأمان» مسافات تركيب، وقواعد dashboardNext على أصناف الشاشة نفسها ليست مكونات مكتبة.

### مرشحون لمكوّن (لا تُنشأ — قرار المالك وClaude Design)

1. **صف القائمة الجانبية** (`PanelRow`: دائرة 36 بلون مجموعة + أيقونة 20 + عنوان + سطر + مفتاح/«تعمل»، ‏64؛ و`bare` ‏56 بأيقونة 24) — يتكرر 11 مرة في K01 وحده. التصميم: design-kit/3-panel K01 (micro-r7 1/13 §3: المحتوى «كما هو»).
2. **صف الصفحة الفرعية** (`SubRow`: أيقونة 20 + عنوان 16/500 + سطر 13 + قيمة) — K05–K10.
3. **زر نص محايد** (`sim-ppage-textbtn`: text-primary 600، لمس 48، بلا حشو) — 5 مواضع في K-صفحات؛ والمكتبة عندها النصي بbrand-text وحده.
4. **صفوف ورقة الصورة** (K04: 56 بأيقونة 24، أحدها بلون الخطر) — 3.
5. **بطاقة رسالة الصباح** (قرار 90) — 1.
6. **رسم الأعمدة في لوحة المؤشرات** — بديله الجاهز `ChartBars`؛ مرشح فقط إن لم يطابق المحور «الماضي».

### مكوّنات لا تُستعمل — السبب

| المكوّن | الحالة | الدليل |
|---|---|---|
| NotificationRow | داخل NotificationCenter | `src/components/NotificationsPage/*` |
| NotificationBanner | داخل Toast | `src/components/Toast/*` |
| NotificationsBell | داخل NotificationsButton | `src/components/NotificationsButton/*` |
| NotificationsButton | تستعمله الشاشات (parts.tsx) | حي |
| NotificationsPage | داخل NotificationCenter | — |
| NotificationCenter | تستعمله الشاشات (NotificationsScreen وparts وSheets) | حي |
| DatePicker | داخل DateQuickChips وPeriodSwitcher | — |
| LineItemRow | تستعمله SaleOrderForm | حي |
| StatusTrack | داخل ObjectSheet، وفي motion/lab وحده | لا شاشة تركّبه مباشرة — بديل: PaymentProgress في صفحة الطلب |
| LinkedObjects | داخل ObjectSheet | — |
| DayTimeline | لا يستورده أحد (ذكر في map.ts نصاً فقط) | الشاشة تعرض الوقت في صف التقويم (OrderRow بtime) — سؤال للمالك: هل يُعرض يوم بمدة بـDayTimeline أم يُحذف؟ |
| ProjectSwitcher | لا يستورده أحد (PROJECT_SWITCH_READY=false) | PanelScreens يرسم K03 بيده خلف المفتاح — سؤال للمالك |
| ToolRow | يستعمله MarketNextHome وحده (الأول) | «الطلبات» تستعمل PeriodSwitcher بtrailing — بديل قائم |
| Toast | تستعمله 26 ملفاً | حي |
| SidePanel، StepList، AgendaList، MonthGrid، WeekStrip، TimePicker، DurationPicker، DateQuickChips، DateLine، PeriodSwitcher، AmountKeypad، OrderCard، PaymentProgress، NeedsYou | تستعملها الشاشات | حية |
| SlotPicker | داخل DurationPicker وTextField وTile وTimePicker | — |

### رحلة الطلب بلمس حقيقي (360×740، chromium، خط 100%) — `tools/ds-gates/probe-c3-order-journey.py`

الرحلة: طلب بوقت (4:00 م) ومدة (45 دقيقة) وسعر 30 مدفوعاً كاملاً ← تعديل السعر إلى 35 (بقى 5) ← تسليم بدين (الاسم مطلوب) ← تحصيل 5 بـ«تم الحفظ» و«تراجع» ← تراجع التحصيل ← مرتجع 5 بردّ الآن. النتيجة 30/30، بلا overflow في أي خطوة.

| العيب | الأصل | ما عُمل |
|---|---|---|
| اختيار ساعة في `TimePicker quick` يغلق اللوح ثم يعيد فتحه فوراً (ونفسه في `DurationPicker quick`) | المكوّن: زر «أضف وقتاً»/«أضف مدة» بـ`onClick` خام؛ النقر بعد اللمس يُعاد توجيهه إليه بعد حذف الرقاقة | الزران بـ`usePress` (النقر ذو الأصل اللمسي لا يُعدّ ضغطة ثانية)؛ اختبار يعيد إنتاج العيب على الكود القديم |
| تحصيل أو دفعة مقدمة من صفحة الطلب بلا «تم الحفظ» ولا «تراجع» (كل أنواع الحفظ الأخرى لها) | الشاشة/المخفّض: `movement/save` بطلب مرتبط لا يرفع القطعة | `withSavedNotice` للحفظ المرتبط بطلب؛ الحر (بيع ومصروف) كما هو |
| تحذير React «non-boolean attribute» في خادم dev | قائم على main قبل أي لمسة؛ معاملاته فارغة في Playwright | بند DIAGNOSIS مفتوح للتحديد |

---

## الوكيل الثاني — «مشروعي الآن» (TodayScreen وStartHome وfirstProject) والمالية (FinanceScreen وFundsScreen وMovementsScreen وBalancesScreen وPaymentSchedulesScreen وMoneyReviewScreen وWeekBalanceCard) ونماذج المال (ExpenseForm وCollectPayForm وOwnerMoneyForm وPriorDebtForm وTransferForm وShortfallChoice وReconSheet وEditMovementSheets)

**القياس على main ‏be02b3fc2:** 3 أزرار خامّة `<button>` في شاشاتي (StartHome ‏81، وfirstProject ‏415، وEditMovementSheets ‏217)، و8 قواعد في sim.css تلمس صنف مكتبة من شاشاتي (من 46 قاعدة في الملف كله) — عُملت واحدة (محدد مسافة التركيب) والباقي خيارات في مكونات مشتركة (البند DIAGNOSIS 272)؛ وDebtSummary لا تستعمله أي شاشة. شاشاتي تُركَّب من مكوّات المكتبة أساساً: لا `<button>` ولا `<input>` إلا المواضع الثلاثة أدناه، و`StartHome` وحدها فيه `h1/h2`.

### الجرد

#### TodayScreen («مشروعي الآن»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| بطاقة المشروع الفارغ | ‏321 `StageEmptyCard` | `EmptyState` + `StartArt` + `Button` (firstProject ‏118) | مكتبة كما هي | — |
| لافتة «أول…» | ‏359 `FirstBanner` | `InlineBanner` (firstProject ‏272) | مكتبة كما هي | — |
| بطاقة الحالة (غياب / تذكير المراجعة) | ‏381، 395 `Surface focus` + `sim-situation-line` + `Button` | مكتبة كما هي؛ السطر نص الشاشة | تركيب خاص بشاشة | يبقى؛ والرصيد غير المعروف في التذكير صار جملة §7.3 بلا رقم (البند 1) |
| بطل «مبيعات اليوم» | ‏419 `HeroSurface` + `sim-hero-delta` | مكتبة كما هي؛ `sim-hero-delta` داخل فتحة الشاشة | تركيب خاص بشاشة | يبقى |
| الدرج السريع | ‏474 `QuickActionsDrawer` (parts.tsx — الأول) | مكتبة كما هي | مكتبة كما هي | — |
| «يحتاجك» | ‏488 `NeedsYou` | مكوّني | مكتبة كما هي | — |
| بلاطتا «رصيدك» و«لك» | ‏510، 522 `Tile` + `Money size="inherit"` + `StatusBadge` | مكتبة كما هي | مكتبة كما هي | — |
| «كم أنجزت» | ‏604 `FinishSection` → `Section` + `ObjectRow` | مكتبة كما هي | مكتبة كما هي | — |
| صفوف الطلبات والتوصيل | ‏124 `ObjectRow`/`OrderRow`/`DeliveryRow` | مكتبة كما هي | مكتبة كما هي | — |

#### StartHome (الشاشة الأولى للمشروع الفارغ)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| العنوان والاسم | ‏74 `sim-start-body` + `h1/h2` | نص الشاشة | تركيب خاص بشاشة | يبقى |
| بلاطات J07 (أربع بلاطات برسم) | ‏81 `<button class="sim-start-j07-tile">` ×4 | رسم له مكوّن: `StartCard` (تعديل الأول عليه لم يصل main بعد) | رسم له مكوّن — بانتظار main | يُستعمل StartCard بعد وصول تعديل الأول ودمجه؛ حتى ذلك تبقى البلاطة كما هي (لا يتغير الشكل) |
| الشريط | `TabBar` + `TabBarTab` + `MenuIcon`/`NotificationsIcon` | مكتبة كما هي | مكتبة كما هي | — |

#### firstProject (قطع «المشروع الجديد»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| بطاقة «كم معك الآن؟» | ‏373 `sim-first-money` + `AmountField` ×2 + `Button secondary focus` | مكتبة؛ وحقل المبلغ فوق سطح الإرساء | تغيير خارجي (الحقل): `.sim-first-money .mds-amount-field-label { color: on-anchor }` و`.mds-amount-field { min-inline-size: 0 }` (sim.css ‏4324، 4338) | طلب خيار للحقل (label فوق الإرساء + ملء العرض) — البند DIAGNOSIS أدناه؛ القاعدتان باقيتان حتى ذلك |
| «لاحقاً» | ‏415 `<button class="sim-first-later">` | له مكوّن ناقصه خيار: `Button variant="text"` بلون brand لا on-anchor، وله خلفية ضغط | رسم له مكوّن (خيار ناقص) | طلب خيار `tone="anchor"` للنصي — البند DIAGNOSIS أدناه؛ الزر الخام باقٍ حتى ذلك |
| «أكمل متى شئت» / الأزرار السريعة الأولى | ‏315 `ObjectRow`، ‏335 `QuickActions` | مكتبة كما هي | مكتبة كما هي | — |

#### FinanceScreen («المالية»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| البطل «رصيدك» و«فلوسك» | ‏388 `HeroSurface`، ‏267 `MoneyQuad` | مكتبة كما هي | مكتبة كما هي | — |
| لوح الوسط (شرح الرصيد) | ‏208 `sim-money-explain-row` ×3–4 | رسم متكرر بلا مكوّن: صف «علامة عملية + تسمية + مبلغ» وسطر مجموع | مرشح | «مرشحون لمكوّن» (1) |
| «رصيدك في» (المشروع الجديد) | ‏346 `Section` + `ObjectRow` + `Money` | مكتبة كما هي | مكتبة كما هي | — |
| بطاقة الأسبوع | ‏479 `WeekBars` (parts.tsx — الأول) و`WeekBalanceCard` → `ChartBalance` | مكتبة كما هي | مكتبة كما هي | — |
| الأزرار السريعة / الرقائق الأولى | ‏453 `QuickActionsDrawer`/`FirstQuickChips` | مكتبة (`QuickActions`) | مكتبة كما هي | — |
| «يحتاجك» و«مين عليه لك» و«لمين عليك» | ‏514 `NeedsYou`، ‏540 `BalanceRow` | مكوّني | مكتبة كما هي | — |
| آخر الحركات | ‏586 `TransferRow`/`MovementRow` | مكوّني | مكتبة كما هي | — |
| شبكة البلاطات بصندوق واحد | sim.css ‏3082 `#finance-funds .mds-tile-grid > .sim-money-tile-span-row` | تغيير خارجي لشبكة `Tile` (الصنف لا يركب إلا بصندوق واحد — غير حي في بذرة صندوقين) | تغيير خارجي | طلب خيار `spanRow` لصاحب `Tile` — البند DIAGNOSIS أدناه |

#### FundsScreen («الصناديق» — خلف `MONEY_NEXT_READY=false`)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| «معك الآن» والرقم | ‏73 `sim-funds-total` + `Money size="lg"` | مكتبة؛ التسمية والرقم تركيب الشاشة (F01) | تركيب خاص بشاشة | يبقى؛ والرصيد غير المعروف «غير معروف» (البند 1) |
| بلاطتا الصندوقين | ‏83، 111 `Tile` + `Money` | مكتبة كما هي | مكتبة كما هي | — |
| «أضف الحساب»/«افصل الحساب» | ‏100، 121 `Tile empty` | مكتبة كما هي | مكتبة كما هي | — |
| الأفعال | ‏147 `Surface density="list"` + `ObjectRow` ×7 | مكتبة كما هي | مكتبة كما هي | — |
| رسم الدمج والفصل | ‏246، 311 `sim-funds-merge`/`sim-funds-split` + `sim-funds-box` | رسم متكرر بلا مكوّن (صندوقان بسهم بينهما — مرّتان) | مرشح | «مرشحون لمكوّن» (2)؛ خلف المفتاح |
| «كم في الحساب الآن؟»/«أضف الحساب» | ‏299، 368 `Sheet size="full"` + `AmountField` + `Checkbox` + `Button` | مكتبة كما هي؛ عنوان الورقة الكاملة يلتفّ بقاعدة خارجية | تغيير خارجي (Sheet — مشترك) | البند DIAGNOSIS أدناه (للرابع) |

#### MovementsScreen («الحركات»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| رأس اليوم (التاريخ + دخل/خرج) | ‏141 `sim-mov-head` | رسم بلا مكوّن (مرة واحدة في الشاشة؛ `Money unit="none"` داخلها من المكتبة) | تركيب خاص بشاشة | يبقى |
| الصفوف | ‏179 `TransferRow`، ‏188 `MovementRow` | مكوّني | مكتبة كما هي | — |
| الفلاتر | `FilterChips` (الرابع) | مكتبة كما هي | مكتبة كما هي | — |
| شريط الفعل / الفراغ / التوست | `SimActionBar`→`ActionBar`، `IsolatedText`، `Toast` | مكتبة كما هي | مكتبة كما هي | — |

#### BalancesScreen («مبالغ عند السائقين»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| رأس المجموع | ‏174 `Surface.mds-balance-head` + `Money` | `Money size="lg"` ثم قاعدة خارجية تجعله عنوان الشاشة (sim.css ‏2399: خط title-screen) | تغيير خارجي (Money — الرابع) | جرُّب `size="inherit"` وخط على عنصر الشاشة: القياس على 360 أعطى الأرقام مزاحة 1.7px (bdi ‏93×36 مقابل 91.3×36) فأُعيد كما كان — طلب خيار حجم «عنوان شاشة» في Money — البند DIAGNOSIS 272 |
| الصفوف | `BalanceRow`/`ObjectRow` + `Metric` + `EntityMark` | مكتبة كما هي | مكتبة كما هي | — |
| الرأس والفراغ والأوراق | `ContextBar`، `EmptyState`، `Sheet`، `KeyValueList`، `Well` | مكتبة كما هي | مكتبة كما هي | — |
| تسمية أصناف الشاشة ببادئة `mds-` | `mds-balance-head/facts` (أصناف المحاكي لا المكتبة) | تسمية لا شكل | — | تُترك (اختبار money-colors يقرأ الاسم)؛ ملاحظة للتسمية في الجولة التالية |

#### PaymentSchedulesScreen («مواعيد الدفع»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| لوحة «عليك حتى / رصيدك / يبقى بعدها» | ‏154 `Surface` + `KeyValueList` | مكتبة كما هي | مكتبة كما هي | — |
| مجموعات الأيام | ‏208 `Surface density="list"` + `ObjectRow` + `Button` | مكتبة كما هي | مكتبة كما هي | — |
| شريط «أضف موعداً» | ‏287 `ActionBar` | مكتبة كما هي | مكتبة كما هي | — |
| نموذج الموعد | ‏404 `Sheet size="full"` + `SegmentedControl` + `AmountField` + `TextField` + `DateQuickChips` | مكتبة كما هي؛ عنوان الورقة الكاملة بقاعدة خارجية (مشترك) | تغيير خارجي (Sheet) | للرابع — البند DIAGNOSIS |
| ورقة الدفعة والأوراق المترتبة | ‏505–686 `Sheet variant="choice"` + `ObjectRow` + `Button` | مكتبة كما هي | مكتبة كما هي | — |

#### MoneyReviewScreen («راجع فلوسك»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| المقدمة (آخر مراجعة / الغياب) | ‏573 `sim-review-intro` | نص الشاشة | تركيب خاص بشاشة | يبقى |
| رؤوس الخطوات ×4 | ‏74 `StepHead` → `ObjectRow` + `StatusBadge`/`Button` | مكتبة كما هي (غلاف محلي) | مكتبة كما هي | — |
| بطاقات المراجعة | `ReviewCard` | مكتبة (الرابع) | مكتبة كما هي | — |
| ورقة اختيار الصندوق | ‏127 `Sheet` + `ObjectRow` + `FundPicker` | مكتبة كما هي | مكتبة كما هي | — |
| الفراغ / النتيجة / التذييل | `sim-review-result`، `sim-review-footer` | نص الشاشة | تركيب خاص بشاشة | يبقى |

#### WeekBalanceCard

| الجزء | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|
| بطاقة «هذا الأسبوع» | `ChartBalance` + `pluralAr` (المكتبة) | مكتبة كما هي | — |

#### نماذج المال (ExpenseForm، CollectPayForm، OwnerMoneyForm، PriorDebtForm، TransferForm، ShortfallChoice)

| الجزء | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|
| الجسم والعنوان والحفظ | `Sheet size="full"` + `FormBody`/`SaveButton` (محرّك المكتبة) | مكتبة كما هي؛ عنوان الورقة الكاملة بقاعدة خارجية | تغيير خارجي (Sheet — للرابع) |
| الحقول | `AmountField`، `NameField`، `TextField`، `TextArea`، `DateLine`، `Checkbox`، `Radio`، `ChoiceGrid`، `SegmentedControl`، `FundPicker` | مكتبة كما هي | — |
| مساعدة الخطأ | `InlineBanner` + `sim-form-help--error` | مكتبة + سطر نص الشاشة | تركيب خاص بشاشة |
| خيار المصدر / الصندوق | `PaySourceChoice`، `FundChoice`، `ShortfallChoice` → `Radio`/`Button` | مكتبة كما هي | — |
| رصيد الصندوق تحت الخيار | `FundPicker balance` | مكتبة كما هي | صار من المصدر الواحد (البند 1) |
| الصف المعاين في PriorDebtForm | `Surface` + `MovementRow` | مكوّني | مكتبة كما هي |

#### ReconSheet (المطابقة P-50–P-53)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| P-50: صفوف الصناديق | ‏343 `Surface` + `KeyValueList` + `Radio`/`AmountField` | مكتبة كما هي | مكتبة كما هي | — |
| P-52: رأس الفرق | ‏257 `Surface sim-recon-diff-head` | مكتبة + نص الشاشة | تركيب خاص بشاشة | يبقى |
| P-52: مسافة السطحين | sim.css ‏2934 `.sim-recon-questions > .mds-surface + .mds-surface` | مسافة تركيب بين سطحين (ليست شكلاً) — لكن المحدد كان يلمس صنف المكتبة | تركيب خاص بشاشة | **عُمل:** القاعدة نفسها بالقيمة نفسها على صنف الشاشة `sim-recon-list` (السطح الثاني)؛ `.mds-surface` خرج من المحدد؛ العنصر والقيمة كما كانا |

#### EditMovementSheets (تعديل الحركة وإلغاؤها وسجلّها)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| مفتاح «من أين؟» | ‏215 `<div role="radiogroup" class="sim-edit-seg">` + `<button>` ×2 | له مكوّن: `SegmentedControl` — لكن شكله حبة (radius-full) والنموذج V02 (.sg) مستطيل مدوّر 9/12 | رسم له مكوّن (خيار ناقص) | طلب خيار شكل للرابع/الأول — البند DIAGNOSIS؛ يبقى حتى ذلك (لا يتغير الشكل) |
| «بعد الحفظ»/«بعد الإلغاء» | ‏241، 345 `BeforeAfter` | مكتبة؛ وصفوفه تُلبَس بطاقة بيضاء من الخارج (sim.css ‏3253–3262) | تغيير خارجي (BeforeAfter — الرابع) | طلب خيار `variant="card"` — البند DIAGNOSIS |
| شريط الفعل الأبيض | ‏266 `sim-edit-act` + `Button`؛ `.sim-edit-act .mds-button--danger` (sim.css ‏3284) | تغيير خارجي (Button — الرابع): خطر محدَّد لا ممتلئ | تغيير خارجي | طلب خيار — البند DIAGNOSIS |
| سكة «كيف كانت» | ‏399 `<ol class="sim-edit-timeline">` | رسم متكرر بلا مكوّن (سكة نقاط 12 وخط شعري — نموذج V08 .tl)؛ `StepList` أرقام 32 لا نقاط | مرشح | «مرشحون لمكوّن» (3) |
| أسطر التفاصيل | ‏403 `sim-edit-ln` | صف «تسمية/قيمة» — `KeyValueList` (الرابع) له شكل آخر (Well) | تركيب خاص بشاشة | يبقى؛ ملاحظة في المرشحين (4) |
| الحقول والأوراق | `AmountField`، `TextField`، `Sheet`، `ConfirmSheet`، `MovementRow`، `Surface` | مكتبة كما هي | مكتبة كما هي | — |

### عدّ القواعد التي تغيّر مكوّناً من خارجه في شاشاتي — 8

| القاعدة (sim.css) | المكوّن | ما عُمل |
|---|---|---|
| ‏2399 `.mds-balance-head .mds-balance-total .mds-money` | Money (الرابع) | بند DIAGNOSIS 272 (جرّب inherit: إزاحة 1.7px فلا) |
| ‏2934 `.sim-recon-questions > .mds-surface + .mds-surface` | Surface | **حُذفت** — مسافة التركيب على صنف الشاشة `sim-recon-list` بالقيمة نفسها |
| ‏2460 `.mds-sheet--size-full .mds-sheet-title-full` | Sheet (مشترك) | بند DIAGNOSIS للرابع |
| ‏3082 `#finance-funds .mds-tile-grid > .sim-money-tile-span-row` | Tile | بند DIAGNOSIS لصاحب Tile |
| ‏3253/3257 `.sim-edit-after .mds-before-after-*` | BeforeAfter (الرابع) | بند DIAGNOSIS للرابع |
| ‏3284 `.sim-edit-act .mds-button--danger` | Button (الرابع) | بند DIAGNOSIS للرابع |
| ‏4324/4338 `.sim-first-money .mds-amount-field(-label)` | AmountField (مشترك) | بند DIAGNOSIS للرابع |

### مرشحون لمكوّن (لا تُنشأ — قرار المالك وClaude Design)

1. **صف عملية حسابية** (`sim-money-explain-row`: علامة +/−/= معزولة عن القارئ + تسمية + مبلغ، وسطر مجموع) — المالية (لوح الوسط §4 Q12–Q15)، ‏3–4 مرات.
2. **رسم صندوقين وسهم** (`sim-funds-merge`/`sim-funds-split`/`sim-funds-box`: صندوقان بسهم بينهما ورسم نزول) — الصناديق، خلف `MONEY_NEXT_READY`، مرّتان.
3. **سكة نقاط** (`sim-edit-timeline`: نقطة 12 لكل نسخة، «الآن» بلون الإرساء، وخط شعري واصل) — سجلّ الحركة V08؛ نموذج micro-r3-2/4-edit-movement ‏.tl.
4. **سطر تفاصيل** (`sim-edit-ln`: تسمية صغيرة/قيمة بولد بين الطرفين، 44) — سجلّ الحركة وتفاصيله؛ `KeyValueList` داخل `Well` ليس هذا الشكل.

### مكوّنات لا تُستعمل — السبب

| المكوّن | الحالة | الدليل |
|---|---|---|
| BalanceRow | تستعمله المالية وحدها (قسما الديون) | FinanceScreen ‏540، 559 — حي |
| AmountKeypad | تستعمله Sheets.tsx (الثالث) مباشرة؛ شاشاتي تستعمله داخل `AmountField` فقط | Sheets.tsx — حي |
| DebtCard، FundCard، MovementTypeControl | تستعملها Sheets.tsx (الثالث) لا شاشاتي | Sheets.tsx — حية |
| PaymentProgress | تستعمله صفحة الطلب (الثالث) والمختبر | OrderPage.tsx — حي |
| DebtSummary | **لا تستعمله أي شاشة** — المختبر وحده (finance.tsx ‏227)؛ البطاقة المجمعة في صفحة الدين ترسمها Sheets.tsx بغيره | مرشح حذف أو ربط — سؤال للمالك |
| FundPicker | تستعمله نماذج المال و«راجع فلوسك» وأوراق الثالث | TransferForm، MoneyReviewScreen، Sheets.tsx — حي |
| MoneyQuad، MovementRow، TransferRow، NeedsYou | تستعملها شاشاتي | حية |

### رقم واحد لكل معنى (البند 4) — أرقام Zman Greens بالفلس من البذرة (initialState، 27/11/2026)

| المعنى | الدالة الواحدة | الشاشات | الرقم في Zman Greens |
|---|---|---|---|
| رصيد صندوق / مجموع الصناديق | `fundBalance`/`totalBalance` (data) عبر `fundFilsOrUnknown`/`totalFilsOrUnknown` (firstProject) — والمؤشرات `holdings().boxes` بالدالة الأولية نفسها `movementEffectOnFund` | «مشروعي الآن» (رصيدك)، المالية (فلوسك والرصيد)، الصناديق، مواعيد الدفع (رصيدك/يبقى بعدها)، ورقة المطابقة، اختيار الصندوق | كاش 892.750 + حساب 1.379.000 = 2.271.750 |
| ما لك (المستحقات المفتوحة) | `debtsSummary().forYou` (data) — كان «مشروعي الآن» يجمعه باليد فصار منها (هذه الرفعة)؛ والمؤشرات `holdings().receivables` بالمعادلة نفسها | «مشروعي الآن» (لك)، المالية (لك و«مين عليه لك») | 257.500 |
| ما عليك (الديون المفتوحة) | `debtsSummary().againstYou` (data) | المالية (عليك و«لمين عليك» وبطل «رصيدك») | 1.472.000 |
| بطل «رصيدك» في المالية | `cash + account + forYou − againstYou` (FinanceScreen ‏195) | المالية | 1.057.250 |
| مبيعات اليوم | `daySalesOf` (indicators/figures) | «مشروعي الآن» (بطاقة مبيعات اليوم)، «اسأل» (عند الخامس) | 12.500 |
| مصروف اليوم / ربح اليوم | `periodFigures(اليوم).expenses/.netProfit` | لوحة المؤشرات (الثالث) | 21.500 / ‎−9.000 |
| مبيعات الشهر / مصروفه / ربحه | `periodFigures(الشهر)` | لوحة المؤشرات (الثالث)؛ والبطاقة الأسبوعية «دخل/خرج» معنى آخر (أدناه) | 714.750 / 460.000 / 254.750 |
| دخل الأسبوع وخرجه | مجموع يدوي في WeekBalanceCard (كل داخل/خارج محفوظ بلا تحويلات) | المالية (بطاقة «هذا الأسبوع») | معنى مختلف عن «مبيعات/مصروف»: يشمل الإيداعات الشخصية والسلف والسحب — ليست بالمؤشرات؛ ملاحظة للمالك |

**اختلاف بالدليل (بند DIAGNOSIS 273):** «ما عليك» في لوحة المؤشرات (`holdings().whatYouOwe`) = الديون 1.472.000 **+ الدفعات المقدمة 275.750** = 1.747.750، فصافي القيمة فيها 781.500؛ وبطل «رصيدك» في المالية يطرح الديون وحده (1.472.000) فيظهر 1.057.250 — فرق 275.750 في يوم فيه دفعات مقدمة. أحدهما يخالف §8 أو مانج؛ القرار للمالك/الثالث ولم يُغيَّر رقم.
