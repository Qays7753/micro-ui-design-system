/**
 * AskComputedResult.states.ts — the component's axis (BATCH2-SPECS
 * §7.5): the number with its source link, and the source sheet open.
 */
export declare const AskComputedResultStates: readonly ["idle", "source-open", "link", "open"];
export type AskComputedResultStateId = (typeof AskComputedResultStates)[number];
