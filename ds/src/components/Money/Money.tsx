/**
 * Money — the amount display (BRIEF section 8, 9.3, 23.22).
 *
 * - The digits and the sign sit inside a LTR isolation (<bdi dir="ltr">); the
 *   unit «د» follows the number with the token unit gap, and the amount
 *   never wraps (white-space: nowrap).
 * - Signs (القرار 85 §1 rule 5): ONE sign in all of manage — «−» (U+2212)
 *   — and it means BELOW ZERO alone; directions render unsigned magnitudes
 *   and the circle/color carry the meaning. Below zero renders red; a
 *   known zero stays ordinary everywhere (§2.2).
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
import { useCallback, useEffect, useRef } from 'react';
import { FIT_LADDERS, useFitAmount } from '../../lib/fit-amount';
import { getMoneyTexts, t } from '../../i18n/ar';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { formatMoney, type MoneyDirection, type MoneyInput, type MoneyResult } from '../../lib/format-money';
import { amountComparable, useValueSwap } from '../../motion/use-value-swap';
import type { ReactNode } from 'react';
import type { MoneyProps } from './Money.types';
import './Money.css';

export function Money({
  value,
  flow,
  debt,
  srDebt,
  direction = 'none',
  muted = false,
  unknown = false,
  size = 'md',
  unit = 'shown',
  fils = 'default',
  whole = false,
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


  // The ≥ 0 constraint (القرار 85 keeps it): a negative value with a
  // direction renders BELOW-ZERO red without it and warns in development.
  const negativeInput =
    typeof value === 'number' ? value < 0
    : typeof value === 'string' ? value.trim().startsWith('-') || value.trim().startsWith('−')
    : false;
  let effectiveDirection: 'none' | MoneyDirection =
    direction !== 'none' ? direction : flow ?? 'none';
  if (effectiveDirection !== 'none' && (negativeInput || hidden)) {
    if (negativeInput && process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console -- the spec's own dev warning
      console.warn('Money: a negative value with direction renders below-zero red without it (decision 85: the value must be >= 0).');
    }
    effectiveDirection = 'none';
  }

  // القرار 85 توضيح 2: `direction` is the unified name and `flow` its old
  // alias with the SAME new behavior (the color included) — direction wins
  // when both are passed.
  const dirForFormat: MoneyDirection | undefined =
    effectiveDirection !== 'none' ? effectiveDirection : undefined;

  const result = formatMoney(value, { direction: dirForFormat, debt, hidden, whole, texts: getMoneyTexts() });

  /* ROUND-FIX A1 (R1/2, R2/2, R3/1 — D10: every amount fully readable at
   * 360 and 200%): the shared fit rule (lib/fit-amount). The root is the
   * run; its own box decides in other components' rows (parent edges, the
   * nearest clipping ancestor, the viewport). The CSS floor is the §8-1
   * step-down below (more than 7 خانات → one step): the fit only goes
   * further down, never back up. The inherit size is exempt like the
   * step-down — the tile's band owns its fit (القرار 88 §6). The root also
   * carries the caller's ref (React 19 ref-as-prop), so both are served. */
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const setRoot = useCallback((node: HTMLSpanElement | null) => {
    rootRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  }, [ref]);
  const fitLadder =
    size === 'hero' ? FIT_LADDERS.moneyHero : size === 'title' ? FIT_LADDERS.title : size === 'section' ? FIT_LADDERS.section : size === 'lg' ? FIT_LADDERS.lg : FIT_LADDERS.md;
  useFitAmount({
    content: rootRef,
    ladder: fitLadder,
    enabled: size !== 'inherit' && state !== 'loading' && !result.missing,
    // A host row may shrink the root below its run (`min-width: 0` on a
    // flex item — the lab's rows do): the root's rect then says "fits"
    // while the visual sticks out of it (money-hero at 200%: root 328,
    // run 362). The visual is the extent that is measured.
    measure: (el) => el.querySelector<HTMLElement>('.mds-money-visual'),
    // Everything inside the run scales with the digits except the token
    // gap between them and «د» (a fixed px token).
    fixed: (el) => {
      const visual = el.querySelector<HTMLElement>('.mds-money-visual');
      return visual ? parseFloat(getComputedStyle(visual).columnGap) || 0 : 0;
    },
  });
  // §6 (القرار 85): the reader may carry the debt word the visual omits.
  const srAria = srDebt
    ? formatMoney(value, { debt: srDebt, hidden, whole, texts: getMoneyTexts() }).aria
    : result.aria;
  // §2.2: a KNOWN zero renders ordinary in every case («صفر معروف عادي،
  // في كل مكان») — the direction classes never paint a zero. R3/2
  // (ROUND-FIX B4): zero means dinars AND fils together — «0.450» is an
  // amount under one dinar and keeps its direction colour (it used to
  // read as zero because its dinars part starts with 0).
  const zero =
    !result.missing && !result.hidden && result.sign === '' && result.int === '0' && /^\.?0*$/.test(result.frac);
  // §8 fix 1: a number above 7 خانات (the displayed integer with its
  // separators + the fils) shrinks ONE step so it never leaves its tile —
  // lg 28 → 22, hero 40 → 28 (the hidden bullets and «—» never shrink).
  // القرار 88 §6: size="inherit" NEVER auto-shrinks — the money tile's
  // BAND owns the fit (the row's one size by the longest amount, §2 of
  // the tiles spec), so an in-tile step-down would fight the band.
  const longNumber =
    size !== 'inherit' && !result.missing && !result.hidden && (result.int + result.frac).length > 7;

  // ح17 (A10): the swap trigger is a real value change after the first
  // paint WITH the amounts visible — the hidden crossfade (23.22) and the
  // loading skeleton own their own rounds and never re-arm the swap. The
  // old layer paints the PREVIOUS raw value (a formatted string stays
  // formatted; the comparable only reads the direction).
  const swap = useValueSwap<MoneyInput>(amountComparable(value), {
    enabled: !hidden && state !== 'loading',
    raw: value,
  });
  const classes = [
    'mds-money',
    `mds-money--${size}`,
    size === 'lg' ? 'mds-number-lg' : '',
    // The meaning's color (§7) — dropped for a known zero, for hidden
    // amounts («يختفي كل لون», §6) and for the below-zero red that
    // needs no direction (its «−» is the one sign in all of manage).
    effectiveDirection === 'in' && !zero ? 'mds-money--in' : '',
    effectiveDirection === 'out' && !zero ? 'mds-money--out' : '',
    effectiveDirection === 'transfer' && !zero ? 'mds-money--transfer' : '',
    effectiveDirection === 'loss' && !zero ? 'mds-money--loss' : '',
    result.sign === '−' ? 'mds-money--below' : '',
    hidden ? 'mds-money--hidden' : '',
    /* القرار 88 (بطاقات المال §6): the small fils ride their own class —
     * CSS owns the 68%/500/0.9 and the one-color rest (§5's ordinary
     * text-secondary steps aside; «جزء من المبلغ»). */
    fils === 'small' ? 'mds-money--fils-small' : '',
    /* 276/6 (السوق، ROUND-FIX ب1): the unit «د» at 0.6em of the amount
       (the market's big price) — type.money-unit-small-size. */
    unit === 'small' ? 'mds-money--unit-small' : '',
    /* §8-1: the step-down rides EVERY size now — md 16→14 (label-strong)
       joins lg 28→22 and hero 40→28: «1,472.000 د» never leaves its tile
       nor drops below the name (the §8-2 200% row measurement). */
    longNumber ? 'mds-money--shrunk' : '',
    muted ? 'mds-money--muted' : '',
    unknown ? 'mds-money--unknown' : '',
    disabled ? 'mds-money--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // §2.6 (القرار 85): on the dark card the number is ALWAYS white —
  // no green, no red, no petrol reads on the anchor; the loss and the
  // below-zero states speak through their badges, never the digits.
  // Warned once in development for every direction.
  useEffect(() => {
    if (effectiveDirection === 'none' || !ref || typeof ref === 'function') return;
    const host = (ref as { current?: HTMLElement | null }).current;
    if (host?.closest('.mds-hero-surface') && process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console -- the spec's own dev warning
      console.warn('Money: a direction color never reads on HeroSurface - the number is always white there (decision 85, section 2.6).');
    }
  }, [effectiveDirection, ref]);

  if (state === 'loading') {
    // BRIEF 8: a loading amount is a skeleton, never a zero. Busy, silent.
    return (
      <span ref={setRoot} id={id} style={style} className={classes} aria-busy="true" data-ds-check="money" {...rest}>
        <span className="mds-money-skeleton" aria-hidden="true" />
      </span>
    );
  }

  // القرار 88 (M05): the tile band's own word — «غير معروف» alone; the
  // MANAGE sentence (ن-خ15) stays with the rows and labels.
  const unknownKey = unknown === 'short' ? 'l.unknown_balance_short' : 'l.unknown_balance';

  // ح17 (A10): the visual layers — idle is one plain layer; a swap paints
  // the old value (absolute, aria-hidden through the container) under the
  // flash and slides the new one in. The old layer renders the SAME visual
  // markup with the previous value (formatMoney owns the shape).
  const renderVisual = (v: MoneyInput): ReactNode => {
    const r = v === value ? result : formatMoney(v, { direction: dirForFormat, debt, hidden, whole, texts: getMoneyTexts() });
    return renderMoneyVisual(r, { hidden, unknown, unknownKey, unitShown: unit !== 'none' });
  };

  return (
    <span ref={setRoot} id={id} style={style} className={classes} data-ds-check="money" {...rest}>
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
          <span className="mds-money-visual mds-value-swap-old" key={`o${swap.n}`}>
            {renderVisual(swap.from ?? null)}
          </span>
        ) : null}
        <span className="mds-money-visual mds-value-swap-new" key={`n${swap.n ?? 0}`}>
          {renderVisual(value)}
        </span>
        {swap.n !== null ? <span className="mds-value-swap-flash" key={`f${swap.n}`} /> : null}
      </span>
      <span className="mds-visually-hidden">{hidden || !unknown ? srAria : t(unknownKey)}</span>
    </span>
  );
}

/**
 * The visual shape both ح17 layers share: debt word, then the unknown
 * sentence / the missing glyph / the isolated digits and the unit —
 * exactly the pre-swap markup (the priority order of §3.1 ن-خ15 kept).
 * البند 191: unitShown=false drops the «د» span in every state (the
 * day-header form — the reader keeps the full words).
 */
function renderMoneyVisual(r: MoneyResult, o: { hidden: boolean; unknown?: boolean | 'short'; unknownKey?: 'l.unknown_balance' | 'l.unknown_balance_short'; unitShown?: boolean }): ReactNode {
  const unitShown = o.unitShown !== false;
  return (
    <>
      {r.debtWord ? <span className="mds-money-debt">{r.debtWord}</span> : null}
      {/* §3.1 ن-خ15: unknown beats the missing «—» (priority 2 > 3),
          hidden still beats everything (priority 1). The tile band's own
          'short' word rides the same slot (القرار 88 M05). */}
      {!o.hidden && o.unknown ? (
        <span className="mds-money-unknown-text">{t(o.unknownKey ?? 'l.unknown_balance')}</span>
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
          {unitShown ? <span className="mds-money-unit">{r.unit}</span> : null}
        </>
      )}
    </>
  );
}
