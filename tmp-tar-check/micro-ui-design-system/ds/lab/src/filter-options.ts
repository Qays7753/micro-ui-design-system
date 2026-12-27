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
