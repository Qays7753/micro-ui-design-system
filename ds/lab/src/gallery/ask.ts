/**
 * معرض «اسأل مايكرو» — ملف الوكيل الأول (FIX-LIBRARY §2 و§3).
 *
 * عيّنات مكوّناته وحده في ملفه: ما يُعرض في `GROUPS`، وما يُخفى وسببه في
 * `LEFT_OUT`، وكتلة الشكل في `LOOK`. الدمج والترتيب في `./index`، وقاعدة
 * «المعرّف في ملفين تفشل معها الاختبار» في `ds/src/gallery-merge.test.ts`.
 */
import type { AreaGroupDef, LookRule } from './index';

/* أزرار الاختبار التي يخفيها المدخل المطوي (كما في index) */
const FORM_TEST_BUTTON = ':scope > .mds-button, :scope > .lab-garden > .mds-button';

export const GROUPS: AreaGroupDef[] = [
  {
    id: 'buttons', name: 'الأزرار', items: [
      ['ask-button', 'زر «اسأل مايكرو»'],
    ],
  },
  {
    id: 'fields', name: 'الحقول والاختيار', items: [
      ['voice-input', 'التسجيل الصوتي'],
    ],
  },
  {
    id: 'rows', name: 'الصفوف والقوائم', items: [
      ['disclosure', 'السؤال الموسّع'],
    ],
  },
  {
    id: 'cards', name: 'البطاقات والرسائل', items: [
      ['start-card', 'بطاقة البداية'],
      ['start-art', 'رسمة البداية'],
      ['step-list', 'الخطوات المرقّمة'],
      ['google-sign-in-slot', 'الدخول بحساب Google'],
    ],
  },
  {
    id: 'ask', name: 'اسأل مايكرو', items: [
      ['ask-panel', 'لوحة السؤال'],
      ['ask-user-message', 'رسالة السؤال'],
      ['ask-thinking', 'انتظار الجواب'],
      ['ask-answer', 'الجواب النصي'],
      ['ask-computed-result', 'جواب برقم ومصدره'],
      ['ask-nav-result', 'جواب بعنصر من المتجر'],
      ['ask-replies', 'أزرار الجواب'],
      ['ask-context-chip', 'رقاقة سياق السؤال'],
      ['ask-draft-card', 'بطاقة مسودة'],
      ['ask-trial', 'تجربة داخل المحادثة'],
      ['ask-consent', 'طلب الإذن'],
      ['ask-limit', 'جواب خارج الصلاحيات'],
      ['ask-about-this', 'زر «اسأل عن هذا»'],
      ['ask-points', 'نقاط السبب والرأي'],
      ['ask-section', 'جزء من الجواب'],
      /* 55 (أمر المكتبة 2027-01-02): كل أنواع الأجوبة المعتمدة في
         micro-ask-2 (الدفعات الثلاث) ظاهرة بلا فتح شيء. */
      ['ask-2-batch2', 'البداية والإذن والحد والتذكّر'],
      ['ask-2-kinds', 'أنواع الأجوبة'],
      ['ask-2-special', 'الحالات الخاصة'],
      ['ask-2-hidden', 'المبالغ مخفية'],
      ['ask-2-failures', 'الأعطال'],
      ['ask-2-context', 'المحادثة السابقة والسياق'],
    ],
  },
  {
    id: 'navigation', name: 'التنقل والأوراق', items: [
      ['micro-logo', 'شعار مايكرو'],
      ['micro-logo-first', 'شعار أول دخول'],
    ],
  },
];

export const LEFT_OUT: Record<string, string> = {
  'ask-compose': 'صفحة تركيب',
  'ask-panel-options': 'حديقة خيارات',
  'ask-decision-74': 'حديقة قرار',
  'ask-decision-75': 'حديقة قرار',
  'decision-75-divider': 'حديقة قرار',
};

export const LOOK: Record<string, LookRule> = {
  'google-sign-in-slot': { hide: [FORM_TEST_BUTTON] },
  'start-art': { pick: ['text=welcome'] },
  'step-list': { pick: ['text=الوسط'] },
  'disclosure': { pick: ['text=بطاقة الأسئلة'] },
  'micro-logo': { pick: ['text=ساكن: الرمز والاسم'] },
  'micro-logo-first': { pick: ['.first-stage'] },
};
