/**
 * AskButton — the Ask Micro bar mark (MAIN-SCREENS-1.1 §1.2 + BRIEF
 * 9.1/4.2(1)/23.24(2) + ملحق الحركة 1.1 §2/§3 — the repair round,
 * item 8).
 *
 * - القرار 78(أ) (19/12/2026، بعد مراجعة 0.17.5 على هاتف المالك):
 *   the VISIBLE mark is the Micro LOGO ALONE — no box, no background,
 *   no border (74أ made the symbol the sole content; 78أ strips the
 *   interim 40-tile itself). The logo FILLS the adjacent notifications
 *   tile's own box — size.bar-button (40) — «حجمه المرئي بحجم مربع زر
 *   الإشعارات المجاور (الشعار يملأ ذلك الصندوق)» — riding INSIDE a real
 *   48×48 touch zone (the owner's 2026-12-06 ruling: judge by the
 *   ACTUAL touch region — the mark is 40, the zone is 48: padding
 *   space-4 × 2). The dot's anchor is the logo's own filled 40 box.
 * - showLabel (§2-2): the capsule — height 40, start padding 8, end
 *   12, the logo then 8 then «اسأل» in label-strong text-primary;
 *   never on a bar narrower than 360 (ق2 — measured at mount and on
 *   resize; 200% changes the effective room as much as the width
 *   does). The label FOLDS after the app drops showLabel (§2-3:
 *   exit.sm on the label alone; the app owns the «it happened»
 *   memory). Decision 74(أ) (18/12): the tile rides the SYMBOL ALONE
 *   from day one — showLabel=false ALWAYS, the K1.5 tip alone
 *   identifies it — replacing «label until the first open» in
 *   MOTION-ADDENDUM 1.1 §2. The option and its fold STAY (a library
 *   capability with its own states/tests); no host arms them anymore.
 * - Press ح02 on the WHOLE zone (the bare logo scales 0.96 + the ROOT
 *   48-zone flashes surface-pressed, the 8px move cancel — usePress);
 *   long-press = direct voice recording (9.1); Enter/Space fire the
 *   press too (23.2).
 * - Screen reader (§2-6, Decision 22): «اسأل مايكرو» and with the
 *   dot «اسأل مايكرو، فيه جواب جديد».
 * - The invite ح41 (§3): with `invite` armed the button waits for the
 *   page's quiet (MOTION_INVITE.idle with no pointerdown/scroll/
 *   keydown anywhere — any interaction restarts the count), plays
 *   once if quiet arrives within max-wait, and reports through
 *   onInviteEnd(false) otherwise; a press DURING the play opens Ask
 *   immediately and the symbol returns in xs; hidden pages cancel;
 *   reduced motion keeps the timings as a single background tint.
 * - K1.5 (A4) — the invite tip: right after the roll ends with
 *   onInviteEnd(true), and only with `inviteTip` +
 *   `inviteTipAllowed`, the bubble names the symbol («اسأل مايكرو»):
 *   it enters with motion.duration.sm (opacity + a 4px shift from
 *   the symbol's side), sits motion.brand.invite.tip-ms, and leaves
 *   through onInviteTipEnd exactly once — timeout / dismissed /
 *   opened / blocked / interrupted. The K1.5.1 blockers are the
 *   library's own DOM senses (a focused field, the page not at its
 *   top, an open sheet/panel/search/toast/skeleton/sending state,
 *   offline, AskThinking) plus `inviteTipAllowed` for everything the
 *   host knows better; the K1.5.4 protection samples the body rect
 *   (corners + center) with document.elementsFromPoint before the
 *   show — anything interactive or a value under a point blocks it.
 *   The press zone is the body BELOW the bar's touch zones only (the
 *   wrapper, the top 4px and the arrow pass touches through), an
 *   intentional press needs the quality.invite-tip-tap-guard-ms
 *   guard + pointerup on the body + < motion.press-cancel-px of
 *   movement, and every touch OUTSIDE reaches its target untouched.
 *   aria-hidden — the screen reader hears the name, never the
 *   bubble (Y2). The library stores NOTHING.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePress } from '../../lib/use-press';
import { MOTION_EXIT_SM, MOTION_INVITE, inviteCssVars } from '../../motion/tokens';
import { AskSymbolIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import type { AskButtonProps } from './AskButton.types';
import './AskButton.css';
import '../../motion/motion.css';

type InvitePhase = 'idle' | 'waiting' | 'playing';

/** K1.5: motion.brand.invite.tip-ms (5000) — the bubble's stay. */
const TIP_MS: number = getToken('motion.brand.invite.tip-ms');
/** K1.5.3: quality.invite-tip-tap-guard-ms (500) — the intentional-press guard. */
const TAP_GUARD_MS: number = getToken('quality.invite-tip-tap-guard-ms');
/** K1.5.3: motion.press-cancel-px (8) — the finger's move allowance. */
const PRESS_CANCEL_PX: number = getToken('motion.press-cancel-px');

