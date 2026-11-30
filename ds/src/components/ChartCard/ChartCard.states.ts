/**
 * ChartCard.states.ts — the component's axis (BATCH2-SPECS §8.0): the
 * live chart, the loading skeleton, the empty sentence.
 */
export const ChartCardStates = ['idle', 'loading', 'empty'] as const;

export type ChartCardStateId = (typeof ChartCardStates)[number];
