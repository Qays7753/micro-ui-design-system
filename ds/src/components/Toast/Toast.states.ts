/** Toast.states.ts — applicable states (BRIEF 9.0 + 23.12 +
 *  micro-r4/1-notifications §6, دفعة 0.21.0). */
export const ToastStates = [
  'default',
  'withAction',
  'focusedPaused',
  'topCard',
  'topCardWithMedia',
] as const;
export type ToastStateId = (typeof ToastStates)[number];
