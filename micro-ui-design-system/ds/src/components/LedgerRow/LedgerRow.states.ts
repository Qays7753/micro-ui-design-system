/**
 * LedgerRow.states.ts — the manage axis (MANAGE-SPECS 2.7): the active
 * row, the cancelled one (badge + muted), the reversal (muted with the
 * opposite sign).
 */
export const LedgerRowStates = ['active', 'cancelled', 'reversal'] as const;

export type LedgerRowStateId = (typeof LedgerRowStates)[number];
