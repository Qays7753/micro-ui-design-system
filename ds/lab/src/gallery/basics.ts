/**
 * معرض «الأساسيات» — ملف الوكيل الخامس (FIX-LIBRARY §2 و§3).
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
      ['button', 'الزر'],
      ['icon-button', 'زر بأيقونة'],
      ['action-bar', 'شريط الأزرار'],
      ['quick-actions', 'الأزرار السريعة'],
    ],
  },
  {
    id: 'fields', name: 'الحقول والاختيار', items: [
      ['text-field', 'حقل النص'],
      ['name-field', 'حقل الاسم'],
      ['text-area', 'نص متعدد الأسطر'],
      ['party-picker', 'اختيار الشخص'],
      ['checkbox', 'مربع الاختيار'],
      ['radio', 'اختيار واحد من قائمة'],
      ['toggle', 'مفتاح يعمل فورًا'],
      ['switch', 'مفتاح التشغيل'],
      ['segmented-control', 'التبديل بين الخيارات'],
    ],
  },
  {
    id: 'rows', name: 'الصفوف والقوائم', items: [
      ['object-row', 'الصف'],
      ['tool-row', 'صف الأداة'],
      ['key-value-list', 'قائمة معلومات'],
      ['data-table', 'الجدول'],
      ['activity-log', 'سجل الأحداث'],
      ['linked-objects', 'روابط مرتبطة'],
    ],
  },
  {
    id: 'cards', name: 'البطاقات والرسائل', items: [
      ['surface', 'السطح'],
      ['well', 'الصندوق الغائر'],
      ['section', 'القسم'],
      ['object-card', 'بطاقة عنصر'],
      ['next-action-card', 'بطاقة الخطوة التالية'],
      ['metric-small', 'المقياس الصغير'],
      ['badge', 'شارة الحالة'],
      ['entity', 'علامة الشخص أو المتجر'],
      ['slide-name', 'الاسم المتحرك'],
      ['skeleton', 'هيكل التحميل'],
      ['empty-state', 'لا توجد بيانات'],
      ['error-state', 'رسالة الفشل'],
      ['inline-banner', 'شريط التنبيه'],
      ['toast', 'الإشعار العابر'],
      ['save-state', 'حالة الحفظ'],
      ['permission-notice', 'إشعار الصلاحيات'],
    ],
  },
  {
    id: 'admin', name: 'لوحة الإدارة', items: [
      ['admin-frame', 'نافذة الإدارة'],
      ['split-view', 'القائمة والتفاصيل'],
      ['review-queue-item', 'صف المراجعة'],
      ['review-card', 'بطاقة المراجعة'],
      ['report-item', 'صف البلاغ'],
      ['report-sheet', 'ورقة البلاغ'],
    ],
  },
];

export const LEFT_OUT: Record<string, string> = {
  'text-override': 'أداة مختبر',
  'manage-operations': 'صفحة تركيب',
  'manage-compose': 'صفحة تركيب',
  'review-compose': 'صفحة تركيب',
  'manage-options': 'حديقة خيارات',
  'surface-press-154': 'حديقة قياس',
  'action-row': 'تركيب مضيف',
  'decision-card': 'قديم',
};

export const LOOK: Record<string, LookRule> = {
  'split-view': { hide: [FORM_TEST_BUTTON] },
  'linked-objects': { pick: ['text=افتراضي'] },
  'object-card': { pick: ['text=افتراضي'] },
};
