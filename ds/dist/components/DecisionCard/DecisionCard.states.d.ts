/**
 * DecisionCard.states.ts — the component's axis (BATCH2-SPECS §6.2):
 * the review form fresh (primary disabled), all checks on, the reject
 * form open, and the reject form's no-reason error.
 */
export declare const DecisionCardStates: readonly ["fresh", "all-checked", "reject", "reject-error"];
export type DecisionCardStateId = (typeof DecisionCardStates)[number];
