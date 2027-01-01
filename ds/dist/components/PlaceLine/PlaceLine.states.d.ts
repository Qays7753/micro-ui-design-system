/**
 * PlaceLine.states.ts — the component's axis (MICRO-MARKET-2.0 §1.3):
 * the default place («كل الأردن»), a chosen city, pressed, and a long
 * city name at 200%.
 */
export declare const PlaceLineStates: readonly ["default", "city", "pressed", "longName"];
export type PlaceLineStateId = (typeof PlaceLineStates)[number];
