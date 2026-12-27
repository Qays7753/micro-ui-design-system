/**
 * AskButton.states.ts — applicable states from BRIEF 9.0 + 4.2 +
 * MAIN-SCREENS-1.1 §1.2 + MICRO-R6/القرار 93.
 *
 * The bar tile at rest, pressed (the root zone flashes — the logo's own
 * `press` motion is the finger's reply; the 0.96 shrink is gone from
 * this button alone), focused, with the unread dot (MicroLogo's own),
 * the labeled capsule (and its fold after the first Ask open), the
 * invite playing (the motion plays NOW — the schedule is the app's),
 * and the long-press recording entry point at this button's own 420.
 */
export const AskButtonStates = [
  'default',
  'pressed',
  'focused',
  'unreadDot',
  'labeled',
  'labelFold',
  'invite',
  'longPressRecording',
] as const;

export type AskButtonStateId = (typeof AskButtonStates)[number];
