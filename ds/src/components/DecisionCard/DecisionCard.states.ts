/**
 * DecisionCard.states.ts — the component's axis (BATCH2-SPECS §6.2):
 * the review form fresh (primary disabled), all checks on, the reject
 * form open, and the reject form's no-reason error.
 */
export const DecisionCardStates = ['fresh', 'all-checked', 'reject', 'reject-error'] as const;

export type DecisionCardStateId = (typeof DecisionCardStates)[number];
