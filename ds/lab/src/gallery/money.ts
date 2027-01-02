/**
 * معرض «المال» — ملف الوكيل الثالث (FIX-LIBRARY §2 و§3).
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
    id: 'fields', name: 'الحقول والاختيار', items: [
      ['amount-field', 'حقل المبلغ'],
      ['amount-keypad', 'لوحة كتابة المبالغ'],
      ['fund-picker', 'اختيار الصندوق'],
      ['movement-type-control', 'نوع الحركة'],
    ],
  },
  {
    id: 'rows', name: 'الصفوف والقوائم', items: [
      /* البند 36: بند النموذج صف ObjectRow يُضغط ويُعدّل بورقة —
         LineItemRow نفسها خرجت (غير مستعمل في أي شاشة معتمدة). */
      ['sale-line', 'بند في نموذج البيع'],
      ['movement-row', 'صف حركة مالية'],
      ['transfer-row', 'صف تحويل بين صندوقين'],
      ['balance-row', 'صف المستحق'],
    ],
  },
  {
    id: 'cards', name: 'البطاقات والرسائل', items: [
      ['hero', 'السطح البطل'],
      ['tile', 'البلاطة'],
      ['metric', 'المقياس'],
      ['before-after', 'قبل وبعد'],
    ],
  },
  {
    id: 'money', name: 'المال', items: [
      ['controls', 'إخفاء المبالغ'],
      ['money', 'المبلغ'],
      ['money-quad', 'ملخّص الفلوس'],
      ['payment-progress', 'تقدّم السداد'],
      ['needs-you', 'يحتاجك'],
      ['statement', 'قائمة الدخل'],
    ],
  },
  {
    id: 'charts', name: 'الرسوم', items: [
      ['chart-bars', 'أعمدة الأيام'],
      ['chart-ranked', 'ترتيب الزبائن'],
      ['chart-stacked', 'توزيع المصاريف'],
      ['chart-balance', 'ميزان الدخل والخرج'],
      ['chart-quad', 'أرقام حول رقم'],
      ['chart-ring', 'حلقة المصاريف'],
      ['chart-tanks', 'نسب الإنجاز'],
    ],
  },
];

export const LEFT_OUT: Record<string, string> = {
  'finance-compose': 'صفحة تركيب',
  'charts-compose': 'صفحة تركيب',
  'dashboard-2': 'صفحة تركيب',
  'tiles-boxes-152': 'حديقة قياس',
  'line-item-row': 'غير مستعمل — المحاكي يستعمل ObjectRow مع ورقة التعديل (3-11)',
  'chart-card': 'قديم',
  'chart-compare': 'قديم',
  'chart-line': 'قديم',
  'debt-card': 'قديم',
  'debt-summary': 'قديم',
  'ledger-row': 'قديم',
  'insight-card': 'قديم',
  'fund-card': 'قديم',
};

export const LOOK: Record<string, LookRule> = {
  /* الحقل واللوحة تحته معًا؛ زرّا «خطأ» اختبار المختبر */
  'amount-keypad': { pick: ['[data-ds-check="keypad-field"]', '[data-ds-check="amount-keypad"]'], hide: [FORM_TEST_BUTTON] },
};
