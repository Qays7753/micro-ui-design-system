/**
 * BeforeAfter.states.ts — the component's axis (MICRO-R3-2
 * 4-edit-movement §3/§4): the changing rows, the idle no-change line,
 * the below-zero crossing (V04), and the hidden-balances view (§3 —
 * the balances alone stay «••••» while the edited amount shows).
 */
export const BeforeAfterStates = [
  'changes',
  'idle',
  'belowZero',
  'hiddenBalances',
  'loading', 'text'] as const;

export type BeforeAfterStateId = (typeof BeforeAfterStates)[number];
