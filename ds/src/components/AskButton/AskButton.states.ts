/**
 * AskButton.states.ts — applicable states from BRIEF 9.0 + 4.2 +
 * MAIN-SCREENS-1.1 §1.2 + ملحق الحركة 1.1 §2/§3.
 *
 * The bar tile at rest, pressed, focused, with the unread dot, the
 * labeled capsule (and its fold after the first Ask open), the invite's
 * waiting and playing phases, and the long-press recording entry
 * point.
 */
export const AskButtonStates = [
  'default',
  'pressed',
  'focused',
  'unreadDot',
  'labeled',
  'labelFold',
  'inviteWaiting',
  'invitePlaying',
  'longPressRecording',
] as const;

export type AskButtonStateId = (typeof AskButtonStates)[number];
