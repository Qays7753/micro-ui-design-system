/**
 * PageSearch.types.ts — مربع اسم الصفحة الذي يصير بحثاً.
 * النموذج المعتمد: MICRO-R4، ‏2-search (B01 إلى B23).
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface PageSearchProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onChange' | 'children' | 'results' | 'onSubmit'> {
    /** اسم الصفحة، ويبقى في المربع دائماً: «السوق». */
    title: string;
    /** الكلمة قبل الاسم عند الفتح: «ابحث في». */
    prefix: string;
    /** اسم المربع لقارئ الشاشة: «السوق. اضغط للبحث في السوق». */
    openLabel: string;
    /** اسم الحقل: «ابحث في السوق». */
    inputLabel: string;
    /** «إلغاء». */
    cancelText: string;
    /** «امسح». */
    clearLabel: string;
    /** مفتوح أو مغلق. الحركة تتبعه، ولو تغيّر في منتصفها. */
    open: boolean;
    /** ما في الحقل. */
    value: string;
    /** الصفحة مفلترة بكلمة: الحد والعدسة بلون `brand-text`. */
    applied?: boolean;
    /** `bar`: المربع في الشريط. و`below`: تحت الشريط، للزائر بلا حساب. */
    placement?: 'bar' | 'below';
    /** بداية الشريط: القائمة، أو الرجوع. */
    start?: ReactNode;
    /** نهاية الشريط: الجرس، و«اسأل». */
    end?: ReactNode;
    /** شريط الزائر: الشعار و«ادخل». مع `placement="below"` بدل `start` و`end`. */
    guestBar?: ReactNode;
    /** محتوى الصفحة. يبقى مكانه مخفياً أثناء البحث، بموضع تمريره. */
    children: ReactNode;
    /** شاشة البحث: الكلمات السابقة، أو النتائج، أو حالاتها. */
    results: ReactNode;
    /** التبويبات السفلية. تختفي أثناء البحث. */
    navigation?: ReactNode;
    /** ضُغط المربع. الحقل أخذ التركيز في الضغطة نفسها. */
    onOpen: () => void;
    /** «إلغاء» أو `Escape`. زر الرجوع في الهاتف يعالجه التطبيق، ثم يجعل `open` خطأ. */
    onCancel: () => void;
    /** مع كل حرف. الانتظار قبل البحث في التطبيق. */
    onValueChange: (value: string) => void;
    /** مفتاح «بحث» وفي الحقل كلمة. */
    onSubmit: (value: string) => void;
    /** منطقة تمرير الصفحة. */
    scrollRef?: Ref<HTMLElement>;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLDivElement>;
}
