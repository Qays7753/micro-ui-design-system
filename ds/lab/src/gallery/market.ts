/**
 * معرض «السوق» — ملف الوكيل الثاني (FIX-LIBRARY §2 و§3).
 *
 * عيّنات مكوّناته وحده في ملفه: ما يُعرض في `GROUPS`، وما يُخفى وسببه في
 * `LEFT_OUT`، وكتلة الشكل في `LOOK`. الدمج والترتيب في `./index`، وقاعدة
 * «المعرّف في ملفين تفشل معها الاختبار» في `ds/src/gallery-merge.test.ts`.
 */
import type { AreaGroupDef, LookRule } from './index';

export const GROUPS: AreaGroupDef[] = [
  {
    id: 'buttons', name: 'الأزرار', items: [
      ['quantity-stepper', 'عداد الكمية'],
    ],
  },
  {
    id: 'fields', name: 'الحقول والاختيار', items: [
      ['photo-uploader', 'إضافة الصور'],
      ['photo-crop', 'قص الصورة'],
      ['price-tier-builder', 'شرائح السعر'],
      ['price-tier-table', 'جدول شرائح السعر'],
      ['choice-grid', 'شبكة الاختيار'],
      ['filter-chips', 'رقائق التصفية'],
      ['search-filters', 'تصفية النتائج'],
    ],
  },
  {
    id: 'market', name: 'السوق', items: [
      ['listing-card', 'بطاقة الإعلان'],
      ['categories-grid', 'شبكة الأقسام'],
      ['gallery', 'صور الإعلان'],
      ['market-kit-tiers', 'بطاقات شرائح السعر'],
      ['market-kit-stepper', 'الكمية والسعر'],
      ['contact-bar', 'اتصال وواتساب'],
      ['market-kit-contact', 'الاتصال بالمورد'],
      ['listing-header', 'رأس الإعلان'],
      ['place-line', 'سطر المدينة'],
      ['seller-line', 'سطر البائع'],
      ['result-line', 'عدد النتائج والترتيب'],
    ],
  },
  {
    id: 'navigation', name: 'التنقل والأوراق', items: [
      ['guest-shell', 'شاشة الزائر'],
    ],
  },
];

export const LEFT_OUT: Record<string, string> = {
  'market-compose': 'صفحة تركيب',
  'm09-detail': 'صفحة تركيب',
  'market-tier-builder': 'عيّنة مكررة لشرائح السعر',
  'market-card': 'عيّنة مركّبة',
  'filter-cells': 'قديم',
  'supplier-header': 'قديم',
  'locked-details': 'قديم',
  'listing-status-badge': 'قديم',
};

export const LOOK: Record<string, LookRule> = {
  'photo-crop': { pick: ['.mds-photo-crop-stage'] },
};
