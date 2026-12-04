/**
 * Sheet — the bottom sheet (BRIEF 23.11 + 23.15 layers).
 *
 * - detail variant (default): canvas background, white surfaces carry
 *   the content; form variant (1.7 ت7): surface background, fields
 *   directly on it, always 92% tall (ت6).
 *   elevation-float shadow; radius 24 top corners (Surface family).
 * - Handle 36×5 full-radius `handle` color, 8 from the top edge.
 * - Header: title Rubik 22/30/600, padding 20, closing IconButton at
 *   the end; `headerActions` (batch-2 §1.14: the tier editor's delete)
 *   sits BESIDE the close — outside the drag zone like the close.
 * - Drag: the sheet follows the finger 1:1 (translateY only, downward);
 *   released past 30% of its height or faster than 0.6px/ms it closes,
 *   otherwise it returns with the `standard` motion; the motion is
 *   interruptible (a new touch stops it where it is and follows again).
 * - Scrolling inside: overscroll-behavior contain (the drag starts only
 *   from the header/handle area or a scrolled-to-top body).
 * - Close (و-2 item 30): the sheet plays its OWN exit motion first —
 *   the panel slides to translateY(100%) with the exit token and the
 *   scrim fades — THEN calls onDismiss, and the app removes it. A new
 *   touch on the grab zone cancels the close where it is (23.11
 *   interruptible). Focus returns to the opener when the dismiss fires
 *   (23.17). prefers-reduced-motion (and any engine that reports no
 *   transition) closes immediately: no orphaned motion.
 * - Layers: layer.sheet(40) over layer.scrim(30); `stacked` renders at
 *   layer.sheet-2(60) over layer.scrim-2(50). Max two stacked (23.15) —
 *   enforced by the app's own flow; the component provides the levels.
 * - size="full" (MANAGE §3.5, ن-خ20): the fullscreen form sheet — 100% of
 *   the window, the safe area above its context-bar header whose first
 *   button is «رجوع» then the truncated label-strong title, no handle and
 *   no drag-to-close, surface background with fields directly on it (ت7),
 *   the direct-child ActionBar reserved at the bottom, everything outside
 *   inert while the fixed overlay owns the screen, focus on the title in
 *   the first frame after the open and back to the opener on close.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { BackIcon, CloseIcon } from '../../icons';
import { t } from '../../i18n/ar';

/** Live-mounted sheet registry: render order decides the layer level. */
const liveSheets = new Set<symbol>();
import { IconButton } from '../IconButton/index';
import { Button } from '../Button/index';
import type { SheetProps } from './Sheet.types';
import './Sheet.css';

