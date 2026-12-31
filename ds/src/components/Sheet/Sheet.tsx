/**
 * Sheet — the bottom sheet (BRIEF 23.11 + 23.15 layers).
 *
 * - detail variant (default): canvas background, white surfaces carry
 *   the content; choice (12-sheet-or-page §2): the short white sheet.
 *   (The form variant was retired by 12-sheet-or-page §2: its writers
 *   moved to size="full" and its choosers to variant="choice".)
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
 *   A single Escape answers the TOP sheet alone (REPORT-B's recorded
 *   defect: the window listener used to close every mounted sheet at
 *   once — 23.15's stacked order now decides who answers).
 * - size="full" (MANAGE §3.5, ن-خ20): the fullscreen form sheet — 100% of
 *   the window, the safe area above its context-bar header whose first
 *   button is «رجوع» then the truncated label-strong title, no handle and
 *   no drag-to-close, surface background with fields directly on it (ت7),
 *   the ActionBar reserved at the bottom (any descendant of the body —
 *   the direct-child-only reservation was DIAGNOSIS-PHONE #1's defect:
 *   any wrapper around the content silently dropped the reservation),
 *   everything outside inert while the fixed overlay owns the screen,
 *   focus on the title in the first frame after the open and back to
 *   the opener on close.
 * - Programmatic close + completion signal (DIAGNOSIS-PHONE #4): the
 *   node's `close()` plays the same exit motion a pointer close plays,
 *   and `onClosed` fires the moment the exit has completed (fallback
 *   timer included — a sheet never orphans, #21's reduce-motion hang
 *   closed with the any-property settle). The scrim closes on the
 *   finger's own pointer pair (#1's ghost click: a touch that opened
 *   the sheet can never close it) — the witness that decides whether a
 *   bare click is a ghost lives at MODULE level (#17: the per-instance
 *   witness missed the opening tap's own pointerdown and let its ghost
 *   click close the sheet it just opened). And the scrim ignores
 *   dismissal for the ladder's duration.lg settle window after the
 *   owner's decision): the second tap of two fast taps on the opener —
 *   its pointer pair lands on the newborn scrim — cannot close the
 *   sheet the first tap opened.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { BackIcon, CloseIcon } from '../../icons';
import { t } from '../../i18n/ar';

/** Live-mounted sheet registry: render order decides the layer level. */
const liveSheets = new Set<symbol>();

/** Ghost-click witness (DIAGNOSIS-PHONE #17): whether this page EVER
 *  delivered a pointerdown — a property of the PAGE, not of any one
 *  sheet. Like liveSheets it lives at MODULE level and is armed at
 *  module load, so it has already seen the pointerdown of the very tap
 *  that OPENS the first sheet — that pointerdown lands on the opener,
 *  BEFORE any sheet mounts. The bfb3b71a witness was armed per
 *  instance at the sheet's own mount: it missed the opening tap, the
 *  tap's synthesized trailing click retargeted onto the newborn scrim
 *  ~16ms later found the page "pointer-less" and closed the sheet its
 *  own tap had just opened — the exact opposite of the announced
 *  contract. With the witness at module level that first ghost click
 *  is ignored like every later one. */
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
import { IconButton } from '../IconButton/index';
import { Button } from '../Button/index';
import { sidePanelsOnScreen } from '../../lib/side-panel-live';
import { getToken } from '../../tokens/tokens';
import type { SheetHandle, SheetProps } from './Sheet.types';
import './Sheet.css';

