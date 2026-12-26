/**
 * TransferRow — a transfer between two funds in a list (BATCH2-SPECS §2.2).
 *
 * - The ObjectRow anatomy (row-with-mark 72) with the transfer circle
 *   (القرار 85 §3): money-between — a COMPOSITE circle (Phosphor has no
 *   two-arrow circle): a filled circle in brand-signal carrying white
 *   Bold arrows-left-right on top, at 28 (size.icon-movement), never
 *   flipped, on a white surface alone (§7: the white-on-terracotta pair
 *   reads 3.12:1 only in Bold).
 * - The title: «درج الكاش ← الحساب البنكي» — the text arrow renders
 *   visually between the two fund names and is aria-hidden; the screen
 *   reader hears the amount's own «تحويل 20 ديناراً» then «من درج الكاش
 *   إلى الحساب البنكي» (§2.2 ق2 + §6/ف19: the word «تحويل» is read
 *   ONCE, by the amount).
 * - The end column: Money md terracotta (role.money-transfer) UNSIGNED
 *   (§1 rule 5), then the time.
 * - Hidden amounts: «•••• د» (§2.2 item 6).
 * - Loading: the Skeleton row in the row's own shape (§0.2 item 1).
 */
import { formatMoney } from '../../lib/format-money';
import { getMoneyTexts, t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { usePress } from '../../lib/use-press';
import { MoneyBetweenIcon } from '../../icons';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import {
  rowMotionAnimationEnd,
  rowMotionAttrs,
  useRowLandedEnd,
} from '../../motion/row-motion';
import type { TransferRowProps } from './TransferRow.types';
import './TransferRow.css';

export function TransferRow({
  from,
  to,
  caption,
  value,
  mark,
  time,
  onPress,
  onLongPress,
  landed,
  onLandedEnd,
  presence,
  onPresenceEnd,
  state = 'idle',
  disabled = false,
  className,
  id,
  style,
  ref,
  ...rest
}: TransferRowProps) {
  const { isPressed, pressProps } = usePress({ onPress, onLongPress, disabled });
  // 23.22: hidden amounts never reach the reader either.
  const { hidden: hiddenForReader } = useAmountVisibility();
  // ح26 (A10): the ladder's landing light (the addendum §2.2) — the
  // timer owns onLandedEnd at hold+fade exactly (ق1).
  useRowLandedEnd(landed, onLandedEnd);

  if (state === 'loading') {
    return (
      <div className="mds-transfer-row mds-transfer-row--loading mds-object-row" aria-busy="true" id={id} style={style} ref={ref as React.Ref<HTMLDivElement>}>
        {/* C5 (#62): the loading row skeletons the bare icon slot. */}
        <span className="mds-transfer-row-icon mds-transfer-row-icon--loading" aria-hidden="true">
          <Skeleton variant="mark" />
        </span>
        {/* Shared object-row text/end (VISUAL-REVIEW-B item 6): same
            loading-row collapse as MovementRow — the shared classes carry
            flex: 1 so the skeleton fills the row. */}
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
    'mds-transfer-row',
    'mds-object-row',
    isPressed ? 'mds-object-row--pressed' : '',
    disabled ? 'mds-object-row--disabled' : '',
    /* §8 fix 2: the money rows' text column shrinks and the title clamps
       to two lines so the amount never drops below the route. */
    'mds-transfer-row--money-text',
    /* القرار 75(أ): the mark lead rides its own class so the list
       divider's lead (44 + gap) can follow it in CSS; the circle 28
       lead is the default (القرار 85 §3). */
    mark !== undefined ? 'mds-transfer-row--with-mark' : '',
    /* §6 (القرار 85 — البند 192): hidden amounts — the transfer circle
       keeps its composite shape but rests gray like every meaning's
       color. */
    hiddenForReader ? 'mds-transfer-row--amounts-hidden' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §6 (القرار 85): the amount reads «تحويل 20 ديناراً» from formatMoney
  // itself, then the route — «تحويل» is never read twice (ف19).
  const ariaLabel = [
    formatMoney(value, { direction: 'transfer', hidden: hiddenForReader, texts: getMoneyTexts() }).aria,
    t('sr.transferRoute', { from, to }),
    caption,
    time ?? '',
  ]
    .filter(Boolean)
    .join(t('sr.listSeparator'));

  return (
    <button
      ref={ref}
      type="button"
      id={id}
      style={style}
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
      data-ds-check="transfer-row"
      /* القرار 75(أ): the list-row marker for the Surface list hairline. */
      data-ds-row=""
      {...pressProps}
      {...rowMotionAttrs({ id, landed, presence })}
      onAnimationEnd={rowMotionAnimationEnd(onPresenceEnd)}
      {...rest}
    >
      {mark !== undefined ? (
        /* A7 (`mark`†): the party's real entity mark when the host opts in. */
        <EntityMark value={mark} />
      ) : (
        /* القرار 85 §3: the composite transfer circle at 28 — the filled
           brand-signal circle with the white Bold arrows on top, never
           flipped, on a white surface alone. */
        <span className="mds-transfer-row-icon" aria-hidden="true">
          <MoneyBetweenIcon />
        </span>
      )}
      <span className="mds-object-row-text">
        <span className="mds-object-row-title mds-type-body-strong">
          {/* ع2 (فحص المكوّنات 25/12/2026): الاسمان كاملان دائماً — على 360
              بسطر واحد، وإن ضاق السطر على 320 ينزل اسم الصندوق الثاني إلى
              سطر تحته كاملاً (الالتفاف لا القص). «…» ملاذ أخير وحده: اسم
              أطول من سطر كامل — كل اسم في صنفه الخاص كي يلتف كوحدة
              (الاتجاه مدرك من النهاية: المحطة الأولى تبقى كاملة، §2.2
              بند 6). */}
          <span className="mds-transfer-row-route">
            <span className="mds-transfer-row-from">{from}</span>
            <span className="mds-transfer-row-arrow" aria-hidden="true">{t('transfer.arrow')}</span>
            <span className="mds-transfer-row-to">{to}</span>
          </span>
        </span>
        {caption ? <span className="mds-object-row-caption mds-type-caption">{caption}</span> : null}
      </span>
      <span className="mds-object-row-end">
        <span className="mds-object-row-value mds-type-amount-row">
          {/* Terracotta (role.money-transfer) through the unified
              direction — unsigned (§1 rule 5); the circle and the color
              carry the meaning. */}
          <Money value={value} direction="transfer" />
        </span>
        {/* R3 (check 21): the row's time digits isolated LTR. */}
        {time ? <span className="mds-object-row-time mds-type-caption">{IsolatedText({ text: time })}</span> : null}
      </span>
    </button>
  );
}
