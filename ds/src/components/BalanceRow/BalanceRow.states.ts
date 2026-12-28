/**
 * BalanceRow.states.ts — the manage axis (MANAGE-SPECS 2.8 + MICRO-R7
 * 06-rows §3): the row layout (with the trailing age under the amount),
 * the overdue trailing word, the sentence layout, and the
 * hidden-amounts state.
 */
export const BalanceRowStates = ['row', 'overdue', 'sentence', 'hidden'] as const;

export type BalanceRowStateId = (typeof BalanceRowStates)[number];
