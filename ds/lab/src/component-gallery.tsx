/**
 * معرض المكوّنات — صفحة واحدة للمالك (ROUND-FIX القسم 9، الوكيل الرابع، ه2).
 *
 * كل مكوّن حالي مرّة واحدة، مجموعًا بالنوع، بشكله المعتمد ظاهرًا بلا ضغطة،
 * وحالاته الأخرى خلف ضغطة واحدة على اسمه. الأسماء واللافتات عربية بسيطة
 * ولا تظهر فيها كلمة تقنية.
 *
 * الجداول الثلاثة (GROUPS وLEFT_OUT وLOOK) في `./gallery/`: خمسة ملفات
 * بمناطق الوكلاء الخمسة (FIX-LIBRARY §2 و§3) و`index.ts` يدمجها بترتيبها
 * نفسه؛ معرّف في ملفين يفشل اختبار `ds/src/gallery-merge.test.ts`.
 *
 * الإطار على الحاسوب (FIX-LIBRARY §7 المهمة 4.2): من 720px وأوسع تعرض
 * الصفحة قائمة المكوّنات جانبًا وهاتفًا بجانبها، وهاتف حقيقي: إطار iframe
 * بعرض 360 وارتفاع 780 يحمل الملف نفسه (‏`?view=gallery&focus=<المعرّف>`)
 * فيقرأ عرضه ومسافاته وشرائطه الثابتة وأوراقه من نافذته هو، لا من مربع
 * مصطنع. مداخل لوحة الإدارة تأخذ إطار لابتوب أعرض. تحت 720: بلا إطار وبعرض
 * الشاشة كما كان. والوصلة تعمل من file:// كما من رابط raw.githack: الرسائل
 * بين الإطارين بـpostMessage والاتجاه '*'، والمعرّف في الوصلة نفسها.
 *
 * كيف يعيد استعمال العيّنات: الصفحة لا تنسخ عيّنة ولا تضيف مكوّناً. الفهرس
 * نفسه (شجرة `App` في وضع الفهرس: `nav` + `header` + `main.lab-main`) يُمرَّر
 * إليها أبناءً، فهي في وضع «gallery» تعرض الـ`main` وحده وتعيد ترتيب أقسامه
 * بقيم `order` (الـ`main` عمود flex أصلًا)، وتدرج عنوان كل مجموعة وعنوان كل
 * مكوّن عناصر هيكل خارجية لا تمسّ عقدة عيّنة. في وضع «catalog» تعيد الأبناء
 * كما هم، فالفهرس وبواباته لا يتغيّران.
 *
 * الطيّ (القسم 9ب، المهمة 1): كل قسم يُظهر «كتلة الشكل» وهو مطويّ — أي
 * الكتلة التي فيها الشكل المعتمد للمكوّن — وكل الكتل مفتوحًا، ومجموعة واحدة
 * مفتوحة في الوقت نفسه. الكتل هي أبناء القسم بعد العنوان وشرحه
 * (‏`.lab-title` و`.lab-note` ليستا كتلة: قبل 9ب كان الشرح يُحسب أول كتلة
 * فتُطوى كل الكتل الحقيقية ويظهر الاسم بلا شيء تحته)، أو أبناء غلافه وحده
 * إن كان غلافًا واحدًا (عيّنات الملفات المجالية). كتلة الشكل يسمّيها جدول
 * `LOOK` لكل مكوّن يحتاج غير أول كتلة (لوحة المفاتيح تحت الحقل، واللوحة
 * الجانبية مفتوحة داخل مسرحها، وغير ذلك)؛ وفيها أيضًا أزرار الاختبار التي
 * يخفيها المدخل المطوي (‏«احفظ الحركة» ونحوها).
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, ReactNode } from 'react';
import { Children, isValidElement } from 'react';
import { Button } from '@micro/ds';
import { GALLERY_GROUPS as GROUPS, GALLERY_LEFT_OUT as LEFT_OUT, GALLERY_LOOK as LOOK } from './gallery';
import { SCREENS } from './screens';
import './component-gallery.css';

export type GalleryMode = 'catalog' | 'gallery';

const OTHERS_GROUP = 'أخرى';
const CHROME = 'data-lab-gallery-chrome';
const OPEN_ATTR = 'data-lab-gallery-open';
const SECTION_ATTR = 'data-lab-gallery-section';
const HEAD_ATTR = 'data-lab-gallery-head';
const HIDDEN_ATTR = 'data-lab-gallery-hidden';
const OLD_ATTR = 'data-lab-gallery-old';
const OLD_WORD = /^(قديم|غير مستعمل)/;
const LATIN = /[A-Za-z]/;
const ARABIC = /[\u0600-\u06FF]/;
/* ما ليس كتلة عيّنة: عنوان القسم وشرحه التقني */
const NON_BLOCK = new Set(['lab-title', 'lab-tech', 'lab-note']);

