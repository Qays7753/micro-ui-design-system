/**
 * S-سوق — محرك السوق المشترك (مواصفة السوق): كتالوج النصوص (mk.*)،
 * وتطبيع البحث (M-16)، ومحرك الفلاتر (3.9: «أو» داخل الفلتر و«و» بين
 * الفلاتر، وغير المتوفر في آخر النتائج دائماً)، والترتيب الثلاثي
 * (3.10)، وبنود البطاقة (2.1.1) من الإعلان، وخريطة أيقونات الأقسام،
 * وحالات الإعلان التسع بأزرارها السريعة وقوائمها (3.1)، وصيغ العدد
 * (10.6)، والهاتف ورسائل التواصل والمشاركة (10.1/10.2/0.5.8).
 */
import type { ReactNode } from 'react';
import {
  AddIcon,
  CategoryBusinessIcon,
  CategoryCleaningIcon,
  CategoryConstructionIcon,
  CategoryContractingIcon,
  CategoryCosmeticsIcon,
  CategoryFoodIcon,
  CategoryIndustrialIcon,
  CategoryMaintenanceIcon,
  CategoryOtherIcon,
  CategoryPackagingIcon,
  CategoryPrintingIcon,
  CategoryProduceIcon,
  CategoryRestaurantIcon,
  CategorySalonIcon,
  CategoryStoreIcon,
  CategoryTechIcon,
  CategoryTextilesIcon,
  CategoryToolsIcon,
  CategoryTransportIcon,
  CategoryWoodIcon,
  MadeInJordanIcon,
  ListingsIcon,
  ProhibitIcon,
  UsedIcon, t } from '@micro/ds';
import type { MarketListing } from '../../data/marketTypes';
import './market.css';
import { MARKET_CATEGORIES, marketCategoryById, type MarketCategory } from '../../data/marketCategories';
import { MARKET_CITIES, MARKET_CITY_NAMES } from '../../data/marketLocations';
import { marketSupplierById, marketUnitById, MARKET_SUPPLIERS } from '../../data/marketData';
import type { MarketFilters, MarketState } from '../../state/types';

