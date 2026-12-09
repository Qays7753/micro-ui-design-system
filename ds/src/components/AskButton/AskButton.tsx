/**
 * AskButton — the Ask Micro bar tile (MAIN-SCREENS-1.1 §1.2 + BRIEF
 * 9.1/4.2(1)/23.24(2) + ملحق الحركة 1.1 §2/§3 — the repair round,
 * item 8).
 *
 * - The VISIBLE tile: 40 (size.bar-button — MAIN-SCREENS 7.2 names it
 *   ask-button's alias) of surface with a hairline surface-edge border
 *   and radius-md, riding INSIDE a real 48×48 touch zone (the owner's
 *   2026-12-06 ruling: judge by the ACTUAL touch region — the tile is
 *   40, the zone is 48: padding space-4 × 2).
 * - The Micro symbol at 24 (size.icon-24) in its original module
 *   colors; the 6px unread dot (size.dot-ask) sits in the symbol's
 *   empty CENTER (4.2 — the dot's only mark use).
 * - showLabel (§2-2): the capsule — height 40, start padding 8, end
 *   12, the symbol then 8 then «اسأل» in label-strong text-primary;
 *   never on a bar narrower than 360 (ق2 — measured at mount and on
 *   resize; 200% changes the effective room as much as the width
 *   does). The label FOLDS after the app drops showLabel (§2-3:
 *   exit.sm on the label alone; the app owns the «it happened»
 *   memory).
 * - Press ح02 on the WHOLE tile (scale 0.96 + surface-pressed, the
 *   8px move cancel — usePress); long-press = direct voice recording
 *   (9.1); Enter/Space fire the press too (23.2).
 * - Screen reader (§2-6): «اسأل Micro» and with the dot «اسأل
 *   Micro، فيه جواب جديد».
 * - The invite ح41 (§3): with `invite` armed the button waits for the
 *   page's quiet (MOTION_INVITE.idle with no pointerdown/scroll/
 *   keydown anywhere — any interaction restarts the count), plays
 *   once if quiet arrives within max-wait, and reports through
 *   onInviteEnd(false) otherwise; a press DURING the play opens Ask
 *   immediately and the symbol returns in xs; hidden pages cancel;
 *   reduced motion keeps the timings as a single background tint.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePress } from '../../lib/use-press';
import { MOTION_EXIT_SM, MOTION_INVITE, inviteCssVars } from '../../motion/tokens';
import { AskSymbolIcon } from '../../icons';
import { t } from '../../i18n/ar';
import type { AskButtonProps } from './AskButton.types';
import './AskButton.css';
import '../../motion/motion.css';

type InvitePhase = 'idle' | 'waiting' | 'playing';

export function AskButton({
  selected = false,
  onPress,
  onLongPress,
  showLabel = false,
  invite = false,
  onInviteEnd,
  inviteAllowed,
  className,
  id,
  style,
  ref,
  ...rest
}: AskButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);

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
    },
    [clearTimers, onInviteEnd],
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

  // The press: a press during the play cuts it (Ask opens at once, the
  // symbol returns in xs) — usePress owns ح02 (the 8px cancel) and the
  // 9.1 long-press; Enter/Space fire the same path (23.2).
  const handlePress = useCallback(() => {
    if (playingRef.current) finish(false);
    onPress?.();
  }, [finish, onPress]);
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
    </button>
  );
}
