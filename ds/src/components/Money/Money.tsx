/**
 * Money — the amount display (BRIEF section 8, 9.3, 23.22).
 *
 * - The digits and the sign sit inside a LTR isolation (<bdi dir="ltr">); the
 *   unit «د» follows the number with the token unit gap, and the amount
 *   never wraps (white-space: nowrap).
 * - Signs: in «+», out «−» (U+2212), transfer none; the sign carries the
 *   number's own color — an outgoing amount is NOT red (BRIEF 8).
 * - Hidden amounts come from the app-owned context, never a prop (23.22):
 *   the component renders exactly «•••• د» (no sign, no fils, debt word
 *   kept) and keeps every digit out of the DOM — not even the screen-reader
 *   text carries the real value.
 * - The screen reader gets the amount in full words («سالب 35 دينار») from
 *   lib/format-money; the visual part is aria-hidden.
 * - ح17 (the addendum §5-ب, A10/Decision 43): when the value changes after
 *   the first paint with the amounts visible, the old number fades out and
 *   the new one slides in through useValueSwap — two real values only,
 *   never a count-up; the new width owns the layout from the first frame.
 * - No raw values: fonts, sizes, gaps and colors all come from tokens.css.
 */
import { useEffect } from 'react';
import { getMoneyTexts, t } from '../../i18n/ar';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { formatMoney, type MoneyInput, type MoneyResult } from '../../lib/format-money';
import { normalizeAmount } from '../../lib/normalize-amount';
import { useValueSwap } from '../../motion/use-value-swap';
import type { ReactNode } from 'react';
import type { MoneyProps } from './Money.types';
import './Money.css';

