/**
 * AskReplies.states.ts — the component's axis (MICRO-ASK-CHAT-1.0 §4.1):
 * the two group shapes and the pressed moment.
 */
export declare const AskRepliesStates: readonly ["short", "long", "pressed"];
export type AskRepliesStateId = (typeof AskRepliesStates)[number];
