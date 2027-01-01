/**
 * SlideName tests — MICRO-R7 (06-rows §2): الاسم الذي يمشي وحده.
 *
 * The seven behaviors the owner's order names: a short name is static; a
 * long one walks to its end then returns; two never walk together (one
 * queue for the whole screen, top to bottom); under an inert layer it
 * never starts; with reduced motion it is static; leaving the screen
 * stops a running walk; a long English name starts from its own beginning
 * on the left and walks the other way.
 *
 * jsdom has no IntersectionObserver, no ResizeObserver, no
 * Element.animate, and reads every box as 0px — so the queue mechanics
 * ride the three stubs below. The flow mirrors the browser's: mount
 * observes (a 0px measure), the test then sets the specimen's real box
 * numbers and fires the ResizeObserver (reflow), then brings the row into
 * view (reveal). The fake animation records the keyframe pair and its
 * options so the walk's phases are asserted from the contract, including
 * the durations and easing that come from tokens.json
 * (motion.slide-name: hold 1300, forward 32px/ms min 900, back 14px/ms
 * min 700; ease cubic-bezier(.35,0,.65,1)).
 */
import { act, cleanup, render } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SlideName } from './SlideName';

/* ---- the three browser stubs (jsdom has none of them) ---- */

type FakeEntry = { target: Element; intersectionRatio: number };
type FakeAnim = { cancel: ReturnType<typeof vi.fn>; onfinish: (() => void) | null };

const ioInstances: { cb: (list: FakeEntry[]) => void; seen: Set<Element> }[] = [];
const roInstances: { cb: (list: { target: Element }[]) => void; seen: Set<Element> }[] = [];
const animCalls: { el: HTMLElement; keyframes: Keyframe[]; options: KeyframeAnimationOptions; anim: FakeAnim }[] = [];

class FakeIntersectionObserver {
  cb: (list: FakeEntry[]) => void;
  seen = new Set<Element>();
  constructor(cb: (list: FakeEntry[]) => void) {
    this.cb = cb;
    ioInstances.push({ cb, seen: this.seen });
  }
  observe(el: Element) {
    this.seen.add(el);
  }
  unobserve(el: Element) {
    this.seen.delete(el);
  }
  disconnect() {
    this.seen.clear();
  }
}

class FakeResizeObserver {
  cb: (list: { target: Element }[]) => void;
  seen = new Set<Element>();
  constructor(cb: (list: { target: Element }[]) => void) {
    this.cb = cb;
    roInstances.push({ cb, seen: this.seen });
  }
  observe(el: Element) {
    this.seen.add(el);
  }
  unobserve(el: Element) {
    this.seen.delete(el);
  }
  disconnect() {
    this.seen.clear();
  }
}

