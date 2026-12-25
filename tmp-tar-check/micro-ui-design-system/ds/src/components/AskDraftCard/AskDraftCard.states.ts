/**
 * AskDraftCard.states.ts — the card's own state axis (MICRO-ASK-CHAT-1.0
 * §5.3: the app owns the truth of the state; the five receipt states
 * fold the card into its §5.4 shape).
 */
export const AskDraftCardStates = [
  'pending',
  'editing',
  'sending',
  'saved',
  'failed',
  'unknown',
  'offline',
  'cancelled',
  'undone',
  'held',
  'expired',
] as const;

export type AskDraftCardStateId = (typeof AskDraftCardStates)[number];
