/**
 * ReviewQueueItem.states.ts — the component's axis (BATCH2-SPECS §6.1):
 * a fresh unread item, an opened one (no dot), and one with no age yet.
 */
export declare const ReviewQueueItemStates: readonly ["unread", "opened", "no-age", "late", "selected"];
export type ReviewQueueItemStateId = (typeof ReviewQueueItemStates)[number];
