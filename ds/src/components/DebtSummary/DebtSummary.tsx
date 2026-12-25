/**
 * DebtSummary — the head of the debts section (BATCH2-SPECS §2.5).
 *
 * - A Surface with two equal columns 16 apart, NO divider (ق2): each
 *   column is the label («لك» / «عليك»), then 4, the total in Money lg
 *   (no debt word), then 4, the counted parties caption.
 * - Zero is a real zero («0 د»), never «—» (§2.5 item 4).
 * - The uncut guarantee (ق1): a number that cannot fit its column uncut
 *   wraps the grid to two rows — the flex-wrap floor in the CSS keeps
 *   every digit whole at any width.
 * - Hidden amounts: «•••• د»; the counts stay visible (§2.5 item 6).
 * - Screen reader: «لك 45 دينار من عميل واحد. عليك 1,280 دينار من مورد
 *   واحد.» — each column reads its own sentence (§2.5 item 7).
 */
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { t, getMoneyTexts } from '../../i18n/ar';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { formatMoney } from '../../lib/format-money';
import { MoneyInIcon, MoneyOutIcon } from '../../icons';
import { Money } from '../Money/index';
import { Skeleton } from '../Skeleton/index';
import type { DebtSummaryColumn, DebtSummaryProps } from './DebtSummary.types';
import './DebtSummary.css';

function Column({
  label,
  counted,
  value,
  side,
  loading,
  compact,
  colRef,
}: {
  label: string;
  counted: string;
  /** القرار 85 §2.3: forYou = the FILLED green circle 24 (the two
   *  tiles' size, §3) with a green total; againstYou = HOLLOW petrol. */
  side: 'forYou' | 'againstYou';
  value: DebtSummaryColumn['value'];
  loading: boolean;
  compact: boolean;
  colRef: (el: HTMLSpanElement | null) => void;
}) {
  return (
    <span ref={colRef} className="mds-debt-summary-col">
      <span className="mds-debt-summary-label mds-type-label">
        {/* القرار 85 §3: the circle at 24 (البلاطتين) before the label —
            FILLED green for «لك», HOLLOW petrol for «عليك». */}
        <span className={`mds-debt-summary-circle mds-debt-summary-circle--${side === 'forYou' ? 'for-you' : 'against-you'}`} aria-hidden="true">
          {side === 'forYou' ? <MoneyInIcon size={24} /> : <MoneyOutIcon size={24} />}
        </span>
        {label}
      </span>
      {loading ? (
        <Skeleton variant="hero" />
      ) : (
        /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
           the card drops ONE size step (money-lg → money-md) — the digits
           themselves never break (§2.5 ق1). §2.3: the total takes the
           circle's color through the unified direction. */
        <Money value={value} size={compact ? 'md' : 'lg'} direction={side === 'forYou' ? 'in' : 'out'} />
      )}
      {loading ? <Skeleton variant="caption" /> : (
        <span className="mds-debt-summary-count mds-type-caption">{counted}</span>
      )}
    </span>
  );
}

export function DebtSummary({
  forYou,
  againstYou,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: DebtSummaryProps) {
  const loading = state === 'loading';
  // §6 (القرار 85 — البند 192): with the amounts hidden the two tiles'
  // circles keep their shapes but rest gray.
  const { hidden: amountsHidden } = useAmountVisibility();
  const [compact, setCompact] = useState<[boolean, boolean]>([false, false]);
  const colRefs = useRef<(HTMLSpanElement | null)[]>([null, null]);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const key = useRef('');
  const passes = useRef(0);
  const measureRef = useRef<() => void>(() => {});

  // The overflow signal is the COLUMN wider than the CARD: the col's
  // fit-content floor makes it exactly as wide as its number, so a col
  // wider than the card means the number cannot fit (§2.5 ق1). The
  // measurement re-queries the live refs every pass — the captured-node
  // trap that froze the chart-bars re-check (VISUAL-REVIEW-B item 20).
  // Compaction is STICKY between key changes (font or card width): a
  // measure that finds md fitting must not upsize back into an overflow.
  const measure = useCallback(() => {
    const card = rootRef.current;
    if (!card || loading) return;
    const font = getComputedStyle(document.documentElement).fontSize;
    const now = `${font}|${Math.round(card.clientWidth)}`;
    const changed = now !== key.current;
    key.current = now;
    if (changed) {
      passes.current = 0;
      setCompact([false, false]);
      if (passes.current < 4) {
        passes.current += 1;
        requestAnimationFrame(() => measureRef.current());
      }
      return;
    }
    let any = false;
    const next: [boolean, boolean] = [false, false];
    colRefs.current.forEach((col, i) => {
      if (col && col.getBoundingClientRect().width > card.clientWidth + 1) {
        next[i] = true;
        any = true;
      }
    });
    setCompact((prev) => {
      const merged: [boolean, boolean] = [prev[0] || next[0], prev[1] || next[1]];
      return merged[0] === prev[0] && merged[1] === prev[1] ? prev : merged;
    });
    if (any && passes.current < 4) {
      passes.current += 1;
      requestAnimationFrame(() => measureRef.current());
    } else {
      passes.current = 0;
    }
  }, [loading]);
  // The ref assignment lives in an effect (not render) per react-hooks/refs;
  // the rAF and mutation callbacks read the latest measure through it.
  useLayoutEffect(() => {
    measureRef.current = measure;
  }, [measure]);

  useLayoutEffect(() => {
    measure();
    if (typeof MutationObserver === 'undefined') return; // jsdom
    const mo = new MutationObserver(() => measureRef.current());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    return () => mo.disconnect();
  }, [measure]);

  const forYouAria = [
    t('debt.forYou'),
    formatMoney(forYou.value, { texts: getMoneyTexts() }).aria,
    forYou.counted,
  ].join(' ');
  const againstYouAria = [
    t('debt.againstYou'),
    formatMoney(againstYou.value, { texts: getMoneyTexts() }).aria,
    againstYou.counted,
  ].join(' ');

  return (
    <div
      ref={(el) => {
        rootRef.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref && typeof ref === 'object') (ref as { current: HTMLDivElement | null }).current = el;
      }}
      id={id}
      style={style}
      className={['mds-debt-summary', loading ? 'mds-debt-summary--loading' : '',
        /* §6 (القرار 85 — البند 192): hidden amounts — the circles gray
           with them, their shapes intact. */
        amountsHidden ? 'mds-debt-summary--amounts-hidden' : '', className]
        .filter(Boolean)
        .join(' ')}
      role="group"
      aria-label={`${forYouAria}. ${againstYouAria}.`}
      data-ds-check="debt-summary"
      {...rest}
    >
      <Column
        label={t('debt.forYou')}
        counted={forYou.counted}
        value={forYou.value}
        side="forYou"
        loading={loading}
        compact={compact[0]}
        colRef={(el) => { colRefs.current[0] = el; }}
      />
      <Column
        label={t('debt.againstYou')}
        counted={againstYou.counted}
        value={againstYou.value}
        side="againstYou"
        loading={loading}
        compact={compact[1]}
        colRef={(el) => { colRefs.current[1] = el; }}
      />
    </div>
  );
}
