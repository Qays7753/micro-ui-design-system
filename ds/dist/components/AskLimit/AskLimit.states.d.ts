/**
 * AskLimit.states.ts — the component's axis (BATCH2-SPECS §7.8): the two
 * sentences (permissions / no data), and ASK-2's daily count (left / over).
 */
export declare const AskLimitStates: readonly ["permission", "data", "left", "over"];
export type AskLimitStateId = (typeof AskLimitStates)[number];
