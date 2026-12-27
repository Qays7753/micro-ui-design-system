/**
 * ChartRing.types.ts — أين تذهب المصاريف.
 * النموذج المعتمد: 4-dashboard، بطاقة «أين يذهب مالك».
 */
import type { HTMLAttributes, Ref } from 'react';
import type { ChartNumber, ChartReaderWords } from '../../lib/chart-kit/index';
/** نسبة التغيّر بجانب المبلغ. القاعدة المعتمدة: لمن زاد 20% أو أكثر فقط. */
export interface ChartRingChange {
    /** النص الجاهز: «45%». */
    text: string;
    /** اتجاه السهم. */
    direction: 'up' | 'down';
    /** المعنى لصاحب المشروع. الافتراضي `bad`. */
    tone?: 'bad' | 'good';
    /** لقارئ الشاشة: «زاد 45%». */
    label: string;
}
export interface ChartRingItem extends ChartNumber {
    id: string;
    /** الاسم: «مواد». */
    name: string;
    /** النسبة الجاهزة، تظهر في الوسط عند الضغط: «45%». */
    shareText: string;
    /** لون الجزء: أي لون CSS، والأفضل رمز. */
    color: string;
    change?: ChartRingChange;
}
export interface ChartRingCenter extends ChartNumber {
    /** تحت الرقم: «مصاريف الشهر». */
    label: string;
}
export interface ChartRingProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'children' | 'onSelect'>, ChartReaderWords {
    /** عنوان البطاقة. */
    title: string;
    /** المجموع في الوسط. المكوّن لا يجمع. */
    center: ChartRingCenter;
    /** خمسة كحد أقصى، بترتيب الظهور. */
    items: readonly ChartRingItem[];
    /** إخفاء المبالغ: «••••»، والحلقة كلها رمادية، وبلا نسب. */
    hidden?: boolean;
    /** الصف المضغوط عند الفتح. */
    defaultSelectedId?: string;
    /** ضغط صف. `null`: ضغطة ثانية رجّعت المجموع. */
    onSelectItem?: (id: string | null) => void;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLElement>;
}
