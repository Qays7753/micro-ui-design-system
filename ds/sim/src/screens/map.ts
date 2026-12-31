/**
 * The §5.1 screen map as DATA: every screen with its name, its pattern, its
 * ordered components, its data source and its actions. A part may carry
 * `roles` when it renders for some roles only (the guest's shell).
 *
 * التركيب النهائي (0.4.0): كل الأجزاء أدناه صارت مكوّنات المكتبة
 * الحقيقية المركّبة في المحاكاة — بلا علامة «يُركَّب لاحقًا» في أي
 * شاشة (الباقي في الأوراق لا الشاشات: AskDraftCard وrecon-flow فقط).
 */
import type { Screen } from '../state/types';
import type { SimRole } from '../data/types';

export interface ScreenPart {
  component: string;
  /** محفوظة للسجل: علمُ الجزء غير المبني (لا شيء اليوم — التركيب النهائي). */
  later?: boolean;
  note?: string;
  /** Renders for these roles only (e.g. the guest's shell around السوق). */
  roles?: readonly SimRole[];
}

export interface ScreenSpec {
  key: Screen;
  name: string;
  roles: readonly SimRole[];
  pattern: string;
  parts: readonly ScreenPart[];
}

export const SCREEN_SPECS: readonly ScreenSpec[] = [
  // ── الإعدادات (ACCOUNT-PANEL-1.0 §6 — جولة 2026-12-06) ────────────────
  // ── «منتجاتي» (الكونسبت §9 — P-22/P-23/P-24، 0.19.0) ──────────────────
  {
    key: 'products',
    name: 'منتجاتي',
    roles: ['owner'],
    pattern: 'P-22',
    parts: [
      { component: 'ContextBarShell', note: 'شاشة فرعية بسهم رجوع من الطلبات + زر «إضافة منتج» (a.add_product)' },
      { component: 'Section', note: '«منتجاتي» بصفوف ObjectRow: الاسم والوحدة وسطر «سعر البيع للوحدة · تكلفة الوحدة» أو «غير معروفة» (G-03)' },
      { component: 'Disclosure', note: '«المنتجات المؤرشفة» مطوي في الآخر، صفوفه بوسم «مؤرشفة»' },
      { component: 'EmptyState', note: 'فارغة: e.empty_products + زر «إضافة منتج» — لا فلوس ولا صناديق هنا (§9)' },
      { component: 'Button(text)', note: '«احسب التكلفة والسعر» آخر القائمة يفتح الأداة 1 (قرار المالك — لا نقل بيانات)' },
      { component: 'ProductEditorSheet', note: 'P-23 محرر Sheet size=full: الاسم/الوحدة/السعر/المكونات بتكلفتها وتكلفة الوحدة حية، وحفظ R-17 لا يمسّ طلباً سابقاً (INV-7)، وأرشفة بتأكيد P-24' },
    ],
  },
  {
    key: 'settingsProject',
    name: 'إعدادات المشروع',
    roles: ['owner', 'supplier'],
    pattern: 'P-11',
    parts: [
      { component: 'PageHeader', note: '«إعدادات المشروع» + زر رجوع (شاشة كاملة ح08)' },
      { component: 'NameField', note: '«اسم المشروع» إلزامي — الخطأ «أدخل الاسم» (E-NAME-REQUIRED)' },
      { component: 'EntityMark lg', note: '«شعار المشروع» بsrc + ورقة الإضافة نفسها' },
      { component: 'ActionBar + SaveState', note: '«حفظ» عند تغيير — دورة ح40 (SaveButton)' },
      { component: '—', note: 'الدخول مؤقتًا من ورقة ProjectSwitcher (اللوحة تنتظر أ16 — لا تُقلَّد)' },
    ],
  },
  {
    key: 'settingsApp',
    name: 'إعدادات التطبيق',
    roles: ['owner', 'driver', 'supplier', 'reviewer'],
    pattern: 'ACCOUNT-PANEL §6',
    parts: [
      { component: 'PageHeader', note: '«إعدادات التطبيق» + زر رجوع' },
      { component: 'ObjectRow + Toast', note: '«الإشعارات»: الحالة + «جرّب الإشعار» (G-05) — لا Toggle لما يملكه النظام' },
      { component: 'ObjectRow', note: '«ثبّت Micro» لغير المثبّت فقط — ورقة الخطوات' },
      { component: 'Toggle', note: '«ابدأ والمبالغ مخفية» يقرأ ويكتب الحالة المحفوظة' },
      { component: 'ObjectRow', note: '«حول Micro»: الإصدار وشروط الاستخدام وسياسة الخصوصية' },
    ],
  },
  {
    key: 'settingsAccount',
    name: 'إعدادات الحساب',
    roles: ['owner', 'driver', 'supplier', 'reviewer'],
    pattern: 'ACCOUNT-PANEL §6',
    parts: [
      { component: 'PageHeader', note: '«إعدادات الحساب» + زر رجوع' },
      { component: 'EntityMark lg + Sheet', note: '«الصورة» — ورقة الإضافة نفسها' },
      { component: 'NameField في ورقة', note: '«الاسم» — حقل واحد في ورقة (ر-27)' },
      { component: 'ObjectRow', note: '«رقم الهاتف» للقراءة + «غيّر الرقم»، «طريقة الدخول» Google للقراءة' },
      { component: 'Button danger + ConfirmSheet ×2', note: '«احذف الحساب» بخطوتين — معطَّل للسائق عنده تسليم معلّق مع السبب' },
    ],
  },
  // ── المالك ────────────────────────────────────────────────────────────
  {
    key: 'today',
    name: 'مشروع اليوم',
    roles: ['owner'],
    pattern: '10.2 (1)',
    parts: [
      { component: 'PageHeader', note: '«مشروع اليوم» + التاريخ «الجمعة 27/11/2026» caption' },
      { component: 'OrderCard', note: 'قسم «الآن»: أقرب عنصر بعد ساعة الجهاز اليوم، وتختفي إن لم يوجد' },
      { component: 'OrderCard', note: 'قسم «يتطلب إجراءً»: حتى 3 بترتيب §5.1 الثابت + «الكل»' },
      { component: 'QuoteCard', note: '«يتطلب إجراءً» عرض سعر ساري من السائق — بقبول القائمة الثانوي §4.2-2 (عيب جولة التصليح 7هـ: بلا رمز ت1 الداخلي)' },
      { component: 'DebtCard', note: '«يتطلب إجراءً» د2: دين متأخر' },
      { component: 'QuickActions', note: 'C-07/ر-13: شريط ثابت أسفل الشاشة (بقرار المالك 2026-12-05)' },
      { component: '—', note: 'البلاطات الأربع حُذفت (قرار المالك ق2)، والترتيب بالقرار 75 (اقتراح المرجع #1): ما ينتظر قراراً قبل ما يُقرأ — يتطلب إجراءً والمتأخرة ثم رصيدك ثم اليوم والغد' },
      { component: 'MetricSmall ×2', note: 'قسم «رصيدك» (75 ج.1): خليتا P3 — في الصناديق (الإجمالي وعدد الصناديق) ولك وعليك (المستحقات وعدّ المتأخر) — أسطر العدّ تفتح المالية' },
      { component: 'OrderRow', note: 'قسم «طلبات اليوم والغد» (75 ج.2): سطح واحد بعنواني «اليوم» (تراكوتا — القرار 21) و«غداً»، حتى 3 لكل يوم + «الكل» ← الطلبات' },
    ],
  },
  {
    key: 'finance',
    name: 'المالية',
    roles: ['owner'],
    pattern: 'م1 §2.7',
    parts: [
      { component: 'PageHeader', note: '«المالية» — بلا زر عملية (ملاحظات المالك 0.3.14: الأزرار السريعة هنا فقط، و«عملية جديدة» في الحركات)' },
      { component: 'HeroSurface', note: '«في الصناديق الآن» 595.500 د + الفرق + «من 21 حركة» + الخط الصغير' },
      { component: 'PeriodSwitcher', note: 'أسبوع' },
      { component: 'Surface + رسم 8.1', note: 'الداخل لكل يوم (الأحد 22 → الجمعة 27)' },
      { component: 'ObjectRow', note: 'قسم «يتطلب إجراءً»: المسودة (طباعة) — الصف مكوّن حقيقي' },
      { component: 'DebtCard', note: 'قسم «يتطلب إجراءً»: الديون المتأخرة (د2)' },
      { component: 'Tile', note: 'قسم «الصناديق» (75ج ثم قرار المالك 24/12/2026): شبكة 2× — النقد والحساب («تحويل» فعل) بأرباعية amount-row والسالب بلون المشكلة' },
      { component: 'MovementRow', note: 'قسم «الحركات»: حركات الفترة حتى 5 + «الكل» ← شاشة الحركات (سطح قائمة — الفاصل 75أ)' },
      { component: 'TransferRow', note: 'قسم «الحركات»: التحويل ح21' },
      { component: 'MetricSmall ×2', note: 'قسم «المستحقات والالتزامات» (75 أ.2): خليتا P3 — لك 82.500 د وعليك 1,472 د بأعدادهما' },
      { component: 'BalanceRow', note: 'قسم «لك» (75 أ.2): صفوف الأطراف في سطح قائمة واحد — د1 ود2 ود5، والدفع الجزئي بنصه (أ.3)' },
      { component: 'BalanceRow', note: 'قسم «عليك» (75 أ.2): صفوف الأطراف في سطح قائمة واحد — د3 ود6 ود7 ود8' },
    ],
  },
  {
    key: 'movements',
    name: 'الحركات',
    roles: ['owner'],
    pattern: '10.2 (3)',
    parts: [
      { component: 'PageHeader', note: '«الحركات» + زر رجوع ← المالية' },
      { component: 'SearchField', note: 'بحث الحركات' },
      { component: 'FilterChips', note: 'وارد / صادر / تحويل' },
      { component: 'Section ×المدة', note: 'أقسام زمنية بعناوين مثبتة مع المجاميع' },
      { component: 'MovementRow', note: 'كل الحركات المحفوظة' },
      { component: 'TransferRow', note: 'التحويلات' },
    ],
  },
  {
    key: 'orders',
    name: 'الطلبات',
    roles: ['owner'],
    pattern: '2.2.5',
    parts: [
      // بند 1 (ملاحظات المالك 0.3.14): «القائمة» و«التقويم» طريقتا عرض لنفس
      // الشاشة لا شاشتان — العنوان والمبدّل وشريط التبويبات ثابتة عبر
      // الطريقتين، والمحتوى تحت المبدّل يتبدل بتلاشٍ (ح10 بلا انزياح).
      { component: 'PageHeader', note: '«الطلبات» + «طلب جديد» (أساسي مضغوط) — ثابتة عبر طريقتي العرض' },
      { component: 'SegmentedControl', note: '«القائمة» / «التقويم» — ثابت عبر طريقتي العرض' },
      { component: 'FilterChips', note: 'الحالات (القائمة)' },
      { component: 'OrderCard', note: '«يتطلب إجراءً»: يتطلب مراجعة ← جاهز ← تم التسليم ← مسودة' },
      { component: 'ObjectRow', note: '«الجارية»: صفوف بعلامة العميل والمحتوى والموعد والشارة' },
      { component: 'Disclosure', note: '«السجل»: تمت التسوية وملغى' },
      // طريقة عرض «التقويم» (نفس الشاشة تحت المبدّل):
      { component: 'PeriodSwitcher', note: 'التقويم: أسبوع 22/11 – 28/11' },
      { component: 'WeekStrip', note: 'التقويم: الأسبوع بنقاط عنصره (الخميس 1، الجمعة 2، السبت 2)' },
      { component: 'DayTimeline', note: 'التقويم: يوم فيه موعد بمدة (28/11 طلب 1192: 10:00 ص · 30 دقيقة)' },
      { component: 'AgendaList', note: 'التقويم: بقية الأيام' },
    ],
  },
  {
    key: 'delivery',
    name: 'التوصيل',
    roles: ['owner'],
    pattern: 'م1 §4.10',
    parts: [
      { component: 'PageHeader', note: '«التوصيل» + «اطلب توصيلاً» (أساسي مضغوط)' },
      { component: 'DeliveryRequestCard', note: 'قسم «يتطلب إجراءً»: ت1 (عرض سارٍ 3 د ينتهي بعد ساعتين)' },
      { component: 'DriverJobCard', note: 'قسم «الجارية»: ت3 قيد التنفيذ' },
      { component: 'Disclosure', note: '«السجل»: ت2 تمّ' },
    ],
  },
  // ── السائق ─────────────────────────────────────────────────────────────
  {
    key: 'driverOrders',
    name: 'التوصيل — الطلبات',
    roles: ['driver'],
    pattern: 'م1 §4.10',
    parts: [
      { component: 'PageHeader', note: '«التوصيل»' },
      { component: 'SegmentedControl', note: '«الطلبات» / «مهامي»' },
      { component: 'DriverJobCard', note: 'ت4 (بانتظار عرضه) وت1 (عرضه بانتظار المالك: «بانتظار قرار المالك»)' },
    ],
  },
  {
    key: 'myJobs',
    name: 'التوصيل — مهامي',
    roles: ['driver'],
    pattern: 'م1 §4.10',
    parts: [
      { component: 'PageHeader', note: '«التوصيل»' },
      { component: 'SegmentedControl', note: '«الطلبات» / «مهامي»' },
      { component: 'DriverJobCard', note: 'ت3 قيد التنفيذ (الإثبات المطلوب: صورة)' },
      { component: 'Disclosure', note: '«السجل»: ت2 تمّ' },
    ],
  },
  // ── المورد ─────────────────────────────────────────────────────────────
  {
    key: 'myListings',
    name: 'إعلاناتي',
    roles: ['supplier'],
    pattern: 'م1 §5.8 + قاموس السوق (القرار 32)',
    parts: [
      { component: 'PageHeader', note: '«إعلاناتي» (بلا زر — الفعل في ActionBar: P6.2 والقرار 31)' },
      { component: 'SegmentedControl', note: '«إعلاناتي» / «السوق»' },
      { component: 'ObjectRow', note: 'صفوف إعلاناته (ع1 ع2 ع3 ع4 ع5)' },
      { component: 'ListingStatusBadge', note: 'نهاية كل صف: معتمد/قيد المراجعة/مرفوض/تعديل قيد المراجعة' },
      { component: 'ActionBar', note: '«أضف إعلاناً» أسفل الشاشة يفتح المحرر' },
      { component: 'المحرر S-05 (شاشة listingEditor)', note: '«عدّل الإعلان» و«أضف إعلاناً» — محرر ثلاثي الخطوات بمعاينة (القرار 10)، شاشة مستقلة تُفتح من ActionBar وأزرار الصفوف، لا مكوّنًا داخل الصفحة' },
    ],
  },
  // ── المراجع ────────────────────────────────────────────────────────────
  {
    key: 'review',
    name: 'المراجعة',
    roles: ['reviewer'],
    pattern: 'م1 §6.5',
    parts: [
      { component: 'PageHeader', note: '«المراجعة»' },
      { component: 'ReviewQueueItem', note: 'طابور: ع3 (5 ساعات) ثم ع8 (3 ساعات، أول عرض)' },
      { component: 'DecisionCard', note: 'ع8: تأشير 7 بنود + «أجريت اتصال التحقق» ← «اعتمد العرض»' },
      { component: 'ReviewQueueItem', note: 'تعديل ع4 (منذ ساعة)' },
      { component: 'DecisionCard', note: 'ع3: «ارفض العرض» + السبب' },
    ],
  },
  {
    key: 'reports',
    name: 'البلاغات',
    roles: ['reviewer'],
    pattern: 'م1 §6.5',
    parts: [
      { component: 'PageHeader', note: '«البلاغات»' },
      { component: 'ReportItem', note: 'ع6 (3 بلاغات)' },
      { component: 'DecisionCard', note: '«أبقِ العرض» / «أوقف العرض»' },
    ],
  },
  {
    key: 'drivers',
    name: 'السائقون',
    roles: ['reviewer'],
    pattern: 'م1 §6.5',
    parts: [
      { component: 'PageHeader', note: '«السائقون»' },
      { component: 'ReviewQueueItem', note: 'يزن القضاة (منذ يومين)' },
      { component: 'DriverApprovalCard', note: 'الحقول والمرفقات (2.12) ← «اعتمد السائق»' },
    ],
  },
  // ── السوق (المالك والمورد تبويبًا، والزائر كله) ──────────────────────────
  {
    key: 'market',
    name: 'السوق',
    roles: ['owner', 'supplier', 'guest'],
    pattern: 'م1 §5.8',
    parts: [
      { component: 'GuestShell', roles: ['guest'], note: 'شريط علوي: الشعار + مكان الدخول (SA7هـ)' },
      { component: 'PageHeader', roles: ['owner', 'supplier'], note: '«السوق»' },
      { component: 'SearchField', note: '«ابحث في السوق»' },
      { component: 'FilterChips', note: 'التصنيفات من بيانات العروض' },
      { component: 'ListingCard', note: 'شبكة العروض الظاهرة الخمسة (ع1 ع2 ع4 ع6 ع7)' },
      { component: 'Gallery', note: 'عارض الصور (م1 §1.2) — من تفاصيل العرض' },
      { component: 'ReportSheet', note: 'البلاغ من more' },
      { component: 'GoogleSignInSlot', roles: ['guest'], note: 'مكان «دخول تجريبي» (الزر ثانوي، ليس شكل Google)' },
    ],
  },
  {
    key: 'indicators',
    name: 'لوحة المؤشرات',
    roles: ['owner'],
    pattern: 'فترة فوق البطل ثم الأسطر الشرطية ثم من أين تأتي مبيعاتك وأين يذهب مالك والأعلى ربحاً وأعمدة الربح ووضعك الآن',
    parts: [
      { component: 'ContextBar (sub)', note: '«لوحة المؤشرات» — بلا بحث ولا more' },
      { component: 'SegmentedControl', note: 'أسبوع/شهر/سنة/منذ البداية — الاختيار محفوظ' },
      { component: 'HeroSurface', note: '«صافي ربحك» بجملة النسبة — استثناء مكتوب من L1/45' },
      { component: 'Surface (أسطر شرطية)', note: '§3.4 بشرطها' },
      { component: 'ChartRanked', note: 'من أين تأتي مبيعاتك — أول ثلاثة' },
      { component: 'ChartStacked', note: 'أين يذهب مالك — قرار المالك: شريط مقسوم' },
      { component: 'ObjectRow', note: 'سحوباتك الشخصية خارج سطح المصاريف' },
      { component: 'InsightCard', note: 'الأعلى ربحاً وصافي قيمة المشروع' },
      { component: 'ChartBars', note: 'أعمدة الربح حسب الفترة' },
    ],
  },
  {
    key: 'incomeList',
    name: 'قائمة الدخل',
    roles: ['owner'],
    pattern: 'Statement بأرقام الفترة المختارة في اللوحة',
    parts: [{ component: 'Statement', note: 'المبيعات والمرتجعات وصافي المبيعات والمصاريف بتصنيفاتها وصافي الربح' }],
  },
  {
    key: 'financialPosition',
    name: 'المركز المالي',
    roles: ['owner'],
    pattern: 'حتى اليوم ثم ما لديك وما عليك وصافي القيمة',
    parts: [{ component: 'Statement', note: 'ثلاثة أسطح + صف مصادر صافي القيمة' }],
  },
  {
    key: 'netWorthSources',
    name: 'مصادر صافي القيمة',
    roles: ['owner'],
    pattern: 'سطح واحد: الافتتاحي والإيداعات والسحوبات وصافي الربح والفرق غير المفسَّر',
    parts: [{ component: 'Statement', note: 'الرقم الأخير = المركز المالي دائماً' }],
  },
];

/** The screens of one role in tab/visit order. */
export function specsOfRole(role: SimRole): ScreenSpec[] {
  return SCREEN_SPECS.filter((s) => s.roles.includes(role));
}

/** كل الأجزاء الموسومة بعد — فارغة بعد التركيب النهائي (سجل المراجعة). */
export function laterParts(): Array<{ screen: string; component: string; note?: string }> {
  const out: Array<{ screen: string; component: string; note?: string }> = [];
  for (const spec of SCREEN_SPECS) {
    for (const part of spec.parts) {
      if (part.later) out.push({ screen: spec.name, component: part.component, note: part.note });
    }
  }
  return out;
}
