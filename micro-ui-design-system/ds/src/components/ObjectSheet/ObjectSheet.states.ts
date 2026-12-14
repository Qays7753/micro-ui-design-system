/**
 * ObjectSheet.states.ts — applicable states from BRIEF 9.0 + §1.19.
 */
export const ObjectSheetStates = [
  'default',
  'loading',
  'error',
  'locked',
  'with-track',
  'with-actions',
] as const;

export type ObjectSheetStateId = (typeof ObjectSheetStates)[number];
