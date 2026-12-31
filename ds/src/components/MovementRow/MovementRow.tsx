/**
 * MovementRow — a money-in / money-out movement in a list (BATCH2-SPECS
 * §2.1; MICRO-R7 06-rows §1/§3).
 *
 * - The ObjectRow anatomy, all shape from ObjectRow.css (the shared
 *   owner): the circle 40 filled in the direction's color (money-in
 *   green / money-out petrol — both FILLED now, the difference lives in
 *   the arrow and the color) with the white arrow 20 (06-rows §1). A
 *   cancelled row's circle and a hidden-amounts circle rest gray —
 *   `--muted` keeps the shape and drops the meaning's color (§1/§6).
 * - The title: ONE line always, inside SlideName — what fits stays, what
 *   is longer fades at its edge and walks (06-rows §1; «الاسم الأطول من
 *   سطره يمشي ببطء إلى آخره ثم يرجع»).
 * - The end column: Money md with `direction` — the amount takes the
 *   circle's color and renders UNSIGNED (القرار 85 §1 rule 5). The fils
 *   ride `small` (75% in the row, size.row-fils) EXCEPT an amount below
 *   one dinar — «0.450» renders all one size (06-rows §3).
 * - The status is a WORD under the amount, not a badge (06-rows §1):
 *   «لم يُحفظ» waiting, «ملغاة» neutral, the `badge` slot's word with its
 *   tone (problem default). When a status word AND a date both exist the
 *   status takes the tail slot and the DATE joins the caption —
 *   «الكاش، 27/11» (TEXTS batch 1); with no status the date rides the
 *   tail alone (القرار 78(د): the date, never the time — the time lives
 *   in the movement's details).
 * - Screen reader (§4 «ما لا يُلمس»): the aria line keeps its order —
 *   the amount in words with its direction first, then the name, the
 *   caption, the badge word, the date; the full name stays in it (the
 *   walk never touches the reader).
 * - Hidden amounts (§2.1 item 6): «•••• د» with NO sign — the sign rides
 *   on Money, which drops it when hidden.
 * - Loading: the row's own places with the shared row-skeleton classes
 *   (06-rows R08) — the circle's shape, a title line, a caption line,
 *   and an end block; nothing of the real numbers in the DOM.
 */