/* ── كتالوج نصوص السوق (0.4.7: كل نص برمزه mk.*) ── */
export const MK = {
  market: 'السوق',
  searchInMarket: 'ابحث في السوق',
  signIn: 'ادخل',
  actions: { add: 'أضف إعلاناً', mine: 'إعلاناتي', saved: 'المحفوظة' },
  actionsLabel: 'أفعال السوق',
  filtersRowLabel: 'فلاتر السوق',
  guestSegmentsLabel: 'أجزاء الزائر',
  guestDirectory: 'دليل السائقين',
  /* ب3: روابط M-01 السريعة — كلماتها غير كلمات خلايا M-03/M-04
     (المواصفة §6/M-01 البند 4: «المدينة» و«يوصّل لمنطقتي»). */
  quickLinks: { city: 'المدينة', deliversMyArea: 'يوصّل لمنطقتي', credit: 'دفع آجل' },
  quickFiltersLabel: 'فلاتر سريعة',
  /* تعليق أوراق الفلتر (M-05 وM-06 وM-08: «امسح» و«امسح الكل»). */
  filterSheet: { clear: 'امسح', clearAll: 'امسح الكل' },
  categoriesLabel: 'الأقسام',
  allCategories: 'كل الأقسام',
  recentSection: 'شاهدتها مؤخراً',
  latestSection: 'أحدث الإعلانات',
  viewAll: 'عرض الكل',
  filtersAll: 'كل الفلاتر',
  filtersApplied: (n: number) => `كل الفلاتر · ${n}`,
  filter: {
    location: 'الموقع',
    delivers: 'يوصّل إلى',
    serves: 'يخدم في',
    payments: 'طرق الدفع',
    pricing: 'التسعير',
    condition: 'الحالة',
    availability: 'التوفر',
    posted: 'وقت النشر',
    verified: 'موثّق',
    /** M-06: المفتاح داخل «كل الفلاتر» (المواصفة: «موثّق فقط»). */
    verifiedOnly: 'موثّق فقط',
    jordan: 'صنع في الأردن',
    category: 'القسم',
    sub: 'القسم الفرعي',
    sort: 'الترتيب',
  },
  sub: { all: 'الكل' },
  /* M-07: ورقة الترتيب — عنوانها وتعليقا صفّيها. */
  sort: {
    newest: 'الأحدث', nearest: 'الأقرب', mostContacted: 'الأكثر تواصلاً',
    /* MICRO-R7 (10-search §5): رابع الترتيبات. */
    cheapest: 'الأرخص',
    sheetTitle: 'ترتيب النتائج',
    nearestCity: (city: string) => `إلى ${city}`,
    setAreaFirst: 'حدّد منطقتك أولاً',
    last30d: 'في آخر 30 يوماً',
  },
  postedWithin: { day: 'آخر 24 ساعة', week: 'آخر أسبوع', month: 'آخر شهر' },
  condition: { new: 'جديد', used: 'مستعمل' },
  availability: { available: 'متوفر', onDemand: 'حسب الطلب', temporarilyUnavailable: 'غير متوفر مؤقتاً', busy: 'مشغول حالياً', availableService: 'متاح' },
  pricing: { fixed: 'سعر ثابت', tiered: 'حسب الكمية', startsAt: 'يبدأ من', byRequest: 'السعر عند التواصل' },
  payments: { cash: 'كاش', cliq: 'CliQ أو تحويل', credit: 'آجل', cheque: 'شيكات' },
  paymentLabel: 'طرق الدفع',
  price: { tiersTitle: 'سعر الوحدة حسب الكمية', byRequest: 'السعر عند التواصل', startsAt: 'يبدأ من', estimate: 'القيمة التقديرية', estimateNote: 'تقدير غير ملزم، السعر النهائي يُتفق عليه مع المورد.' },
  minOrder: (n: number, unit: string) => `الحد الأدنى للطلب: ${n} ${unit}`,
  multiples: (n: number) => `بمضاعفات ${n}`,
  minOrderLine: (n: number, unit: string) => `الحد الأدنى للطلب لهذا الإعلان ${n} ${unit}.`,
  multiplesLine: (n: number) => `يُطلب بمضاعفات ${n}.`,
  quantity: (unit: string) => `الكمية (${unit})`,
  details: {
    priceLabel: 'السعر',
    minOrderLabel: t('market.tierMinOrder'),
    deliversLabel: 'التوصيل',
    hoursLabel: 'ساعات التواصل',
    nowAvailable: 'متاح الآن',
    offHoursBadge: 'خارج ساعات التواصل',
    saveLabel: 'احفظ الإعلان',
    removeSaveLabel: 'إزالة الحفظ',
    title: 'تفاصيل الإعلان',
    listingNo: (id: string) => `الإعلان ${id}`,
    views: (n: number) => (n === 0 ? '' : n === 1 ? 'شوهد مرة واحدة' : n === 2 ? 'شوهد مرتين' : n <= 10 ? `شوهد ${n} مرات` : `شوهد ${n} مرة`),
    dealing: 'معلومات التعامل',
    supplier: 'المورد',
    options: (n: number) => `الخيارات المتاحة (${n})`,
    description: 'الوصف',
    similar: 'إعلانات مشابهة',
    noticeLine: 'مايكرو يربطك بالمورد فقط، ولا يتدخل في الاتفاق أو الدفع.',
    staleFresh: 'قد لا يكون محدّثاً. أكّد التوفر مع المورد قبل الالتزام.',
    staleTemp: 'غير متوفر مؤقتاً. يمكنك السؤال عن موعد التوفر.',
    staleBusy: 'مشغول حالياً. يمكنك السؤال عن أقرب موعد.',
    more: { share: 'شارك', report: 'أبلغ عن الإعلان', reported: 'أبلغت عن هذا الإعلان.' },
    otherFrom: (name: string, n: number) => `إعلانات أخرى من ${name} (${n})`,
    /* هـ.3: تسمية ذيل صف المورد في تفاصيل الإعلان — الصف كله يُضغط
     * ويفتح نتائج المورد (M-04)، والتسمية تقرأ وجهة الضغط. */
    otherListings: 'إعلانات أخرى',
    call: 'اتصل',
    whatsapp: 'واتساب',
    copyNumber: 'انسخ الرقم',
    copied: 'نُسخ الرقم',
    offHours: (hours: string) => `خارج ساعات التواصل (${hours})، قد يتأخر الرد.`,
    dailyLimit: 'تجاوزت حد التواصل اليومي. حاول غداً.',
    numberFailed: t('contact.numberError'),
    supplierBar: { quickUpdate: 'تحديث سريع', edit: 'عدّل' },
    stats: { period7: '7 أيام', period30: '30 يوماً', views: 'مشاهدات', contacts: 'تواصل', callN: (n: number) => `اتصال ${n}`, whatsappN: (n: number) => `واتساب ${n}`, saves: 'حفظ' },
  },
  saved: {
    title: 'المحفوظة',
    count: (n: number) => countedListings(n, false),
    empty: { title: 'لا إعلانات محفوظة بعد.', body: 'احفظ الإعلانات لترجع إليها بسرعة.', action: 'تصفح السوق' },
    remove: 'أزل',
    unavailable: 'لم يعد متاحاً',
    priceChanged: 'تغيّر السعر',
  },
  login: {
    call: 'سجّل دخولك للتواصل مع المورد',
    save: 'ادخل لتحفظه',
    report: 'سجّل دخولك للإبلاغ عن الإعلان',
    add: 'سجّل دخولك لتضيف إعلاناً',
    mine: 'سجّل دخولك لترى إعلاناتك',
    saved: 'سجّل دخولك لترى المحفوظة',
    body: 'نحفظه في حسابك، فتجده متى رجعت.',
    // R4-47: مسار إنشاء الحساب في وجه الدخول نفسه (نمط بوابة الدليل V-03).
    createAccount: 'ليس لديك حساب؟ أنشئ حسابًا',
  },
  safety: { title: 'نصيحة قبل التواصل', body: 'قبل ما تتفق: تأكد من المورد والبضاعة قبل أي دفعة، وتجنب تحويل دفعات مقدمة لمورد لا تعرفه.', ok: 'فهمت، تابع' },
  report: { title: 'أبلغ عن الإعلان', send: 'أرسل البلاغ', details: 'تفاصيل', optional: 'اختياري', reasons: ['معلومات مضللة', 'خارج نطاق السوق', 'محتوى مزعج أو مكرر', 'الرقم لا يعمل', 'احتيال', 'سبب آخر'], otherReason: 'سبب آخر' },
  reached: { title: 'هل وصلت للمورد؟', yes: 'نعم', no: 'لا', whatHappened: 'ما الذي حدث؟', send: 'أرسل', reasons: ['لم يرد', 'الرقم غير صحيح', 'غير متوفر', 'سبب آخر'] },
  editor: {
    back: 'رجوع',
    close: 'إغلاق',
    addPhotoWithCount: (n: number) => `أضف صورة (${n})`,
    /* تسمية سعر الوحدة وشرحها المجرور (المحرر S-05 والتحديث السريع S-02). */
    pricePerUnit: (unit: string) => `سعر ${unit || 'الوحدة'}`,
    minOrderUnitHelp: (unit: string) => `ب${unit || 'الوحدة'}`,
    /* ورقة الوحدة (S-05): صف «أخرى» وحقل الاسم. */
    unitOtherRow: (v: string) => `أخرى: ${v || 'اكتب اسم الوحدة'}`,
    unitOtherPlaceholder: 'اكتب اسم الوحدة',
    unitNameField: 'اسم الوحدة',
    unitCharsLimit: 'حتى 15 حرفاً',
    from: 'من',
    to: 'إلى',
    /* القاموس 0.4.1: «الاتصال» القناة (الزر «اتصل»). */
    callChannel: 'الاتصال',
    noWhatsapp: 'بلا واتساب',
    step: (n: number) => `الخطوة ${n} من 3`,
    editPrefix: 'عدّل الإعلان · ',
    preview: 'المعاينة',
    stepNames: { 1: 'الإعلان', 2: 'السعر', 3: 'التعامل والتواصل' },
    previewBody: 'هكذا يظهر إعلانك.',
    previewInMarket: 'في السوق',
    showFull: 'اعرض الإعلان كما سيظهر',
    previewOnly: 'للمعاينة فقط.',
    next: 'التالي',
    saveDraft: 'احفظ كمسودة',
    photos: 'الصور',
    photosHelpProduct: 'صور واضحة لما تبيعه.',
    photosHelpService: 'صور من أعمال سابقة.',
    photosError: 'أضف صورة واحدة على الأقل.',
    titleField: 'العنوان',
    titlePlaceholder: 'كراتين شحن مضلعة 40×30 سم',
    titleError: 'اكتب عنواناً من 8 أحرف على الأقل.',
    categoryField: 'القسم',
    categoryError: 'اختر القسم.',
    otherKindField: 'منتج أم خدمة؟',
    otherKindError: 'اختر منتجاً أو خدمة.',
    product: 'منتج',
    service: 'خدمة',
    conditionField: 'الحالة',
    conditionError: 'اختر حالة المنتج.',
    jordanField: 'صنع في الأردن',
    descriptionField: 'الوصف',
    descriptionHelpProduct: 'اذكر المقاسات، والمواصفات، ومدة التجهيز، وأي شرط للطلب.',
    descriptionHelpService: 'اذكر ما تشمله الخدمة، ومدة التنفيذ، وخبرتك.',
    descriptionError: 'اكتب وصفاً من 20 حرفاً على الأقل.',
    pricingField: 'طريقة التسعير',
    pricingError: 'اختر طريقة التسعير.',
    pricingFixedHelp: 'سعر واحد للوحدة',
    pricingTieredHelp: 'سعر الوحدة يقل مع الكمية',
    pricingStartsAtHelp: 'أقل سعر، والنهائي حسب العمل',
    pricingByRequestHelp: 'تتفق على السعر مع كل مشترٍ',
    unitField: 'وحدة البيع',
    unitError: 'اختر وحدة البيع.',
    unitOtherField: 'اسم الوحدة',
    minOrderField: t('market.tierMinOrder'),
    minOrderError: 'اكتب أقل كمية تقبلها.',
    multipleField: 'المضاعف',
    multipleHelp: 'مثلاً 10 إن كنت تبيع بالعشرات.',
    multipleMustDivide: (n: number) => `الحد الأدنى للطلب يجب أن يكون من مضاعفات ${n}.`,
    priceField: (unit: string) => `سعر ${unit}`,
    priceServiceField: 'سعر الخدمة',
    priceStartsAtField: 'يبدأ من',
    priceError: t('editor.priceRequired'),
    tiers: 'الشرائح',
    tiersMin: 'أضف شريحتين على الأقل.',
    tierQty: 'من كمية',
    tierQtyLocked: t('tier.firstFromCaption'),
    tierQtyBelowPrev: (n: number) => `اكتب كمية أكبر من ${n}.`,
    tierQtyAboveNext: (n: number) => `اكتب كمية أقل من ${n}.`,
    tierPriceAbovePrev: (p: string) => `سعر الوحدة هنا يجب ألا يزيد عن ${p}.`,
    tierSave: 'احفظ الشريحة',
    addTier: 'أضف شريحة',
    priceNoteField: 'ملاحظة السعر',
    priceNotePlaceholder: 'يختلف حسب الكمية والمقاس',
    availabilityField: 'التوفر',
    availabilityError: 'اختر التوفر.',
    optionsTitle: 'للمنتج أحجام أو أنواع بأسعار مختلفة؟',
    optionsSection: 'الخيارات',
    addOption: 'أضف خياراً',
    optionName: 'اسم الخيار',
    optionNameDup: 'هذا الاسم مستعمل في خيار آخر.',
    optionMinOrder: t('market.tierMinOrder'),
    optionAvailability: 'التوفر',
    optionSave: 'احفظ الخيار',
    locationField: 'الموقع',
    locationError: 'اختر المدينة والمنطقة.',
    pickupField: 'التوصيل',
    deliver: 'توصيل متاح',
    pickupOnly: 'استلام فقط',
    pickupError: 'اختر طريقة الاستلام.',
    deliverToField: 'يوصّل إلى',
    servesInField: 'يخدم في',
    deliverCitiesError: 'اختر مدينة واحدة على الأقل.',
    paymentsField: 'طرق الدفع',
    paymentsError: 'اختر طريقة دفع واحدة على الأقل.',
    phoneField: 'رقم الاتصال',
    phoneError: 'اكتب رقماً أردنياً صحيحاً، مثل 0791234567.',
    whatsappField: 'واتساب',
    whatsappSame: 'نفس رقم الاتصال',
    whatsappOther: 'رقم آخر',
    whatsappNone: 'لا يوجد',
    whatsappLandline: 'الرقم الأرضي لا يعمل على واتساب.',
    whatsappNumberField: 'رقم واتساب',
    channelField: 'القناة المفضلة',
    channelHelp: 'تظهر أولاً في إعلانك.',
    hoursField: 'ساعات التواصل',
    hoursAny: 'في أي وقت',
    hoursSet: 'أوقات محددة',
    hoursDaysError: 'اختر يوماً واحداً على الأقل.',
    hoursRangeError: 'اجعل وقت النهاية بعد وقت البداية.',
    // R4-36: تحليل رقمي يقبل «9:00 ص إلى 5:00 م» — لا مقارنة نصية.
    hoursFormatError: 'اكتب وقتاً بالأرقام، مثل 9:00 ص.',
    summaryBanner: 'معبأة من إعلانك السابق، عدّل ما تحتاج.',
    summaryGroups: { place: 'المكان والتوصيل', payment: 'الدفع', contact: 'التواصل' },
    editGroup: 'عدّل',
    submitReview: 'أرسل للمراجعة',
    submitTrusted: 'انشر',
    submitLineReview: 'نراجع الإعلانات عادةً خلال ساعات، ونبلغك فور النشر.',
    submitLineTrusted: 'سيظهر إعلانك في السوق فوراً.',
    submitLineVerify: (phone: string) => `سنتصل بك على ${phone} للتحقق قبل النشر.`,
    offline: 'أنت غير متصل. نحفظ إعلانك على هذا الجهاز، ونرفعه عند عودة الاتصال.',
    exitTitle: 'لديك تغييرات لم تُحفظ.',
    exitSave: 'احفظ كمسودة',
    exitContinue: 'تابع التعديل',
    exitDiscard: 'تجاهل التغييرات',
    adminNote: (reason: string) => `طلبت الإدارة تعديلاً: ${reason}.`,
    editKeepsPublished: 'إعلانك المنشور يبقى ظاهراً كما هو حتى نقبل التعديل.',
  },
  mine: {
    title: 'إعلاناتي',
    startTitle: 'ابدأ البيع في السوق.',
    // R4-39: فعل بطاقة البدء صادق — يفتح بيانات المورد (الخطوة الأولى
    // للبيع) لا محرر الإعلان مباشرة.
    startCta: 'ابدأ البيع',
    start1: 'اعرض ما تبيعه لأصحاب المشاريع في الأردن.',
    start2: 'يتواصلون معك مباشرة باتصال أو واتساب.',
    start3: 'ترى كم شخصاً شاهد إعلانك وتواصل معك.',
    vendorRow: 'بيانات المورد',
    verifyRow: 'التوثيق',
    /* §5: «حسابك كمورد» — آخر الشاشة P5 بصفين. */
    accountHeading: 'حسابك كمورد',
    verifyRows: { none: 'وثّق نشاطك لتظهر شارة "موثّق" على إعلاناتك.', inReview: 'نراجع الورقة.', rejected: 'السبب' },
    verifyStates: { none: 'غير موثّق', inReview: 'قيد المراجعة', verified: 'موثّق', rejected: 'لم يُقبل' },
    stats30: 'آخر 30 يوماً',
    stats: { published: 'منشورة', views: 'مشاهدات', contacts: 'تواصل' },
    /* §5: المجموعات الثابتة بالترتيب — بلا رقائق ولا تبويبات. */
    groups: { needsAction: 'تحتاج إجراء', inReview: 'قيد المراجعة', published: 'منشورة', paused: 'موقوفة', drafts: 'مسودات' },
    /* §5 الحالة الفارغة (بعد قبول البيانات وبلا إعلانات). */
    empty: 'لم تنشر إعلاناً بعد.',
    noMatch: (q: string) => `لا إعلانات تطابق "${q}".`,
    meta: {
      needsAvailability: (days: number) => `يُخفى بعد ${days} أيام إن لم تؤكد توفره.`,
      hidden: (date: string) => `أُخفي ${date}.`,
      /* §5 «ما يُحذف»: كلمة «السبب:» — السطر نفسه سبب. */
      lastEdit: (t: string) => `آخر تعديل ${t}.`,
      /* §5: السطر الثالث للمنشورة — «88 مشاهدة · 2 تواصل». */
      publishedLine: (v: string, c: string) => `${v} مشاهدة\u00A0·\u00A0${c} تواصل`,
      rowTime: {
        needsAvailability: (days: number) => `يُخفى بعد ${days} أيام إن لم تؤكد توفره`,
        hidden: (date: string) => `أُخفي ${date}`,
        lastEdit: (t: string) => `آخر تعديل ${t}`,
      },
      /* §5 الحركة: Toast بعد كل فعل ينقل إعلاناً بين المجموعات. */
      confirmed: 'أُكّد التوفر.',
      republished: 'أُعيد نشره.',
      resumed: 'أُعيد إظهاره.',
    },
    searchPlaceholder: 'ابحث في إعلاناتك',
    options: 'خيارات أخرى',
    /* أزرار الصف السريعة (قرار 11 وقاموس 0.4.1: الفعل باسمه في كل مكان). */
    quick: { complete: 'أكمل الإعلان', resend: 'عدّل وأعد الإرسال', quickUpdate: 'تحديث سريع', confirm: 'أكّد التوفر', republish: 'أعد النشر', resume: 'أعد الإظهار' },
    editPendingReview: 'تعديل قيد المراجعة',
    actionsLabel: 'إجراءات إعلاناتي',
    /* البند 164: خيارا ورقة «خيارات أخرى» لإعلان المورد نفسه — تفتحان
     * ورقة التأكيد المكتوبة (S-09). */
    moreRows: { pause: 'أوقف الإعلان', delete: 'احذف نهائياً' },
    startRows: { listings: 'إعلاناتك', contact: 'التواصل', views: 'المشاهدات' },
  },
  vendor: {
    title: 'بيانات المورد',
    body: 'تظهر على كل إعلاناتك.',
    // R4-39: سياق أول مرة — لماذا يُسأل عن اسمه ونوعه قبل الإعلان.
    bodyFirst: 'قبل أول إعلان: تظهر بياناتك على كل إعلاناتك.',
    kindField: 'نوع المورد',
    nameField: 'الاسم المعروض',
    nameHelp: 'اسم نشاطك أو اسمك.',
    nameError: 'اكتب اسماً من حرفين على الأقل.',
    kinds: ['مصنّع', 'مستورد', 'موزّع', 'تاجر جملة', 'محل', 'منتج محلي', 'مقدم خدمة'],
    kindError: 'اختر نوعاً.',
    terms: 'أوافق على شروط السوق',
    readTerms: 'اقرأ الشروط',
    termsError: 'وافق على الشروط لتنشر.',
    termsUpdated: 'تحدّثت شروط السوق. وافق عليها لتنشر.',
    next: 'تابع',
    save: 'احفظ',
    renameVerified: 'تغيير الاسم يعيد التوثيق إلى المراجعة.',
    verify: 'التوثيق',
  },
  verifySheet: {
    title: 'وثّق نشاطك',
    body: 'ارفع صورة السجل التجاري أو رخصة المهن. تراجعها الإدارة، ولا يراها أحد غيرها. بعد القبول تظهر شارة "موثّق" على إعلاناتك.',
    docKind: 'نوع الورقة',
    registry: 'السجل التجاري',
    license: 'رخصة المهن',
    photo: 'صورة الورقة',
    submit: 'أرسل للتوثيق',
    resubmit: 'أعد الرفع',
    inReview: 'قيد المراجعة',
    inReviewBody: 'نراجع الورقة، ونبلغك بالنتيجة.',
    verifiedBody: 'تظهر الشارة على كل إعلاناتك.',
    badgeVerified: 'موثّق',
    removePhoto: 'أزل الصورة',
    addPhoto: 'أضف صورة الورقة',
    rejectedBanner: (reason: string) => `لم تُقبل الورقة: ${reason}.`,
  },
  quick: {
    title: 'تحديث سريع',
    sub: (title: string, id: string) => `${title} · الإعلان ${id}`,
    note: 'يسري فوراً بلا مراجعة، ويُحتسب تأكيداً للتوفر.',
    minOrderField: t('market.tierMinOrder'),
    multipleField: 'المضاعف',
    otherNote: 'لتغيير غير ذلك، استعمل "عدّل".',
    save: 'احفظ',
  },
  confirm: {
    pauseTitle: 'أوقف الإعلان؟',
    pauseBody: 'يختفي من السوق حتى تعيد إظهاره.',
    pause: 'أوقف',
    keep: 'ابقِه ظاهراً',
    deleteTitle: 'احذف الإعلان نهائياً؟',
    deleteBody: 'سيُحذف الإعلان نهائياً ولن يظهر لأحد. لا يمكن التراجع.',
    delete: 'احذف نهائياً',
    noDelete: 'لا تحذف',
  },
  limit: {
    title: 'وصلت إلى حد الإعلانات.',
    body: 'لديك 50 إعلاناً فعالاً، وهو الحد. أوقف إعلاناً قديماً أو احذفه لتضيف جديداً.',
    openMine: 'افتح إعلاناتي',
    dupTitle: 'لديك إعلان مطابق.',
    openListing: 'افتح الإعلان',
    backEdit: 'ارجع للتعديل',
  },
  install: {
    title: 'أضف مايكرو لشاشتك الرئيسية',
    body: 'لتصلك تنبيهات إعلاناتك.',
    steps: ['اضغط زر المشاركة في أسفل Safari.', 'اختر "إضافة إلى الشاشة الرئيسية".', 'افتح مايكرو من الأيقونة الجديدة.'],
    androidNoPrompt: 'افتح قائمة المتصفح ⋮، ثم اختر "إضافة إلى الشاشة الرئيسية".',
    addNow: 'أضف الآن',
    notNow: 'ليس الآن',
  },
  location: {
    searchPlaceholder: 'ابحث عن مدينة أو منطقة',
    searchCityOnly: 'ابحث عن مدينة',
    searchIn: (city: string) => `ابحث في مناطق ${city}`,
    topAreas: 'الأكثر إعلانات',
    allAreas: 'كل المناطق',
    showEmpty: (n: number) => `عرض المناطق التي لا إعلانات فيها (${n})`,
    wholeCity: (city: string) => `كل ${city}`,
    allCities: 'كل المدن',
    apply: 'اعتمد',
    clear: 'امسح',
    noResults: 'لا مكان بهذا الاسم.',
    myArea: (city: string) => `منطقتي (${city})`,
    myAreaPlain: 'منطقتي',
    change: 'غيّر',
    cityLabel: 'مدينة',
    whereProject: 'أين مشروعك؟',
    /* ملخص المختار من مدينة (M-08/3) بقواعد العدد 10.6. */
    oneArea: 'منطقة واحدة',
    twoAreas: 'منطقتان',
    nAreas: (n: number) => `${n} مناطق`,
    selectedChips: 'الموقع المختار',
  },
  results: {
    title: 'النتائج',
    all: 'كل الإعلانات',
    latest: 'أحدث الإعلانات',
    searchLine: (q: string) => `بحث: ${q}`,
    inCategoryOnly: (c: string) => `النتائج في ${c} فقط.`,
    searchAll: 'ابحث في كل السوق',
    noSearch: (q: string) => `لا نتائج لـ"${q}".`,
    noSearchBody: 'جرّب كلمة أخرى أو تصفح الأقسام.',
    noneWithFilters: 'لا نتائج بهذه الفلاتر.',
    removeOne: (f: string, n: number) => `أزل "${f}" لترى ${n} إعلاناً`,
    clearAll: 'امسح الفلاتر',
    browseCats: 'تصفح الأقسام',
    emptyCat: (c: string) => `لا إعلانات في ${c} بعد.`,
    addFirst: 'كن من أول الموردين واعرض ما تبيعه لأصحاب المشاريع.',
    marketEmpty: 'السوق في بدايته.',
    emptySub: (s: string) => `لا إعلانات في ${s} بعد.`,
    showAllOf: (c: string) => `اعرض كل ${c}`,
    browseOtherCats: 'تصفح أقساماً أخرى',
    clearSearch: 'امسح البحث',
    /* §2.3/S06: فعل الأمر من النموذج («اعرض 5 إعلانات») — أمر
     * المطابقة 26/12: كانت «عرض». */
    viewN: (n: number) => (n === 1 ? 'اعرض إعلاناً واحداً' : n === 2 ? 'اعرض إعلانين' : n <= 10 ? `اعرض ${n} إعلانات` : `اعرض ${n} إعلاناً`),
    noResultsBtn: 'لا نتائج',
    viewResults: 'عرض النتائج',
    clearFilter: 'امسح الفلتر',
    showAll: (n: number) => `عرض الكل (${n})`,
    hideAll: t('market.showLess'),
    supplierTitle: (name: string) => `إعلانات ${name}`,
  },
  more: { options: 'خيارات أخرى', share: 'شارك' },
} as const;

