// بيانات مخترعة كلها. لا وجوه، ولا لوحات مقروءة، ولا أرقام هواتف حقيقية.
export type Sec = 'market' | 'delivery' | 'app';
export type Kind = 'listing' | 'driver' | 'booking' | 'vendor' | 'plain';
export interface Item { id: string; kind: Kind; type: string; label: string; line: string; age: string; cat: 1 | 2 | 3 | 4; sec: Sec; late?: boolean; plain?: Plain }
export interface Plain { facts: [string, string][]; note?: string; yes: string; done: string; others?: { label: string; tone?: 'problem'; done: string }[] }
export const CATS = { 1: 'أغراض ومبالغ وسلامة', 2: 'ينتظرون قراراً', 3: 'محتوى وجودة', 4: 'متابعة' } as const;
export const SECS: { value: string; label: string }[] = [
  { value: 'all', label: 'الكل' }, { value: 'market', label: 'السوق' }, { value: 'delivery', label: 'التوصيل' }, { value: 'app', label: 'التطبيق' },
];
export const ITEMS: Item[] = [
  { id: 'b20931', kind: 'booking', type: 'حجز لدى الإدارة', label: 'الحجز 20931', line: 'المبلغ المستلم غير صحيح', age: 'يوم و7 ساعات', cat: 1, sec: 'delivery', late: true },
  { id: 'r20944', kind: 'plain', type: 'بلاغ حجز', label: 'الحجز 20944', line: 'تعامل غير لائق', age: '3 ساعات', cat: 1, sec: 'delivery', plain: { facts: [['من', 'صاحب المشروع'], ['السبب', 'تعامل غير لائق'], ['الحجز', 'مكتمل']], note: 'البلاغ لا يغيّر الحجز.', yes: 'أغلق البلاغ', done: 'أُغلق البلاغ.' } },
  { id: 'l4471', kind: 'listing', type: 'إعلان معدّل', label: 'كراتين شحن مقوّاة', line: '6 صور، منها 2 جديدتان', age: '9 ساعات', cat: 2, sec: 'market' },
  { id: 'd1071', kind: 'driver', type: 'تقديم سائق', label: 'مهند الخطيب', line: '3 وثائق', age: '8 ساعات', cat: 2, sec: 'delivery' },
  { id: 'v318', kind: 'vendor', type: 'توثيق مورد', label: 'مطبعة الندى', line: 'السجل التجاري', age: '6 ساعات', cat: 2, sec: 'market' },
  { id: 'l4480', kind: 'plain', type: 'إعلان جديد', label: 'أكواب ورقية بغطاء', line: '3 صور', age: '5 ساعات', cat: 2, sec: 'market', plain: { facts: [['السعر', '0.045 د للحبة'], ['المدينة', 'الزرقاء'], ['الصور', '3']], yes: 'اقبل الإعلان', done: 'قُبل الإعلان.', others: [{ label: 'يحتاج تعديلاً', done: 'أُرسل طلب التعديل.' }, { label: 'ارفض الإعلان', tone: 'problem', done: 'رُفض الإعلان.' }] } },
  { id: 'e1042', kind: 'plain', type: 'تعديل ملف سائق', label: 'السائق 1042', line: 'رقم هاتف جديد', age: '4 ساعات', cat: 2, sec: 'delivery', plain: { facts: [['ما تغيّر', 'رقم الهاتف'], ['التحقق', 'اتصل بالرقم الجديد قبل القبول']], yes: 'اقبل التعديل', done: 'قُبل التعديل.', others: [{ label: 'ارفض التعديل', tone: 'problem', done: 'رُفض التعديل.' }] } },
  { id: 'p4390', kind: 'plain', type: 'بلاغ عن إعلان', label: 'لفائف تغليف شفافة', line: '3 بلاغات: السعر غير صحيح', age: '7 ساعات', cat: 3, sec: 'market', plain: { facts: [['البلاغات', '3'], ['السبب', 'السعر غير صحيح'], ['الإعلان', 'منشور']], yes: 'اتُّخذ إجراء', done: 'أُغلق البلاغ.', others: [{ label: 'لم نجد مخالفة', done: 'أُغلق البلاغ.' }] } },
  { id: 'q77', kind: 'plain', type: 'بلاغ مشكلة', label: 'لا تُفتح صفحة الطلب', line: 'من صاحب مشروع', age: 'ساعتين', cat: 3, sec: 'app', plain: { facts: [['الشاشة', 'صفحة الطلب'], ['النسخة', '0.21.0']], yes: 'تمت المعالجة', done: 'تمت المعالجة.' } },
  { id: 'w1055', kind: 'plain', type: 'وثيقة تنتهي', label: 'السائق 1055', line: 'رخصة القيادة، تنتهي 15/01/2027', age: '', cat: 4, sec: 'delivery', plain: { facts: [['الوثيقة', 'رخصة القيادة'], ['تنتهي', '15/01/2027']], note: 'متابعة بلا قرار.', yes: '', done: '' } },
  { id: 'g12', kind: 'plain', type: 'طلب سائق لطريق', label: 'عمّان إلى الزرقاء', line: '4 طلبات', age: '', cat: 4, sec: 'delivery', plain: { facts: [['الطلبات', '4'], ['الأيام', 'السبت والثلاثاء']], note: 'متابعة بلا قرار.', yes: '', done: '' } },
];
const NAMES = ['علب هدايا مستطيلة', 'أكياس ورقية بمقبض', 'مرطبانات زجاج', 'ملصقات دائرية', 'صواني ألمنيوم', 'شرائط ساتان', 'قوالب كيك ورقية', 'فلين حماية', 'أكياس حرارية', 'كرتون مضلّع'];
export const BUSY: Item[] = [
  ITEMS[0]!,
  { ...ITEMS[0]!, id: 'b20917', label: 'الحجز 20917', line: 'الغرض لم يصل', age: 'يوم وساعتين' },
  { ...ITEMS[1]!, age: '16 ساعة' },
  ...ITEMS.filter((i) => i.cat === 2),
  ...Array.from({ length: 96 }, (_, n): Item => ({ ...ITEMS[5]!, id: `x${n}`, label: `${NAMES[n % 10]}`, line: `${(n % 5) + 1} صور`.replace('1 صور', 'صورة').replace('2 صور', 'صورتان'), age: n < 40 ? `${20 - Math.floor(n / 3)} ساعة`.replace(/^(10|9|8|7) ساعة/, '$1 ساعات') : `${50 - Math.floor(n / 3)} دقيقة` })),
  ...ITEMS.filter((i) => i.cat > 2),
];
export const REASONS: Record<string, { label: string; text: string }[]> = {
  edit: [
    { label: 'السعر غير واضح', text: 'السعر غير واضح. اكتب سعر الكرتونة الواحدة، واذكر إن كان يتغير مع الكمية.' },
    { label: 'العنوان لا يصف المنتج', text: 'العنوان لا يصف المنتج. اكتب اسمه ومقاسه.' },
    { label: 'صور غير مناسبة', text: 'بعض الصور لا تُظهر المنتج بوضوح. ضع صوراً له وحده.' },
    { label: 'القسم غير صحيح', text: 'القسم لا يناسب المنتج. اختر القسم الأقرب إليه.' },
  ],
  reject: [
    { label: 'منتج لا يُسمح به', text: 'هذا المنتج لا يُسمح بعرضه في السوق.' },
    { label: 'إعلان مكرر', text: 'هذا الإعلان مكرر، ولك إعلان آخر للمنتج نفسه.' },
    { label: 'معلومات غير صحيحة', text: 'في الإعلان معلومات غير صحيحة عن المنتج.' },
  ],
  driver: [
    { label: 'وثيقة غير واضحة', text: 'صورة الوثيقة غير واضحة. صوّرها من جديد في ضوء جيد، وتأكد أن أطرافها ظاهرة.' },
    { label: 'وثيقة منتهية', text: 'الوثيقة منتهية. أرسل الوثيقة بعد تجديدها.' },
    { label: 'المعلومات لا تطابق الوثائق', text: 'الاسم في الطلب لا يطابق الاسم في الوثائق. صحّح الاسم ثم أرسل الطلب من جديد.' },
  ],
  vendor: [
    { label: 'الاسم لا يطابق', text: 'اسم النشاط في الوثيقة لا يطابق الاسم في حسابك.' },
    { label: 'وثيقة غير واضحة', text: 'صورة الوثيقة غير واضحة. صوّرها من جديد في ضوء جيد.' },
    { label: 'وثيقة منتهية', text: 'الوثيقة منتهية. أرسلها بعد تجديدها.' },
  ],
  booking: [
    { label: 'المبلغ المسجّل صحيح', text: 'راجعنا الحجز مع الطرفين. المبلغ الذي سجّله السائق هو المبلغ الذي استلمه.' },
    { label: 'خطأ في تسجيل المبلغ', text: 'راجعنا الحجز مع الطرفين. وقع خطأ في تسجيل المبلغ المستلم.' },
    { label: 'لم نستطع التأكد', text: 'تواصلنا مع الطرفين، ولم نستطع التأكد من المبلغ المستلم.' },
  ],
  stop: [
    { label: 'بلاغات متكررة', text: 'أوقفنا الحساب بعد بلاغات متكررة. تواصل معنا إن أردت المراجعة.' },
    { label: 'معلومات غير صحيحة', text: 'أوقفنا الحساب لأن معلوماته غير صحيحة.' },
  ],
  plain: [{ label: 'راجعنا الموضوع', text: 'راجعنا الموضوع واتخذنا ما يلزم.' }],
};
export const DOCS = [
  { id: 'id', name: 'الهوية', lines: 4 }, { id: 'lic', name: 'رخصة القيادة', lines: 5 }, { id: 'car', name: 'إثبات المركبة', lines: 6 },
];
/** وثيقة مرسومة: خطوط مكان الكلام، ولا شيء يُقرأ. */
export const DocArt = ({ lines, photo = true }: { lines: number; photo?: boolean }) => (
  <svg viewBox="0 0 320 200" className="adm-doc-art" aria-hidden="true">
    <rect width="320" height="200" className="adm-doc-paper" />
    <rect x="16" y="16" width="288" height="14" rx="4" className="adm-doc-head" />
    {photo ? <rect x="224" y="48" width="80" height="100" rx="6" className="adm-doc-line" /> : <circle cx="264" cy="92" r="34" className="adm-doc-line" />}
    {Array.from({ length: lines }, (_, i) => <rect key={i} x={i % 2 ? 56 : 28} y={52 + i * 22} width={(i % 2 ? 148 : 176)} height="8" rx="4" className="adm-doc-line" />)}
  </svg>
);
export const PEOPLE = {
  owner: { name: 'سامر الحسن', state: 'نشط', since: '14/09/2026', login: '30/12/2026 8:12 م', mail: 'samer@example.com', roles: ['project', 'vendor'], devices: [['جهاز 1', '30/12/2026 8:12 م'], ['جهاز 2', '02/12/2026 9:40 ص']] },
  driver: { name: 'السائق 1042', state: 'نشط', since: '03/08/2026', login: '31/12/2026 7:05 ص', mail: 'driver1042@example.com', roles: ['driver'], devices: [['جهاز 1', '31/12/2026 7:05 ص']] },
} as const;
