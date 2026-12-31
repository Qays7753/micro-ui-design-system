/**
 * fit-amount — ONE fit rule for every amount (ROUND-FIX section 7, agent 2,
 * task A1; findings R1/2 Metric, R2/2 AmountField, R3/1 HeroSurface).
 *
 * The defect: a number that is wider than its box was cut — on the big
 * font (200%) the first digits left the card (Metric «1,245.750» stuck
 * 97.8px out of a 294px box at 360), the typed amount hid its last digit
 * (AmountField scrolled 183px) and the hero lost the start of
 * «1,250,000.125 د» (109.7px out). The old step-downs counted CHARACTERS;
 * the review asked for the WIDTH (R1/2, R2/2, R3/1) and decision D10 makes
 * every amount fully readable at 360 and 200%.
 *
 * The rule, shared by every component that shows an amount:
 * - A LADDER of type tokens, largest first. Step 0 is the component's own
 *   size; every next step is a smaller token of the same scale.
 * - The component's CSS already steps down on its own terms (Money's
 *   «above 7 خانات» rule, HeroSurface's «longer than 9 characters»,
 *   AmountField's «past 13 characters», the tile's narrow-screen rule).
 *   That CSS size is the FLOOR: the fit never goes above it, only further
 *   down — so every approved step-down rule keeps its exact effect.
 * - The fit is applied through two custom properties, `--mds-fit-size` and
 *   `--mds-fit-line`, set on the element and holding token names (never a
 *   raw value). Each component reads them with its own token as the
 *   fallback — its own type size token when the property is absent.
 * - The width of a digit run scales linearly with its font size (tabular
 *   digits, em tracking); the unit «د» and the gaps do not. One measurement
 *   gives the proportion, `pickFitStep` picks the largest step that fits.
 *
 * No layout here: this module is pure and unit-tested (fit-amount.test.ts);
 * the measuring hook is use-fit-amount.ts.
 */

/** One ladder step: the token names of a type size and its line height. */
export type FitStep = Readonly<{ size: string; line: string }>;

/** The two properties the fit writes (token names, see the module note). */
export const FIT_SIZE_VAR = '--mds-fit-size';
export const FIT_LINE_VAR = '--mds-fit-line';

/* Written out per token (not built from a template): the token-flow gate
   reads every var() name from the source and must find each one whole. */
const STEPS = {
  'display-profit': { size: 'var(--mds-type-display-profit-size)', line: 'var(--mds-type-display-profit-line)' },
  'display-hero': { size: 'var(--mds-type-display-hero-size)', line: 'var(--mds-type-display-hero-line)' },
  'title-screen': { size: 'var(--mds-type-title-screen-size)', line: 'var(--mds-type-title-screen-line)' },
  'amount-input': { size: 'var(--mds-type-amount-input-size)', line: 'var(--mds-type-amount-input-line)' },
  'number-lg': { size: 'var(--mds-type-number-lg-size)', line: 'var(--mds-type-number-lg-line)' },
  'title-section': { size: 'var(--mds-type-title-section-size)', line: 'var(--mds-type-title-section-line)' },
  'title-card': { size: 'var(--mds-type-title-card-size)', line: 'var(--mds-type-title-card-line)' },
  'amount-row': { size: 'var(--mds-type-amount-row-size)', line: 'var(--mds-type-amount-row-line)' },
  'label-strong': { size: 'var(--mds-type-label-strong-size)', line: 'var(--mds-type-label-strong-line)' },
  'caption-strong': { size: 'var(--mds-type-caption-strong-size)', line: 'var(--mds-type-caption-strong-line)' },
} as const satisfies Record<string, FitStep>;

const step = (name: keyof typeof STEPS): FitStep => STEPS[name];

/**
 * The ladders — every step is a type token of BRIEF 5.3, in descending
 * order. The smallest step of each ladder is still a readable body size
 * on its own (13 or 14); on the big font it doubles with everything else.
 */
