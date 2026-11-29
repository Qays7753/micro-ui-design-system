/**
 * KeyValueList.states.ts — applicable states from BRIEF 9.0 + §1.15.
 */
export const KeyValueListStates = [
  'default',
  'idle',
  'value-missing',
  'value-string',
  'value-node',
  'loading',
] as const;

export type KeyValueListStateId = (typeof KeyValueListStates)[number];
