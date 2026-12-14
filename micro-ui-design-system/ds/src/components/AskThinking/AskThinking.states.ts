/**
 * AskThinking.states.ts — the component's axis (BATCH2-SPECS §7.9): one
 * state; it leaves when the words start.
 */
export const AskThinkingStates = ['idle'] as const;

export type AskThinkingStateId = (typeof AskThinkingStates)[number];
