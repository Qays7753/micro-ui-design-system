/**
 * MovementRow.states.ts — the component's axis (BATCH2-SPECS §2.1 +
 * MICRO-R7 06-rows §1): both directions, the draft word, the cancelled
 * row, the hidden-amounts view and the loading skeleton.
 */
export declare const MovementRowStates: readonly ["in", "out", "draft", "cancelled", "hidden", "loading"];
export type MovementRowStateId = (typeof MovementRowStates)[number];
