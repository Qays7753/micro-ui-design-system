/**
 * AskUserMessage.states.ts — the component's axis (BATCH2-SPECS §7.3):
 * sent, spoken (the mic prefix), and not-sent (the error pair).
 */
export declare const AskUserMessageStates: readonly ["sent", "voice", "error"];
export type AskUserMessageStateId = (typeof AskUserMessageStates)[number];
