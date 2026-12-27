/**
 * Disclosure.states.ts — applicable states from BRIEF 9.0 + §1.26.
 */
export declare const DisclosureStates: readonly ["default", "closed", "open", "open-with-count"];
export type DisclosureStateId = (typeof DisclosureStates)[number];
