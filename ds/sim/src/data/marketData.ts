/**
 * S-سوق — الوحدات والموردون والإعلانات الغنية (3.4 و3.6 وقائمة
 * الشاشات): نموذج الإعلان كما تصفه المواصفة كله — طرق التسعير الأربع
 * (ثابت، وحسب الكمية، ويبدأ من، وعند التواصل)، والحالات التسع (3.1)،
 * والخيارات بأسعارها، ومكان الإعلان وتوصيله، وطرق دفعه، وساعات
 * تواصله، وأرقامه (لا تظهر إلا بعد أول ضغطة — 2.1.7)، وإحصاءاته.
 * الموردُ في المحاكاة «مخبز الأصيل للجملة» (القرار 56) وإعلاناته
 * تمسّ الحالات كلها لتبويبات إعلاناتي الخمسة، ومعه موردون آخرون
 * يملؤون الشبكة للتصفح (موثّقون وغير موثّقين).
 */
import type { MarketListing } from './marketTypes';
import { OWNER_CONTACT_PHONE } from './contact';

/** وحدة بيع بصيغها الثلاث (3.6: المفرد، والجمع 3-10، والمعرّف «سعر …»). */
export interface MarketUnit {
  id: string;
  /** «كرتونة» — 1 و2 و11 والكسور. */
  one: string;
  /** «كراتين» — 3 إلى 10. */
  few: string;
  /** «الكرتونة» — «سعر الكرتونة». */
  of: string;
}

/** الوحدات السبعة عشر (3.6) — «أخرى» يكتبها المورد فلا سطر لها هنا. */
export const MARKET_UNITS: readonly MarketUnit[] = [
  { id: 'piece', one: 'حبة', few: 'حبات', of: 'الحبة' },
  { id: 'carton', one: 'كرتونة', few: 'كراتين', of: 'الكرتونة' },
  { id: 'box', one: 'علبة', few: 'علب', of: 'العلبة' },
  { id: 'bundle', one: 'طرد', few: 'طرود', of: 'الطرد' },
  { id: 'dozen', one: 'دزينة', few: 'دزينات', of: 'الدزينة' },
  { id: 'bag', one: 'كيس', few: 'أكياس', of: 'الكيس' },
  { id: 'sack', one: 'شوال', few: 'شوالات', of: 'الشوال' },
  { id: 'roll', one: 'رول', few: 'رولات', of: 'الرول' },
  { id: 'plank', one: 'لوح', few: 'ألواح', of: 'اللوح' },
  { id: 'kilo', one: 'كيلو', few: 'كيلوات', of: 'الكيلو' },
  { id: 'ton', one: 'طن', few: 'أطنان', of: 'الطن' },
  { id: 'liter', one: 'لتر', few: 'لترات', of: 'اللتر' },
  { id: 'gallon', one: 'غالون', few: 'غالونات', of: 'الغالون' },
  { id: 'meter', one: 'متر', few: 'أمتار', of: 'المتر' },
  { id: 'sqm', one: 'متر مربع', few: 'أمتار مربعة', of: 'المتر المربع' },
  { id: 'cbm', one: 'متر مكعب', few: 'أمتار مكعبة', of: 'المتر المكعب' },
  { id: 'set', one: 'طقم', few: 'أطقم', of: 'الطقم' },
];

/** إيجاد وحدة بمفتاحها. */
export function marketUnitById(id: string): MarketUnit | undefined {
  return MARKET_UNITS.find((u) => u.id === id);
}

/** المورد (S-03): بيانات قصيرة تظهر على كل إعلاناته. */
export interface MarketSupplier {
  id: string;
  /** الاسم المعروض. */
  name: string;
  /** نوع المورد (قائمة S-03). */
  kind: string;
  /** شارة «موثّق» (تفاصيل 2.1.6: على البطاقة العلامة الدائرية وحدها). */
  verified: boolean;
  /** «عضو منذ 03/2025» (0.5.4). */
  memberSince: string;
}

