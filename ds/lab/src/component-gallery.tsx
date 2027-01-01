/**
 * معرض المكوّنات — صفحة واحدة للمالك (ROUND-FIX القسم 9، الوكيل الرابع، ه2).
 *
 * كل مكوّن حالي مرّة واحدة، مجموعًا بالنوع، بشكله المعتمد ظاهرًا، وحالاته
 * الرئيسية خلف ضغطة واحدة على اسمه. الأسماء واللافتات عربية بسيطة ولا
 * تظهر فيها كلمة تقنية.
 *
 * كيف يعيد استعمال العيّنات: الصفحة لا تنسخ عيّنة ولا تضيف مكوّناً. الفهرس
 * نفسه (شجرة `App` في وضع الفهرس: `nav` + `header` + `main.lab-main`) يُمرَّر
 * إليها أبناءً، فهي في وضع «gallery» تعرض الـ`main` وحده وتعيد ترتيب أقسامه
 * بقيم `order` (الـ`main` عمود flex أصلًا)، وتدرج عنوان كل مجموعة وعنوان كل
 * مكوّن عناصر هيكل خارجية لا تمسّ عقدة عيّنة. في وضع «catalog» تعيد الأبناء
 * كما هم، فالفهرس وبواباته لا يتغيران.
 *
 * الطيّ: كل قسم يُظهر «كتلة» واحدة (أول كتلة في العيّنة) وهو مطويّ، وكل
 * الكتل مفتوحًا، ومجموعة واحدة مفتوحة في الوقت نفسه. الكتل هي أبناء القسم
 * بعد العنوان، أو أبناء غلافه وحده إن كان غلافًا واحدًا (عيّنات الملفات
 * المجالية).
 */
import { useEffect, useLayoutEffect, useRef } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { Children, isValidElement } from 'react';
import { Button } from '@micro/ds';
import './component-gallery.css';

export type GalleryMode = 'catalog' | 'gallery';

interface GalleryItem { id: string; name: string }
interface GalleryGroup { id: string; name: string; items: GalleryItem[] }

const items = (pairs: [string, string][]): GalleryItem[] => pairs.map(([id, name]) => ({ id, name }));

