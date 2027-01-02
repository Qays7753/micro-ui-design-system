/**
 * معرض «المال» — ملف الوكيل الثالث (FIX-LIBRARY §2 و§3).
 *
 * عيّنات مكوّناته وحده في ملفه: ما يُعرض في `GROUPS`، وما يُخفى وسببه في
 * `LEFT_OUT`، وكتلة الشكل في `LOOK`. الدمج والترتيب في `./index`، وقاعدة
 * «المعرّف في ملفين تفشل معها الاختبار» في `ds/src/gallery-merge.test.ts`.
 */
import type { AreaGroupDef, LookRule } from './index';

export const GROUPS: AreaGroupDef[] = [
  {
    id: 'fields', name: 'الحقول والاختيار', items: [
      ['amount-field', 'حقل المبلغ'],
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
      /* البند 34: الأكثر مبيعاً منتجات لا زبائن. */
      ['chart-ranked', 'الأكثر مبيعاً'],
      ['chart-stacked', 'توزيع المصاريف'],
      ['chart-balance', 'ميزان الدخل والخرج'],
      ['chart-quad', 'أرقام حول رقم'],
      ['chart-ring', 'حلقة المصاريف'],
      ['chart-tanks', 'نسب الإنجاز'],
      /* البند 79: الغلاف والخط يبقيان (الخط عاد بالبند 92). */
      ['chart-card', 'غلاف الرسم'],
      ['chart-line', 'خط تغير سنة'],
    ],
  },
];

export const LEFT_OUT: Record<string, string> = {
  'finance-compose': 'صفحة تركيب',
  'charts-compose': 'صفحة تركيب',
  'dashboard-2': 'صفحة تركيب',
  'tiles-boxes-152': 'حديقة قياس',
  'line-item-row': 'غير مستعمل — المحاكي يستعمل ObjectRow مع ورقة التعديل (3-11)',
  'amount-keypad': 'قرار المالك 2027-01-02 — لوحة أرقام الهاتف: الكتابة بحقل المبلغ',
  'debt-card': 'قديم',
  'insight-card': 'قديم',
  'fund-card': 'قديم',
};

export const LOOK: Record<string, LookRule> = {
  /* المرحلة ب (§4ب): المعتمد أولاً، وكل نوع معتمد ظاهر بلا فتح —
     الحالات الطويلة والخطأ والتحميل تُفتح بالضغط. */
  'amount-field': { pick: ['text=افتراضي', 'text=نموذج البيع', 'text=فوق سطح داكن'] },
  'fund-picker': { pick: ['text=صندوقان', 'text=صندوق واحد', 'text=صندوق تحت الصفر', 'text=زوج تحويل'] },
  'movement-row': { pick: ['text=وارد', 'text=صادر'] },
  'transfer-row': { pick: ['text=عادي', 'text=تحويل'] },
  'balance-row': { pick: ['text=صف', 'text=لك / عليك'] },
  'hero': { pick: ['text=مع فلوس', 'text=الربح — بطاقة'] },
  'tile': { pick: ['text=شبكة', 'text=بطاقات المال', 'text=«رصيدك»', 'text=صندوق واحد', 'text=تحت الصفر'] },
  'before-after': { pick: ['text=تغيّر الصندوقان', 'text=ورقة عدّل', 'text=ورقة تلغي'] },
  'money': { pick: ['text=افتراضي', 'text=وارد', 'text=صادر', 'text=تحويل', 'text=الرصيد'] },
  'money-quad': { pick: ['text=يبقى لك', 'text=صندوق تحت الصفر'] },
  'payment-progress': { pick: ['text=عادي', 'text=المدفوع'] },
  'needs-you': { pick: ['text=أكثر من ثلاثة', 'text=شيء واحد'] },
  'chart-bars': { pick: ['text=عادي', 'text=مشاهدات الإعلان', 'text=الأسبوع الماضي'] },
  'chart-line': { pick: ['text=مشاهدات الإعلان', 'text=عادي'] },
  'chart-quad': { pick: ['text=مالك', 'text=الطلبات', 'text=تغيّر الرقم'] },
};
