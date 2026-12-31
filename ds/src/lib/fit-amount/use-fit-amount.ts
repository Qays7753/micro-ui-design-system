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
import { useLayoutEffect, useRef, type RefObject } from 'react';
import { FIT_LINE_VAR, FIT_SIZE_VAR, FIT_SLACK, ladderPx, pickFitStep, type FitStep } from './fit-amount';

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

function contentWidth(box: HTMLElement): number {
  const r = box.getBoundingClientRect();
  const cs = getComputedStyle(box);
  return (
    r.width -
    (parseFloat(cs.paddingLeft) || 0) -
    (parseFloat(cs.paddingRight) || 0) -
    (parseFloat(cs.borderLeftWidth) || 0) -
    (parseFloat(cs.borderRightWidth) || 0)
  );
}

/** The token gap before the unit: its own inline-start margin, else the parent's column gap. */
function unitGap(unit: HTMLElement): number {
  const own = parseFloat(getComputedStyle(unit).marginInlineStart) || 0;
  if (own > 0) return own;
  const parent = unit.parentElement;
  return parent ? parseFloat(getComputedStyle(parent).columnGap) || 0 : 0;
}

/**
 * A box's visible edges in viewport px: the padding box (the border taken
 * out). Overflow is cut at the padding edge, and a run that rests inside a
 * parent's padding is visible and whole — it is no overflow.
 */
function edges(el: HTMLElement): { left: number; right: number } {
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  return { left: r.left + (parseFloat(cs.borderLeftWidth) || 0), right: r.right - (parseFloat(cs.borderRightWidth) || 0) };
}

/**
 * The width a run may take when no box is given: its own width minus
 * whatever sticks out of its parent, of the nearest clipping ancestor and
 * of the viewport. A run that overflows nothing fits (Infinity).
 */
export function edgesAvailable(el: HTMLElement, natural: number): number {
  const r = el.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  // Fully off-screen (a closed side panel, an off-canvas page): nothing to decide.
  if (r.right <= 0 || r.left >= vw) return Infinity;
  const parent = el.parentElement;
  // Up to the nearest box that cuts or scrolls horizontally. A SCROLLER
  // (chips, a week strip, a card list) is meant to carry content past its
  // edge: a run inside one answers to nothing — not the scroller, not the
  // viewport. A visible-overflow parent is no edge either: an amount that
  // rests in a neighbour's padding is visible and whole, so only a box
  // that really cuts counts.
  let box = parent;
  let cut = false;
  while (box && box !== document.body) {
    const ox = getComputedStyle(box).overflowX;
    if (ox === 'hidden' || ox === 'clip') {
      cut = true;
      break;
    }
    if (ox === 'auto' || ox === 'scroll') return Infinity;
    box = box.parentElement;
  }
  // The nearest cutting box's padding edge, else the viewport the user sees.
  let over: number;
  if (cut && box) {
    const c = edges(box);
    over = Math.max(r.right - c.right, c.left - r.left);
  } else {
    over = Math.max(r.right - vw, -r.left);
  }
  return over <= FIT_SLACK ? Infinity : natural - over;
}

/** Write (or clear) the two properties for a ladder step. */
export function applyFit(el: HTMLElement, ladder: readonly FitStep[], index: number, floorSize: number, sizes: readonly number[]): void {
  const s = sizes[index];
  // The CSS floor already gives this size: leave the component's rules alone.
  if (!Number.isFinite(s) || !(s < floorSize - FIT_SLACK)) {
    el.style.removeProperty(FIT_SIZE_VAR);
    el.style.removeProperty(FIT_LINE_VAR);
    return;
  }
  el.style.setProperty(FIT_SIZE_VAR, ladder[index].size);
  el.style.setProperty(FIT_LINE_VAR, ladder[index].line);
}

