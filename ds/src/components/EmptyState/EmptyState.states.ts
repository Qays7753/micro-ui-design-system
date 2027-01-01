/** EmptyState.states.ts — applicable states from BRIEF 9.0 + 23.7 + K6, and the dashboard's centred card (331, D04). */
export const EmptyStateStates = ['default', 'withIcon', 'withAction', 'center'] as const;
export type EmptyStateStateId = (typeof EmptyStateStates)[number];
