/** AdminFrame.states.ts — MICRO-ADMIN: the frame's axis. */
export const AdminFrameStates = ['idle', 'count', 'dot', 'banner', 'back', 'pane'] as const;

export type AdminFrameStateId = (typeof AdminFrameStates)[number];
