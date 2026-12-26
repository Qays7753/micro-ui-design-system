/**
 * ChartTanks.types.ts — نسب الإنجاز، كل نسبة ارتفاع سائل في مكعب.
 * النموذج المعتمد: 4-dashboard، بطاقة «إنجازك هذا الشهر».
 */
import type { HTMLAttributes, Ref } from 'react';
import type { ChartReaderWords } from '../../lib/chart-kit/index';
export interface ChartTanksItem {
    id: string;
    /** الاسم: «سلّمت». */
    name: string;
    /** النسبة من 100، لارتفاع السائل فقط. `null`: لا نسبة، يظهر «—» والمكعب فارغ. */
    value: number | null;
    /** النص الجاهز: «80%». فوق المئة: السائل ممتلئ والنص كما هو. */
    text: string;
    /** يظهر عند الضغط: «20 من 25 طلباً». */
    detail?: string;
    /** لون السائل. الافتراضي `brand-logo`. */
    color?: string;
    /** لون الحافة. الافتراضي `brand-anchor`. */
    edgeColor?: string;
    /** يغلب `hidden` العامة. للنسبة المحسوبة من مبالغ (سدّدت، حصّلت). */
    hidden?: boolean;
}
export interface ChartTanksProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'children' | 'onSelect'>, ChartReaderWords {
    /** عنوان البطاقة. */
    title: string;
    /** أربعة. */
    items: readonly ChartTanksItem[];
    /** إخفاء: المكعب فارغ، والنسبة «••»، وأرقام التفصيل «••••». */
    hidden?: boolean;
    /** المكعب المضغوط عند الفتح. */
    defaultSelectedId?: string;
    /** ضغط مكعب. `null`: ضغطة ثانية أغلقته. */
    onSelectItem?: (id: string | null) => void;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLElement>;
}
