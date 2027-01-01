/** NeedsYou.types.ts — بطاقة «يحتاجك» (MICRO-R7، النقطة 5). */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface NeedsYouItem {
    id: string;
    /** أيقونة 20 داخل دائرة الصف. */
    /** The leading icon; the dashboard's dot rows (§4.2, `dots`) draw a dot instead. */
    icon?: ReactNode;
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
    /** لوحة المؤشرات §4.2 (ROUND-FIX د4، البند 281): صفوف بالنقطة — ثلاثة
     *  على الأكثر، كل صف: نقطة 8 (تراكوتا، أو الأحمر إن كان `urgent`)، ثم
     *  الجملة عنواناً 16/24/600 والسبب سطراً 13/20 تحتها، ثم سهم الصف في طرفه؛
     *  ارتفاع الصف 60 وخط شعري فوق كل صف بعد الأول. الضغط على الصف يفتح
     *  ما يفتحه `onPress`. بلا `dots` تبقى البطاقة كما هي (الأول بزرّه). */
    dots?: boolean;
    /** عنوان البطاقة مع `dots`: «يحتاج انتباهك» (16/24/600، وبعده 4). */
    label?: string;
    /** React 19: المرجع خاصية. */
    ref?: Ref<HTMLDivElement>;
}