/* المجموعات بالترتيب الذي يراه المالك. */
const GROUPS: GalleryGroup[] = [
  {
    id: 'buttons', name: 'الأزرار', items: items([
      ['button', 'الزر'],
      ['icon-button', 'زر بأيقونة'],
      ['action-bar', 'شريط الأزرار'],
      ['quick-actions', 'الأزرار السريعة'],
      ['quantity-stepper', 'عداد الكمية'],
      ['ask-button', 'زر «اسأل مايكرو»'],
      ['slide-to-confirm', 'السحب للتأكيد'],
    ]),
  },
  {
    id: 'fields', name: 'الحقول والاختيار', items: items([
      ['text-field', 'حقل النص'],
      ['name-field', 'حقل الاسم'],
      ['text-area', 'نص متعدد الأسطر'],
      ['search-field', 'البحث'],
      ['amount-field', 'حقل المبلغ'],
      ['amount-keypad', 'لوحة كتابة المبالغ'],
      ['voice-input', 'التسجيل الصوتي'],
      ['photo-uploader', 'إضافة الصور'],
      ['photo-crop', 'قص الصورة'],
      ['party-picker', 'اختيار الشخص'],
      ['fund-picker', 'اختيار الصندوق'],
      ['price-tier-builder', 'شرائح السعر'],
      ['price-tier-table', 'جدول شرائح السعر'],
      ['choice-grid', 'شبكة الاختيار'],
      ['checkbox', 'مربع الاختيار'],
      ['radio', 'اختيار واحد من قائمة'],
      ['toggle', 'مفتاح يعمل فورًا'],
      ['switch', 'مفتاح التشغيل'],
      ['segmented-control', 'التبديل بين الخيارات'],
      ['filter-chips', 'رقائق التصفية'],
      ['search-filters', 'تصفية النتائج'],
      ['date-quick-chips', 'التواريخ السريعة'],
      ['time-picker', 'اختيار الوقت'],
      ['duration-picker', 'اختيار المدة'],
      ['movement-type-control', 'نوع الحركة'],
    ]),
  },
  {
    id: 'rows', name: 'الصفوف والقوائم', items: items([
      ['object-row', 'الصف'],
      ['line-item-row', 'بند في فاتورة'],
      ['order-row', 'صف الطلب'],
      ['movement-row', 'صف حركة مالية'],
      ['transfer-row', 'صف تحويل بين صندوقين'],
      ['balance-row', 'صف المستحق'],
      ['notification-row', 'صف إشعار'],
      ['tool-row', 'صف الأداة'],
      ['date-line', 'سطر التاريخ'],
      ['key-value-list', 'قائمة معلومات'],
      ['data-table', 'الجدول'],
      ['activity-log', 'سجل الأحداث'],
      ['linked-objects', 'روابط مرتبطة'],
      ['disclosure', 'السؤال الموسّع'],
    ]),
  },
  {
    id: 'cards', name: 'البطاقات والرسائل', items: items([
      ['surface', 'السطح'],
      ['well', 'الصندوق الغائر'],
      ['section', 'القسم'],
      ['hero', 'السطح البطل'],
      ['tile', 'البلاطة'],
      ['object-card', 'بطاقة عنصر'],
      ['next-action-card', 'بطاقة الخطوة التالية'],
      ['metric', 'المقياس'],
      ['metric-small', 'المقياس الصغير'],
      ['before-after', 'قبل وبعد'],
      ['badge', 'شارة الحالة'],
      ['entity', 'علامة الشخص أو المتجر'],
      ['slide-name', 'الاسم المتحرك'],
      ['skeleton', 'هيكل التحميل'],
      ['empty-state', 'لا توجد بيانات'],
      ['error-state', 'رسالة الفشل'],
      ['inline-banner', 'شريط التنبيه'],
      ['toast', 'الإشعار العابر'],
      ['save-state', 'حالة الحفظ'],
      ['permission-notice', 'إشعار الصلاحيات'],
      ['start-card', 'بطاقة البداية'],
      ['start-art', 'رسمة البداية'],
      ['step-list', 'الخطوات المرقّمة'],
      ['google-sign-in-slot', 'الدخول بحساب Google'],
    ]),
  },
  {
    id: 'money', name: 'المال', items: items([
      ['controls', 'إخفاء المبالغ'],
      ['money', 'المبلغ'],
      ['money-quad', 'ملخّص الفلوس'],
      ['payment-progress', 'تقدّم السداد'],
      ['needs-you', 'يحتاجك'],
      ['statement', 'قائمة الدخل'],
    ]),
  },
  {
    id: 'charts', name: 'الرسوم', items: items([
      ['chart-bars', 'أعمدة الأيام'],
      ['chart-ranked', 'ترتيب الزبائن'],
      ['chart-stacked', 'توزيع المصاريف'],
      ['chart-balance', 'ميزان الدخل والخرج'],
      ['chart-quad', 'أرقام حول رقم'],
      ['chart-ring', 'حلقة المصاريف'],
      ['chart-tanks', 'نسب الإنجاز'],
    ]),
  },
  {
    id: 'calendar', name: 'التقويم والمواعيد', items: items([
      ['month-grid', 'تقويم الشهر'],
      ['week-strip', 'شريط الأسبوع'],
      ['agenda-list', 'قائمة الأيام'],
      ['date-picker', 'اختيار التاريخ'],
      ['period-switcher', 'تبديل الفترة'],
      ['slot-picker', 'اختيار موعد'],
    ]),
  },
  {
    id: 'market', name: 'السوق', items: items([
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
    ]),
  },
  {
    id: 'ask', name: '«اسأل مايكرو»', items: items([
      ['ask-panel', 'لوحة السؤال'],
      ['ask-user-message', 'رسالة السؤال'],
      ['ask-thinking', 'انتظار الجواب'],
      ['ask-answer', 'الجواب النصي'],
      ['ask-computed-result', 'جواب برقم ومصدره'],
      ['ask-nav-result', 'جواب بعنصر من المتجر'],
      ['ask-replies', 'أزرار الجواب'],
      ['ask-context-chip', 'رقاقة سياق السؤال'],
      ['ask-draft-card', 'بطاقة مسودة'],
      ['ask-trial', 'تجربة داخل المحادثة'],
      ['ask-consent', 'طلب الإذن'],
      ['ask-limit', 'جواب خارج الصلاحيات'],
      ['ask-about-this', 'زر «اسأل عن هذا»'],
      ['ask-points', 'نقاط السبب والرأي'],
      ['ask-section', 'جزء من الجواب'],
    ]),
  },
  {
    id: 'admin', name: 'لوحة الإدارة', items: items([
      ['admin-frame', 'نافذة الإدارة'],
      ['split-view', 'القائمة والتفاصيل'],
      ['review-queue-item', 'صف المراجعة'],
      ['review-card', 'بطاقة المراجعة'],
      ['report-item', 'صف البلاغ'],
      ['report-sheet', 'ورقة البلاغ'],
    ]),
  },
  {
    id: 'messages', name: 'الإشعارات', items: items([
      ['notifications-button', 'زر الإشعارات'],
      ['notifications-bell', 'جرس الإشعارات'],
      ['notification-banner', 'بطاقة الإشعار'],
      ['notifications-page', 'صفحة الإشعارات'],
    ]),
  },
  {
    id: 'navigation', name: 'التنقل والأوراق', items: items([
      ['tab-bar', 'شريط التبويبات'],
      ['page-header', 'رأس الصفحة'],
      ['context-bar', 'الشريط العلوي'],
      ['project-switcher', 'تبديل المشروع'],
      ['side-panel', 'اللوحة الجانبية'],
      ['page-search', 'بحث الصفحة'],
      ['sheet', 'الورقة'],
      ['confirm-sheet', 'ورقة التأكيد'],
      ['object-sheet', 'ورقة التفاصيل'],
      ['micro-logo', 'شعار مايكرو'],
      ['micro-logo-first', 'شعار أول دخول'],
      ['guest-shell', 'شاشة الزائر'],
    ]),
  },
];