export function Sheet({
  label,
  variant = 'detail',
  size = 'auto',
  children,
  header,
  headerActions,
  onDismiss,
  className,
  id,
  style,
  ref,
  ...rest
}: SheetProps) {
  const full = size === 'full';
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [closing, setClosing] = useState(false);
  const [barScrolled, setBarScrolled] = useState(false);
  const velocity = useRef(0);
  const lastY = useRef(0);
  const lastT = useRef(0);
  const openerRef = useRef<HTMLElement | null>(null);

  // The latest onDismiss, so the transitionend callback (registered once
  // per close) always fires the current prop — written in an effect,
  // never during render.
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  /** Finishes the close: return focus to the opener (23.17), then hand
   *  the removal to the app. */
  const finishDismiss = useCallback(() => {
    openerRef.current?.focus?.();
    onDismissRef.current();
  }, []);

  // The fullscreen form sheet owns the whole screen (§3.5): the opener is
  // the element focused BEFORE the sheet mounted (focus moves to the
  // title right after), and requestDismiss must not overwrite it with the
  // in-sheet active element the way the auto sheet records its own.
  const fullOpener = useCallback(() => {
    if (!full) return;
    openerRef.current = (document.activeElement as HTMLElement | null) ?? null;
  }, [full]);

  // 23.15: the stacking level from live render order — the second live
  // sheet takes sheet-2(60) over scrim-2(50); a third never mounts (the
  // app replaces the second's content instead). The registration runs
  // once at first render (the useState initializer) and leaves in the
  // unmount cleanup.
  const [token] = useState(() => Symbol('sheet'));
  const [level] = useState(() => {
    liveSheets.add(token);
    return liveSheets.size >= 2 ? 2 : 1;
  });
  useEffect(
    () => () => {
      liveSheets.delete(token);
    },
    [token],
  );

  const threshold = () => {
    // 30% of the SHEET's own height (23.11) — measured on the panel,
    // not the fixed overlay root (which is full-screen).
    const el = sheetRef.current?.querySelector('.mds-sheet-panel') as HTMLElement | null;
    if (!el) return 0;
    return el.getBoundingClientRect().height * 0.3;
  };

  /** The dismiss entry point for every close path (و-2 item 30): start
   *  the exit motion, then onDismiss — the app unmounts afterwards. A
   *  second request while closing is a no-op; the grab-zone pointerdown
   *  cancels instead (23.11 interruptible). */
  const requestDismiss = useCallback(() => {
    if (closing) return;
    if (!full) openerRef.current = (document.activeElement as HTMLElement | null) ?? null;
    setClosing(true);
    // Next frame so the closing transition class is committed before the
    // target transform is written (a plain rAF; jsdom falls back to a
    // microtask-ish timeout — scheduling only, never a design value).
    const schedule = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 0);
    schedule(() => {
      const panel = sheetRef.current?.querySelector('.mds-sheet-panel') as HTMLElement | null;
      if (!panel) {
        finishDismiss();
        return;
      }
      const duration = getComputedStyle(panel).transitionDuration;
      const animated = duration && duration !== '0s' && duration !== '';
      panel.style.transform = 'translateY(100%)';
      if (!animated) {
        // prefers-reduced-motion (transition: none) or a non-CSS engine:
        // close immediately, never orphan the exit.
        finishDismiss();
        return;
      }
      const done = (e: TransitionEvent) => {
        if (e.propertyName !== 'transform') return;
        panel.removeEventListener('transitionend', done);
        finishDismiss();
      };
      panel.addEventListener('transitionend', done);
    });
  }, [closing, finishDismiss, full]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const now = performance.now();
    const dt = now - lastT.current;
    if (dt > 0) velocity.current = (e.clientY - lastY.current) / dt;
    lastY.current = e.clientY;
    lastT.current = now;
    // 1:1 with the finger, downward only (a sheet never moves up).
    setDragY(Math.max(0, e.clientY - dragOrigin.current));
  };

  // The pointer-down clientY; the drag delta is measured from it plus
  // whatever offset a previous partial drag left.
  const dragOrigin = useRef(0);

  const onPointerDown = (e: React.PointerEvent) => {
    // The drag starts from the header/handle area, or from the body only
    // when it is scrolled to the top (23.11 scrolling-inside rule).
    const target = e.target as HTMLElement;
    const body = sheetRef.current?.querySelector('.mds-sheet-body') as HTMLElement | null;
    const fromBody = body?.contains(target);
    if (fromBody && body && body.scrollTop > 0) return;
    if (closing) {
      // 23.11 interruptible: a new touch cancels the exit where the
      // panel is and the drag follows the finger again.
      const panel = sheetRef.current?.querySelector('.mds-sheet-panel') as HTMLElement | null;
      if (panel) panel.style.transform = dragY ? `translateY(${dragY}px)` : '';
      setClosing(false);
    }
    velocity.current = 0;
    lastY.current = e.clientY;
    lastT.current = performance.now();
    setDragging(true);
    // Pointer capture keeps the drag tied to the grab zone across
    // leave events; guard for engines without it (jsdom).
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const endDrag = () => {
    if (!dragging) return;
    setDragging(false);
    const pastDistance = dragY > threshold();
    const fast = velocity.current > 0.6;
    if (pastDistance || fast) {
      // Dismiss: KEEP the drag offset — the exit motion starts from
      // where the finger left it (و-2 item 30), not from a snapped-back 0.
      requestDismiss();
    } else {
      // Return: the offset resets so the panel springs back (standard).
      setDragY(0);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [requestDismiss]);

  // 23.16 (the system's rule for top bars): the full header's hairline
  // appears ONLY while the body's content scrolls under it — a passive
  // listener on the sheet's own scrollable body (the GuestShell and
  // NotificationCenter precedent).
  useEffect(() => {
    if (!full) return;
    const body = sheetRef.current?.querySelector('.mds-sheet-body');
    if (!body) return;
    const onScroll = () => setBarScrolled((body as HTMLElement).scrollTop > 0);
    body.addEventListener('scroll', onScroll, { passive: true });
    return () => body.removeEventListener('scroll', onScroll);
  }, [full]);

  // §3.5-4: focus lands on the TITLE in the first frame after the open.
  // The library's open is the mount itself — the panel carries no entrance
  // transition (23.11's interruptible drag needs the panel at rest at 0),
  // so the first frame IS the open's end (ح05). Reduced motion lands the
  // same frame; jsdom falls back to the scheduling timeout.
  useEffect(() => {
    if (!full) return;
    fullOpener();
    const schedule: (cb: () => void) => number = typeof requestAnimationFrame === 'function'
      ? (cb) => requestAnimationFrame(() => cb())
      : (cb) => setTimeout(cb, 0) as unknown as number;
    const cancel = typeof cancelAnimationFrame === 'function'
      ? (id: number) => cancelAnimationFrame(id)
      : (id: number) => clearTimeout(id as unknown as ReturnType<typeof setTimeout>);
    const id = schedule(() => titleRef.current?.focus());
    return () => cancel(id);
    // The size axis never changes mid-mount in the manage flows; the
    // effect is the open's own (a remount is a new open).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // §3.5 ق2: while the FULL sheet is the fixed overlay that owns the
  // screen, everything outside it leaves the interaction and
  // accessibility trees (inert) — the TabBar under the sheet included.
  // Only the real fixed overlay does this: a re-hosted static
  // presentation (the lab's specimen stage) shows the anatomy without
  // taking the page hostage. The walk covers every sibling on the
  // parent chain up to the document root — the sheet's own ancestors
  // stay active, their other subtrees do not. Restored on unmount.
  useEffect(() => {
    if (!full) return;
    const root = sheetRef.current;
    if (!root || typeof window === 'undefined' || typeof document === 'undefined') return;
    if (getComputedStyle(root).position !== 'fixed') return;
    const inerted: HTMLElement[] = [];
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
    return () => {
      for (const el of inerted) el.removeAttribute('inert');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const classes = [
    'mds-sheet',
    variant === 'form' ? 'mds-sheet--form' : '',
    variant === 'full' ? 'mds-sheet--full' : '',
    full ? 'mds-sheet--size-full' : '',
    level === 2 ? 'mds-sheet--stacked' : '',
    dragging ? 'mds-sheet--dragging' : '',
    closing ? 'mds-sheet--closing' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={(node) => {
        sheetRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as { current: HTMLDivElement | null }).current = node;
      }}
      id={id}
      style={style}
      className={classes}
      data-ds-sheet-level={String(level)}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      {...rest}
    >
      <div
        className="mds-sheet-scrim"
        onClick={() => requestDismiss()}
        aria-hidden="true"
      />
      <div
        className="mds-sheet-panel"
        style={dragY ? { transform: `translateY(${dragY}px)` } : undefined}
      >
        {full ? (
          /* §3.5: the context-bar header — «رجوع» FIRST (a text button
             with the back icon; «رجوع» = close), then the truncated
             label-strong title. No handle, no drag zone, no corner
             close (ق3: the header's first button is «رجوع»). */
          <header className={barScrolled ? 'mds-sheet-contextbar mds-sheet-contextbar--scrolled' : 'mds-sheet-contextbar'}>
            <Button variant="text" className="mds-sheet-back" onPress={requestDismiss}>
              <BackIcon />
              {t('a.back')}
            </Button>
            <h2
              ref={titleRef}
              className="mds-sheet-title-full mds-type-label-strong"
              tabIndex={-1}
            >
              {label}
            </h2>
          </header>
        ) : (
          <>
            <div
              className="mds-sheet-grab"
              onPointerDown={(e) => {
                dragOrigin.current = e.clientY - dragY;
                onPointerDown(e);
              }}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            >
              <span className="mds-sheet-handle" aria-hidden="true" />
              <header className="mds-sheet-header">
                {header !== undefined ? (
                  header
                ) : (
                  <h2 className="mds-sheet-title mds-type-title-section">{label}</h2>
                )}
              </header>
            </div>
            <div className="mds-sheet-close">
              <IconButton label={label} onPress={requestDismiss}>
                <CloseIcon />
              </IconButton>
            </div>
            {headerActions ? (
              <div className="mds-sheet-actions">{headerActions}</div>
            ) : null}
          </>
        )}
        <div className="mds-sheet-body">{children}</div>
      </div>
    </div>
  );
}
