/**
 * ListingHeader.types.ts — props of the listing detail's header
 * (MICRO-MARKET-2.0 §3.2, S12; design-kit/13-market `.dtl`, `.dpr`, `.cap`).
 *
 * The title, the price in its four forms, and the condition · place · date
 * line — the first text under the gallery. The price keeps ListingCard's
 * structured shape (`ListingPrice`: the app's prefix word, the amount,
 * the unit word, or «السعر عند التواصل»). Free design-value props banned
 * (23.18).
 */
import type { HTMLAttributes, Ref } from 'react';
import type { ListingCardProps } from '../ListingCard/index';
export interface ListingHeaderProps extends HTMLAttributes<HTMLElement> {
    /** The listing's name — what it sells (decision 83: the product first). */
    title: string;
    /** Fixed (amount + unit), by quantity («من» + amount + unit), starts at
     *  (the app's «يبدأ من» word + amount), or on request (`byRequest`). */
    price: NonNullable<ListingCardProps['price']>;
    /** The one caption line under the price, its parts joined by « · »:
     *  the condition, the city, the time since posting («جديد»، «الزرقاء»،
     *  «منذ أسبوع»). Omitted = no line. */
    lines?: readonly string[];
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLElement>;
}
