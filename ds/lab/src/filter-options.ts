/**
 * filter-options.ts — the lab's shared FilterChips cell-menu option rows
 * (the ADDENDUM-B 1ج dropdown data: governorates 13, days 8, cars 7 —
 * the O-01 «دليل السائقين» spec's own counts). Extracted from App.tsx
 * so the delivery-compose sub-screen (item 84) composes the same rows
 * the filter-cells garden shows — one source, no copies.
 */
import { t } from '@micro/ds';

export const GOVERNORATE_OPTIONS = [
  { value: 'amman', label: 'عمّان', caption: t('filter.projectGovernorate') },
  { value: 'irbid', label: 'إربد' },
  { value: 'zarqa', label: 'الزرقاء' },
  { value: 'mafraq', label: 'المفرق' },
  { value: 'balqa', label: 'البلقاء' },
  { value: 'madaba', label: 'مادبا' },
  { value: 'karak', label: 'الكرك' },
  { value: 'tafila', label: 'الطفيلة' },
  { value: 'maan', label: 'معان' },
  { value: 'aqaba', label: 'العقبة' },
  { value: 'jarash', label: 'جرش' },
  { value: 'ajloun', label: 'عجلون' },
];

export const DAY_OPTIONS = [
  { value: 'today', label: 'اليوم', caption: t('filter.todayWord') },
  { value: 'tomorrow', label: 'غداً', caption: t('filter.tomorrow') },
  { value: 'sat', label: 'السبت' },
  { value: 'sun', label: 'الأحد' },
  { value: 'mon', label: 'الاثنين' },
  { value: 'tue', label: 'الثلاثاء' },
  { value: 'wed', label: 'الأربعاء' },
  { value: 'thu', label: 'الخميس' },
];

export const CAR_OPTIONS = [
  { value: 'sedan', label: 'سيدان', caption: t('filter.whatItCarries') },
  { value: 'van', label: 'فان', caption: t('filter.whatItCarries') },
  { value: 'pickup', label: 'بيك أب', caption: t('filter.whatItCarries') },
  { value: 'truck', label: 'شاحنة صغيرة', caption: t('filter.whatItCarries') },
  { value: 'motorcycle', label: 'دراجة نارية', caption: t('filter.whatItCarries') },
  { value: 'bicycle', label: 'دراجة هوائية', caption: t('filter.whatItCarries') },
  { value: 'none', label: 'بلا سيارة', caption: t('filter.whatItCarries') },
];

/**
 * MICRO-CARS-1.0 (decision 90, batch 0.21.0): the seven car types of the
 * drivers' directory «السيارة» filter — the FULL name in the menu (never
 * truncated, with the explanation under it) and the SHORT name in the
 * cell. بلا أوزان: كانت أرقامها تقديرية.
 */
export const CAR_TYPES = [
  { value: 'motorcycle', label: 'دراجة نارية', caption: 'أغراض صغيرة تُحمل باليد', shortLabel: 'دراجة' },
  { value: 'sedan', label: 'سيارة صالون', caption: 'كراتين قليلة في صندوق السيارة', shortLabel: 'صالون' },
  { value: 'suv', label: 'سيارة عائلية أو SUV', caption: 'كراتين أكثر، وتُستعمل المقاعد الخلفية', shortLabel: 'عائلية' },
  { value: 'small-van', label: 'فان صغير', caption: 'مثل كادي وبارتنر. بضاعة متوسطة، محمية من الشمس والمطر', shortLabel: 'فان صغير' },
  { value: 'pickup', label: 'بكب', caption: 'بضاعة كبيرة أو ثقيلة، مكشوفة', shortLabel: 'بكب' },
  { value: 'large-van', label: 'فان كبير', caption: 'مثل هايس. بضاعة كثيرة، محمية', shortLabel: 'فان كبير' },
  { value: 'small-truck', label: 'شاحنة صغيرة', caption: 'مثل بنقو وديانا. حمولات كبيرة ومواد بناء', shortLabel: 'شاحنة' },
];

/** §2.2's market section filter (the demo of the fixed 216 menu): a few
 *  branches with their explanation lines. */
export const BRANCH_OPTIONS = [
  { value: 'materials', label: 'مواد ومعدات', caption: 'إسمنت وحديد وأدوات' },
  { value: 'food', label: 'أطعمة ومشروبات', caption: 'جملة للمطاعم والبقالات' },
  { value: 'services', label: 'خدمات وغيرها', caption: 'نقل وتخزين وصيانة' },
];
