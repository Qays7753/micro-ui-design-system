/**
 * MovementRow.states.ts — the component's axis (BATCH2-SPECS §2.1 +
 * MICRO-R7 06-rows §1): both directions, the draft word, the cancelled
 * row, the hidden-amounts view and the loading skeleton.
 */
export const MovementRowStates = [
  'in',
  'out',
  'draft',
  'cancelled',
  'hidden',
  'loading',
] as const;

export type MovementRowStateId = (typeof MovementRowStates)[number];
