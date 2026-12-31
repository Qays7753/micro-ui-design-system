/**
 * Metric — the hero's stack on white (BRIEF 9.3, 23.8 «خارج السطح
 * البطل»).
 *
 * - Order: label 14/20/500 text-secondary → 4 → value display-hero
 *   40/48/500 text-primary tabular −0.01em (cents text-secondary, unit
 *   body-strong on the baseline 4 away) → 8 → diff line (arrow + word in
 *   the STATE color done/problem — with the arrow AND the word) → 12 →
 *   source link caption-strong text-primary.
 * - ONE caption line max under the number (owner decision 2026-11-25):
 *   the single source line IS that line.
 * - «—» keeps the value typography (owner decision 2026-11-25).
 * - Loading: the gray skeleton bar replaces the value — never a zero.
 * - No comparison → no diff line (23.8).
 * - Hidden amounts (batch-2 1.3, 23.22): the component READS the app-owned
 *   context itself — the value element renders exactly «•••• د» (bullets
 *   + the passed unit), carries NO digit and NO real value in the DOM (not
 *   even in aria — the visually-hidden span says «المبلغ مخفي»), and is
 *   tagged data-ds-check="amount-hidden" so ds-hidden-amounts verifies it
 *   on both engines and both views. The diff line stays arrow + word —
 *   the app passes the percent-free node when hidden (23.22 row 2).
 * - ح17 (the addendum §5-ب, A10/Decision 43): a real value change after the
 *   first paint swaps the old number out and the new one in through
 *   useValueSwap — the display value only, never the label or the diff.
 * - ROUND-FIX A1 (R1/2): the value plus its unit never leave the Metric's
 *   box — the shared fit rule (lib/fit-amount) steps the display-hero run
 *   down the type scale by MEASURED width (on the 200% font «1,245.750 د»
 *   stuck 97.8px out of a 294px box at 360; it now reads whole).
 */
import { useRef } from 'react';
import { FIT_LADDERS, useFitAmount } from '../../lib/fit-amount';
import { getMoneyTexts } from '../../i18n/ar';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { amountComparable, useValueSwap } from '../../motion/use-value-swap';
import { usePress } from '../../lib/use-press';
import { isValidElement, type ReactNode } from 'react';
import type { MetricProps } from './Metric.types';
import './Metric.css';

function splitValue(value: string): { whole: string; cents: string } {
  const dot = value.indexOf('.');
  if (dot === -1) return { whole: value, cents: '' };
  return { whole: value.slice(0, dot), cents: value.slice(dot) };
}

