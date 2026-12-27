/**
 * BalanceRow.states.ts — the manage axis (MANAGE-SPECS 2.8): the row
 * layout, the sentence layout, and the hidden-amounts state.
 */
export const BalanceRowStates = ['row', 'sentence', 'hidden'] as const;

export type BalanceRowStateId = (typeof BalanceRowStates)[number];
