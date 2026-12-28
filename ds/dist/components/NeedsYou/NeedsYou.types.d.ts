/** NeedsYou.types.ts — بطاقة «يحتاجك» (MICRO-R7، النقطة 5). */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface NeedsYouItem {
    id: string;
    /** أيقونة 20 داخل دائرة الصف. */
    icon: ReactNode;
    /** لون الدائرة، من ألوان الصف نفسها. */
    tone?: 'neutral' | 'in' | 'out' | 'waiting';
    /** جملة تبدأ بفعل: «حصّل 45 د من سلمى الحوراني». */
    sentence: ReactNode;
    /** لماذا الآن: «تأخرت 5 أيام، طلب 1172». */
    reason?: ReactNode;
    /** السبب مستعجل: يأخذ لون التنبيه. */
    urgent?: boolean;
    /** المبلغ في آخر الصف الصغير. لا يظهر في الأول، لأن جملته تحمله. */
    value?: ReactNode;
    /** كلمة تحت المبلغ: «لم يُحفظ». */
    status?: string;
    /** زر الأول: الفعل نفسه لا «افتح». */
    action: {
        label: string;
        onPress: () => void;
    };
    /** ضغط الصف الصغير: يفتح الشيء نفسه. */
    onPress: () => void;
}
export interface NeedsYouProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** مرتبة من المضيف. يظهر الأول كبيراً، ثم اثنان. الباقي في «الكل». */
    items: readonly NeedsYouItem[];
    /** React 19: المرجع خاصية. */
    ref?: Ref<HTMLDivElement>;
}
