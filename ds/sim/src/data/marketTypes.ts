/**
 * S-سوق — أنواع نموذج الإعلان (مواصفة السوق 3.1 و3.4 و3.6 وS-05):
 * طرق التسعير الأربع، والحالات التسع، والتوفر بحسب نوع الإعلان،
 * وشريحة «من كمية» (2.1.11)، والخيار بسعره، وساعات التواصل. هذه
 * الأنواع للبيانات المشتركة (marketData) والحالة (state) والمحرر
 * (S-05) معاً.
 */

/** طريقة التسعير (3.4). */
export type MarketPricing = 'fixed' | 'tiered' | 'startsAt' | 'byRequest';

/** حالة الإعلان — التسع (3.1). */
export type ListingMarketStatus =
  | 'draft' // مسودة
  | 'inReview' // قيد المراجعة
  | 'needsEdits' // يحتاج تعديلاً
  | 'rejected' // مرفوض
  | 'published' // منشور
  | 'needsAvailability' // يحتاج تأكيد التوفر
  | 'hidden' // مخفي لعدم التأكيد
  | 'paused' // موقوف من المورد
  | 'pausedByAdmin'; // موقوف من الإدارة

/** التوفر — المنتجات (متوفر/حسب الطلب/غير متوفر مؤقتاً) والخدمات (متاح/مشغول حالياً). */
export type MarketAvailability = 'available' | 'onDemand' | 'temporarilyUnavailable' | 'busy';

/** طرق الدفع (3.9 فلتر 5). */
export type MarketPayment = 'cash' | 'cliq' | 'credit' | 'cheque';

/** الحالة: جديد أو مستعمل (منتجات وحدها). */
export type MarketCondition = 'new' | 'used';

/** شريحة «من كمية» (2.1.11: بداية الشريحة، والسعر للوحدة). */
export interface MarketTier {
  /** «من 10 كراتين» — الكمية الدنيا للشريحة. */
  from: number;
  /** سعر الوحدة بالدينار العشري (وحدة نظام المال Money — R4-49). */
  price: number;
}

/** خيار بسعره (S-05.2: أحجام أو أنواع بأسعار مختلفة). */
export interface MarketOption {
  name: string;
  minOrder: number;
  price: number;
  availability: MarketAvailability;
}

/** ساعات التواصل (S-05.3). */
export interface MarketHours {
  mode: 'any' | 'set';
  /** أيام الأسبوع في وضع «أوقات محددة» (السبت إلى الجمعة). */
  days?: readonly string[];
  from?: string;
  to?: string;
}

/** الإعلان كما تصفه المواصفة (3.1 و3.4 وS-05). */
export interface MarketListing {
  /** رقم الإعلان (0.4.1: «الإعلان 20931»). */
  id: string;
  supplierId: string;
  title: string;
  /** عدد الصور 0..6 (المحاكاة بلا صور حقيقية — العدد للعرض). */
  photos: number;
  /** القسم الرئيسي (مفتاح marketCategories). */
  category: string;
  /** القسم الفرعي؛ سلسلة فارغة حين لا فروع. */
  sub: string;
  /** «منتج أم خدمة؟» في قسم «أخرى» وحده (قرار 20). */
  otherKind?: 'product' | 'service';
  /** المنتجات وحدها. */
  condition?: MarketCondition;
  madeInJordan?: boolean;
  description: string;
  pricing: MarketPricing;
  /** وحدة البيع (مفتاح marketData) للمنتجات. */
  unit?: string;
  /** «أخرى» كوحدة حرّة كتبها المورد (حتى 15 حرفاً). */
  unitOther?: string;
  minOrderQty?: number;
  /** المضاعف — الافتراضي 1. */
  multiple?: number;
  /** السعر بالدينار العشري (ثابت ويبدأ من) — وحدة Money نفسها (R4-49). */
  price?: number;
  /** الشرائح (حسب الكمية) مرتبة تصاعدياً. */
  tiers?: readonly MarketTier[];
  /** ملاحظة السعر عند التواصل. */
  priceNote?: string;
  availability: MarketAvailability;
  /** الخيارات بأسعارها. */
  options?: readonly MarketOption[];
  city: string;
  area: string;
  /** التوصيل: استلام فقط، أو كل المدن، أو مدن بعينها. */
  delivers: 'pickup' | 'all' | readonly string[];
  /** خدمات: مناطق الخدمة بدل التوصيل. */
  serves?: readonly string[];
  payments: readonly MarketPayment[];
  /** الرقم لا يصل إلا بعد أول ضغطة (2.1.7). */
  phone: string;
  whatsapp: boolean;
  preferredChannel: 'call' | 'whatsapp';
  hours: MarketHours;
  status: ListingMarketStatus;
  /** سبب الإدارة (يحتاج تعديلاً/مرفوض/موقوف من الإدارة). */
  adminNote?: string;
  /** «تعديل قيد المراجعة» — الشارة الثانية (3.1). */
  editPending?: boolean;
  /** عدد المشاهدات (شوهد 320 مرة). */
  views: number;
  /** تواصل آخر 30 يوماً (اتصال + واتساب). */
  contacts30d: number;
  saves: number;
  /** وقت النشر النسبي الجاهز (0.5.7). */
  postedAt: string;
  /** في المحفوظة: السعر وقت الحفظ بالدينار العشري (وسم «تغيّر السعر»). */
  savedAtPrice?: number;
}
