/**
 * ContextBar.types.ts — props of the top context bar (BRIEF 9.1, 23.16,
 * 23.20 width table, 27.3 + MAIN-SCREENS-1.1 §1.2/§7.1, unit ج4).
 *
 * 56 high (size.context-bar), `canvas` background, a 1px
 * `surface-edge` BOTTOM hairline that appears ONLY while content
 * scrolled under it (the host passes the signal). Start:
 * ProjectSwitcher (main screens) or a back IconButton (sub screens).
 * End [confirmed]: NotificationsButton then AskButton — Ask is the
 * LAST element in the corner, the bell just inside it. layer.bars
 * (23.15). Free design-value props banned (23.18).
 *
 * variant="main" (ج4, MAIN-SCREENS §1.2/§7.1): the main screens' bar —
 * the start slot GROWS so the account box fills every remaining width,
 * the touch boxes sit FLUSH (the visual 8 between tiles is the pair of
 * 4 tile insets — §1.1/§1.5: 192 + 48 + 48 = 288 on 320), and the side
 * padding rides the tablet margin on the tablet. NO PageHeader on the
 * main screens (§1.2: the box is the identity, not a page title).
 */
import type { ReactNode, Ref } from 'react';
export interface ContextBarProps {
    /** ج4 (MAIN-SCREENS-1.1 §7.1): `sub` (default) — the current behavior
     *  exactly; `main` — the main screens' bar: the start slot takes the
     *  row's remaining width (the account box fills it), the slots' touch
     *  boxes sit flush (§1.5's own arithmetic), and the tablet margin rides
     *  the wide screens. */
    variant?: 'main' | 'sub';
    /** Start slot: ProjectSwitcher (main screens) or a back IconButton
     *  (sub screens); children fall here when leading is absent. */
    leading?: ReactNode;
    /** End slot content: NotificationsButton then AskButton (the
     *  confirmed order — Ask last in the corner, bell just inside). */
    trailing?: ReactNode;
    /** True while content scrolled under the bar: the bottom hairline
     *  shows ONLY then (23.16). */
    caption?: boolean;
    /** The bar's accessible name. */
    label: string;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    children?: ReactNode;
}
