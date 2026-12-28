import { render, fireEvent, cleanup, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { SlideToConfirm } from './SlideToConfirm';
import { SlideToConfirmStates } from './SlideToConfirm.states';

const LABEL = ar['slide.delivered'].text;
const CONFIRM = ar['slide.confirmValue'].text;
const BACK = ar['button.back'].text;
const RATIO: number = 0.8;
const HOLD_MS = 600;

/** The mocked track: 288 wide (§1.13-6's 320-screen track); the handle
 *  56 at the RIGHT edge (the inline start in RTL) — so the drag toward
 *  the inline end moves LEFT (negative clientX deltas). The direction
 *  comes from the computed style: the spy answers 'rtl' like the lab. */
const TRACK = { width: 288, left: 0, right: 288, top: 100, bottom: 156, x: 0, y: 100, height: 56, toJSON: () => ({}) };
const HANDLE = { width: 56, left: 232, right: 288, top: 100, bottom: 156, x: 232, y: 100, height: 56, toJSON: () => ({}) };
const MAX = 288 - 56;
const HANDLE_CENTER_X = 260;

let styleSpy: ReturnType<typeof vi.spyOn> | undefined;

function mockGeometry(container: HTMLElement): void {
  const track = container.querySelector('.mds-slide-confirm') as HTMLElement;
  const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
  track.getBoundingClientRect = () => TRACK as DOMRect;
  knob.getBoundingClientRect = () => HANDLE as DOMRect;
  if (!styleSpy) {
    const real = window.getComputedStyle(container.querySelector('.mds-slide-confirm') as Element);
    styleSpy = vi.spyOn(window, 'getComputedStyle').mockImplementation(
      () => ({ ...real, direction: 'rtl' }) as CSSStyleDeclaration,
    );
  }
}

function drag(container: HTMLElement, distance: number): void {
  const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
  fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
  // RTL: toward the inline end is LEFT — negative deltas.
  fireEvent.pointerMove(knob, { clientX: HANDLE_CENTER_X - distance, pointerId: 1 });
  fireEvent.pointerUp(knob, { pointerId: 1 });
}

describe('SlideToConfirm (BATCH2-SPECS §1.13)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    styleSpy?.mockRestore();
    styleSpy = undefined;
    cleanup();
  });

  it('renders one button track with the sr name, the label and the handle icon (§1.13-2, 7)', () => {
    const { container } = render(<SlideToConfirm label={LABEL} onChange={() => undefined} />);
    const track = container.querySelector('.mds-slide-confirm') as HTMLButtonElement;
    expect(track.tagName).toBe('BUTTON');
    expect(track.getAttribute('aria-label')).toBe(
      ar['slide.srName'].text.replace('{label}', LABEL),
    );
    expect(track.querySelector('.mds-slide-confirm-label')?.textContent).toBe(LABEL);
    expect(track.querySelector('.mds-slide-confirm-handle svg')).not.toBeNull();
    expect(SlideToConfirmStates).toContain('default');
  });

  it('releasing below the ratio returns the handle and never confirms (criterion 1)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    // 79% of 232: under the threshold.
    drag(container, MAX * (RATIO - 0.01));
    expect(onChange).not.toHaveBeenCalled();
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    expect(knob.style.transform).toBe('translateX(0px)');
  });

  it('releasing at the ratio confirms and completes the handle to the end (criterion 1)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    drag(container, MAX * RATIO);
    expect(onChange).toHaveBeenCalledTimes(1);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    expect(knob.style.transform).toBe(`translateX(${-MAX}px)`);
  });

  it('the handle follows the finger 1:1 toward the inline end (RTL left)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
    fireEvent.pointerMove(knob, { clientX: HANDLE_CENTER_X - 80, pointerId: 1 });
    expect(knob.style.transform).toBe('translateX(-80px)');
    // Clamped: dragging back past the start never goes negative.
    fireEvent.pointerMove(knob, { clientX: HANDLE_CENTER_X + 200, pointerId: 1 });
    expect(knob.style.transform).toBe('translateX(0px)');
    fireEvent.pointerUp(knob, { pointerId: 1 });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('the label fades with the handle progress (§1.13-2)', () => {
    const { container } = render(<SlideToConfirm label={LABEL} onChange={() => undefined} />);
    mockGeometry(container);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    const label = container.querySelector('.mds-slide-confirm-label') as HTMLElement;
    expect(label.style.opacity).toBe('1');
    fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
    // Halfway: opacity 0.5 (allow float rounding).
    fireEvent.pointerMove(knob, { clientX: HANDLE_CENTER_X - MAX / 2, pointerId: 1 });
    expect(parseFloat(label.style.opacity)).toBeCloseTo(0.5, 2);
    fireEvent.pointerUp(knob, { pointerId: 1 });
  });

  it('the hold alone confirms after motion.hold-confirm with its ring filling (criterion 2)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
    // The ring draws around the handle during the hold.
    const ring = container.querySelector('.mds-slide-confirm-ring circle');
    expect(ring).not.toBeNull();
    act(() => vi.advanceTimersByTime(HOLD_MS));
    expect(onChange).toHaveBeenCalledTimes(1);
    // No movement ever: the confirm still completes the handle.
    expect((container.querySelector('.mds-slide-confirm-handle') as HTMLElement).style.transform)
      .toBe(`translateX(${-MAX}px)`);
  });

  it('releasing the hold early cancels it — no confirm, no ring (criterion 2)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
    vi.advanceTimersByTime(HOLD_MS - 1);
    fireEvent.pointerUp(knob, { pointerId: 1 });
    expect(onChange).not.toHaveBeenCalled();
    expect(container.querySelector('.mds-slide-confirm-ring')).toBeNull();
  });

  it('a drag past the slop drops the hold ring (the drag owns the gesture)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
    fireEvent.pointerMove(knob, { clientX: HANDLE_CENTER_X - 20, pointerId: 1 });
    expect(container.querySelector('.mds-slide-confirm-ring')).toBeNull();
    // The hold timer no longer fires mid-drag.
    vi.advanceTimersByTime(HOLD_MS * 2);
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.pointerUp(knob, { pointerId: 1 });
  });

  it('activation opens ConfirmSheet; its confirm rides the same onChange (criterion 3)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    const track = container.querySelector('.mds-slide-confirm') as HTMLButtonElement;
    fireEvent.click(track);
    // ConfirmSheet (the a11y path) with the label as its title.
    // MICRO-R7 12 §2: the question rides the sheet's header title, the
    // caption .mds-sheet-message, the pair .mds-sheet-buttons (safe first).
    expect(container.querySelector('.mds-sheet-title')?.textContent).toBe(LABEL);
    expect(container.querySelector('.mds-sheet-message')?.textContent)
      .toBe(ar['slide.confirmCaption'].text);
    const buttons = container.querySelectorAll('.mds-sheet-buttons .mds-button');
    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent).toBe(BACK);
    expect(buttons[1].textContent).toBe(CONFIRM);
    fireEvent.pointerDown(buttons[1] as HTMLElement);
    fireEvent.pointerUp(buttons[1] as HTMLElement);
    expect(onChange).toHaveBeenCalledTimes(1);
    // The sheet is gone after the confirm, and the handle completed.
    expect(container.querySelector('.mds-confirm-sheet-title')).toBeNull();
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    expect(knob.style.transform).toBe(`translateX(${-MAX}px)`);
  });

  it('«رجوع» closes the sheet without confirming (criterion 3)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    const track = container.querySelector('.mds-slide-confirm') as HTMLButtonElement;
    fireEvent.click(track);
    const back = container.querySelector('.mds-confirm-sheet-back') as HTMLButtonElement;
    fireEvent.pointerDown(back);
    fireEvent.pointerUp(back);
    expect(container.querySelector('.mds-confirm-sheet-title')).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('a drag that moved never opens the sheet (its click is its own release)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    const track = container.querySelector('.mds-slide-confirm') as HTMLButtonElement;
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    // A returned drag (below the ratio): the trailing click is suppressed.
    fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
    fireEvent.pointerMove(knob, { clientX: HANDLE_CENTER_X - 60, pointerId: 1 });
    fireEvent.pointerUp(knob, { pointerId: 1 });
    fireEvent.click(track);
    expect(container.querySelector('.mds-confirm-sheet-title')).toBeNull();
  });

  it('disabled: no drag, no sheet, the disabled styling pair (§1.13-4)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} disabled />);
    const track = container.querySelector('.mds-slide-confirm') as HTMLButtonElement;
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    expect(track.disabled).toBe(true);
    fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
    fireEvent.pointerMove(knob, { clientX: HANDLE_CENTER_X - 200, pointerId: 1 });
    fireEvent.pointerUp(knob, { pointerId: 1 });
    fireEvent.click(track);
    expect(onChange).not.toHaveBeenCalled();
    expect(container.querySelector('.mds-confirm-sheet-title')).toBeNull();
    expect(track.className).toContain('mds-slide-confirm--disabled');
  });

  it('loading pins the handle at the end with the spinner, drag dead, aria-busy (§1.13-4)', () => {
    const onChange = vi.fn();
    const first = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(first.container);
    drag(first.container, MAX * RATIO);
    expect(onChange).toHaveBeenCalledTimes(1);
    const { rerender, container } = first;
    rerender(<SlideToConfirm label={LABEL} onChange={onChange} state="loading" />);
    const track = container.querySelector('.mds-slide-confirm') as HTMLButtonElement;
    expect(track.getAttribute('aria-busy')).toBe('true');
    expect(track.getAttribute('aria-disabled')).toBe('true');
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    expect(knob.style.transform).toBe(`translateX(${-MAX}px)`);
    expect(container.querySelector('.mds-slide-confirm-spinner')).not.toBeNull();
    // A new drag on the busy track does nothing.
    fireEvent.pointerDown(knob, { clientX: HANDLE_CENTER_X, pointerId: 1 });
    fireEvent.pointerMove(knob, { clientX: HANDLE_CENTER_X - 100, pointerId: 1 });
    fireEvent.pointerUp(knob, { pointerId: 1 });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('loading from the SHEET path still pins (measured without any drag)', () => {
    const onChange = vi.fn();
    const { container } = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(container);
    fireEvent.click(container.querySelector('.mds-slide-confirm') as HTMLElement);
    // MICRO-R7 12 §2: the pair rides .mds-sheet-buttons — the consequential
    // action stays the SECOND (الآمن أولاً).
    const sheetConfirm = container.querySelectorAll('.mds-sheet-buttons .mds-button')[1];
    fireEvent.pointerDown(sheetConfirm);
    fireEvent.pointerUp(sheetConfirm);
    expect(onChange).toHaveBeenCalledTimes(1);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    expect(knob.style.transform).toBe(`translateX(${-MAX}px)`);
  });

  it('done draws the ✓ with check-draw and hides the label (§1.13-4)', () => {
    const onChange = vi.fn();
    const first = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(first.container);
    const { rerender, container } = first;
    rerender(<SlideToConfirm label={LABEL} onChange={onChange} state="done" />);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    expect(knob.style.transform).toBe(`translateX(${-MAX}px)`);
    expect(container.querySelector('.mds-slide-confirm-check svg')).not.toBeNull();
    expect(container.querySelector('.mds-slide-confirm-check')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'SlideToConfirm.css'), 'utf8');
    expect(css).toContain('var(--mds-motion-check-draw)');
    /* ح25 signs the curve: bare check-draw + ease-out (A8/F5.6). */
    expect(css).toMatch(/var\(--mds-motion-check-draw\)\s+ease-out/);
  });

  it('back to idle: the handle returns to the start', () => {
    const onChange = vi.fn();
    const first = render(<SlideToConfirm label={LABEL} onChange={onChange} />);
    mockGeometry(first.container);
    drag(first.container, MAX * RATIO);
    const { rerender, container } = first;
    rerender(<SlideToConfirm label={LABEL} onChange={onChange} state="loading" />);
    rerender(<SlideToConfirm label={LABEL} onChange={onChange} state="idle" />);
    const knob = container.querySelector('.mds-slide-confirm-handle') as HTMLElement;
    expect(knob.style.transform).toBe('translateX(0px)');
  });

  it('the CSS rides the spec tokens only (track/handle/motion, ds-raw-values)', () => {
    const css = readFileSync(join(__dirname, 'SlideToConfirm.css'), 'utf8');
    expect(css).toContain('var(--mds-size-touch-driver)');
    expect(css).toContain('var(--mds-color-brand-selected-bg)');
    expect(css).toContain('var(--mds-color-brand-anchor)');
    expect(css).toContain('var(--mds-color-on-anchor)');
    expect(css).toContain('var(--mds-color-disabled-bg)');
    expect(css).toContain('var(--mds-color-disabled-fg)');
    expect(css).toContain('var(--mds-motion-duration-md)');
    expect(css).toContain('var(--mds-motion-hold-confirm-ms)');
    expect(css).toContain('var(--mds-motion-spinner)');
  });

  it('reduced motion rests the ring, the spinner and the check (§1.13 + motion levels)', () => {
    const css = readFileSync(join(__dirname, 'SlideToConfirm.css'), 'utf8');
    const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion'));
    expect(reduced).toContain('animation: none');
  });
});
