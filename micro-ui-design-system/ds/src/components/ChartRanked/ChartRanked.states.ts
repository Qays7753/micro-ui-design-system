/**
 * ChartRanked.states.ts — the component's axis: the plain ranking, and
 * the MANAGE 3.12 second-line captions.
 */
export const ChartRankedStates = ['plain', 'captions'] as const;

export type ChartRankedStateId = (typeof ChartRankedStates)[number];
