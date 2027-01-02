/** OrdersCalendar.types.ts — تقويم الطلبات (MICRO-ORDERS-CALENDAR-1.0). */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import type { MonthGridProps } from '../MonthGrid/index';
import type { OrderRowProps } from '../OrderRow/index';
export type OrdersCalendarView = 'calendar' | 'list';
export interface OrdersCalendarRow {
    readonly id: string;
    /** صف الطلب كما هو في OrderRow. */
    readonly row: OrderRowProps;
}
export interface OrdersCalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** التقويم، أو القائمة (children) تحت شريط الأدوات نفسه. */
    view?: OrdersCalendarView;
    /** اليوم المختار، 'YYYY-MM-DD'. الشهر المعروض مشتق منه. */
    value: string;
    /** اليوم، 'YYYY-MM-DD' — من المضيف، لا من ساعة الجهاز. */
    today: string;
    /** آخر يوم يُختار، 'DD/MM/YYYY'. */
    max?: string;
    /** عدد طلبات كل يوم (النقاط)، بمفتاح 'DD/MM/YYYY'. */
    items: NonNullable<MonthGridProps['items']>;
    /** عدد طلبات اليوم المختار بالكلمات: «13 طلبًا» أو «لا طلبات». */
    countText: string;
    /** عدد كل الطلبات المتأخرة؛ الصفر بلا زر. */
    lateCount?: number;
    /** طلبات اليوم المختار بترتيب المضيف. */
    rows: readonly OrdersCalendarRow[];
    /** خصائص غلاف الصف (حركة الدخول والخروج عند المضيف). */
    rowProps?: (id: string) => HTMLAttributes<HTMLDivElement>;
    rowsRef?: Ref<HTMLDivElement>;
    onChange: (date: string) => void;
    onAdd: () => void;
    onProducts: () => void;
    onViewChange: (view: OrdersCalendarView) => void;
    onLatePress?: () => void;
    /** الشريط الثابت فوق التقويم، ليلتصق تحته بارتفاعه المقيس. */
    contextBar?: (root: HTMLElement) => HTMLElement | null;
    /** منطقة التمرير؛ الافتراض تمرير الصفحة نفسها. */
    scroller?: () => HTMLElement | null;
    children?: ReactNode;
}
