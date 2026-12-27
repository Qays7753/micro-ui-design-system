/**
 * SlideToConfirm.states.ts — applicable states from BRIEF 9.0 + §1.13.
 */
export const SlideToConfirmStates = [
  'default',
  'idle',
  'dragging',
  'past-confirm-ratio',
  'hold-filling',
  'loading',
  'done',
  'disabled',
] as const;

export type SlideToConfirmStateId = (typeof SlideToConfirmStates)[number];
