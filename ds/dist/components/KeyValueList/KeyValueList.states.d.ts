/**
 * KeyValueList.states.ts — applicable states from BRIEF 9.0 + §1.15.
 */
export declare const KeyValueListStates: readonly ["default", "idle", "value-missing", "value-string", "value-node", "loading"];
export type KeyValueListStateId = (typeof KeyValueListStates)[number];
