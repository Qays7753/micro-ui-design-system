/**
 * useMonthFold — MICRO-ORDERS-CALENDAR-1.0 Part B (ب1–ب5): the fold
 * engine's own contract. A STUB grid handle (the same imperative
 * surface the real MonthGrid exposes) so the tests read the engine's
 * logic — the clamp, the boundary flip, the toggle's target, and the
 * horizontal swipe's axis lock and direction — without the DOM's
 * geometry.
 */
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useMonthFold } from './useMonthFold';
import type { MonthGridFoldHandle } from './MonthGrid.types';

afterEach(() => {
  cleanup();
  document.documentElement.scrollTop = 0;
  vi.restoreAllMocks();
});

function makeHandle(overrides?: Partial<MonthGridFoldHandle>): {
  handle: MonthGridFoldHandle;
  setFold: ReturnType<typeof vi.fn>;
} {
  const setFold = vi.fn();
  const handle: MonthGridFoldHandle = {
    setFold,
    foldDistance: () => 176,
    isFolded: () => false,
    root: () => null,
    ...overrides,
  };
  return { handle, setFold };
}

function flushFrames(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}

describe('useMonthFold — the fold engine (ب1–ب5)', () => {
  it('the scroll path draws the clamped fold once per frame — setFold reads the page\'s own scroll (ب2/ب3-6)', async () => {
    const { handle, setFold } = makeHandle();
    const ref = { current: handle };
    const { result } = renderHook(() => useMonthFold({ grid: ref }));
    expect(result.current.isWeek).toBe(false);
    setFold.mockClear();
    await act(async () => {
      document.documentElement.scrollTop = 88;
      window.dispatchEvent(new Event('scroll'));
      await flushFrames();
    });
    expect(setFold).toHaveBeenCalledWith(88);
    // the clamp: beyond D draws D (ب2's c)
    await act(async () => {
      document.documentElement.scrollTop = 999;
      window.dispatchEvent(new Event('scroll'));
      await flushFrames();
    });
    expect(setFold).toHaveBeenCalledWith(176);
  });

  it('the week state flips at the boundary only — the React re-render rides the mode change, not the frame', async () => {
    const { handle } = makeHandle();
    const ref = { current: handle };
    const { result } = renderHook(() => useMonthFold({ grid: ref }));
    await act(async () => {
      document.documentElement.scrollTop = 176;
      window.dispatchEvent(new Event('scroll'));
      await flushFrames();
    });
    expect(result.current.isWeek).toBe(true);
    await act(async () => {
      document.documentElement.scrollTop = 87;
      window.dispatchEvent(new Event('scroll'));
      await flushFrames();
    });
    expect(result.current.isWeek).toBe(false);
  });

  it('the toggle scrolls to the full fold open, and back to the top when folded (ب1)', async () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = (() => ({
      matches: true,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    } as unknown as MediaQueryList)) as unknown as typeof window.matchMedia;
    try {
      const { handle } = makeHandle();
      const ref = { current: handle };
      const { result } = renderHook(() => useMonthFold({ grid: ref }));
      act(() => result.current.toggle());
      expect(document.documentElement.scrollTop).toBe(176);
      // folded now: the toggle returns to the month
      const folded = makeHandle({ foldDistance: () => 176, isFolded: () => true });
      const foldedRef = { current: folded.handle as MonthGridFoldHandle };
      const foldedHook = renderHook(() => useMonthFold({ grid: foldedRef }));
      act(() => foldedHook.result.current.toggle());
      expect(document.documentElement.scrollTop).toBe(0);
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('scrollTo snaps the page for ج3\'s picks: the new D in the same frame, no half fold', async () => {
    const { handle } = makeHandle();
    const ref = { current: handle };
    const { result } = renderHook(() => useMonthFold({ grid: ref }));
    act(() => result.current.scrollTo('week'));
    expect(document.documentElement.scrollTop).toBe(176);
    act(() => result.current.scrollTo('month'));
    expect(document.documentElement.scrollTop).toBe(0);
  });

  it('the horizontal swipe: right brings the NEXT month at the open state (decision 6), and the axis lock keeps the vertical the browser\'s (ب5)', async () => {
    const onMonthStep = vi.fn();
    const root = document.createElement('div');
    document.body.appendChild(root);
    const { handle } = makeHandle({ root: () => root });
    const ref = { current: handle };
    renderHook(() => useMonthFold({ grid: ref, onMonthStep }));
    const touch = (type: string, coords: { x: number; y: number }, key: 'touches' | 'changedTouches'): void => {
      const event = new Event(type, { bubbles: true });
      Object.defineProperty(event, key, { value: [{ clientX: coords.x, clientY: coords.y }] });
      root.dispatchEvent(event);
    };
    // a rightward swipe: dx 72 > 48 and > 2× the vertical — the NEXT step
    await act(async () => {
      touch('touchstart', { x: 100, y: 200 }, 'touches');
      touch('touchmove', { x: 150, y: 204 }, 'touches');
      touch('touchend', { x: 172, y: 205 }, 'changedTouches');
    });
    expect(onMonthStep).toHaveBeenCalledWith(1);
    // a leftward swipe: the PREVIOUS step
    await act(async () => {
      touch('touchstart', { x: 172, y: 200 }, 'touches');
      touch('touchmove', { x: 120, y: 204 }, 'touches');
      touch('touchend', { x: 100, y: 205 }, 'changedTouches');
    });
    expect(onMonthStep).toHaveBeenCalledWith(-1);
    // a vertical-dominant drag never steps the month (the browser owns it)
    onMonthStep.mockClear();
    await act(async () => {
      touch('touchstart', { x: 100, y: 200 }, 'touches');
      touch('touchmove', { x: 110, y: 240 }, 'touches');
      touch('touchend', { x: 120, y: 280 }, 'changedTouches');
    });
    expect(onMonthStep).not.toHaveBeenCalled();
    // too short: below the 48 threshold
    await act(async () => {
      touch('touchstart', { x: 100, y: 200 }, 'touches');
      touch('touchmove', { x: 120, y: 202 }, 'touches');
      touch('touchend', { x: 130, y: 204 }, 'changedTouches');
    });
    expect(onMonthStep).not.toHaveBeenCalled();
    root.remove();
  });

  it('the horizontal swipe steps the WEEK at the full fold (ج3: ±7 days)', async () => {
    const onWeekStep = vi.fn();
    const onMonthStep = vi.fn();
    const root = document.createElement('div');
    document.body.appendChild(root);
    const { handle } = makeHandle({ root: () => root, isFolded: () => true });
    const ref = { current: handle };
    renderHook(() => useMonthFold({ grid: ref, onMonthStep, onWeekStep }));
    const touch = (type: string, coords: { x: number; y: number }, key: 'touches' | 'changedTouches'): void => {
      const event = new Event(type, { bubbles: true });
      Object.defineProperty(event, key, { value: [{ clientX: coords.x, clientY: coords.y }] });
      root.dispatchEvent(event);
    };
    await act(async () => {
      touch('touchstart', { x: 100, y: 200 }, 'touches');
      touch('touchmove', { x: 150, y: 204 }, 'touches');
      touch('touchend', { x: 172, y: 205 }, 'changedTouches');
    });
    expect(onWeekStep).toHaveBeenCalledWith(1);
    expect(onMonthStep).not.toHaveBeenCalled();
    root.remove();
  });
});
