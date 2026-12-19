/**
 * MovementRow — a money-in / money-out movement in a list (BATCH2-SPECS
 * §2.1).
 *
 * - The ObjectRow anatomy (row-with-mark 72, its own CSS classes) with
 *   the movement mark: movement-in / movement-out icon 24 on the entity
 *   surface (object mark, §2.1 item 2). Built directly on the row
 *   primitives (not through ObjectRow) because the long-press action
 *   menu (§2.1 item 4) needs usePress's own onLongPress hook.
 * - The end column: Money md with the sign from the direction («+» /
 *   «−» U+2212), ALWAYS text-primary (ق2 — an outgoing amount is not
 *   red, BRIEF 8).
 * - القرار 78(د) (19/12/2026، بعد مراجعة 0.17.5 على هاتف المالك):
 *   the row reads the DATE ALONE — «صف الحركة يعرض التاريخ وحده،
 *   والوقت يظهر في تفاصيل الحركة عند فتحها». The slot under the
 *   amount is the host's single line: the host passes the DATE there
 *   («الخميس 24/12»); the time lives in the movement's DETAILS (the
 *   host's sheet), never in the row. No option was needed — `time`
 *   already carries any host text — but the empty slot now renders
 *   NOTHING (no bare span when there is no line to read).
 * - Draft: the «مسودة» waiting StatusBadge in place of the date (ق3: no
 *   badge on a normal saved row).
 * - Hidden amounts (§2.1 item 6): «•••• د» with NO sign — the sign rides
 *   on Money, which drops it when hidden.
 * - Screen reader: «خارج، أبو محمد (بقالة النور)، درج الكاش، سالب 3
 *   دنانير، 10:42 صباحاً» — the direction word first (§2.1 item 7);
 *   78د: the tail reads whatever the host passes (the DATE).
 * - Loading: the Skeleton row in the row's own shape (§0.2 item 1).
 */
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { MovementInIcon, MovementOutIcon } from '../../icons';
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
  mode,
  direction,
  mark,
  draft = false,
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
    /* القرار 75(أ): the mark lead rides its own class so the list
       divider's lead (44 + gap) can follow it in CSS; the bare icon
       lead is the default. */
    mark !== undefined ? 'mds-movement-row--with-mark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = [
    direction === 'out' ? t('sr.movementRowOut') : t('sr.movementRowIn'),
    label,
    caption,
    value === null || value === undefined ? t('money.ariaMissing') : '',
    draft ? t('state.draft') : time ?? '',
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
           default. */
        <EntityMark value={mark} />
      ) : (
        /* C5 (owner decision 2026-12-13, DIAGNOSIS #62): the movement
           icon is INFORMATION — it rides bare, NO EntityMark around it,
           size 20 in text-secondary. The 24-in-a-mark build was the
           A7 default the owner's C5 ruling now replaces. */
        <span className="mds-movement-row-icon" aria-hidden="true">
          {direction === 'in' ? <MovementInIcon size={20} /> : <MovementOutIcon size={20} />}
        </span>
      )}
      <span className="mds-object-row-text">
        <span className="mds-object-row-title mds-type-body-strong">{label}</span>
        {caption ? <span className="mds-object-row-caption mds-type-caption">{caption}</span> : null}
      </span>
      <span className="mds-object-row-end">
        <span className="mds-object-row-value mds-type-amount-row">
          <Money value={value} flow={direction} mode={mode} />
        </span>
        {/* القرار 78(د): the row's single tail line — the host passes the
            DATE (the time lives in the movement's details); the slot
            renders ONLY when it has a line to read (the draft badge, the
            date, or a trailing node) — a saved row with no tail leaves
            no empty span (the end column closes at the amount). */}
        {draft || typeof (trailing ?? time) === 'string' || (trailing ?? time) ? (
          <span className="mds-object-row-time mds-type-caption">
            {/* R3 (check 21): the date digits isolated LTR («24/12»). */}
            {draft ? (
              <StatusBadge tone="waiting" label={t('state.draft')} />
            ) : typeof (trailing ?? time) === 'string' ? (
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
