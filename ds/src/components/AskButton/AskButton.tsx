/**
 * AskButton — the Ask Micro bar mark (MAIN-SCREENS-1.1 §1.2 + MICRO-R6/القرار
 * 93: the mark is `<MicroLogo>` itself).
 *
 * - r6 §4 (the ready line): `<MicroLogo size={size.ask-button}
 *   motion={pressed ? 'press' : invite ? 'invite' : 'none'} unread={…} />`
 *   — the logo paints alone inside the SAME real 48 touch zone (the mark
 *   is 40; the zone is 48: padding space-4 × 2 — the owner's 2026-12-06
 *   actual-touch ruling).
 * - The press shrink (0.96) is REMOVED from this button alone (r6 §5:
 *   «الحركة press هي رد الضغط هنا، فأزيلوا تصغير الضغط (0.96) عن هذا
 *   الزر وحده، حتى لا يجتمعا»); the touched control still answers —
 *   the ROOT 48-zone flashes surface-pressed (23.2, ds-states).
 * - The long-press is 420 for this button ALONE
 *   (motion.brand.logo.hold-press.long-ms — القرار 93 amends القرار 86);
 *   every other use-press place keeps the platform 500.
 * - The unread dot is MicroLogo's own (r6 §8): `.mds-ask-dot` is deleted
 *   so the dot is never drawn twice.
 * - The invite's quiet wait and the K1.5 bubble left with the button:
 *   the WHEN is the app's (r6 §5) — `invite` now means «play now», and
 *   the bubble under the bar is `<MicroLogoTip>` in the app, anchored at
 *   `markRef`.
 * - showLabel (§2-2): the capsule — height 40, start padding 8, end
 *   12, the logo then 8 then «اسأل» in label-strong text-primary; never
 *   on a bar narrower than 360 (ق2 — measured at mount and on resize).
 *   The label FOLDS after the app drops showLabel (§2-3: exit.sm on the
 *   label alone; the app owns the «it happened» memory). Decision 74(أ):
 *   showLabel=false ALWAYS from day one — the option and its fold STAY
 *   (a library capability with its own states/tests).
 * - Enter/Space fire the press too (23.2).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePress } from '../../lib/use-press';
import { MOTION_EXIT_SM } from '../../motion/tokens';
import { getToken } from '../../tokens/tokens';
import { MicroLogo } from '../MicroLogo/index';
import { t } from '../../i18n/ar';
import type { AskButtonProps } from './AskButton.types';
import './AskButton.css';

/** r6 §5/القرار 93: this button's long-press alone is 420. */
const HOLD_PRESS_MS: number = getToken('motion.brand.logo.hold-press.long-ms');

export function AskButton({
  selected = false,
  onPress,
  onLongPress,
  showLabel = false,
  invite = false,
  onInviteEnd,
  markRef,
  returnFrom,
  returnRun,
  className,
  id,
  style,
  ref,
  ...rest
}: AskButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);

  /* ── r6 §3 — the invite: the motion plays while `invite` holds; its
   * natural end reports once so the app lowers the arm and records the
   * day. A cut (invite→false) simply joins back to rest inside the
   * engine (join-ms) — no second callback for it: the app made it.
   *
   * The once-guard is STATE adjusted during render — the documented
   * compare-and-adjust pattern (AskPanel's own wasAmountMode rides it
   * too): a rising `invite` resets the guard, and the end callback (an
   * event, where setState is at home) latches it before reporting.
   * react-hooks v7 (refs/immutability) forbade the old prevRef
   * render-phase reset, and the state keeps the exact same
   * per-session once contract. */
  const [inviteEnded, setInviteEnded] = useState(false);
  const [wasInvite, setWasInvite] = useState(invite);
  if (wasInvite !== invite) {
    setWasInvite(invite);
    if (invite) setInviteEnded(false);
  }
  const onLogoEnd = useCallback(
    (motion: string) => {
      if (motion !== 'invite') return;
      if (inviteEnded) return;
      setInviteEnded(true);
      onInviteEnd?.(true);
    },
    [inviteEnded, onInviteEnd],
  );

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
  // (data-ds-ask-label-fold drives the CSS), then leaves. Only a
  // true→false TRANSITION folds (a mount without a label never does).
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

  // The press: usePress owns ح02 (the 8px cancel) and the 9.1 long-press
  // at THIS button's own 420; Enter/Space fire the same path (23.2).
  const { isPressed, pressProps } = usePress({
    onPress,
    onLongPress,
    longPressMs: HOLD_PRESS_MS,
  });
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      onPress?.();
    },
    [onPress],
  );

  const name = selected ? t('sr.askUnread') : t('sr.ask');

  // Both the internal refs and the host's ref-as-prop land on the same
  // button.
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
      data-ds-ask-labeled={label ? '' : undefined}
      data-ds-ask-label-fold={folding ? 'true' : undefined}
      style={style}
      onKeyDown={onKeyDown}
      {...pressProps}
      {...rest}
    >
      <span className="mds-ask-face">
        {/* r6 §4 — the ready line: the mark is the logo itself; the dot
            is its own (r6 §8) and the press/invite are its motions. The
            return (from the conversation's last logo) rides this same
            copy: from + run replay it once per close. */}
        <MicroLogo
          ref={markRef}
          size={getToken('size.ask-button')}
          motion={isPressed ? 'press' : invite ? 'invite' : 'none'}
          unread={selected}
          from={returnFrom}
          run={returnRun}
          onEnd={onLogoEnd}
        />
        {label ? <span className="mds-ask-label">{t('ask.label')}</span> : null}
      </span>
    </button>
  );
}
