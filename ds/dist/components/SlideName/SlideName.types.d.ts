/** SlideName.types.ts — الاسم الذي يبقى على سطر واحد (MICRO-R7، النقطة 6). */
import type { HTMLAttributes, ReactNode } from 'react';
export interface SlideNameProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'dir'> {
    /** الاسم. نص، أو نص فيه مبلغ (Money). */
    children: ReactNode;
}
