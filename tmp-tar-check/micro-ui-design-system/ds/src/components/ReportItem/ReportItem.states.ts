/**
 * ReportItem.states.ts — the component's axis (BATCH2-SPECS §6.4): one
 * report, two (بلاغان, no badge), three (the waiting badge appears).
 */
export const ReportItemStates = ['one', 'two', 'three'] as const;

export type ReportItemStateId = (typeof ReportItemStates)[number];
