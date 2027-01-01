/**
 * AskComputedResult.states.ts — the component's axis (BATCH2-SPECS
 * §7.5): the number with its source link, and the source sheet open.
 */
export const AskComputedResultStates = ['idle', 'source-open', 'link', 'open'] as const;

export type AskComputedResultStateId = (typeof AskComputedResultStates)[number];
