/**
 * AskAboutThis.states.ts — the component's axis (BATCH2-SPECS §7.10):
 * the shared IconButton states.
 */
export const AskAboutThisStates = ['idle'] as const;

export type AskAboutThisStateId = (typeof AskAboutThisStates)[number];