/** الموردون في المحاكاة — «الأصيل» مورد الجلسة نفسه (القرار 56). */
export const MARKET_SUPPLIERS: readonly MarketSupplier[] = [
  { id: 'aseel', name: 'مخبز الأصيل للجملة', kind: 'منتج محلي', verified: true, memberSince: '03/2025' },
  { id: 'khatib', name: 'مؤسسة الخطيب للتغليف', kind: 'موزّع', verified: true, memberSince: '11/2024' },
  { id: 'ramadan', name: 'مستودع رمضان للمواد الغذائية', kind: 'تاجر جملة', verified: false, memberSince: '08/2026' },
  { id: 'matareq', name: 'الشركة الحديثة لمعدات المطاعم', kind: 'مستورد', verified: true, memberSince: '01/2024' },
  { id: 'zayn', name: 'ورشة زين للخياطة', kind: 'محل', verified: false, memberSince: '10/2026' },
  { id: 'bina', name: 'مؤسسة البناء للمواد الإنشائية', kind: 'موزّع', verified: true, memberSince: '05/2025' },
  { id: 'masbh', name: 'مصباح للصيانة العامة', kind: 'مقدم خدمة', verified: false, memberSince: '09/2026' },
  { id: 'waraq', name: 'مطبعة الورق الحديثة', kind: 'محل', verified: false, memberSince: '02/2026' },
];

/** إيجاد مورد بمفتاحه. */
export function marketSupplierById(id: string): MarketSupplier | undefined {
  return MARKET_SUPPLIERS.find((s) => s.id === id);
}

/** هـ.3 (MICRO-VISUAL-POLISH-1.0): مدينة المورد مشتقة من بياناته
 * الحقيقية نفسها لا مخترعة — أكثر مدينة تتكرر في إعلاناته المنشورة
 * (وعند التساوي: الأولى ترتيباً في بياناته). لا حقل مدينة على
 * المورد في المواصفة (S-03 بيانات قصيرة)، وسطر المورد في تفاصيل
 * الإعلان يحتاج المدينة فتُستنتج من إعلاناته الموجودة فعلاً. */
export function marketSupplierCity(supplierId: string, listings: readonly MarketListing[]): string {
  const counts = new Map<string, number>();
  for (const l of listings) {
    if (l.supplierId !== supplierId || l.status !== 'published' || !l.city) continue;
    counts.set(l.city, (counts.get(l.city) ?? 0) + 1);
  }
  let best = '';
  let bestCount = 0;
  for (const [city, count] of counts) {
    if (count > bestCount) {
      best = city;
      bestCount = count;
    }
  }
  return best;
}

/**
 * الإعلانات — نموذج المواصفة كاملاً. الأرقام (id) بصيغة «الإعلان
 * 20931» (0.4.1)، والأسعار بالدينار العشري (وحدة نظام المال Money)، والوقت النسبي جاهزاً (0.5.7)،
 * والحالة من التسع (3.1). إعلانات الأصيل أولاً (تمسّ الحالات كلها)،
 * ثم شبكة الموردين الآخرين (المنشور وحده للعامة).
 */
