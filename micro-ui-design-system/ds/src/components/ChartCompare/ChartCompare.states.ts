/**
 * ChartCompare.states.ts — the component's axis: the plain comparison
 * and the scrubbed slot.
 */
export const ChartCompareStates = ['idle', 'scrub'] as const;

export type ChartCompareStateId = (typeof ChartCompareStates)[number];
