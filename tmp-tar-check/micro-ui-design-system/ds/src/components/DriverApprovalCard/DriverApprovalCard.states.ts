/**
 * DriverApprovalCard.states.ts — the component's axis (BATCH2-SPECS
 * §6.3): the review form (header + data + bar), and the reject form.
 */
export const DriverApprovalCardStates = ['review', 'reject'] as const;

export type DriverApprovalCardStateId = (typeof DriverApprovalCardStates)[number];
