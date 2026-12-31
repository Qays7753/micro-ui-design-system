/**
 * startTexts.ts — كلمات رحلة الدخول (micro-final/2-start + كلمات
 * micro-r3-1/1-words). conf98 الجزء 2: شاشات خلف START_FLOW_READY
 * وحدها — لا تُستورد من أي شاشة عاملة على main.
 */
export const START_TEXTS = {
  welcome: {
    /* MICRO-R7 دفعة 4 (4/02 TEXTS): العنوان الجديد سطر واحد
     * (type.welcome-title 27/38)، و«تجاوز» في المحاكاة وحدها
     * صغير في زاوية هذه الشاشة وحدها (APPROVAL البند 2). */
    title: 'مشروعك أوضح من أول يوم',
    line: 'فلوسك، وطلباتك، وتوصيلك، ومورّدينك، في تطبيق واحد.',
    browse: 'تصفّح بلا حساب',
    noAccount: 'ليس عندي حساب Google',
    terms: 'بالمتابعة توافق على الشروط وسياسة الخصوصية',
  },
  waiting: {
    title: 'ننتظر Google…',
    cancel: 'ألغِ',
  },
  cancelled: {
    /* جولة التطابق (نموذج J14): «لم يكتمل الدخول. جرّب
     * متى شئت.» — كلمات النموذج هنا تعلو. */
    banner: 'لم يكتمل الدخول. جرّب متى شئت.',
  },
  offline: {
    banner: 'لا يوجد إنترنت. يعمل الزر حين يعود.',
  },
  return: {
    title: 'أهلاً بعودتك',
    line: 'ادخل بحسابك، وتكمل من حيث توقفت.',
  },
  expired: {
    /* جولة التطابق (نموذج J11): «ادخل بحسابك نفسه. ما
     * كتبته باقٍ كما هو.» */
    title: 'خرجت من حسابك',
    line: 'ادخل بحسابك نفسه. ما كتبته باقٍ كما هو.',
    notMine: 'هذا ليس حسابي',
  },
  browser: {
    /* جولة التطابق (نموذج J16 حرفيًا): العنوان والسطر
     * الافتتاحي وخطوة ثانية تحت كل خطوة. */
    title: 'افتح مايكرو من Chrome',
    titleIos: 'افتح مايكرو من Safari',
    line: 'أنت داخل تطبيق آخر، وGoogle لا يقبل الدخول منه.',
    steps: [
      { label: 'انسخ الرابط' },
      { label: 'افتح الإنترنت في هاتفك', line: 'Chrome أو Safari.' },
      { label: 'الصق الرابط وادخل', line: 'تكمل من الصفحة نفسها.' },
    ],
    copy: 'انسخ الرابط',
    copied: 'نُسخ الرابط',
    keepBrowsing: 'أكمل التصفّح هنا',
  },
  roles: {
    /* جولة التطابق (نموذج J05). */
    title: 'ماذا تريد من مايكرو؟',
    line: 'اختر كل ما يناسبك. تغيّره متى شئت.',
    choices: [
      { id: 'owner', label: 'أدير مشروعي', line: 'الطلبات والمالية والتوصيل.', art: 'option-project' },
      { id: 'supplier', label: 'أبيع للمشاريع', line: 'أعرض موادي وخدماتي في السوق.', art: 'option-supplier' },
      { id: 'driver', label: 'أوصّل الطلبات', line: 'أستقبل حجوزات بأسعاري.', art: 'option-driver' },
      { id: 'visitor', label: 'أتصفّح وأسأل', line: 'أرى السوق، وأسأل مايكرو.', art: 'option-ask' },
    ] as const,
    continue: 'تابع',
  },
  projectName: {
    title: 'ما اسم مشروعك؟',
    hint: 'يراه السائق حين تحجز معه.',
    create: 'أنشئ المشروع',
    creating: 'يُنشأ…',
    failed: 'لم يُنشأ المشروع. حاول مرة أخرى.',
  },

  noAccount: {
    /* MICRO-R7 4/03 (TEXTS): لوح قصير فوق الشاشة الأولى بدل الشاشة
     * الكاملة — العنوان وحده، وصفوفه الثلاثة بكلماتها الجديدة. */
    title: 'ليس عندك حساب Google؟',
    rows: [
      {
        title: 'جرّب حساب هاتفك',
        line: 'إن كنت تستعمل Gmail أو YouTube، فعندك حساب',
      },
      { title: 'أنشئ حساب Google', line: 'مجاني، ويأخذ دقائق' },
      { title: 'نسيت كلمة السر', line: 'استرجعها من صفحة Google' },
    ],
  },
  createAccount: {
    title: 'أنشئ حساب Google',
    line: 'تفتح صفحة Google، ثم ترجع إلى هنا.',
    steps: [
      { label: 'اكتب اسمك وتاريخ ميلادك' },
      { label: 'اختر بريداً جديداً', line: 'أو استعمل بريدك الحالي أو رقم هاتفك.' },
      { label: 'ضع كلمة سر، واحفظها عندك', line: 'لا يراها مايكرو أبداً.' },
    ],
    open: 'افتح صفحة Google',
    send: 'أرسل الخطوات لمن يساعدك',
  },
  firstOpen: {
    screenLabel: 'مشروعي الآن',
    project: 'ورشة الياسمين',
    line: 'من أين تحب أن تبدأ؟',
    tiles: [
      { label: 'سجّل أول طلب', line: 'يظهر في التقويم بموعده.', at: 'orders', art: '📦' },
      { label: 'ابحث عن مورّد', line: 'مواد وخدمات لمشروعك.', at: 'market', art: '🔎' },
      { label: 'احجز توصيلاً', line: 'تختار السائق وتحجز معه.', at: 'delivery', art: '🚚' },
      { label: 'اسأل مايكرو', line: 'اكتب أو تكلّم.', at: 'ask', art: '✦' },
    ],
    amountTitle: 'كم معك الآن؟',
    amountLine: 'أدخل المبلغ متى شئت.',
    amountAction: 'اكتبه',
  },
  driverStart: {
    title: 'وصّل لأصحاب المشاريع',
    line: 'تحدد أسعارك وأيامك، والأجرة لك كاملة.',
    gearTitle: 'جهّز هذه قبل أن تبدأ',
    gear: [
      'صورة شخصية واضحة لوجهك',
      'هويتك ورقمك الوطني',
      'رخصة القيادة',
      'رخصة السيارة، ورقم اللوحة',
    ],
    time: 'نحو 10 دقائق. ثم تراجع الإدارة طلبك وتتصل بك.',
    apply: 'ابدأ التقديم',
    later: 'ليست معي الآن، أكمل لاحقاً',
  },
  driverWait: {
    title: 'نراجع طلبك الآن',
    line: 'رقمك كسائق 1042. اذكره إن اتصلت بنا.',
    steps: [
      { label: 'أرسلت طلبك', line: 'اليوم، 10:42 ص', state: 'done' },
      { label: 'نراجع أوراقك', line: 'نتصل بك على رقم حسابك.', state: 'now' },
      { label: 'تستقبل أول حجز', line: 'يصلك إشعار حين تُقبل.', state: 'next' },
    ],
    notify: 'فعّل الإشعارات',
    browse: 'تصفّح السوق',
  },
  sharedPhone: {
    name: 'سلمى الحوراني',
    email: 'sa•••@gmail.com',
    project: 'ورشة الياسمين',
    hideAmounts: 'أخفِ المبالغ',
    settings: 'إعدادات الحساب',
    help: 'المساعدة',
    switchAccount: 'بدّل الحساب',
    signOut: 'سجّل الخروج',
    note: 'هاتف مشترك؟ سجّل الخروج حين تنتهي.',
  },
  signedOut: {
    /* MICRO-R7 4/02 TEXTS: عنوان ما بعد الخروج يصير العنوان
     * الجديد نفسه (README §3: العنوان والمقاس مثل الشاشة الأولى)،
     * وشريط «خرجت…» يبقى بكلماته. */
    title: 'مشروعك أوضح من أول يوم',
    banner: 'خرجت. لا يظهر شيء من حسابك هنا.',
    continue: 'المتابعة باستخدام Google',
    browse: 'تصفّح بلا حساب',
    noAccount: 'ليس عندي حساب',
    terms: 'بالمتابعة توافق على الشروط وسياسة الخصوصية',
  },

  /* المورد: نهاية رحلته — حسابه في المحاكاة (قرار المالك). */
  supplierStart: {
    title: 'أهلاً بك في مايكرو',
    line: 'حساب المورد جاهز — موادك وخدماتك أمام أصحاب المشاريع.',
    enter: 'افتح حسابي',
  },
} as const;

export const START_SCREEN_ORDER = [
  'welcome',
  'waiting',
  'cancelled',
  'offline',
  'return',
  'expired',
  'browser',
  'roles',
  'projectName',
  // conf98 الجزء 2 — الشاشات السبع الباقية (خلف المفتاح)
  'noAccount',
  'createAccount',
  'firstOpen',
  'driverStart',
  'supplierStart',
  'driverWait',
  'sharedPhone',
  'signedOut',
] as const;

/** كلمات الشاشات السبع (micro-r3-1/1-words/models/MICRO-START-journey.html
 *  حرفياً — J03/J04/J07/J08/J09/J12/J13). */


export type StartScreenId = (typeof START_SCREEN_ORDER)[number];
