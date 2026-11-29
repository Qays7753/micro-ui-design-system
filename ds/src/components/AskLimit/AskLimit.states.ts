/**
 * AskLimit.states.ts — the component's axis (BATCH2-SPECS §7.8): the two
 * sentences (permissions / no data).
 */
export const AskLimitStates = ['permission', 'data'] as const;

export type AskLimitStateId = (typeof AskLimitStates)[number];
