/**
 * AskAboutThis.types.ts — props of the ask-about-this trigger
 * (BATCH2-SPECS §7.10).
 */
import type { ButtonHTMLAttributes, Ref } from 'react';
export interface AskAboutThisProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'onPress'> {
    /** The metric's name («مبيعات الأسبوع») — names the button for the
     *  screen reader (§7.10 item 7). */
    label: string;
    /** The prepared question («ما الذي غيّر مبيعات هذا الأسبوع؟») — the
     *  app passes the SAME value to the AskPanel it opens; the button
     *  never sends it (ق1: no auto-send). */
    value?: string;
    /** Opens the app's AskPanel. */
    onPress?: () => void;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
}