/* ما لا يظهر في المعرض وسببه. يُذكر كل صف في تقرير الوكيل الرابع. */
const LEFT_OUT: Record<string, string> = {
  /* أدوات المختبر لا مكوّنات */
  'text-override': 'أداة مختبر',
  /* صفحات تركيب كاملة، لا مكوّن واحد */
  'manage-operations': 'صفحة تركيب',
  'manage-compose': 'صفحة تركيب',
  'finance-compose': 'صفحة تركيب',
  'orders-compose': 'صفحة تركيب',
  'delivery-compose': 'صفحة تركيب',
  'market-compose': 'صفحة تركيب',
  'review-compose': 'صفحة تركيب',
  'charts-compose': 'صفحة تركيب',
  'ask-compose': 'صفحة تركيب',
  'm09-detail': 'صفحة تركيب',
  /* حدائق قياس وخيارات، لا مكوّن */
  'manage-options': 'حديقة خيارات',
  'tiles-boxes-152': 'حديقة قياس',
  'surface-press-154': 'حديقة قياس',
  'action-row': 'تركيب مضيف',
  'ask-panel-options': 'حديقة خيارات',
  'ask-decision-74': 'حديقة قرار',
  'ask-decision-75': 'حديقة قرار',
  'decision-75-divider': 'حديقة قرار',
  'market-tier-builder': 'عيّنة مكررة لشرائح السعر',
  'market-card': 'عيّنة مركّبة',
  /* «قديم» أو «غير مستعمل» — القسم 5 من ROUND-FIX */
  'filter-cells': 'قديم',
  'chart-card': 'قديم',
  'chart-compare': 'قديم',
  'chart-line': 'قديم',
  'debt-card': 'قديم',
  'debt-summary': 'قديم',
  'ledger-row': 'قديم',
  'insight-card': 'قديم',
  'order-card': 'قديم',
  'day-timeline': 'قديم',
  'decision-card': 'قديم',
  'fund-card': 'قديم',
  'notification-center': 'غير مستعمل',
  'supplier-header': 'قديم',
  'locked-details': 'قديم',
  'listing-status-badge': 'قديم',
  /* التوصيل مؤجّل */
  'driver-approval-status': 'توصيل',
  'driver-approval-card': 'توصيل',
  'status-track': 'توصيل',
  'driver-card': 'توصيل',
  'route-line': 'توصيل',
  'rating-stars': 'توصيل',
};