/* ── تطبيع البحث (M-16: أ إ آ ا، ة ه، ى ي، بلا تشكيل، والرقمان متكافئان) ── */
export function normalizeMarketText(s: string): string {
  return s
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .toLowerCase()
    .trim();
}

/** نص بحث الإعلان: العنوان والوصف والقسم والمورد والمنطقة (M-16). */
export function marketListingSearchText(l: MarketListing): string {
  const cat = marketCategoryById(l.category);
  const supplier = marketSupplierById(l.supplierId);
  return normalizeMarketText(
    [l.title, l.description, cat?.name ?? '', l.sub, cat?.short ?? '', supplier?.name ?? '', l.area, l.city, cat ? latinOfCategory(cat) : ''].join(' '),
  );
}

function latinOfCategory(_c: MarketCategory): string {
  return '';
}
void latinOfCategory;

/** بحث المواقع (M-08: العربي واللاتيني معاً). */
export function locationSearchText(city: string, area?: string): string {
  const c = MARKET_CITIES.find((x: { name: string }) => x.name === city);
  if (!area) return normalizeMarketText(`${city} ${c?.latin ?? ''} مدينة`);
  return normalizeMarketText(`${area} ${city} ${c?.latin ?? ''} ${(c && c.areaLatin[area]) || ''}`);
}