export const MARKET_LISTINGS: readonly MarketListing[] = [
  /* ── إعلانات «مخبز الأصيل للجملة» — الحالات كلها لتبويبات إعلاناتي ── */
  {
    id: '20931', supplierId: 'aseel',
    title: 'كراتين شحن مضلعة 40×30 سم — كرتون خمس طبقات',
    photos: 4, category: 'packaging', sub: 'علب وصناديق كرتون',
    condition: 'new', madeInJordan: true,
    description: 'كراتين شحن مضلعة بمقاس 40×30 سم من الكرتون الخماسي بطبقة داخلية، تتحمل 12 كغ دون تمزق. تجهيز 200 كرتون في يوم عمل. الصفقات الكبيرة تُسلّم من المستودع في خلدا.',
    pricing: 'tiered', unit: 'carton', minOrderQty: 10, multiple: 10,
    tiers: [
      { from: 10, price: 0.55 },
      { from: 50, price: 0.5 },
      { from: 100, price: 0.45 },
    ],
    availability: 'available',
    city: 'عمان', area: 'خلدا', delivers: 'all',
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', views: 320, contacts30d: 14, saves: 9, postedAt: 'منذ 3 ساعات',
  },
  {
    id: '20932', supplierId: 'aseel',
    title: 'طحين فاخر مخصص للمخابز — كيس 50 كغ',
    photos: 3, category: 'food', sub: 'مواد أساسية',
    condition: 'new', madeInJordan: true,
    description: 'طحين قمح فاخر بنسبة بروتين 12.5% مخصص لعجين المخابز، معبأ في أكياس 50 كغ. التصنيع بطحن حجري بارد يحفظ الرطوبة. الطلب المسبق بثلاثة أيام للمواد الكبيرة.',
    pricing: 'fixed', unit: 'bag', minOrderQty: 5, multiple: 5, price: 27.5,
    availability: 'available',
    options: [
      { name: 'كيس 25 كغ', minOrder: 10, price: 14.5, availability: 'available' },
      { name: 'كيس 10 كغ', minOrder: 20, price: 6.2, availability: 'onDemand' },
    ],
    city: 'عمان', area: 'خلدا', delivers: ['عمان', 'الزرقاء', 'إربد'],
    payments: ['cash', 'cliq', 'credit'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'whatsapp',
    hours: { mode: 'set', days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], from: '9:00 ص', to: '5:00 م' },
    status: 'published', views: 540, contacts30d: 21, saves: 15, postedAt: 'منذ يومين',
  },
  {
    id: '20933', supplierId: 'aseel',
    title: 'بسكويت شاي مغطى — كرتونة 12 علبة',
    photos: 2, category: 'food', sub: 'مستلزمات الحلويات والمخابز',
    condition: 'new',
    description: 'بسكويت شاي مغطى بطبقة شوكولاتة، كرتونة 12 علبة × 300 غ. صلاحية ستة أشهر، وإنتاج أسبوعي ثابت.',
    pricing: 'byRequest', priceNote: 'السعر يختلف حسب الكمية والتغليف',
    availability: 'onDemand',
    city: 'عمان', area: 'خلدا', delivers: ['عمان'],
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: false, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'needsAvailability', adminNote: undefined,
    views: 88, contacts30d: 2, saves: 1, postedAt: 'منذ 25 يوماً',
  },
  {
    id: '20934', supplierId: 'aseel',
    title: 'قوالب كيك مقاس 8 — طقم 100 قالب',
    photos: 1, category: 'packaging', sub: 'أكواب وأوعية',
    condition: 'new', madeInJordan: true,
    description: 'قوالب ألمنيوم لخبز الكيك بمقاس 8 إنش، طقم 100 قالب. المضلع منها يحفظ شكل القالب بعد الخبز.',
    pricing: 'fixed', unit: 'set', minOrderQty: 2, multiple: 2, price: 4.2,
    availability: 'available',
    city: 'عمان', area: 'خلدا', delivers: 'pickup',
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'inReview', views: 0, contacts30d: 0, saves: 0, postedAt: 'منذ 5 ساعات',
  },
  {
    id: '20935', supplierId: 'aseel',
    title: 'سكر ناعم للتزيين — كيس 10 كغ',
    photos: 2, category: 'food', sub: 'مواد أساسية',
    description: 'سكر ناعم مطحون للتزيين والحلويات، كيس 10 كغ. يُخزن في مكان جاف.',
    unit: 'bag', minOrderQty: 2, multiple: 1, price: 7.8,
    pricing: 'fixed', condition: 'new',
    availability: 'available',
    city: 'عمان', area: 'خلدا', delivers: ['عمان', 'السلط'],
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'needsEdits', adminNote: 'الصورة الثانية غير واضحة — أضف صورة للمنتج نفسه',
    views: 12, contacts30d: 0, saves: 0, postedAt: 'منذ يوم',
  },
  {
    id: '20936', supplierId: 'aseel',
    title: 'أكواب ورقية 7 أونصة — رول 1000 كوب',
    photos: 1, category: 'packaging', sub: 'أكواب وأوعية',
    description: 'أكواب ورقية للقهوة 7 أونصة، رول 1000 كوب. متوفرة بطبقة مفردة ومزدوجة.',
    pricing: 'fixed', unit: 'roll', minOrderQty: 2, multiple: 2, price: 11.5,
    condition: 'new', availability: 'onDemand',
    city: 'عمان', area: 'خلدا', delivers: 'all',
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'whatsapp',
    hours: { mode: 'any' },
    status: 'rejected', adminNote: 'الصور من كتالوج المصنع لا من المنتج المجهز',
    views: 4, contacts30d: 0, saves: 0, postedAt: 'منذ 3 أيام',
  },
  {
    id: '20937', supplierId: 'aseel',
    title: 'صواني تغليف مفرغة الهواء — علبة 50 صينية',
    photos: 2, category: 'packaging', sub: 'عبوات بلاستيك وزجاج',
    description: 'صواني بلاستيكية مفرغة الهواء للمعمول والحلويات، علبة 50 صينية. تصلح للتجميد حتى -18.',
    pricing: 'fixed', unit: 'box', minOrderQty: 4, multiple: 4, price: 9.6,
    condition: 'new', madeInJordan: true,
    availability: 'temporarilyUnavailable',
    city: 'عمان', area: 'خلدا', delivers: ['عمان'],
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', views: 210, contacts30d: 3, saves: 6, postedAt: 'منذ 4 أيام',
  },
  {
    id: '20938', supplierId: 'aseel',
    title: 'كعك سمسم — كرتونة 20 كيس',
    photos: 0, category: 'food', sub: 'مستلزمات الحلويات والمخابز',
    description: 'كعك بالسمسم المحمص بدهن السمسم، كيس 4 قطع.',
    pricing: 'fixed', unit: 'carton', minOrderQty: 5, multiple: 5, price: 18,
    condition: 'new',
    availability: 'available',
    city: 'عمان', area: 'خلدا', delivers: ['عمان'],
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'draft', views: 0, contacts30d: 0, saves: 0, postedAt: 'منذ ساعتين',
  },
  {
    id: '20939', supplierId: 'aseel',
    title: 'خميرة فورية — كرتونة 20 كيس',
    photos: 2, category: 'food', sub: 'مواد أساسية',
    description: 'خميرة فورية للعجين، كيس 500 غ. تحفظ في البراد.',
    pricing: 'fixed', unit: 'carton', minOrderQty: 3, multiple: 1, price: 13.2,
    condition: 'new',
    availability: 'available',
    city: 'عمان', area: 'خلدا', delivers: 'all',
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'paused', views: 150, contacts30d: 1, saves: 2, postedAt: 'منذ 20 يوماً',
  },
  {
    id: '20940', supplierId: 'aseel',
    title: 'مربى تمر بالسمسم — علبة 12 مرطبان',
    photos: 2, category: 'food', sub: 'تمور وعسل',
    description: 'مربى تمر بالسمسم المحمص، مرطبان 250 غ.',
    pricing: 'fixed', unit: 'box', minOrderQty: 6, multiple: 6, price: 15.9,
    condition: 'new', madeInJordan: true,
    availability: 'available',
    city: 'عمان', area: 'خلدا', delivers: ['عمان', 'الزرقاء'],
    payments: ['cash', 'credit'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'whatsapp',
    hours: { mode: 'set', days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], from: '9:00 ص', to: '5:00 م' },
    status: 'hidden', adminNote: undefined,
    views: 96, contacts30d: 2, saves: 3, postedAt: 'منذ 62 يوماً',
  },
  {
    id: '20941', supplierId: 'aseel',
    title: 'سعة دقيق معبأة — كيس 5 كغ',
    photos: 1, category: 'food', sub: 'مواد أساسية',
    description: 'دقيق معبأ جاهز للرف، كيس 5 كغ.',
    pricing: 'fixed', unit: 'bag', minOrderQty: 10, multiple: 10, price: 3.1,
    condition: 'new',
    availability: 'available',
    city: 'عمان', area: 'خلدا', delivers: ['عمان'],
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: false, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', editPending: true, views: 74, contacts30d: 4, saves: 1, postedAt: 'منذ 12 يوماً',
  },
  {
    id: '20942', supplierId: 'aseel',
    title: 'ورق كب كيك — رول 500 قطعة',
    photos: 1, category: 'packaging', sub: 'أكواب وأوعية',
    description: 'ورق كب كيك أبيض، رول 500 قطعة.',
    pricing: 'fixed', unit: 'roll', minOrderQty: 4, multiple: 4, price: 2.4,
    condition: 'new',
    availability: 'available',
    city: 'عمان', area: 'خلدا', delivers: 'pickup',
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'pausedByAdmin', adminNote: 'بلاغات متكررة عن عدم الرد على الرقم',
    views: 60, contacts30d: 0, saves: 0, postedAt: 'منذ 30 يوماً',
  },
  /* ── بقية السوق: المنشور وحده للشبكة، بأشكال التسعير كلها ── */
  {
    id: '20943', supplierId: 'khatib',
    title: 'شرنك تغليف شفاف 50 سم — رول 500 م',
    photos: 3, category: 'packaging', sub: 'أكياس وشرنك',
    condition: 'new', madeInJordan: true,
    description: 'شرنك تغليف شفاف بعرض 50 سم لفحم الصناعة، رول 500 متر. يصلح لتغليف البالتات والصواني.',
    pricing: 'fixed', unit: 'roll', minOrderQty: 1, multiple: 1, price: 18.9,
    availability: 'available',
    city: 'الزرقاء', area: 'حي النزهة', delivers: 'all',
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'set', days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الخميس'], from: '8:00 ص', to: '4:00 م' },
    status: 'published', views: 410, contacts30d: 11, saves: 8, postedAt: 'منذ ساعة',
  },
  {
    id: '20944', supplierId: 'khatib',
    title: 'ملصقات مطبوعة باركود — رول 1000 ملصق',
    photos: 2, category: 'packaging', sub: 'ملصقات وطباعة تغليف',
    condition: 'new',
    description: 'ملصقات لاصقة مطبوعة بباركود متجرك، رول 1000 ملصق. الطباعة مقاومة للماء.',
    pricing: 'tiered', unit: 'roll', minOrderQty: 2, multiple: 2,
    tiers: [
      { from: 2, price: 8.5 },
      { from: 10, price: 7.5 },
      { from: 50, price: 6.3 },
    ],
    availability: 'onDemand',
    city: 'الزرقاء', area: 'حي النزهة', delivers: ['عمان', 'الزرقاء', 'إربد', 'المفرق'],
    payments: ['cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'whatsapp',
    hours: { mode: 'set', days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الخميس'], from: '8:00 ص', to: '4:00 م' },
    status: 'published', views: 175, contacts30d: 6, saves: 4, postedAt: 'منذ أسبوع',
  },
  {
    id: '20945', supplierId: 'ramadan',
    title: 'تمر مجهول ممتاز — كرتونة 10 كغ',
    photos: 4, category: 'food', sub: 'تمور وعسل',
    condition: 'new', madeInJordan: true,
    description: 'تمر مجهول ممتاز درجة أولى من غور الأردن، كرتونة 10 كغ مفروز. التصنيف يدوي.',
    pricing: 'tiered', unit: 'carton', minOrderQty: 2, multiple: 2,
    tiers: [
      { from: 2, price: 42 },
      { from: 10, price: 39.5 },
      { from: 50, price: 37 },
    ],
    availability: 'available',
    options: [
      { name: 'مجهول فاخر', minOrder: 2, price: 48, availability: 'available' },
      { name: 'برحي', minOrder: 2, price: 35, availability: 'available' },
    ],
    city: 'الغور', area: 'غور الكفرين', delivers: 'all',
    payments: ['cash', 'cheque'],
    phone: OWNER_CONTACT_PHONE, whatsapp: false, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', views: 690, contacts30d: 33, saves: 27, postedAt: 'منذ 5 ساعات',
  },
  {
    id: '20946', supplierId: 'ramadan',
    title: 'زيت زيتون بكر — تنكة 16 لتر',
    photos: 3, category: 'food', sub: 'زيوت وسمن',
    description: 'زيت زيتون بكر ممتاز من جبال عجلون، تنكة 16 لتر. العصر بارد في نفس اليوم.',
    pricing: 'byRequest', priceNote: 'السعر يتبع المحصول والكمية',
    condition: 'new', madeInJordan: true,
    availability: 'available',
    city: 'عجلون', area: 'عنجرة', delivers: ['عمان', 'إربد', 'جرش'],
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: false, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', views: 820, contacts30d: 40, saves: 44, postedAt: 'منذ 6 أيام',
  },
  {
    id: '20947', supplierId: 'matareq',
    title: 'فرن كهربائي مزدوج 6 صواني',
    photos: 5, category: 'restaurant', sub: 'معدات الطبخ التجارية',
    condition: 'used',
    description: 'فرن كهربائي مزدوج بسعة 6 صواني 60×40، مستعمل سنتين بحالة جيدة. الفحص قبل الشراء متاح في المعرض.',
    pricing: 'fixed', unit: 'piece', minOrderQty: 1, multiple: 1, price: 1450,
    availability: 'temporarilyUnavailable',
    city: 'إربد', area: 'اربد مول', delivers: 'pickup',
    payments: ['cash', 'cheque'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'set', days: ['السبت', 'الاثنين', 'الأربعاء', 'الخميس'], from: '10:00 ص', to: '7:00 م' },
    status: 'published', views: 233, contacts30d: 5, saves: 12, postedAt: 'منذ 3 أيام',
  },
  {
    id: '20948', supplierId: 'matareq',
    title: 'مكنسة قهوة تجارية — قطعة واحدة',
    photos: 4, category: 'restaurant', sub: 'معدات قهوة ومشروبات',
    condition: 'new',
    description: 'مكنسة قهوة تجارية بطحن 3 كغ في الساعة مع مبخر حليب مدمج. الضمان سنة.',
    pricing: 'fixed', unit: 'piece', minOrderQty: 1, multiple: 1, price: 680,
    availability: 'available',
    city: 'إربد', area: 'اربد مول', delivers: 'all',
    payments: ['cash', 'cliq', 'credit'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'whatsapp',
    hours: { mode: 'set', days: ['السبت', 'الاثنين', 'الأربعاء', 'الخميس'], from: '10:00 ص', to: '7:00 م' },
    status: 'published', views: 512, contacts30d: 17, saves: 19, postedAt: 'منذ 12 يوماً',
  },
  {
    id: '20949', supplierId: 'zayn',
    title: 'مريول مطاعم قطن — دزينة قطع',
    photos: 2, category: 'textiles', sub: 'ملابس جاهزة بالجملة',
    description: 'مريول مطاعم قطن 65% مقاوم للبقع، دزينة قطع بألوان متعددة. التطريز بشعار مطعمك متاح.',
    pricing: 'startsAt', price: 4.2,
    condition: 'new',
    availability: 'onDemand',
    city: 'عمان', area: 'وسط البلد', delivers: ['عمان', 'الزرقاء'],
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', views: 143, contacts30d: 4, saves: 2, postedAt: 'منذ يومين',
  },
  {
    id: '20950', supplierId: 'zayn',
    title: 'أقمشة ساتان — لفة 25 م',
    photos: 3, category: 'textiles', sub: 'أقمشة',
    description: 'أقمشة ساتان مستوردة بعرض 150 سم، لفة 25 متراً. عشرة ألوان ثابتة.',
    pricing: 'fixed', unit: 'roll', minOrderQty: 1, multiple: 1, price: 95,
    availability: 'available',
    city: 'عمان', area: 'وسط البلد', delivers: 'pickup',
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', views: 96, contacts30d: 2, saves: 5, postedAt: '08/12/2026',
  },
  {
    id: '20951', supplierId: 'bina',
    title: 'قوالب إسمنتية مفرغة — متر مكعب',
    photos: 2, category: 'construction', sub: 'مواد البناء',
    description: 'قوالب إسمنتية مفرغة للجدران الحاملة، تُباع بالمتر المكعب. التوصيل بونش المورد.',
    pricing: 'byRequest', priceNote: 'السعر حسب الموقع وكمية الطلب',
    condition: 'new', madeInJordan: true,
    availability: 'available',
    city: 'الزرقاء', area: 'الهاشمية', delivers: 'all',
    payments: ['cash', 'cheque', 'credit'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'set', days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], from: '7:00 ص', to: '3:00 م' },
    status: 'published', views: 388, contacts30d: 22, saves: 10, postedAt: 'منذ 4 ساعات',
  },
  {
    id: '20952', supplierId: 'bina',
    title: 'دهان مطاطي أبيض — تنكة 18 لتر',
    photos: 3, category: 'construction', sub: 'دهانات',
    condition: 'new',
    description: 'دهان داخلي مطاطي أبيض قابل للغسل، تنكة 18 لتراً. تغطية 12 م² للتر.',
    pricing: 'tiered', unit: 'gallon', minOrderQty: 1, multiple: 1,
    tiers: [
      { from: 1, price: 34 },
      { from: 5, price: 31 },
      { from: 20, price: 28.5 },
    ],
    availability: 'available',
    city: 'الزرقاء', area: 'الهاشمية', delivers: ['عمان', 'الزرقاء', 'السلط', 'مادبا'],
    payments: ['cash', 'cliq', 'credit', 'cheque'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'whatsapp',
    hours: { mode: 'set', days: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], from: '7:00 ص', to: '3:00 م' },
    status: 'published', views: 264, contacts30d: 9, saves: 7, postedAt: 'منذ 3 أسابيع',
  },
  {
    id: '20953', supplierId: 'masbh',
    title: 'صيانة أفران ومخابز — زيارة',
    photos: 2, category: 'maintenance', sub: 'صيانة معدات المطاعم والأفران',
    description: 'صيانة دورية لأفران المخابز: تنظيف العناصر، وضبط الحرارة، وفحص السلامة. الزيارة تشمل تقرير الحالة. قطع الغيار تُحاسب وحدها.',
    pricing: 'startsAt', price: 15,
    availability: 'available',
    city: 'عمان', area: 'الجبيهة', delivers: 'all',
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'whatsapp',
    hours: { mode: 'any' },
    status: 'published', views: 198, contacts30d: 13, saves: 3, postedAt: 'منذ 6 ساعات',
  },
  {
    id: '20954', supplierId: 'masbh',
    title: 'تعقيم ومكافحة حشرات للمطاعم — زيارة',
    photos: 1, category: 'maintenance', sub: 'تنظيف ومكافحة حشرات',
    description: 'مكافحة حشرات شاملة للمطاعم والمخازن بمواد مرخصة، مع شهادة معتمدة. الزيارة الثانية بعد شهر مجانية.',
    pricing: 'byRequest', priceNote: 'السعر حسب المساحة وعدد الزيارات',
    availability: 'busy',
    city: 'عمان', area: 'الجبيهة', delivers: 'all',
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: false, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', views: 87, contacts30d: 5, saves: 1, postedAt: 'أمس',
  },
  {
    id: '20955', supplierId: 'waraq',
    title: 'مناديل ورقية — كرتونة 40 علبة',
    photos: 2, category: 'cleaning', sub: 'ورقيات ومناديل',
    description: 'مناديل ورقية بعلبتين (زجاجتين 250 منديلاً)، كرتونة 40 علبة. الورق من طبقتين.',
    pricing: 'tiered', unit: 'carton', minOrderQty: 1, multiple: 1,
    tiers: [
      { from: 1, price: 12.5 },
      { from: 6, price: 11.2 },
    ],
    availability: 'available',
    city: 'مادبا', area: 'وسط مادبا', delivers: ['عمان', 'مادبا', 'الكرك'],
    payments: ['cash', 'cliq'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'set', days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], from: '9:00 ص', to: '6:00 م' },
    status: 'published', views: 121, contacts30d: 3, saves: 2, postedAt: 'منذ أسبوعين',
  },
  {
    id: '20956', supplierId: 'waraq',
    title: 'قفازات نيتريل — كرتونة 100 زوج',
    photos: 1, category: 'cleaning', sub: 'قفازات ومستلزمات سلامة',
    description: 'قفازات نيتريل سوداء مقاس L، كرتونة 100 زوج. تصلح للمطابخ ومناطق التحضير.',
    pricing: 'fixed', unit: 'carton', minOrderQty: 2, multiple: 2, price: 16.9,
    condition: 'new', madeInJordan: false,
    availability: 'onDemand',
    city: 'مادبا', area: 'وسط مادبا', delivers: 'all',
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: false, preferredChannel: 'call',
    hours: { mode: 'set', days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], from: '9:00 ص', to: '6:00 م' },
    status: 'published', views: 58, contacts30d: 1, saves: 0, postedAt: '05/12/2026',
  },
  {
    id: '20957', supplierId: 'khatib',
    title: 'أكياس كرتون للمعمول — رزمة 500 كيس',
    photos: 2, category: 'packaging', sub: 'أكياس وشرنك',
    description: 'أكياس كرتون شفافة بأرضية ذهبية للمعمول، رزمة 500 كيس.',
    pricing: 'fixed', unit: 'bundle', minOrderQty: 2, multiple: 2, price: 8.9,
    condition: 'new', madeInJordan: true,
    availability: 'temporarilyUnavailable',
    city: 'الزرقاء', area: 'حي النزهة', delivers: 'pickup',
    payments: ['cash'],
    phone: OWNER_CONTACT_PHONE, whatsapp: true, preferredChannel: 'call',
    hours: { mode: 'any' },
    status: 'published', views: 77, contacts30d: 1, saves: 3, postedAt: 'منذ شهر',
  },
];

