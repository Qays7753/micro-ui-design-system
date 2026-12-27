#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""batch2-sim-source.py — دفعة الكلمات 2: مصادر المحاكاة (غير الاختبارات).
كل استبدال موضعي مُعدود. لا يُمس: whatsNew القديم، وأسماء بيانات Zman
Greens، وشاشات start (ملك الثاني)، وقيد المراجعة (إعلان/سائق — قرار
المالك: تبقى)، وحساب المستخدم، وحساب الأسعار في الأدوات، والتسليم
بنطاق التوصيل."""
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]

SKIP = []
def sub(path, old, new, count=1):
    p = REPO / path
    s = p.read_text(encoding='utf-8')
    n = s.count(old)
    if n == 0 and s.count(new) >= count:
        SKIP.append(path); return          # مطبق سلفاً
    assert n == count, f"{path}: {old[:55]!r} found {n}, expected {count}"
    p.write_text(s.replace(old, new), encoding='utf-8')

S = 'ds/sim/src/'

# ── App.tsx: لا يوجد إنترنت ──

# ── AccountPanel/Settings: اختر من الصور، نزّل، عن ──
sub(S+'screens/AccountPanel.tsx', 'label="اختر من الهاتف"', 'label="اختر من الصور"')
sub(S+'screens/settings/SettingsScreens.tsx', 'label="اختر من الهاتف"', 'label="اختر من الصور"')
sub(S+'screens/settings/SettingsScreens.tsx', 'label="ثبّت مايكرو على هاتفك"', 'label="نزّل مايكرو على هاتفك"', 2)
sub(S+'screens/settings/SettingsScreens.tsx', '<Section label="حول مايكرو" data-section-kind="data">', '<Section label="عن مايكرو" data-section-kind="data">')
sub(S+'screens/driver/DriverApplyScreens.tsx', "{draft.photo ? 'الصورة مرفوعة' : 'اختر من الهاتف'}",
    "{draft.photo ? 'الصورة مرفوعة' : 'اختر من الصور'}")

# ── K09: الإشعارات تعمل (قرار المالك: تعمل/متوقفة) ──
sub(S+'screens/common/CommonScreens.tsx', 'وتأكد أن الإشعارات مفعّلة.', 'وتأكد أن الإشعارات تعمل.')
sub(S+'screens/common/CommonScreens.tsx', 'إن كانت مفعّلة ولم يصل الإشعار، فالمتصفح قد يؤخرها — حاول مرة أخرى الآن.',
    'إن كانت تعمل ولم يصل الإشعار، فالمتصفح قد يؤخرها — حاول مرة أخرى الآن.')

# ── Sheets.tsx: تسجيلك ناقص ──
sub(S+'screens/Sheets.tsx', '<StatusBadge tone="waiting" label="بيانات غير مكتملة" />',
    '<StatusBadge tone="waiting" label="تسجيلك ناقص" />')

# ── وثائق → أوراق (سياق مراجعة أوراق السائق — قرار المالك) ──
sub(S+'screens/driver/DriverApplyScreens.tsx', "'وثائقك',", "'أوراقك',", 1)
sub(S+'screens/driver/DriverApplyScreens.tsx', 'نراجع معلوماتك ووثائقك، ونتصل بك على هاتفك.',
    'نراجع معلوماتك وأوراقك، ونتصل بك على هاتفك.')
sub(S+'screens/driver/DriverApplyScreens.tsx', "{ label: 'وثائقك', value:", "{ label: 'أوراقك', value:")
sub(S+'screens/driver/DriverScreens.tsx', '<Section label="الوثائق">', '<Section label="الأوراق">')
sub(S+'screens/owner/DriverFileScreen.tsx', '<Section label="الوثائق">', '<Section label="الأوراق">')
sub(S+'screens/reviewer/AdminScreens.tsx', "'الوثائق غير واضحة'", "'الأوراق غير واضحة'")
sub(S+'screens/reviewer/AdminScreens.tsx', '<Section label="الوثائق">', '<Section label="الأوراق">')
sub(S+'screens/reviewer/AdminScreens.tsx', "allAccepted ? 'كل الوثائق مقبولة.' : 'افحص كل وثائقه وقبلها قبل قبول السائق.'",
    "allAccepted ? 'كل الأوراق مقبولة.' : 'افحص كل أوراقه وقبلها قبل قبول السائق.'")
sub(S+'screens/reviewer/AdminTasks.tsx', 'label="الوثائق"', 'label="الأوراق"')
sub(S+'screens/reviewer/AdminTasks.tsx', 'label="فلتر حالة الوثائق"', 'label="فلتر حالة الأوراق"')
sub(S+'screens/reviewer/AdminTasks.tsx', '<EmptyState label="لا وثائق في هذا الفلتر." />', '<EmptyState label="لا أوراق في هذا الفلتر." />')
sub(S+'screens/reviewer/DeliveryAdminScreen.tsx', "name: 'الوثائق',", "name: 'الأوراق',")

# ── DashboardScreen/IndicatorPages: أرقام مشروعك ──
sub(S+'screens/indicators/DashboardScreen.tsx', 'title="لوحة المؤشرات"', 'title="أرقام مشروعك"')
sub(S+'screens/indicators/DashboardScreen.tsx', 'label="سجّل أول عملية بيع، وستظهر مؤشراتك هنا"',
    'label="سجّل أول عملية بيع، وستظهر أرقامك هنا"')
sub(S+'screens/indicators/DashboardScreen.tsx', 'title="صافي قيمة المشروع"', 'title="قيمة مشروعك"', 2)
sub(S+'screens/indicators/DashboardScreen.tsx', "label={f.netProfit < 0 ? 'خسارتك' : 'صافي ربحك'}",
    "label={f.netProfit < 0 ? 'خسارتك' : 'ربحك'}")
sub(S+'screens/indicators/DashboardScreen.tsx', 'لا توجد بيانات لهذه الفترة', 'لا شيء مسجّل في هذه الفترة')
sub(S+'screens/indicators/DashboardScreen.tsx', '<span>بيانات غير مكتملة</span>', '<span>تسجيلك ناقص</span>')
sub(S+'screens/indicators/DashboardScreen.tsx', 'title="الأعلى ربحاً"', 'title="الأكثر ربحاً"', 2)
sub(S+'screens/indicators/DashboardScreen.tsx', 'title="الأعلى مبيعاً"', 'title="الأكثر مبيعاً"')
sub(S+'screens/indicators/DashboardScreen.tsx', "label: 'قائمة الدخل',", "label: 'كيف حُسب ربحك',")
sub(S+'screens/indicators/DashboardScreen.tsx', 'label="قائمة الدخل"', 'label="كيف حُسب ربحك"')
# جملة صافي القيمة غير المعروف
sub(S+'screens/indicators/DashboardScreen.tsx',
    "? ['إذا حصّلت مستحقاتك وسددت التزاماتك، صافي قيمة المشروع غير معروف حتى المطابقة']",
    "? ['إذا حصّلت مستحقاتك وسددت التزاماتك، قيمة مشروعك غير معروف. راجع فلوسك']")
sub(S+'screens/indicators/DashboardScreen.tsx',
    "'إذا حصّلت مستحقاتك وسددت التزاماتك، صافي قيمة المشروع '",
    "'إذا حصّلت مستحقاتك وسددت التزاماتك، قيمة مشروعك '")
sub(S+'screens/indicators/DashboardScreen.tsx',
    "? ['إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك غير معروف حتى المطابقة']",
    "? ['إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك غير معروف. راجع فلوسك']")
sub(S+'screens/indicators/IndicatorPages.tsx', "?? 'لوحة المؤشرات'", "?? 'أرقام مشروعك'")
sub(S+'screens/indicators/IndicatorPages.tsx', "label: 'المرتجعات والخصومات'", "label: 'المرجّع والخصم'")
sub(S+'screens/indicators/IndicatorPages.tsx', "label: 'لا توجد بيانات لهذه الفترة'", "label: 'لا شيء مسجّل في هذه الفترة'")
sub(S+'screens/indicators/IndicatorPages.tsx', 'title="قائمة الدخل"', 'title="كيف حُسب ربحك"')
sub(S+'screens/indicators/IndicatorPages.tsx', '<span>بيانات غير مكتملة</span>', '<span>تسجيلك ناقص</span>')
sub(S+'screens/indicators/IndicatorPages.tsx', 'title="المركز المالي"', 'title="ما لك وما عليك"')
sub(S+'screens/indicators/IndicatorPages.tsx', "label: 'صافي قيمة المشروع',", "label: 'قيمة مشروعك',", 3)
sub(S+'screens/indicators/IndicatorPages.tsx', 'label="مصادر صافي القيمة"', 'label="من أين جاءت قيمة مشروعك"')
sub(S+'screens/indicators/IndicatorPages.tsx', 'title="مصادر صافي القيمة"', 'title="من أين جاءت قيمة مشروعك"')

# ── TodayScreen ──
sub(S+'screens/owner/TodayScreen.tsx', "scheduled: { label: 'مجدول', tone: 'info' },", "scheduled: { label: 'قادم', tone: 'info' },")
sub(S+'screens/owner/TodayScreen.tsx', "srLabel: 'لوحة المؤشرات',", "srLabel: 'أرقام مشروعك',")
sub(S+'screens/owner/TodayScreen.tsx', "{ label: 'بيانات غير مكتملة', tone: 'waiting' as const }", "{ label: 'تسجيلك ناقص', tone: 'waiting' as const }")
sub(S+'screens/owner/TodayScreen.tsx', "status={{ label: 'مجدول', tone: 'info' }}", "status={{ label: 'قادم', tone: 'info' }}", 2)

# ── FinanceScreen: فلوس لك تأخرت ──
sub(S+'screens/owner/FinanceScreen.tsx', 'label="المستحقات المتأخرة"', 'label="فلوس لك تأخرت"')

# ── OrderPage ──
sub(S+'screens/owner/forms/OrderPage.tsx', "scheduled: { tone: 'neutral', word: 'مجدول' },", "scheduled: { tone: 'neutral', word: 'قادم' },")
sub(S+'screens/owner/forms/OrderPage.tsx', 'ويعود الطلب «مجدولاً»', 'ويعود الطلب «قادماً»')
sub(S+'screens/owner/forms/OrderPage.tsx', 'label="مستحق للعميل"', 'label="مستحق للزبون"')

# ── CollectPayForm: دين قديم ──
sub(S+'screens/owner/forms/CollectPayForm.tsx', "label={direction === 'collect' ? 'مستحق سابق' : 'التزام سابق'}",
    "label={direction === 'collect' ? 'دين قديم لك' : 'دين قديم عليك'}")
sub(S+'screens/owner/forms/shared.tsx', 'اختر «مستحق سابق» إذا كان من قبل', 'اختر «دين قديم لك» إذا كان من قبل')

# ── ReturnSheet/SaleOrderForm/BookingScreens: زبون ──
sub(S+'screens/owner/forms/ReturnSheet.tsx', 'المتبقي على العميل', 'المتبقي على الزبون')
sub(S+'screens/owner/forms/SaleOrderForm.tsx', 'label="اسم العميل"', 'label="اسم الزبون"', 2)
sub(S+'screens/owner/forms/SaleOrderForm.tsx', "?? 'نقد'", "?? 'الكاش'")
sub(S+'screens/driver/DriverBookingScreen.tsx', "'توصيل لعميل'", "'توصيل لزبون'")
sub(S+'screens/driver/DriverBookingScreen.tsx', 'لا تسلّم الغرض إن لم يدفع العميل المبلغ كاملًا',
    'لا تسلّم الغرض إن لم يدفع الزبون المبلغ كاملًا')
sub(S+'screens/driver/DriverSheets.tsx', "'العميل لم يرد'", "'الزبون لم يرد'")
sub(S+'screens/driver/DriverSheets.tsx', "'رفض العميل الاستلام'", "'رفض الزبون الاستلام'")
sub(S+'screens/driver/DriverSheets.tsx', "'لم يدفع العميل المبلغ'", "'لم يدفع الزبون المبلغ'")
sub(S+'screens/driver/DriverSheets.tsx', "'دفع العميل للمشروع مباشرة'", "'دفع الزبون للمشروع مباشرة'")
sub(S+'screens/owner/BookingDetailScreen.tsx', "'توصيل لعميل'", "'توصيل لزبون'")
sub(S+'screens/owner/BookingFormScreen.tsx', "'توصيل لعميل'", "'توصيل لزبون'", 2)
sub(S+'screens/owner/BookingFormScreen.tsx', "toCustomer: 'من مشروعك إلى عميل.',", "toCustomer: 'من مشروعك إلى زبون.',")
sub(S+'screens/owner/BookingFormScreen.tsx', 'معلومات العميل معبّأة', 'معلومات الزبون معبّأة')
sub(S+'screens/owner/BookingFormScreen.tsx', 'label="يستلم السائق مبلغًا من العميل"', 'label="يستلم السائق مبلغًا من الزبون"')
sub(S+'screens/owner/BookingFormScreen.tsx', 'لا يسلّم السائق الغرض إن لم يدفع العميل المبلغ كاملًا',
    'لا يسلّم السائق الغرض إن لم يدفع الزبون المبلغ كاملًا')

# ── OwnerDecisionSheets: زبون ──
sub(S+'screens/owner/OwnerDecisionSheets.tsx', "'ألغى العميل الطلب'", "'ألغى الزبون الطلب'")
sub(S+'screens/owner/OwnerDecisionSheets.tsx', "'قال العميل إنه لم يستلم'", "'قال الزبون إنه لم يستلم'")
sub(S+'screens/owner/OwnerDecisionSheets.tsx', 'سجّل هذا إن أكّد لك العميل أنه استلم.', 'سجّل هذا إن أكّد لك الزبون أنه استلم.')
sub(S+'screens/owner/OwnerDecisionSheets.tsx', '<AmountField label="كم دفع العميل؟"', '<AmountField label="كم دفع الزبون؟"')

# ── عناوين الشاشات في map.ts (أسماء معروضة في واجهة التنقل) ──
sub(S+'screens/map.ts', "name: 'لوحة المؤشرات',", "name: 'أرقام مشروعك',")
sub(S+'screens/map.ts', "name: 'قائمة الدخل',", "name: 'كيف حُسب ربحك',")
sub(S+'screens/map.ts', "name: 'المركز المالي',", "name: 'ما لك وما عليك',", 1)
sub(S+'screens/map.ts', "name: 'مصادر صافي القيمة',", "name: 'من أين جاءت قيمة مشروعك',")

# ── MotionLab: ربحك ──
sub(S+'motion/lab/MotionLab.tsx', "sentence={['صافي ربحك ', { money: 312 }, ' د']}", "sentence={['ربحك ', { money: 312 }, ' د']}")

# ── ask/answers ──
sub(S+'ask/answers.ts', "if (n === 1) return 'عميل واحد';", "if (n === 1) return 'زبون واحد';")
sub(S+'ask/answers.ts', "if (n === 2) return 'عميلين';", "if (n === 2) return 'زبونين';")
sub(S+'ask/answers.ts', "headers: ['الوقت', 'العميل', 'الطلب']", "headers: ['الوقت', 'الزبون', 'الطلب']")
sub(S+'ask/answers.ts', "headers: ['العميل', 'المدفوع']", "headers: ['الزبون', 'المدفوع']")
sub(S+'ask/answers.ts', "question: 'مين أكثر عميل دفع هالشهر؟',", "question: 'مين أكثر زبون دفع هالشهر؟',")
sub(S+'ask/answers.ts', "keys: ['اكثر', 'عميل'],", "keys: ['اكثر', 'زبون'],")
sub(S+'ask/answers.ts', "scheduled: 'مجدول',", "scheduled: 'قادم',")
sub(S+'ask/answers.ts', "deliveredUnpaid: 'مُسلّم – بانتظار الدفع',", "deliveredUnpaid: 'بانتظار الدفع',")
sub(S+'ask/journey.ts', "rowParty: 'العميل',", "rowParty: 'الزبون',")

# ── data ──
sub(S+'data/index.ts', "priorReceivable: 'مستحق سابق',", "priorReceivable: 'دين قديم لك',", 2)
sub(S+'data/index.ts', "priorPayable: 'التزام سابق',", "priorPayable: 'دين قديم عليك',", 2)
sub(S+'data/index.ts', "reason: 'المستحقات المتأخرة'", "reason: 'فلوس لك تأخرت'")
sub(S+'data/index.ts', "reason: 'بيانات غير مكتملة'", "reason: 'تسجيلك ناقص'")
sub(S+'data/index.ts', "reason: 'طلبات بانتظار التحصيل'", "reason: 'طلبات بقيت لك'")
sub(S+'data/index.ts', "reconcile: 'المطابقة',", "reconcile: 'راجع فلوسك',")
sub(S+'data/index.ts', "customerRefund: 'رد لعميل',", "customerRefund: 'رد لزبون',")
sub(S+'data/bookings.ts', 'العميل غير موجود في العنوان ورقمه لا يرد', 'الزبون غير موجود في العنوان ورقمه لا يرد', 1)
sub(S+'data/bookings.ts', 'والعميل مسافر', 'والزبون مسافر', 1)
sub(S+'data/bookings.ts', 'إن استلم العميل الغرض، أكّد وصوله', 'إن استلم الزبون الغرض، أكّد وصوله')
sub(S+'data/marketCategories.ts', "short: 'أقمشة وخياطة'", "short: 'الأقمشة'")
sub(S+'data/marketCategories.ts', "short: 'معدات مطاعم'", "short: 'المطاعم'")
sub(S+'data/marketCategories.ts', "short: 'تجهيز متاجر'", "short: 'المتاجر'")

# ── state ──
sub(S+'state/recon.ts', "note: diff > 0 ? 'زيادة غير مفسَّرة' : 'نقص غير مفسَّر',",
    "note: diff > 0 ? 'زيادة لم نعرف سببها' : 'نقص لم نعرف سببه',")
sub(S+'state/ownerForms.ts', "note: input.note || 'تحصيل مستحق سابق'", "note: input.note || 'تحصيل دين قديم لك'")
sub(S+'state/ownerForms.ts', "note: input.note || 'سداد التزام سابق'", "note: input.note || 'سداد دين قديم عليك'")

# ── tasks ──
sub(S+'tasks/tasks.ts', 'دخلت حساب من سلمى الحوراني', 'دخلت الحساب من سلمى الحوراني')
sub(S+'tasks/tasks.ts', "'الصندوق: حساب'", "'الصندوق: الحساب'")
sub(S+'tasks/tasks.ts', 'sentence: \'أخفِ المبالغ قبل أن يراها العميل\'', 'sentence: \'أخفِ المبالغ قبل أن يراها الزبون\'')

# ── ReconSheet: راجع فلوسك ──
sub(S+'screens/owner/ReconSheet.tsx', 'label="المطابقة"', 'label="راجع فلوسك"', 6)
sub(S+'screens/owner/ReconSheet.tsx', "caption={lines.length > 0 ? `اكتملت المطابقة. ${lines.join(' ')}` : 'اكتملت المطابقة'}",
    "caption={lines.length > 0 ? `فلوسك مطابقة. ${lines.join(' ')}` : 'فلوسك مطابقة'}")
sub(S+'screens/owner/ReconSheet.tsx', 'caption="اكتملت المطابقة"', 'caption="فلوسك مطابقة"')
sub(S+'screens/owner/ReconSheet.tsx', 'غير معروف حتى المطابقة. أدخل الموجود في الصناديق.',
    'غير معروف. راجع فلوسك. أدخل الموجود في الصناديق.')

# ── texts.ts ──
sub(S+'texts.ts', "indicators: 'لوحة المؤشرات',", "indicators: 'أرقام مشروعك',")
sub(S+'texts.ts', "incomeList: 'قائمة الدخل',", "incomeList: 'كيف حُسب ربحك',")
sub(S+'texts.ts', "financialPosition: 'المركز المالي',", "financialPosition: 'ما لك وما عليك',")
sub(S+'texts.ts', "netWorthSources: 'مصادر صافي القيمة',", "netWorthSources: 'من أين جاءت قيمة مشروعك',")
sub(S+'texts.ts', "adminDocs: 'الوثائق',", "adminDocs: 'الأوراق',")
sub(S+'texts.ts', "overdueReceivables: 'المستحقات المتأخرة',", "overdueReceivables: 'فلوس لك تأخرت',")
sub(S+'texts.ts', "overdueReceivable: 'المستحقات المتأخرة',", "overdueReceivable: 'فلوس لك تأخرت',")
sub(S+'texts.ts', "payables: (amount: string) => `الالتزامات عليك ${amount}\\u00A0د`,", "payables: (amount: string) => `عليك ${amount}\\u00A0د`,")
sub(S+'texts.ts', "negativeBanner: 'أصبح رصيدك بالسالب، قد تكون هناك عملية غير مسجّلة',",
    "negativeBanner: 'رصيدك تحت الصفر. ربما نسيت تسجيل شيء.',")
sub(S+'texts.ts', "incomplete: 'بيانات غير مكتملة',", "incomplete: 'تسجيلك ناقص',")
sub(S+'texts.ts', "deliveredUnpaid: 'طلبات بانتظار التحصيل',", "deliveredUnpaid: 'طلبات بقيت لك',")
sub(S+'texts.ts', "startRecon: 'ابدأ المطابقة',", "startRecon: 'ابدأ المراجعة',")

# ── SimPanel/م market نقداً ──
sub(S+'shell/SimPanel.tsx', 'label="افتتاحي غير معروف (النقد)"', 'label="افتتاحي غير معروف (الكاش)"')
sub(S+'screens/market/marketParts.tsx', "payments: { cash: 'نقداً', cliq: 'CliQ أو تحويل', credit: 'آجل', cheque: 'شيكات' },",
    "payments: { cash: 'كاش', cliq: 'CliQ أو تحويل', credit: 'آجل', cheque: 'شيكات' },")

print('sim sources: ALL APPLIED; already-applied files:', sorted(set(SKIP)))
