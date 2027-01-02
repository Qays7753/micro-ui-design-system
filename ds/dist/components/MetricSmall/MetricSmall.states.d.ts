/**
 * MetricSmall.states.ts — same axes as Metric (BRIEF 9.3: نفس التشريح).
 */
export declare const MetricSmallStates: readonly ["default", "withCents", "missing", "loading", "noDiff", "press", "disabled", "compare", "compareUnknown", "failed"];
export type MetricSmallStateId = (typeof MetricSmallStates)[number];
