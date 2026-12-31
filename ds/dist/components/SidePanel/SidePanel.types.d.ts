/**
 * SidePanel.types.ts — props of the account side panel
 * (ACCOUNT-PANEL-1.0 §ج, ب2/ب3 — PLAN-DELIVERY unit أ16).
 *
 * A container only, exactly like Sheet: the account header (EntityMark lg
 * + name + close IconButton) and the sections are the APP's composition
 * of existing components — the library never renders them. The panel
 * slides from the inline-START edge (the right in RTL) over a scrim;
 * it closes five ways (scrim press, drag, Escape, the app's close button
 * / Android back through `open=false`), keeps the background inert and
 * the focus trapped inside while open, and moves with the SAME motion
 * numbers as the sheet family on the horizontal axis. Free design-value
 * props banned (23.18).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface SidePanelProps extends HTMLAttributes<HTMLDivElement> {
    /** `layout="list"` (أمر المالك، جولة المكوّنات — البند 3): جسم اللوحة
     *  بلا حشوة — المحتوى (بطاقات وصفوف) يحمل حشوته بنفسه كما في نموذج
     *  3-panel K01، فلا يتضاعف الهامش. مكان قاعدة كانت في شاشة القائمة. */
    layout?: 'default' | 'list';
    /** The app's open state (ACCOUNT-PANEL §ج — unlike Sheet's mount-to-open,
     *  the panel carries `open`): true shows the panel with its entrance
     *  motion; false plays the exit motion, fires onClosed when it lands,
     *  and returns focus to the opener. The app that closes through its own
     *  state (Android back / its close button) flips this prop; the scrim,
     *  the drag and Escape announce the same intent through onDismiss. */
    open: boolean;
    /** Fires when the panel REQUESTS its close — scrim press, drag past
     *  threshold, Escape — after the exit motion has completed, exactly the
     *  Sheet contract (و-2 item 30): the app answers by flipping `open`
     *  false. A close that began as the app's own `open=false` does NOT
     *  fire it (the app already knows). */
    onDismiss?: () => void;
    /** Fires the moment the exit motion has COMPLETED (ح06, the Sheet
     *  onClosed contract): the panel is gone from the screen, focus has
     *  returned to the opener. Reduced motion included, and even when the
     *  engine swallows the transition event — the parsed-duration fallback
     *  timer settles it (a panel never orphans). */
    onClosed?: () => void;
    /** The static-presentation opt-out (the lab's specimen stage): the
     *  re-hosted inline anatomy — no scrim close, no drag, no Escape, no
     *  focus, no overlay registration, no inert walk. A real overlay
     *  never sets it. */
    presentation?: boolean;
    /** The id of the panel's TITLE element inside the content (the account
     *  name): aria-labelledby points at it, focus lands on it after the
     *  entrance (ب3: بعد الفتح (transitionend) ينتقل إلى عنوان اللوحة),
     *  and the screen reader reads it first. Missing → the panel root
     *  itself takes the focus. With `title` the panel draws its OWN fixed
     *  head and labels itself by it — this prop is then only an explicit
     *  override. */
    labelledBy?: string;
    /** MICRO-R7 13-side-menu §2: the panel's fixed head — when passed, the
     *  component renders `mds-side-panel-head` itself (the h2
     *  `mds-side-panel-title mds-type-title-section` carrying this word —
     *  «حسابي» — plus the ✕ IconButton), the content scrolls INSIDE
     *  `mds-side-panel-body` UNDER the head, and a hairline appears under
     *  the head the moment the content scrolls (`head--scrolled`,
     *  23.16's own rule for top bars). The head used to come inside
     *  `children` and scrolled away with them — the owner's model M01/M02
     *  fixes it at the top. The h2 is the panel's accessible name
     *  (aria-labelledby) unless `labelledBy` overrides it. Without
     *  `title` the panel stays a container exactly as before. */
    title?: string;
    /** The ✕ button's screen-reader name inside the fixed head (MICRO-R7
     *  13 §2); defaults to «أغلق». The button rides the panel's own close
     *  path (requestDismiss). */
    closeLabel?: string;
    /** The whole content: the app's header, sections and rows (ب4–ب7) —
     *  the panel is a container only. */
    children?: ReactNode;
    /** React 19 ref-as-prop on the root element. The node also carries the
     *  imperative handle: `close()` starts the SAME exit motion a scrim
     *  press plays (onDismiss then onClosed) — the app's own close button
     *  and the Android-back handler may ride it instead of flipping `open`
     *  themselves. */
    ref?: Ref<HTMLDivElement> | Ref<SidePanelHandle>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
/** The panel root node as the app receives it on the ref: a plain
 *  HTMLDivElement plus the imperative `close()` (starts the exit motion;
 *  onDismiss then onClosed fire as every close path). */
export type SidePanelHandle = HTMLDivElement & {
    close: () => void;
};