const OTHERS_GROUP = 'أخرى';
const CHROME = 'data-lab-gallery-chrome';
const OPEN_ATTR = 'data-lab-gallery-open';
const SECTION_ATTR = 'data-lab-gallery-section';
const HEAD_ATTR = 'data-lab-gallery-head';
const OLD_WORD = /^(قديم|غير مستعمل)/;
const LATIN = /[A-Za-z]/;
const LATIN_PAREN = /\s*\([^)]*[A-Za-z][^)]*\)/g;
const LATIN_WORD = /[A-Za-z][A-Za-z0-9_=.,/:-]*/g;
const ARABIC = /[\u0600-\u06FF]/;

function elementChildren(parent: Element): HTMLElement[] {
  return Array.from(parent.children) as HTMLElement[];
}

function isChrome(el: HTMLElement): boolean {
  return el.hasAttribute(CHROME);
}

/** كتل العيّنة: أبناء القسم بعد العنوان، أو أبناء غلافه الواحد (عيّنات الملفات المجالية). */
function blocksOf(section: HTMLElement): HTMLElement[] {
  const kids = elementChildren(section).filter((el) => !isChrome(el) && el.tagName !== 'H2');
  const single = kids.length === 1 && kids[0].tagName === 'DIV' && !kids[0].classList.contains('lab-row')
    ? kids[0] : null;
  return single ? elementChildren(single).filter((el) => !isChrome(el) && el.tagName !== 'H2') : kids;
}

function setOpen(section: HTMLElement, open: boolean) {
  if (open) section.setAttribute(OPEN_ATTR, '');
  else section.removeAttribute(OPEN_ATTR);
  blocksOf(section).forEach((block, index) => {
    if (index > 0 && !open) block.setAttribute('hidden', '');
    else block.removeAttribute('hidden');
  });
  const head = section.querySelector(`:scope > [${HEAD_ATTR}]`);
  head?.setAttribute('aria-expanded', open ? 'true' : 'false');
  const hint = head?.querySelector('.lab-gallery-hint');
  if (hint) hint.textContent = open ? 'إخفاء الحالات' : 'الحالات';
}

/** يخفي اللافتة التقنية البحتة، ويرفع القوس التقني من لافتة فيها عربي («حجم صغير (sm)»). */
function simplifyLabels(section: HTMLElement) {
  section.querySelectorAll('.lab-label').forEach((label) => {
    if (label.querySelector('.lab-label')) return;
    const text = label.textContent ?? '';
    if (!LATIN.test(text)) return;
    const plain = text.replace(LATIN_PAREN, '').replace(LATIN_WORD, '').replace(/\s{2,}/g, ' ').trim();
    if (ARABIC.test(plain)) label.textContent = plain;
    else label.setAttribute('hidden', '');
  });
}

export interface GalleryReport { unlisted: string[]; missing: string[] }

/**
 * ترتيب الأقسام وتسميتها وطيّها داخل المعرض. عناصر الهيكل وحدها تُنشأ
 * (عنوان مجموعة وعنوان مكوّن)؛ عقد العيّنات تُرتَّب وتُطوى بالخصائص فقط.
 * تنظّف هيكلها القديم أولًا، فتعاد بعد كل رسم بلا تراكم.
 */
