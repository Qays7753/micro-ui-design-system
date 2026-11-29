/**
 * PriceTierBuilder.states.ts — applicable states from BRIEF 9.0 + §1.14.
 */
export const PriceTierBuilderStates = [
  'default',
  'idle',
  'empty',
  'filled',
  'open-tail',
  'add-sheet',
  'edit-sheet',
  'error-below',
  'error-needs-end',
  'error-price',
  'delete-confirm',
  'loading',
  'disabled',
] as const;

export type PriceTierBuilderStateId = (typeof PriceTierBuilderStates)[number];
