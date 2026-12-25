/**
 * PermissionNotice.states.ts — applicable states from BRIEF 9.0 + §1.22.
 *
 * The notice is a passive inset: one state, no interaction, no data
 * states (§1.22-4). The lab axis is the app's own composition with the
 * surrounding Surface.
 */
export const PermissionNoticeStates = [
  'default',
  'inSurface',
] as const;

export type PermissionNoticeStateId = (typeof PermissionNoticeStates)[number];
