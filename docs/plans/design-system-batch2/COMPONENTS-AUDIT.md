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
