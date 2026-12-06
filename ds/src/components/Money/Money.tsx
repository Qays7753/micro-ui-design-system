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
 * - No raw values: fonts, sizes, gaps and colors all come from tokens.css.
 */
import { useEffect } from 'react';
import { getMoneyTexts, t } from '../../i18n/ar';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { formatMoney } from '../../lib/format-money';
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

  return (
    <span ref={ref} id={id} style={style} className={classes} data-ds-check="money" {...rest}>
      {/* key remounts the visual part on every shown/hidden swap so the
          quick cross-fade of 23.22 replays (outgoing fades, incoming draws). */}
      <span className="mds-money-visual" key={hidden ? 'hidden' : 'shown'} aria-hidden="true">
        {result.debtWord ? <span className="mds-money-debt">{result.debtWord}</span> : null}
        {/* §3.1 ن-خ15: unknown beats the missing «—» (priority 2 > 3),
            hidden still beats everything (priority 1). */}
        {!hidden && unknown ? (
          <span className="mds-money-unknown-text">{t('l.unknown_balance')}</span>
        ) : result.missing ? (
          <span className="mds-money-missing">{getMoneyTexts().missingGlyph}</span>
        ) : (
          <>
            <bdi className="mds-money-value" dir="ltr">
              {result.hidden ? (
                getMoneyTexts().hiddenGlyph
              ) : (
                <>
                  <span className="mds-money-integer">
                    {result.sign}
                    {result.int}
                  </span>
                  {result.frac ? <span className="mds-money-fraction">{result.frac}</span> : null}
                </>
              )}
            </bdi>
            <span className="mds-money-unit">{result.unit}</span>
          </>
        )}
      </span>
      <span className="mds-visually-hidden">{hidden || !unknown ? result.aria : t('l.unknown_balance')}</span>
    </span>
  );
}
