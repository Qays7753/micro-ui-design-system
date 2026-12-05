/**
 * InsightCard.types.ts — props of the manage insight card
 * (MANAGE-SPECS 2.10).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
/** The main sentence's parts — text or a Money fragment. */
export interface InsightSentencePart {
    readonly money: MoneyInput;
    readonly label?: string;
}
/** One sub-line (the tone owns the color, the icon is optional 14). */
export interface InsightLine {
    /** The line's parts — plain text or Money fragments. */
    readonly parts: ReadonlyArray<string | InsightSentencePart>;
    /** neutral → text-secondary; waiting → status-waiting-fg + the icon. */
    readonly tone?: 'neutral' | 'waiting';
    /** The waiting line's 14 icon (the incomplete-data clock). */
    readonly icon?: ReactNode;
}
export interface InsightCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
    /** The card's title label («صافي الربح») — text-secondary. */
    title?: string;
    /** The note under the title («حسب تكلفة منتجاتك») — once (ق4). */
    note?: string;
    /** The main sentence (title-card) — text with Money inside. */
    sentence: ReadonlyArray<string | InsightSentencePart>;
    /** The sub-lines (8 after the sentence, 4 between them). */
    lines?: ReadonlyArray<InsightLine>;
    /** none · inline (expand) · navigate (a page) — ن-خ10. */
    expandable?: 'none' | 'inline' | 'navigate';
    /** The expanded state (controlled; without it the card keeps its own). */
    expanded?: boolean;
    /** Fires on the toggle (inline). */
    onToggle?: () => void;
    /** Fires on the navigate press. */
    onNavigate?: () => void;
    /** The expanded content (a chart from 3.12, or ranked bars). */
    children?: ReactNode;
    /** idle · loading (two skeleton lines) · empty (the body sentence
     *  rides the empty words). */
    state?: 'idle' | 'loading' | 'empty';
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
}
