/**
 * PermissionNotice.types.ts — props of the permission notice
 * (BATCH2-SPECS §1.22).
 *
 * For content outside the role's permission in the project — a driver
 * opening Finance. NEVER for the visitor (that is LockedDetails) and
 * never for a browser permission outside Ask. One state, no button, no
 * danger color: the icon and the sentence both ride text-secondary
 * inside a Well.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface PermissionNoticeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The sentence — «هذا خارج صلاحياتك في هذا المشروع.» comes from the
     *  dictionary; the app passes its own through `label` when the domain
     *  names what is blocked. */
    label?: string;
    /** The 20 `locked` icon in text-secondary (§1.22-2); replaceable when
     *  the app's domain carries its own leading mark. */
    leading?: ReactNode;
    /** React 19 ref-as-prop on the component root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
