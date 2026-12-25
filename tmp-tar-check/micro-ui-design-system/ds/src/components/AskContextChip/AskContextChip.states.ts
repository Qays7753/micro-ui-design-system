/**
 * AskContextChip.states.ts — the component's axis (BATCH2-SPECS §7.2):
 * one state (a non-interactive element).
 */
export const AskContextChipStates = ['idle'] as const;

export type AskContextChipStateId = (typeof AskContextChipStates)[number];
