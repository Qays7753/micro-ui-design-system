/** SplitView.states.ts — MICRO-ADMIN: the list alone, or an item open. */
export const SplitViewStates = ['list', 'open'] as const;

export type SplitViewStateId = (typeof SplitViewStates)[number];
