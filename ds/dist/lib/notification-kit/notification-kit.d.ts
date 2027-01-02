import type { NotificationIcon, NotificationStamp } from './icons';
import type { MoneyInput } from '../format-money';
import './notification-kit.css';
/** الصورة على يمين الإشعار. */
export type NotificationMediaData = 
/** صورة السائق، أو المشروع، أو الإعلان. */
{
    kind: 'photo';
    src: string;
}
/** إشعار مجمّع: صورتان متداخلتان. */
 | {
    kind: 'stack';
    src: readonly [string, string];
}
/** من الإدارة أو النظام. */
 | {
    kind: 'icon';
    icon: NotificationIcon;
};
/**
 * الجملة قطعاً، كي تُعرف الأسماء والمبالغ:
 * `['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: 4 }]`.
 *
 * الفرق الموثق الخامس عن النموذج (قواعد المكتبة، القرار 91 يسمح):
 * قيمة المبلغ من نوع MoneyInput — عُرض المبلغ في النموذج نصاً حراً
 * ‏(bdi) فخالف قاعدة المال الواحدة (ف2: كل مبلغ «9.000 د» — ثلاثة
 * خانات وفاصل دائماً) وقاعدة ds-money الأولى (كل مبلغ داخل عقدة
 * Money ليخفيه قناع المكتبة الموحد)؛ فصار المبلغ عقدة Money
 * بحجم inherit (خط السطر نفسه) يقرؤه القارئ بصيغة المال
 * («4 دينار») ويقنّعه «•••• د» — قناع النموذج نفسه حرفياً.
 */
export type NotificationSentence = ReadonlyArray<string | {
    name: string;
} | {
    amount: MoneyInput;
}>;
export declare function names(...list: Array<string | false | null | undefined>): string;
/** الجملة نصاً واحداً، لقارئ الشاشة — المبلغ بصيغة المال المقروءة. */
export declare function sentenceText(sentence: NotificationSentence, hidden: boolean, hiddenLabel: string): string;
export declare function Sentence({ parts, hidden }: {
    parts: NotificationSentence;
    hidden: boolean;
}): (string | import("react").JSX.Element)[];
interface NotificationMediaProps {
    media: NotificationMediaData;
    stamp?: NotificationStamp;
}
export declare function NotificationMedia({ media, stamp }: NotificationMediaProps): import("react").JSX.Element;
export {};
