/** RecordTable.states.ts — MICRO-ADMIN: the table's axis. */
export const RecordTableStates = [
  'idle',
  'sorted',
  'selected',
  'disabled',
  'read-only',
  'unknown',
  'long-text',
  'loading',
  'reordering',
  'more-loading',
  'more-failed',
  'empty',
  'error',
] as const;

export type RecordTableStateId = (typeof RecordTableStates)[number];