/* ── الإطار على الحاسوب (4.2) ── */
/* من هذا العرض وأوسع: قائمة جانبية وهاتف بجانبها. مقاسات المسرح المادية
   (هاتف 360×780 ولابتوب 1024) في component-gallery.css: قيم جهاز لا قيم
   مكوّن، فلا رمز لها في tokens.json */
const DESKTOP_MIN = 720;
/* مداخل لوحة الإدارة: إطار لابتوب أعرض من الهاتف */
const LAPTOP_ENTRIES = new Set(['admin-frame', 'split-view', 'record-table']);

/** وصلة المسرح: الملف نفسه بوضع المعرض وهدفه — مدخل بـfocus وشاشة بـscreen */
export function stageHref(target: StageTarget): string {
  const param = target.kind === 'screen' ? 'screen' : 'focus';
  return `${window.location.pathname}?view=gallery&${param}=${encodeURIComponent(target.id)}`;
}

/** مداخل لوحة الإدارة يعرضها المسرح بإطار لابتوب لا هاتف */
export function isLaptopEntry(id: string): boolean {
  return LAPTOP_ENTRIES.has(id);
}

/** هدف المسرح: مدخل مكوّن أو شاشة (4.3) */
export interface StageTarget { kind: 'entry' | 'screen'; id: string }

/** مجموعة «الشاشات» من سجل screens/ — تختفي ما دامت فارغة (4.3) */
const SCREENS_GROUP_ID = 'screens';
const SCREENS_GROUP = SCREENS.length > 0
  ? [{ id: SCREENS_GROUP_ID, name: 'الشاشات', items: SCREENS.map((screen) => ({ id: screen.id, name: screen.name })) }]
  : [];
const VIEW_GROUPS = [...GROUPS, ...SCREENS_GROUP];

/** اسم الشاشة من سجلها */
const SCREEN_NAME_INDEX = new Map(SCREENS.map((screen) => [screen.id, screen.name] as const));

function screenName(id: string): string {
  return SCREEN_NAME_INDEX.get(id) ?? id;
}

