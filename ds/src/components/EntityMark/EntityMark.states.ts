/**
 * EntityMark.states.ts — the cases the lab renders (BRIEF 23.5, 23.24(4),
 * section 25 data): the three sizes with the isolated initial, the fund-type
 * object marks, the optional verification badges, and the photo mark
 * (spec 3.1 §2.3.4, unit أ4): the src photo with its center crop and the
 * failed-load letter fallback.
 */
export const EntityMarkStates = [
  'initial',
  'sizes',
  'accountSizes',
  'fundTypes',
  'approved',
  'pending',
  'withImage',
  'camera',
] as const;

export type EntityMarkStateId = (typeof EntityMarkStates)[number];
