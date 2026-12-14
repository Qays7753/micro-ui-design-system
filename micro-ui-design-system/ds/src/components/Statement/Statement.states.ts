/**
 * Statement.states.ts — the manage axis (MANAGE-SPECS 2.11): the income
 * list (P-31's data), the loading skeleton, the empty state.
 */
export const StatementStates = ['income', 'loading', 'empty'] as const;

export type StatementStateId = (typeof StatementStates)[number];
