/**
 * ErrorState.states.ts — applicable states from BRIEF 9.0 + §1.21.
 */
export const ErrorStatesStates = [
  'default',
  'standalone',
  'with-previous-data',
  'retrying',
  'icon-danger',
  'no-retry',
] as const;

export type ErrorStateStateId = (typeof ErrorStatesStates)[number];
