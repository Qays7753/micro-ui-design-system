/** EmptyState.states.ts — applicable states from BRIEF 9.0 + 23.7 + K6. */
export const EmptyStateStates = ['default', 'withIcon', 'withAction'] as const;
export type EmptyStateStateId = (typeof EmptyStateStates)[number];
