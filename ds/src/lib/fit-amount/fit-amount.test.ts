/**
 * fit-amount — the shared fit rule's own tests (ROUND-FIX A1).
 *
 * pickFitStep is pure: every case below is arithmetic on measured widths
 * taken from the real defects (probe a1, 2026-12-31: Metric 391.8px at
 * 80px in a 294px box; the hero «1,250,000.125 د» 397.7px in 288px;
 * AmountField 183px of hidden digits). measureFit is exercised on a fake
 * element with a stubbed getComputedStyle — jsdom has no layout.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FIT_LADDERS,
  FIT_LINE_VAR,
  FIT_SIZE_VAR,
  ladderPx,
  pickFitStep,
  type FitStep,
} from './fit-amount';
import { edgesAvailable, inputTextWidth, measureFit } from './use-fit-amount';

// px sizes of the ladders on the 200% font (16px root × 2): display-hero
// 80, number-lg 56, title-section 44, title-card 36, amount-row 32,
// label-strong 28, caption-strong 26.
const HERO_200 = [80, 56, 44, 36, 32, 28];

describe('pickFitStep', () => {
  it('a run that fits at its own size stays at step 0', () => {
    // «1,245.750 د» at 100%: 196px of digits + 24px of unit in a 294px box.
    expect(pickFitStep(220, 40, 24, HERO_200.map((s) => s / 2), 294)).toBe(0);
  });

  it('R1/2 Metric on the 200% font: 391.8px at 80px in a 294px box steps to title-section, not further', () => {
    // digits 391.8px at 80px = 4.9em; the unit «د» + gap = 24px fixed.
    const index = pickFitStep(391.8 + 24, 80, 24, HERO_200, 294);
    expect(index).toBe(2);
    // 56px needs 298.4px (over by 4.4); 44px needs 239.6px.
    expect(4.9 * 56 + 24).toBeGreaterThan(294);
    expect(4.9 * 44 + 24).toBeLessThan(294);
  });

  it('R3/1 hero: «1,250,000.125 د» (6.9em) in a 288px card at 200% steps down to title-card', () => {
    const index = pickFitStep(6.9 * 80 + 24, 80, 24, HERO_200, 288);
    expect(index).toBe(3); // 36px: 6.9 × 36 + 24 = 272.4 ≤ 288; 44px: 325.6 > 288
  });

  it('never steps ABOVE the size the CSS already applies (the CSS step-downs are the floor)', () => {
    // Measured at number-lg 56 (HeroSurface's «longer than 9 characters»
    // rule, Money's «above 7 خانات»): a wide box must not bring 80 back.
    const index = pickFitStep(56 * 4.9 + 24, 56, 24, HERO_200, 1000);
    expect(HERO_200[index]).toBe(56); // the floor itself, never 80
  });

  it('the floor is the first ELIGIBLE step: a run measured at 36px picks 36, never 44', () => {
    const index = pickFitStep(36 * 4.9 + 24, 36, 24, HERO_200, 1000);
    expect(HERO_200[index]).toBe(36);
  });

  it('inside its own box, when nothing fits the last eligible step is chosen (as readable as the box allows)', () => {
    expect(pickFitStep(400, 80, 24, HERO_200, 10)).toBe(5);
    expect(pickFitStep(400, 44, 24, HERO_200, 10)).toBe(5);
  });

  it('inside another component\'s row, when nothing fits the CSS floor stands — the box is the defect, not the amount', () => {
    // the needs-you row at 320/100% (probe a1): 66px of «45.000 د» in a row
    // that overflows by 34px whatever the amount does
    expect(pickFitStep(66, 16, 4, [16, 14, 13], 32, 'floor')).toBe(0);
    expect(pickFitStep(66, 16, 4, [16, 14, 13], 32, 'last')).toBe(2);
    // and when a step does fit, the run mode picks it like the box mode
    expect(pickFitStep(66, 16, 4, [16, 14, 13], 60, 'floor')).toBe(1);
  });

  it('the fixed unit is not scaled with the digits', () => {
    // 280px of digits fit at 80 in 294; with the 24px unit they do not
    // (304) — the unit decides between the hero size and number-lg.
    expect(pickFitStep(280, 80, 0, HERO_200, 294)).toBe(0);
    expect(pickFitStep(280 + 24, 80, 24, HERO_200, 294)).toBe(1);
  });

  it('a step whose token does not resolve (NaN) is skipped', () => {
    expect(pickFitStep(400, 80, 24, [80, NaN, 44, 36], 294)).toBe(2);
  });

  it('every ladder step is a type token and descends', () => {
    for (const ladder of Object.values(FIT_LADDERS)) {
      const names = (ladder as readonly FitStep[]).map((s) => s.size);
      expect(names.every((n) => /^var\(--mds-type-[a-z-]+-size\)$/.test(n))).toBe(true);
      expect(new Set(names).size).toBe(names.length);
    }
    expect(FIT_LADDERS.md[0].size).toBe('var(--mds-type-amount-row-size)');
    expect(FIT_LADDERS.md).toHaveLength(3);
  });
});

// ——— measureFit on a fake element ———
type FakeEl = {
  style: { props: Map<string, string>; setProperty(k: string, v: string): void; removeProperty(k: string): void; getPropertyValue(k: string): string };
  rect: { left: number; right: number; width: number };
  parentElement: FakeEl | null;
  overflowX?: string;
  isConnected: boolean;
  getBoundingClientRect(): { left: number; right: number; width: number; height: number };
  scrollWidth: number;
  value: string;
};

function fakeEl(width: number, left = 0, overflowX?: string): FakeEl {
  const el: FakeEl = {
    style: {
      props: new Map(),
      setProperty(k, v) { this.props.set(k, v); },
      removeProperty(k) { this.props.delete(k); },
      getPropertyValue(k) { return this.props.get(k) ?? ''; },
    },
    rect: { left, right: left + width, width },
    parentElement: null,
    overflowX,
    isConnected: true,
    getBoundingClientRect() { return { ...this.rect, height: 20 }; },
    scrollWidth: 0,
    value: '',
  };
  return el;
}

const CSS_BY_ELEMENT = new Map<unknown, Record<string, string>>();
const ROOT_FONT = 32; // the 200% font
function stubCss() {
  CSS_BY_ELEMENT.clear();
  vi.stubGlobal('getComputedStyle', (el: unknown) => {
    const base: Record<string, string> = {
      fontSize: '16px', paddingLeft: '0px', paddingRight: '0px', borderLeftWidth: '0px', borderRightWidth: '0px',
      overflowX: 'visible', marginInlineStart: '0px', columnGap: '0px',
    };
    const own = CSS_BY_ELEMENT.get(el) ?? {};
    const merged = { ...base, ...own };
    return {
      ...merged,
      getPropertyValue(name: string): string {
        if (name === '--mds-type-display-hero-size') return '2.5rem';
        if (name === '--mds-type-number-lg-size') return '1.75rem';
        if (name === '--mds-type-title-section-size') return '1.375rem';
        if (name === '--mds-type-title-card-size') return '1.125rem';
        if (name === '--mds-type-amount-row-size') return '1rem';
        if (name === '--mds-type-label-strong-size') return '0.875rem';
        if (name === '--mds-type-caption-strong-size') return '0.8125rem';
        if (name === '--mds-type-amount-input-size') return '2rem';
        return merged[name] ?? '';
      },
    };
  });
  CSS_BY_ELEMENT.set(document.documentElement, { fontSize: `${ROOT_FONT}px` });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ladderPx', () => {
  it('resolves the hero ladder on the 200% font to 80/56/44/36/32/28', () => {
    stubCss();
    expect(ladderPx(FIT_LADDERS.hero, fakeEl(10) as unknown as HTMLElement)).toEqual(HERO_200);
  });
});

describe('measureFit — box mode (Metric, HeroSurface, AmountField)', () => {
  it('R1/2: the Metric value at 80px in a 294px box gets title-section written as token names', () => {
    stubCss();
    const run = fakeEl(391.8);
    CSS_BY_ELEMENT.set(run, { fontSize: '80px' });
    const unit = fakeEl(20);
    const box = fakeEl(294);
    const amount = fakeEl(416, 0); // the <p> column gap carries the token gap
    CSS_BY_ELEMENT.set(amount, { columnGap: '4px' });
    amount.parentElement = box;
    run.parentElement = amount;
    unit.parentElement = amount;
    const index = measureFit(run as unknown as HTMLElement, { ladder: FIT_LADDERS.hero, unit: () => unit as unknown as HTMLElement, box: () => box as unknown as HTMLElement });
    expect(index).toBe(2);
    expect(run.style.getPropertyValue(FIT_SIZE_VAR)).toBe('var(--mds-type-title-section-size)');
    expect(run.style.getPropertyValue(FIT_LINE_VAR)).toBe('var(--mds-type-title-section-line)');
  });

  it('a run that fits carries no fit property (the component CSS stands alone)', () => {
    stubCss();
    const run = fakeEl(220);
    CSS_BY_ELEMENT.set(run, { fontSize: '80px' });
    const box = fakeEl(294);
    expect(measureFit(run as unknown as HTMLElement, { ladder: FIT_LADDERS.hero, box: () => box as unknown as HTMLElement })).toBe(0);
    expect(run.style.getPropertyValue(FIT_SIZE_VAR)).toBe('');
  });

  it('a stale fit property is cleared before measuring, and the CSS floor size is kept when it fits', () => {
    stubCss();
    const run = fakeEl(56 * 4.9 + 24);
    CSS_BY_ELEMENT.set(run, { fontSize: '56px' }); // the number-lg floor
    run.style.setProperty(FIT_SIZE_VAR, 'var(--mds-type-title-card-size)');
    run.style.setProperty(FIT_LINE_VAR, 'var(--mds-type-title-card-line)');
    const box = fakeEl(1000);
    expect(measureFit(run as unknown as HTMLElement, { ladder: FIT_LADDERS.hero, box: () => box as unknown as HTMLElement })).toBe(1);
    expect(run.style.getPropertyValue(FIT_SIZE_VAR)).toBe('');
  });

  it('jsdom (no layout): a zero rect leaves the CSS alone', () => {
    stubCss();
    const run = fakeEl(0);
    CSS_BY_ELEMENT.set(run, { fontSize: '' }); // jsdom computes no font-size
    expect(measureFit(run as unknown as HTMLElement, { ladder: FIT_LADDERS.md, box: () => fakeEl(294) as unknown as HTMLElement })).toBe(0);
    expect(run.style.props.size).toBe(0);
  });
});

describe('edgesAvailable — run mode (Money in other components\' rows)', () => {
  const viewport = (width: number) => Object.defineProperty(document.documentElement, 'clientWidth', { value: width, configurable: true });

  it('a run inside its clipping ancestor and the viewport fits (Infinity)', () => {
    stubCss();
    viewport(360);
    const run = fakeEl(143, 200); // 200..343 inside 360
    const row = fakeEl(160, 200);
    const card = fakeEl(360, 0);
    CSS_BY_ELEMENT.set(card, { overflowX: 'hidden' });
    run.parentElement = row;
    row.parentElement = card;
    expect(edgesAvailable(run as unknown as HTMLElement, 143)).toBe(Infinity);
  });

  it('a needs-you row at 320: a 124px run sticking 77px out of the clipping card may take what is left of it', () => {
    stubCss();
    viewport(320);
    const run = fakeEl(124, -77); // left edge 77px past the card and the viewport
    const row = fakeEl(320, 0);
    const card = fakeEl(320, 0);
    CSS_BY_ELEMENT.set(card, { overflowX: 'hidden' });
    run.parentElement = row;
    row.parentElement = card;
    expect(edgesAvailable(run as unknown as HTMLElement, 124)).toBe(47);
  });

  it('beyond the viewport alone (no cutting box): the viewport edge is the limit', () => {
    stubCss();
    viewport(360);
    const run = fakeEl(120, 300); // 300..420
    const parent = fakeEl(200, 220); // visible overflow: no edge of its own
    run.parentElement = parent;
    expect(edgesAvailable(run as unknown as HTMLElement, 120)).toBe(60);
  });

  it('a visible-overflow parent is no edge — a price resting in the card\'s padding is whole (listing prices at 320)', () => {
    stubCss();
    viewport(320);
    const run = fakeEl(96, 206); // 206..302, 10px past its column
    const price = fakeEl(114, 178); // 178..292, overflow visible
    const body = fakeEl(122, 178);
    run.parentElement = price;
    price.parentElement = body;
    expect(edgesAvailable(run as unknown as HTMLElement, 96)).toBe(Infinity);
  });

  it('a scroller (overflow-x: auto) owns its run — its chips are meant to scroll', () => {
    stubCss();
    viewport(360);
    const run = fakeEl(120, 300); // 300..420, past the viewport
    const scroller = fakeEl(200, 160);
    CSS_BY_ELEMENT.set(scroller, { overflowX: 'auto' });
    run.parentElement = scroller;
    expect(edgesAvailable(run as unknown as HTMLElement, 120)).toBe(Infinity);
  });

  it('a run fully off-screen (a closed side panel) decides nothing', () => {
    stubCss();
    viewport(360);
    expect(edgesAvailable(fakeEl(120, 400) as unknown as HTMLElement, 120)).toBe(Infinity);
    expect(edgesAvailable(fakeEl(120, -200) as unknown as HTMLElement, 120)).toBe(Infinity);
  });
});

describe('measureFit — the measured extent (`measure`)', () => {
  it('a content box a host row shrunk (min-width: 0) is no proof of fitting: the run element is measured', () => {
    // The sweep's case (Money hero, lab, 360/200%): the root sat in the
    // lab row at 16..344 while its visual ran −18..344 — off the screen
    // by 18px — and the root's own rect said "fits".
    stubCss();
    Object.defineProperty(document.documentElement, 'clientWidth', { value: 360, configurable: true });
    const run = fakeEl(362, -18);
    const root = fakeEl(328, 16);
    const row = fakeEl(328, 16);
    run.parentElement = root;
    root.parentElement = row;
    CSS_BY_ELEMENT.set(root, { fontSize: '80px' });
    // the root's rect alone: nothing sticks out, the CSS floor stands
    expect(measureFit(root as unknown as HTMLElement, { ladder: FIT_LADDERS.moneyHero })).toBe(0);
    // the run's rect: one step down, written on the content element
    const index = measureFit(root as unknown as HTMLElement, { ladder: FIT_LADDERS.moneyHero, measure: () => run as unknown as HTMLElement });
    expect(index).toBe(1);
    expect(root.style.getPropertyValue('--mds-fit-size')).toBe('var(--mds-type-number-lg-size)');
    expect(run.style.getPropertyValue('--mds-fit-size')).toBe('');
  });
});

describe('measureFit — run mode keeps a host-sized run that fits', () => {
  it('a run whose host sets 18px (a sentence\'s font: inherit) and fits carries no fit property', () => {
    stubCss();
    // NeedsYou on the simulator's today screen (probe-sim-diff, 2026-12-31):
    // «3.000 د» at an inherited 18px was pushed down to amount-row 16px
    // although nothing stuck out — the 0.5px shift the geometry diff caught.
    const run = fakeEl(66, 100); // 100..166 inside everything
    CSS_BY_ELEMENT.set(run, { fontSize: '18px' });
    Object.defineProperty(document.documentElement, 'clientWidth', { value: 360, configurable: true });
    const parent = fakeEl(200, 80);
    run.parentElement = parent;
    run.style.setProperty(FIT_SIZE_VAR, 'var(--mds-type-amount-row-size)');
    expect(measureFit(run as unknown as HTMLElement, { ladder: FIT_LADDERS.md, fixed: () => 4 })).toBe(0);
    expect(run.style.getPropertyValue(FIT_SIZE_VAR)).toBe('');
  });
});

describe('inputTextWidth', () => {
  it('without a canvas (jsdom) the input\'s scrollWidth is the text width; an empty input is nothing to fit', () => {
    const input = fakeEl(274);
    input.scrollWidth = 274;
    input.value = '1,245.750';
    expect(inputTextWidth(input as unknown as HTMLElement)).toBe(274);
    input.value = '';
    expect(inputTextWidth(input as unknown as HTMLElement)).toBe(0);
  });
});