export const FIT_LADDERS = {
  /** display-hero numbers: Metric (size lg), HeroSurface's value. */
  hero: [step('display-hero'), step('number-lg'), step('title-section'), step('title-card'), step('amount-row'), step('label-strong')],
  /** 4-dashboard §4.1 (ROUND-FIX د2): the profit card's 44 number (HeroSurface `split`). */
  profit: [step('display-profit'), step('display-hero'), step('number-lg'), step('title-section'), step('title-card'), step('amount-row'), step('label-strong')],
  /** amount-input digits: the AmountField input. */
  input: [step('amount-input'), step('number-lg'), step('title-section'), step('title-card'), step('amount-row'), step('label-strong')],
  /** Money size lg (number-lg). */
  lg: [step('number-lg'), step('title-section'), step('title-card'), step('amount-row'), step('label-strong'), step('caption-strong')],
  /** Money size md (amount-row). */
  md: [step('amount-row'), step('label-strong'), step('caption-strong')],
  /** Money size hero (display-hero). */
  moneyHero: [step('display-hero'), step('number-lg'), step('title-section'), step('title-card'), step('amount-row'), step('label-strong')],
  /** Money size title (title-screen 28 — the balance head's total, item 272). */
  title: [step('title-screen'), step('title-section'), step('title-card'), step('amount-row'), step('label-strong')],
  /** Money size section (title-section) — the hero's «دخل وخرج» amounts. */
  section: [step('title-section'), step('title-card'), step('amount-row'), step('label-strong'), step('caption-strong')],
} as const;

/** Slack in px: sub-pixel rounding on the two engines must not flip a step. */
export const FIT_SLACK = 0.5;

/**
 * Pick the ladder step for a measured run.
 *
 * @param measuredWidth  the run's width in px at `measuredSize` (unit and
 *                       gaps included when they are part of `fixed`)
 * @param measuredSize   the font size in px the width was measured at
 * @param fixed          the part of the width that does NOT scale with the
 *                       number's size (the unit «د» and the gaps), in px
 * @param sizes          each ladder step's font size in px, largest first
 * @param available      the width in px the run may take
 * @param fallback       'last' (a run inside its own fixed box — a card, a
 *                       field): when nothing fits, the smallest step, as
 *                       readable as the box allows. 'floor' (a run inside
 *                       another component's row): when nothing fits, the box
 *                       is the defect, not the amount — it keeps the CSS
 *                       size instead of shrinking for nothing.
 * @returns the index of the largest step that fits and is not above the
 *          measured (CSS floor) size.
 */
export function pickFitStep(
  measuredWidth: number,
  measuredSize: number,
  fixed: number,
  sizes: readonly number[],
  available: number,
  fallback: 'last' | 'floor' = 'last',
): number {
  // The scaling part in em: (width − fixed) / size.
  const em = measuredSize > 0 ? Math.max(0, (measuredWidth - fixed) / measuredSize) : 0;
  const fixedPx = Math.max(0, Math.min(fixed, measuredWidth));
  let first = -1;
  let last = 0;
  for (let i = 0; i < sizes.length; i += 1) {
    const s = sizes[i];
    if (!(s > 0) || s > measuredSize + FIT_SLACK) continue; // never above the CSS floor
    if (first === -1) first = i;
    last = i;
    if (em * s + fixedPx <= available + FIT_SLACK) return i;
  }
  return fallback === 'floor' && first !== -1 ? first : last;
}

/**
 * Resolve a ladder's token sizes to px from an element's computed style.
 * Token sizes are rem (tokens.css: 16px = 1rem); a px token passes through.
 * An unresolvable step yields NaN and is skipped by pickFitStep.
 */
export function ladderPx(ladder: readonly FitStep[], el: HTMLElement): number[] {
  const cs = getComputedStyle(el);
  const root = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return ladder.map((s) => {
    const raw = cs.getPropertyValue(s.size.slice(4, -1)).trim();
    const n = parseFloat(raw);
    if (!Number.isFinite(n)) return NaN;
    if (raw.endsWith('rem')) return n * root;
    return n;
  });
}
