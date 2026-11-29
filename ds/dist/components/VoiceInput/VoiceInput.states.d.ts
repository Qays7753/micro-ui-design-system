/**
 * VoiceInput.states.ts — applicable states from BRIEF 9.0 + §1.12 +
 * ADDENDUM §2.13.
 */
export declare const VoiceInputStates: readonly ["default", "idle", "recording", "warning-ten-left", "self-stopped-at-minute", "review", "heard-nothing", "permission-denied", "unsupported", "disabled"];
export type VoiceInputStateId = (typeof VoiceInputStates)[number];