/* ── صيغ العدد (10.6 و0.5) ── */
export function countedListings(n: number, withView = false): string {
  const base = n === 0 ? 'لا إعلانات' : n === 1 ? 'إعلان واحد' : n === 2 ? 'إعلانان' : n <= 10 ? `${n} إعلانات` : n <= 99 ? `${n} إعلاناً` : `${n} إعلان`;
  return withView ? base : base;
}

/** صيغة الوحدة مع العدد (3.6: 3-10 جمع، وما عداه مفرد). */
export function unitWithCount(n: number, unitId: string | undefined): string {
  if (!unitId) return '';
  if (unitId === 'other') return '';
  const u = marketUnitById(unitId);
  if (!u) return '';
  return Number.isInteger(n) && n >= 3 && n <= 10 ? u.few : u.one;
}

/** «/ كرتونة» بعد السعر — المفرد دائماً (0.5). */
export function unitSingular(unitId: string | undefined): string {
  if (!unitId) return '';
  if (unitId === 'other') return '';
  return marketUnitById(unitId)?.one ?? '';
}

/** «سعر الكرتونة» — المعرّف. */
export function unitOfForm(unitId: string | undefined): string {
  if (!unitId) return '';
  if (unitId === 'other') return 'الوحدة';
  return marketUnitById(unitId)?.of ?? '';
}

