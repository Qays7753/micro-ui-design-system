/**
 * TabBar.types.ts — props of the bottom tab bar (K7, Decision 49).
 *
 * DESIGN-STANDARD-4.0 K7 replaces BRIEF 9.1's shape: the bar keeps 64
 * (size.tab-bar) with the safe area OUTSIDE it (L11); every tab is
 * icon+label (icon REQUIRED — «لا تبويب بلا أيقونة»), the component
 * picks the icon's weight from `selected` itself; the active tab rides
 * the 56×32 capsule (size.tab-indicator) in brand-selected-bg with a
 * Fill icon in brand-logo; inactive is Regular text-secondary with the
 * 500-weight tab-label; the badge is the tab's count channel («العدد
 * لا يأتي إلا من badge» — check 43).
 *
 * The app owns the order — the component forces no tab position. The
 * tabs arrive as children (one TabBarTab element each; `items` would be
 * an outside-vocabulary prop — 23.18 offers `children` for
 * composition). Free design-value props banned (23.18).
 */
import type { ReactNode, Ref, ComponentType } from 'react';
import type { IconSize } from '../../tokens/tokens';
export interface TabBarProps {
    /** The tabs — TabBarTab children, in the app's own order (2 to 5). */
    children: ReactNode;
    /** The selected tab (the TabBarTab carrying `selected` styles it). */
    value?: number;
    /** Fires with the newly selected index. */
    onChange?: (index: number) => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
/** One tab element rendered inside the bar. */
export interface TabBarTabProps {
    /** The tab label (type.tab-label centered; «مشروع اليوم» fits one
     *  line with 5 on 360; a label that outgrows its tab WRAPS to a
     *  second line — and the bar grows — wherever it doesn't fit, the
     *  owner decision 2026-12-09 — ج2/#14). */
    label: string;
    /** True for the active tab: the capsule in brand-selected-bg, the
     *  Fill icon in brand-logo, the 600 label in text-primary,
     *  aria-current="page". */
    selected?: boolean;
    /** The tab's icon component (K7: REQUIRED — «لا تبويب بلا أيقونة»).
     *  The component renders its Fill weight when selected and Regular
     *  otherwise («والمكوّن يختار الوزن من selected»), so the call site
     *  passes the icon COMPONENT itself, not a weighted instance. */
    icon: ComponentType<{
        size?: IconSize;
        weight?: 'regular' | 'fill';
        className?: string;
    }>;
    /** The tab's count (K7 badge): a number renders the 16-high badge
     *  (99+ from 100), true renders the 8×8 dot. The count channel is
     *  the badge alone (check 43). */
    badge?: number | boolean;
    /** What the screen reader hears about the badge, e.g. «عملي، 3
     *  تحتاج تحديثاً» (K7). Required whenever `badge` is set. */
    badgeLabel?: string;
    /** Fires when the tab is selected. */
    onPress: () => void;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
    /** Standard pass-through. */
    className?: string;
}