beforeAll(() => {
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
  /* jsdom here ships no matchMedia — the repo's own pattern (useMonthFold
     tests): a stub whose matches stays false; the reduced-motion test
     rides the data-ds-motion-reduced ancestor instead. */
  window.matchMedia = ((media: string) => ({
    matches: false,
    media,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    onchange: null,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  HTMLElement.prototype.animate = function animateStub(
    this: HTMLElement,
    keyframes: Keyframe[],
    options: KeyframeAnimationOptions,
  ) {
    const anim: FakeAnim = { cancel: vi.fn(), onfinish: null };
    animCalls.push({ el: this, keyframes, options, anim });
    return anim as unknown as Animation;
  };
});

afterEach(() => {
  cleanup();
  animCalls.length = 0;
  vi.useRealTimers();
});

/* ---- helpers ---- */

/** Bring a specimen into (or out of) the 90% visibility the queue needs. */
function reveal(el: Element, ratio: number) {
  for (const io of ioInstances) {
    if (io.seen.has(el)) {
      act(() => io.cb([{ target: el, intersectionRatio: ratio }]));
    }
  }
}

/** Fire the ResizeObserver for a specimen — the browser's own re-measure
 *  path (a 0px measure ran at mount; the box numbers are set by the test
 *  before this rides). */
function reflow(el: Element) {
  for (const ro of roInstances) {
    if (ro.seen.has(el)) {
      act(() => ro.cb([{ target: el }]));
    }
  }
}

/** Give a specimen a real overflow: the root clips at 240px, the text runs
 *  `over` pixels past it, and its line sits at `top` (the queue is
 *  top-to-bottom). */
function makeOverflow(root: HTMLElement, over: number, top = 0) {
  const text = root.firstElementChild as HTMLElement;
  Object.defineProperty(root, 'clientWidth', { configurable: true, value: 240 });
  const rect = (width: number) => ({ width, top, height: 24, x: 0, y: top, left: 0, right: width, bottom: top + 24, toJSON: () => ({}) });
  vi.spyOn(text, 'getBoundingClientRect').mockReturnValue(rect(240 + over) as DOMRect);
  vi.spyOn(root, 'getBoundingClientRect').mockReturnValue(rect(240) as DOMRect);
}

function rootOf(container: HTMLElement, index = 0) {
  return container.querySelectorAll('[data-ds-check="slide-name"]')[index] as HTMLElement;
}

/** Resolve the walk's current fake animation (the last one created). */
function finishWalk() {
  const last = animCalls[animCalls.length - 1];
  expect(last, 'a running animation to finish').toBeTruthy();
  act(() => last.anim.onfinish?.());
}

const HOLD = 1300;

describe('SlideName (MICRO-R7 06-rows §2)', () => {
  it('renders the one-line contract: the clip root, the text inside it', () => {
    const { container } = render(<SlideName>خالد الزعبي</SlideName>);
    const root = rootOf(container);
    expect(root.className).toContain('mds-slide-name');
    const text = root.firstElementChild as HTMLElement;
    expect(text.className).toBe('mds-slide-name-text');
    expect(text.textContent).toBe('خالد الزعبي');
  });

  it('a name its line fits is static — no walk, no fade, no dir override', () => {
    const { container } = render(<SlideName>خالد الزعبي</SlideName>);
    const root = rootOf(container);
    makeOverflow(root, 0);
    reflow(root);
    reveal(root, 0.95);
    expect(root.getAttribute('data-at')).toBeNull();
    expect(root.getAttribute('dir')).toBeNull();
    expect(animCalls).toHaveLength(0);
  });

  it('a long name walks to its end then returns — phases, durations and easing from tokens', () => {
    vi.useFakeTimers();
    const { container } = render(
      <SlideName style={{ direction: 'rtl' }}>عطور ومباخر وشموع معطرة بروائح العود والعنبر</SlideName>,
    );
    const root = rootOf(container);
    makeOverflow(root, 200);
    reflow(root);
    // clipped from the start: the fade rides the tail edge (data-at=start).
    expect(root.getAttribute('data-at')).toBe('start');

    reveal(root, 0.95);
    // hold 1300 before the first step.
    expect(animCalls).toHaveLength(0);
    act(() => {
      vi.advanceTimersByTime(HOLD - 1);
    });
    expect(animCalls).toHaveLength(0);
    act(() => {
      vi.advanceTimersByTime(1);
    });

    // forward: none -> translateX(200px), duration 200*32=6400 (over the
    // 900 floor), the slide-name easing, phase mid.
    expect(animCalls).toHaveLength(1);
    expect(animCalls[0].keyframes).toEqual([
      { transform: 'none' },
      { transform: 'translateX(200px)' },
    ]);
    expect(animCalls[0].options.duration).toBe(6400);
    expect(animCalls[0].options.easing).toBe('cubic-bezier(.35,0,.65,1)');
    expect(root.getAttribute('data-at')).toBe('mid');

    finishWalk();
    expect(root.getAttribute('data-at')).toBe('end');
    act(() => {
      vi.advanceTimersByTime(HOLD - 1);
    });
    expect(animCalls).toHaveLength(1);
    act(() => {
      vi.advanceTimersByTime(1);
    });

    // back: translateX(200px) -> none, duration 200*14=2800 (over the 700
    // floor).
    expect(animCalls).toHaveLength(2);
    expect(animCalls[1].keyframes).toEqual([
      { transform: 'translateX(200px)' },
      { transform: 'none' },
    ]);
    expect(animCalls[1].options.duration).toBe(2800);
    expect(root.getAttribute('data-at')).toBe('mid');

    finishWalk();
    // the walk is over: back at the start, queue empty.
    expect(root.getAttribute('data-at')).toBe('start');
    expect(animCalls).toHaveLength(2);
  });

  it('two long names never walk together — the top one first, the second only after it', () => {
    vi.useFakeTimers();
    const { container } = render(
      <div>
        <SlideName>عطور ومباخر وشموع معطرة بروائح شرقية فاخرة للضيافة</SlideName>
        <SlideName>صناديق تغليف هدايا بمقاسات صغيرة ومتوسطة مع الشرائط</SlideName>
      </div>,
    );
    const first = rootOf(container, 0);
    const second = rootOf(container, 1);
    makeOverflow(first, 120, 10);
    makeOverflow(second, 160, 50);
    reflow(first);
    reflow(second);

    reveal(first, 0.95);
    reveal(second, 0.95);
    act(() => {
      vi.advanceTimersByTime(HOLD);
    });
    // the queue picked the TOP one alone.
    expect(animCalls).toHaveLength(1);
    expect(animCalls[0].el).toBe(first.firstElementChild);
    expect(second.getAttribute('data-at')).toBe('start');

    // walk the first to its end and back.
    finishWalk();
    act(() => {
      vi.advanceTimersByTime(HOLD);
    });
    finishWalk();
    expect(animCalls.filter((c) => c.el === first.firstElementChild)).toHaveLength(2);
    // the queue handed the walk to the second — which now sits its OWN
    // hold before moving (the model: every walk starts after hold 1300).
    expect(animCalls.filter((c) => c.el === second.firstElementChild)).toHaveLength(0);
    act(() => {
      vi.advanceTimersByTime(HOLD);
    });
    // only NOW the second walks.
    expect(animCalls.filter((c) => c.el === second.firstElementChild)).toHaveLength(1);
    expect(second.getAttribute('data-at')).toBe('mid');
  });

  it('under an inert layer nothing starts (a sheet or page above the row)', () => {
    const { container } = render(
      <div inert={true}>
        <SlideName>عطور ومباخر وشموع معطرة بروائح العود والعنبر</SlideName>
      </div>,
    );
    const root = rootOf(container);
    makeOverflow(root, 200);
    reflow(root);
    reveal(root, 0.95);
    expect(animCalls).toHaveLength(0);
  });

  it('with reduced motion the name is static — one line, fade only, no walk', () => {
    const { container } = render(
      <div data-ds-motion-reduced="true">
        <SlideName>عطور ومباخر وشموع معطرة بروائح العود والعنبر</SlideName>
      </div>,
    );
    const root = rootOf(container);
    makeOverflow(root, 200);
    reflow(root);
    reveal(root, 0.95);
    // the tail fade is there (R10), the movement is not.
    expect(root.getAttribute('data-at')).toBe('start');
    expect(animCalls).toHaveLength(0);
  });

  it('leaving the screen stops a running walk at once', () => {
    vi.useFakeTimers();
    const { container } = render(
      <SlideName>عطور ومباخر وشموع معطرة بروائح العود والعنبر</SlideName>,
    );
    const root = rootOf(container);
    makeOverflow(root, 200);
    reflow(root);
    reveal(root, 0.95);
    act(() => {
      vi.advanceTimersByTime(HOLD);
    });
    expect(animCalls).toHaveLength(1);
    expect(root.getAttribute('data-at')).toBe('mid');

    // the row scrolls out of view: the running walk cancels immediately.
    reveal(root, 0.2);
    expect(animCalls[0].anim.cancel).toHaveBeenCalled();
    expect(root.getAttribute('data-at')).toBe('start');

    // back in view: the row plays again (once per appearance).
    animCalls.length = 0;
    reveal(root, 0.95);
    act(() => {
      vi.advanceTimersByTime(HOLD);
    });
    expect(animCalls).toHaveLength(1);
  });

  it('a long English name starts from its own beginning on the left and walks the other way (R11)', () => {
    vi.useFakeTimers();
    const { container } = render(
      <SlideName>Industrial and Commercial Glass Supplies Co.</SlideName>,
    );
    const root = rootOf(container);
    makeOverflow(root, 150);
    reflow(root);
    // English content flips the reading edge: dir=ltr is set on the root.
    expect(root.getAttribute('dir')).toBe('ltr');

    reveal(root, 0.95);
    act(() => {
      vi.advanceTimersByTime(HOLD);
    });
    expect(animCalls).toHaveLength(1);
    // ltr walks negative: none -> translateX(-150px).
    expect(animCalls[0].keyframes).toEqual([
      { transform: 'none' },
      { transform: 'translateX(-150px)' },
    ]);
  });

  it('البند 309: the text sits on the line top — a SlideName nested in a row title (a host passing <SlideName> as the label) keeps the 24 line, not 31', () => {
    // jsdom lays nothing out, so the contract is the rule itself: the text
    // span (inline-block) aligns to the line top, so its baseline never
    // becomes its bottom edge when a block (another SlideName) sits in it.
    const css = readFileSync(join(__dirname, 'SlideName.css'), 'utf8');
    const block = css.slice(css.indexOf('.mds-slide-name-text {'), css.indexOf('}', css.indexOf('.mds-slide-name-text {')));
    expect(block).toMatch(/display: inline-block/);
    expect(block).toMatch(/vertical-align: top/);
    // And a nested name renders both levels with the one clip class each.
    const { container } = render(
      <SlideName>
        <SlideName>جرّب حساب هاتفك</SlideName>
      </SlideName>,
    );
    expect(container.querySelectorAll('.mds-slide-name')).toHaveLength(2);
    expect(container.querySelectorAll('.mds-slide-name-text')).toHaveLength(2);
  });
});
