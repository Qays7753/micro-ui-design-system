/**
 * use-visual-viewport.ts — track window.visualViewport (BRIEF 27.4).
 *
 * Used by bars that must stay above the keyboard (ActionBar) and by fields
 * that must remain visible while typing. The keyboard height is a heuristic:
 * innerHeight − (viewport height + offsetTop), clamped at 0 — the standard
 * visualViewport technique (the brief mandates the behavior, not the math).
 *
 * #38 (the repair round): the FIRST read used to trust a single
 * moment-in-time value, so a bar mounting DURING a screen transition could
 * capture a transient artifact and mount above the top of the screen
 * (getBoundingClientRect().y = −77 on 390×844, 3/3 visits). That repair
 * normalized one artifact (a viewport height of 0) and deferred the first
 * read to a stable frame (requestAnimationFrame).
 *
 * #38 (REOPENED — the sim's touch_audit kept reproducing it on a build that
 * contains the repair): the lab page only ever produced the height-0
 * artifact. The REAL screen-transition artifact, captured frame-by-frame on
 * the simulation (reports/ds-repair-1/vv-trap-movements.json), is the
 * opposite: `visualViewport.height` stays 844 while the LAYOUT viewport
 * (window.innerWidth/innerHeight) is transient — innerHeight doubles to
 * 1688 for ~140ms, then decays (884, 858) back to 844 — and Chromium
 * dispatches NO resize event anywhere in that decay (every change below
 * arrived through rAF polling alone; the event listeners never fired).
 * Both halves of the repair were calibrated on the wrong artifact:
 *   - the impossible-value yardstick was `window.innerHeight` — the very
 *     value that is poisoned in the real artifact (844 >= 1688 is false,
 *     so the doubled reading sailed through as a "keyboard" of 844px and
 *     pinned the bar at bottom: calc(844px…), i.e. y = −77, forever).
 *     The physical yardstick is the VISUAL viewport height: an on-screen
 *     keyboard can never be as tall as the visible rectangle itself —
 *     nothing would be left visible — so keyboardHeight >= viewport.height
 *     reads as NO keyboard. The doubled layout viewport is caught by it
 *     (keyboard == the full visible height); real keyboards (always well
 *     under the visible height) are not.
 *   - deferring to ONE frame is not enough either: the decay changes
 *     value from frame to frame with no event to correct a read that
 *     lands on an intermediate frame (884 → a "keyboard" of 40px that
 *     then sticks forever). The first read is therefore a SETTLE LOOP:
 *     it re-reads on rAF until the reading is stable, and only then
 *     hands over to the event listeners. A positive reading needs 10
 *     stable frames (~170ms — a real keyboard's height is stable
 *     indefinitely, while the decay phases never lasted that long), so
 *     transient positives from the decay are re-read away. A zero reading
 *     only stops the loop when the layout viewport itself shows its settled
 *     signature (innerHeight === height + offsetTop — the doubled/decaying
 *     layout viewport never shows it), so a bar mounting over a REAL
 *     keyboard while the transition poisons the first frames still lands
 *     on the true keyboard height before the bound expires. The loop is
 *     bounded (150 frames) and updates state only when a value changes.
 */
import { useEffect, useState } from 'react';

export interface VisualViewportState {
  /** Layout height of the visual viewport in px. */
  readonly height: number;
  /** Top offset of the visual viewport within the layout viewport in px. */
  readonly offsetTop: number;
  /** Pinch-zoom scale. */
  readonly scale: number;
  /**
   * Estimated on-screen keyboard height in px (heuristic, see file docs).
   * 0 when the keyboard is closed or the API is unavailable.
   */
  readonly keyboardHeight: number;
}

/** Frames a ZERO reading must hold before the settle loop stops (#38). */
const ZERO_STABLE_FRAMES = 3;
/** Frames a POSITIVE reading must hold before the settle loop trusts it. */
const POSITIVE_STABLE_FRAMES = 10;
/** Hard bound on the settle loop (~2.5s at 60fps). */
const MAX_SETTLE_FRAMES = 150;

const initialState = (): VisualViewportState => {
  if (typeof window === 'undefined' || !window.visualViewport) {
    return {
      height: typeof window === 'undefined' ? 0 : window.innerHeight,
      offsetTop: 0,
      scale: 1,
      keyboardHeight: 0,
    };
  }
  return readViewport(window.visualViewport);
};

function readViewport(viewport: VisualViewport): VisualViewportState {
  const height = viewport.height;
  const offsetTop = viewport.offsetTop;
  let keyboardHeight = Math.max(0, window.innerHeight - height - offsetTop);
  // #38 — two readings are physically impossible and read as NO keyboard:
  // a keyboard as tall as the layout viewport (the height-0 artifact, where
  // the heuristic returns the whole innerHeight), and — the reopened case —
  // a keyboard as tall as the VISUAL viewport itself (the doubled layout
  // viewport during a screen transition, where innerHeight is the poisoned
  // value). Nothing visible would remain in either case; a real keyboard
  // is always well under the visible rectangle, so both bounds are safe.
  if (keyboardHeight >= window.innerHeight || keyboardHeight >= height) {
    keyboardHeight = 0;
  }
  return { height, offsetTop, scale: viewport.scale, keyboardHeight };
}

/** Subscribe to the visual viewport; safe when the API is missing. */
export function useVisualViewport(): VisualViewportState {
  const [state, setState] = useState<VisualViewportState>(initialState);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return; // state stays at the window defaults

    const update = () => setState(readViewport(viewport));

    // #38 (reopened) — the first read cannot be a single frame: during a
    // screen transition the layout viewport itself is transient and NO
    // viewport event fires anywhere in the decay (measured: only rAF
    // polling saw it), so a read that lands on an intermediate frame
    // sticks forever. Re-read on rAF until the reading holds long enough
    // (see the constants), then hand over to the event listeners.
    let raf = 0;
    let stable = 0;
    let runs = 0;
    let lastKey: string | null = null;
    let lastState: VisualViewportState | null = null;
    const firstRead = () => {
      const s = readViewport(viewport);
      if (
        !lastState ||
        s.height !== lastState.height ||
        s.offsetTop !== lastState.offsetTop ||
        s.keyboardHeight !== lastState.keyboardHeight ||
        s.scale !== lastState.scale
      ) {
        lastState = s;
        setState(s);
      }
      const key = `${s.height}|${s.offsetTop}|${s.keyboardHeight}`;
      stable = key === lastKey ? stable + 1 : 0;
      lastKey = key;
      runs += 1;
      // The settled signature of the layout viewport: innerHeight matches
      // the visible rectangle exactly. The doubled/decaying layout viewport
      // of a transition never shows it, so a zero reading alone (which the
      // physical bound can produce from poisoned frames) never stops the
      // loop while the layout viewport is still in flux.
      const settled = window.innerHeight === s.height + s.offsetTop;
      const done = s.keyboardHeight > 0 ? stable >= POSITIVE_STABLE_FRAMES : settled && stable >= ZERO_STABLE_FRAMES;
      if (!done && runs < MAX_SETTLE_FRAMES) {
        raf = requestAnimationFrame(firstRead);
      }
    };
    raf = requestAnimationFrame(firstRead);
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      cancelAnimationFrame(raf);
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return state;
}
