/**
 * LinkedObjects.states.ts — applicable states from BRIEF 9.0 + §3.6.
 */
export const LinkedObjectsStates = [
  'default',
  'idle',
  'empty',
  'chips-row',
  'section-rows',
  'link-sheet',
  'actions-menu',
] as const;

export type LinkedObjectsStateId = (typeof LinkedObjectsStates)[number];
