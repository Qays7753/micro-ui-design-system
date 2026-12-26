/**
 * FilterChips.states.ts — applicable states from BRIEF 9.0 + 9.1.
 *
 * selected/pressed/focused/disabled are the interaction states; manyChips
 * shows the horizontal-scroll behavior (the 24px peek of the next chip,
 * 23.16). 79(…) / القسم 3: selectChips shows the three variants — value
 * chips with the caret (ف12), toggles without, and a chosen one carrying
 * its VALUE — and counterChip shows «الفلاتر · N» in the selected shape.
 * The lab never renders a permanently disabled chip row (ds-states
 * presses every visible button) — the gate exercises the disabled look
 * by flipping the native property.
 */
export const FilterChipsStates = [
  'default',
  'selected',
  'pressed',
  'focused',
  'disabled',
  'manyChips',
  'selectChips',
  'counterChip',
] as const;

export type FilterChipsStateId = (typeof FilterChipsStates)[number];
