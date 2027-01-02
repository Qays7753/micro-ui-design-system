/**
 * PriceTierTable.types.ts — props of the price tier table
 * (BATCH2-SPECS §5.3 + market §2.1.4 / DESIGN-STANDARD-4.0 A9).
 *
 * The tiers of a listing detail: a three-column table — «من»، «إلى»،
 * «سعر {unit}» (the listing's real unit) — the last tier's «إلى» reads «فما فوق», the price
 * column is Money. Visitor: LockedDetails in the full shape (3 rows),
 * and NO number in the page (ق1). EDITING is PriceTierBuilder, NOT this.
 */
import type { HTMLAttributes, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
import type { PriceTierUnitForms } from '../PriceTierBuilder/index';
export interface PriceTier {
    /** The tier's lower bound (quantity). */
    from: number;
    /** The upper bound; the LAST tier omits it («فما فوق»). */
    to?: number;
    /** The unit price at this tier. */
    price: MoneyInput;
}
export interface PriceTierTableProps extends HTMLAttributes<HTMLDivElement> {
    /** The tiers in order. */
    items: readonly PriceTier[];
    /** 13-market S12/S13 (the kit): `cards` — the three tier chips in a
     *  row (grid, gap-8): each chip radius-md, padding 8/4, centered on
     *  status-neutral-bg, the quantity label in caption text-secondary
     *  («من 2 رول»), the unit price in Money text-primary under it. The
     *  highlight chip fills brand-anchor — label on-anchor-secondary,
     *  price (with its fraction and unit) surface — a highlight, not a
     *  selection (Decision 23 keeps its word on the SR side). Default
     *  `table` keeps the two/three-column table exactly as it was. */
    variant?: 'table' | 'cards';
    /** Market §2.1.4 (A9): `from` — TWO columns, «الكمية» و«سعر الوحدة»;
     *  the quantity cell reads «من {n} {unit}» (the table is ordered, so
     *  a tier's bound is the previous one's start — no «إلى»). Default
     *  `range` keeps the three-column shape exactly as it was. */
    columns?: 'range' | 'from';
    /** The app's unit word riding the `from` cells («كراتين») — market
     *  §2.1.4; ignored in the default `range` shape. Also names the price
     *  column's heading («سعر الكرتونة» — the bare word gets its article
     *  from the dictionary; FIX-LIBRARY 83). */
    unit?: string;
    /** The unit's catalog forms (the Builder's `unitForms`): when given,
     *  `defined` («الكرتونة») names the price column exactly — for a unit
     *  word that already carries its article, pass it here. */
    unitForms?: PriceTierUnitForms;
    /** Market §2.1.4 + Decision 23 (ت10): highlights ONE row — the tier
     *  matching the calculator's quantity. The row's background is
     *  brand-signal-tint with the word «كميتك» (caption-strong,
     *  text-primary) instead of a ✓ — the user did not CHOOSE it, so it is
     *  not a selection (Decision 23). */
    highlight?: number;
    /** مقاس السعر (23.18 size): `md` (الافتراضي) مقاس Money العادي؛
     *  `sm` الرقم 17/24/500 في البطاقات (نموذج 13-market S12 لبطاقات
     *  الشرائح — جولة المكوّنات: كان قاعدة من خارجه في تفاصيل الإعلان). */
    size?: 'md' | 'sm';
    /** Visitor: the locked shape, no numbers in page (ق1). */
    locked?: boolean;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
