/**
 * PageSearch.tsx — مربع اسم الصفحة، يكبر فيصير حقل بحث.
 *
 * - كل ما يتحرك `transform` و`opacity` فقط. المربع ثلاث قطع: طرفان
 *   يتحركان، ووسط يتمدد بـ`scaleX`، فتبقى استدارته وحدّه سليمين.
 * - حالة واحدة: مفتوح أو مغلق. تغيّرت في المنتصف: كل قطعة تكمل من مكانها.
 * - الحقل موجود دائماً، ويأخذ التركيز في الضغطة نفسها، فتُفتح لوحة المفاتيح.
 * - مكان المربع يُقاس من الأزرار حوله، بلا أرقام ثابتة لكل شاشة.
 * - لا بحث هنا ولا حفظ: النتائج خاصية، والحروف أحداث.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ClearGlyph, LensGlyph } from './PageSearch.icons';
import type { PageSearchProps } from './PageSearch.types';
import './PageSearch.css';

/** هامش الشريط من كل جهة. */
const MARGIN = 12;
/** بين الأزرار والمربع. */
const GAP = 4;
/** الطرفان المدوّران: 20 من كل جهة. */
const CAPS = 40;
/** ما حول الاسم داخل المربع: هامشان 14، والعدسة 20، ومسافتها 8. */
const AROUND_NAME = 56;
/** تحت الشريط: المربع أبعد 4 من كل جهة، وأنزل 60. */
const BELOW = { side: 4, down: 60 };
/** layout.page-search-padding (the content's inset from the box's start edge). */
const PADDING = 14;
/** size.icon-20 — the lens, and space-8 — the lens-to-words gap. */
const LENS = 20;
const LENS_GAP = 8;

interface Place {
  right: number;
  left: number;
  scale: number;
  prefix: number;
  /** الاسم لا يتسع مع العدسة: العدسة تختفي وهو مغلق. */
  tight: boolean;
}

type PlaceStyle = CSSProperties & Record<`--mds-page-search-${string}`, string>;

