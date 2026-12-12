/**
 * use-visual-viewport.test.tsx — the viewport heuristic's contracts (27.4)
 * and the #38 repair round's two measured defects:
 *   - the transient whole-innerHeight "keyboard" (a viewport height of 0
 *     during a screen transition) must read as NO keyboard — it pinned
 *     the ActionBar above the top of the screen (y = −77, 3/3 visits);
 *   - the first read inside the effect rides a stable frame
 *     (requestAnimationFrame), never the mount frame.
 * Also the standing contracts: the real keyboard height is derived from
 * innerHeight − (height + offsetTop); a missing API leaves the window
 * defaults (no keyboard).
 */
import { act, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useVisualViewport } from './use-visual-viewport';

function ViewportProbe({ onState }: { onState: (s: ReturnType<typeof useVisualViewport>) => void }) {
  const state = useVisualViewport();
  onState(state);
  return <div data-testid="probe" />;
}

function stubViewport({
  height,
  offsetTop = 0,
  scale = 1,
}: {
  height: number;
  offsetTop?: number;
  scale?: number;
}) {
  const listeners: Record<string, EventListener> = {};
  const viewport = {
    height,
    offsetTop,
    scale,
    addEventListener: (_: string, l: EventListener) => {
      listeners[_] = l;
    },
    removeEventListener: () => undefined,
  };
  return { viewport: viewport as unknown as VisualViewport, listeners };
}

describe('useVisualViewport (27.4 + the #38 repair round)', () => {
  let realViewport: VisualViewport | null;
  let realInnerHeight: number;

  beforeEach(() => {
    realViewport = window.visualViewport ?? null;
    realInnerHeight = window.innerHeight;
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, 'innerHeight', {
      value: realInnerHeight,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(window, 'visualViewport', {
      value: realViewport,
      configurable: true,
      writable: true,
    });
  });

  it('derives the real keyboard height from the visible rectangle', () => {
    const { viewport } = stubViewport({ height: window.innerHeight - 300 });
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true, writable: true });
    const states: ReturnType<typeof useVisualViewport>[] = [];
    const { unmount } = render(<ViewportProbe onState={(s) => states.push(s)} />);
    act(() => {
      vi.advanceTimersByTime(30);
      vi.advanceTimersByTime(30);
    });
    expect(states[states.length - 1].keyboardHeight).toBe(300);
    unmount();
  });

  it('#38 — a keyboard as tall as the window itself never exists: the transient whole-height reading reads as NO keyboard', () => {
    const { viewport } = stubViewport({ height: 0 }); // the transition artifact
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true, writable: true });
    const states: ReturnType<typeof useVisualViewport>[] = [];
    const { unmount } = render(<ViewportProbe onState={(s) => states.push(s)} />);
    act(() => {
      vi.advanceTimersByTime(30);
      vi.advanceTimersByTime(30);
    });
    // BEFORE the repair this was the full innerHeight and the bar
    // mounted above the top of the screen; the impossible value is 0.
    expect(states[states.length - 1].keyboardHeight).toBe(0);
    unmount();
  });

  it('#38 — the first read rides a stable frame, never the mount frame', () => {
    const { viewport } = stubViewport({ height: window.innerHeight - 250 });
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true, writable: true });
    const states: ReturnType<typeof useVisualViewport>[] = [];
    const { unmount } = render(<ViewportProbe onState={(s) => states.push(s)} />);
    // the initial render read the viewport once (initialState); the
    // effect's own read is scheduled on a frame, never applied inside
    // the mount call itself
    const afterMount = states.length;
    act(() => {
      vi.advanceTimersByTime(30);
    });
    expect(states.length).toBe(afterMount + 1); // exactly one deferred read
    expect(states[states.length - 1].keyboardHeight).toBe(250);
    unmount();
  });

  it('a missing API leaves the window defaults (no keyboard)', () => {
    Object.defineProperty(window, 'visualViewport', { value: undefined, configurable: true, writable: true });
    const states: ReturnType<typeof useVisualViewport>[] = [];
    const { unmount } = render(<ViewportProbe onState={(s) => states.push(s)} />);
    act(() => {
      vi.advanceTimersByTime(30);
      vi.advanceTimersByTime(30);
    });
    const last = states[states.length - 1];
    expect(last.keyboardHeight).toBe(0);
    expect(last.height).toBe(window.innerHeight);
    unmount();
  });

  it('#38 reopened — the doubled layout viewport (mount inside a screen transition) reads as NO keyboard, in the mount frame itself', () => {
    // The measured real artifact (vv-trap-movements.json): visualViewport
    // stays the full 768 while window.innerHeight doubles (1536 = 2×)
    // — the OLD bound (keyboard >= innerHeight) compared against the
    // very value that is poisoned and let a "keyboard" of 768 through,
    // pinning the bar at bottom: calc(768px…) above the top of the
    // screen. The physical bound (keyboard >= the visible height) reads
    // it as NO keyboard — including the synchronous mount-frame read.
    const full = window.innerHeight;
    const { viewport } = stubViewport({ height: full });
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true, writable: true });
    Object.defineProperty(window, 'innerHeight', { value: full * 2, configurable: true, writable: true });
    const states: ReturnType<typeof useVisualViewport>[] = [];
    const { unmount } = render(<ViewportProbe onState={(s) => states.push(s)} />);
    expect(states[0].keyboardHeight).toBe(0); // the mount frame itself
    act(() => {
      vi.advanceTimersByTime(17);
      vi.advanceTimersByTime(17);
      vi.advanceTimersByTime(17);
    });
    expect(states[states.length - 1].keyboardHeight).toBe(0);
    unmount();
  });

  it('#38 reopened — no event ever fires in the decay: the settle loop re-reads until the layout viewport is back', () => {
    // The measured decay, scaled to jsdom's 768: innerHeight 1536 (2×),
    // then 808 (a bogus "keyboard" of 40 that passes every bound), then
    // back to 768 — and Chromium dispatches NO resize event anywhere in
    // it (only rAF polling saw the changes). The first-read settle loop
    // must keep re-reading on rAF and land on the TRUE value (0) without
    // a single event — the event listeners in the stub are never called.
    const full = window.innerHeight; // 768 in jsdom
    const { viewport, listeners } = stubViewport({ height: full });
    expect(Object.keys(listeners).length).toBe(0); // no events will fire
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true, writable: true });
    const setIH = (v: number) =>
      Object.defineProperty(window, 'innerHeight', { value: v, configurable: true, writable: true });

    const states: ReturnType<typeof useVisualViewport>[] = [];
    const { unmount } = render(<ViewportProbe onState={(s) => states.push(s)} />);
    setIH(full * 2); // the doubled phase (~9 frames measured)
    act(() => {
      vi.advanceTimersByTime(17 * 9);
    });
    setIH(full + 40); // the bogus 40px "keyboard" phase (~2 frames)
    act(() => {
      vi.advanceTimersByTime(17 * 2);
    });
    setIH(full); // the true steady value — no event announces it
    act(() => {
      vi.advanceTimersByTime(17 * 12);
    });
    const last = states[states.length - 1];
    expect(last.keyboardHeight).toBe(0); // the settle loop landed on the truth
    // and no transient reading ever claimed a keyboard as tall as the
    // visible rectangle (the off-screen pin):
    expect(states.every((s) => s.keyboardHeight < full)).toBe(true);
    unmount();
  });
});
