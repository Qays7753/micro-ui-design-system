/**
 * PriceTierBuilder.types.ts — props of the quantity price-tier builder
 * (BATCH2-SPECS §1.14).
 *
 * Inside the market listing editor when «شرائح» is chosen — NEVER for displaying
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
/** MARKET 2.1.11 (A9): the unit's three catalog forms (the market
 *  spec 3.6) — the count rule picks the form: an INTEGER 3–10 takes
 *  the plural, everything else (1, 2, 11+, fractions) the singular. */
export interface PriceTierUnitForms {
    /** المفرد — «كرتونة». */
    singular: string;
    /** الجمع (3 إلى 10) — «كراتين». */
    plural: string;
    /** المعرّف («سعر …») — «الكرتونة». */
    defined: string;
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
    /** MARKET 2.1.11: `range` (default — the batch-2 contiguous ranges:
     *  from₁ = 1, fromₙ = toₙ₋₁ + 1) or `from` — the market's «من كمية»
     *  anchors: each tier is a start quantity at a unit price, sorted by
     *  quantity, with NO end and NO chain. */
    model?: 'range' | 'from';
    /** MARKET 2.1.11 (`from` model): tier 1's start = the minimum order,
     *  LOCKED (the caption says it); the first tier's trash stays hidden
     *  whatever this says. A change from the app updates the start — if
     *  it reaches the second tier's start, the error shows under the
     *  second row. */
    firstFrom?: number;
    /** MARKET 2.1.11: the fewest tiers the listing may carry (the market
     *  passes 2 — concept §8.3); under it a hint rides under the surface
     *  («أضف شريحتين على الأقل.») and a tier's trash hides at the floor. */
    minItems?: number;
    /** MARKET 2.1.11: the most tiers (the market passes 6); at it the
     *  «أضف شريحة» button disappears. */
    maxItems?: number;
    /** MARKET 2.1.11 (S-02): prices-only editing — no add, no delete, no
     *  quantity change; the rows still open the sheet (the price alone
     *  answers). Default false. */
    lockStructure?: boolean;
    /** MARKET 2.1.11: the unit's three catalog forms (the spec's 3.6) —
     *  the count rule picks the form on every quantity, and the defined
     *  form rides the price field's label («سعر الكرتونة»). */
    unitForms?: PriceTierUnitForms;
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
