/**
 * OrderRow.states.ts — the manage axis (MANAGE-SPECS 2.6): «مشروعي
 * الآن» compact with the action, the tracker row with the swipe, and
 * the cancelled row (no action, «ملغى»).
 */
export declare const OrderRowStates: readonly ["now", "tracker", "cancelled"];
export type OrderRowStateId = (typeof OrderRowStates)[number];
