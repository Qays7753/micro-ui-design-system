/**
 * AskNavResult.types.ts — props of the single-object nav answer
 * (BATCH2-SPECS §7.7).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface AskNavResultProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** The object's name («طلب 1175») — the link's name (§7.7 item 7). */
    label: string;
    /** The object card in its PASSIVE form (a card node with NO press of
     *  its own — ObjectCard's no-onPress mode; its own doc: never a
     *  nested interactive inside another. ق2: no button inside the link). */
    children?: ReactNode;
    /** The object was deleted: the card dims and «لم يعد موجوداً» shows. */
    gone?: boolean;
    /** The whole card opens the app's object sheet. */
    onPress?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
