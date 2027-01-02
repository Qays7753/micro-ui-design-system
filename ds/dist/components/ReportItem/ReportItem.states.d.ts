/**
 * ReportItem.states.ts — the component's axis (BATCH2-SPECS §6.4): one
 * report, two (بلاغان, no badge), three (the waiting badge appears).
 */
export declare const ReportItemStates: readonly ["one", "two", "three"];
export type ReportItemStateId = (typeof ReportItemStates)[number];
