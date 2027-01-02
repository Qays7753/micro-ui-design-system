/**
 * AskAnswer.states.ts — the component's axis (BATCH2-SPECS §7.4): the
 * complete answer, the working one (thinking), the error pair.
 */
export declare const AskAnswerStates: readonly ["idle", "loading", "error", "explaining", "explained", "explain-failed", "explain-unavailable"];
export type AskAnswerStateId = (typeof AskAnswerStates)[number];