/** The internal-close ghost guard (DIAGNOSIS-PHONE #34, the repair
 *  round): a press INSIDE the panel — a row's usePress firing at
 *  pointerup — can close the sheet instantly (the app unmounts it in the
 *  press handler; its right as the controlled owner), leaving the
 *  browser's synthesized trailing click with no sheet to land on: WebKit
 *  retargets that click onto the first element at the same point in the
 *  NEW DOM — the page behind (in the sim: a QuickActions tile under the
 *  project sheet, opening «سجّل حركة» behind the finger's back). The
 *  guard pairs the row-close press exactly as the scrim pair is paired
 *  (#1): any press that STARTED inside the panel arms a one-shot
 *  capture-phase swallow for a click that lands OUTSIDE every live
 *  sheet. The ghost click never has a pointer pair of its own, and any
 *  real next tap begins with its own pointerdown — which disarms the
 *  guard — so nothing a finger means to press is ever eaten; the window
 *  only bounds the stale state for input that switches mid-gesture
 *  (touch tap then keyboard Enter: a keyboard click carries no pointer
 *  pair at all). */
const innerCloseGhost = { until: 0 };

/** The swallow window: the synthesized trailing click follows its
 *  pointerup within a frame or two; a real subsequent tap on touch takes
 *  an order of magnitude longer (and disarms the guard with its own
 *  pointerdown first). A platform value like LONG_PRESS_MS, not a token:
 *  the brief fixes the behavior (never let an inside press's ghost reach
 *  the page behind), never this number. */
const INNER_CLOSE_GHOST_MS = 250;

if (typeof document !== 'undefined') {
  // A new real gesture disarms the guard: its click owns a fresh pointer
  // pair of its own.
  document.addEventListener(
    'pointerdown',
    () => {
      innerCloseGhost.until = 0;
    },
    true,
  );
  document.addEventListener(
    'click',
    (e) => {
      if (performance.now() > innerCloseGhost.until) return;
      innerCloseGhost.until = 0;
      // Only the browser's OWN dispatch is the retargeted ghost (its
      // isTrusted is true — it trails a real gesture). A synthetic
      // click (isTrusted false) is a script's or a test's intent, never
      // a ghost, and passes untouched — the same discipline as the
      // pointerEventsLive witness: never guess from features, read what
      // the page actually delivered.
      if (!e.isTrusted) return;
      // A click that landed INSIDE a live sheet is not the retargeted
      // ghost (the sheet stayed mounted — the press did not close it):
      // let it reach the sheet's own handlers untouched.
      const target = e.target as Element | null;
      if (target?.closest?.('.mds-sheet')) return;
      // The retargeted ghost: it must reach nothing behind the vanishing
      // sheet — neither a React handler nor a native one, and no default
      // action either.
      e.stopImmediatePropagation();
      e.preventDefault();
    },
    true,
  );
}

/** The exit a window names for itself (`--mds-sheet-window-exit`, set in
 *  Sheet.css from laptop-min up). Empty = a bottom sheet. */
function windowExit(panel: HTMLElement | null): string {
  if (!panel) return '';
  return getComputedStyle(panel).getPropertyValue?.('--mds-sheet-window-exit')?.trim() ?? '';
}

