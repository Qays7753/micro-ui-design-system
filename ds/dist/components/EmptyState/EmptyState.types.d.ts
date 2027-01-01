/**
 * EmptyState.types.ts — props of the empty state (BRIEF 23.7, K6 of
 * DESIGN-STANDARD-4.0 as decided by owner Decision 48/ت6).
 *
 * K6 REPLACES the old «no icon in a circle» ban of addendum 1.7 ت9:
 * every EmptyState carries Micro's mark — the OBJECT's icon (24, Regular,
 * brand-signal-text) inside a `size.empty-mark` circle filled
 * brand-signal-tint — first element, START-aligned (ت9's alignment stands).
 * The mark is ONE terracotta position (T5) and says nothing by itself
 * (aria-hidden — the sentence stays the information, Y3).
 */
import type { ReactNode, Ref } from 'react';
export interface EmptyStateProps {
    /** The ONE body sentence: what appears here and how it starts (24). */
    label: string;
    /** MICRO-R8: عنوان فوق الجملة («كل طلب يظهر في يومه»). مع `art`. */
    heading?: string;
    /** MICRO-R8: رسم من `StartArt` مكان الأيقونة. الزر بعرض البطاقة. للشاشة الفارغة كلها، لا لقسم فيها. */
    art?: ReactNode;
    /** K6 (Decision 48): the object's icon — a rendered icon of the library
     *  set (e.g. `<FundWalletIcon size={24} />`). Rides inside the mark
     *  circle; its size is enforced by the mark's own CSS. Omitted only
     *  where the emptiness is a LINE inside a section (K6's table, W5). */
    icon?: ReactNode;
    /** The optional ONE secondary action — at most one (و-1 item 14); omit
     *  it whenever the screen's PageHeader carries the creation button. */
    trailing?: ReactNode;
    /** 331 (D04 of micro-final/4-dashboard): `center` is the dashboard's
     *  empty card — one centred column on the card itself: the icon bare
     *  and grey (size.category-icon) with no mark circle, the sentence
     *  body-strong, 12 between the parts, and the card's own padding 28/24
     *  and the dashboard cards' radius (money-tile). `start` (the default)
     *  is the K6 anatomy above. No effect together with `art`. */
    align?: 'start' | 'center';
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
