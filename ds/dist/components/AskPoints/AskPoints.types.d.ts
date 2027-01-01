/**
 * AskPoints.types.ts — نقاط الرأي في «اسأل مايكرو» (ASK-2، البند 3):
 * الأسباب، وأسباب الاستشارة، والأفكار.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface AskPoint {
    /** عنوان النقطة: السبب («المواد») أو الفكرة («ارفع سعر توزيعة العرس»). */
    readonly label: string;
    /** جملتها: ما تغيّر، أو سبب الفكرة. المبالغ عقد `Money`. */
    readonly caption?: ReactNode;
    /** رقمها الأهم في نهاية العنوان، عقدة `Money`. */
    readonly value?: ReactNode;
    /** زر واحد يفتح مكان تنفيذها. لا يحفظ شيئاً. */
    readonly action?: {
        readonly label: string;
        readonly onPress: () => void;
    };
}
export interface AskPointsProps extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
    /** اسم القائمة لقارئ الشاشة («أسباب النقص»). */
    label: string;
    /** من نقطتين إلى ثلاث، الأهم أولاً. ما زاد عن ثلاث لا يُرسم، إلا مع `list`. */
    items: readonly AskPoint[];
    /** ASK-2 (البند 16): `list` لـ«ما يتذكّره المساعد»: بلا حد للعدد، والزر
     *  في نهاية السطر. الافتراضي `points`. */
    layout?: 'points' | 'list';
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLUListElement>;
}
