/**
 * معرض «التنقل والأوراق» — ملف الوكيل الرابع (FIX-LIBRARY §2 و§3).
 *
 * عيّنات مكوّناته وحده في ملفه: ما يُعرض في `GROUPS`، وما يُخفى وسببه في
 * `LEFT_OUT`، وكتلة الشكل في `LOOK`. الدمج والترتيب في `./index`، وقاعدة
 * «المعرّف في ملفين تفشل معها الاختبار» في `ds/src/gallery-merge.test.ts`.
 * مداخل التوصيل المؤجّلة هنا: ما من أحد يملكها حتى يعاد تصميم التوصيل.
 */
import type { AreaGroupDef, LookRule } from './index';

/* أزرار الاختبار التي يخفيها المدخل المطوي (كما في index) */
const FORM_TEST_BUTTON = ':scope > .mds-button, :scope > .lab-garden > .mds-button';

export const GROUPS: AreaGroupDef[] = [
  {
    id: 'fields', name: 'الحقول والاختيار', items: [
      ['search-field', 'البحث'],
      ['date-quick-chips', 'التواريخ السريعة'],
      ['time-picker', 'اختيار الوقت'],
      ['duration-picker', 'اختيار المدة'],
    ],
  },
  {
    id: 'rows', name: 'الصفوف والقوائم', items: [
      ['order-row', 'صف الطلب'],
      ['notification-row', 'صف إشعار'],
      ['date-line', 'سطر التاريخ'],
    ],
  },
  {
    id: 'calendar', name: 'التقويم والمواعيد', items: [
      ['orders-calendar', 'تقويم الطلبات'],
      ['month-grid', 'اختيار يوم أو مدة'],
      ['week-strip', 'أسبوع مشروع بلا طلبات'],
      ['agenda-list', 'قائمة الأيام'],
      ['date-picker', 'اختيار التاريخ'],
      ['period-switcher', 'تبديل الفترة'],
      ['slot-picker', 'اختيار موعد'],
    ],
  },
  {
    id: 'messages', name: 'الإشعارات', items: [
      ['notifications-bell', 'جرس الإشعارات'],
      ['notification-banner', 'بطاقة الإشعار'],
      ['notifications-page', 'صفحة الإشعارات'],
    ],
  },
  {
    id: 'navigation', name: 'التنقل والأوراق', items: [
      ['tab-bar', 'شريط التبويبات'],
      ['page-header', 'رأس الصفحة'],
      ['context-bar', 'الشريط العلوي'],
      ['project-switcher', 'تبديل المشروع'],
      ['side-panel', 'اللوحة الجانبية'],
      ['page-search', 'بحث الصفحة'],
      ['sheet', 'الورقة'],
      ['confirm-sheet', 'ورقة التأكيد'],
      ['object-sheet', 'ورقة التفاصيل'],
    ],
  },
];

export const LEFT_OUT: Record<string, string> = {
  // البند 23 (تدقيق 2/1/2027): جرس واحد — الجرس المعتمد NotificationsBell.
  'notifications-button': 'البند 23 — جرس واحد: NotificationsBell هو المعتمد',
  'orders-compose': 'صفحة تركيب',
  'panel-pages': 'صفحة تركيب',
  'delivery-compose': 'صفحة تركيب',
  'order-card': 'قديم',
  'day-timeline': 'قديم',
  'notification-center': 'غير مستعمل',
  'slide-to-confirm': 'توصيل',
  'driver-approval-status': 'توصيل',
  'driver-approval-card': 'توصيل',
  'status-track': 'توصيل',
  'driver-card': 'توصيل',
  'route-line': 'توصيل',
  'rating-stars': 'توصيل',
};

export const LOOK: Record<string, LookRule> = {
  'date-picker': { hide: [FORM_TEST_BUTTON] },
  'time-picker': { hide: [FORM_TEST_BUTTON, ':scope > .lab-garden > .lab-natural-pair'] },
  'duration-picker': { hide: [':scope > .lab-garden > .lab-natural-pair'] },
  /* الشكل المعتمد للجرس: عدد فوق مربع أبيض (D9)، لا الجرس بلا عدد */
  'notifications-button': { pick: ['text=غير مقروء'] },
  'notifications-bell': { hide: [FORM_TEST_BUTTON] },
  /* ما يُفتح فوق الصفحة يُرسم داخل مسرحه (إطار بحجم الهاتف) */
  'side-panel': { pick: ['[data-ds-check="side-panel-specimen"]'] },
  'notification-banner': { pick: ['[data-ds-check="notification-banner"]'] },
  'notifications-page': { pick: ['[data-ds-check="notifications-page"]'] },
  'object-sheet': { pick: ['[data-ds-check="object-sheet-specimen"]'] },
};