export function Sheet({
  label,
  accessibilityLabel,
  variant = 'detail',
  size = 'auto',
  placement = 'bottom',
  children,
  pages,
  onPageChange,
  header,
  headerActions,
  hideClose = false,
  onDismiss,
  onClosed,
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
  // البند 213 + #16: وقت الفتح ونافذة الهدوء — يُقرآن من أثر
  // الإغلاق (resetClosedState) ومن سكرّيم اللمس؛ يُعرَّفان مبكرًا
  // فلا تعديل قيمة قبل تعريفها.
  const openedAtRef = useRef(0);
  const quietMsRef = useRef(0);

  // #34: the inner-close ghost pair rides the root's CAPTURE phase — the
  // capture pointerup runs BEFORE the row's own usePress handler (the one
  // whose onPress unmounts the sheet), so the guard is armed before the
  // DOM changes under the trailing click. The host's own capture handlers
  // (rest-forwarded) keep running: the guard never eats them.
  const innerPressId = useRef<number | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const {
    onPointerDownCapture: hostDownCapture,
    onPointerUpCapture: hostUpCapture,
    ...restForwarded
  } = rest;

  // The latest onDismiss, so the transitionend callback (registered once
  // per close) always fires the current prop — written in an effect,
  // never during render.
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);
  // The latest onClosed (the exit-motion-complete signal), read through
  // a ref by the long-lived settle callback that must never hold a stale
  // closure.
  const onClosedRef = useRef(onClosed);
  useEffect(() => {
    onClosedRef.current = onClosed;
  }, [onClosed]);

  /** Finishes the close: return focus to the opener (23.17), hand the
   *  removal to the app, then signal the motion's completion (onClosed —
   *  DIAGNOSIS #4: consumers key their follow-up on the gone-from-screen
   *  moment instead of re-inventing transitionend listeners).
   *
   *  البند 213 (تجمد بيع ← إضافة منتج ← اختيار ← X على «تعديل البند»):
   *  المضيف قد يبدّل ورقة بورقة في الموضع نفسه — onDismiss يضبط
   *  الحالة فتُعاد أهداف الورقة لكن React يحافظ على عنصر Sheet نفسه
   *  (لا إعادة تركيب)، فتبقى closing=true وtransform اللوحة
   *  translateY(100%) من الورقة التي «أُغلقت»، ويبقى السكرّيم مطفأً:
   *  الشاشة مجمدة وكل شيء تحت طبقة لا تلمس. الإصلاح في المكتبة:
   *  بعد الانتهاء من onDismiss، إن ظل هذا المكوّن مركّبًا (لم يفككه
   *  المضيف) فهو ورقة جديدة تُفتح الآن — تُصفّر حالة الإغلاق كليًا
   *  في أثر ردّ فعل لاحق: closing=false، وتحويل اللوحة يُمحى،
   *  وإزاحة السحب صفر، ووقت الفتح يُعاد ضبطه (نافذة الهدوء #16
   *  للورقة الجديدة). الإغلاق العادي (فك التركيب) لا يلمس: الأثر
   *  يعمل بعد onDismiss ومساره التالي هو تنظيف الفك. */
  /** البند 213: تصفير حالة الإغلاق لورقة أعيد استخدامها (ورقة
   *  بُدّلت بورقة في الموضع نفسه فبقي المكوّن مركّبًا). تُقرأ عبر
   *  ref من أثر الإغلاق فلا حاجة للاعتماديات متغيرة. */
  const resetClosedState = useCallback(() => {
    if (!sheetRef.current) return;
    setClosing(false);
    setDragY(0);
    setDragging(false);
    const panel = sheetRef.current.querySelector('.mds-sheet-panel') as HTMLElement | null;
    if (panel) panel.style.transform = '';
    // The swap is a NEW open: the newborn settle window (#16) restarts
    // so a fast second tap cannot dismiss the just-swapped sheet.
    openedAtRef.current = performance.now();
  }, []);

  // The reset runs AFTER the host's state update lands (a later
  // reaction); scheduled here so finishDismiss stays sync.
  const resetRef = useRef(resetClosedState);
  useEffect(() => {
    resetRef.current = resetClosedState;
  }, [resetClosedState]);

  const finishDismiss = useCallback(() => {
    openerRef.current?.focus?.();
    onDismissRef.current();
    onClosedRef.current?.();
    if (sheetRef.current) {
      // البند 213: the host kept this Sheet mounted — a sheet swap,
      // not a close. Reset the closed state completely in a later
      // microtask so the panel never rests on the old exit transform.
      Promise.resolve().then(() => resetRef.current());
    }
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
    // ACCOUNT-PANEL-1.0 ب2: a sheet opened while a side panel is on screen
    // takes the SECOND level (sheet-2 over scrim-2) even as the first
    // sheet — the panel below it already holds layer.sheet, so a level-1
    // sheet's scrim would paint under the panel. The panel registers
    // itself in the shared side-panel-live registry while its real fixed
    // overlay is mounted (the lab's static specimen stages never do).
    return liveSheets.size >= 2 || sidePanelsOnScreen() > 0 ? 2 : 1;
  });
  useEffect(
    () => {
      // DIAGNOSIS 175 (بناء التطوير): دورة StrictMode المزدوجة تشغّل
      // التنظيف المحاكى فيمسح الرمز من liveSheets ولا يعيد المُهيّئ
      // إضافته (يعمل مرة واحدة) فلا يجيب Escape — الإضافة هنا
      // idempotent فتُعيد الرمز في الركب الثاني وتبقى الورقة حية في
      // السجل؛ بناء الإنتاج بلا دورة مزدوجة فلا يتغير شيء.
      liveSheets.add(token);
      return () => {
        liveSheets.delete(token);
      };
    },
    [token],
  );

  const threshold = () => {
    // 30% of the SHEET's own height (23.11) — measured on the panel,
    // not the fixed overlay root (which is full-screen).
    const el = sheetRef.current?.querySelector('.mds-sheet-panel') as HTMLElement | null;
    if (!el) return 0;
    // A8/F5.6 (ح07): the gesture family owns the dismiss thresholds.
    return el.getBoundingClientRect().height * getToken('motion.gesture.sheet-dismiss-ratio');
  };

  /* §2.1.12 (A9): the inner navigation stack — every close path goes
   *  BACK a page first; only the first page closes. */
  const [pageIndex, setPageIndex] = useState(0);
  const pageIndexRef = useRef(0);
  const pagesActive = pages !== undefined && pages.length > 0;
  useEffect(() => {
    pageIndexRef.current = pageIndex;
    onPageChange?.(pageIndex);
  }, [pageIndex, onPageChange]);
  const requestDismissRaw = useCallback(() => {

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
      // MICRO-ADMIN: a window (side/center from laptop-min up) names its own
      // exit in CSS; everywhere else the variable is absent and the exit is
      // the bottom sheet's own, unchanged.
      panel.style.transform = windowExit(panel) || 'translateY(100%)';
      if (!animated) {
        // prefers-reduced-motion (transition: none) or a non-CSS engine:
        // close immediately, never orphan the exit.
        finishDismiss();
        return;
      }
      // DIAGNOSIS-PHONE #21 (the reduced-motion orphan): the exit may be
      // opacity-only while a transition still runs — waiting for
      // transitionend on 'transform' ALONE hangs the sheet closed-
      // forever. The close settles on ANY property's transitionend on the
      // PANEL itself (inner bubbling ignored), and a parsed-duration
      // fallback timer guarantees the settle even when events are
      // swallowed (hidden tab, engine quirks) — a sheet never orphans.
      const list = String(duration).split(',');
      let ms = 0;
      for (const part of list) {
        const v = parseFloat(part);
        if (!Number.isNaN(v)) ms = Math.max(ms, part.includes('ms') ? v : v * 1000);
      }
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        panel.removeEventListener('transitionend', onEnd);
        clearTimeout(fallback);
        finishDismiss();
      };
      const onEnd = (e: TransitionEvent) => {
        if (e.target !== panel) return;
        settle();
      };
      const fallback = setTimeout(settle, Math.ceil(ms * 1.25) + 40);
      panel.addEventListener('transitionend', onEnd);
    });
  }, [closing, finishDismiss, full]);

  /* §2.1.12 (A9): THE close entry — goes BACK a page first when the
   * inner navigation stack is past its first page; only the first page
   * closes. Every close path (button, drag, scrim, Escape, the
   * imperative close()) rides this wrapper; it sits AFTER the raw
   * dismissal so the closure holds the current-guarded binding. */
  const requestDismiss = useCallback(() => {
    if (pagesActive && pageIndexRef.current > 0) {
      setPageIndex((i) => Math.max(0, i - 1));
      return;
    }
    requestDismissRaw();
  }, [pagesActive, requestDismissRaw]);

  // The always-current requestDismiss for the node-mounted close()
  // handle (defined AFTER requestDismiss itself — the ref write lives in
  // an effect, never during render).
  const requestDismissRef = useRef<() => void>(() => {});
  useEffect(() => {
    requestDismissRef.current = requestDismiss;
  }, [requestDismiss]);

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
    // A window has no drag-to-close: nothing rests below its edge.
    if (windowExit(panelRef.current)) return;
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
    const fast = velocity.current > getToken('motion.gesture.sheet-dismiss-velocity');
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
      if (e.key !== 'Escape') return;
      // REPORT-B (the Sheet Escape defect): a window-level keydown was
      // heard by EVERY mounted Sheet — one Escape closed them all at
      // once. 23.15's own order: the TOP sheet alone answers — the
      // last-mounted live sheet (Set order is mount order), the sheet
      // under it stays put. The lab's specimen stages are permanently-
      // open presentation frames; the app's real overlays are what the
      // registry holds, and the gate's stage freeze keeps its specimens
      // out of the answer anyway.
      let top: symbol | null = null;
      for (const s of liveSheets) top = s;
      if (top !== token) return;
      requestDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [requestDismiss, token]);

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

  // §3.5-4 + R2-A2 (العين الجديدة؛ قرار المنسّق التنفيذي): focus lands on
  // the sheet's own CONTAINER in the first frame after the open — never
  // on the titled heading (the notifications sheet's «الإشعارات» carried
  // the keyboard ring after a TOUCH, measured in A2-decision-sheet.png).
  // The library's open is the mount itself — the panel carries no entrance
  // transition (23.11's interruptible drag needs the panel at rest at 0),
  // so the first frame IS the open's end (ح05). Reduced motion lands the
  // same frame; jsdom falls back to the scheduling timeout. The container
  // (tabIndex=-1) paints no ring (its own :focus-visible is suppressed —
  // it is never a Tab target; keyboard rings stay on the real focusables).
  useEffect(() => {
    if (!full) return;
    fullOpener();
    const schedule: (cb: () => void) => number = typeof requestAnimationFrame === 'function'
      ? (cb) => requestAnimationFrame(() => cb())
      : (cb) => setTimeout(cb, 0) as unknown as number;
    const cancel = typeof cancelAnimationFrame === 'function'
      ? (id: number) => cancelAnimationFrame(id)
      : (id: number) => clearTimeout(id as unknown as ReturnType<typeof setTimeout>);
    const id = schedule(() => panelRef.current?.focus());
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

  // The scrim closes on the FINGER'S OWN EVENT (DIAGNOSIS-PHONE's sheet
  // workaround #1 — the final-round item أ): a real tap on the backdrop
  // pairs pointerdown/up on the scrim itself. The GHOST click — the
  // synthesized trailing click of the very tap that OPENED the sheet (its
  // pointerdown happened on the opener, before this sheet mounted) —
  // arrives with no scrim pointer pair of its own and is ignored: a touch
  // that opens a sheet can never close it. The plain click path survives
  // only for environments that never deliver pointer events at all
  // (jsdom) — detected by the MODULE-level live witness (#17: the witness
  // armed per-instance at mount missed the opening tap's pointerdown and
  // the tap's own ghost click closed the sheet it had just opened), not by
  // feature sniffing (a constructor may exist while nobody dispatches).
  const scrimPointer = useRef<number | null>(null);
  // DIAGNOSIS #16 (the owner's decision): the newborn sheet's settle
  // window — the scrim ignores dismissal for motion.duration.lg
  // after the open, so the second tap of two fast taps on the opener
  // (its pointer pair lands on the scrim that now covers the opener)
  // cannot close the sheet the first tap opened. The duration is a
  // motion token read from the computed style (tokens.json →
  // --mds-motion-duration-lg); an environment without the
  // library CSS computes nothing and the window is simply off — 0,
  // never a raw duration in the source.
  useEffect(() => {
    openedAtRef.current = performance.now();
    if (typeof document === 'undefined') return;
    // Optional-call: some test environments stub getComputedStyle with a
    // bare object that carries no getPropertyValue — the token reads as
    // absent and the window is off, exactly like a page without the CSS.
    // The computed value may arrive as '350ms' or normalized to seconds
    // by the bundler's minifier ('.35s') — parse with the unit, like the
    // exit duration does.
    const raw =
      getComputedStyle(document.documentElement).getPropertyValue?.(
        '--mds-motion-duration-lg',
      ) ?? '';
    const v = parseFloat(raw);
    quietMsRef.current = Number.isNaN(v) ? 0 : raw.includes('ms') ? v : v * 1000;
  }, []);

  const classes = [
    'mds-sheet',
    variant === 'choice' ? 'mds-sheet--choice' : '',
    variant === 'full' ? 'mds-sheet--full' : '',
    full ? 'mds-sheet--size-full' : '',
    placement === 'side' ? 'mds-sheet--side' : '',
    placement === 'center' ? 'mds-sheet--center' : '',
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
        // The imperative handle (DIAGNOSIS-PHONE #4): close() rides the
        // node — the programmatic close plays the SAME exit motion a
        // pointer close does (onDismiss then onClosed). Attached once per
        // node; reads the always-current requestDismiss through its ref.
        if (node) (node as SheetHandle).close = () => requestDismissRef.current();
        // The node (handle attached) satisfies both ref flavors — the
        // plain DOM ref of forwarding hosts and the SheetHandle ref of
        // hosts that call close().
        if (typeof ref === 'function') ref(node as SheetHandle);
        else if (ref) (ref as { current: HTMLDivElement | SheetHandle | null }).current = node;
      }}
      id={id}
      style={style}
      className={classes}
      data-ds-sheet-level={String(level)}
      role="dialog"
      aria-modal="true"
      aria-label={pagesActive ? pages![pageIndex]!.title : (accessibilityLabel ?? label)}
      data-ds-check="sheet"
      onPointerDownCapture={(e) => {
        // #34: a press that starts INSIDE this sheet's panel — the row
        // whose usePress may close the sheet at its pointerup.
        innerPressId.current = panelRef.current?.contains(e.target as Node)
          ? e.pointerId
          : null;
        hostDownCapture?.(e);
      }}
      onPointerUpCapture={(e) => {
        // #34: the pair completes — arm the one-shot swallow for the
        // retargeted trailing click (runs BEFORE the row's own handler
        // that unmounts the sheet; see the module-level guard above).
        if (innerPressId.current === e.pointerId) {
          innerCloseGhost.until = performance.now() + INNER_CLOSE_GHOST_MS;
        }
        innerPressId.current = null;
        hostUpCapture?.(e);
      }}
      {...restForwarded}
    >
      <div
        className="mds-sheet-scrim"
        aria-hidden="true"
        onPointerDown={(e) => {
          scrimPointer.current = e.pointerId;
        }}
        onPointerUp={(e) => {
          if (scrimPointer.current !== e.pointerId) return;
          scrimPointer.current = null;
          // #16: inside the newborn sheet's settle window the scrim
          // ignores even the finger's own pair — the fast second tap on
          // the opener lands here.
          if (performance.now() - openedAtRef.current < quietMsRef.current) return;
          requestDismiss();
        }}
        onPointerCancel={() => {
          scrimPointer.current = null;
        }}
        onClick={() => {
          // The ghost-click guard: real taps closed above on their own
          // pointer pair (the click that trails them is a no-op); a click
          // with no scrim pointer pair (the tap-that-opened-it ghost) is
          // ignored outright — the click path survives only in
          // pointer-less environments (the live witness never fired).
          if (pointerEventsLive.seen) return;
          // #16's settle window rides this path too — a page without
          // pointer events (jsdom) computes no token, so the window is 0
          // there and this is untouched.
          if (performance.now() - openedAtRef.current < quietMsRef.current) return;
          requestDismiss();
        }}
      />
      <div
        ref={panelRef}
        // The scope (base.css, lib-review R1/4): a sheet is mounted OUTSIDE
        // the host's mds-root container as a rule, so its PANEL carries the
        // scope itself — the reading type, the text colour and the control
        // defaults reach the content wherever the host renders the sheet.
        className="mds-sheet-panel mds-root"
        tabIndex={-1}
        style={dragY ? { transform: `translateY(${dragY}px)` } : undefined}
      >
        {full ? (
          /* §3.5 + MICRO-R7 12 §2: the writing screen's context-bar header —
             ✕ FIRST (the close IconButton named «أغلق» — the writing
             screen closes by ✕ only), then the 18px title. No handle, no
             drag zone, no corner close. */
          <header className={barScrolled ? 'mds-sheet-contextbar mds-sheet-contextbar--scrolled' : 'mds-sheet-contextbar'}>
            <IconButton label={t('sheet.close')} onPress={requestDismiss}>
              <CloseIcon />
            </IconButton>
            <h2
              ref={titleRef}
              className="mds-sheet-title-full mds-type-title-card"
            >
              {label}
            </h2>
            {/* MICRO-R7 (3/10 §2 — P02): «امسح الكل» في headerActions على
                شاشة الكتابة الكاملة كذلك — بعد العنوان في طرفه (كان
                الفرع الكامل يتجاهل headerActions فورثته الأوراق القائمة
                بلا شيء، فلا تغيير عليها). */}
            {headerActions ? (
              <div className="mds-sheet-actions mds-sheet-actions--bar">{headerActions}</div>
            ) : null}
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
                {pagesActive && pageIndex > 0 ? (
                  /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                   * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                   * الأولى. */
                  <Button
                    variant="text"
                    className="mds-sheet-page-back"
                    onPress={requestDismiss}
                  >
                    <BackIcon />
                    {t('a.back')}
                  </Button>
                ) : null}
                {header !== undefined ? (
                  header
                ) : (
                  <h2 className="mds-sheet-title mds-type-title-section">
                    {pagesActive ? pages![pageIndex]!.title : label}
                  </h2>
                )}
              </header>
            </div>
            {/* #42 (DIAGNOSIS-PHONE): the corner close renders unless the
                host carries its own contractual closer (AskPanel §7.1's
                chip-row IconButton) — the ask sheet used to carry BOTH.
                The drag, the scrim and Escape never depended on it. */}
            {hideClose ? null : (
              <div className="mds-sheet-close">
                {/* The repair round, item 9 (the sim critic's library note —
                    REPORT-SIM «ملاحظات للجولة النهائية»): the close button's
                    screen-reader name is its OWN word «أغلق», never the
                    sheet's own label (it used to read «تبديل المشروع، زر» —
                    the whole dialog's name on a close control). */}
                <IconButton label={t('sheet.close')} onPress={requestDismiss}>
                  <CloseIcon />
                </IconButton>
              </div>
            )}
            {headerActions ? (
              <div className="mds-sheet-actions">{headerActions}</div>
            ) : null}
          </>
        )}
        <div className="mds-sheet-body">
          {pagesActive ? (
            <div
              className="mds-sheet-pages"
              data-ds-sheet-page={String(pageIndex)}
            >
              {pages!.map((page, i) => (
                <section
                  key={page.title}
                  className={[
                    'mds-sheet-page',
                    i === pageIndex ? 'mds-sheet-page--current' : '',
                    i < pageIndex ? 'mds-sheet-page--before' : '',
                  ].filter(Boolean).join(' ')}
                  style={{ '--ds-page-offset': String(i - pageIndex) } as React.CSSProperties}
                  aria-label={page.title}
                  aria-hidden={i === pageIndex ? undefined : true}
                  tabIndex={-1}
                  ref={i === 0 ? undefined : undefined}
                >
                  {page.content}
                </section>
              ))}
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  );
}
