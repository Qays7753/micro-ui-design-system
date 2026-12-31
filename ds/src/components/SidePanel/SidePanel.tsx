/**
 * SidePanel — the account side panel (ACCOUNT-PANEL-1.0 §ج, ب2/ب3 —
 * PLAN-DELIVERY unit أ16).
 *
 * - Container only, like Sheet: the header (EntityMark lg, the name, the
 *   close IconButton) and the sections are the app's composition of
 *   existing components; the library renders the shell.
 * - From the inline-START edge (`inset-inline-start: 0`, the right in
 *   RTL — the entry's own side): width = 100% − size.side-panel-gap capped
 *   at size.side-panel-max-width, so the visible scrim strip stays wider
 *   than size.touch-min on every phone (the closing press); full height;
 *   the content-facing (inline-END) corner pair radius.xl, the edge pair
 *   flat; elevation-float; canvas background with white surfaces inside,
 *   exactly the Sheet anatomy; ONE scroll area — the whole panel scrolls,
 *   the header rides WITH it — with overscroll-behavior contain; safe
 *   areas + layout.sheet-padding on every side (ب2).
 * - Layers: the panel layer.sheet, the scrim layer.scrim; a sheet opened
 *   from the panel takes sheet-2/scrim-2 — Sheet.tsx reads the shared
 *   side-panel-live registry for that level.
 * - Open by PRESS only — never an edge swipe (the iOS back gesture stays
 *   the app's own): `open=true` mounts the entrance (translateX(hide)→0,
 *   the scrim fading with it, motion.emphasized — the library's 360ms
 *   family motion, h05's lg on the horizontal axis; the addendum's
 *   "micro" curve is not a token and the spec adds none); reduced motion
 *   fades opacity over the fade token instead.
 * - Closes FIVE ways (ب3): scrim press, drag, Escape, the app's own close
 *   button (its header) / Android back (its history entry — documented in
 *   the README: the APP pushes a history entry at open and closes on
 *   popstate through open=false or the node's close()) — the library's
 *   own paths (scrim/drag/Escape) ride requestDismiss: the exit motion
 *   plays FIRST (translateX→hide, exit tokens — Sheet's own exit
 *   numbers), THEN onDismiss fires (the app flips open), and onClosed
 *   fires when the exit has landed (fallback timer: a panel never
 *   orphans, #21's lesson).
 * - Drag (h07 on the horizontal axis): from ANYWHERE in the panel,
 *   horizontally, locked after 8px (motion.press-cancel-px) with no
 *   vertical lead — toward the start edge the panel follows the finger
 *   1:1 and the scrim dims with 1 − distance/width; toward the screen
 *   interior the rubber band rides gesture.overdrag-factor 0.25 capped
 *   at gesture.overdrag-max 24 (the MOTION-ADDENDUM h07 numbers the
 *   account spec names; tokens.json carries no gesture group and the
 *   spec adds none). Released past motion.sheet-dismiss-drag-ratio 0.3
 *   of the width or faster than velocity 0.6px/ms → dismiss; else the
 *   return springs with the `standard` motion (h07's return rule).
 *   Children's own use-press cancels at the same 8px, so rows
 *   pressed-turned-dragged never fire; a drag that locked suppresses
 *   its trailing click so releasing the finger on a row never
 *   activates it.
 * - While open: the background outside is inert (ق2's walk — the TabBar
 *   leaves the interaction tree) and Tab is trapped inside (ب3: the wrap
 *   is explicit on top of the inert screen); focus lands on the
 *   panel's own CONTAINER after the entrance's transitionend (R2-A2,
 *   immediately under reduced motion) and returns to the opener after
 *   onClosed.
 * - The scrim guards the Sheet discipline: the ghost click of the very
 *   tap that OPENED the panel is ignored (#17's module-level witness —
 *   pointer events were seen on the page, the bare click path never
 *   runs), and for motion.sheet-open-settle after the open the scrim
 *   ignores even the finger's own pair (#16's owner decision: two fast
 *   taps on the opener cannot close what the first opened).
 * - Escape: answered only when the panel is the TOP overlay — a real
 *   sheet mounted over it owns the keystroke instead (elementFromPoint
 *   at the panel's center: the sheet's scrim covers it), and the lab's
 *   inline SPECIMEN sheets (re-hosted static presentations) never do.
 */
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  sidePanelClosed,
  sidePanelOpened,
} from '../../lib/side-panel-live';
import { useDensity } from '../../lib/density';
import { getToken } from '../../tokens/tokens';
import { CloseIcon } from '../../icons';
import { IconButton } from '../IconButton/index';
import { t } from '../../i18n/ar';
import type { SidePanelHandle, SidePanelProps } from './SidePanel.types';
import './SidePanel.css';

