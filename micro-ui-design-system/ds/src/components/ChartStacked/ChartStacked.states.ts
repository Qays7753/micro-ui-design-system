/**
 * ChartStacked.states.ts — the component's axis: the month-out
 * distribution, and the hidden-amounts one.
 */
export const ChartStackedStates = ['idle', 'hidden'] as const;

export type ChartStackedStateId = (typeof ChartStackedStates)[number];