/** K1.5.1 — the library's own DOM senses of the blocker table. What a
 *  real overlay looks like in THIS library's anatomy: a VISIBLE root
 *  whose computed position is FIXED (the full-inset sheet/panel/toast
 *  anatomy). Anything else — the host's own states (a page loading
 *  under Skeletons, a save in flight, the install day, an opening
 *  motion, AskThinking inside its already-blocked sheet) — is exactly
 *  what K1.5.2's inviteTipAllowed (+ the roll's own inviteAllowed)
 *  carry: the host checks them at the play and show moments. */
const TIP_OVERLAYS = [
  '.mds-sheet',
  '.mds-side-panel',
  '.mds-toast',
  '[role="dialog"]',
];

/** K1.5.1: any blocker, at the moment it is asked. */
function tipBlockedNow(): boolean {
  if (typeof document === 'undefined') return false;
  const active = document.activeElement as HTMLElement | null;
  if (
    active &&
    (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT' || active.isContentEditable)
  ) {
    return true;
  }
  if (typeof window !== 'undefined' && window.scrollY > 8) return true;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return true;
  // an expanded ContextBar search (K1.3) — the class exists only while
  // the expansion is truly open; no specimen form of it exists.
  for (const el of document.querySelectorAll<HTMLElement>('.mds-context-bar--searching')) {
    if (el.getClientRects().length > 0) return true;
  }
  for (const sel of TIP_OVERLAYS) {
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      // our own tip is never its own blocker
      if (el.closest('[data-ds-ask-tip]')) continue;
      if (!el.getClientRects().length) continue;
      if (getComputedStyle(el).position === 'fixed') return true;
    }
  }
  return false;
}

/** K1.5.4 — the rect protection: five points over the bubble's BODY
 *  (corners + center); anything interactive or a value under any
 *  point blocks the show. The hidden wrapper itself is excluded. */
function tipRectBlocked(rect: { left: number; top: number; width: number; height: number }, own: HTMLElement | null): boolean {
  if (typeof document === 'undefined' || typeof document.elementsFromPoint !== 'function') return false;
  const pts: [number, number][] = [
    [rect.left + 1, rect.top + 1],
    [rect.left + rect.width - 1, rect.top + 1],
    [rect.left + 1, rect.top + rect.height - 1],
    [rect.left + rect.width - 1, rect.top + rect.height - 1],
    [rect.left + rect.width / 2, rect.top + rect.height / 2],
  ];
  for (const [x, y] of pts) {
    for (const node of document.elementsFromPoint(x, y)) {
      const el = node as HTMLElement;
      if (own && (node === own || own.contains(el))) continue;
      if (el.closest('[data-ds-ask-tip]') !== null) continue;
      if (el.closest('button, a, input, textarea, select, [role="button"], [tabindex]') !== null) return true;
      if (el.closest('.mds-money, .mds-metric, [data-ds-value]') !== null) return true;
    }
  }
  return false;
}

