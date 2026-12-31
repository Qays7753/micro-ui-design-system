/**
 * OrderRow — the manage order row (MANAGE-SPECS 2.6, MICRO-R7 06-rows).
 *
 * - 06-rows §1 (القرار المعتمد): the row rides the SHARED shape — the
 *   same mds-object-row classes ObjectRow owns (its CSS is the shape's
 *   single owner): the name on ONE line always (SlideName — what fits
 *   stays, what is longer walks), one detail line under it, and the END
 *   column: the TIME in the value line («10:00 ص») with the status as a
 *   COLORED WORD under it («متأخر»، «لم يُدفع») — never truncated, never
 *   moved; when they cannot share the line the end column drops under
 *   the name (flex-wrap, R13) and nothing is cut. The caption parts are
 *   «،»-separated («سلمى الحوراني، طلب 1210»); the quantity rides the
 *   caption FIRST («150 حبة، رنا العبادي») — labelEnd is gone.
 * - The normal status («قادم») is not written — the app omits it.
 * - ق1: pressing the ACTION never fires the row's onPress.
 * - ح38: the swipe (tracker only — the app passes swipeAction) drags the
 *   content 1:1 toward the START revealing the 96-wide track button at
 *   the row's END; releasing ≥ 48 (or the velocity) opens it, otherwise
 *   it closes. One row open at a time per page.
 * - Screen reader: the row reads «<الاسم>، <الحالة>، <المسار>، <السطر
 *   الثاني>، <الوقت>»; the action reads «<تسميته>، <الاسم>»; the swipe
 *   is not reachable (the long-press alternative is the app's). The name
 *   rides the reader WHOLE — the walking is shape, never text (06 §4).
 * - statusInline (MARKET R2 §5, «إعلاناتي» المجمّعة): the WHOLE pre-06
 *   look stays until batch 3 (06-rows §4) — the badge INLINE at the
 *   price line's start, the 56 thumbnail, the clamped reason, the
 *   action line INSIDE the text column, the root's old geometry.
 */