/* ── أيقونات الأقسام (3.7) ── */
export function categoryIcon(id: string, size: 14 | 16 | 20 | 24 = 24): ReactNode {
  switch (id) {
    case 'packaging': return <CategoryPackagingIcon size={size} />;
    case 'food': return <CategoryFoodIcon size={size} />;
    case 'produce': return <CategoryProduceIcon size={size} />;
    case 'textiles': return <CategoryTextilesIcon size={size} />;
    case 'wood': return <CategoryWoodIcon size={size} />;
    case 'construction': return <CategoryConstructionIcon size={size} />;
    case 'printing': return <CategoryPrintingIcon size={size} />;
    case 'cleaning': return <CategoryCleaningIcon size={size} />;
    case 'cosmetics': return <CategoryCosmeticsIcon size={size} />;
    case 'tools': return <CategoryToolsIcon size={size} />;
    case 'restaurant': return <CategoryRestaurantIcon size={size} />;
    case 'industrial': return <CategoryIndustrialIcon size={size} />;
    case 'store': return <CategoryStoreIcon size={size} />;
    case 'salon': return <CategorySalonIcon size={size} />;
    case 'tech': return <CategoryTechIcon size={size} />;
    case 'maintenance': return <CategoryMaintenanceIcon size={size} />;
    case 'transport': return <CategoryTransportIcon size={size} />;
    case 'contracting': return <CategoryContractingIcon size={size} />;
    case 'business': return <CategoryBusinessIcon size={size} />;
    default: return <CategoryOtherIcon size={size} />;
  }
}

/* ── ساعة الإعلان: رتبة الوقت للترتيب وفلتر النشر ── */
const RECENT_ORDER: readonly string[] = ['الآن', 'منذ دقيقة', 'منذ ساعة', 'منذ ساعتين', 'منذ 3 ساعات', 'منذ 4 ساعات', 'منذ 5 ساعات', 'منذ 6 ساعات'];

/** R4-37: رتبة الوقت نسبياً (الأحدث أصغر) — مرتبة «إعلاناتي» الزمني
 * نفسه الذي ترتب به شبكة «أحدث الإعلانات»، مرصودة للشاشات. */
export function postedRank(postedAt: string): number {
  const r = RECENT_ORDER.indexOf(postedAt);
  if (r >= 0) return r;
  if (postedAt === 'أمس') return 10;
  if (postedAt.startsWith('منذ يومين')) return 11;
  const days = Number.parseInt(postedAt.replace(/[^٠-٩0-9]/g, ''), 10);
  // R4-37: «يوم» و«يوماً» و«يومين» والجمع «أيام» كلها أيام النسب
  // (كان الجمع «منذ 4 أيام» يسقط إلى خانة التواريخ 30 فيتقدم عليها ما
  // هو أقدم منه) — والأرقام العربية تُقرأ أيضاً.
  if ((postedAt.includes('يوم') || postedAt.includes('أيام')) && Number.isFinite(days)) return 10 + days;
  if (postedAt.includes('أسبوع')) return 20;
  if (postedAt.includes('شهر')) return 32;
  return 30; // تاريخ
}

function postedBucket(postedAt: string): 'day' | 'week' | 'month' {
  const rank = postedRank(postedAt);
  if (rank <= 9) return 'day';
  if (rank <= 13) return 'week';
  return 'month';
}

/** MICRO-R7 (10-search §5): سعر الإعلان للمقارنة فلساً — الثابت
 *  و«يبدأ من» برقمه، والشرائح بأقل شريحتها، و«عند التواصل» بلا سعر
 *  (null) فلا تدخل حدود السعر وترتب آخر قائمة «الأرخص». */
