/**
 * ReviewQueueItem.states.ts — the component's axis (BATCH2-SPECS §6.1):
 * a fresh unread item, an opened one (no dot), and one with no age yet.
 */
export const ReviewQueueItemStates = ['unread', 'opened', 'no-age', 'late', 'selected'] as const;

export type ReviewQueueItemStateId = (typeof ReviewQueueItemStates)[number];
