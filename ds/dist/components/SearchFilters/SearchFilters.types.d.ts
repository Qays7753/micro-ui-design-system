/** SearchFilters.types.ts — «حدّد بحثك» والأزرار السريعة (MICRO-R7، النقطة 10). */
import type { ReactNode } from 'react';
export interface QuickFilter {
    id: string;
    /** «من عمّان»، «بكب»، «أقل من 10 د». */
    label: string;
    selected: boolean;
    /** يختار أو يزيل. النتائج تتغير فوراً. */
    onPress: () => void;
}
export interface FilterBarProps {
    /** «حدّد بحثك». */
    label: string;
    /** كم اختياراً شغالاً. صفر: لا رقم. */
    count: number;
    onOpen: () => void;
    /** زر الإشارة: المحفوظون وحدهم. الزائر لا يمرره. */
    saved?: {
        label: string;
        selected: boolean;
        onPress: () => void;
    };
    /** المختار أولاً، ثم السريعة الباقية. الترتيب من المضيف. */
    quick: readonly QuickFilter[];
    /** اسم الصف للقارئ: «بحث سريع». */
    quickLabel: string;
}
export interface FilterGroupProps {
    /** «الطريق»، «السيارة». بلا عنوان لمجموعة المفاتيح. */
    title?: string;
    children: ReactNode;
}
export interface FilterRowProps {
    /** «من أين؟». */
    label: string;
    /** المختار، أو «أي مكان». */
    value: string;
    /** اختار المستخدم قيمة: تصير غامقة. */
    chosen: boolean;
    /** يفتح لوح الاختيار القصير. */
    onPress: () => void;
}
