/**
 * AskTrial.types.ts — تجربة داخل محادثة «اسأل مايكرو» (MICRO-R8).
 * للسؤالين 67 و68: يغيّر المستخدم رقماً، ويرى النتيجة أمامه.
 * المكوّن لا يحسب ولا يحفظ: القيم والنتيجة من التطبيق.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
/** ما يغيّره المستخدم: نسبة بخطوات، أو مبلغ يكتبه. */
export type AskTrialInput = {
    kind: 'percent';
    /** «النسبة». لقارئ الشاشة. */
    label: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    /** 5 ما لم تُحدد. */
    step?: number;
} | {
    kind: 'amount';
    /** «السعر الجديد للمكوّن». */
    label: string;
    value: string;
    onChange: (value: string) => void;
};
export interface AskTrialResult {
    /** «بِع بـ»، «يصير ربحك». */
    label: string;
    /** المبلغ بثلاث خانات. null: ناقص، ويظهر «—». */
    value: string | null;
    /** النتيجة خسارة (D4، قرار المالك 31/12/2026): البطاقة تصير فاتحة،
     *  والكلمة «خسارة» في `label` يقولها المضيف، والرقم يُرسم بلا إشارة
     *  سالبة وبالأحمر (Money باتجاه `loss`) — مهما كانت إشارة `value`.
     *  الإشارة «−» لباقٍ تحت الصفر فقط: مضيف لا يمرّر `loss` يبقي إشارة
     *  القيمة كما هي. */
    loss?: boolean;
    /** سطر يشرح النتيجة: «التكلفة 1.100 د، وربحك 0.330 د». */
    line?: ReactNode;
}
export interface AskTrialProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> {
    /** اسم التجربة لقارئ الشاشة: «بكم أبيع؟». */
    label: string;
    /** الشيء الذي نجرّب عليه. الضغط يفتح لوح الاختيار. */
    pick: {
        label: string;
        value: string;
        onPress: () => void;
    };
    input: AskTrialInput;
    /** طريقة الحساب: «فوق التكلفة» و«من سعر البيع». بلا خيارات: لا تُمرر. */
    basis?: {
        label: string;
        options: readonly {
            value: string;
            label: string;
        }[];
        value: string;
        onChange: (value: string) => void;
    };
    result: AskTrialResult;
    /** حين تنقص التكلفة: «أضف التكلفة». يفتح المنتج. */
    action?: {
        label: string;
        onPress: () => void;
    };
    ref?: Ref<HTMLDivElement>;
}
