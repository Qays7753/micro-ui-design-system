/**
 * VoiceInput.states.ts — applicable states from BRIEF 9.0 + §1.12 +
 * ADDENDUM §2.13.
 */
export const VoiceInputStates = [
  'default',
  'idle',
  'recording',
  'warning-ten-left',
  'self-stopped-at-minute',
  'review',
  'heard-nothing',
  'permission-denied',
  'unsupported',
  'disabled',
] as const;

export type VoiceInputStateId = (typeof VoiceInputStates)[number];
