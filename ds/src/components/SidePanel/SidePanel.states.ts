/**
 * SidePanel.states.ts — applicable states from ACCOUNT-PANEL-1.0 §ج
 * ("حالاتها: مغلقة، وتُفتح، ومفتوحة، وتُسحب، وتُغلق، و«تقليل الحركة»").
 *
 * The app owns `open`; the panel's motion axes are the entrance (from the
 * start edge), the open rest, the horizontal drag (following / past the
 * dismissal threshold / returned), the exit, and the reduced-motion fade
 * that replaces the whole slide — plus ج7 (MAIN-SCREENS-1.1 §5.3, the
 * السائق column): the driver density's ×0.75 on every motion duration.
 */
export const SidePanelStates = [
  'default',
  'opening',
  'open',
  'dragging',
  'pastThreshold',
  'closing',
  'reducedMotion',
  'driverMotion',
] as const;

export type SidePanelStateId = (typeof SidePanelStates)[number];
