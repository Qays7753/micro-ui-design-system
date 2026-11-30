/**
 * NotificationCenter.states.ts — applicable states from BATCH2-SPECS
 * §1.23-4 (the shared 0.2-1 states ride the composed parts).
 *
 * The full sheet with both groups, the loading skeletons, the empty
 * sentence, and the read transition of a pressed row.
 */
export const NotificationCenterStates = [
  'default',
  'loading',
  'empty',
  'pressedRead',
] as const;

export type NotificationCenterStateId = (typeof NotificationCenterStates)[number];
