/**
 * GoogleSignInSlot.types.ts — props of the Google sign-in slot
 * (BATCH2-SPECS §1.25).
 *
 * The CONTAINER only: Google draws the button itself through its
 * Identity Services library — it is never redrawn and its colors are
 * never touched (§1.25-2). The app mounts this slot, loads GIS, and
 * calls `google.accounts.id.renderButton` on the container element
 * (reached through the forwarded ref) with the mode's own config —
 * `size: 'large', type: 'standard', text: 'signin', locale: 'ar'`.
 * Used in GuestShell, LockedDetails, and the login screen — never for
 * any hand-drawn sign-in button.
 */
import type { HTMLAttributes, Ref } from 'react';
/** The slot's states (§1.25-4): `loading` = Google has not drawn the
 *  button yet (the skeleton pulse rests in its place); `idle` = the
 *  button is live; `busy` = the sign-in request is running (the
 *  container is aria-busy and a transparent guard over the button
 *  blocks the second press); `error` = the failure line under the
 *  container. */
export type GoogleSignInSlotState = 'loading' | 'idle' | 'busy' | 'error';
export interface GoogleSignInSlotProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** sm = the bar mode (GuestShell's top bar — the standard button at
     *  its own width); md = the full mode (LockedDetails and the login
     *  screen — the button at the container's width up to Google's 400
     *  limit, centered). */
    size?: 'sm' | 'md';
    /** loading · idle · busy · error (§1.25-4). */
    state?: GoogleSignInSlotState;
    /** Fires from the error line's retry when provided — the app re-runs
     *  its sign-in flow. Without it the line stays a plain
     *  immediately-announced message. */
    onRetry?: () => void;
    /** React 19 ref-as-prop — lands on the CONTAINER div Google renders
     *  into (the app passes it to `renderButton`). */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
