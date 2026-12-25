/**
 * AskReplies.states.ts — the component's axis (MICRO-ASK-CHAT-1.0 §4.1):
 * the two group shapes and the pressed moment.
 */
export const AskRepliesStates = ['short', 'long', 'pressed'] as const;

export type AskRepliesStateId = (typeof AskRepliesStates)[number];
