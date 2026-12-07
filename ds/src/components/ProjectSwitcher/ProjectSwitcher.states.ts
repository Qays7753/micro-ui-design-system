/**
 * ProjectSwitcher.states.ts — applicable states from BRIEF 9.0 + 9.1 +
 * ACCOUNT-PANEL-1.0 §ج (unit أ16) + MAIN-SCREENS-1.1 §1.2/§1.5 (unit ج3).
 *
 * The trigger at rest, pressed, focused, with the caret (multi) and
 * without it (single project + single role), plus the account-panel
 * entry axes: the person subject (ب1's personal roles) and the panel
 * target (the caret always shows — ب1: «السهم ظاهر، لأن اللوحة فيها
 * إعداداته»), and the main screens' bar appearance (ج3): the account
 * box tile at rest, with the other-interface dot, the person subject
 * with and without the photo, and the font-200% yield (the role line
 * drops by measured fit — the box keeps its 40 tile).
 */
export const ProjectSwitcherStates = [
  'default',
  'pressed',
  'focused',
  'withCaret',
  'singleRoleNoCaret',
  'subjectPerson',
  'targetPanel',
  'barAppearance',
  'barUnread',
  'barNoPhoto',
  'barFont200',
] as const;

export type ProjectSwitcherStateId = (typeof ProjectSwitcherStates)[number];
