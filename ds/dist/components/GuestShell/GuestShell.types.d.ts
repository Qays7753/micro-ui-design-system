/**
 * GuestShell.types.ts — props of the guest shell (BATCH2-SPECS §1.24).
 *
 * The FULL-SCREEN home of the unsigned, project-less visitor browsing
 * the market (pattern 10.2(9) = 10.2(8) inside this shell, with
 * LockedDetails in place of the price). NEVER after sign-in. The
 * spec's own prop list carries `children` only (§1.24-3) — the shell
 * owns exactly its two chrome pieces: the top bar (the brand mark at
 * the start, GoogleSignInSlot's BAR form at the end) and the content
 * slot. Free design-value props banned (23.18).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface GuestShellProps extends HTMLAttributes<HTMLDivElement> {
    /** The shell's content: the visitor's market screen (10.2(8)'s
     *  pattern composed by the app — SearchField, FilterChips, the
     *  listing cards with LockedDetails in place of the price). It
     *  scrolls INSIDE the shell under the top bar. */
    children?: ReactNode;
    /** MICRO-R6 §4: the ref on the bar's static MicroLogo root — the
     *  app's aim for the visitor's opening target (the bar carries no
     *  Ask button — decision 35). */
    markRef?: Ref<HTMLSpanElement>;
    /** MICRO-R7: «ابحث في السوق» في الشريط. يفتح بحث السوق. */
    search?: {
        label: string;
        onPress: () => void;
    };
    /** MICRO-R7: «ادخل» آخر الشريط. حين يُمرر يأخذ مكان خانة Google فيه:
     *  زر Google نفسه صار في بطاقة الدعوة تحت الشريط. */
    signIn?: {
        label: string;
        onPress: () => void;
    };
    /** React 19 ref-as-prop on the shell root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
