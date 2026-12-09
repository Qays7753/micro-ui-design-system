/**
 * ds/src/motion/tokens.ts — the motion addendum's own token family, seeded
 * into the library by the pieces that transfer first (REPORT-MOTION «سجل
 * النقل»: every motion piece lands in ds/src/motion/ with its tokens).
 *
 * This round carries exactly what the transferred ح41 invite and the §2-3
 * label fold read (MOTION-ADDENDUM-1.0 §8.1 + ملحق 1.1 §3, values
 * verbatim); the FULL §8.1/§8.3 set arrives with MotionProvider (ت1) —
 * the sim's own motion/tokens.ts stays the source until then.
 *
 * The values are the addendum's own numbers, quoted verbatim as typed
 * constants (the addendum's token family is separate from tokens.json —
 * REPORT-MOTION M1-أ; tokens.json never carried them). ms values reach
 * CSS through the CSS vars map below — never a raw literal in a rule.
 */

/** ملحق 1.1 §3 — ح41 الدعوة. */
export const MOTION_INVITE = {
  /** Quiet needed before the invite plays: any pointerdown/scroll/keydown in the page restarts the count. */
  idle: 3000,
  /** No quiet within the cap → cancelled (onInviteEnd(false), ق1). */
  'max-wait': 20000,
  /** ONE full counter-clockwise turn on the svg itself (ح35's rotation axis). */
  turn: -360,
  /** The turn's duration (move easing). */
  ms: 1200,
  /** The signal module (terracotta, module-right) closes LAST: +80. */
  'signal-extra': 80,
  /** The units spread this many grid units then close (0%/35%/65%/100%). */
  offset: 24,
} as const;

/** §8.1 — exit.sm: the label's fold (the capsule collapses after the first Ask open, §2-3). */
export const MOTION_EXIT_SM = 120;

/** The CSS vars the invite keyframes read (the component plants them on its own root — the values above). */
export function inviteCssVars(): Record<string, string> {
  return {
    '--ds-motion-invite-idle': `${MOTION_INVITE.idle}ms`,
    '--ds-motion-invite-max-wait': `${MOTION_INVITE['max-wait']}ms`,
    '--ds-motion-invite-ms': `${MOTION_INVITE.ms}ms`,
    '--ds-motion-invite-signal-extra': `${MOTION_INVITE['signal-extra']}ms`,
    '--ds-motion-invite-offset': `${MOTION_INVITE.offset}px`,
    '--ds-motion-exit-sm': `${MOTION_EXIT_SM}ms`,
  };
}
