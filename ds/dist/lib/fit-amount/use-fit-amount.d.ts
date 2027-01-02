/**
 * useFitAmount — the measuring half of the shared fit rule (fit-amount.ts).
 *
 * Mounts nothing visible and adds no prop: a component hands over the
 * element whose digits must fit and the ladder of type tokens, and the hook
 * keeps `--mds-fit-size` / `--mds-fit-line` on that element — token names,
 * never a raw value — at the largest step that fits.
 *
 * When it measures (every case that can change a width):
 * - after every render of the component (a useLayoutEffect without deps —
 *   the new value is in the DOM before paint, so the first paint already
 *   carries the right size and nothing flashes);
 * - when the box or the run resizes (a ResizeObserver on both);
 * - when the web fonts finish loading (the fallback face is wider);
 * - when the root font size changes — the user's large-font setting on a
 *   real phone re-renders nothing, so a shared hidden 1rem probe watched
 *   by one ResizeObserver tells every mounted fit to measure again;
 * - when the window resizes.
 *
 * How it measures: always at the CSS FLOOR size (the component's own
 * step-down rules decide it — the fit clears its two properties first, so
 * the decision is a pure function of the layout and cannot oscillate).
 * jsdom has no layout: every rect is 0 and the hook leaves the CSS alone.
 *
 * The options are read on every measure from the render that ran last; a
 * component that changes its ladder between renders remounts the element.
 */
import { type RefObject } from 'react';
import { type FitStep } from './fit-amount';
export interface FitOptions {
    /** The element whose digits must fit; its font size carries the fit. */
    content: RefObject<HTMLElement | null>;
    /** The ladder of type-token steps, largest first (FIT_LADDERS). */
    ladder: readonly FitStep[];
    /**
     * A sibling that keeps its own size whatever the step — the unit «د» set
     * beside the run (Metric, HeroSurface, AmountField). Its width and the
     * token gap before it (the unit's inline-start margin, or the parent's
     * column gap) are the fixed part of the line.
     */
    unit?: (el: HTMLElement) => HTMLElement | null;
    /**
     * The fixed part in px when everything is INSIDE the run (Money: the gap
     * between the digits and its own «د»). Used when `unit` is not given.
     */
    fixed?: (el: HTMLElement) => number;
    /**
     * The box whose content width the line may fill (a card, a field box).
     * Omitted for a run that lives in other components' rows (Money): its
     * own edges then decide — against its parent and the nearest clipping
     * ancestor or the viewport.
     */
    box?: (el: HTMLElement) => HTMLElement | null;
    /** The run's natural width when a rect cannot give it (an <input>'s text). */
    natural?: (el: HTMLElement) => number;
    /**
     * The element whose rect IS the run's extent when the content box can be
     * narrower than its run: a flex item with `min-width: 0` (a host row, the
     * lab's rows) shrinks to the row while its inner run sticks out of it.
     * Money's root is such an item — its `.mds-money-visual` is measured
     * instead (ROUND-FIX A1 sweep). Defaults to the content element itself;
     * the properties are still written on the content element.
     */
    measure?: (el: HTMLElement) => HTMLElement | null;
    /** false while there is nothing to fit (loading, missing, hidden). */
    enabled?: boolean;
}
type MeasureOptions = Omit<FitOptions, 'content' | 'enabled'>;
/**
 * The width a run may take when no box is given: its own width minus
 * whatever sticks out of its parent, of the nearest clipping ancestor and
 * of the viewport. A run that overflows nothing fits (Infinity).
 */
export declare function edgesAvailable(el: HTMLElement, natural: number): number;
/** Write (or clear) the two properties for a ladder step. */
export declare function applyFit(el: HTMLElement, ladder: readonly FitStep[], index: number, floorSize: number, sizes: readonly number[]): void;
/** Measure once at the CSS floor size and apply the fitting step. */
export declare function measureFit(el: HTMLElement, o: MeasureOptions): number;
/**
 * The natural width of an <input>'s text — the one run a rect cannot give
 * (the input's box is fixed; its text scrolls inside it). Measured on a
 * canvas with the input's own computed font: exact whether the text fits
 * or not, so the decision is the same in both states. Letter-spacing is
 * not part of a canvas measure; the digit tracking is negative, so the
 * real run is a hair narrower than this — the fit errs on the safe side.
 */
export declare function inputTextWidth(el: HTMLElement): number;
export declare function useFitAmount(options: FitOptions): void;
export {};
