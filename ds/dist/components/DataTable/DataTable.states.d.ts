/**
 * DataTable.states.ts — applicable states from BRIEF 9.0 + §1.16.
 */
export declare const DataTableStates: readonly ["default", "idle", "loading", "empty", "row-numeric", "row-text", "value-missing"];
export type DataTableStateId = (typeof DataTableStates)[number];
