/**
 * ListingHeader.states.ts — the component's axis (MICRO-MARKET-2.0 §3.2):
 * the fixed price, by quantity («من»), starts at, on request, a long title
 * at 200%, and a 7-digit amount.
 */
export declare const ListingHeaderStates: readonly ["fixed", "fromQuantity", "startsWith", "onRequest", "longTitle", "sevenDigits"];
export type ListingHeaderStateId = (typeof ListingHeaderStates)[number];
