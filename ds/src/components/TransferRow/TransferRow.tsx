/**
 * TransferRow — a transfer between two funds in a list (BATCH2-SPECS
 * §2.2; MICRO-R7 06-rows §1/§3).
 *
 * - The ObjectRow anatomy, all shape from ObjectRow.css (the shared
 *   owner): the circle 40 filled brand-signal with the white
 *   arrows-left-right 20 (06-rows §1). With the amounts hidden the
 *   circle keeps its shape and rests gray (--muted).
 * - The title: ONE line — «من الكاش إلى الحساب» inside SlideName (the
 *   route's own words; the old visual text arrow is gone). What fits
 *   stays, what is longer fades at its edge and walks (06-rows §1).
 *   The screen reader hears the amount's own «تحويل 20 ديناراً» then
 *   «من درج الكاش إلى الحساب البنكي» (§2.2 ق2 + §6/ف19: the word
 *   «تحويل» is read ONCE, by the amount).
 * - The end column: Money md terracotta (role.money-transfer) UNSIGNED
 *   (§1 rule 5) with small fils (an amount below one dinar renders all
 *   one size), then the date.
 * - Hidden amounts: «•••• د» (§2.2 item 6).
 * - Loading: the row's own places with the shared row-skeleton classes
 *   (06-rows R08); nothing of the real numbers in the DOM.
 */
import { formatMoney, type MoneyInput } from '../../lib/format-money';
import { getMoneyTexts, t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { usePress } from '../../lib/use-press';
import { TransferIcon } from '../../icons';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import { SlideName } from '../SlideName/index';
import {
  rowMotionAnimationEnd,
  rowMotionAttrs,
  useRowLandedEnd,
} from '../../motion/row-motion';
import type { TransferRowProps } from './TransferRow.types';
import './TransferRow.css';

/** 06-rows §3: المبلغ الأقل من دينار بلا fils-small — يظهر 0.450 كله
 *  بحجم واحد؛ دينار فأكثر يركّب الفلس الصغير (75% في الصف). */
function filsOf(value: MoneyInput): 'default' | 'small' {
  const n =
    value === null || value === undefined
      ? 0
      : Math.abs(typeof value === 'number' ? value : Number.parseFloat(String(value)));
  return Number.isFinite(n) && n >= 1 ? 'small' : 'default';
}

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
    // R08 (06-rows): the skeleton takes the row's own places — the
    // circle's shape, a title and a caption line, and an end block.
    return (
      <div
        className="mds-transfer-row mds-transfer-row--loading mds-object-row mds-object-row--circle mds-object-row--passive"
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

  const classes = [
    'mds-transfer-row',
    'mds-object-row',
    /* The circle 40 lead (the divider starts after it — ObjectRow.css). */
    mark === undefined ? 'mds-object-row--circle' : '',
    isPressed ? 'mds-object-row--pressed' : '',
    disabled ? 'mds-object-row--disabled' : '',
    /* A7 (`mark`†): the mark lead rides the shared --mark class. */
    mark !== undefined ? 'mds-object-row--mark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §6 (القرار 85): the amount reads «تحويل 20 ديناراً» from formatMoney
  // itself, then the route — «تحويل» is never read twice (ف19).
  // §4 (06-rows «ما لا يُلمس»): the aria line keeps its order and the
  // route's two names stay complete in it.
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
        /* 06-rows §1: the circle 40 filled brand-signal with the white
           arrows-left-right 20, never flipped. With the amounts hidden
           the shape stays and rests gray (--muted). */
        <span
          className={`mds-row-circle mds-row-circle--${hiddenForReader ? 'muted' : 'transfer'}`}
          aria-hidden="true"
        >
          <TransferIcon size={20} />
        </span>
      )}
      <span className="mds-object-row-text">
        {/* 06-rows §1/§3: العنوان واحد — «من الكاش إلى الحساب» على سطر
            واحد داخل SlideName؛ إن طال خفّ طرفه ومشى. */}
        <span className="mds-object-row-title mds-type-body-strong">
          <SlideName>{t('transfer.routeTitle', { from, to })}</SlideName>
        </span>
        {caption ? (
          <span className="mds-object-row-caption mds-type-caption">
            {typeof caption === 'string' ? IsolatedText({ text: caption }) : caption}
          </span>
        ) : null}
      </span>
      <span className="mds-object-row-end">
        <span className="mds-object-row-value mds-type-amount-row">
          {/* Terracotta (role.money-transfer) through the unified
              direction — unsigned (§1 rule 5); the circle and the color
              carry the meaning. */}
          <Money value={value} direction="transfer" fils={filsOf(value)} />
        </span>
        {/* R3 (check 21): the row's date digits isolated LTR. */}
        {time ? <span className="mds-object-row-time mds-type-caption">{IsolatedText({ text: time })}</span> : null}
      </span>
    </button>
  );
}
