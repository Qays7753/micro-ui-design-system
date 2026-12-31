/**
 * VoiceInput.states.ts — applicable states from BRIEF 9.0 + §1.12 +
 * ADDENDUM §2.13 + MICRO-ASK-CHAT-1.0 §3.2 + MICRO-ASK-VOICE-1.0
 * (decisions 84/86 — the 0.20.0 ask rework).
 */
export const VoiceInputStates = [
  'default',
  'idle',
  'recording',
  'arming',
  'warning-ten-left',
  'self-stopped-at-minute',
  'silence-stopped',
  'review',
  'heard-nothing',
  'converting',
  'saved',
  'permission-denied',
  'unsupported',
  'disabled',
] as const;

export type VoiceInputStateId = (typeof VoiceInputStates)[number];