import { Fragment, useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { MoreIcon } from '../../icons';
import { Money } from '../Money/index';
import { RouteLine } from '../RouteLine/index';
import { SlideName } from '../SlideName/index';
import { StatusBadge } from '../StatusBadge/index';
import { Button } from '../Button/index';
import type { OrderCaptionPart, OrderRowProps, OrderRowStatus } from './OrderRow.types';
import './OrderRow.css';

/** The swipe's token constants (ح38): the 96 reveal and the 0.5 ratio. */
const SWIPE_W = 96;
const SWIPE_OPEN_RATIO = 0.5;

/** ح38's «one row open at a time per page» — a LIBRARY-side shared
 * registry: every mounted row registers its closer here, and a row that
 * opens asks all the others to close. No provider, no app work: the
 * coordination holds wherever rows render, including tests and gardens. */
const rowClosers = new Set<() => void>();

/** 06-rows §1 (VALUES §3): the status word's own color — waiting and
 *  problem carry their fg token; the rest carry the caption-strong
 *  weight alone (the --neutral class). */
const STATUS_TONE_CLASS: Record<OrderRowStatus['tone'], string> = {
  waiting: 'mds-object-row-time--waiting',
  problem: 'mds-object-row-time--problem',
  neutral: 'mds-object-row-time--neutral',
  done: 'mds-object-row-time--neutral',
  info: 'mds-object-row-time--neutral',
};

export function OrderRow({
  label,
  caption,
  value,
  route,
  attention = false,
  status,
  statusInline = false,
  labelLines = 1,
  density = 'regular',
  leading,
  meta,
  more,
  extraStatus,
  action,
  swipeAction,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: OrderRowProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(), disabled: false });
  const [swipe, setSwipe] = useState(0);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<() => void>(() => setOpen(false));
  useEffect(() => {
    const close = () => setOpen(false);
    closeRef.current = close;
    rowClosers.add(close);
    return () => {
      rowClosers.delete(close);
    };
  }, []);
  const startX = useRef<number | null>(null);
  const startY = useRef<number | null>(null);
  const dragging = useRef(false);

  // ح38's capture: horizontal only when |dx| ≥ 1.5 × |dy| past the slop.
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeAction) return;
    startX.current = e.clientX;
    startY.current = e.clientY;
    dragging.current = false;
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null || startY.current === null) return;
    const dx = startX.current - e.clientX; // RTL: toward the START
    const dy = e.clientY - startY.current;
    if (!dragging.current && Math.abs(dx) > 8 && Math.abs(dx) >= 1.5 * Math.abs(dy)) {
      dragging.current = true;
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } catch {
        /* jsdom: no capture — the drag rides the move events. */
      }
    }
    if (dragging.current) {
      const base = open ? SWIPE_W : 0;
      setSwipe(Math.max(0, Math.min(SWIPE_W, base + dx)));
    }
  };
  const onUp = (_e?: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) {
      startX.current = null;
      return;
    }
    dragging.current = false;
    startX.current = null;
    // ≥ 48 (the 0.5 ratio) opens; otherwise it closes. Opening claims the
    // page's single open slot: every other mounted row closes first (ح38).
    const willOpen = swipe >= SWIPE_W * SWIPE_OPEN_RATIO;
    if (willOpen && !open) {
      for (const close of rowClosers) {
        if (close !== closeRef.current) close();
      }
    }
    setOpen(willOpen);
    setSwipe(0);
  };

  const sr = [
    attention ? t('order.attentionSr') : '',
    /* 06 §4: القارئ يسمع الاسم كاملاً مرة واحدة — الحركة شكل لا نص. */
    label,
    status?.label,
    route ? `${route.from} ${t('order.routeArrow')} ${route.to}` : '',
    caption.map(partToString).filter(Boolean).join(t('manage.arrowSr')),
    value ?? '',
  ]
    .filter(Boolean)
    .join(t('manage.arrowSr'));
  const shift = open ? SWIPE_W : swipe;

  /* The action line (q1, 2.6 item 5): an ISOLATING wrapper — the action's
     own press events stop HERE, never reaching the row's pressProps above
     it — the action never fires the row's onPress. R2 §5: in the
     statusInline mode this line rides INSIDE the text column (the button
     at the line's start, «⋯» at its end — the CSS below); otherwise
     exactly where it was after the text column. */
  const rowActionWrap = action || more ? (
    <span
      className="mds-order-row-action-wrap"
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerUp={(e) => e.stopPropagation()}
      onPointerCancel={(e) => e.stopPropagation()}
    >
      {/* The row is the action's 48 touch zone (23.3): the sm
          secondary button's visual stays 44 — the documented
          exemption pattern of Button sm inside its 48 row. */}
      {action ? (
        <Button
          variant="secondary"
          data-ds-exempt=""
          size="sm"
          className="mds-order-row-action"
          aria-label={t('manage.actionPair', { action: action.label, name: label })}
          onPress={action.onPress}
        >
          {action.label}
        </Button>
      ) : null}
      {more ? (
        /* MARKET 2.1.9: the «⋯» options at the action line's END —
            the row is its 48 zone as the sm button's own note
            (the same documented exemption). */
        <Button
          variant="text"
          data-ds-exempt=""
          size="sm"
          className="mds-order-row-more"
          aria-label={t('manage.morePair', { action: more.label, name: label })}
          onPress={more.onPress}
        >
          <MoreIcon size={20} />
        </Button>
      ) : null}
    </span>
  ) : null;

  const onContentPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    onDown(e);
    pressProps.onPointerDown(e);
  };
  const onContentPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onMove(e);
    pressProps.onPointerMove(e);
  };
  const onContentPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    onUp(e);
    pressProps.onPointerUp(e);
  };
  const onContentPointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    onUp(e);
    pressProps.onPointerCancel(e);
  };

  const swipePanel =
    /* ف-خ2 #31: the swipe panel mounts only once a real drag arms the row
       (dragging.current flips true) or the row is open — it was
       permanently in the DOM behind every closed row, so its «✕»
       (16,400) and caption-strong label (13,600) counted as resident
       text pairs on every tracker list with zero swipes. */
    swipeAction && (open || swipe > 0) ? (
      <button
        type="button"
        className="mds-order-row-swipe"
        style={{ inlineSize: `${SWIPE_W}px` }}
        aria-label={t('manage.actionPair', { action: swipeAction.label, name: label })}
        tabIndex={-1}
        onClick={() => swipeAction.onPress()}
      >
        <span className="mds-order-row-swipe-icon" aria-hidden="true">✕</span>
        <span className="mds-order-row-swipe-label mds-type-caption-strong">{swipeAction.label}</span>
      </button>
    ) : null;

  const srText = (
    /* R3 (check 21): the reader text carries the caption's times too —
       the same shared isolation keeps its digits whole. */
    <span className="mds-visually-hidden">{IsolatedText({ text: sr })}</span>
  );

  /* ── MARKET R2 §5 — «إعلاناتي» المجمّعة: the WHOLE pre-06 look rides
     until batch 3 (06-rows §4) — its own root geometry (no
     mds-object-row classes), its badge inline at the price line's
     start, the 56 thumbnail, the clamped reason, the action line inside
     the text column. Untouched by the 06 migration. ── */
  if (statusInline) {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={[
          'mds-order-row',
          leading ? 'mds-order-row--cover' : '',
          'mds-order-row--status-inline',
          labelLines === 2 ? 'mds-order-row--label-2' : '',
          isPressed ? 'mds-order-row--pressed' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        data-ds-check="order-row"
        data-ds-row=""
        {...rest}
      >
        <div
          className="mds-order-row-content"
          style={{ transform: `translateX(${shift}px)` }}
          onPointerDown={onContentPointerDown}
          onPointerMove={onContentPointerMove}
          onPointerUp={onContentPointerUp}
          onPointerCancel={onContentPointerCancel}
        >
          {leading ? <span className="mds-order-row-leading">{leading}</span> : null}
          <span className="mds-order-row-text">
            <span className="mds-order-row-first">
              {/* R2 §5: الشارة داخل سطر السعر لا بجوار الاسم — بلا
                  شارة إطلاقاً في سطر العنوان في هذا الوضع. */}
              <span className="mds-order-row-name mds-type-body-strong">{label}</span>
            </span>
            <span className="mds-order-row-caption mds-type-label">
              {/* R2 §5: الشارة (والثانية) أول سطر السعر — «StatusBadge
                  ثم «·» ثم السعر». */}
              {status ? (
                <StatusBadge tone={status.tone} label={status.label} icon={status.icon} />
              ) : null}
              {extraStatus ? (
                <StatusBadge tone={extraStatus.tone} label={extraStatus.label} icon={extraStatus.icon} />
              ) : null}
              {caption.map((part, i) => (
                <span
                  key={i}
                  className={[
                    'mds-order-row-caption-part',
                    /* جولة عيوب المالك 28/12 (بند 2): الجزء الأول (الاسم)
                       هو الذي يُقص — «الرقم كامل دائماً». */
                    i === 0 ? 'mds-order-row-caption-part--lead' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {/* C2.4 (#67): the separator and its part are ONE unit —
                    a no-break space glues the dot to what follows it, so
                    no rendered line starts with «· » (check 9). R2 §5:
                    the badge(s) open the line so the first part carries
                    the separator after them the same way. */}
                  {i > 0 || status || extraStatus ? <span aria-hidden="true">{'\u00A0· '}</span> : null}
                  {partToNode(part)}
                </span>
              ))}
            </span>
            {meta && meta.length > 0 ? (
              <span className="mds-order-row-meta">
                {meta.map((line, i) => (
                  <span key={i} className="mds-order-row-meta-line mds-type-caption">{line}</span>
                ))}
              </span>
            ) : null}
            {/* R2 §5: سطر الفعل داخل عمود النص — الزر أولاً و«⋯» في نهاية
                السطر نفسه (لا شارداً بعد العمود) فتتمحور الأسطر تحت
                العنوان. */}
            {rowActionWrap}
          </span>
        </div>
        {swipePanel}
        {srText}
      </div>
    );
  }

  /* ── 06-rows (MICRO-R7 §1): the shared shape — ObjectRow's classes own
     the geometry (its CSS is the shape's single owner; OrderRow.css adds
     only what is OrderRow's own below). Root: both classes, the divider
     marker, and the cover lead's own divider follow. ── */
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-order-row',
        'mds-object-row',
        /* القرار 75(أ): the cover lead (64 EntityMark, MARKET 2.1.9 B3)
           rides its own class so the list divider's lead can follow it
           in CSS; the bare text-start row stays the default. */
        leading ? 'mds-order-row--cover' : '',
        /* 06-rows §1: صف بلا سطر ثانٍ — في الوسط. */
        caption.length === 0 ? 'mds-object-row--single' : '',
        /* R2-C5: a row that opens nothing never promises opening — the
           shared shape's passive face (no press highlight without an
           onPress). */
        onPress === undefined ? 'mds-object-row--passive' : '',
        /* The shared press face rides the shared pressed class; the
           statusInline mode keeps its own above. */
        isPressed ? 'mds-object-row--pressed' : '',
        labelLines === 2 ? 'mds-order-row--label-2' : '',
        density === 'tight' ? 'mds-order-row--tight' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="order-row"
      /* القرار 75(أ): the list-row marker for the Surface list hairline. */
      data-ds-row=""
      {...rest}
    >
      {attention ? (
        <span className="mds-order-row-attention" aria-hidden="true" data-ds-exempt="" />
      ) : null}
      <div
        className="mds-order-row-content"
        style={{ transform: `translateX(${shift}px)` }}
        onPointerDown={onContentPointerDown}
        onPointerMove={onContentPointerMove}
        onPointerUp={onContentPointerUp}
        onPointerCancel={onContentPointerCancel}
      >
        {/* MARKET 2.1.9 (B3): the cover EntityMark leads the row (lg 64,
            radius.entity-64, the listing's cover photo in src). */}
        {leading ? <span className="mds-order-row-leading">{leading}</span> : null}
        <span className="mds-object-row-text">
          {/* 06-rows §1/§2: الاسم على سطر واحد دائماً — SlideName داخل
              عنوان الصف المشترك؛ القارئ يسمعه كاملاً (الحركة شكل لا نص).
              استثناء بأمر المالك (جولة المكوّنات، 31/12): labelLines={2}
              في الشكل المشترك أيضاً — الاسم أهم من المدة فيعمود
              النهاية، فيظهر كاملاً على سطرين إن لزم (النموذج .rw .m b
              يلتف التفافاً حراً) بلا SlideName. */}
          <span className={['mds-object-row-title', 'mds-type-body-strong', labelLines === 2 ? 'mds-clamp-2' : ''].filter(Boolean).join(' ')}>
            {labelLines === 2 ? label : <SlideName>{label}</SlideName>}
          </span>
          {route ? (
            <RouteLine variant="compact" from={route.from} to={route.to} />
          ) : null}
          {caption.length > 0 ? (
            <span className="mds-object-row-caption mds-type-caption">
              {/* MICRO-R7 TEXTS: فاصل السطر الثاني «،» — الفاصلة تلحق
                  بما قبلها (لا انفصال بينهما) فيمتد الكسر بعدها فقط،
                  فلا يبدأ سطر بالفاصل (فحص 9 بنمط C2.4).
                  DIAGNOSIS 242 (أمر الجولة 3 البند 3): السطر الثاني
                  نص خام يلتف التفافاً عادياً كما بنية النموذج (R05:
                  «سلمى الحوراني، طلب 1210» نص واحد) — لا عُقد أجزاء
                  لكل جزء، فما يلفّ منها سطرين لا يصير أشقاء مختلفي
                  الارتفاع (m24). الفاصل يبقى مخفياً عن القارئ (نص
                  القارئ يُركّب فوق في srText)، والأرقام تعزل bdi كما
                  دائماً (R3/فحص 21). */}
              {caption.map((part, i) => {
                const last = i === caption.length - 1;
                /* C4 (الفحص 13.9 — جولة المكوّنات البند 3): الفاصلة تلحق
                   بجزئها السابق ولا تبدأ سطراً. بعد جزء نصي يكفي رابط
                   الكلمات U+2060 قبلها (المحركان). بعد جزء Money (سطر
                   ذرّي inline-flex) سمح webkit بالكسر رغم الرابط وبعد
                   U+00A0 أي محرك، فالمال وفاصلتها وحدة واحدة inline-flex
                   بلا كسر، والفراغ العادي بعدها خارجها يبقى فرصة الكسر
                   الوحيدة. الوحدة عنصر وحيد من صنفها في السطر فلا يدخل
                   m24 (الأشقاء المتساوون ارتفاعاً). */
                if (typeof part !== 'string') {
                  if (last) return <Fragment key={i}>{partToNode(part)}</Fragment>;
                  return (
                    <Fragment key={i}>
                      <span className="mds-order-row-caption-unit">
                        {partToNode(part)}
                        <span aria-hidden="true">{t('order.captionComma')}</span>
                      </span>
                      {' '}
                    </Fragment>
                  );
                }
                return (
                  <Fragment key={i}>
                    {partToNode(part)}
                    {!last ? <span aria-hidden="true">{'\u2060'}{t('order.captionSep')}</span> : null}
                  </Fragment>
                );
              })}
            </span>
          ) : null}
          {meta && meta.length > 0 ? (
            /* 2.1.9: extra caption lines after the badge line — each
               caption text-secondary; the reason line carries no clamp. */
            <span className="mds-order-row-meta">
              {meta.map((line, i) => (
                <span key={i} className="mds-order-row-meta-line mds-type-caption">{line}</span>
              ))}
            </span>
          ) : null}
        </span>
        {value !== undefined || status || extraStatus ? (
          /* 06-rows §1: النهاية لا تُقص ولا تتحرك — الوقت في سطر القيمة
             (نهاية سطر العنوان)، والحالة كلمة ملوّنة تحته. */
          <span className="mds-object-row-end">
            {value !== undefined ? (
              <span className="mds-object-row-value mds-type-amount-row">
                {/* ع4/R3 (check 21): أرقام الوقت وحدها في العزل المشترك
                    والصاد/الميم خارجهما — عزل السطر كله يقلب «ص 11:00». */}
                {IsolatedText({ text: value })}
              </span>
            ) : null}
            {status ? (
              <span
                className={[
                  'mds-object-row-time',
                  STATUS_TONE_CLASS[status.tone],
                  'mds-type-caption',
                ].join(' ')}
              >
                {status.label}
              </span>
            ) : null}
            {extraStatus ? (
              <span
                className={[
                  'mds-object-row-time',
                  STATUS_TONE_CLASS[extraStatus.tone],
                  'mds-type-caption',
                ].join(' ')}
              >
                {extraStatus.label}
              </span>
            ) : null}
          </span>
        ) : null}
        {rowActionWrap}
      </div>
      {swipePanel}
      {srText}
    </div>
  );
}

/** One caption part as a node (ن-خ5). */
function partToNode(part: string | OrderCaptionPart): React.ReactNode {
  // R3 (check 21): a string part's date/time digits («الجلب 11:30 ص»)
  // ride the shared LTR isolation; node parts own their own spans.
  if (typeof part === 'string') return IsolatedText({ text: part });
  // 79(ز): Money's shape is ONE — the caption's amount carries its
  // three decimals and grouping through formatMoney alone.
  return (
    <>
      {part.label ? `${part.label} ` : ''}
      <Money value={part.money} size="md" />
    </>
  );
}

function partToString(part: string | OrderCaptionPart): string {
  return typeof part === 'string' ? part : part.label ?? '';
}
