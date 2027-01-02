/**
 * ToolRow.types.ts — props of the tools row (MICRO-ORDERS-TOOLS-1.0 §1 +
 * MICRO-MARKET-2.0 §1.3, decisions 87–90).
 *
 * ONE row for «الطلبات»' calendar and list modes (the same place, size and
 * order — only the toggle's icon changes) and for السوق's own row: the
 * month switcher (the two arrows and the month) or the location button at
 * the row's start, then the tools, and the end group pinned to the row's
 * end edge. Touch 48 / visual 40 everywhere; the whole row stays visible
 * on 320 (the end group wraps to a second line when needed — the base
 * spec's own «الأزرار تنزل إلى سطر ثانٍ»).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface ToolRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * The row's START tool (inline-start — the right side in RTL):
     * «السهمان والشهر» in «الطلبات» — the two 48-touch arrows and the
     * month label — or the location button («كل الأردن» with `map-pin`
     * and an arrow) in السوق (§1.3). The host's own composition; it
     * carries its own press targets.
     */
    start: ReactNode;
    /**
     * The tools that follow the start tool, in display order toward the
     * row's end («+» الممتلئ then «المنتجات» in «الطلبات»). Each one is
     * the host's own button — IconButton already carries the 48-touch
     * box with the 40 visual tile.
     */
    tools?: readonly ReactNode[];
    /**
     * The row's END group (inline-end — the left side in RTL), pinned to
     * the row's end edge: «التبديل» آخر اليسار in «الطلبات», or
     * السوق's saved / my-ads / «+» cluster (§1.3). The group wraps to a
     * second line AS A GROUP when the row cannot hold it on 320 — the
     * whole row stays visible, no scroll.
     */
    end?: readonly ReactNode[];
    /** React 19 ref-as-prop on the row's root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
