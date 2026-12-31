/**
 * AskAnswer.states.ts — the component's axis (BATCH2-SPECS §7.4): the
 * complete answer, the working one (thinking), the error pair.
 */
export const AskAnswerStates = ['idle', 'loading', 'error', 'explaining', 'explained', 'explain-failed', 'explain-unavailable'] as const;

export type AskAnswerStateId = (typeof AskAnswerStates)[number];
