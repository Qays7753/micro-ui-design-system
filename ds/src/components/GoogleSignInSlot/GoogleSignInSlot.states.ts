/**
 * GoogleSignInSlot.states.ts — applicable states from BRIEF 9.0 + §1.25.
 */
export const GoogleSignInSlotStates = [
  'default',
  'loading',
  'busy',
  'error',
  'bar-mode',
] as const;

export type GoogleSignInSlotStateId = (typeof GoogleSignInSlotStates)[number];
