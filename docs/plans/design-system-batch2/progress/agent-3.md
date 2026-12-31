# سجل الوكيل الثالث — جولة إصلاح المكتبة (31/12/2026)

المكوّنات: ObjectRow، OrderRow، AgendaList، MonthGrid، WeekStrip، DatePicker، DateLine، TimePicker، DurationPicker، DateQuickChips، PeriodSwitcher، ToolRow، Notification* و`notification-kit`، ContextBar، PageHeader، SidePanel، ErrorState، EmptyState، Toast، PhotoCrop، ProjectSwitcher، SlideName، LineItemRow.

المرجع: `coordinator/ROUND-FIX.md` القسمان 6 و7، وكل صف «عدّله» لمكوّناتي في `docs/design-system/lib-review/1` إلى `5`.

الحالات: `todo` لم تُبدأ · `doing` جارية · `on main` مرفوع إلى main (بـ`git ls-remote` وقياس) · `blocked` متوقفة وسببها مكتوب.

| # | المرحلة | البند | الحالة | الـcommit | ما تغيّر |
|---|---|---|---|---|---|
| 1 | أ | ObjectRow: المبلغ لا يختفي مع سطر نهاية طويل (R1/12) | on main | f11f590d1 | عمود النهاية بسقف 100% من الصف، وسطر الوقت يلتف فقط حين يبلغ أطول من الصف. 360/200%: المبلغ كان من ‎-268 إلى ‎-116 (خارج الشاشة) وصار من 49 إلى 201 على المحركين؛ وفي 320 كذلك. شاشات المحاكاة (7 شاشات على 360 وخط 100%) بلا فرق في القياس. |
| 2 | ب | ObjectRow: الصف الحالي بخلفية brand-selected-bg (البند 284) | on main | e9051c5e1 | `selected` يلوّن الصف كله بـrole-selected-bg والضغط بـrole-selected-pressed. القياس rgb(230,239,241) بلا استدارة على المحركين، كما في K03. |
| 3 | ب | ObjectRow: علامة 64 (البند 280) | on main | e9051c5e1 | صف العلامة 64 الواحدي يتوسط نصه على العلامة (المركزان 390 على 360 بخط 100% و200%). وزن العنوان 400 الاختياري لم يُنفَّذ: لا اسم له في المعجم 23.18. |
| 4 | ب | ObjectRow: خيار أيقونة في دائرة ملونة بثلاث نغمات (R3/4، و`design-kit/3-panel`) | todo | | |
| 5 | ب | ObjectRow: دائرة neutral من الخواص وشرح بلا قص (البند 276/5) | todo | | |
| 6 | ب | ObjectRow: حشوة صف 8 وعمود نص `flex: 1 1 0` لبحث الزائر (البند 276/10) | todo | | |
| 7 | ب | ObjectRow وOrderRow: خيار كثافة «تقويم» (البند 269) وحذف قاعدة الشاشة | todo | | |
| 8 | ب | ObjectRow: تعديلات لوحة الإدارة (`micro-admin/A/components`) | on main | e9051c5e1 | قاعدة مرور الفأرة حرفياً من `ObjectRow.patch` (أجهزة الفأرة وحدها، بلون الضغط). |
| 9 | ب | SidePanel: المحتوى المعتمد من ObjectRow وSurface بلا مكوّن جديد (R3/4، AUDIT 1) | todo | | |
| 10 | ب | SidePanel: صفحات الحساب (AUDIT 1، البندان 1 و2) | todo | | |
| 11 | ب | WeekStrip: السهما: اليمين التالي وبالذيل (R1/5) | todo | | |
| 12 | ب | WeekStrip: ارتفاع اليوم سواء كان عدداً أو نقاطاً (R4/6) | todo | | |
| 13 | ب | PeriodSwitcher: الفترة تُقرأ من بدايتها، وسطران عند الضيق (R2/5) | todo | | |
| 14 | ب | MonthGrid: أسماء الأيام لا تنكسر على خط 200% (R4/4) | todo | | |
| 15 | ب | DateQuickChips: الأيقونة فوق الخلفية، والسنة كاملة (R2/11) | todo | | |
| 16 | ب | ToolRow: زر التبديل لا يخرج من الشاشة (R2/15) | todo | | |
| 17 | ب | ProjectSwitcher: اسم المشروع بسطرين على الخط الكبير (R2/14) | todo | | |
| 18 | ب | NotificationRow: الوقت سطر واحد، والأزرار من Button والأساسي يساراً (R1/6، R3/9) | todo | | |
| 19 | ب | NotificationsPage: كلمة الرجوع «رجوع»، وزر التنبيه من Button (R1/7) | todo | | |
| 20 | ب | الجرس: `NotificationsButton` بشكل D9، والشريط العلوي يستعمله في موضعه وحجمه، والعدد لا يغطي الشعار على 200% | todo | | |
| 21 | ج | ErrorState: أيقونة الاتصال لا القفل (R1/14) | todo | | |
| 22 | ج | DateLine وLineItemRow معطّلان: شكل TextField الرمادي وبلا تكرار (R2/18) | todo | | |
| 23 | ج | TimePicker وDatePicker: أيقونة سطر الخطأ (R2/19) | todo | | |
| 24 | ج | ContextBar: الشكل القديم بلا مربع بحث (R2/20) | todo | | |
| 25 | ج | DatePicker: تعديلات لوحة الإدارة | todo | | |
| 26 | ج | سطر اليوم الهادئ من `micro-r7/2/07-today-tomorrow` | todo | | |
| 27 | ج | MonthGrid: عينة المربعات بيضاء كما في المعتمد (R4/4) | todo | | |
| 28 | ج | AgendaList: عينة المختبر بالعنوان الحالي وبأسماء أيام صحيحة (R4) | todo | | |
| 29 | ج | المختبر: عنوان الجرس «بلا نقطة» وعليه نقطة (R1/18) | todo | | |
| 30 | ج | المختبر: صف السوق في ToolRow (الإشارة المرجعية)، وصف التقويم (السهما) (R2) | todo | | |
| 31 | ج | المختبر: سهم الرجوع القديم في ContextBar وPageHeader (R2) | todo | | |
| 32 | ج | المختبر: إطار SidePanel بعرض الهاتف (R2) | todo | | |
| 33 | ج | المختبر: تاريخ بصيغة برمجية تحت عينتي PeriodSwitcher وWeekStrip (R2) | todo | | |
| 34 | ج | القيم المكتوبة باليد في VALUES.csv: NotificationsPage وNotificationRow وPhotoCrop وغيرها من مكوّناتي | todo | | |
| 35 | ج | «قديم» أو «غير مستعمل»: DayTimeline وOrderCard وNotificationCenter و`AgendaList headerFormat="legacy"` (القسم 5) | todo | | |
| 36 | ج | `notification-kit` وPhotoCrop: العينة بالشكل المعتمد وكل حالة تنطبق | todo | | |
| 37 | ج | البنود المسجّلة لي في DIAGNOSIS (277 وغيرها) | todo | | |
