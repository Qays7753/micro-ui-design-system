/**
 * DataTable.states.ts — applicable states from BRIEF 9.0 + §1.16.
 */
export const DataTableStates = [
  'default',
  'idle',
  'loading',
  'empty',
  'row-numeric',
  'row-text',
  'value-missing',
] as const;

export type DataTableStateId = (typeof DataTableStates)[number];