export function Money({
  value,
  flow,
  debt,
  mode,
  trimZeros = false,
  direction = 'none',
  muted = false,
  unknown = false,
  size = 'md',
  state = 'idle',
  disabled = false,
  className,
  id,
  style,
  ref,
  ...rest
}: MoneyProps) {
  const { hidden: contextHidden } = useAmountVisibility();
  const hidden = contextHidden && value !== null && value !== undefined;

  // §3.1 ن-خ13's constraint: with in/out the value must be ≥ 0 — a
  // negative with a direction renders WITHOUT it (the value's own
  // sign) and warns in development.
  const negativeInput =
    typeof value === 'number' ? value < 0
    : typeof value === 'string' ? value.trim().startsWith('-') || value.trim().startsWith('−')
    : false;
  let effectiveDirection = direction;
  if (direction !== 'none' && (negativeInput || hidden)) {
    if (negativeInput && process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console -- the spec's own dev warning (§3.1)
      console.warn('Money: a negative value with direction renders without it (spec 3.1: the value must be >= 0).');
    }
    effectiveDirection = 'none';
  }

  // direction (manage, §3.1) and flow (brief) are the same axis —
  // manage's newer name wins when both are passed.
  const flowForFormat =
    effectiveDirection === 'in' ? 'in' : effectiveDirection === 'out' ? 'out' : flow;

  const result = formatMoney(value, { flow: flowForFormat, debt, hidden, mode, trimZeros, texts: getMoneyTexts() });

  // ح17 (A10): the swap trigger is a real value change after the first
  // paint WITH the amounts visible — the hidden crossfade (23.22) and the
  // loading skeleton own their own rounds and never re-arm the swap. The
  // old layer paints the PREVIOUS raw value (a formatted string stays
  // formatted; the comparable only reads the direction).
  const swap = useValueSwap<MoneyInput>(swapComparable(value), {
    enabled: !hidden && state !== 'loading',
    raw: value,
  });
  const classes = [
    'mds-money',
    `mds-money--${size}`,
    size === 'lg' ? 'mds-number-lg' : '',
    effectiveDirection === 'in' ? 'mds-money--in' : '',
    muted ? 'mds-money--muted' : '',
    unknown ? 'mds-money--unknown' : '',
    disabled ? 'mds-money--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §3.1 ق2: direction="in" never reads on the hero's brand-anchor —
  // the green is ignored there (warned once in development).
  useEffect(() => {
    if (effectiveDirection !== 'in' || !ref || typeof ref === 'function') return;
    const host = (ref as { current?: HTMLElement | null }).current;
    if (host?.closest('.mds-hero-surface') && process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console -- the spec's own dev warning (§3.1 ق2)
      console.warn('Money: direction=in is ignored on HeroSurface - the green does not read on brand-anchor (spec 3.1, criterion 2).');
    }
  }, [effectiveDirection, ref]);

  if (state === 'loading') {
    // BRIEF 8: a loading amount is a skeleton, never a zero. Busy, silent.
    return (
      <span ref={ref} id={id} style={style} className={classes} aria-busy="true" data-ds-check="money" {...rest}>
        <span className="mds-money-skeleton" aria-hidden="true" />
      </span>
    );
  }

  // ح17 (A10): the visual layers — idle is one plain layer; a swap paints
  // the old value (absolute, aria-hidden through the container) under the
  // flash and slides the new one in. The old layer renders the SAME visual
  // markup with the previous value (formatMoney owns the shape).
  const renderVisual = (v: MoneyInput): ReactNode => {
    const r = v === value ? result : formatMoney(v, { flow: flowForFormat, debt, hidden, mode, trimZeros, texts: getMoneyTexts() });
    return renderMoneyVisual(r, { hidden, unknown });
  };

  return (
    <span ref={ref} id={id} style={style} className={classes} data-ds-check="money" {...rest}>
      {/* key remounts the visual part on every shown/hidden swap so the
          quick cross-fade of 23.22 replays (outgoing fades, incoming draws) —
          and a value swap rides the SAME container (mds-value-swap). */}
      <span
        className={['mds-money-visual', swap.n !== null ? 'mds-value-swap' : ''].filter(Boolean).join(' ')}
        key={hidden ? 'hidden' : 'shown'}
        aria-hidden="true"
        {...swap.attrs}
      >
        {swap.n !== null ? (
          <span className="mds-money-visual mds-value-swap__old" key={`o${swap.n}`}>
            {renderVisual(swap.from ?? null)}
          </span>
        ) : null}
        <span className="mds-money-visual mds-value-swap__new" key={`n${swap.n ?? 0}`}>
          {renderVisual(value)}
        </span>
        {swap.n !== null ? <span className="mds-value-swap__flash" key={`f${swap.n}`} /> : null}
      </span>
      <span className="mds-visually-hidden">{hidden || !unknown ? result.aria : t('l.unknown_balance')}</span>
    </span>
  );
}

/**
 * ح17 (A10): the comparable for the swap's direction — a number as is, a
 * western-digit string through normalizeAmount (Arabic-Indic digits and
 * the «٫» decimal included), null when nothing numeric reads (missing and
 * unknown render their own states and never count a change up/down).
 */
function swapComparable(v: MoneyInput): number | null | undefined {
  if (typeof v === 'number') return v;
  if (typeof v === 'string') {
    const western = normalizeAmount(v);
    if (western === '') return null;
    const n = Number(western);
    return Number.isFinite(n) ? n : null;
  }
  return v;
}

/**
 * The visual shape both ح17 layers share: debt word, then the unknown
 * sentence / the missing glyph / the isolated digits and the unit —
 * exactly the pre-swap markup (the priority order of §3.1 ن-خ15 kept).
 */
function renderMoneyVisual(r: MoneyResult, o: { hidden: boolean; unknown?: boolean }): ReactNode {
  return (
    <>
      {r.debtWord ? <span className="mds-money-debt">{r.debtWord}</span> : null}
      {/* §3.1 ن-خ15: unknown beats the missing «—» (priority 2 > 3),
          hidden still beats everything (priority 1). */}
      {!o.hidden && o.unknown ? (
        <span className="mds-money-unknown-text">{t('l.unknown_balance')}</span>
      ) : r.missing ? (
        <span className="mds-money-missing">{getMoneyTexts().missingGlyph}</span>
      ) : (
        <>
          <bdi className="mds-money-value" dir="ltr">
            {r.hidden ? (
              getMoneyTexts().hiddenGlyph
            ) : (
              <>
                <span className="mds-money-integer">
                  {r.sign}
                  {r.int}
                </span>
                {r.frac ? <span className="mds-money-fraction">{r.frac}</span> : null}
              </>
            )}
          </bdi>
          <span className="mds-money-unit">{r.unit}</span>
        </>
      )}
    </>
  );
}