export function PageSearch({
  title,
  prefix,
  openLabel,
  inputLabel,
  cancelText,
  clearLabel,
  open,
  value,
  applied = false,
  placement = 'bar',
  start,
  end,
  guestBar,
  children,
  results,
  navigation,
  onOpen,
  onCancel,
  onValueChange,
  onSubmit,
  scrollRef,
  className,
  style,
  ref,
  ...rest
}: PageSearchProps) {
  const barRef = useRef<HTMLElement>(null);
  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const prefixRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(open);
  const [place, setPlace] = useState<Place | null>(null);
  /** الجملة («ابحث في» + الاسم) لا تتسع في المربع المفتوح (خط 200%، القرار
   * D10): الكلمة السابقة تتنحى وهو مفتوح والاسم يقف مكانها. حالة مستقلة
   * عن `place` — ليست خاصية. */
  const [phraseTight, setPhraseTight] = useState(false);
  const [keyboard, setKeyboard] = useState(0);
  /** أُغلق بالإصبع أو بزر الرجوع: التركيز يرجع إلى المربع بلا إطار حوله. */
  const [calm, setCalm] = useState(false);
  const below = placement === 'below';

  // المقاسات: عند الظهور، وعند تغيّر العرض أو الخط أو الأزرار. لا في الحركة.
  useLayoutEffect(() => {
    const measure = () => {
      const width = barRef.current?.clientWidth ?? 0;
      if (!width) return;
      const side = (node: HTMLElement | null) => (node?.offsetWidth ? node.offsetWidth + GAP : 0);
      const right = below ? BELOW.side : side(startRef.current);
      const left = below ? BELOW.side : side(endRef.current);
      const full = width - 2 * MARGIN;
      const next: Place = {
        right,
        left,
        scale: (full - right - left - CAPS) / (full - CAPS),
        prefix: below ? 0 : (prefixRef.current?.offsetWidth ?? 0),
        tight: !below && (nameRef.current?.offsetWidth ?? 0) > full - right - left - AROUND_NAME,
        /* D10: the OPEN words box, from the box's own geometry (measured on
         * 360: 326 − 2·12 − 14 − 20 − 8 − 104 = 156) — the closed box is
         * narrower by the start buttons' room, so it cannot be read for
         * this. The phrase needs its two words together; when they do not
         * fit, the prefix steps aside and the name stands alone. */
      };
      setPhraseTight(
        !below
        && (prefixRef.current?.offsetWidth ?? 0) + (nameRef.current?.offsetWidth ?? 0) > width - 2 * MARGIN - PADDING - LENS - LENS_GAP - left,
      );
      setPlace((now) =>
        now && (Object.keys(next) as Array<keyof Place>).every((key) => now[key] === next[key]) ? now : next,
      );
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    for (const node of [barRef, startRef, endRef, prefixRef, nameRef]) {
      if (node.current) observer.observe(node.current);
    }
    return () => observer.disconnect();
  }, [below, title, prefix]);

  // التركيز يتبع الحالة، ولو غيّرها زر الرجوع في الهاتف.
  useEffect(() => {
    if (wasOpen.current === open) return;
    wasOpen.current = open;
    const input = inputRef.current;
    if (open) {
      if (document.activeElement !== input) input?.focus({ preventScroll: true });
      input?.setSelectionRange(input.value.length, input.value.length);
    } else {
      input?.blur();
      openerRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  /* نافذة الخروج (عيب المنسق 28/12 — البحث الجديد، §6 «نتيجة ← شاشتها
     ← رجوع»): لمسة صف النتيجة تنفّذ فتحها على pointerup فيغلق البحث
     ويتفكك الصف قبل نقرته المصنّعة (كروميوم يولّدها بعد touchend)،
     فتمر النقرة عبر المنطقة المطوية (pointer-events: none لحظة
     الإغلاق) إلى الصفحة تحتها — في التوصيل فتحت «دليل السائقين».
     نافذة الخروج تبقي منطقة النتائج قابلة للإصابة (بلا inert وبتغطية
     pointer-events) وتأكل كل نقرة عليها في طور الالتقاط قبل معالجات
     الصفوف: المصنّعة تموت على الغطاء، والمس الحقيقي في أثناء الخروج
     (~200ms) يموت معها كستارة ورقة تغلق — عقد #120 نفسه (النقرة
     اللاحقة لا تصل إلى ما خلف الطبقة المغادرة). */
  const [exiting, setExiting] = useState(false);
  /* الحالة تُشتق عند الرسم حين تتغير الخاصية (نمط «اضبط حالة عند تغيّر
     خاصية» في توثيق React، بلا أثر) — والمؤقت وحده يرفع النافذة بعد
     مهلتها، فهو استدعاء غير متزامن لا متزامن في جسم أثر (البند 237). */
  const [exitWasOpen, setExitWasOpen] = useState(open);
  if (exitWasOpen !== open) {
    setExitWasOpen(open);
    setExiting(!open);
  }
  useEffect(() => {
    if (!exiting) return undefined;
    const t = setTimeout(() => setExiting(false), 200);
    return () => clearTimeout(t);
  }, [exiting]);
  const eatClick = (e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  // ارتفاع لوحة المفاتيح: حشوة أسفل النتائج، بعد أن تستقر.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return undefined;
    let timer: ReturnType<typeof setTimeout>;
    const read = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setKeyboard(Math.max(0, Math.round(window.innerHeight - viewport.height))), 120);
    };
    read();
    viewport.addEventListener('resize', read);
    return () => {
      clearTimeout(timer);
      viewport.removeEventListener('resize', read);
    };
  }, [open]);

  const placed: PlaceStyle = {
    ...style,
    '--mds-page-search-right': `${place?.right ?? 0}px`,
    '--mds-page-search-left': `${place?.left ?? 0}px`,
    '--mds-page-search-down': `${below ? BELOW.down : 0}px`,
    '--mds-page-search-scale': String(place?.scale ?? 1),
    '--mds-page-search-prefix': `${place?.prefix ?? 0}px`,
    '--mds-page-search-keyboard': `${open ? keyboard : 0}px`,
  };

  const press = () => {
    // iPhone يفتح لوحة المفاتيح فقط إن جاء التركيز داخل الضغطة نفسها.
    inputRef.current?.focus({ preventScroll: true });
    setCalm(true);
    onOpen();
  };

  return (
    <div
      {...rest}
      ref={ref}
      style={placed}
      className={[
        'mds-page-search',
        open && 'mds-page-search--open',
        /* نافذة الخروج (أعلاه): منطقة النتائج تغطي وتأكل النقرات
           المصنّعة بعد اللمسة التي أغلقت البحث. */
        exiting && 'mds-page-search--exiting',
        value && 'mds-page-search--typed',
        applied && !open && 'mds-page-search--applied',
        below && 'mds-page-search--below',
        place?.tight && 'mds-page-search--tight',
        phraseTight && 'mds-page-search--phrase-tight',
        /* شريط الزائر (guestBar): صفحة النتائج تُفسح للمربع المغلق —
           نموذج t-guest (فاصل 64 قبل المحتوى) — كانت قاعدة من خارجه. */
        guestBar && 'mds-page-search--guest',
        !place && 'mds-page-search--measuring',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <header ref={barRef} className="mds-page-search-bar" role="search">
        {below ? (
          <div className="mds-page-search-guest" inert={open}>
            {guestBar}
          </div>
        ) : (
          <>
            <div ref={startRef} className="mds-page-search-start" inert={open}>
              {start}
            </div>
            <div ref={endRef} className="mds-page-search-end" inert={open}>
              {end}
            </div>
          </>
        )}
        <div className="mds-page-search-field">
          <span className="mds-page-search-cap mds-page-search-cap--right" />
          <span className="mds-page-search-middle" />
          <span className="mds-page-search-cap mds-page-search-cap--left" />
          <div className="mds-page-search-content">
            <LensGlyph />
            <div className="mds-page-search-words">
              <div className="mds-page-search-phrase" aria-hidden="true">
                <span ref={prefixRef} className="mds-page-search-prefix">{`${prefix} `}</span>
                <span ref={nameRef} className="mds-page-search-name">
                  <span className="mds-page-search-name-strong">{title}</span>
                  <span className="mds-page-search-name-quiet">{title}</span>
                </span>
              </div>
              <input
                ref={inputRef}
                className="mds-page-search-input"
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                aria-label={inputLabel}
                aria-hidden={!open}
                tabIndex={open ? 0 : -1}
                value={value}
                onChange={(event) => onValueChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.nativeEvent.isComposing) return;
                  if (event.key === 'Enter' && value.trim()) onSubmit(value.trim());
                  if (event.key === 'Escape') {
                    event.preventDefault();
                    setCalm(false);
                    onCancel();
                  }
                }}
              />
            </div>
          </div>
          <button
            type="button"
            className="mds-page-search-clear"
            aria-label={clearLabel}
            tabIndex={open && value ? 0 : -1}
            aria-hidden={!open || !value}
            /* عيب مُثبت بالقياس أُصلح (القرار 91): الزر غير المفعل ساكنا
               (opacity:0 + pointer-events:none عند الإغلاق) تلتقطه بوابة
               ds-states وتضغطه فلا يستجيب ولا يتغير — والضغط يمرّ إلى ما
               تحته. disabled عند عدم التفعيل يصرّح بالحقيقة نفسها (لا
               تركيز ولا ضغط، كما tabIndex/aria-hidden) ويُعفي الزر من
               فحص الضغط، والتعطيل بلون disabled-fg. لا تغيير في شكل
               أو حركة أو منطق. */
            disabled={!open || !value}
            onClick={() => {
              onValueChange('');
              inputRef.current?.focus({ preventScroll: true });
            }}
          >
            <ClearGlyph />
          </button>
          <button
            type="button"
            className="mds-page-search-cancel"
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            /* نفس عيب المسح المُثبت: إلغاء غير مفعل عند الإغلاق — disabled
               يصرّح به كما في الزر أعلاه (القرار 91، مُثبت بالقياس). */
            disabled={!open}
            onClick={(event) => {
              setCalm(event.detail > 0);
              onCancel();
            }}
          >
            {cancelText}
          </button>
        </div>
        <h1 className="mds-page-search-heading">
          <button
            ref={openerRef}
            type="button"
            className={`mds-page-search-opener${calm ? ' mds-page-search-opener--calm' : ''}`}
            aria-label={openLabel}
            aria-expanded={open}
            tabIndex={open ? -1 : 0}
            onClick={press}
            onBlur={() => setCalm(false)}
          />
        </h1>
      </header>
      <main ref={scrollRef} className="mds-page-search-page" inert={open}>
        {children}
      </main>
      {navigation ? (
        <div className="mds-page-search-navigation" inert={open}>
          {navigation}
        </div>
      ) : null}
      <section
        className="mds-page-search-results"
        aria-live="polite"
        aria-label={inputLabel}
        /* نافذة الخروج: بلا inert حتى تبقى المنطقة قابلة للإصابة
           فتلتقط النقرة المصنّعة وتموت على الغطاء (أعلاه). */
        inert={!open && !exiting}
        onPointerDownCapture={exiting ? eatClick : undefined}
        onClickCapture={exiting ? eatClick : undefined}
      >
        {results}
      </section>
    </div>
  );
}
