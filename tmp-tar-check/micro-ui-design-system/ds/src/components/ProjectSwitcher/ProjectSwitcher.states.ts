/**
 * ProjectSwitcher.states.ts — applicable states from BRIEF 9.0 + 9.1 +
 * ACCOUNT-PANEL-1.0 §ج (unit أ16) + MAIN-SCREENS-1.1 §1.2/§1.5 (unit ج3).
 *
 * The trigger at rest, pressed, focused, with the caret (multi) and
 * without it (single project + single role), plus the account-panel
 * entry axes: the person subject (ب1's personal roles) and the panel
 * target (the caret always shows — ب1: «السهم ظاهر، لأن اللوحة فيها
 * إعداداته»).
 */
export const ProjectSwitcherStates = [
  'default',
  'pressed',
  'focused',
  'withCaret',
  'singleRoleNoCaret',
  'subjectPerson',
  'targetPanel',
] as const;

export type ProjectSwitcherStateId = (typeof ProjectSwitcherStates)[number];