/** Live panel registry: mount order decides who answers Escape. */
const livePanels = new Set<symbol>();

/** Ghost-click witness (DIAGNOSIS-PHONE #17, the Sheet discipline): has
 *  this page EVER delivered a pointerdown — a property of the PAGE, not
 *  of any one panel. Armed at MODULE level so it has already seen the
 *  pointerdown of the very tap that OPENS the first panel (it lands on
 *  the opener, before any scrim exists). The trailing ghost click of
 *  that tap arrives with no scrim pair of its own and is ignored. */
const pointerEventsLive = { seen: false };
if (typeof document !== 'undefined') {
  document.addEventListener(
    'pointerdown',
    () => {
      pointerEventsLive.seen = true;
    },
    true,
  );
}

/** Movement (px) that locks a horizontal drag — motion.press-cancel-px
 *  (8) from tokens.json by name through getToken, no raw value. */
const PRESS_CANCEL_PX: number = getToken('motion.press-cancel-px');

/** The scrim's own pointer pair (the Sheet #1 discipline): a real tap
 *  pairs pointerdown/up on the scrim itself. */
const scrimPointer = { current: null as number | null };

export function SidePanel({
  open,
  presentation = false,
  onDismiss,
  onClosed,
  labelledBy,
  title,
  closeLabel,
  layout = 'default',
  children,
  className,
  id,
  style,
  ref,
  ...rest
}: SidePanelProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  /* MICRO-R7 13 §2: the fixed head's hairline — `head--scrolled` rides
     the BODY's scrollTop (the scroll moved from the panel to the body).
     23.16's own rule for top bars, like barScrolled in Sheet.tsx. */
  const [headScrolled, setHeadScrolled] = useState(false);
  /* The component's own head title id (the panel's accessible name). */
  const titleId = useId();

  /** Presence (the overlay's own lifetime, driven by `open` and by every
   *  close path): `hidden` = nothing in the DOM; `shown` = open; `closing`
   *  = the exit motion is on screen. Adjusted DURING RENDER on the prop's
   *  edge (React's own "adjust state when a prop changes" pattern): a
   *  false `open` — the app's own close, Android back's popstate —
   *  begins the exit instead of vanishing instantly, exactly the way the
   *  scrim/drag/Escape paths do. */
  const [presence, setPresence] = useState<'hidden' | 'shown' | 'closing'>(open ? 'shown' : 'hidden');
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open && presence !== 'shown') {
      // The rising edge: a fresh open, or a reopen that CANCELS an exit
      // still in flight (the panel comes back instead of dying under the
      // finger). A panel that already closed while `open` stayed true (the
      // app ignored onDismiss) does NOT spring back on its own — the app
      // cycles `open` to show it again.
      setPresence('shown');
    } else if (!open && presence === 'shown') {
      setPresence('closing');
    }
  }
  /** On the screen (shown OR the exit still playing): the overlay
   *  registration and the inert walk ride this whole span. */
  const onScreen = presence !== 'hidden';
  /** The exit is in flight (the exit class carries the exit transition). */
  const closing = presence === 'closing';
  /** The entrance class: applied one frame after mounting (the mount
   *  frame renders the panel at the hidden edge so the entrance actually
   *  transitions), removed the moment the exit starts. */
  const [entered, setEntered] = useState(false);
  /** A horizontal drag is locked: no transition while the finger is down. */
  const [dragging, setDragging] = useState(false);
  /** The drag-release return springs with the standard motion (h07). */
  const [returning, setReturning] = useState(false);
  /** The drag's physical translate (px, toward the hiding edge positive). */
  const [dragOffset, setDragOffset] = useState(0);

  /** The latest callbacks — long-lived listeners must never hold stale
   *  closures (the Sheet discipline: write in effects, never in render). */
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);
  const onClosedRef = useRef(onClosed);
  useEffect(() => {
    onClosedRef.current = onClosed;
  }, [onClosed]);

  const openerRef = useRef<HTMLElement | null>(null);
  /** The newborn settle window (#16, the owner's token read from CSS). */
  const openedAtRef = useRef(0);
  const quietMsRef = useRef(0);
  /** Whether a drag locked in this gesture (click suppression guard). */
  const dragLockedRef = useRef(false);
  /** بند 227 (عطل لمس المنسق): هدف آخر pointerdown داخل اللوحة. نقرة
   *  المستخدم (ونقرة التوافق التي يولّدها usePress بعد زوجها، ونقرات
   *  الاختبارات غير الموثوقة) هدفها هدف هبوطها أو ما يحويه، أما نقرة
   *  الافتتاح الشبحية فهدف هبوطها الفاتح خارج اللوحة — والنقرة تُعاد
   *  توجيهها تحت الإصبع إلى ما فتح تحتها (صورة الحساب) فتفتح طبقة
   *  ثانية بتقليل الحركة حيث يظهر كل شيء فورًا. فالشبح وحده بلا هدف
   *  هبوط داخل اللوحة يُكتم. */
  const pairTargetRef = useRef<Element | null>(null);
  /** The static-presentation opt-out (the lab's specimen stage): a
   *  re-hosted presentation shows the anatomy without taking the page
   *  hostage — no scrim close, no drag, no Escape, no focus, no
   *  registration, no inert (the Sheet stage discipline, ق2's guard).
   *  The prop is the ONLY switch — a computed-position probe cannot tell
   *  a re-hosted stage from a real overlay in every engine (jsdom
   *  computes 'static' for both), so the stage declares itself. */
  const presentationRef = useRef(false);

  const [token] = useState(() => Symbol('side-panel'));

  /** Direction sign: +1 in RTL (the panel rides the right edge, hiding
   *  is +X), −1 in LTR — read live from the panel's own computed style so
   *  a dir=rtl wrapper anywhere above switches the drag math correctly. */
  const dirSign = useCallback(() => {
    const el = panelRef.current;
    if (!el || typeof window === 'undefined') return 1;
    return (window.getComputedStyle as typeof getComputedStyle)(el).direction === 'ltr' ? -1 : 1;
  }, []);

  /** Finish the close: the panel leaves the screen, focus returns to the
   *  opener (ب3), the dismiss intent (if any) and the completion signal
   *  fire together, and every state resets for the next open. Runs ONLY
   *  from async callbacks (the settle paths), never synchronously. */
  const finishClose = useCallback((fireDismiss: boolean) => {
    setPresence('hidden');
    setEntered(false);
    setDragOffset(0);
    setDragging(false);
    setReturning(false);
    dragLockedRef.current = false;
    openerRef.current?.focus?.();
    if (fireDismiss) onDismissRef.current?.();
    onClosedRef.current?.();
  }, []);

  /** requestDismiss — every close the panel itself initiates (scrim,
   *  drag, Escape, the imperative close()): presence flips to `closing`
   *  and the exit effect below plays the motion, fires onDismiss WITH the
   *  completion (the Sheet contract) — the app flips `open` false
   *  whenever it hears it. A second request while closing is a no-op
   *  (presence is already `closing`).
   *
   *  `fireDismiss` rides a ref so the effect reads the intent of the
   *  close that STARTED it (the scrim/drag/Escape/close() paths fire it;
   *  the app's own `open=false` — its button, Android back — does not:
   *  the app already knows). */
  const fireDismissRef = useRef(false);
  const requestDismiss = useCallback(() => {
    // The static presentation never dismisses (the stage contract).
    if (presentationRef.current) return;
    fireDismissRef.current = true;
    // #49 (the ds-states zombie): a plain `p === 'closing' ? p : 'closing'
    // updater was NOT a no-op when the settle had already left `closing`
    // within the SAME React batch — a scrim tap racing the exit's
    // transitionend read the freshly-updated 'hidden' and resurrected
    // 'closing', so the batch's net change was closing→closing: no new
    // exit effect, no timers, no cleanup — a panel stuck on screen in
    // --closing forever (measured: SETTLE ran, presence never left
    // 'closing', every later close path a live no-op). The guard now
    // answers "start the exit ONLY from 'shown'" — anything else
    // (mid-exit 'closing' or already-gone 'hidden') passes through
    // untouched, and the documented "second request while closing is a
    // no-op" finally holds inside a batch too.
    setPresence((p) => (p === 'shown' ? 'closing' : p));
  }, []);

  const requestDismissRef = useRef(() => {});
  useEffect(() => {
    requestDismissRef.current = requestDismiss;
  }, [requestDismiss]);

  /** THE EXIT (ح06 — one effect, every trigger: the scrim/drag/Escape
   *  paths, the imperative close(), and the app's own `open=false`
   *  including Android back's popstate). Entering `closing` writes the
   *  exit target inline (fully past the start edge, from wherever a drag
   *  left the panel) and settles on ANY property's transitionend with a
   *  parsed-duration fallback (#21: opacity-only reduced exits never
   *  hang; no CSS at all → the fallback settles immediately — a panel
   *  never orphans). */
  const dirSignRef = useRef(dirSign);
  useEffect(() => {
    dirSignRef.current = dirSign;
  }, [dirSign]);
  useEffect(() => {
    if (presence !== 'closing') return undefined;
    const fireDismiss = fireDismissRef.current;
    fireDismissRef.current = false;
    const panel = panelRef.current;
    const scrim = scrimRef.current;
    if (panel) {
      // The exit target: fully past the start edge. Written inline (the
      // drag offset may still be smaller) so the transition animates from
      // wherever the finger left the panel toward the edge.
      panel.style.transform = `translateX(${100 * dirSignRef.current()}%)`;
    }
    if (scrim) scrim.style.opacity = '0';
    let cancelled = false;
    let el: HTMLElement | null = null;
    let onEnd: ((e: TransitionEvent) => void) | null = null;
    let fallback: ReturnType<typeof setTimeout> | null = null;
    const settle = () => {
      if (cancelled || settled) return;
      settled = true;
      if (el && onEnd) el.removeEventListener('transitionend', onEnd);
      if (fallback !== null) clearTimeout(fallback);
      finishClose(fireDismiss);
    };
    let settled = false;
    const schedule: (cb: () => void) => number =
      typeof requestAnimationFrame === 'function'
        ? (cb) => requestAnimationFrame(cb)
        : (cb) => setTimeout(cb, 0) as unknown as number;
    /* The orphan guard (the ds-states scan flake, this repair round): the
       precise arm — transitionend + the duration-matched fallback — rides
       a requestAnimationFrame that engine quirks under scan load can
       starve (the live panel measured stuck in --closing seconds after
       its exit transform had already landed). A COARSE synchronous
       ceiling settles the exit even when the rAF never fires: read from
       the exit token the same way the quiet window reads its own (#16's
       precedent), four spans plus a cross-frame cushion. The rAF
       callback REPLACES this timer with the precise one; the no-CSS
       world (NaN) keeps the window's own precedent — 0, the instant
       close the no-animation contract already settles on. */
    const rootCs =
      typeof document !== 'undefined' && typeof getComputedStyle === 'function'
        ? getComputedStyle(document.documentElement)
        : null;
    const exitToken = rootCs?.getPropertyValue?.('--mds-motion-exit-lg') ?? '';
    const exitV = parseFloat(exitToken);
    const exitCeil = Number.isNaN(exitV)
      ? 0
      : Math.ceil((exitToken.includes('ms') ? exitV : exitV * 1000) * 4) + 120;
    fallback = setTimeout(settle, exitCeil);
    schedule(() => {
      if (cancelled) return;
      el = panelRef.current;
      if (!el) {
        settle();
        return;
      }
      const cs = typeof getComputedStyle === 'function' ? getComputedStyle(el) : null;
      const duration = (cs as unknown as { transitionDuration?: string } | null)?.transitionDuration ?? '';
      const animated = duration && duration !== '0s' && duration !== '';
      if (!animated) {
        // prefers-reduced-motion (transition: none) or a non-CSS engine:
        // close immediately, never orphan the exit.
        settle();
        return;
      }
      const list = String(duration).split(',');
      let ms = 0;
      for (const part of list) {
        const v = parseFloat(part);
        if (!Number.isNaN(v)) ms = Math.max(ms, part.includes('ms') ? v : v * 1000);
      }
      onEnd = (e: TransitionEvent) => {
        if (e.target !== el) return;
        settle();
      };
      // the precise fallback replaces the coarse orphan guard
      if (fallback !== null) clearTimeout(fallback);
      fallback = setTimeout(settle, Math.ceil(ms * 1.25) + 40);
      el.addEventListener('transitionend', onEnd);
    });
    return () => {
      // A reopen (the open rising edge) cancels the exit: the pending
      // settle dies with the effect instead of closing the panel that
      // just came back.
      cancelled = true;
      if (el && onEnd) el.removeEventListener('transitionend', onEnd);
      if (fallback !== null) clearTimeout(fallback);
    };
  }, [presence, finishClose]);

  // ---- The open session (shown=true): the panel registers in the shared
  // overlay registry (a sheet above takes level 2), the settle window
  // arms, and the REAL fixed overlay inerts everything outside itself
  // (ق2). Cleanup on the panel leaving the screen restores the page — the
  // lab's re-hosted static specimen (position: static) never takes the
  // page hostage and never registers.
  useEffect(() => {
    if (!onScreen) return;
    presentationRef.current = presentation;
    livePanels.add(token);
    if (!presentation) sidePanelOpened(token);
    openedAtRef.current = performance.now();
    // بند 227: هدف الهبوط يُسجَّل داخل اللوحة ويُمسح لأي هبوط خارجها —
    // هبوط الفاتح نفسه (نقرة الافتتاح) خارج اللوحة فيمسح فلا زوج للشبح.
    const onDocDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      pairTargetRef.current =
        panelRef.current && t && panelRef.current.contains(t) ? t : null;
    };
    document.addEventListener('pointerdown', onDocDown, true);
    if (typeof document !== 'undefined') {
      // #16's owner token — read from the computed style; a stubbed
      // getComputedStyle (some test environments) or a page without the
      // library CSS reads nothing and the window is simply off (0),
      // never a raw duration in the source.
      const cs = typeof getComputedStyle === 'function' ? getComputedStyle(document.documentElement) : null;
      const value =
        (cs as unknown as { getPropertyValue?: (n: string) => string } | null)?.getPropertyValue?.(
          '--mds-motion-duration-lg',
        ) ?? '';
      const v = parseFloat(value);
      quietMsRef.current = Number.isNaN(v) ? 0 : value.includes('ms') ? v : v * 1000;
    }
    let inerted: HTMLElement[] | null = null;
    const root = rootRef.current;
    if (
      !presentation &&
      root &&
      typeof window !== 'undefined' &&
      typeof document !== 'undefined' &&
      (window.getComputedStyle as typeof getComputedStyle)(root).position === 'fixed'
    ) {
      inerted = [];
      let node: HTMLElement | null = root.parentElement;
      while (node) {
        for (const sibling of Array.from(node.parentElement?.children ?? [])) {
          if (sibling === node) continue;
          if (sibling instanceof HTMLElement && !sibling.contains(root)) {
            sibling.setAttribute('inert', '');
            inerted.push(sibling);
          }
        }
        node = node.parentElement;
      }
    }
    return () => {
      livePanels.delete(token);
      if (!presentation) sidePanelClosed(token);
      document.removeEventListener('pointerdown', onDocDown, true);
      if (inerted) for (const el of inerted) el.removeAttribute('inert');
    };
    // The session is the panel's own mount-to-screen lifetime (onScreen
    // spans shown AND the exit still playing).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onScreen, token]);

  // ---- The opener: the element focused OUTSIDE the panel when the open
  //  lands (ب3: the focus returns to the entry after the close).
  useEffect(() => {
    if (!onScreen || !open || presence === 'closing') return;
    const active = (document.activeElement as HTMLElement | null) ?? null;
    if (active && rootRef.current && !rootRef.current.contains(active)) {
      openerRef.current = active;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onScreen]);

  // ---- The entrance's class flip: onScreen mounts the DOM at the hidden
  //  edge (no --open class), then two frames later the class lands so
  //  the slide actually transitions (the mount frame must paint first).
  useEffect(() => {
    if (!onScreen || presence === 'closing') return undefined;
    // A reopen that cancelled an exit in flight clears its inline
    // leftovers first (the exit wrote the edge target + the scrim's 0).
    const panel = panelRef.current;
    const scrim = scrimRef.current;
    if (panel) panel.style.transform = '';
    if (scrim) scrim.style.opacity = '';
    const raf: (cb: FrameRequestCallback) => number =
      typeof requestAnimationFrame === 'function'
        ? requestAnimationFrame
        : (cb) => setTimeout(() => cb(performance.now()), 0) as unknown as number;
    const outer = raf(() => {
      raf(() => setEntered(true));
    });
    return () => {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(outer);
    };
  }, [onScreen, presence]);

  // ---- The entrance's completion (h05: focus lands AFTER
  //  transitionend, never before). ANY property settles it (the reduced
  //  fade is opacity-only) and the parsed-duration fallback timer
  //  guarantees it even when the engine swallows the event.
  //  R2-A2 (العين الجديدة؛ قرار المنسّق التنفيذي): the landing target is
  //  the panel's own CONTAINER — never the titled heading. Programmatic
  //  focus() on the named h2 made Chromium paint the keyboard ring
  //  around «اسم المالك» after a TOUCH (measured in owner-menu.png) — a
  //  ring no touch user asked for, on a text that is not an input. The
  //  container (tabIndex=-1) lands the reader's announcement and paints
  //  NO ring (its own :focus-visible is suppressed — the container is
  //  never a Tab target, so the keyboard path keeps its rings on the
  //  real focusables inside). */
  useEffect(() => {
    if (!entered || !onScreen || presence === 'closing') return;
    if (presentationRef.current) return;
    const panel = panelRef.current;
    if (!panel) return;
    const target = panel;
    let settled = false;
    const land = () => {
      if (settled) return;
      settled = true;
      panel.removeEventListener('transitionend', onEnd);
      clearTimeout(fallback);
      target.focus?.();
    };
    const onEnd = (e: TransitionEvent) => {
      if (e.target !== panel) return;
      land();
    };
    const cs = typeof getComputedStyle === 'function' ? getComputedStyle(panel) : null;
    const duration = (cs as unknown as { transitionDuration?: string } | null)?.transitionDuration ?? '';
    const animated = duration && duration !== '0s' && duration !== '';
    let fallback: ReturnType<typeof setTimeout> = setTimeout(() => undefined, 0);
    if (!animated) {
      land();
      clearTimeout(fallback);
      return () => undefined;
    }
    let ms = 0;
    for (const part of String(duration).split(',')) {
      const v = parseFloat(part);
      if (!Number.isNaN(v)) ms = Math.max(ms, part.includes('ms') ? v : v * 1000);
    }
    fallback = setTimeout(land, Math.ceil(ms * 1.25) + 40);
    panel.addEventListener('transitionend', onEnd);
    return () => {
      settled = true;
      panel.removeEventListener('transitionend', onEnd);
      clearTimeout(fallback);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entered, closing, onScreen]);

  // ---- The focus trap (ب3: Tab cycles INSIDE the panel; the screen
  //  outside is inert anyway — the wrap is explicit on top of it).
  useEffect(() => {
    if (!onScreen || presence === 'closing') return;
    const panel = panelRef.current;
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(
        (el) =>
          el.getAttribute('aria-hidden') !== 'true' &&
          !el.hasAttribute('inert') &&
          (window.getComputedStyle as typeof getComputedStyle)(el).visibility !== 'hidden',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const inside = active !== null && panel.contains(active);
      if (e.shiftKey && (!inside || active === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (!inside || active === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    panel.addEventListener('keydown', onKey);
    return () => panel.removeEventListener('keydown', onKey);
  }, [onScreen, presence]);

  // ---- Escape (ب3): answered only while this panel is the TOP overlay —
  //  a real sheet mounted over it covers the panel's center and owns the
  //  keystroke itself (the re-hosted inline specimen sheets never cover
  //  anything), and among panels the last-mounted one answers.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (!onScreen || presence === 'closing' || presentationRef.current) return;
      const panel = panelRef.current;
      if (!panel) return;
      let top: symbol | null = null;
      for (const p of livePanels) top = p;
      if (top !== token) return;
      const rect = panel.getBoundingClientRect();
      if (rect.width > 0 && typeof document.elementFromPoint === 'function') {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + Math.min(rect.height / 2, 400);
        const at = document.elementFromPoint(cx, cy);
        // Something else covers the panel's center: a sheet above owns
        // the Escape — its own listener is the one that answers.
        if (at && !panel.contains(at) && !(rootRef.current?.contains(at) ?? false)) return;
      }
      requestDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onScreen, presence, token, requestDismiss]);

  // ---- MICRO-R7 13 §2: the head's hairline rides the BODY's scroll — a
  // passive listener on the panel's own scrollable body (23.16, the
  // GuestShell/NotificationCenter/Sheet precedent).
  useEffect(() => {
    if (!onScreen || !title) return;
    const body = bodyRef.current;
    if (!body) return;
    const onScroll = () => setHeadScrolled(body.scrollTop > 0);
    body.addEventListener('scroll', onScroll, { passive: true });
    return () => body.removeEventListener('scroll', onScroll);
  }, [onScreen, title]);

  // ---- The horizontal drag (h07 on the panel's axis): tracked with
  //  WINDOW listeners — the interactive children keep their own pointer
  //  capture (use-press), so panel-level React handlers would never see a
  //  move that a pressed row owns.
  const drag = useRef<{
    id: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lastT: number;
    locked: boolean;
    velocity: number;
  } | null>(null);

  const panelWidth = () => panelRef.current?.getBoundingClientRect().width ?? 0;

  const onPanelPointerDown = (e: React.PointerEvent) => {
    if (presentationRef.current) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastT: performance.now(),
      locked: false,
      velocity: 0,
    };
    // A new touch cancels the exit where the panel is (h07
    // interruptible — the Sheet discipline): the drag follows again.
    if (presence === 'closing') {
      const panel = panelRef.current;
      if (panel) panel.style.transform = dragOffset ? `translateX(${dragOffset}px)` : '';
      const scrim = scrimRef.current;
      if (scrim) scrim.style.opacity = '';
      fireDismissRef.current = false;
      setPresence('shown');
      setEntered(true);
    }
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = drag.current;
      if (!d || d.id !== e.pointerId || presence === 'closing') return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      const sign = dirSign();
      if (!d.locked) {
        // The lock: 8px of horizontal intent with no vertical lead —
        // the same press-cancel distance every child's use-press
        // cancels at, so a row pressed then dragged never fires.
        if (entered && Math.abs(dx) >= PRESS_CANCEL_PX && Math.abs(dx) > Math.abs(dy)) {
          d.locked = true;
          dragLockedRef.current = true;
          setDragging(true);
        } else {
          return;
        }
      }
      const now = performance.now();
      const dt = now - d.lastT;
      if (dt > 0) d.velocity = (sign * (e.clientX - d.lastX)) / dt;
      d.lastX = e.clientX;
      d.lastT = now;
      const closingDx = sign * dx;
      let offset: number;
      if (closingDx >= 0) {
        // Toward the start edge: 1:1 with the finger, the scrim dims.
        offset = closingDx;
      } else {
        // Into the screen's interior: the rubber band —
        // gesture.overdrag-factor 0.25 capped at gesture.overdrag-max 24
        // (the MOTION-ADDENDUM h07 numbers the account spec names; the
        // tokens carry no gesture group and the spec adds none).
        offset = Math.max(-24, closingDx * 0.25);
      }
      setDragOffset(offset);
      const w = panelWidth();
      const scrim = scrimRef.current;
      if (scrim && w > 0) {
        scrim.style.opacity = String(Math.max(0, Math.min(1, 1 - offset / w)));
      }
    };
    const onUp = () => {
      const d = drag.current;
      if (!d) return;
      drag.current = null;
      if (!d.locked) return;
      setDragging(false);
      const w = panelWidth();
      const distance = dragOffset;
      // motion.sheet-dismiss-drag-ratio (0.3) of the panel's width, or
      // motion.sheet-dismiss-velocity (0.6px/ms) — the Sheet family's
      // own thresholds, on the horizontal axis.
      const pastDistance = w > 0 && distance > w * 0.3;
      const fast = d.velocity > 0.6;
      if (pastDistance || fast) {
        // The exit starts from wherever the finger left the panel (the
        // inline offset stays until startExit writes the full target).
        requestDismiss();
      } else {
        // The return springs with the standard motion (h07) — the class
        // carries the transition, the offset clears.
        setDragOffset(0);
        setReturning(true);
        const scrim = scrimRef.current;
        if (scrim) scrim.style.opacity = '';
        const panel = panelRef.current;
        const clear = () => {
          setReturning(false);
          if (panel) panel.removeEventListener('transitionend', onReturnEnd);
        };
        const onReturnEnd = (ev: TransitionEvent) => {
          if (ev.target !== panel) return;
          clear();
        };
        if (panel && typeof panel.addEventListener === 'function') {
          panel.addEventListener('transitionend', onReturnEnd);
          setTimeout(clear, 400);
        }
      }
    };
    const onCancel = () => {
      const d = drag.current;
      if (!d) return;
      drag.current = null;
      if (!d.locked) return;
      setDragging(false);
      setDragOffset(0);
      setReturning(true);
      const scrim = scrimRef.current;
      if (scrim) scrim.style.opacity = '';
      setTimeout(() => setReturning(false), 400);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
    };
  }, [presence, entered, dragOffset, dirSign, requestDismiss]);

  // ج7 (MAIN-SCREENS-1.1 §5.3, السائق column): under the driver density
  // (the driver interface's DensityProvider large) every motion duration
  // rides × 0.75 — the CSS modifier carries the calc, and the component's
  // parsed-duration fallbacks read the SAME computed duration so every
  // settle path scales with it.
  const { density } = useDensity();

  // بند 227 (عطل لمس المنسق — نفس عقيدة #17 على الستار): النقرة التي
  // فتحت اللوحة تُعاد توجيهها تحت الإصبع بعد pointerup حين يجعل تقليل
  // الحركة اللوحة موجودة فورًا — فتقع على صورة الحساب (أو أي محتوى)
  // وتفتح طبقة ثانية. لا تُقبل النقرة الموثوقة بلا زوج pointerdown
  // داخل اللوحة (النقرة الحقيقية دائمًا له زوج، وغير الموثوقة نقرات
  // السكربت والاختبارات فتمر بلا كتم)، وتفعيل لوحة المفاتيح
  // (detail 0) ليس شبحًا. تُسحب العلامة بعد كل نقرة فيُعاد التسليح.
  // بند 227 (عطل لمس المنسق — نفس عقيدة #17 على الستار): النقرة التي
  // فتحت اللوحة تُعاد توجيهها تحت الإصبع بعد pointerup حين يجعل تقليل
  // الحركة اللوحة موجودة فورًا — فتقع على صورة الحساب (أو أي محتوى)
  // وتفتح طبقة ثانية. تُكتم النقرة الموثوقة التي هدفها ليس هدف هبوطها
  // داخل اللوحة (الشبح وحده — هبوطه على الفاتح خارجها)؛ نقرة المستخدم
  // ونقرة توافق usePress هدفها هدف هبوطها، وغير الموثوقة (السكربت
  // والاختبارات) تمر بلا كتم، وتفعيل لوحة المفاتيح (detail 0) كذلك.
  const onClickCapture = (e: React.MouseEvent) => {
    if (dragLockedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      dragLockedRef.current = false;
      return;
    }
    const down = pairTargetRef.current;
    const t = e.target as Element | null;
    // الاقتران: تطابق أو احتواء، أو تفعيل label لعنصره (النقر على
    // تسمية المفتاح يولّد نقرة المتصفح على input نفسه — هدفها ليس
    // هدف الهبوط لكنها من اللمسة نفسها).
    const labelFor =
      down !== null && t !== null &&
      ((down as HTMLLabelElement).control === t ||
        (t as HTMLLabelElement).control === down);
    const paired =
      down !== null && t !== null &&
      (down === t || down.contains(t) || t.contains(down) || labelFor);
    // الكتم داخل نافذة الولادة (#16) وحدها: شبح نقرة الافتتاح يصل خلال
    // اللمسة نفسها (أقل من duration-lg)، وأول نقرة مستخدم مشروع داخل
    // اللوحة لا تسبق استقرار المدخل. بيئة بلا CSS للمكتبة (jsdom
    // بلا رموز) تقرأ النافذة صفر فلا تُكتم نقرتها البرمجية أبداً.
    const newborn =
      performance.now() - openedAtRef.current < quietMsRef.current;
    if (
      pointerEventsLive.seen &&
      !paired &&
      newborn &&
      e.isTrusted &&
      e.detail > 0
    ) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
  };
  const classes = [
    'mds-side-panel',
    density === 'large' ? 'mds-side-panel--driver' : '',
    entered && !closing ? 'mds-side-panel--open' : '',
    closing ? 'mds-side-panel--closing' : '',
    dragging ? 'mds-side-panel--dragging' : '',
    returning ? 'mds-side-panel--returning' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (!onScreen) return null;

  /* MICRO-R7 13 §2: the fixed head — the h2 carries the word («حسابي»)
     and the ✕ rides requestDismiss (the panel's own close path: the same
     exit motion every other path plays). The h2 is never a Tab target
     and never takes the landing focus (R2-A2's container rule stays). */
  const head = title ? (
    <header
      className={
        headScrolled
          ? 'mds-side-panel-head mds-side-panel-head--scrolled'
          : 'mds-side-panel-head'
      }
    >
      <h2 id={titleId} className="mds-side-panel-title mds-type-title-section" tabIndex={-1}>
        {title}
      </h2>
      <IconButton label={closeLabel ?? t('sheet.close')} onPress={requestDismiss}>
        <CloseIcon />
      </IconButton>
    </header>
  ) : null;

  /* The scroll lives in the BODY alone (13 §2: «التمرير انتقل من
     mds-side-panel-panel إلى mds-side-panel-body») — every host's content
     rides it, with or without the head. */
  const body = (
    <div ref={bodyRef} className={layout === 'list' ? 'mds-side-panel-body mds-side-panel-body--list' : 'mds-side-panel-body'}>
      {children}
    </div>
  );

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        if (node) (node as SidePanelHandle).close = () => requestDismissRef.current();
        if (typeof ref === 'function') ref(node as SidePanelHandle);
        else if (ref) (ref as { current: HTMLDivElement | SidePanelHandle | null }).current = node;
      }}
      id={id}
      style={style}
      className={classes}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy ?? (title ? titleId : undefined)}
      data-ds-check="side-panel"
      {...rest}
    >
      <div
        ref={scrimRef}
        className="mds-side-panel-scrim"
        aria-hidden="true"
        onPointerDown={(e) => {
          scrimPointer.current = e.pointerId;
        }}
        onPointerUp={(e) => {
          if (scrimPointer.current !== e.pointerId) return;
          scrimPointer.current = null;
          // #16: inside the newborn settle window the scrim ignores even
          // the finger's own pair — two fast taps on the opener land here.
          if (performance.now() - openedAtRef.current < quietMsRef.current) return;
          requestDismiss();
        }}
        onPointerCancel={() => {
          scrimPointer.current = null;
        }}
        onClick={() => {
          // The ghost-click guard (the Sheet #17 discipline): real taps
          // closed above on their own pair; a click with NO pair (the
          // synthesized ghost of the opening tap) is ignored outright —
          // the click path survives only in pointer-less environments.
          if (pointerEventsLive.seen) return;
          if (performance.now() - openedAtRef.current < quietMsRef.current) return;
          requestDismiss();
        }}
      />
      <div
        ref={panelRef}
        // البند 362/2 (جولة الإصلاح 31/12/2026): النطاق (base.css، R1/4)
        // — اللوحة تُركَّب عادة خارج حاوية mds-root التي يضعها المضيف
        // على شاشاته، فتحمل لوحتها النطاق بنفسها كما لوح الورقة: خط
        // المكتبة وألوان نصوصها تصل إلى المحتوى أينما ركّبه المضيف.
        className="mds-side-panel-panel mds-root"
        tabIndex={-1}
        style={dragOffset !== 0 ? { transform: `translateX(${dragOffset}px)` } : undefined}
        onPointerDown={onPanelPointerDown}
        onClickCapture={onClickCapture}
      >
        {head}
        {body}
      </div>
    </div>
  );
}
