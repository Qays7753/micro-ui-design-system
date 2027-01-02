/** RecordTable.states.ts — MICRO-ADMIN: the table's axis. */
export declare const RecordTableStates: readonly ["idle", "sorted", "selected", "disabled", "read-only", "unknown", "long-text", "loading", "reordering", "more-loading", "more-failed", "empty", "error"];
export type RecordTableStateId = (typeof RecordTableStates)[number];
