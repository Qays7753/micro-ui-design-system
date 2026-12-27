/**
 * ActivityLog.states.ts — applicable states from BRIEF 9.0 + §1.18.
 */
export const ActivityLogStates = [
  'default',
  'idle',
  'loading',
  'empty',
  'day-header',
  'full-log-disclosure',
] as const;

export type ActivityLogStateId = (typeof ActivityLogStates)[number];