/** آخر رقم إعلان في المحاكاة (المحرر يزيد عليه). */
export const LAST_LISTING_NUMBER = 20957;

/** بذور «شاهدتها مؤخراً» (13.2) — أحدثها أولاً. */
export const SEEN_RECENT: readonly string[] = ['20945', '20931', '20951'];

/** بذور المحفوظة (13.1) — أحدث حفظاً أولاً: الشريط الأصلي + واحد لم يعد متاحاً. */
export const SEED_SAVED: readonly string[] = ['20931', '20946', '20943', '20947'];

/** أقل سعر معروض على البطاقة (3.4: خيارات بأسعار مختلفة — يحسبه الخادم). */
export function listingCardPrice(l: MarketListing): { prefix?: string; amount?: number; unit?: string; byRequest?: boolean } {
  if (l.pricing === 'byRequest') return { byRequest: true };
  const unit = l.unit ? marketUnitById(l.unit) : undefined;
  if (l.pricing === 'tiered') {
    const t = l.tiers ?? [];
    const base = t.length ? Math.min(...t.map((x) => x.price)) : undefined;
    const opt = l.options?.length ? Math.min(...l.options.map((o) => o.price)) : undefined;
    const amount = base !== undefined && opt !== undefined ? Math.min(base, opt) : (opt ?? base);
    return amount === undefined ? { byRequest: true } : { prefix: 'من', amount, unit: unit?.one };
  }
  if (l.pricing === 'startsAt') {
    const opt = l.options?.length ? Math.min(...l.options.map((o) => o.price)) : undefined;
    const amount = opt !== undefined ? Math.min(l.price ?? opt, opt) : l.price;
    return amount === undefined ? { byRequest: true } : { prefix: 'يبدأ من', amount };
  }
  const opt = l.options?.length ? Math.min(...l.options.map((o) => o.price)) : undefined;
  const amount = opt !== undefined ? Math.min(l.price ?? opt, opt) : l.price;
  return amount === undefined ? { byRequest: true } : { amount, unit: unit?.one };
}

/** هل الإعلان «فعّال» لحد الإعلانات (3.2: منشور أو قيد المراجعة أو يحتاج تأكيد التوفر)؟ */
export function isActiveListing(l: MarketListing): boolean {
  return l.status === 'published' || l.status === 'inReview' || l.status === 'needsAvailability';
}

/** ما يظهر للعامة (3.1: المنشور وحده، والمخفي لعدم التأكيد لا يظهر أبداً). */
export function isPublicListing(l: MarketListing): boolean {
  return l.status === 'published';
}
