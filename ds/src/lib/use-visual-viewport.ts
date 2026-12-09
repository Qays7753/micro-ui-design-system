/**
 * use-visual-viewport.ts — track window.visualViewport (BRIEF 27.4).
 *
 * Used by bars that must stay above the keyboard (ActionBar) and by fields
 * that must remain visible while typing. The keyboard height is a heuristic:
 * innerHeight − (viewport height + offsetTop), clamped at 0 — the standard
 * visualViewport technique (the brief mandates the behavior, not the math).
 *
 * #38 (the repair round): the FIRST read used to trust a single
 * moment-in-time value. A bar mounting DURING a screen transition could
 * capture a transient artifact — the viewport reporting height 0 for one
 * frame, so the heuristic returned the WHOLE innerHeight as the keyboard
 * (844px on a 390×844 phone) and the bar's keyboardPin mounted above the
 * top of the screen (getBoundingClientRect().y = −77) until some later
 * viewport event arrived — and none fires on its own once the transition
 * settles (the O-04 «احجز توصيلاً» bar was untouchable, 3/3 visits). Two
 * repairs, both required by the measured evidence:
 *   - the impossible value is normalized: a keyboard as tall as the
 *     window itself never exists — such a reading is "not laid out yet"
 *     and reads as NO keyboard (0); the real value arrives with the next
 *     update, never from the poisoned frame;
 *   - the first read inside the effect is deferred to a stable frame
 *     (requestAnimationFrame), out of the mount frames where the
 *     transient artifact lives (measured: one extra evaluate before the
 *     touch made the very same mount read healthy).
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
  // #38 — a keyboard as tall as the window itself never exists: the
  // whole-innerHeight reading is the transient "not laid out yet"
  // artifact (a height of 0, or a height leaving nothing visible), not
  // a keyboard. It reads as NO keyboard; the true value arrives with
  // the deferred first read or any later viewport event.
  if (keyboardHeight >= window.innerHeight) {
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
    // #38 — the first read rides a STABLE frame, never the mount frame:
    // a synchronous read here lands inside the screen transition where
    // the poisoned value lives (the artifact never survives a frame).
    const firstRead = requestAnimationFrame(update);
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      cancelAnimationFrame(firstRead);
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return state;
}
