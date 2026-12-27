/**
 * Surface.states.ts — applicable states from BRIEF 9.0 + 9.2.
 *
 * Containers have no selected/loading/error axis of their own; the
 * interaction states (9.0) that apply are the pressable variant (23.2:
 * Surface/Tile/ObjectCard القابلة للضغط) and the composition states. A
 * permanently disabled surface is not a thing (it is not a control).
 * أ14 (VISUAL-REVIEW-1.0 ق1): the focus surface — ONE per screen, on the
 * top needs-you/now section of a hub screen.
 */
export const SurfaceStates = [
  'default',
  'withHeader',
  'withAction',
  'pressed',
  'list',
  'focus',
] as const;

export type SurfaceStateId = (typeof SurfaceStates)[number];
