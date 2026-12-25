/**
 * StartArt.types.ts — لوحة رسم البداية (micro-final/2-start §11.1/§11.3).
 *
 * لوحة بعرض الشاشة: الارتفاع 500 للترحيب (welcome) و236 لغيره
 * (band). الشاشات الأقصر من 700 (r3-2/7): الترحيب 316 (و304 مع
 * رسالة)، وband ‏160 (و148 بالكيبورد، و116 لثلاث بطاقات) — الرسومات
 * تصغر كاملة بلا قص (xMidYMid meet). تستقبل الرسم، ووصفه الواحد
 * القصير لقارئ الشاشة، وpaused. الحركة (11.3) دورة العناصر تتوقف
 * مع «تقليل الحركة» ومع paused — والرسم الثابت باقٍ.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export type StartArtVariant = 'welcome' | 'welcome-banner' | 'band' | 'band-keyboard' | 'band-three-cards';
export interface StartArtProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** نوع اللوحة: يحدد الارتفاع (welcome ‏500، وband ‏236، وقيم القصيرة تحت 700). */
    variant?: StartArtVariant;
    /** الرسم كما هو من art/ — تُصغَّر كاملة بلا قص. */
    art: ReactNode;
    /** الوصف الواحد القصير لقارئ الشاشة (11.4: لا وصف لكل قطعة). */
    label: string;
    /** توقف الحركة (11.3: نافذة Google مفتوحة أو التطبيق في الخلفية). */
    paused?: boolean;
    /** React 19 ref-as-prop على الجذر. */
    ref?: Ref<HTMLDivElement>;
}
