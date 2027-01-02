/**
 * Disclosure.types.ts — props of the secondary-content expander
 * (BATCH2-SPECS §1.26, the 1.6 د2 decision).
 *
 * Hides secondary READABLE content («السجل», «السجل كاملاً», extra
 * details). NEVER a form with a save (rule 39 — that opens a Sheet), and
 * never nested inside another Disclosure (rule 40).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface DisclosureProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> {
    /** The header — a NAME, never a verb («السجل», not «افتح السجل»);
     *  no «+» and no «افتح» (§1.26-8). */
    label: string;
    /** The optional count beside the title («32») — caption-strong in
     *  text-secondary after 8. */
    caption?: string;
    /** The open state (23.18 vocabulary: `selected`); closed by default. */
    selected?: boolean;
    /** The press toggles it (the header is a pressable row, 23.2). */
    onChange?: (selected: boolean) => void;
    /** The hidden content — renders directly under the header, riding its
     *  container's padding (§1.26-2). */
    children?: ReactNode;
    /** React 19 ref-as-prop on the component root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
