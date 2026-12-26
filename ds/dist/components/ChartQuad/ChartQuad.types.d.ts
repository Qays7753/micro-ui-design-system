/**
 * ChartQuad.types.ts — أربعة أرقام حول رقم رئيسي.
 * النموذج المعتمد: 4-dashboard، بطاقتا «مالك» و«طلباتك هذا الشهر»،
 * بالشكل المعتمد في 25/12: أعمدة من الوسط، واللون يلتف حول النص.
 */
import type { HTMLAttributes, Ref } from 'react';
import type { ChartNumber, ChartReaderWords } from '../../lib/chart-kit/index';
export interface ChartQuadItem extends ChartNumber {
    id: string;
    /** الاسم على طرف المربع: «لك». */
    name: string;
    /** لون العمود: أي لون CSS، والأفضل رمز: `var(--mds-color-brand-logo)`. */
    color: string;
}
export interface ChartQuadCenter extends ChartNumber {
    /** الاسم فوق الرقم: «معك الآن». وتحت الصفر «ينقصك»، والنص بلا إشارة. */
    label: string;
}
export interface ChartQuadProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'>, ChartReaderWords {
    /** عنوان البطاقة. */
    title: string;
    /** المربع في الوسط. */
    center: ChartQuadCenter;
    /** أربعة دائماً، بالترتيب: أعلى اليمين، أعلى اليسار، أسفل اليمين، أسفل اليسار. */
    items: readonly [ChartQuadItem, ChartQuadItem, ChartQuadItem, ChartQuadItem];
    /** إخفاء المبالغ: «••••»، والأعمدة كلها بطول واحد. لا يُمرَّر لبطاقة الأعداد (الطلبات). */
    hidden?: boolean;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLElement>;
}