export function Metric({
  label,
  size = 'lg',
  value,
  trailing,
  direction,
  debt,
  onDismiss,
  loading = false,
  className,
  id,
  style,
  ref,
  ...rest
}: MetricProps) {
  const { isPressed, pressProps } = usePress({ onPress: () => onDismiss?.() });
  const { hidden: contextHidden } = useAmountVisibility();
  // البند 191: a NODE value (a Money node) owns its own rendering — its
  // meaning's color, its hiding (Money reads the context itself) and its
  // swap; Metric's number machinery (cents split, swap layers, the
  // Metric-side hidden block) applies to the STRING value alone.
  const valueIsNode = isValidElement(value);
  // 23.22 (batch-2 1.3): the metric reads the context itself. Missing
  // values («—») are NOT hidden — they carry no amount to hide.
  const hidden = contextHidden && !valueIsNode && value !== undefined && value !== null && !loading;
  // ح17 (A10): the swap arms only on a real value change after the first
  // paint, with the amount visible and not loading (the hidden round and
  // the skeleton own their own rendering). The old layer paints the
  // PREVIOUS raw string — the comparable only reads the direction.
  const swapRaw = valueIsNode ? null : (value as string | null | undefined);
  const swap = useValueSwap<string | null | undefined>(amountComparable(swapRaw), {
    enabled: !hidden && !loading && !valueIsNode,
    raw: swapRaw,
  });
  const classes = ['mds-metric', className].filter(Boolean).join(' ');

  /* A1: the string value's run (both ح17 layers live inside it) fits the
   * Metric's own box together with the unit; the node value (a Money)
   * carries its own fit. */
  const valueRef = useRef<HTMLSpanElement>(null);
  useFitAmount({
    content: valueRef,
    ladder: FIT_LADDERS.hero,
    unit: (el) => el.parentElement?.querySelector(':scope > .mds-metric-unit') ?? null,
    box: (el) => el.closest('.mds-metric'),
    enabled: !hidden && !loading && !valueIsNode,
  });

  return (
    <div ref={ref} id={id} style={style} className={classes} data-ds-check="metric" {...rest}>
      <span className="mds-metric-label mds-type-label">{label}</span>
      <p className="mds-metric-amount">
        {loading ? (
          <span className="mds-metric-skeleton" aria-busy="true" />
        ) : hidden ? (
          <>
            {/* 23.22: exactly «•••• د» inside ONE element (the gate reads
                the element's own text) — no digit, no real value anywhere
                in the DOM; ds-hidden-amounts verifies this node. */}
            <span
              className={[
                'mds-metric-value mds-metric-value--hero mds-metric-value--hidden',
                size === 'sm' ? 'mds-number-lg' : 'mds-type-display-hero',
              ].join(' ')}
              data-ds-check="amount-hidden"
              aria-hidden="true"
            >
              <bdi dir="ltr">
                <span className="mds-metric-value-whole">{getMoneyTexts().hiddenGlyph}</span>
              </bdi>
              {trailing ? <span className="mds-metric-unit">{trailing}</span> : null}
            </span>
            <span className="mds-visually-hidden">{getMoneyTexts().hidden}</span>
          </>
        ) : valueIsNode ? (
          <>
            {/* البند 191: the node value renders as-is — the host's Money
                carries its own size, color, unit, hiding and swap. */}
            {value}
            {trailing ? <span className="mds-metric-unit">{trailing}</span> : null}
          </>
        ) : (
          <>
            <span
              ref={valueRef}
              className={[
                'mds-metric-value mds-metric-value--hero',
                size === 'sm' ? 'mds-number-lg' : 'mds-type-display-hero',
                swap.n !== null ? 'mds-value-swap' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              {...swap.attrs}
            >
              {swap.n !== null ? (
                <span className="mds-metric-value mds-value-swap-old" key={`o${swap.n}`}>
                  {renderMetricNumber(swap.from)}
                </span>
              ) : null}
              <span className="mds-metric-value mds-value-swap-new" key={`n${swap.n ?? 0}`}>
                {renderMetricNumber(swapRaw)}
              </span>
              {swap.n !== null ? <span className="mds-value-swap-flash" key={`f${swap.n}`} /> : null}
            </span>
            {trailing ? <span className="mds-metric-unit">{trailing}</span> : null}
          </>
        )}
      </p>
      {direction && !loading ? <p className="mds-metric-diff">{direction}</p> : null}
      {debt && !loading ? (
        <button
          type="button"
          className={['mds-metric-source', isPressed ? 'mds-metric-source--pressed' : '']
            .filter(Boolean)
            .join(' ')}
          data-ds-exempt=""
          {...pressProps}
        >
          {debt}
        </button>
      ) : null}
    </div>
  );
}

/**
 * The number shape both ح17 layers share — the isolated digits with the
 * cents (LTR like Money, A1).
 */
function renderMetricNumber(v: string | null | undefined): ReactNode {
  const { whole, cents } = splitValue(v ?? '—');
  return (
    <bdi dir="ltr">
      <span className="mds-metric-value-whole">{whole}</span>
      {cents ? <span className="mds-metric-value-cents">{cents}</span> : null}
    </bdi>
  );
}
