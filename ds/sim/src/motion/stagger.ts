/**
 * motion/stagger.ts — ح13 «دخول الشاشة الأول (تتابع الأقسام)» (الملحق
 * §5-أ): التطبيق يضع `appear={true}` على كل `Section` في **أول** عرض
 * للشاشة في الجلسة، و`false` عند الرجوع واستعادة الموضع.
 *
 * الأداة: أول زيارة للشاشة في الجلسة (سجل وحدة جلسة على مستوى الوحدة)
 * → `appear=true` — المرور الثاني فما بعد `false` بلا حركة (ق2). التتابع
 * نفسه CSS خالص في motion.css: كل قسم من الأعلى opacity 0→1
 * وtranslateY(8)→0 في stagger.duration 200 بـmicro، والتأخير ترتيبه ×
 * stagger.step 30 بحد stagger.max-index 5 (150) — `:nth-child` فلا حالة
 * لكل قسم (تعارض 6: `Section` لا يملك `appear` — عند النقل تدخل الخاصية
 * Section.tsx وتُحذف الأداة والقاعدة).
 *
 * المستويات (جدول الملحق): الخفيف والسائق كلها معًا بلا انزياح 200؛
 * تقليل الحركة: بلا حركة.
 */


import { useState } from 'react';

const seenScreens = new Set<string>();

export function useStaggerOnce(screenKey: string): boolean {
  const [firstVisit] = useState(() => {
    const seen = seenScreens.has(screenKey);
    seenScreens.add(screenKey);
    return !seen;
  });
  return firstVisit;
}

/** صفات جذر التتابع — تُمرَّر لحاوي الأقسام فقط عند أول زيارة. */
export function staggerRootAttrs(appear: boolean): { 'data-sim-stagger-root'?: 'true' } {
  return appear ? { 'data-sim-stagger-root': 'true' } : {};
}

