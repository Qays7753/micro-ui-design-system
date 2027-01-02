/**
 * AskSection.types.ts — جزء له عنوان داخل جواب «اسأل مايكرو» (ASK-2، البند 4).
 *
 * ينقل إلى المكتبة ما كانت المحاكاة ترسمه بيدها: `sim-ask-why`،
 * و`sim-ask-group`، و`sim-ask-pair`، و`sim-ask-hint`، وسطح القائمة وزر
 * «عرض الكل». تركيب فقط: لا يحسب ولا يرتّب ولا يقص القائمة.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface AskSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** عنوان الجزء («العمليات»، «فات موعدها»). يُترك حين تكفي الجملة قبله. */
    label?: string;
    /** `waiting`: العنوان بلون الانتظار للمتأخر. الكلمة نفسها تقول المعنى. */
    tone?: 'neutral' | 'waiting';
    /** `stack` المحتوى كما هو · `list` صفوف في سطح واحد · `pair` مربعان
     *  للمقارنة، والثاني هو الفترة الحالية. */
    layout?: 'stack' | 'list' | 'pair';
    children?: ReactNode;
    /** سطر صغير تحت المحتوى. */
    caption?: ReactNode;
    /** «عرض الكل (8)» في آخر السطح. مع `list` وحدها. */
    more?: {
        label: string;
        onPress: () => void;
    };
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLElement>;
}
