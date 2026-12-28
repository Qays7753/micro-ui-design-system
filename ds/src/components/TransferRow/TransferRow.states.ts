/**
 * TransferRow.states.ts — the component's axis (BATCH2-SPECS §2.2 +
 * MICRO-R7 06-rows §3): the default transfer, the missing caption
 * fallback, hidden amounts, and the loading skeleton.
 */
export const TransferRowStates = [
  'default',
  'noCaption',
  'hidden',
  'loading',
] as const;

export type TransferRowStateId = (typeof TransferRowStates)[number];