export function listingPriceFils(l: MarketListing): number | null {
  if (l.pricing === 'fixed' || l.pricing === 'startsAt') {
    return l.price != null ? Math.round(l.price * 1000) : null;
  }
  if (l.pricing === 'tiered' && l.tiers && l.tiers.length > 0) {
    return Math.round(Math.min(...l.tiers.map((t) => t.price)) * 1000);
  }
  return null;
}

/* ── محرك الفلاتر (3.9) ── */
export function applyMarketFilters(listings: readonly MarketListing[], filters: MarketFilters, myArea: MarketState['myArea']): MarketListing[] {
  let out = listings.filter((l) => l.status === 'published');
  if (filters.category) out = out.filter((l) => l.category === filters.category);
  if (filters.sub) out = out.filter((l) => l.sub === filters.sub);
  if (filters.locations.length) {
    out = out.filter((l) =>
      filters.locations.some((loc) => {
        const [city, area] = loc.split(':');
        if (area) return l.city === city && l.area === area;
        return l.city === city;
      }),
    );
  }
  if (filters.delivers.length) {
    out = out.filter((l) => {
      const cities = Array.isArray(l.delivers) ? l.delivers : l.delivers === 'all' ? MARKET_CITY_NAMES : [];
      return filters.delivers.some((d) => (d === 'myArea' ? myArea.city != null && (cities.includes(myArea.city) || l.city === myArea.city) : cities.includes(d)));
    });
  }
  if (filters.payments.length) out = out.filter((l) => filters.payments.some((p) => l.payments.includes(p)));
  if (filters.pricing.length) out = out.filter((l) => filters.pricing.includes(l.pricing));
  if (filters.condition.length) out = out.filter((l) => l.condition != null && filters.condition.includes(l.condition));
  if (filters.availability.length) out = out.filter((l) => filters.availability.includes(l.availability));
  /* MICRO-R7 (3/10 §4.9): نافذة النشر تراكمية — «آخر أسبوع» تشمل ما
   *  نشر في آخر 24 ساعة كذلك (كانت مساواة الحاوية تستثنيه فأعطى
   *  «آخر أسبوع» صفراً في أقسام كل حديثها في يومها). */
  if (filters.postedWithin) {
    const WINDOW_RANK: Record<'day' | 'week' | 'month', number> = { day: 1, week: 2, month: 3 };
    out = out.filter((l) => WINDOW_RANK[postedBucket(l.postedAt)] <= WINDOW_RANK[filters.postedWithin!]);
  }
  if (filters.verifiedOnly) out = out.filter((l) => marketSupplierById(l.supplierId)?.verified ?? false);
  if (filters.madeInJordan) out = out.filter((l) => l.madeInJordan === true);
  /* MICRO-R7 (10-search §5): حدود السعر بالفلس — بلا سعر لا يدخل. */
  if (filters.priceMin != null) out = out.filter((l) => (listingPriceFils(l) ?? -1) >= filters.priceMin!);
  if (filters.priceMax != null) out = out.filter((l) => (listingPriceFils(l) ?? Number.MAX_SAFE_INTEGER) <= filters.priceMax!);
  // الترتيب (3.10): الأحدث، أو الأقرب (منطقتي ثم مدينتها ثم من يوصّل إليها ثم البقية)، أو الأكثر تواصلاً.
  const rank = (l: MarketListing): number[] => {
    if (filters.sort === 'mostContacted') return [-l.contacts30d, postedRank(l.postedAt)];
    if (filters.sort === 'cheapest') {
      /* الأرخص (10-search §5): السعر صاعداً وبلا سعر آخر القائمة. */
      const fils = listingPriceFils(l);
      return [fils == null ? 1 : 0, fils ?? 0, postedRank(l.postedAt)];
    }
    if (filters.sort === 'nearest') {
      const cities = Array.isArray(l.delivers) ? l.delivers : l.delivers === 'all' ? MARKET_CITY_NAMES : [];
      const inMyArea = myArea.city != null && l.city === myArea.city && (myArea.area == null || l.area === myArea.area);
      const inMyCity = myArea.city != null && l.city === myArea.city;
      const deliversToMe = myArea.city != null && cities.includes(myArea.city);
      return [inMyArea ? 0 : inMyCity ? 1 : deliversToMe ? 2 : 3, postedRank(l.postedAt)];
    }
    return [postedRank(l.postedAt)];
  };
  const sorted = [...out].sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    for (let i = 0; i < ra.length; i++) {
      const d = (ra[i] ?? 0) - (rb[i] ?? 0);
      if (d !== 0) return d;
    }
    return 0;
  });
  // «غير متوفر» و«مشغول» في آخر النتائج دائماً (3.9).
  return [...sorted.filter((l) => l.availability === 'available' || l.availability === 'onDemand'), ...sorted.filter((l) => l.availability !== 'available' && l.availability !== 'onDemand')];
}

/** عدد الإعلانات مع فلتر واحد معدّل — أعداد القيم في ورقة الفلتر (M-05). */
export function countWithFilter(listings: readonly MarketListing[], filters: MarketFilters, key: keyof MarketFilters, value: unknown, myArea: MarketState['myArea']): number {
  const next: MarketFilters = { ...filters, [key]: value } as MarketFilters;
  return applyMarketFilters(listings, next, myArea).length;
}

/** ما فلاتر الشاشة الحالية بحسب نوع القسم (3.9: الفلاتر الخاصة بنوع واحد تختفي). */
export function marketFilterIds(categoryId: string | null): string[] {
  const cat = categoryId ? marketCategoryById(categoryId) : null;
  const isProduct = cat ? (cat.kind === 'both' ? true : cat.kind === 'product') : true;
  const base = ['location', 'delivers', 'payments', 'verified', 'posted', 'pricing', 'availability'];
  return isProduct ? [...base.slice(0, 5), 'condition', ...base.slice(5)] : base;
}

/* ── حالات الإعلان التسع (3.1) ── */
export interface ListingStatusMeta {
  label: string;
  tone: 'neutral' | 'info' | 'waiting' | 'problem' | 'done';
  icon: string;
  /* §5: «تحتاج إجراء» تجمع هذه الحالات الأربع (مرفوض، يحتاج تعديلاً،
   * يحتاج تأكيد التوفر، مخفي) — المجموعة مكان التبويب المحذوف. */
  needsAction?: boolean;
  quick: 'complete' | 'resend' | 'quickUpdate' | 'confirm' | 'republish' | 'resume' | null;
  more: readonly string[];
}

