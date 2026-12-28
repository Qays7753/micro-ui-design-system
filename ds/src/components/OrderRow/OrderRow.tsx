/**
 * OrderRow — the manage order row (MANAGE-SPECS 2.6, C-09).
 *
 * - The row at row-with-mark WITHOUT an EntityMark (ق2: the names are
 *   free text): the first line the name body-strong (one line,
 *   ellipsized) then 8 then the StatusBadge (never clipped — the name
 *   yields first); the second line the caption parts « · »-separated
 *   with Money in the text's own color; the END carries the optional
 *   secondary action (max 120, one line).
 * - ق1: pressing the ACTION never fires the row's onPress.
 * - ح38: the swipe (tracker only — the app passes swipeAction) drags
 *   the content 1:1 toward the START revealing the 96-wide track
 *   button at the row's END; releasing ≥ 48 (or the velocity) opens
 *   it, otherwise it closes. One row open at a time per page.
 * - Screen reader: the row reads «<الاسم>، <الحالة>، <السطر
 *   الثاني>»; the action reads «<تسميته>، <الاسم>»; the swipe is not
 *   reachable (the long-press alternative is the app's).
 */
import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { MoreIcon } from '../../icons';
import { Money } from '../Money/index';
import { RouteLine } from '../RouteLine/index';
import { StatusBadge } from '../StatusBadge/index';
import { Button } from '../Button/index';
import type { OrderCaptionPart, OrderRowProps } from './OrderRow.types';
import './OrderRow.css';

/** The swipe's token constants (ح38): the 96 reveal and the 0.5 ratio. */
const SWIPE_W = 96;
const SWIPE_OPEN_RATIO = 0.5;

/** ح38's «one row open at a time per page» — a LIBRARY-side shared
 * registry: every mounted row registers its closer here, and a row that
 * opens asks all the others to close. No provider, no app work: the
 * coordination holds wherever rows render, including tests and gardens. */
const rowClosers = new Set<() => void>();

