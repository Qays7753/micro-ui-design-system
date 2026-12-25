/**
 * ChartLine.states.ts — the component's axis: the year line (12
 * points) and the scrubbed one.
 */
export const ChartLineStates = ['year', 'scrub'] as const;

export type ChartLineStateId = (typeof ChartLineStates)[number];
