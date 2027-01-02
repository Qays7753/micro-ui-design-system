/**
 * density.tsx — the density context (spec 3.1 §2.3.3, PLAN-DELIVERY أ2).
 *
 * Density is a SCREEN context, not a component weight: the driver interface
 * wraps its root in DensityProvider density="large" and every density-aware
 * component below (Button, IconButton…) rides the 56px touch targets; the
 * provider can also be scoped to one subtree, and a component's explicit
 * density prop always wins over the context. The library stores nothing —
 * the context exists only for the render tree, exactly like the
 * amount-visibility context (BRIEF 23.22's pattern).
 */
import { type ReactNode } from 'react';
import type { Density } from './types';
export type { Density };
export interface DensityContextValue {
    /** The screen's density (regular everywhere outside a provider). */
    readonly density: Density;
}
export interface DensityProviderProps {
    children: ReactNode;
    /** The app decides; default is regular. */
    density?: Density;
}
/** Provide the density once, at the driver interface's root (or a subtree). */
export declare function DensityProvider({ children, density }: DensityProviderProps): import("react").JSX.Element;
/** Read the screen's density (regular outside a provider). */
export declare function useDensity(): DensityContextValue;