export function arrangeGallery(root: HTMLElement, catalogNames: Record<string, string> = {}): GalleryReport {
  const report: GalleryReport = { unlisted: [], missing: [] };
  const main = root.querySelector('main.lab-main');
  if (!main) return report;
  /* المجموعة المفتوحة الآن تبقى مفتوحة بعد إعادة الترتيب (كل رسم لـApp
     يعيد التمريرة): يُحفظ معرّفها قبل تنظيف الهيكل ويُعاد فتحها آخرًا. */
  const openId = root.querySelector(`section[${OPEN_ATTR}]`)?.id ?? '';
  root.querySelectorAll(`[${CHROME}]`).forEach((node) => node.remove());
  const sections = elementChildren(main).filter((el) => el.tagName === 'SECTION');
  const byId = new Map(sections.map((sec) => [sec.id, sec]));
  /* كل ابن للـmain ليس قسم مكوّن (مسرح توست، حديقة مستقلة، لوحة الحساب)
     يبقى في آخر الصفحة: بلا قيمة order يكون 0 فيقع بين عنوان المجموعة
     الأولى ومكوّنها الأول. */
  elementChildren(main).forEach((el) => {
    if (el.tagName !== 'SECTION') el.style.order = '100000';
  });
  let order = 0;

  const placeGroup = (id: string, name: string) => {
    const heading = document.createElement('h2');
    heading.className = 'lab-gallery-group';
    heading.id = `lab-gallery-${id}`;
    heading.setAttribute(CHROME, '');
    heading.setAttribute('tabindex', '-1');
    heading.textContent = name;
    heading.style.order = String(order++);
    main.insertBefore(heading, sections[0] ?? null);
  };
  const placeItem = (section: HTMLElement, name: string) => {
    section.style.order = String(order++);
    section.removeAttribute('hidden');
    section.setAttribute(SECTION_ATTR, '');
    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'lab-gallery-head';
    head.setAttribute(HEAD_ATTR, '');
    head.setAttribute(CHROME, '');
    head.setAttribute('aria-expanded', 'false');
    const title = document.createElement('span');
    title.className = 'lab-gallery-name';
    title.textContent = name;
    const hint = document.createElement('span');
    hint.className = 'lab-gallery-hint';
    hint.textContent = 'الحالات';
    head.append(title, hint);
    section.insertBefore(head, section.firstChild);
    simplifyLabels(section);
    setOpen(section, false);
  };

  GROUPS.forEach((group) => {
    const present = group.items.filter((item) => byId.has(item.id));
    group.items.forEach((item) => { if (!byId.has(item.id)) report.missing.push(item.id); });
    if (present.length === 0) return;
    placeGroup(group.id, group.name);
    present.forEach((item) => placeItem(byId.get(item.id)!, item.name));
  });

  /* قسم لم يُذكر في الجدول ولا في قائمة الإسقاط يظهر في «أخرى» باسمه من
     الفهرس، فلا يسقط مكوّن وصل من وكيل آخر بلا أن يُرى (ويُسجّل في التقرير). */
  const listed = new Set(GROUPS.flatMap((group) => group.items.map((item) => item.id)));
  const extra = sections.filter((sec) => !listed.has(sec.id) && !(sec.id in LEFT_OUT));
  if (extra.length > 0) {
    placeGroup('other', OTHERS_GROUP);
    extra.forEach((sec) => {
      const own = sec.querySelector(':scope > .lab-title, :scope > div > .lab-title');
      /* الاسم من فهرس المختبر (عربي) ثم من عنوان القسم؛ المعرّف التقني آخر
         الحلول، ويُسجّل في التقرير ليُضاف إلى الجدول. */
      const raw = catalogNames[sec.id] ?? own?.textContent ?? '';
      const name = raw.replace(LATIN_PAREN, '').replace(LATIN_WORD, '').trim() || sec.id;
      report.unlisted.push(sec.id);
      placeItem(sec, name);
    });
  }

  Object.keys(LEFT_OUT).forEach((id) => {
    const sec = byId.get(id);
    if (!sec) return;
    sec.style.order = '';
    sec.setAttribute('hidden', '');
    sec.removeAttribute(SECTION_ATTR);
  });

  /* أسطر «قديم» و«غير مستعمل» داخل عيّنة مكوّن حالي */
  root.querySelectorAll(`[${SECTION_ATTR}] .lab-row`).forEach((row) => {
    const label = row.querySelector('.lab-label');
    if (label && OLD_WORD.test(label.textContent?.trim() ?? '')) row.setAttribute('hidden', '');
  });
  const wasOpen = byId.get(openId);
  if (wasOpen && wasOpen.hasAttribute(SECTION_ATTR)) setOpen(wasOpen, true);
  return report;
}

