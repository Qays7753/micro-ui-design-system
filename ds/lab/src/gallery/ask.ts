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

/* 55 (أمر المكتبة 2027-01-02): كل نوع جواب معتمد ظاهر بلا فتح شيء —
   الأنواع كلها مختارة في LOOK (المطوي يعرضها)، وحالاتها خلف «الحالات».
   المحدّد برقم صورة النموذج (data-ask2) فلا يعتمد على ترتيب الصفوف. */
export const LOOK: Record<string, LookRule> = {
  'google-sign-in-slot': { hide: [FORM_TEST_BUTTON] },
  'start-art': { pick: ['text=welcome'] },
  'step-list': { pick: ['text=الوسط'] },
  'disclosure': { pick: ['text=بطاقة الأسئلة'] },
  'micro-logo': { pick: ['text=ساكن: الرمز والاسم'] },
  'micro-logo-first': { pick: ['.first-stage'] },
  'ask-2-kinds': { pick: ['[data-ask2="a01"]', '[data-ask2="a08"]', '[data-ask2="a10"]', '[data-ask2="a03"]', '[data-ask2="d01"]', '[data-ask2="d07"]', '[data-ask2="c01"]', '[data-ask2="e04"]', '[data-ask2="a12"]', '[data-ask2="c02"]', '[data-ask2="c05"]', '[data-ask2="a13"]', '[data-ask2="e01"]', '[data-ask2="f01"]', '[data-ask2="f02"]', '[data-ask2="f03"]', '[data-ask2="f04"]', '[data-ask2="f05"]'] },
  'ask-2-special': { pick: ['[data-ask2="g01"]', '[data-ask2="g02"]', '[data-ask2="c06"]', '[data-ask2="c07"]', '[data-ask2="g03"]', '[data-ask2="g04"]', '[data-ask2="g05"]', '[data-ask2="c14"]', '[data-ask2="c15"]', '[data-ask2="g06"]', '[data-ask2="g07"]'] },
  'ask-2-hidden': { pick: ['[data-ask2="a04"]', '[data-ask2="h02"]', '[data-ask2="h03"]', '[data-ask2="h06"]', '[data-ask2="h04"]', '[data-ask2="h05"]', '[data-ask2="h07"]', '[data-ask2="e03"]', '[data-ask2="a07"]', '[data-ask2="b08"]', '[data-ask2="c08"]', '[data-ask2="c16"]', '[data-ask2="e06"]', '[data-ask2="d08"]'] },
  'ask-2-failures': { pick: ['[data-ask2="b04"]', '[data-ask2="b07"]', '[data-ask2="b06"]', '[data-ask2="l04"]', '[data-ask2="l05"]'] },
  'ask-2-batch2': { pick: ['[data-ask2="s01"]', '[data-ask2="u01"]', '[data-ask2="t01"]', '[data-ask2="m01"]', '[data-ask2="k01"]', '[data-ask2="l01"]', '[data-ask2="i01"]'] },
};