export function AskButton({
  selected = false,
  onPress,
  onLongPress,
  showLabel = false,
  invite = false,
  onInviteEnd,
  inviteAllowed,
  inviteTip,
  inviteTipAllowed,
  onInviteTipEnd,
  className,
  id,
  style,
  ref,
  ...rest
}: AskButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);

  /* ── K1.5 — the invite tip ────────────────────────────────────
   * tipPhase: idle → measuring (hidden; geometry + protection) →
   * showing → leaving → idle. The config rides a ref so the invite's
   * long-lived timers always see the CURRENT props (no stale
   * closures), and onInviteTipEnd fires exactly once per bubble. */
  type TipPhase = 'idle' | 'measuring' | 'showing' | 'leaving';
  const [tipPhase, setTipPhase] = useState<TipPhase>('idle');
  const [tipPos, setTipPos] = useState<{ left: number; top: number; arrowX: number } | null>(null);
  const tipWrapRef = useRef<HTMLSpanElement | null>(null);
  const tipCfgRef = useRef({ inviteTip, inviteTipAllowed, onInviteTipEnd, onPress });
  // The config lands on the ref AFTER the commit (never during render):
  // the long-lived timers read it when they fire — always the latest.
  useEffect(() => {
    tipCfgRef.current = { inviteTip, inviteTipAllowed, onInviteTipEnd, onPress };
  });
  const tipTimers = useRef<number[]>([]);
  const tipShownAt = useRef(0);
  const tipEnded = useRef(true);
  const tipVisible = useRef(false);
  const tipStart = useRef<{ x: number; y: number } | null>(null);

  const clearTipTimers = useCallback(() => {
    tipTimers.current.forEach((x) => window.clearTimeout(x));
    tipTimers.current = [];
  }, []);

  /** K1.5: the bubble's single exit — one callback per bubble, the
   *  'leaving' frame, then idle. 'blocked' never showed → idle at once. */
  const tipLeave = useCallback(
    (reason: 'timeout' | 'dismissed' | 'opened' | 'blocked' | 'interrupted') => {
      if (!tipVisible.current && reason !== 'blocked') return;
      clearTipTimers();
      if (tipEnded.current) return; // already ended (a racing path won)
      tipEnded.current = true;
      tipVisible.current = false;
      tipCfgRef.current.onInviteTipEnd?.(reason);
      // K1.5.3: the intentional press (and only it) opens «اسأل مايكرو».
      if (reason === 'opened') tipCfgRef.current.onPress?.();
      if (reason === 'blocked') {
        setTipPhase('idle');
        setTipPos(null);
        return;
      }
      setTipPhase((p) => (p === 'idle' ? p : 'leaving'));
      tipTimers.current.push(window.setTimeout(() => {
        setTipPhase('idle');
        setTipPos(null);
      }, MOTION_EXIT_SM + 60));
    },
    [clearTipTimers],
  );

  /** K1.5.1: the roll ended having PLAYED — the tip's own gates, in
   *  the rule's order (allowed → blockers). No text → nothing. */
  const maybeTip = useCallback(() => {
    const cfg = tipCfgRef.current;
    if (!cfg.inviteTip) return;
    if (cfg.inviteTipAllowed === false) return; // the host's own stop — no bubble, no callback
    if (tipBlockedNow()) {
      cfg.onInviteTipEnd?.('blocked');
      return;
    }
    tipEnded.current = false;
    tipVisible.current = true;
    setTipPos(null);
    setTipPhase('measuring');
  }, []);

  // K1.5: the tip's timers die with the button (a screen transition) —
  // no onInviteTipEnd on unmount, the invite's own precedent.
  useEffect(() => clearTipTimers, [clearTipTimers]);

  // §2-2 (ق2) — the label rides only a bar wide enough: measured at
  // mount and on resize (the sim's own measure rode the context bar;
  // standalone mounts fall back to the page width).
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const measure = () => {
      const bar = btnRef.current?.closest('.mds-context-bar');
      const w = bar
        ? bar.getBoundingClientRect().width
        : document.documentElement.clientWidth || 390;
      setWide((was) => (was === w >= 360 ? was : w >= 360));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // §2-3 — the label's fold: when the app drops showLabel (after the
  // first Ask open), the label lingers one exit.sm as a fading ghost
  // (data-ds-ask-label-fold drives the CSS), then leaves — the tile
  // takes its new width with no clip. Only a true→false TRANSITION
  // folds (a mount without a label never does).
  const [folding, setFolding] = useState(false);
  const wasLabel = useRef(showLabel);
  useEffect(() => {
    const had = wasLabel.current;
    wasLabel.current = showLabel;
    if (!had || showLabel) return undefined;
    setFolding(true);
    const t = window.setTimeout(() => setFolding(false), MOTION_EXIT_SM);
    return () => window.clearTimeout(t);
  }, [showLabel]);
  const label = wide && (showLabel || folding);

  // ── ح41 (§3) — the invite: wait for quiet, then play once ──
  // «waiting» derives from the arm itself (no setState in the effect);
  // «playing» is written by the quiet timer; the end is remembered per
  // arm and resets when the host lowers the arm.
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);
  useEffect(() => {
    playingRef.current = playing;
  });
  const [ended, setEnded] = useState(false);
  const [prevInvite, setPrevInvite] = useState(invite);
  if (prevInvite !== invite) {
    setPrevInvite(invite);
    if (!invite) setEnded(false);
  }
  const armedRef = useRef(false);
  const phase: InvitePhase = !invite || ended ? 'idle' : playing ? 'playing' : 'waiting';
  const timers = useRef<number[]>([]);
  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const finish = useCallback(
    (played: boolean) => {
      clearTimers();
      // The symbol returns to its origin: after the full turn (−360 ≡ 0)
      // instantly; when cut, from its CURRENT angle in xs (§3.5 (2)).
      const svg = btnRef.current?.querySelector('svg');
      if (svg) {
        if (!played) {
          const mid = getComputedStyle(svg).transform;
          svg.style.transition = 'none';
          svg.style.transform = mid === 'none' ? '' : mid;
          void svg.getBoundingClientRect();
          svg.style.transition = `transform ${MOTION_EXIT_SM}ms var(--ds-motion-ease-move, ease)`;
          svg.style.transform = 'rotate(0deg)';
        } else {
          svg.style.transition = 'none';
          svg.style.transform = '';
        }
      }
      setPlaying(false);
      playingRef.current = false;
      armedRef.current = false;
      setEnded(true);
      onInviteEnd?.(played);
      // K1.5.5: the tip rides ONLY the completed roll — cancelled
      // (false) never bubbles; the config ref keeps this honest across
      // the long-lived timers.
      if (played) maybeTip();
    },
    [clearTimers, onInviteEnd, maybeTip],
  );

  useEffect(() => {
    if (!invite) return undefined;
    // Armed: wait for quiet — any pointerdown/scroll/keydown restarts
    // the count; no quiet within max-wait cancels (ق1).
    armedRef.current = true;
    let quietT = 0;
    const scheduleQuiet = () => {
      quietT = window.setTimeout(() => {
        // The app's momentary conditions at the play moment (no sheet
        // open, not thinking).
        if (inviteAllowed && !inviteAllowed()) {
          timers.current.push(scheduleQuiet());
          return;
        }
        startPlay();
      }, MOTION_INVITE.idle);
      return quietT;
    };
    const startPlay = () => {
      setPlaying(true);
      playingRef.current = true;
      // The turn rides the svg itself: −360 in move (one connected
      // counter-clockwise loop, as ح35); the unit spread rides CSS.
      const svg = btnRef.current?.querySelector('svg');
      if (svg) {
        svg.style.transition = `transform ${MOTION_INVITE.ms}ms var(--ds-motion-ease-move, ease)`;
        svg.style.transform = `rotate(${MOTION_INVITE.turn}deg)`;
      }
      // Once per arm (§3): the turn + the signal module's extra, then
      // onInviteEnd(true).
      const total = MOTION_INVITE.ms + MOTION_INVITE['signal-extra'];
      timers.current.push(window.setTimeout(() => finish(true), total + 20));
    };
    const onInteract = () => {
      if (!armedRef.current || playingRef.current) return;
      window.clearTimeout(quietT);
      timers.current.push(scheduleQuiet());
    };
    const onHide = () => {
      // Paused or the tab hidden: cut — cancelled, not played.
      if (armedRef.current && document.hidden) finish(false);
    };
    timers.current.push(scheduleQuiet());
    timers.current.push(
      window.setTimeout(() => {
        if (armedRef.current && !playingRef.current) finish(false); // ق1
      }, MOTION_INVITE['max-wait']),
    );
    window.addEventListener('pointerdown', onInteract, true);
    window.addEventListener('scroll', onInteract, true);
    window.addEventListener('keydown', onInteract, true);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      window.removeEventListener('pointerdown', onInteract, true);
      window.removeEventListener('scroll', onInteract, true);
      window.removeEventListener('keydown', onInteract, true);
      document.removeEventListener('visibilitychange', onHide);
      clearTimers();
      // Cut by unmount (a screen transition) — no onInviteEnd: the
      // button itself is leaving.
      armedRef.current = false;
      playingRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invite]);

  // ── K1.5.4 — measuring: geometry + protection, before any paint ──
  // The hidden wrapper lands in the DOM (no paint — layout effect),
  // the body is measured, the position centers on the SYMBOL clamped
  // inside the screen margins, the wrapper's TOP anchors at the
  // VISIBLE TILE's bottom (K1.5.4: «أعلاها = أسفل بلاطة AskButton»),
  // and the five-point protection samples the bubble's full body rect
  // (its 24px strip). Any hit blocks the show (no bubble ever painted).
  useLayoutEffect(() => {
    if (tipPhase !== 'measuring') return;
    const btn = btnRef.current;
    const wrap = tipWrapRef.current;
    const body = wrap?.querySelector<HTMLElement>('.mds-ask-tip-body');
    if (!btn || !wrap || !body) {
      tipEnded.current = true;
      tipVisible.current = false;
      setTipPhase('idle');
      return;
    }
    // the horizontal center aims at the SYMBOL; the vertical anchor is
    // the visible TILE's own bottom (the face), not the 48 zone.
    const symbol = btn.querySelector<HTMLElement>('.mds-ask-symbol');
    const face = btn.querySelector<HTMLElement>('.mds-ask-face') ?? btn;
    const fr = face.getBoundingClientRect();
    const sr = symbol ? symbol.getBoundingClientRect() : fr;
    const vw = document.documentElement.clientWidth || fr.right;
    const barStyle = getComputedStyle(btn);
    const margin = parseFloat(barStyle.getPropertyValue('--mds-layout-screen-margin-phone')) || 16;
    const w = body.offsetWidth;
    const centerX = sr.left + sr.width / 2;
    const left = Math.max(margin, Math.min(centerX - w / 2, vw - margin - w));
    const top = fr.bottom; // the wrapper's top = the tile's bottom (K1.5.4)
    const arrowX = Math.max(0, centerX - left); // the arrow aims at the symbol's center
    // the protection rect: the BODY under the bar's touch zone — the
    // rule's own press zone (top 4px live inside the zone and are the
    // bar's own, never the protection's concern), ending AT the first
    // content (face bottom + 24 = bar bottom + screen-margin).
    const stripH = wrap.offsetHeight || 24;
    if (tipRectBlocked({ left, top: top + 4, width: Math.max(w, 1), height: Math.max(stripH - 4, 1) }, wrap)) {
      tipLeave('blocked');
      return;
    }
    setTipPos({ left, top, arrowX });
    setTipPhase('showing');
    tipShownAt.current = performance.now();
    tipTimers.current.push(window.setTimeout(() => tipLeave('timeout'), TIP_MS));
  }, [tipPhase, tipLeave]);

  // ── K1.5.3 — while visible: every outside touch, scroll and key
  // dismisses (and the touch reaches its target untouched — nothing
  // is prevented); a blocker APPEARING mid-show interrupts (the
  // 250ms heartbeat catches what no event announces); the button's
  // own press is 'opened' through handlePress, the body's own press
  // through its handlers below.
  useEffect(() => {
    if (tipPhase !== 'showing') return undefined;
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      const wrap = tipWrapRef.current;
      const bodyEl = wrap?.querySelector('.mds-ask-tip-body');
      if (bodyEl instanceof Node && (bodyEl === target || bodyEl.contains(target))) return;
      if (btnRef.current?.contains(target)) return; // the button's own press → opened
      tipLeave('dismissed');
    };
    const onScroll = () => tipLeave('dismissed');
    const onKey = () => tipLeave('dismissed');
    const onFocusIn = (e: FocusEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable) {
        tipLeave('interrupted');
      }
    };
    const beat = window.setInterval(() => {
      if (tipBlockedNow()) tipLeave('interrupted');
    }, 250);
    window.addEventListener('pointerdown', onDown, true);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', onFocusIn, true);
    return () => {
      window.clearInterval(beat);
      window.removeEventListener('pointerdown', onDown, true);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('keydown', onKey, true);
      document.removeEventListener('focusin', onFocusIn, true);
    };
  }, [tipPhase, tipLeave]);

  // K1.5.3 — the body's own press: pointerdown inside the tap-guard
  // window is a NORMAL touch (dismissed, opens nothing); after the
  // guard, a pointerup on the body with < press-cancel-px of movement
  // is the intentional press → opened. Everything else dismisses.
  const onTipBodyDown = (e: React.PointerEvent) => {
    // The body rides INSIDE the button's own DOM — its press must never
    // bubble into usePress (the bubble owns this press; the button's
    // press fires for the button alone, K1.5.3).
    e.stopPropagation();
    tipStart.current = { x: e.clientX, y: e.clientY };
    if (performance.now() - tipShownAt.current < TAP_GUARD_MS) {
      tipLeave('dismissed');
      return;
    }
  };
  const onTipBodyUp = (e: React.PointerEvent) => {
    e.stopPropagation();
    const s = tipStart.current;
    tipStart.current = null;
    if (!s) return;
    const moved = Math.hypot(e.clientX - s.x, e.clientY - s.y);
    if (moved < PRESS_CANCEL_PX) tipLeave('opened');
    else tipLeave('dismissed');
  };

  // The press: a press during the play cuts it (Ask opens at once, the
  // symbol returns in xs) — usePress owns ح02 (the 8px cancel) and the
  // 9.1 long-press; Enter/Space fire the same path (23.2).
  const handlePress = useCallback(() => {
    if (tipVisible.current) {
      // K1.5.3: a press on AskButton itself while the tip shows →
      // opens Ask and the bubble leaves with it ('opened' calls onPress).
      tipLeave('opened');
      return;
    }
    if (playingRef.current) finish(false);
    onPress?.();
  }, [finish, onPress, tipLeave]);
  const { isPressed, pressProps } = usePress({ onPress: handlePress, onLongPress });
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (playingRef.current) finish(false);
      onPress?.();
    },
    [finish, onPress],
  );

  const name = selected ? t('sr.askUnread') : t('sr.ask');

  // Both the internal refs (the invite's svg, the bar measure) and the
  // host's ref-as-prop land on the same button.
  const setRefs = useCallback(
    (node: HTMLButtonElement | null) => {
      btnRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as React.RefObject<HTMLButtonElement | null>).current = node;
    },
    [ref],
  );

  return (
    <button
      ref={setRefs}
      id={id}
      type="button"
      className={['mds-ask-button', className].filter(Boolean).join(' ')}
      aria-label={name}
      data-ds-check="ask-button"
      data-pressed={isPressed ? '' : undefined}
      data-ds-invite={phase === 'idle' ? undefined : phase}
      data-ds-ask-labeled={label ? '' : undefined}
      data-ds-ask-label-fold={folding ? 'true' : undefined}
      style={{ ...inviteCssVars(), ...style }}
      onKeyDown={onKeyDown}
      {...pressProps}
      {...rest}
    >
      <span className="mds-ask-face">
        <span className="mds-ask-symbol">
          <AskSymbolIcon size={24} />
          {selected ? <span className="mds-ask-dot" aria-hidden="true" /> : null}
        </span>
        {label ? <span className="mds-ask-label">{t('ask.label')}</span> : null}
      </span>

      {/* K1.5 — the invite tip. The wrapper is pointer-events:none all
          over (the top strip + the arrow pass the bar's touches through);
          only the body below the bar takes its own press. aria-hidden:
          the screen reader hears the button's name, never the bubble. */}
      {tipPhase !== 'idle' ? (
        <span
          ref={tipWrapRef}
          data-ds-ask-tip=""
          aria-hidden="true"
          className={[
            'mds-ask-tip',
            tipPhase === 'showing' ? 'mds-ask-tip--in' : '',
            tipPhase === 'leaving' ? 'mds-ask-tip--out' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={
            tipPos
              ? { left: `${tipPos.left}px`, top: `${tipPos.top}px` }
              // hidden until positioned — the measuring frame never paints
              // #72 (F12): unitless zeros — no raw 0px in a .tsx.
              : { visibility: 'hidden', left: '0', top: '0' }
          }
        >
          {/* K1.5.4 — the arrow: a triangle of 8 riding the body's top
              8px, its tip at the tile's bottom edge aiming at the
              symbol's center; it lives in the pass-through zone. */}
          <span
            className="mds-ask-tip-arrow"
            aria-hidden="true"
            style={tipPos ? { insetInlineStart: `${tipPos.arrowX - 4}px` } : undefined}
          />
          {/* K1.5.4 — the top 4px sit inside the bar's TOUCH zone
              (the tile ends at the zone's last 4px): they pass the
              button's own touches through, so the strip is
              pointer-events:none and only paints the bubble's fill. */}
          <span className="mds-ask-tip-shim" aria-hidden="true" />
          {/* The press zone: the body BELOW the touch zone alone —
              pointer-events:auto starts at the zone's bottom edge. */}
          <span
            className="mds-ask-tip-body mds-type-micro"
            onPointerDown={onTipBodyDown}
            onPointerUp={onTipBodyUp}
          >
            {inviteTip}
          </span>
        </span>
      ) : null}
    </button>
  );
}