/** Measure once at the CSS floor size and apply the fitting step. */
export function measureFit(el: HTMLElement, o: MeasureOptions): number {
  if (el.style.getPropertyValue(FIT_SIZE_VAR) !== '') {
    el.style.removeProperty(FIT_SIZE_VAR);
    el.style.removeProperty(FIT_LINE_VAR);
  }
  const floorSize = parseFloat(getComputedStyle(el).fontSize);
  if (!(floorSize > 0)) return 0;
  const extent = o.measure?.(el) ?? el;
  let natural = o.natural ? o.natural(el) : extent.getBoundingClientRect().width;
  if (!(natural > 0)) return 0; // not laid out (jsdom, display: none): the CSS floor stands
  let fixed = o.fixed ? o.fixed(el) : 0;
  const unit = o.unit?.(el);
  if (unit) {
    const part = unitGap(unit) + unit.getBoundingClientRect().width;
    natural += part;
    fixed = part;
  }
  const box = o.box?.(el);
  const available = box ? contentWidth(box) : edgesAvailable(extent, natural);
  // Nothing sticks out anywhere: the CSS alone decides — even when a host
  // sets a size of its own (a sentence's `font: inherit`) that is not on
  // the ladder, a run that fits is never touched.
  if (!Number.isFinite(available)) {
    el.style.removeProperty(FIT_SIZE_VAR);
    el.style.removeProperty(FIT_LINE_VAR);
    return 0;
  }
  const sizes = ladderPx(o.ladder, el);
  const index = pickFitStep(natural, floorSize, fixed, sizes, available, box ? 'last' : 'floor');
  applyFit(el, o.ladder, index, floorSize, sizes);
  return index;
}

let textCanvas: CanvasRenderingContext2D | null | undefined;

/**
 * The natural width of an <input>'s text — the one run a rect cannot give
 * (the input's box is fixed; its text scrolls inside it). Measured on a
 * canvas with the input's own computed font: exact whether the text fits
 * or not, so the decision is the same in both states. Letter-spacing is
 * not part of a canvas measure; the digit tracking is negative, so the
 * real run is a hair narrower than this — the fit errs on the safe side.
 */
export function inputTextWidth(el: HTMLElement): number {
  const value = (el as HTMLInputElement).value ?? '';
  if (value === '') return 0;
  // jsdom has no canvas (no 2d context type): the scroll width stands in.
  if (textCanvas === undefined) {
    textCanvas = typeof CanvasRenderingContext2D === 'undefined'
      ? null
      : document.createElement('canvas').getContext('2d');
  }
  const ctx = textCanvas;
  if (!ctx) return (el as HTMLInputElement).scrollWidth;
  const cs = getComputedStyle(el);
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  // The input's own box is reported in whole pixels (clientWidth); a text
  // width rounded UP can never read as fitting by a fraction.
  return Math.ceil(ctx.measureText(value).width);
}

// ——— the shared re-measure: one subscription per mounted fit, one probe ———
const mounted = new Set<() => void>();
let sharedArmed = false;

function flush(): void {
  mounted.forEach((fn) => fn());
}

function armShared(): void {
  if (sharedArmed || typeof document === 'undefined') return;
  sharedArmed = true;
  const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
  fonts?.ready?.then(flush).catch(() => {});
  fonts?.addEventListener?.('loadingdone', flush);
  if (typeof ResizeObserver !== 'undefined') {
    // The root-font probe: a hidden 1rem square, so a root font-size change
    // (the phone's large-font setting) resizes it and every fit re-measures.
    const probe = document.createElement('span');
    probe.setAttribute('aria-hidden', 'true');
    probe.setAttribute('data-mds-fit-probe', '');
    probe.style.position = 'absolute';
    probe.style.inlineSize = '1rem';
    probe.style.blockSize = '1rem';
    probe.style.visibility = 'hidden';
    probe.style.pointerEvents = 'none';
    document.body.appendChild(probe);
    new ResizeObserver(flush).observe(probe);
  }
  window.addEventListener('resize', flush);
}

type Observed = { node: HTMLElement; ro?: ResizeObserver; measure: () => void };

export function useFitAmount(options: FitOptions): void {
  // The observed node and its observer, kept across renders and rewired
  // only when the component mounts another element (loading ↔ value).
  const observed = useRef<Observed | null>(null);
  const disconnect = () => {
    const current = observed.current;
    if (!current) return;
    current.ro?.disconnect();
    mounted.delete(current.measure);
    observed.current = null;
  };

  useLayoutEffect(() => {
    const node = options.content.current;
    if (!node) return;
    if (options.enabled === false) {
      disconnect();
      node.style.removeProperty(FIT_SIZE_VAR);
      node.style.removeProperty(FIT_LINE_VAR);
      return;
    }
    if (!observed.current || observed.current.node !== node) {
      disconnect();
      const measure = () => {
        if (node.isConnected) measureFit(node, options);
      };
      mounted.add(measure);
      armShared();
      let ro: ResizeObserver | undefined;
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(measure);
        ro.observe(node);
        const unit = options.unit?.(node);
        if (unit) ro.observe(unit);
      }
      observed.current = { node, ro, measure };
    }
    measureFit(node, options);
  });
  useLayoutEffect(() => disconnect, []);
}
