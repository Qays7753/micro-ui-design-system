/**
 * SupplierHeader.types.ts — props of the supplier header
 * (BATCH2-SPECS §5.4).
 *
 * The supplier page and listing-sheet header: a plain row (no surface)
 * with EntityMark 64 (approved badge when the supplier is), then 12,
 * then the name title-section (2 lines) over the caption «<المنطقة> ·
 * <العدد> عرضاً». CUSTOMERS are not this (23.24).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface SupplierHeaderLink {
    /** The link's own words («إعلانات أخرى من مخبز الأصيل للجملة (12)») —
     *  the app composes them; the market renders a Button text sm with the
     *  forward icon at the end. */
    label: string;
    /** The destination. */
    href: string;
}
export interface SupplierHeaderProps extends HTMLAttributes<HTMLDivElement> {
    /** The supplier's name. */
    label: string;
    /** Market §2.1.6 (A9): `sm` — the supplier line INSIDE the listing
     *  detail: EntityMark md (44) with the approved badge, the name
     *  body-strong (2 lines) with the «موثّق» badge beside it, the caption
     *  «{النوع} · عضو منذ {MM/YYYY}», and the `link` under it. The ROW is
     *  never pressable — the link alone is (it opens M-04, never a store
     *  page). Default `md` keeps the page/sheet header exactly as it was. */
    size?: 'md' | 'sm';
    /** FIX-LIBRARY 84 (design-kit 13-market S12 `.rw`): with `size="sm"`,
     *  the row draws its own white card — surface, radius 16, hairline
     *  border, padding 10/16, 66 high — the listing detail's «المورّد»
     *  block exactly as approved. Default keeps the bare row for hosts
     *  that wrap it in their own Surface. */
    card?: boolean;
    /** هـ.3 (MICRO-VISUAL-POLISH-1.0): `onPress` makes the WHOLE row one
     *  pressable control — the market's M-09 supplier surface: one row
     *  presses and opens the supplier's M-04 results. role=button, the
     *  keyboard (Enter + Space), the touch minimum, and the trailing
     *  action label + forward icon ride with it. Default (no `onPress`)
     *  keeps the row exactly as it was — never pressable. */
    onPress?: () => void;
    /** The trailing action label at the row's END beside the forward icon
     *  («إعلانات أخرى») — reads where the press goes. Rides ONLY with
     *  `onPress`; without it the row renders no action tail. */
    actionLabel?: string;
    /** Market §2.1.6 (A9): a link UNDER the caption — the app's label and
     *  destination («إعلانات أخرى من {الاسم} ({N})»). */
    link?: SupplierHeaderLink;
    /** The supplier's photo URL — the mark becomes the photo (src). */
    src?: string;
    /** «إربد · شارع الجامعة» — the app composes the area line. */
    caption?: string;
    /** The listing count (24.1(8) wording: «عرض واحد/عرضان/3 عروض/11 عرضاً»). */
    items?: number;
    /** The approved badge on the mark (23.24(4)). */
    approved?: boolean;
    /** Loading renders the mark + two skeleton lines. */
    state?: 'idle' | 'loading';
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
