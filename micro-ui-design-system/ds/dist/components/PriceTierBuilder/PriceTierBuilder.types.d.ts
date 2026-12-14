/**
 * PriceTierBuilder.types.ts — props of the quantity price-tier builder
 * (BATCH2-SPECS §1.14).
 *
 * Inside ListingEditor when «شرائح» is chosen — NEVER for displaying
 * tiers (PriceTierTable, stage 5.4). The tiers arrive from the app and
 * leave through onChange NORMALIZED: tier 1's «من» is 1, every other
 * «من» is the previous tier's «إلى» + 1 (criterion 1) — the builder
 * computes it, never trusts it.
 */
import type { HTMLAttributes, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
/** One quantity tier: from–to at a price per unit. */
export interface PriceTier {
    /** Stable id from the app. */
    value: string;
    /** The tier's start quantity — informational: the builder recomputes
     *  it (tier 1 = 1; tier n = tier (n−1)'s to + 1 — criterion 1). */
    from: number;
    /** The end quantity; undefined = «فما فوق», allowed for the LAST tier
     *  only (criterion 2). */
    to?: number;
    /** The price per unit for this range (§1.14's data: 2.5 → «2.500 د»). */
    price: MoneyInput;
}
export interface PriceTierBuilderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'children'> {
    /** The group's name (screen reader: names the tier list region). */
    label: string;
    /** The unit word that rides the ranges, the app's words («عبوات»). */
    unit: string;
    /** The app's tiers, in order. `from` values are recomputed on every
     *  change and reported back through onChange. */
    items: readonly PriceTier[];
    /** Reports the full normalized tier list after a save or a delete. */
    onChange?: (items: PriceTier[]) => void;
    /** Disables the rows and the add affordances (23.2). */
    disabled?: boolean;
    /** idle · loading — loading rests the list on row skeletons. */
    state?: 'idle' | 'loading';
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
