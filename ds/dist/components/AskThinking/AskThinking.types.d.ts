/**
 * AskThinking.types.ts — props of the ask working state (BATCH2-SPECS
 * §7.9). After MICRO-R6 §7 the quarter-turn rotation retired: the app's
 * animated mark (the MicroLogo `think` motion) takes the symbol's place
 * and this component owns the caption line and the reader's status.
 */
import type { ReactNode, Ref } from 'react';
export interface AskThinkingProps {
    /** MICRO-R6 §7: the app's working mark — the MicroLogo playing
     *  `think`. Decorative for the screen reader (the status's own label
     *  is the announcement); rendered beside the late caption. */
    mark?: ReactNode;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLSpanElement>;
}
