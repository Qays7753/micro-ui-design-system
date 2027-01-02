/**
 * Sheet.types.ts — props of the bottom sheet (BRIEF 23.11, 23.15).
 *
 * The bottom sheet over a scrim: canvas background, content in white
 * surfaces, elevation-float shadow, handle 36×5 full-radius 8 from the
 * top edge, header Rubik 22/30/600 with padding 20 and a closing
 * IconButton at the end, 1:1 drag that closes past 30% of the height or
 * above 0.6px/ms and otherwise springs back with `standard`,
 * interruptible motion, `overscroll-behavior: contain`. Layers per
 * 23.15: first sheet layer.sheet(40) over scrim(30); a sheet opened from
 * a sheet is sheet-2(60) over scrim-2(50). Max two stacked. Free
 * design-value props banned (23.18).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** Market §2.1.12 (A9): one page of the sheet's inner navigation stack. */
export interface SheetPage {
    /** The page's own title — the header's title while it is current, and
     *  the announced word when navigation lands on it. */
    title: string;
    /** The page's content. */
    content: ReactNode;
}
export interface SheetProps extends HTMLAttributes<HTMLDivElement> {
    /** conf92 (صفحة الطلب): الاسم المقروء للقارئ حين يختلف عن
     *  العنوان الظاهر. اختياري: بدونه الاسم المقروء هو label نفسه
     *  (السلوك الافتراضي بلا تغيير). */
    accessibilityLabel?: string;
    /** The sheet title (Rubik 22/30/600). For creation/edit sheets this is
     *  the OPENING BUTTON'S ACTION («سجّل حركة»), not a noun (1.7 ت7). */
    label: string;
    /** `detail` (default): canvas background with white surfaces,
     *  content height between 50% and 92%. `choice` (MICRO-R7 12-sheet-or-page
     *  §2): the SHORT sheet — white surface, the choice rows sit DIRECTLY on
     *  it (no inner card), height = its content capped at 62% (long lists
     *  scroll inside). `full` (batch-2 §1.23): ت6's
     *  always-92% list beyond creation — the DETAIL anatomy (canvas with
     *  white surfaces) at a FIXED 92% height; NotificationCenter rides it.
     *  (`form` was retired by 12-sheet-or-page §2 — its writers moved to
     *  size="full" and its choosers to variant="choice".) */
    variant?: 'detail' | 'choice' | 'full';
    /** MANAGE §3.5 (ن-خ20, PLAN-MANAGE MA3.5): the fullscreen form sheet —
     *  `auto` (default) is the current behavior exactly; `full` makes the
     *  sheet own the whole window: 100% height with `env(safe-area-inset-top)`
     *  above its header, the top corner radius flat, NO handle and NO
     *  drag-to-close, a context-bar header (size.context-bar) whose FIRST
     *  button is «رجوع» (a.back, Button variant="text" with the back icon)
     *  followed by the truncated label-strong title, the surface background
     *  with fields directly on it (1.7 ت7), the body's direct-child ActionBar
     *  reserved at the bottom (ح12 rides ActionBar's own viewport pin), and
     *  everything outside the sheet inert while it is the fixed overlay that
     *  owns the screen (ق2: the TabBar leaves the accessibility tree) — with
     *  focus landing on the title in the first frame after the open (§3.5-4)
     *  and returning to the opener on close. Purely additive: without it the
     *  sheet behaves exactly as before. */
    size?: 'auto' | 'full';
    /** MICRO-ADMIN (31/12/2026): where the sheet opens from laptop-min (1024)
     *  up. `side` = a full-height window at the inline end, no dimming, so the
     *  content beside it stays readable while a reason is written; `center` =
     *  a window in the middle (a confirmation). Below 1024 both are exactly
     *  the sheet they were. Default `bottom`: unchanged at every width. */
    placement?: 'bottom' | 'side' | 'center';
    /** An extra affordance in the sheet's HEADER, beside the close at the
     *  inline end (BATCH2-SPECS §1.14: the tier editor's delete — the
     *  title starts at the inline start, so a start-side slot would ride
     *  over it). Sits OUTSIDE the drag zone like the close itself.
     *  Purely additive: omitted entirely when not passed. */
    headerActions?: ReactNode;
    /** A structured header rendered INSIDE the grab zone in place of the
     *  bare title line (BATCH2-SPECS §1.19: ObjectSheet's object header —
     *  the mark 64, the two-line title, the value and the badge — while
     *  the close and `headerActions` keep their absolute corners).
     *  Purely additive: omitted → the plain `<h2>` title exactly as
     *  before. The dialog's `aria-label` still carries `label`. */
    header?: ReactNode;
    /** Suppresses the header's own corner close IconButton — for the host
     *  whose content carries its OWN contractual close: AskPanel §7.1
     *  («a row of AskContextChip at the start and the close IconButton at
     *  the end»). DIAGNOSIS-PHONE #42: the ask sheet used to render BOTH
     *  closers — the Sheet's corner button and the panel's own — two
     *  48×48 buttons for one sheet, 83px apart. The drag, the scrim and
     *  Escape keep their own paths whatever this says; ConfirmSheet and
     *  every default host keep the corner button. */
    hideClose?: boolean;
    /** The sheet body: surfaces, Metric, StatusTrack, LinkedObjects,
     *  ActivityLog, and ONE ActionBar at the bottom (23.24 Sheet row).
     *  When `pages` is passed, `children` is ignored (the pages are the
     *  body's own stack). */
    children?: ReactNode;
    /** Market §2.1.12 (A9): a navigation stack INSIDE the sheet itself
     *  (the cities then the areas; the sections then their branches). The
     *  header carries a back button from the second page on; the slide is
     *  horizontal within the sheet's bounds (motion.duration.md in,
     *  motion.exit.md back; reduced motion: fade); the sheet's HEIGHT
     *  stays put between pages; and every close path (close button, drag,
     *  scrim, Escape, the imperative close()) goes BACK a page first and
     *  only closes from the first page. Fires `onPageChange` so the host
     *  can wire its own system-back to the same order. */
    pages?: readonly SheetPage[];
    /** Market §2.1.12: the current page index changed (host wiring for
     *  the system back: 0 means the next back CLOSES the sheet). */
    onPageChange?: (index: number) => void;
    /** Fires when the sheet asks to close: scrim press, close button, drag
     *  past threshold, Escape, or the imperative `close()` on the ref.
     *  Mount the sheet to open it; unmount to close (23.18 has no `open`
     *  prop — the caller owns mounting). */
    onDismiss: () => void;
    /** Fires when the sheet's exit motion has COMPLETED — right after
     *  onDismiss, at the same commit (reduced motion included, and even
     *  when a transition event is swallowed: the fallback timer settles
     * it). DIAGNOSIS-PHONE's sheet workaround #4 (the sim's motion
     * bridge deleted): consumers that need the sheet gone-from-screen
     * before their own follow-up (§3.4's «وصل هنا» ordering, the save's
     * landed effect) key on this instead of re-inventing transitionend
     * listeners. Purely additive: nothing fires it when it is absent. */
    onClosed?: () => void;
    /** React 19 ref-as-prop on the root element. The node also carries the
     *  imperative handle: `close()` starts the SAME exit motion a pointer
     *  close plays (the programmatic close — DIAGNOSIS-PHONE #4). Hosts
     *  that forward a plain root `Ref<HTMLDivElement>` (NotificationCenter,
     *  ObjectSheet) keep compiling unchanged; a host that wants the handle
     *  types its own ref `Ref<SheetHandle>`. */
    ref?: Ref<HTMLDivElement> | Ref<SheetHandle>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
/** The sheet root node as the app receives it on the ref: a plain
 *  HTMLDivElement plus the imperative `close()` (starts the exit motion;
 *  onDismiss then onClosed fire as every close path). With `pages` the
 *  same close() goes BACK a page first and only closes from the first
 *  page (§2.1.12) — the host wires its system back to it. */
export type SheetHandle = HTMLDivElement & {
    close: () => void;
};
