/**
 * products.ts — «منتجاتي» (الكونسبت §9 وux-final P-22/P-23/P-24): المنتج
 * اسمه ووحدته (اختيارية) وسعر بيعه للوحدة ومكوناته بتكلفتها — **دون توصيل**
 * (§9). تكلفة الوحدة = مجموع تكاليف المكونات؛ بلا مكونات = «غير معروفة».
 * منتجاتي لا تسجّل أي حركة مالية، بل تملأ الطلب بقيم مقترحة فقط، وتعديل
 * المنتج لا يغيّر طلباً سابقاً (كل طلب يحفظ نسخته من البنود — INV-7/R-17).
 * منفصلة تماماً عن أدواتي.
 */

/** مكوّن المنتج (N-12 الاسم + N-13 التكلفة). */
export interface ProductComponent {
  name: string;
  /** فلس. */
  cost: number;
}

/** منتج منتجاتي (P-22 الصف، وP-23 المحرر). */
export interface Product {
  id: string;
  /** N-08 — إجباري. */
  name: string;
  /** N-11 — اختياري: قطعة، كغ، صحن… ('' = بلا وحدة). */
  unit: string;
  /** N-10 سعر البيع للوحدة (فلس) — إجباري. */
  unitPrice: number;
  /** المكونات بتكلفتها — بلا مكونات = تكلفة غير معروفة (G-03). */
  components: ProductComponent[];
  /** مؤرشف: يختفي من الاقتراحات ويظهر في القسم المطوي (P-24). */
  archived: boolean;
}

/** تكلفة الوحدة (N-14) = مجموع تكاليف المكونات؛ بلا مكونات = غير معروفة. */
export function productUnitCost(p: Pick<Product, 'components'>): number | null {
  if (p.components.length === 0) return null;
  return p.components.reduce((s, c) => s + Math.max(0, c.cost), 0);
}

/**
 * بذرة المنتجات — من عالم ورشة الياسمين (تُقترح في P-61 عند البيع): قميص
 * رسمي بمكوناته (تكلفة معروفة)، وطقم عرس بمكوناته، وجلسة قياس بلا مكونات
 * (تكلفة غير معروفة)، ومرايل عمل مؤرشفة (تظهر في القسم المطوي فقط).
 */
export const PRODUCTS: readonly Product[] = [
  {
    id: 'م1',
    name: 'قميص رسمي',
    unit: 'قطعة',
    unitPrice: 12000,
    components: [
      { name: 'قماش قطن', cost: 6500 },
      { name: 'أزرار وخيط', cost: 750 },
      { name: 'الخياطة والقياس', cost: 2000 },
    ],
    archived: false,
  },
  {
    id: 'م2',
    name: 'طقم عرس',
    unit: 'طقم',
    unitPrice: 450000,
    components: [
      { name: 'ساتان', cost: 120000 },
      { name: 'دانتيلة', cost: 80000 },
      { name: 'ترتر', cost: 45000 },
      { name: 'الخياطة والقياسات', cost: 150000 },
    ],
    archived: false,
  },
  {
    id: 'م3',
    name: 'جلسة قياس',
    unit: 'جلسة',
    unitPrice: 10000,
    // بلا مكونات: تكلفة الوحدة «غير معروفة» (§9) — لا ربح متوقع لها.
    components: [],
    archived: false,
  },
  {
    id: 'م4',
    name: 'مرايل عمل',
    unit: 'قطعة',
    unitPrice: 3500,
    components: [{ name: 'قماش قطني سميك', cost: 1800 }],
    archived: true,
  },
];
