/**
 * OrderRow.states.ts — the manage axis (MANAGE-SPECS 2.6): «مشروعي
 * الآن» compact with the action, the tracker row with the swipe, and
 * the cancelled row (no action, «ملغى»).
 */
export const OrderRowStates = ['now', 'tracker', 'cancelled'] as const;

export type OrderRowStateId = (typeof OrderRowStates)[number];