import { formatMoney, type MoneyInput } from '../../lib/format-money';
import { getMoneyTexts, t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { usePress } from '../../lib/use-press';
import { moneyIconFor } from '../../lib/money-icons';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import { SlideName } from '../SlideName/index';
import type { Tone } from '../../tokens/tokens';
import {
  rowMotionAnimationEnd,
  rowMotionAttrs,
  useRowLandedEnd,
} from '../../motion/row-motion';
import type { MovementRowProps } from './MovementRow.types';
import './MovementRow.css';

/** The tail slot's status word — its tone paints it (06-rows §1). */
interface StatusWord {
  label: string;
  tone: Tone;
}

/** 06-rows §3: المبلغ الأقل من دينار بلا fils-small — يظهر 0.450 كله
 *  بحجم واحد؛ دينار فأكثر يركّب الفلس الصغير (75% في الصف). */
function filsOf(value: MoneyInput): 'default' | 'small' {
  const n =
    value === null || value === undefined
      ? 0
      : Math.abs(typeof value === 'number' ? value : Number.parseFloat(String(value)));
  return Number.isFinite(n) && n >= 1 ? 'small' : 'default';
}

/** The status word class — the three words ObjectRow.css paints
 *  (waiting/problem/neutral); every other tone rides neutral's strong
 *  weight with no color change. */
function statusClass(tone: Tone): string {
  return tone === 'waiting' || tone === 'problem' ? `mds-object-row-time--${tone}` : 'mds-object-row-time--neutral';
}


/* ROUND-FIX D2: a movement is money that MOVED — the arrow, from the one
   source (lib/money-icons): in ↙, out ↗. Declared outside render
   (react-hooks/static-components). */
function movedArrow(dir: 'in' | 'out' | undefined) {
  const ArrowIcon = moneyIconFor(dir === 'in' ? 'in' : 'out');
  return <ArrowIcon size={20} />;
}

export function MovementRow({
  label,
  caption,
  value,
  direction,
  mark,
  draft = false,
  cancelled = false,
  badge,
  time,
  onPress,
  onLongPress,
  landed,
  onLandedEnd,
  presence,
  onPresenceEnd,
  state = 'idle',
  disabled = false,
  trailing,
  className,
  id,
  style,
  ref,
  ...rest
}: MovementRowProps) {
  const { isPressed, pressProps } = usePress({ onPress, onLongPress, disabled });
  // 23.22: hidden amounts never reach the reader either — the row's own
  // aria line composes formatMoney with the hidden flag.
  const { hidden: hiddenForReader } = useAmountVisibility();
  // ح26 (A10): the ladder's landing light (the addendum §2.2) — the
  // timer owns onLandedEnd at hold+fade exactly (ق1).
  useRowLandedEnd(landed, onLandedEnd);

  if (state === 'loading') {
    // R08 (06-rows): the skeleton takes the row's own places — the
    // circle's shape, a title and a caption line, and an end block;
    // the row is passive (no press face while it loads).
    return (
      <div
        className="mds-movement-row mds-movement-row--loading mds-object-row mds-object-row--circle mds-object-row--passive"
        aria-busy="true"
        id={id}
        style={style}
        ref={ref as React.Ref<HTMLDivElement>}
      >
        <span className="mds-row-circle mds-skeleton" aria-hidden="true" />
        <span className="mds-object-row-text mds-row-skeleton" aria-hidden="true">
          <Skeleton variant="body" />
          <Skeleton variant="caption" />
        </span>
        <span className="mds-object-row-end mds-row-skeleton mds-row-skeleton--end" aria-hidden="true">
          <Skeleton variant="body" />
          <Skeleton variant="caption" />
        </span>
      </div>
    );
  }

  /* 06-rows §1: the status is a WORD under the amount, one per row —
     the badge (the problem) over the draft's waiting; a cancelled row
     keeps «ملغاة» alone. */
  const statusWord: StatusWord | null = cancelled
    ? { label: t('movement.badgeCancelled'), tone: 'neutral' }
    : !cancelled && badge
      ? { label: badge.label, tone: badge.tone ?? 'problem' }
      : draft
        ? { label: t('movement.badgeUnsaved'), tone: 'waiting' }
        : null;

  /* The tail slot under the amount: the status word when there is one
     (the date then joins the caption — «الكاش، 27/11»), else the date
     alone (القرار 78(د)); nothing renders when both are absent. */
  const tail: StatusWord | null =
    statusWord ?? (time !== undefined && time !== null && time !== '' ? { label: time, tone: 'neutral' } : null);
  const dateInCaption = statusWord && time ? time : null;
  const captionLine = [caption, dateInCaption].filter(Boolean).join(t('movement.captionSep')) || null;

  const classes = [
    'mds-movement-row',
    'mds-object-row',
    /* The circle 40 lead (the divider starts after it — ObjectRow.css). */
    mark === undefined ? 'mds-object-row--circle' : '',
    isPressed ? 'mds-object-row--pressed' : '',
    disabled ? 'mds-object-row--disabled' : '',
    'mds-movement-row--' + direction,
    /* The cancelled strike lives in ObjectRow.css (the shape owner). */
    cancelled ? 'mds-object-row--cancelled' : '',
    /* A7 (`mark`†): the mark lead rides the shared --mark class. */
    mark !== undefined ? 'mds-object-row--mark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §6 (القرار 85): the reader hears the amount ONCE with its direction
  // word — «دخل 12 ديناراً و500 فلس» / «خرج 3 دنانير» — from formatMoney
  // itself; the row never repeats the word (ف19). A draft leads with its
  // badge word («لم يُحفظ، خرج 8 دنانير») and a cancelled row reads
  // «ملغاة، كان المبلغ 7 دنانير» — the past form, no direction word.
  // §4 (06-rows «ما لا يُلمس»): the aria line keeps its order and the
  // name stays complete in it — the walk never touches the reader.
  const amountReader = formatMoney(value, {
    direction: cancelled ? undefined : direction,
    hidden: hiddenForReader,
    texts: getMoneyTexts(),
  }).aria;
  const ariaLabel = [
    ...(cancelled
      ? [t('movement.badgeCancelled'), `${t('movement.wasAmount')} ${amountReader}`]
      : [
          draft && !badge ? t('movement.badgeUnsaved') : '',
          amountReader,
        ]),
    label,
    caption,
    !cancelled && badge ? badge.label : '',
    time ?? '',
  ]
    .filter(Boolean)
    .join(t('sr.listSeparator'));

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      id={id}
      style={style}
      type="button"
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
      data-ds-check="movement-row"
      /* القرار 75(أ): the list-row marker for the Surface list hairline. */
      data-ds-row=""
      {...pressProps}
      {...rowMotionAttrs({ id, landed, presence })}
      onAnimationEnd={rowMotionAnimationEnd(onPresenceEnd)}
      {...rest}
    >
      {mark !== undefined ? (
        /* A7 (`mark`†): the party's real entity mark when the host opts
           in — the operational exception the app decides, not the
           default. Money rows lead with the CIRCLE (06-rows §1); `mark`
           stays the A7 exception the host decides. */
        <EntityMark value={mark} />
      ) : (
        /* 06-rows §1: the circle 40 filled in the direction's color with
           the white arrow 20 — in ↙ green, out ↗ petrol, both FILLED
           now (the difference lives in the arrow and the color), never
           flipped in RTL. A cancelled row and the hidden-amounts view
           keep the shape and rest gray (--muted). */
        <span
          className={`mds-row-circle mds-row-circle--${cancelled || hiddenForReader ? 'muted' : direction}`}
          aria-hidden="true"
        >
          {movedArrow(direction)}
        </span>
      )}
      <span className="mds-object-row-text">
        {/* 06-rows §1: the name is ONE line always — inside SlideName it
            stays when it fits, and walks when it is longer. */}
        <span className="mds-object-row-title mds-type-body-strong">
          <SlideName>{label}</SlideName>
        </span>
        {captionLine ? (
          <span className="mds-object-row-caption mds-type-caption">
            {/* R3 (check 21): the caption's date digits isolated LTR
                («الكاش، 27/11»). */}
            {IsolatedText({ text: captionLine })}
          </span>
        ) : null}
      </span>
      <span className="mds-object-row-end">
        <span className="mds-object-row-value mds-type-amount-row">
          {/* The amount takes the circle's color, unsigned (§1 rule 5).
              A cancelled row strikes it through in text-secondary (the
              strike in ObjectRow.css) — muted carries the color. */}
          <Money value={value} direction={direction} muted={cancelled} fils={filsOf(value)} />
        </span>
        {/* 06-rows §1: the status word under the amount (a colored word,
            not a badge), else the DATE alone (القرار 78(د)). Absent
            (with no `trailing`) the slot renders NOTHING — the end
            column closes at the amount, no empty span. */}
        {tail ? (
          <span className={['mds-object-row-time mds-type-caption', statusClass(tail.tone)].join(' ')}>
            {typeof tail.label === 'string' ? IsolatedText({ text: tail.label }) : tail.label}
          </span>
        ) : trailing ? (
          typeof trailing === 'string' ? (
            <span className="mds-object-row-time mds-type-caption">{IsolatedText({ text: trailing })}</span>
          ) : (
            trailing
          )
        ) : null}
      </span>
    </button>
  );
}
