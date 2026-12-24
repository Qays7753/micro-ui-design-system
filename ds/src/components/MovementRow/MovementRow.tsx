/**
 * MovementRow — a money-in / money-out movement in a list (BATCH2-SPECS
 * §2.1).
 *
 * - The ObjectRow anatomy (row-with-mark 72, its own CSS classes) with
 *   the movement circle (القرار 85 §3): money-in — a FILLED
 *   arrow-circle-down-left in role.money-in — or money-out — a HOLLOW
 *   arrow-circle-up-right in role.money-out — at 28 (size.icon-movement),
 *   the ONLY mark a money amount may carry (no EntityMark, no other
 *   container; C5 + §3). Built directly on the row primitives (not
 *   through ObjectRow) because the long-press action menu (§2.1 item 4)
 *   needs usePress's own onLongPress hook.
 * - The end column: Money md with `direction` — the amount takes the
 *   circle's color and renders UNSIGNED (القرار 85 §1 rule 5: the one
 *   sign in all of manage is «−» and it means below zero alone).
 * - القرار 78(د) (19/12/2026، بعد مراجعة 0.17.5 على هاتف المالك):
 *   the row reads the DATE ALONE — «صف الحركة يعرض التاريخ وحده،
 *   والوقت يظهر في تفاصيل الحركة عند فتحها». The slot under the
 *   amount is the host's single line: the host passes the DATE there
 *   («الخميس 24/12»); the time lives in the movement's DETAILS (the
 *   host's sheet), never in the row. No option was needed — `time`
 *   already carries any host text — but the empty slot now renders
 *   NOTHING (no bare span when there is no line to read).
 * - Draft: the «لم يُحفظ» waiting StatusBadge at the END of the second
 *   line (القرار 85 §2.1/§5); a cancelled row the «ملغاة» neutral badge,
 *   a text-secondary circle and a struck-through amount (§2.1). One
 *   badge per row (§5): the problem badge (the `badge` slot — «صارت تحت
 *   الصفر») over the draft's waiting one.
 * - §8 fix 2: the long name breaks to TWO lines and the amount keeps its
 *   column — the money rows' text column shrinks with a 2-line clamped
 *   title instead of dropping the end column below.
 * - Hidden amounts (§2.1 item 6): «•••• د» with NO sign — the sign rides
 *   on Money, which drops it when hidden.
 * - Screen reader: «خارج، أبو محمد (بقالة النور)، درج الكاش، سالب 3
 *   دنانير، 10:42 صباحاً» — the direction word first (§2.1 item 7);
 *   78د: the tail reads whatever the host passes (the DATE).
 * - Loading: the Skeleton row in the row's own shape (§0.2 item 1).
 */
