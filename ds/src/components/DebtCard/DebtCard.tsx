/**
 * DebtCard — one buy/sell debt (BATCH2-SPECS §2.4).
 *
 * - First row: the party's EntityMark 44 → 12 → name body-strong with the
 *   «لك · يستحق 30/11/2026» caption; at the row's end the remaining
 *   amount in Money's debt form («لك 45 د»).
 * - Then 12 → PaymentProgress (paid/total), then 12 → the ONE compact
 *   secondary «سجّل دفعة» button (ق1: at most one button — hidden when
 *   the debt is settled).
 * - Overdue (due date before today, passed by the app as tone="overdue"):
 *   the «متأخر» waiting badge under the amount (ق3). Settled: the
 *   «سُدّد» done badge, no button.
 * - Hidden amounts: the remaining AND PaymentProgress hide (§2.4 item 6).
 * - Screen reader: «سلمى الحوراني، لك 45 دينار، يستحق 30/11/2026، دُفع
 *   35 من 80» (§2.4 item 7); the button's accessible name carries the
 *   party («سجّل دفعة، سلمى الحوراني»).
 * - The word «قرض» never appears (ق2) — Micro has no loans.
 */
import { t, getMoneyTexts } from '../../i18n/ar';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { IsolatedText } from '../../lib/isolate';
import { usePress } from '../../lib/use-press';
import { formatMoney } from '../../lib/format-money';
import { MoneyInIcon, MoneyOutIcon } from '../../icons';
import { EntityMark } from '../EntityMark/index';
import { Money } from '../Money/index';
import { PaymentProgress } from '../PaymentProgress/index';
import { Skeleton } from '../Skeleton/index';
import { StatusBadge } from '../StatusBadge/index';
import { rowMotionAnimationEnd, rowMotionAttrs, useRowLandedEnd } from '../../motion/row-motion';
import type { DebtCardProps } from './DebtCard.types';
import './DebtCard.css';

export function DebtCard({
  label,
  value,
  debt,
  caption,
  paid,
  total,
  tone,
  markTone,
  mark = true,
  action,
  onPress,
  state = 'idle',
  landed,
  onLandedEnd,
  presence,
  onPresenceEnd,
  className,
  id,
  style,
  ref,
  ...rest
}: DebtCardProps) {
  const { hidden: contextHidden } = useAmountVisibility();
  const loading = state === 'loading';
  const { isPressed, pressProps } = usePress({ onPress, disabled: loading });
  // ح26 (A10): the ladder's landing light (the addendum §2.2) — the
  // timer owns onLandedEnd at hold+fade exactly (ق1).
  useRowLandedEnd(landed, onLandedEnd);

  const debtFlow = debt === 'owed-to-you' ? 'forYou' : 'againstYou';
  // القرار 85 §2.3: the debt side IS the meaning — لك = in (green),
  // عليك = out (petrol); the circle beside the amount carries it.
  const debtDirection = debt === 'owed-to-you' ? 'in' : 'out';

  if (loading) {
    return (
      <div className="mds-debt-card mds-debt-card--loading" aria-busy="true" id={id} style={style} ref={ref as React.Ref<HTMLDivElement>}>
        <span className="mds-debt-card-head">
          <EntityMark><Skeleton variant="mark" /></EntityMark>
          <span className="mds-debt-card-id">
            <Skeleton variant="body" />
            <Skeleton variant="caption" />
          </span>
          <span className="mds-debt-card-end"><Skeleton variant="caption" /></span>
        </span>
      </div>
    );
  }

  const ariaLabel = [
    label,
    formatMoney(value, { debt: debtFlow, texts: getMoneyTexts() }).aria,
    caption,
    paid !== undefined && total !== undefined
      ? t('sr.debtProgress', {
        paid: formatMoney(paid, { texts: getMoneyTexts() }).aria,
        total: formatMoney(total, { texts: getMoneyTexts() }).aria,
      })
      : '',
    tone === 'overdue' ? t('debt.overdue') : '',
    tone === 'done' ? t('debt.settled') : '',
  ]
    .filter(Boolean)
    .join(t('sr.listSeparator'));

  const classes = [
    'mds-card-shell',
    'mds-debt-card',
    isPressed ? 'mds-card-shell--pressed' : '',
    /* §6 (القرار 85 — البند 192): hidden amounts — the debt circle
       grays with them, its shape intact. */
    contextHidden ? 'mds-debt-card--amounts-hidden' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      type="button"
      id={id}
      style={style}
      className={classes}
      aria-label={ariaLabel}
      data-ds-check="debt-card"
      {...rowMotionAttrs({ id, landed, presence })}
      onAnimationEnd={rowMotionAnimationEnd(onPresenceEnd)}
      {...pressProps}
      {...rest}
    >
      <span className="mds-debt-card-head">
        {/* A7 (`mark`†): `false` hides the party's mark — the default keeps
            it exactly (C5's operational opt-out for the host). */}
        {mark ? <EntityMark tone={markTone} value={label} /> : null}
        <span className="mds-debt-card-id">
          {/* §8-2 (القرار 85): the long name breaks to TWO lines through
              the SHARED .mds-clamp-2 (base.css — the one owner; the
              MovementRow/BalanceRow/LedgerRow family pattern). */}
          <span className="mds-type-body-strong mds-clamp-2">{label}</span>
          {/* R3 (check 21): the due line («يستحق 30/11/2026») — the date
              isolated, the word outside. */}
          {caption ? (
            <span className="mds-type-caption">{typeof caption === 'string' ? IsolatedText({ text: caption }) : caption}</span>
          ) : null}
        </span>
        <span className="mds-debt-card-end">
          <span className="mds-type-amount-row mds-debt-card-value">
            {/* القرار 85 §2.3/§3: the debt circle at 28 beside the
                amount — FILLED green for «لك», HOLLOW petrol for
                «عليك» — and the amount takes its color through the
                unified direction. */}
            <span className={`mds-debt-card-circle mds-debt-card-circle--${debtDirection}`} aria-hidden="true">
              {debtDirection === 'in' ? <MoneyInIcon /> : <MoneyOutIcon />}
            </span>
            <Money value={value} debt={debtFlow} direction={debtDirection} />
          </span>
          {tone === 'overdue' ? (
            <StatusBadge tone="waiting" label={t('debt.overdue')} />
          ) : null}
          {tone === 'done' ? (
            <StatusBadge tone="done" label={t('debt.settled')} />
          ) : null}
        </span>
      </span>
      {!contextHidden && paid !== undefined && total !== undefined && tone !== 'done' ? (
        <span className="mds-debt-card-progress">
          <PaymentProgress value={paid} total={total} direction={debtDirection} />
        </span>
      ) : null}
      {tone !== 'done' && action ? <span className="mds-debt-card-action">{action}</span> : null}
    </button>
  );
}
