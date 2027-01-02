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
export type FitStep = Readonly<{
    size: string;
    line: string;
}>;
/** The two properties the fit writes (token names, see the module note). */
export declare const FIT_SIZE_VAR = "--mds-fit-size";
export declare const FIT_LINE_VAR = "--mds-fit-line";
/**
 * The ladders — every step is a type token of BRIEF 5.3, in descending
 * order. The smallest step of each ladder is still a readable body size
 * on its own (13 or 14); on the big font it doubles with everything else.
 */
export declare const FIT_LADDERS: {
    /** display-hero numbers: Metric (size lg), HeroSurface's value. */
    readonly hero: readonly [Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>];
    /** 4-dashboard §4.1 (ROUND-FIX د2): the profit card's 44 number (HeroSurface `split`). */
    readonly profit: readonly [Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>];
    /** amount-input digits: the AmountField input. */
    readonly input: readonly [Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>];
    /** Money size lg (number-lg). */
    readonly lg: readonly [Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>];
    /** Money size md (amount-row). */
    readonly md: readonly [Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>];
    /** Money size hero (display-hero). */
    readonly moneyHero: readonly [Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>];
    /** Money size title (title-screen 28 — the balance head's total, item 272). */
    readonly title: readonly [Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>];
    /** Money size section (title-section) — the hero's «دخل وخرج» amounts. */
    readonly section: readonly [Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>, Readonly<{
        size: string;
        line: string;
    }>];
};
/** Slack in px: sub-pixel rounding on the two engines must not flip a step. */
export declare const FIT_SLACK = 0.5;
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
export declare function pickFitStep(measuredWidth: number, measuredSize: number, fixed: number, sizes: readonly number[], available: number, fallback?: 'last' | 'floor'): number;
/**
 * Resolve a ladder's token sizes to px from an element's computed style.
 * Token sizes are rem (tokens.css: 16px = 1rem); a px token passes through.
 * An unresolvable step yields NaN and is skipped by pickFitStep.
 */
export declare function ladderPx(ladder: readonly FitStep[], el: HTMLElement): number[];
