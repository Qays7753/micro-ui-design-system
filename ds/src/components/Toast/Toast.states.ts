/** Toast.states.ts — applicable states (BRIEF 9.0 + 23.12 + 23.17).
 * micro-r4/1 §6's top-card states (topCard وtopCardWithMedia) moved to
 * the `NotificationBanner` component (micro-r5/2-notifications-search،
 * القرار 91) — deleted from here with the placement itself. */
export const ToastStates = [
  'default',
  'withAction',
  'focusedPaused',
] as const;
export type ToastStateId = (typeof ToastStates)[number];
