import type { FilterBarProps, FilterGroupProps, FilterRowProps } from './SearchFilters.types';
import './SearchFilters.css';
export declare function FilterBar({ label, count, onOpen, saved, quick, quickLabel }: FilterBarProps): import("react").JSX.Element;
export declare function FilterGroup({ title, children }: FilterGroupProps): import("react").JSX.Element;
export declare function FilterRow({ label, value, chosen, onPress }: FilterRowProps): import("react").JSX.Element;
/**
 * مقبض العائلة — قطع «حدّد بحثك» الثلاث في اسم واحد (عقد البنية:
 * ملف المجلد الرئيسي يصدّر اسم المجلد). القطع تُستورد بأسمائها؛
 * المقبض مرجع واحد للعائلة لا مكوّن يُرسم.
 */
export declare const SearchFilters: {
    FilterBar: typeof FilterBar;
    FilterGroup: typeof FilterGroup;
    FilterRow: typeof FilterRow;
};