export const LISTING_STATUS_META: Record<string, ListingStatusMeta> = {
  draft: { label: 'مسودة', tone: 'neutral', icon: 'draft', quick: 'complete', more: ['delete'] },
  inReview: { label: 'قيد المراجعة', tone: 'info', icon: 'inReview', quick: null, more: ['edit', 'toDrafts', 'delete'] },
  needsEdits: { label: 'يحتاج تعديلاً', tone: 'waiting', icon: 'needsEdits', needsAction: true, quick: 'resend', more: ['delete'] },
  rejected: { label: 'مرفوض', tone: 'problem', icon: 'rejected', needsAction: true, quick: 'resend', more: ['delete'] },
  published: { label: 'منشور', tone: 'done', icon: 'published', quick: 'quickUpdate', more: ['confirm', 'edit', 'share', 'pause', 'delete'] },
  needsAvailability: { label: 'يحتاج تأكيد التوفر', tone: 'waiting', icon: 'needsAvailability', needsAction: true, quick: 'confirm', more: ['quickUpdate', 'edit', 'pause', 'delete'] },
  hidden: { label: 'مخفي لعدم التأكيد', tone: 'waiting', icon: 'hidden', needsAction: true, quick: 'republish', more: ['edit', 'delete'] },
  paused: { label: 'موقوف', tone: 'neutral', icon: 'paused', quick: 'resume', more: ['edit', 'delete'] },
  pausedByAdmin: { label: 'موقوف من الإدارة', tone: 'problem', icon: 'pausedAdmin', quick: null, more: [] },
};

/** أفعال قائمة «⋯» بأسمائها (S-01). */
export const LISTING_ACTION_LABELS: Record<string, string> = {
  edit: 'عدّل',
  share: 'شارك',
  pause: 'أوقف',
  delete: 'احذف',
  toDrafts: 'اسحب إلى المسودات',
  confirm: 'أكّد التوفر',
  quickUpdate: 'تحديث سريع',
};

/** وسم البطاقة الواحد فوق الصورة (قرار 5) — أول وسائل الأسبقية. */
export function listingCardTag(l: MarketListing, isMine: boolean): { label: string; fullLabel: string; kind: 'used' | 'jordan' | 'unavailable' | 'busy' | 'mine' } | null {
  if (isMine) return { label: 'إعلانك', fullLabel: 'إعلانك', kind: 'mine' };
  if (l.availability === 'temporarilyUnavailable') return { label: 'غير متوفر', fullLabel: 'غير متوفر مؤقتاً', kind: 'unavailable' };
  if (l.availability === 'busy') return { label: 'مشغول', fullLabel: 'مشغول حالياً', kind: 'busy' };
  if (l.condition === 'used') return { label: 'مستعمل', fullLabel: 'مستعمل', kind: 'used' };
  if (l.madeInJordan) return { label: 'صنع في الأردن', fullLabel: 'صنع في الأردن', kind: 'jordan' };
  return null;
}

/** وسم أيقونة (2.1.1: أيقونة الوسم StatusBadge). */
export function cardTagIcon(kind: 'used' | 'jordan' | 'unavailable' | 'busy' | 'mine'): ReactNode {
  switch (kind) {
    case 'used': return <UsedIcon size={14} />;
    case 'jordan': return <MadeInJordanIcon size={14} />;
    case 'unavailable':
    case 'busy': return <ProhibitIcon size={14} />;
    // R2-D6: وسم «إعلانك» أيقونة ملكية محايدة — الزائد «+» إشارة إضافة
    // على وسم يعني «هذا إعلانك منشور» فيوحي بأن هنا زر إضافة.
    case 'mine': return <ListingsIcon size={14} />;
    default: return <AddIcon size={14} />;
  }
}

/** الهاتف المنسق (0.5.8: «079 123 4567» بأرقام متساوية العرض). */
export function formatPhone(p: string): string {
  const d = p.replace(/\D/g, '');
  if (d.length === 10) return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
  if (d.length === 9) return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`;
  return p;
}

/** هل رقم أردني صحيح (S-05.3)؟ */
export function isJordanianPhone(p: string): boolean {
  const d = p.replace(/[\s-]/g, '');
  if (!/^\d+$/.test(d)) return false;
  if (d.length === 10 && /^07[789]/.test(d)) return true;
  return d.length === 9 && /^0[2-6]/.test(d);
}

/** رسالة واتساب الجاهزة (10.1 — بلهجة الكلام حرفياً). */
export function whatsappMessage(l: MarketListing, qty?: { n: number; unit: string }): string {
  const base = `مرحبا، شفت إعلانك "${l.title}" (الإعلان ${l.id}) على سوق مايكرو وحابب أستفسر عنه. https://micro.app/market/listing/${l.id}`;
  if (qty && qty.n > 0) return `${base} الكمية اللي بدي إياها تقريباً ${qty.n} ${qty.unit}.`;
  return base;
}

/** نص المشاركة (10.2). */
export function shareText(l: MarketListing, priceLine: string): string {
  return `${l.title}، ${priceLine}، على سوق مايكرو: https://micro.app/market/listing/${l.id}`;
}

/** ساعات التواصل نصاً (M-09: «السبت إلى الخميس، 9:00 ص إلى 5:00 م»). */
export function hoursText(l: MarketListing): string {
  if (l.hours.mode === 'any') return 'في أي وقت';
  const days = l.hours.days ?? [];
  const range = `${l.hours.from ?? ''} إلى ${l.hours.to ?? ''}`;
  if (days.length === 0) return range;
  return `${days[0]} إلى ${days[days.length - 1]}، ${range}`;
}

/** R4-36: تحليل وقت عربي إلى دقائق من منتصف الليل — يقبل «9:00 ص» و«5:00 م»
 * و«21:30» و«9»، والأرقام العربية ٠-٩، ويرفض كل ما عداه بـnull — فمقارنة
 * النطاق تصبح رقمية («9:00 ص إلى 5:00 م» نطاق صحيح لا مقارنة معجمية). */
export function parseArabicTimeMinutes(text: string): number | null {
  const t = text.trim().replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  const m = /^(\d{1,2})(?::(\d{1,2}))?\s*(ص|صباحاً|م|مساءً)?$/.exec(t);
  if (!m) return null;
  const h = Number(m[1]);
  const min = m[2] !== undefined ? Number(m[2]) : 0;
  const mer = m[3];
  if (min > 59) return null;
  if (mer === 'ص' || mer === 'صباحاً') {
    if (h < 1 || h > 12) return null;
    return (h === 12 ? 0 : h) * 60 + min;
  }
  if (mer === 'م' || mer === 'مساءً') {
    if (h < 1 || h > 12) return null;
    return (h === 12 ? 12 : h + 12) * 60 + min;
  }
  if (h > 23) return null;
  return h * 60 + min;
}

/** «متاح الآن» أم «خارج ساعات التواصل» — ساعة المحاكاة 12:30. */
export function isWithinHours(_l: MarketListing): boolean {
  return true; // المحاكاة في ساعات العمل دائماً (12:30 ظهراً)
}

/** مدن التوصيل نصاً (M-09: «يوصّل إلى: عمان، الزرقاء»). */
export function deliversText(l: MarketListing): string {
  if (l.delivers === 'pickup') return 'استلام من المورد فقط';
  if (l.delivers === 'all') return 'يوصّل إلى كل المدن';
  return `يوصّل إلى: ${l.delivers.join('، ')}`;
}

export function servesText(l: MarketListing): string {
  const cities = l.serves ?? [];
  if (!cities.length) return 'يخدم في كل المدن';
  return `يخدم في: ${cities.join('، ')}`;
}

/** إعلانات المورد المسجّل (الأصيل) — كل ما له. */
export function mySupplierId(): string {
  return 'aseel';
}

export function allSuppliers() {
  return MARKET_SUPPLIERS;
}

