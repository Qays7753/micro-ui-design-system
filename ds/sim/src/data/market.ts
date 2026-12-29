/**
 * §5.2.7–5.2.9 — the market listings, the review queue, the notifications.
 */
import type { Listing, ReviewItem, SimNotification } from './types';

/** §5.2.7 السوق. */
export const LISTINGS: readonly Listing[] = [
  { id: 'ع1', supplier: 'مخبز الأصيل للجملة', title: 'طحين أبيض فاخر 50 كغ', price: 22000, availability: 'available', qty: 40, status: 'approved', imageCount: 4, governorate: 'إربد', category: 'مواد خام', minOrder: 'كيسان' },
  {
    id: 'ع2',
    supplier: 'مخبز الأصيل للجملة',
    title: 'بسكويت شاي — كرتونة 12 قطعة',
    price: null,
    tiers: [
      { min: 1, max: 9, price: 2500 },
      { min: 10, max: 49, price: 2250 },
      { min: 50, max: null, price: 2000 },
    ],
    availability: 'onDemand',
    qty: null,
    status: 'approved',
    imageCount: 3,
    governorate: 'إربد',
    category: 'مخبوزات',
    minOrder: '5 كراتين',
  },
  { id: 'ع3', supplier: 'مخبز الأصيل للجملة', title: 'خبز صاج طازج — ربطة 10', price: 1500, availability: 'available', qty: null, status: 'underReview', since: '5 ساعات', imageCount: 2, governorate: 'إربد', category: 'مخبوزات', minOrder: '10 ربطات' },
  { id: 'ع4', supplier: 'مخبز الأصيل للجملة', title: 'كعك بالسمسم — كيس 1 كغ', price: 3000, editedPrice: 2750, availability: 'available', qty: null, status: 'approvedWithEdit', since: 'ساعة', imageCount: 2, governorate: 'إربد', category: 'مخبوزات', minOrder: '5 أكياس' },
  { id: 'ع5', supplier: 'مخبز الأصيل للجملة', title: 'معمول تمر فاخر — علبة 24', price: 6500, availability: 'available', qty: null, status: 'rejected', rejectReason: 'الصور غير واضحة', imageCount: 1, governorate: 'إربد', category: 'حلويات', minOrder: 'علبتان' },
  { id: 'ع6', supplier: 'مؤسسة الخطيب للأقمشة والأستك', title: 'قماش ساتان أبيض — لفّة 25 م', price: 95000, availability: 'temporarilyUnavailable', qty: null, status: 'approved', imageCount: 3, governorate: 'الزرقاء', category: 'أقمشة', minOrder: 'لفّة', reports: ['معلومات مضللة', 'معلومات مضللة', 'إعلان مزعج'] },
  { id: 'ع7', supplier: 'مؤسسة الخطيب للأقمشة والأستك', title: 'خيوط بوليستر — علبة 12 لون', price: 6500, availability: 'available', qty: 40, status: 'approved', imageCount: 2, governorate: 'الزرقاء', category: 'خيوط', minOrder: 'علبة' },
  { id: 'ع8', supplier: 'مطبخ أم خالد', title: 'مقلوبة مجمدة — صينية 4 أشخاص', price: 9000, availability: 'onDemand', qty: null, status: 'underReview', since: '3 ساعات', imageCount: 2, governorate: 'الزرقاء', category: 'أطعمة', minOrder: 'صينيتان', firstListing: true },
];

/** §5.2.8 طابور المراجعة (الأقدم أولاً). */
export const REVIEW_QUEUE: readonly ReviewItem[] = [
  { kind: 'listing', ref: 'ع3', since: '5 ساعات' },
  { kind: 'listing', ref: 'ع8', since: '3 ساعات' },
  { kind: 'listingEdit', ref: 'ع4', since: 'ساعة' },
];

export const REPORTS_QUEUE: readonly ReviewItem[] = [{ kind: 'listing', ref: 'ع6', since: '3 بلاغات' }];

