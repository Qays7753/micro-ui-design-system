/**
 * SellerLine.states.ts — the component's axis (MICRO-MARKET-2.0 §1.6):
 * the line for a supplier without a listing, pressed, and the line at
 * 200% where the words wrap.
 */
export declare const SellerLineStates: readonly ["default", "pressed", "font200"];
export type SellerLineStateId = (typeof SellerLineStates)[number];
