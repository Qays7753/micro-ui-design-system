/**
 * ChartLine.states.ts — the component's axis: the year line (12
 * points), the scrubbed one, and a series with unknown values.
 */
export const ChartLineStates = ['year', 'scrub', 'gap'] as const;

export type ChartLineStateId = (typeof ChartLineStates)[number];