export interface ComponentGalleryProps {
  mode: GalleryMode;
  /** خط 100 أو 200: مفتاحا المعرض يقرآنه ويضبطانه كما في الفهرس */
  scale: 100 | 200;
  onScale: (next: 100 | 200) => void;
  /** أسماء أقسام الفهرس بالعربية (SECTIONS من App): اسم كل مكوّن يصل جديدًا
   *  ولا يكون بعد في جدول المعرض */
  catalogNames?: Record<string, string>;
  /** الرجوع إلى رئيسية المختبر */
  onBack: () => void;
  /** شجرة الفهرس نفسها: nav + header + main.lab-main من App */
  children: ReactNode;
}

export function ComponentGallery({ mode, scale, onScale, onBack, catalogNames, children }: ComponentGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (mode !== 'gallery' || !rootRef.current) return;
    arrangeGallery(rootRef.current, catalogNames);
  }, [mode, children, catalogNames]);

  /* فتح المعرض يبدأ من أعلى الصفحة: عيّنة تركّز حقلها عند التركيب (لوحة
     «اسأل»)، والمتصفح يمرّر إليها فتفتح الصفحة في وسطها. يُلغى التركيز
     ويُعاد التمرير إلى الأعلى حتى أول تمرير أو لمس من المالك. */
  useEffect(() => {
    if (mode !== 'gallery') return;
    let cancelled = false;
    const cancel = () => { cancelled = true; };
    const toTop = () => {
      if (cancelled) return;
      const active = document.activeElement;
      if (active instanceof HTMLElement && rootRef.current?.contains(active) && !active.hasAttribute(HEAD_ATTR)) active.blur();
      window.scrollTo(0, 0);
    };
    const timers = [0, 80, 300, 800].map((ms) => window.setTimeout(toTop, ms));
    window.addEventListener('wheel', cancel, { once: true, passive: true });
    window.addEventListener('touchstart', cancel, { once: true, passive: true });
    window.addEventListener('keydown', cancel, { once: true });
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('keydown', cancel);
    };
  }, [mode]);

  if (mode === 'catalog') return <>{children}</>;

  /* الـ`main` وحده من شجرة الفهرس: ابنًا مباشرًا، أو داخل صفحة الفهرس
     (div.lab-page: nav + header + main) كما يمرره App. */
  let main: ReactNode = null;
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === 'main') main = child;
    else {
      const inner = (child.props as { children?: ReactNode }).children;
      Children.forEach(inner, (grandchild) => {
        if (isValidElement(grandchild) && grandchild.type === 'main') main = grandchild;
      });
    }
  });

  const toggle = (section: HTMLElement | null) => {
    if (!section || !rootRef.current) return;
    const open = !section.hasAttribute(OPEN_ATTR);
    rootRef.current.querySelectorAll(`section[${OPEN_ATTR}]`).forEach((other) => {
      if (other !== section) setOpen(other as HTMLElement, false);
    });
    setOpen(section, open);
  };
  const onClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const head = (event.target as HTMLElement).closest<HTMLElement>(`[${HEAD_ATTR}]`);
    if (!head) return;
    event.preventDefault();
    toggle(head.closest('section'));
  };
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const head = (event.target as HTMLElement).closest<HTMLElement>(`[${HEAD_ATTR}]`);
    if (!head) return;
    event.preventDefault();
    toggle(head.closest('section'));
  };

  return (
    <div className="lab-page lab-gallery" data-ds-check="component-gallery">
      <header className="lab-gallery-bar">
        <Button variant="text" size="sm" onPress={onBack}>رجوع</Button>
        <h1 className="lab-gallery-title">مكوّنات مايكرو</h1>
        <div className="lab-gallery-keys" role="group" aria-label="حجم الخط">
          <button type="button" className={scale === 100 ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => onScale(100)}>خط عادي</button>
          <button type="button" className={scale === 200 ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => onScale(200)}>خط كبير</button>
        </div>
      </header>
      <nav className="lab-gallery-index" aria-label="مجموعات المكوّنات">
        {GROUPS.map((group) => (
          <a key={group.id} href={`#lab-gallery-${group.id}`}>{group.name}</a>
        ))}
      </nav>
      <div className="lab-gallery-root" ref={rootRef} onClick={onClick} onKeyDown={onKeyDown}>
        {main}
      </div>
    </div>
  );
}

export const GALLERY_GROUPS = GROUPS;
export const GALLERY_LEFT_OUT = LEFT_OUT;
