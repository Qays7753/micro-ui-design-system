/**
 * ChartCard.states.ts — the component's axis (BATCH2-SPECS §8.0): the
 * live chart, the loading skeleton, the empty sentence.
 */
export declare const ChartCardStates: readonly ["idle", "loading", "empty"];
export type ChartCardStateId = (typeof ChartCardStates)[number];