import { formatMoney } from '../../lib/format-money';
import { getMoneyTexts, t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { usePress } from '../../lib/use-press';
import { MoneyInIcon, MoneyOutIcon } from '../../icons';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import { StatusBadge } from '../StatusBadge/index';
import {
  rowMotionAnimationEnd,
  rowMotionAttrs,
  useRowLandedEnd,
} from '../../motion/row-motion';
import type { MovementRowProps } from './MovementRow.types';
import './MovementRow.css';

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
    // §0.2 item 1: the skeleton takes the row's own shape — mark 44, a
    // title line, an amount block; nothing of the real numbers in the DOM.
    return (
      <div className="mds-movement-row mds-movement-row--loading mds-object-row" aria-busy="true" id={id} style={style} ref={ref as React.Ref<HTMLDivElement>}>
        {/* C5 (#62): the loading row skeletons the BARE ICON slot (20,
            text-secondary shape), not the entity surface. */}
        <span className="mds-movement-row-icon mds-movement-row-icon--loading" aria-hidden="true">
          <Skeleton variant="mark" />
        </span>
        {/* The shared object-row text/end classes (VISUAL-REVIEW-B item 6):
            the row's own -text/-end spans had no CSS, so with skeleton
            children (no intrinsic width) the flex row collapsed them to
            0px and the loading state rendered a lone 44px mark. */}
        <span className="mds-object-row-text">
          <Skeleton variant="body" />
          <Skeleton variant="caption" />
        </span>
        <span className="mds-object-row-end">
          <Skeleton variant="caption" />
        </span>
      </div>
    );
  }

  const classes = [
    'mds-movement-row',
    'mds-object-row',
    isPressed ? 'mds-object-row--pressed' : '',
    disabled ? 'mds-object-row--disabled' : '',
    'mds-movement-row--' + direction,
    cancelled ? 'mds-movement-row--cancelled' : '',
    /* §8 fix 2: the money rows' text column shrinks and the title clamps
       to two lines so the amount never drops below the name. */
    'mds-movement-row--money-text',
    /* القرار 75(أ): the mark lead rides its own class so the list
       divider's lead (44 + gap) can follow it in CSS; the circle 28
       lead is the default (القرار 85 §3). */
    mark !== undefined ? 'mds-movement-row--with-mark' : '',
    /* §6 (القرار 85 — البند 192): with the amounts hidden the circle
       keeps its SHAPE (filled/hollow) but rests gray — the meaning's
       color disappears with the amount itself. */
    hiddenForReader ? 'mds-movement-row--amounts-hidden' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §6 (القرار 85): the reader hears the amount ONCE with its direction
  // word — «دخل 12 ديناراً و500 فلس» / «خرج 3 دنانير» — from formatMoney
  // itself; the row never repeats the word (ف19). A draft leads with its
  // badge word («لم يُحفظ، خرج 8 دنانير») and a cancelled row reads
  // «ملغاة، كان المبلغ 7 دنانير» — the past form, no direction word.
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
           default. Money rows lead with the CIRCLE (القرار 85 §3: the
           circle is the only mark a money amount may carry); `mark`
           stays the A7 exception the host decides. */
        <EntityMark value={mark} />
      ) : (
        /* القرار 85 §3 (replacing C5's bare 20 arrow — decision 58's
           «سهم رمادي بلا حاوية» becomes «الدائرة بألوانها»): the
           movement circle at 28 (size.icon-movement) — money-in FILLED
           green for in, money-out HOLLOW petrol for out — never flipped
           in RTL (↙ in / ↗ out stay fixed), and a cancelled row's circle
           turns text-secondary with its amount (§2.1). */
        <span className="mds-movement-row-icon" aria-hidden="true">
          {direction === 'in' ? <MoneyInIcon /> : <MoneyOutIcon />}
        </span>
      )}
      <span className="mds-object-row-text">
        <span className="mds-object-row-title mds-type-body-strong mds-clamp-2">{label}</span>
        {(caption ?? '') || draft || cancelled || badge ? (
          /* §5 (القرار 85): the badge is the LAST thing on the SECOND
             line — after the caption, dropping to its own line when it
             does not fit, never truncated. ONE badge per row: the
             problem badge (the `badge` slot) over the draft's waiting
             one; a cancelled row keeps «ملغاة» alone. */
          <span className="mds-object-row-caption mds-type-caption">
            {/* R3 (check 21): the caption's date digits isolated LTR. */}
            {typeof caption === 'string' ? IsolatedText({ text: caption }) : caption}
            {cancelled ? (
              <StatusBadge tone="neutral" label={t('movement.badgeCancelled')} />
            ) : !cancelled && badge ? (
              <StatusBadge tone={badge.tone ?? 'problem'} label={badge.label} />
            ) : draft ? (
              <StatusBadge tone="waiting" label={t('movement.badgeUnsaved')} />
            ) : null}
          </span>
        ) : null}
      </span>
      <span className="mds-object-row-end">
        <span className="mds-object-row-value mds-type-amount-row">
          {/* The amount takes the circle's color, unsigned (§1 rule 5).
              A cancelled row strikes it through in text-secondary (§2.1)
              — muted carries the color, the CSS the strike. */}
          <Money value={value} direction={direction} muted={cancelled} />
        </span>
        {/* القرار 78(د): the row's single tail line — the host passes the
            DATE (the time lives in the movement's details); the badges
            moved to the second line (القرار 85 §5), so the slot renders
            ONLY for the date or a trailing node — a row with no tail
            leaves no empty span (the end column closes at the amount). */}
        {typeof (trailing ?? time) === 'string' || (trailing ?? time) ? (
          <span className="mds-object-row-time mds-type-caption">
            {/* R3 (check 21): the date digits isolated LTR («24/12»). */}
            {typeof (trailing ?? time) === 'string' ? (
              IsolatedText({ text: (trailing ?? time) as string })
            ) : (
              (trailing ?? time)
            )}
          </span>
        ) : null}
      </span>
    </button>
  );
}