export function OrderRow({
  label,
  labelEnd,
  caption,
  route,
  attention = false,
  status,
  statusAtEnd = false,
  statusInline = false,
  labelLines = 1,
  leading,
  meta,
  more,
  extraStatus,
  trailing,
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
    /* البندان 215 و216: قارئ الشاشة يسمع العنوان كاملًا مرة
       واحدة — النهاية تلحق بالاسم في النص المسموع نفسه. */
    labelEnd !== undefined ? `${label} ${labelEnd}` : label,
    status?.label,
    route ? `${route.from} ${t('order.routeArrow')} ${route.to}` : '',
    caption.map(partToString).filter(Boolean).join(' · '),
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
            above (the same documented exemption). */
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

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-order-row',
        /* القرار 75(أ): the cover lead (64 EntityMark, MARKET 2.1.9 B3)
           rides its own class so the list divider's lead can follow it
           in CSS; the bare text-start row stays the default. */
        leading ? 'mds-order-row--cover' : '',
        /* هـ.4: الشارة في نهاية الصف، والعنوان بسطرين — خيارا سوق
           «إعلاناتي» (الافتراض كما كان بلا الصنفين). */
        statusAtEnd ? 'mds-order-row--status-end' : '',
        /* R2 §5: الشارة داخل سطر السعر — صفوف «إعلاناتي» المجمّعة. */
        statusInline ? 'mds-order-row--status-inline' : '',
        /* أ6 (MICRO-ORDERS-CALENDAR): مع عمود النهاية الحر (وقت الطلب
           في سطر العنوان والشارة تحته) يقتسم النصُّ السطرَ الأول
           معه بدل إسقاطه تحت النص: الطلب 1192 كان وقته ينزل سطراً
           تحت النص (سلوك C2.2 للزر — والعمود الحر ليس زراً). */
        trailing ? 'mds-order-row--trailing' : '',
        labelLines === 2 ? 'mds-order-row--label-2' : '',
        isPressed ? 'mds-order-row--pressed' : '',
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
        onPointerDown={(e) => {
          onDown(e);
          pressProps.onPointerDown(e);
        }}
        onPointerMove={(e) => {
          onMove(e);
          pressProps.onPointerMove(e);
        }}
        onPointerUp={(e) => {
          onUp(e);
          pressProps.onPointerUp(e);
        }}
        onPointerCancel={(e) => {
          onUp(e);
          pressProps.onPointerCancel(e);
        }}
      >
        {/* MARKET 2.1.9 (B3): the cover EntityMark leads the row (lg 64,
            radius.entity-64, the listing's cover photo in src); ق2's
            «no EntityMark» applies only without it. R2 §5: in the
            statusInline mode the leading mark rides at 56 with
            radius.entity-44 (§5's «الصورة المصغرة 56») — the CSS below. */}
        {leading ? <span className="mds-order-row-leading">{leading}</span> : null}
        <span className="mds-order-row-text">
          <span className="mds-order-row-first">
            {labelEnd === undefined ? (
              <span className="mds-order-row-name mds-type-body-strong">{label}</span>
            ) : (
              /* البندان 215 و216: الاسم يُقص بـ«…» ونهايته
                 (الكمية «× 150») تبقى ظاهرة على السطر نفسه؛
                 النهاية مرئية بصريًا فقط (aria-hidden) والنص
                 المسموع يحملها مع الاسم مرة واحدة (sr أعلاه). */
              <span className="mds-order-row-name mds-order-row-name--with-end mds-type-body-strong">
                <span className="mds-order-row-name-main">{label}</span>
                <span className="mds-order-row-name-end" aria-hidden="true">
                  {'\u00A0'}
                  {labelEnd}
                </span>
              </span>
            )}
            {statusAtEnd || statusInline ? null : status ? (
              <StatusBadge tone={status.tone} label={status.label} icon={status.icon} />
            ) : null}
            {statusAtEnd || statusInline ? null : extraStatus ? (
              /* 2.1.9: the second badge beside the first, chip-gap apart */
              <span className="mds-order-row-extra-status">
                <StatusBadge tone={extraStatus.tone} label={extraStatus.label} icon={extraStatus.icon} />
              </span>
            ) : null}
          </span>
          {route ? (
            <RouteLine variant="compact" from={route.from} to={route.to} />
          ) : null}
          <span
            className={[
              'mds-order-row-caption',
              /* R2 §5: سطر السعر بخط label في وضع الشارة الداخلية
                 («StatusBadge · price») لا caption. */
              statusInline ? 'mds-type-label' : 'mds-type-caption',
            ].join(' ')}
          >
            {/* R2 §5: الشارة (والثانية) أول سطر السعر — «StatusBadge
                ثم «·» ثم السعر». */}
            {statusInline && status ? (
              <StatusBadge tone={status.tone} label={status.label} icon={status.icon} />
            ) : null}
            {statusInline && extraStatus ? (
              <StatusBadge tone={extraStatus.tone} label={extraStatus.label} icon={extraStatus.icon} />
            ) : null}
            {caption.map((part, i) => (
              <span
                key={i}
                className={[
                  'mds-order-row-caption-part',
                  /* جولة عيوب المالك 28/12 (بند 2): الجزء الأول (الاسم)
                     هو الذي يُقص — «الرقم كامل دائماً»؛ الأجزاء بعده
                     (رقم الطلب والوقت) لا تنكمش فلا يُقص رقم أبدًا. */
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
                {i > 0 || (statusInline && (status || extraStatus)) ? <span aria-hidden="true">{'\u00A0· '}</span> : null}
                {partToNode(part)}
              </span>
            ))}
          </span>
          {meta && meta.length > 0 ? (
            /* 2.1.9: extra caption lines after the badge line — each
                caption text-secondary; the reason line carries no
                clamp by default (2.1.9: «سطر السبب بلا حد للأسطر») —
                except the §5 statusInline rows where it clamps at two
                («حتى سطرين» — the CSS below). */
            <span className="mds-order-row-meta">
              {meta.map((line, i) => (
                <span key={i} className="mds-order-row-meta-line mds-type-caption">{line}</span>
              ))}
            </span>
          ) : null}
          {/* R2 §5: سطر الفعل داخل عمود النص — الزر أولاً و«⋯» في نهاية
              السطر نفسه (لا شارداً بعد العمود) فتتمحور الأسطر تحت
              العنوان. */}
          {statusInline ? rowActionWrap : null}
        </span>
        {trailing ? (
          /* MICRO-ORDERS-CALENDAR أ6: the row's own end column — the
           * host's stack (the tracker's day row: the time on the title's
           * line, the status badge on the caption's line). The text
           * column owns the row's line grid; this rides its end. */
          <span className="mds-order-row-trailing">{trailing}</span>
        ) : null}
        {statusAtEnd && (status || extraStatus) ? (
          /* هـ.4: شارة الحالة (ومعها الثانية) في نهاية الصف — بعد عمود
             النص — فالعنوان يملك سطره والشارة تقرأ حكم الصف في آخره. */
          <span className="mds-order-row-end">
            {status ? (
              <StatusBadge tone={status.tone} label={status.label} icon={status.icon} />
            ) : null}
            {extraStatus ? (
              <StatusBadge tone={extraStatus.tone} label={extraStatus.label} icon={extraStatus.icon} />
            ) : null}
          </span>
        ) : null}
        {!statusInline ? rowActionWrap : null}
      </div>
      {/* ف-خ2 #31: the swipe panel mounts only once a real drag arms the
          row (dragging.current flips true) or the row is open — it was
          permanently in the DOM behind every closed row, so its «✕»
          (16,400) and caption-strong label (13,600) counted as resident
          text pairs on every tracker list with zero swipes. */}
      {swipeAction && (open || swipe > 0) ? (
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
      ) : null}
      {/* R3 (check 21): the reader text carries the caption's times too —
          the same shared isolation keeps its digits whole. */}
      <span className="mds-visually-hidden">{IsolatedText({ text: sr })}</span>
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