/** داخل إطار؟ (الإطار المسرحي على الحاسوب) — يعمل من file:// أيضًا */
function isEmbedded(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

/** اسم المدخل من جدول المعرض، وعلى الأفق من أسماء الفهرس */
const NAME_INDEX = new Map(GROUPS.flatMap((group) => group.items.map((item) => [item.id, item.name] as const)));

function entryName(id: string, catalogNames: Record<string, string>): string {
  return NAME_INDEX.get(id) ?? catalogNames[id] ?? id;
}

function elementChildren(parent: Element): HTMLElement[] {
  return Array.from(parent.children) as HTMLElement[];
}

function isChrome(el: HTMLElement): boolean {
  return el.hasAttribute(CHROME);
}

function isBlock(el: HTMLElement): boolean {
  return !isChrome(el) && el.tagName !== 'H2' && ![...el.classList].some((name) => NON_BLOCK.has(name));
}

/** كتل العيّنة: أبناء القسم بعد العنوان والشرح، أو أبناء غلافه الواحد (عيّنات الملفات المجالية). */
function blocksOf(section: HTMLElement): HTMLElement[] {
  const kids = elementChildren(section).filter(isBlock);
  const single = kids.length === 1 && kids[0].tagName === 'DIV' && !kids[0].classList.contains('lab-row')
    ? kids[0] : null;
  return single ? elementChildren(single).filter(isBlock) : kids;
}

function hide(el: HTMLElement) {
  el.setAttribute(HIDDEN_ATTR, '');
  el.setAttribute('hidden', '');
}

function show(el: HTMLElement) {
  if (!el.hasAttribute(HIDDEN_ATTR)) return;
  el.removeAttribute(HIDDEN_ATTR);
  el.removeAttribute('hidden');
}

/** كتلة تحمل علامة «قديم/غير مستعمل» على لافتتها تُستبعد من المعرض مطويًا ومفتوحًا. */
function isOld(block: HTMLElement): boolean {
  if (block.hasAttribute(OLD_ATTR)) return true;
  const label = block.querySelector('.lab-label');
  const old = label ? OLD_WORD.test(label.textContent?.trim() ?? '') : false;
  if (old) block.setAttribute(OLD_ATTR, '');
  return old;
}

/** `text=…` تبدأ به لافتة الكتلة؛ غيره محدّد CSS يطابق الكتلة نفسها أو ما فيها. */
function matches(block: HTMLElement, selector: string): boolean {
  if (selector.startsWith('text=')) {
    const label = block.querySelector('.lab-label');
    return (label?.textContent ?? '').trim().startsWith(selector.slice(5));
  }
  return block.matches(selector) || block.querySelector(selector) !== null;
}

function lookBlocks(section: HTMLElement): HTMLElement[] {
  const blocks = blocksOf(section);
  const rule = LOOK[section.id];
  /* كل محدّد يجلب أول كتلة يطابقها، فلا تتكرر حالة بأختها */
  if (rule?.pick) {
    return rule.pick
      .map((selector) => blocks.find((block) => matches(block, selector)))
      .filter((block): block is HTMLElement => block !== undefined);
  }
  return [blocks.find((block) => !isOld(block)) ?? blocks[0]].filter((block): block is HTMLElement => block !== undefined);
}

function setOpen(section: HTMLElement, open: boolean) {
  if (open) section.setAttribute(OPEN_ATTR, '');
  else section.removeAttribute(OPEN_ATTR);
  const look = lookBlocks(section);
  blocksOf(section).forEach((block) => {
    if (open || look.includes(block)) show(block);
    else hide(block);
  });
  /* أزرار الاختبار: تظهر مفتوحًا (يستعملها من يفحص الحالات) وتغيب مطويًا */
  blocksOf(section).forEach((block) => {
    (LOOK[section.id]?.hide ?? []).forEach((selector) => {
      block.querySelectorAll<HTMLElement>(selector).forEach(open ? show : hide);
    });
  });
  const head = section.querySelector(`:scope > [${HEAD_ATTR}]`);
  head?.setAttribute('aria-expanded', open ? 'true' : 'false');
  const hint = head?.querySelector('.lab-gallery-hint');
  if (hint) hint.textContent = open ? 'إخفاء الحالات' : 'الحالات';
}

/** رأس المدخل: الاسم وزر الحالات — عنصر هيكل خارج عقدة العيّنة */
function placeHead(section: HTMLElement, name: string) {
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
}

/**
 * اللافتة بالعربية البسيطة: تُرفع منها الإشارات التقنية (أسماء المراجع
 * والأرقام مثل MICRO-R8 و§4.1 وف12 وD01، والقيم مثل layout=list، والأقواس
 * التي فيها حرف لاتيني أو رقم). لا يبقى فيها عربي: تُخفى.
 */
function plainCaption(text: string): string {
  const letters = (part: string) => (part.match(/[\u0621-\u064A]/g) ?? []).length;
  let plain = text.normalize('NFKC')
    /* الأقواس التقنية: يُرفع ما فيه حرف لاتيني أو رقم، ويبقى ما هو عربي خالص */
    .replace(/[{}[\]"“”'`«»]/g, ' ')
    .replace(/\([^()]*\)/g, (all: string) => (ARABIC.test(all) && !/[A-Za-z0-9§#=]/.test(all) ? all : ' '))
    .replace(/MICRO-[A-Z0-9]+(\s+S\d+)?/g, ' ')
    .replace(/§\s*\d+(\.\d+)?/g, ' ')
    .replace(/#[0-9]+/g, ' ')
    .replace(/\d{2,}\s*[×x]\s*\d{2,}/g, ' ')
    /* كلمات لاتينية بقيمها (layout=list، corner="auto"، D01/D02) */
    .replace(/[A-Za-z][A-Za-z0-9_=.,"':/×-]*/g, ' ')
    /* أرقام ملتصقة بحرف عربي: ف12، 79أ، ج5 */
    .replace(/\d+[ء-ي]+|[ء-ي]+\d+[ء-ي]?\d*/g, ' ')
    /* حروف الوصل الباقية وحدها بعد رفع اللاتيني */
    .replace(/\s[ء-ي]\s/g, ' ');
  /* جزء «أ — ب»: يبقى فيه عربي كافٍ فقط */
  plain = plain.split(/\s(?:—|·)\s|\s—\s/)
    .map((part) => part.trim())
    .filter((part) => letters(part) >= 4)
    .join(' — ');
  return plain.replace(/\s{2,}/g, ' ').replace(/^[\s—·:,،/]+|[\s—·:,،/]+$/g, '').trim();
}

/** تنظّف لافتات القسم، ويخفي ما بقي فيه كلمة تقنية وحدها. */
function simplifyLabels(section: HTMLElement) {
  section.querySelectorAll('.lab-label').forEach((label) => {
    if (label.querySelector('.lab-label')) return;
    const text = label.textContent ?? '';
    if (!LATIN.test(text) && !/[0-9{}[\]"§#]/.test(text)) return;
    const plain = plainCaption(text);
    if (plain) label.textContent = plain;
    else hide(label as HTMLElement);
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
  /* كل ابن للـmain ليس قسم مكوّن (ورقة حية تُفتح فوق الصفحة) يبقى في آخر
     الصفحة: بلا قيمة order يكون 0 فيقع بين عنوان المجموعة الأولى ومكوّنها
     الأول. والحدائق الحرّة بلا قسم (مربعات الشهر المطوية) ليست مدخلًا:
     تُخفى في المعرض وحده. */
  elementChildren(main).forEach((el) => {
    if (el.tagName !== 'SECTION') {
      el.style.order = '100000';
      if (el.classList.contains('lab-row')) hide(el);
    }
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
    placeHead(section, name);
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
      const name = raw.replace(/\([^)]*[A-Za-z][^)]*\)/g, '').replace(/[A-Za-z]+/g, '').trim() || sec.id;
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

  /* أسطر «قديم» و«غير مستعمل» داخل عيّنة مكوّن حالي: مستبعدة دائمًا */
  root.querySelectorAll<HTMLElement>(`section[${SECTION_ATTR}] .lab-row`).forEach((row) => {
    if (isOld(row)) hide(row);
  });
  const wasOpen = byId.get(openId);
  if (wasOpen && wasOpen.hasAttribute(SECTION_ATTR)) setOpen(wasOpen, true);
  return report;
}

/**
 * عرض التركيز (4.2): المدخل المختار وحده يملأ الصفحة — داخل إطار المسرح
 * على الحاسوب، وبعرض الشاشة على الهاتف. القسم يُفتح بحالاته كاملة، ورأسه
 * يحمل اسمه وزر الحالات، وأسطر «قديم» مستبعدة كما في المعرض.
 */
export function arrangeFocus(root: HTMLElement, focusId: string, catalogNames: Record<string, string> = {}): boolean {
  const main = root.querySelector('main.lab-main');
  if (!main) return false;
  root.querySelectorAll(`[${CHROME}]`).forEach((node) => node.remove());
  const sections = elementChildren(main).filter((el) => el.tagName === 'SECTION');
  const target = sections.find((el) => el.id === focusId);
  sections.forEach((el) => { if (el !== target) el.setAttribute('hidden', ''); });
  elementChildren(main).forEach((el) => {
    if (el.tagName !== 'SECTION') el.setAttribute('hidden', '');
  });
  if (!target) return false;
  target.removeAttribute('hidden');
  target.setAttribute(SECTION_ATTR, '');
  placeHead(target, entryName(focusId, catalogNames));
  simplifyLabels(target);
  setOpen(target, true);
  target.querySelectorAll<HTMLElement>('.lab-row').forEach((row) => {
    if (isOld(row)) hide(row);
  });
  return true;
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

/** الـ`main` وحده من شجرة الفهرس: ابنًا مباشرًا، أو داخل صفحة الفهرس
 *  (div.lab-page: nav + header + main) كما يمرره App. */
function extractMain(children: ReactNode): ReactNode {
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
  return main;
}

function ScaleKeys({ scale, onScale }: { scale: 100 | 200; onScale: (next: 100 | 200) => void }) {
  return (
    <div className="lab-gallery-keys" role="group" aria-label="حجم الخط">
      <button type="button" className={scale === 100 ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => onScale(100)}>خط عادي</button>
      <button type="button" className={scale === 200 ? 'lab-key lab-key--on' : 'lab-key'} onClick={() => onScale(200)}>خط كبير</button>
    </div>
  );
}

export function ComponentGallery({ mode, scale, onScale, onBack, catalogNames, children }: ComponentGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const focusRootRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const stageLoadedRef = useRef(false);
  const ackRef = useRef<string>('');
  const [focusId, setFocusId] = useState<string | null>(() => (
    mode === 'gallery' && typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('focus')
      : null
  ));
  const [screenId, setScreenId] = useState<string | null>(() => (
    mode === 'gallery' && typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('screen')
      : null
  ));
  const [wide, setWide] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia(`(min-width: ${DESKTOP_MIN}px)`).matches
  ));
  const [stage, setStage] = useState<StageTarget>(() => (
    { kind: 'entry', id: GROUPS[0]?.items[0]?.id ?? '' }
  ));
  const [stageSrc, setStageSrc] = useState<string>('');

  const stageKey = (target: StageTarget): string => `${target.kind}:${target.id}`;

  useLayoutEffect(() => {
    if (mode !== 'gallery' || focusId !== null || screenId !== null || !rootRef.current) return;
    arrangeGallery(rootRef.current, catalogNames);
  }, [mode, focusId, screenId, children, catalogNames]);

  useLayoutEffect(() => {
    if (mode !== 'gallery' || focusId === null || !focusRootRef.current) return;
    arrangeFocus(focusRootRef.current, focusId, catalogNames ?? {});
  }, [mode, focusId, children, catalogNames]);

  /* قاطع الحاسوب (4.2): من 720 وأوسع قائمة جانبية ومسرح هاتف */
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${DESKTOP_MIN}px)`);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  /* أوّل وصلة للمسرح عند فتح الإطار، وتغييرها عند تعذّر الرسائل فقط */
  useEffect(() => {
    if (mode !== 'gallery' || !wide || focusId !== null || screenId !== null) return;
    setStageSrc((current) => current || stageHref(stage));
  }, [mode, wide, focusId, screenId, stage]);

  /* المسرح جاهز: أرسل قياس الخط الحالي (الهدف في الوصلة نفسها) */
  const onStageLoad = () => {
    stageLoadedRef.current = true;
    ackRef.current = stageKey(stage);
    iframeRef.current?.contentWindow?.postMessage({ type: 'lab-scale', scale }, '*');
  };

  /* اختيار هدف: رسالة إلى الإطار، وإن لم تصل رسالة التأكيد تُبدَّل الوصلة */
  useEffect(() => {
    if (mode !== 'gallery' || !wide || focusId !== null || screenId !== null || !stageSrc) return;
    if (stageSrc !== stageHref(stage)) {
      /* بعد تبديل الوصلة يدويًا: لا رسائل حتى يُحمَّل الإطار من جديد */
      const win = iframeRef.current?.contentWindow;
      if (!win || !stageLoadedRef.current) return;
      win.postMessage({ type: 'lab-stage', kind: stage.kind, id: stage.id }, '*');
      const timer = window.setTimeout(() => {
        if (ackRef.current !== stageKey(stage)) setStageSrc(stageHref(stage));
      }, 600);
      return () => window.clearTimeout(timer);
    }
  }, [stage, mode, wide, focusId, screenId, stageSrc]);

  /* تأكيد وصول الهدف من الإطار */
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; kind?: string; id?: string } | null;
      if (data?.type === 'lab-stage-ack' && typeof data.id === 'string') ackRef.current = `${data.kind}:${data.id}`;
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  /* الرسائل من الإطار الخارجي: الهدف وقياس الخط يعملان في الملف نفسه
     من file:// كما من https، فالاتجاه '*' والرسائل لا تحمل أسرارًا */
  useEffect(() => {
    if (mode !== 'gallery') return;
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; kind?: 'entry' | 'screen'; id?: string; scale?: number } | null;
      if (!data || typeof data.type !== 'string') return;
      if (data.type === 'lab-stage' && typeof data.id === 'string' && (data.kind === 'entry' || data.kind === 'screen')) {
        if (data.kind === 'entry') {
          setScreenId(null);
          setFocusId(data.id);
        } else {
          setFocusId(null);
          setScreenId(data.id);
        }
        try {
          window.history.replaceState(null, '', stageHref({ kind: data.kind, id: data.id }));
        } catch { /* file:// مع مسارات غريبة: الوصلة تبقى كما كانت */ }
        (event.source as Window | null)?.postMessage({ type: 'lab-stage-ack', kind: data.kind, id: data.id }, '*');
      } else if (data.type === 'lab-scale' && (data.scale === 100 || data.scale === 200)) {
        document.documentElement.style.fontSize = `${data.scale}%`;
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [mode]);

  /* قياس الخط في المسرح يتبع مفتاحي الخارج */
  useEffect(() => {
    if (mode !== 'gallery' || !wide || focusId !== null) return;
    iframeRef.current?.contentWindow?.postMessage({ type: 'lab-scale', scale }, '*');
  }, [scale, mode, wide, focusId]);

  /* الفهرس والمعرض يُفتحان من أعلى الصفحة (القسم 9ب، المهمّة 3): عيّنات
     المسرح الساكنة تركّز لوحها عند التركيب (‏Sheet يركّز لوحه عند الفتح،
     ولوحة «اسأل» تركّز حقلها)، فيركّز آخرها تركيبًا ويقفز المتصفح إليه —
     كان الفهرس يُفتح عند 18193px. في الثانية الأولى بعد الفتح يُلغى تركيز
     ما يقع داخل مسرح ويُعاد التمرير إلى الأعلى؛ بعدها (أو بعد أول تمرير
     أو لمس أو مفتاح من المالك) لا يُتدخَّل في شيء. */
  useEffect(() => {
    /* رابط إلى قسم بعينه (‏#sheet) يقصده صاحبه: يُترك حيث حملَه */
    if (window.location.hash) return;
    let cancelled = false;
    const stage = (el: Element | null) => el?.closest('.lab-sheet-stage, .lab-gallery-root') ?? null;
    const neutralize = () => {
      if (cancelled) return;
      const active = document.activeElement;
      if (active instanceof HTMLElement && stage(active) && !active.hasAttribute(HEAD_ATTR)) {
        active.blur();
        window.scrollTo(0, 0);
        window.requestAnimationFrame(() => { if (!cancelled) window.scrollTo(0, 0); });
      }
    };
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement && stage(event.target)?.classList.contains('lab-sheet-stage')) neutralize();
    };
    const cancel = () => { cancelled = true; cleanup(); };
    const timers = [0, 80, 300, 600].map((ms) => window.setTimeout(neutralize, ms));
    const stopper = window.setTimeout(cancel, 1200);
    document.addEventListener('focusin', onFocus, true);
    window.addEventListener('wheel', cancel, { once: true, passive: true });
    window.addEventListener('touchstart', cancel, { once: true, passive: true });
    window.addEventListener('keydown', cancel, { once: true });
    function cleanup() {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(stopper);
      document.removeEventListener('focusin', onFocus, true);
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('keydown', cancel);
    }
    return cleanup;
  }, [mode]);

  if (mode === 'catalog') return <>{children}</>;

  const main: ReactNode = extractMain(children);

  /* عرض الشاشة (4.3): الشاشة المختارة تملأ الهاتف — في المسرح على الحاسوب
     وبعرض الشاشة على الهاتف؛ خارج المسرح شريط رجوع ومفتاحا الخط */
  if (screenId !== null) {
    const screen = SCREENS.find((item) => item.id === screenId);
    const ScreenComponent = screen?.Component;
    return (
      <div className="lab-page lab-gallery lab-gallery-screen" data-ds-check="component-gallery">
        {!isEmbedded() && (
          <header className="lab-gallery-bar lab-gallery-bar--focus">
            <Button variant="text" size="sm" onPress={() => {
              setScreenId(null);
              try {
                window.history.replaceState(null, '', `${window.location.pathname}?view=gallery`);
              } catch { /* تبقى الوصلة كما هي */ }
            }}>رجوع</Button>
            <h1 className="lab-gallery-title">{screen ? screen.name : ''}</h1>
            <ScaleKeys scale={scale} onScale={onScale} />
          </header>
        )}
        <div className="lab-gallery-screen-root">{ScreenComponent ? <ScreenComponent /> : null}</div>
      </div>
    );
  }

  /* عرض التركيز: مدخل واحد مفتوح الحالات يملأ الصفحة (هذا ما يعرضه إطار
     المسرح على الحاسوب)؛ خارج المسرح يظهر شريط رجوع ومفتاحا الخط */
  if (focusId !== null) {
    return (
      <div className="lab-page lab-gallery lab-gallery-focus" data-ds-check="component-gallery">
        {!isEmbedded() && (
          <header className="lab-gallery-bar lab-gallery-bar--focus">
            <Button variant="text" size="sm" onPress={() => {
              setFocusId(null);
              try {
                window.history.replaceState(null, '', `${window.location.pathname}?view=gallery`);
              } catch { /* تبقى الوصلة كما هي */ }
            }}>رجوع</Button>
            <h1 className="lab-gallery-title">{entryName(focusId, catalogNames ?? {})}</h1>
            <ScaleKeys scale={scale} onScale={onScale} />
          </header>
        )}
        <div className="lab-gallery-root" ref={focusRootRef}>{main}</div>
      </div>
    );
  }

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

  /* على الحاسوب (4.2): قائمة المكوّنات جانبًا، وهاتف 360×780 بجانبها يعرض
     الهدف المختار من الملف نفسه، ومداخل الإدارة في إطار لابتوب. مجموعة
     «الشاشات» (4.3) تظهر في القائمة حين توجد شاشات */
  if (wide) {
    return (
      <div className="lab-page lab-gallery lab-gallery--desk" data-ds-check="component-gallery">
        <header className="lab-gallery-bar">
          <Button variant="text" size="sm" onPress={onBack}>رجوع</Button>
          <h1 className="lab-gallery-title">مكوّنات مايكرو</h1>
          <ScaleKeys scale={scale} onScale={onScale} />
        </header>
        <div className="lab-gallery-desk">
          <nav className="lab-gallery-side" aria-label="قائمة المكوّنات">
            {VIEW_GROUPS.map((group) => (
              <section key={group.id} className="lab-gallery-side-group" aria-labelledby={`lab-side-${group.id}`}>
                <h3 className="lab-gallery-side-name" id={`lab-side-${group.id}`}>{group.name}</h3>
                <div className="lab-gallery-side-items">
                  {group.items.map((item) => {
                    const on = stage.kind === (group.id === SCREENS_GROUP_ID ? 'screen' : 'entry') && stage.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={on ? 'lab-gallery-side-item lab-gallery-side-item--on' : 'lab-gallery-side-item'}
                        aria-current={on ? 'true' : undefined}
                        onClick={() => setStage({ kind: group.id === SCREENS_GROUP_ID ? 'screen' : 'entry', id: item.id })}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </nav>
          <div className={stage.kind === 'entry' && isLaptopEntry(stage.id) ? 'lab-gallery-stage lab-gallery-stage--laptop' : 'lab-gallery-stage'}>
            {stageSrc ? (
              <iframe
                ref={iframeRef}
                title={`عيّنة: ${stage.kind === 'entry' ? entryName(stage.id, catalogNames ?? {}) : screenName(stage.id)}`}
                src={stageSrc}
                onLoad={onStageLoad}
              />
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lab-page lab-gallery" data-ds-check="component-gallery">
      <header className="lab-gallery-bar">
        <Button variant="text" size="sm" onPress={onBack}>رجوع</Button>
        <h1 className="lab-gallery-title">مكوّنات مايكرو</h1>
        <ScaleKeys scale={scale} onScale={onScale} />
      </header>
      <nav className="lab-gallery-index" aria-label="مجموعات المكوّنات">
        {VIEW_GROUPS.map((group) => (
          <a key={group.id} href={`#lab-gallery-${group.id}`}>{group.name}</a>
        ))}
      </nav>
      <div className="lab-gallery-root" ref={rootRef} onClick={onClick} onKeyDown={onKeyDown}>
        {main}
        {SCREENS.length > 0 && (
          <section className="lab-section lab-gallery-screens" id="lab-screens" aria-labelledby="lab-gallery-screens">
            <h2 className="lab-gallery-group" id="lab-gallery-screens">الشاشات</h2>
            <div className="lab-gallery-screens-list">
              {SCREENS.map((screen) => (
                <button
                  key={screen.id}
                  type="button"
                  className="lab-gallery-screen-item"
                  onClick={() => {
                    setScreenId(screen.id);
                    setFocusId(null);
                    try {
                      window.history.replaceState(null, '', stageHref({ kind: 'screen', id: screen.id }));
                    } catch { /* تبقى الوصلة كما هي */ }
                  }}
                >
                  {screen.name}
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export { GALLERY_GROUPS, GALLERY_LEFT_OUT, GALLERY_LOOK } from './gallery';
