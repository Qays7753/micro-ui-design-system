/**
 * SplitView.types.ts — MICRO-ADMIN (31/12/2026, approved by the owner): a
 * list, and the open item beside it. Each side scrolls alone. Below
 * breakpoint.laptop-min (1024) one side shows at a time.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface SplitViewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    list: ReactNode;
    listLabel: string;
    detail: ReactNode;
    detailLabel: string;
    /** The open item. A new one starts from its top. */
    detailKey?: string;
    /** Phone: the item covers the list. The app owns «رجوع». */
    open: boolean;
    /** The keys at J and K (their place, on any keyboard language). They only
     *  move between items; nothing here ever decides. */
    onNext?: () => void;
    onPrevious?: () => void;
    ref?: Ref<HTMLDivElement>;
}
