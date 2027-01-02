/**
 * Surface.types.ts — props of the Surface container (BRIEF 9.2, 23.1(5),
 * 23.19, 23.21, 23.18).
 *
 * The library's primary container: r-lg radius, 1px surface-edge border, NO
 * shadow; padding 16 on phone and 20 on tablet (the component's media
 * query, from the breakpoint tokens). An optional header renders
 * `title-card` + one action (a text/secondary button — 23.21 bans the
 * primary inside a Surface). `list` mode switches the vertical padding to 8
 * with 0 inline padding for row lists (23.1(5): the rows carry their own
 * 16). Free design-value props banned (23.18).
 */
import type { ReactNode, Ref } from 'react';
export interface SurfaceProps {
    /** The surface's content — rows, wells, metrics, one chart (23.21). */
    children?: ReactNode;
    /** VISUAL-REVIEW-1.0 ق1 (ج2): the focus surface — ONE per screen, on the
     *  top `needs-you`/`now` section of a hub screen. Background rides
     *  role.surface-focus (brand-selected-bg), the hairline border rides
     *  color.surface-focus-edge (#B5CFD4 — brand-selected-bg is 1.02:1
     *  against canvas, the edge makes it read); its pressed state rides
     *  role.surface-focus-pressed. Never on data lists, history, creation
     *  sheets, tiles or the empty surface. */
    focus?: boolean;
    /** Optional header title (`title-card` 18/26/600). */
    label?: string;
    /** Optional header action — one secondary/text button max (23.21). */
    trailing?: ReactNode;
    /** List mode: vertical padding 8, inline padding 0; rows pad themselves
     *  16 (23.1(5): حين يحتوي Surface قائمة صفوف). */
    density?: 'regular' | 'list';
    /** MICRO-PANEL-2.0 §8 (decision 6): the corner-radius step. `lg` (16,
     *  the default) keeps the hairline `surface-edge` border. `xl` (24) is
     *  the side panel's and the settings pages' card — radius.xl and NO
     *  border («البطاقة: surface، واستدارة radius.xl (24)، بلا حد»). */
    radius?: 'lg' | 'xl';
    /** ح14/ح15 (A10, the addendum §5-أ — Decision 43): the list FLIP —
     *  when an element carrying data-flip-key is inserted into or dropped
     *  from this surface, the elements AFTER it flip
     *  translateY(±the gap) → 0 in presence.reflow 200 micro (never height
     *  or max-height — the transform alone, measured by use-flip-rows).
     *  The inserted one's own motion is its presence prop (the §2.2 rows
     *  and cards); a leaving one keeps its place while it fades and what
     *  follows moves when it drops. Light tier and reduced motion: fade
     *  only, no FLIP (§3.9). Off by default — an ordinary list that never
     *  reorders pays nothing. */
    flip?: boolean;
    /** React 19 ref-as-prop on the surface element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** البند 154 (75ج.1 «رصيدك»): a pressable surface — the WHOLE body
     *  follows the press to its destination («والسطح كله يفتح المالية»).
     *  When set, the surface becomes role="button" with the 23.2 press
     *  (scale .98 + the neutral surface-pressed fill), focusable with a
     *  visible ring (check 22), keyboard Enter/Space activation, and the
     *  press cancels on scroll (usePress's slop — the touch-safe K5
     *  pattern). The accessible NAME is the host's own aria-label (never
     *  the content — a name that swallows two cells and their readings is
     *  unreadable), and finer entries inside (a source line's own button)
     *  keep their own presses: a press STARTING inside them stops at them. */
    onPress?: () => void;
}
