/** ToolRow.states.ts — applicable states (BRIEF 9.0 +
 *  MICRO-ORDERS-TOOLS-1.0 §1). */
export const ToolRowStates = [
  'default',
  'calendarMode',
  'listMode',
  'marketRow',
  'wrapped320',
] as const;

export type ToolRowStateId = (typeof ToolRowStates)[number];
