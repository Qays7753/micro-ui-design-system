/**
 * ChartBars.states.ts — the component's axis (BATCH2-SPECS §8.1/8.2 +
 * MANAGE 3.12): the positive days, the net weeks with a negative one,
 * and the incomplete week.
 */
export declare const ChartBarsStates: readonly ["positive", "negative", "incomplete"];
export type ChartBarsStateId = (typeof ChartBarsStates)[number];