export const DRIVERS_QUEUE: readonly ReviewItem[] = [{ kind: 'driver', ref: 'yazan', since: 'يومين' }];

/** §5.2.9 الإشعارات. */
export const NOTIFICATIONS: readonly SimNotification[] = [
  { key: 'quote_submitted', role: 'owner', object: 'ت1', time: '10:40 ص', read: false },
  { key: 'quote_expiring', role: 'owner', object: 'ت1', time: 'قبل الانتهاء بساعة', read: false },
  { key: 'status_changed', role: 'owner', object: 'ت3', time: '11:55 ص', read: false },
  { key: 'booking_outcome', role: 'owner', object: 'ت2', time: 'أمس 5:10 م', read: true },
  // جولة عيوب الإشعارات 27/12: بلاغ المالك كان على ع6 (قماش المورّد) —
  // بقايا المشروع القديم وسط عالم المالك. صار على ع1 (مواد خام) وإعلان
  // ع6 وأقمشة المورّدين في السوق كما هي لغير المالك (بلاغات المراجعة
  // الثلاثة عند ع6 من مستخدمي السوق الآخرين).
  // أمر الجولة 3 (إشعارات السوق): بلاغا المالك صارا على إعلاني السوق
  // الجديدة (20942 و20943) بنصّيهما المعتمدين — قصة متصلة: بلاغه على
  // ورق الكب كيك (20942) اتخذت الإدارة فيه إجراءً (الإعلان موقوف
  // بإدارتها وإشعار المورد عنه موجود أدناه)، وبلاغه الأقدم على شرنك
  // التغليف (20943) لم يجد مخالفة.
  { key: 'report_action_taken', role: 'owner', object: '20942', time: 'أمس 2:00 م', read: false },
  { key: 'report_no_violation', role: 'owner', object: '20943', time: '24/11 5:00 م', read: true },
  { key: 'booking_request_received', role: 'driver', object: 'ت4', time: '9:10 ص', read: false },
  { key: 'evidence_expiry_reminder', role: 'driver', object: 'ت3', time: '11:30 ص', read: false },
  { key: 'driver_review_decision', role: 'driver', object: 'اعتماد عمر الزعبي', time: '24/11 10:00 ص', read: true },
  { key: 'moderation_decision', role: 'supplier', object: 'ع5', time: 'أمس 4:00 م', read: false },
  { key: 'listing_freshness_reminder', role: 'supplier', object: 'ع2', time: '9:00 ص', read: false },
  /* إشعارات السوق للمورد (أمر الجولة 3): الإعلانات والتوثيق — القصة:
     طحين فاخره نُشر (20931)، وسكر التزيين يحتاج تعديلاً قبل النشر
     (20935 — إعلان جديد في مجموع «يحتاج إجراء» في إعلاناتي)، وورق
     الكب كيك أوقفته الإدارة (20942 — مجموع «الموقوفة»)، وبسكويت الشاي
     أُخفي لعدم تأكيد التوفر (20933 — «أعد نشره بضغطة»). والتوثيق:
     المحاولة الأولى لم تُقبل ثم وُثّق النشاط، ومعه أصبح النشر الفوري. */
  { key: 'listing_published', role: 'supplier', object: '20931', time: '11:40 ص', read: false },
  { key: 'listing_needs_edits', role: 'supplier', object: '20935', time: '10:05 ص', read: false },
  { key: 'listing_suspended_by_admin', role: 'supplier', object: '20942', time: 'أمس 4:30 م', read: true },
  { key: 'listing_hidden_no_availability', role: 'supplier', object: '20933', time: 'أمس 11:00 ص', read: true },
  { key: 'supplier_verified', role: 'supplier', object: 'aseel', time: 'أمس 12:00 م', read: false },
  { key: 'supplier_verification_rejected', role: 'supplier', object: 'aseel', time: '24/11 10:00 ص', read: true },
  { key: 'supplier_auto_publish', role: 'supplier', object: 'aseel', time: 'أمس 12:05 م', read: false },
];
