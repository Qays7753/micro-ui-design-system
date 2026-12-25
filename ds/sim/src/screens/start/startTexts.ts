/**
 * startTexts.ts — كلمات رحلة الدخول (micro-final/2-start + كلمات
 * micro-r3-1/1-words). conf98 الجزء 2: شاشات خلف START_FLOW_READY
 * وحدها — لا تُستورد من أي شاشة عاملة على main.
 */
export const START_TEXTS = {
  welcome: {
    title: 'شغلك كله، في مكان واحد',
    line: 'مشاريع، ومورّدون، وتوصيل، ومساعد ذكي يجاوبك.',
    browse: 'تصفّح بلا حساب',
    noAccount: 'ليس عندي حساب',
    terms: 'بالمتابعة توافق على الشروط وسياسة الخصوصية',
  },
  waiting: {
    label: 'ننتظر Google…',
    cancel: 'ألغِ',
  },
  cancelled: {
    banner: 'ألغيت الدخول. تابع متى شئت.',
  },
  offline: {
    banner: 'لا يوجد إنترنت. يعمل الزر حين يعود.',
  },
  return: {
    title: 'أهلاً بعودتك',
    line: 'ادخل بحسابك، وتكمل من حيث توقفت.',
  },
  expired: {
    title: 'خرجت من حسابك',
    line: 'اضغط لتكمل ما كنت فيه.',
    notMine: 'هذا ليس حسابي',
  },
  browser: {
    // 1-words: «افتح مايكرو من Chrome.» وعلى iPhone: من Safari
    title: 'افتح مايكرو من Chrome.',
    titleIos: 'افتح مايكرو من Safari.',
    steps: [
      { label: 'انسخ الرابط' },
      { label: 'افتح الإنترنت في هاتفك' },
      { label: 'الصق الرابط وادخل' },
    ],
    copied: 'نُسخ الرابط',
    keepBrowsing: 'أكمل التصفّح هنا',
  },
  roles: {
    title: 'ماذا تريد من مايكرو؟',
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
] as const;

export type StartScreenId = (typeof START_SCREEN_ORDER)[number];
