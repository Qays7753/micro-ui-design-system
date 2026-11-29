/**
 * Disclosure.states.ts — applicable states from BRIEF 9.0 + §1.26.
 */
export const DisclosureStates = [
  'default',
  'closed',
  'open',
  'open-with-count',
] as const;

export type DisclosureStateId = (typeof DisclosureStates)[number];
