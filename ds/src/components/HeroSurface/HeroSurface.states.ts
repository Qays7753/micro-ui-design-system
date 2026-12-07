/**
 * HeroSurface.states.ts — applicable states from BRIEF 9.0 + 23.8 + 23.25
 * + MAIN-SCREENS-1.1 §2.2 (unit ج5).
 *
 * The hero is passive chrome (the toggle inside it is interactive on its
 * own); the axes that matter visually are value shape (plain, with cents,
 * missing (—), the long-number drop to number-lg in one step), no diff,
 * the optional small line (23.25, addendum 1.6 أ-ج), the status variant
 * (words at title-screen, no toggle, the 132 height contract), the
 * loading skeleton (size.skeleton-hero + one caption line, aria-busy),
 * and the error third line («تعذّر التحديث.» + the retry link).
 */
export const HeroSurfaceStates = [
  'default',
  'withCents',
  'missing',
  'longNumber',
  'noDiff',
  'withSparkline',
  'statusWords',
  'statusStopped',
  'loading',
  'errorLine',
] as const;

export type HeroSurfaceStateId = (typeof HeroSurfaceStates)[number];
