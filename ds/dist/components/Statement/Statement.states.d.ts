/**
 * Statement.states.ts — the manage axis (MANAGE-SPECS 2.11): the income
 * list (P-31's data), the loading skeleton, the empty state.
 */
export declare const StatementStates: readonly ["income", "loading", "empty"];
export type StatementStateId = (typeof StatementStates)[number];