export const MARKET_CATEGORY_LIST = MARKET_CATEGORIES;

/* ── صور الإعلانات الحقيقية (الجزء 4 — MARKET-POLISH-R4) ──
 * الملفات في ds/sim/public/market/{id}-{n}.webp (توليد المشهد، ≤800px
 * و≤80KB للصورة، والمصدر في CREDITS.md في المجلد نفسه). الرابط عبر
 * BASE_URL (النشر تحت مسار GitHub Pages الفرعي) فلا روابط خارجية وقت
 * التشغيل. الإعلان photos:0 يبقى بلا صورة: بطاقته تعود لأيقونة قسمه
 * (بديل المكتبة عند الفشل/الغياب)، وصفّه في إعلاناتي على الغلاف الرقمي،
 * ومعرضه على البديل الرقمي. */
export function marketPhotoUrl(listingId: string, n: number): string {
  return `${import.meta.env.BASE_URL}market/${listingId}-${n}.webp`;
}

/** أول صورة الإعلان (البطاقات والغلاف)، أو undefined لمن photos: 0. */
export function marketCoverUrl(l: MarketListing): string | undefined {
  return l.photos > 0 ? marketPhotoUrl(l.id, 1) : undefined;
}

/* ── بطاقة الإعلان (2.1.1): بناء الدعائم من الإعلان ── */
import { PriceTierIcon } from '@micro/ds';
import type { ListingCardProps } from '@micro/ds';

/** دعائم البطاقة الكاملة من الإعلان (M-01/M-03/M-04/M-11/المعاينة S-06). */
export function marketCardProps(
  l: MarketListing,
  opts: {
    saved: boolean;
    onSave?: () => void;
    mine?: boolean;
    onOpen: () => void;
    /** M-11: الوسم «تغيّر السعر» تحت السعر. */
    priceChanged?: boolean;
    /** M-11: البطاقة غير المتاحة مع زر «أزل». */
    unavailableRemove?: () => void;
    /** المعاينة (S-06): بلا ضغط ولا حفظ. */
    preview?: boolean;
    /** mini (شاهدتها مؤخراً وإعلانات مشابهة). */
    mini?: boolean;
  },
): ListingCardProps {
  const tag = listingCardTag(l, opts.mine ?? false);
  const unit = unitSingular(l.unit);
  const price = cardPriceLine(l);
  const unavailable = l.availability === 'temporarilyUnavailable' || l.availability === 'busy';
  const props: ListingCardProps = {
    label: l.title,
    /* R2 §2: الصورة 1:1 حتى الحواف — نمط السوق مربع دائماً في
     * المكتبة (خيار aspect يبقى لعقد نمط الدفعة الثانية). */
    image: marketCoverUrl(l),
    icon: categoryIcon(l.category, 24),
    /* R2 §2: اسم المورد في M-09 — لا في البطاقة. */
    onPress: opts.preview ? undefined : opts.onOpen,
    state: opts.preview ? 'preview' : unavailable ? 'unavailable' : 'idle',
  };
  if (opts.mini) {
    /* MICRO-R7 (3/11 §3): المصغرة صارت شكل البطاقة نفسها — سعرها
     *  بوحدته، وزر الحفظ يظهر فيها إذا مُرر onSave. */
    props.size = 'mini';
    if (price.byRequest) props.price = { byRequest: true };
    else props.price = { prefix: price.prefix, amount: price.amount, unit: unit || undefined };
    if (opts.onSave) {
      props.saved = opts.saved;
      props.onSave = opts.onSave;
    }
    return props;
  }
  if (price.byRequest) props.price = { byRequest: true };
  else props.price = { prefix: price.prefix, amount: price.amount, unit: unit || undefined };
  if (!unavailable) {
    /* R2 §2: سطر الميتا الواحد «{المدينة} · {منذ}» — المدينة وحدها
     * (الحي في M-09 مع الموقع)، والوقت من بيانات الإعلان، والفاصل
     * بفراغين غير قابلين للكسر (C2.4). «أقل طلب» انتقل إلى M-09
     * مع صف الوقت (التشريح الثابت: صورة، سعر، عنوان، ميتا). */
    props.lines = [l.city, l.postedAt];
  }
  /* 75هـ.2: الوسم الوظيفي وحده يبقى على الصورة (غير متوفر/مشغول/إعلانك)
   * — ووسما المعلومات (مستعمل وصنع في الأردن) في M-09 وحده. */
  if (tag && (tag.kind === 'unavailable' || tag.kind === 'busy' || tag.kind === 'mine')) {
    props.tag = { label: tag.label, fullLabel: tag.fullLabel, icon: cardTagIcon(tag.kind) };
  }
  if (!unavailable) props.verified = (marketSupplierById(l.supplierId)?.verified ?? false) && !opts.mine;
  if (opts.onSave) {
    props.saved = opts.saved;
    props.onSave = opts.onSave;
  }
  // «يحتاج تأكيد التوفر» للعامة بتنبيه (3.1): سطر «قد لا يكون محدّثاً».
  if (l.status === 'published' && l.availability !== 'temporarilyUnavailable' && l.availability !== 'busy') props.stale = false;
  if (opts.priceChanged && !unavailable) {
    props.notice = { label: MK.saved.priceChanged, tone: 'info', icon: <PriceTierIcon size={14} /> };
  }
  if (unavailable && opts.unavailableRemove) {
    props.onRemove = opts.unavailableRemove;
    props.tag = { label: MK.saved.unavailable, fullLabel: MK.saved.unavailable, icon: <ProhibitIcon size={14} /> };
  }
  return props;
}

/** سطر سعر البطاقة (3.4: خيارات بأسعار مختلفة — أقل سعر بـ«من»). */
export function cardPriceLine(l: MarketListing): { prefix?: string; amount?: number; unit?: string; byRequest?: boolean } {
  if (l.pricing === 'byRequest') return { byRequest: true };
  const unit = unitSingular(l.unit);
  if (l.pricing === 'tiered') {
    const t = l.tiers ?? [];
    const base = t.length ? Math.min(...t.map((x) => x.price)) : undefined;
    const opt = l.options?.length ? Math.min(...l.options.map((o) => o.price)) : undefined;
    const amount = base !== undefined && opt !== undefined ? Math.min(base, opt) : (opt ?? base);
    return amount === undefined ? { byRequest: true } : { prefix: 'من', amount, unit: unit || undefined };
  }
  if (l.pricing === 'startsAt') {
    const opt = l.options?.length ? Math.min(...l.options.map((o) => o.price)) : undefined;
    const amount = opt !== undefined && l.price != null ? Math.min(l.price, opt) : (opt ?? l.price);
    return amount === undefined ? { byRequest: true } : { prefix: MK.price.startsAt, amount };
  }
  const opt = l.options?.length ? Math.min(...l.options.map((o) => o.price)) : undefined;
  const amount = opt !== undefined && l.price != null ? Math.min(l.price, opt) : (opt ?? l.price);
  return amount === undefined ? { byRequest: true } : { amount, unit: unit || undefined };
}

/** الشبكة بعمودين (2.2.1) — فئة CSS من market.css. */
export function MarketCardGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="sim-market-grid2" role="list">
      {children}
    </div>
  );
}
