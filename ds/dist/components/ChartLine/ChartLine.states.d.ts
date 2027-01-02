/**
 * ChartLine.states.ts — the component's axis: the year line (12
 * points), the scrubbed one, and a series with unknown values.
 */
export declare const ChartLineStates: readonly ["year", "scrub", "gap"];
export type ChartLineStateId = (typeof ChartLineStates)[number];
