/** MoneyQuad.types.ts — «فلوسك»: أربعة مبالغ حول نتيجتها (MICRO-R7، النقطة 8). */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MoneyInput } from '../../lib/format-money';
export interface MoneyQuadCell {
    /** «الكاش»، «الحساب»، «لك»، «عليك». */
    label: string;
    /** أيقونة 20 بجانب الاسم. */
    icon: ReactNode;
    /** المبلغ. null: غير معروف، فيظهر «—». */
    value: MoneyInput;
    /** plain: أبيض (معك الآن). in: أخضر (لك). out: بترولي (عليك).
     *  add: عقد المستودع فوق النموذج — خانة «أضف الحساب» المتقطعة
     *  (component.css يرسم --add، وقسم 4 من المرجع يطلبها للمالية). */
    tone?: 'plain' | 'in' | 'out' | 'add';
    /** بلا onPress: المربع ساكن وليس زراً. */
    onPress?: () => void;
}
export interface MoneyQuadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** أربعة دائماً: أعلى اليمين، أعلى اليسار، أسفل اليمين، أسفل اليسار. */
    items: readonly [MoneyQuadCell, MoneyQuadCell, MoneyQuadCell, MoneyQuadCell];
    /** النتيجة في الوسط. الكلمة من المضيف: «يبقى لك» أو «ينقصك». الرقم بلا إشارة. */
    center: {
        label: string;
        value: MoneyInput;
        onPress: () => void;
    };
    /** النتيجة تحت الصفر: كلمة الوسط بلون التنبيه. لا يُمرَّر والمبالغ مخفية. */
    below?: boolean;
    /** التحميل (Q11 — عقد المستودع فوق النموذج: قواعده في component.css
     *  وحالته في المرجع): الأماكن نفسها بأسطر هيكلية بلا ألوان معنى —
     *  القطع divs بلا ضغط والوسط فارغ ساكناً حتى تصل الأرقام. */
    loading?: boolean;
    /** React 19: المرجع خاصية. */
    ref?: Ref<HTMLDivElement>;
}
