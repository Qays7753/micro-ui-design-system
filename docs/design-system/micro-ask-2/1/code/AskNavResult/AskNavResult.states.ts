/**
 * AskNavResult.states.ts — the component's axis (BATCH2-SPECS §7.7): the
 * live object link, and the deleted one.
 */
export const AskNavResultStates = ['live', 'status', 'gone'] as const;

export type AskNavResultStateId = (typeof AskNavResultStates)[number];
