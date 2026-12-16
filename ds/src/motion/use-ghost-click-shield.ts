/**
 * motion/use-ghost-click-shield.ts — نمط #34 (البند 120) على شاشات
 * الانتقال: كروميوم يولّد بعد كل لمسة نقرة click مصنّعة تلحقها بعد
 * touchend؛ حين تبدأ اللمسة على الشاشة الخارجة («رجوع إلى السوق» في
 * تفاصيل الإعلان) تصل النقرة المصنّعة والشاشة الداخلة قد حلّت مكانها
 * فتسقط على بلاطة قسم فتفتح القسم بدل السوق.
 *
 * الدرع — نمط #34 بالاسم نفسه («النقرة اللاحقة تخترق عنصراً فُكِّك»):
 * مستمعا التقاط على الطبقة يسجلان كل هبوط مؤشر بعنصره، وكل نقرة لا
 * يزال زوجها موصولاً بالطبقة تمر؛ أما النقرة التي فُكِّك عنصر هبوطها
 * (لمسة الشاشة الخارجة رحلت معها عند تبديل الطبقات — قياساً 4/4: الهبوط
 * على زر الرجوع pid نفسه ثم النقرة المصنّعة على بلاطة السوق الداخلة
 * بعد 48ms فتمر إن قورنت بالمعرف وحده) فتُبتلع preventDefault +
 * stopPropagation في الالتقاط قبل معالجات التطبيق. المس الحقيقي لا
 * يُمس: لمسة المستخدم يهبط عنصرها في الطبقة ويمكث موصولاً حتى نقرتها.
 *
 * المحركات التي لا تختم النقرات بمعرف (ويبكِت): النقرة بلا معرف تمر إن
 * كان آخر هبوط حديثاً (أقل من ثانية) وعنصره ما زال موصولاً بالطبقة.
 */

import { useEffect, useRef } from 'react';

/** الهبوط الحديث الذي تقبل معه نقرة بلا معرف (قناع المحركات بلا ختم). */
const FRESH_DOWN_MS = 1000;

/**
 * يعلّق درع النقرة المصنّعة على الطبقة ويُرجع مرجعها:
 * `const shield = useGhostClickShield(active); <div ref={shield}>…</div>`.
 * `active` = نافذة الانتقال جارية (البند 120: «حتى تستقر») — خارجها لا
 * مستمعين ولا حكم. الحالة (أزواج الهبوط) تعبر النوافذ: هبوط قبل فتح
 * النافذة (لمسة زر الرجوع نفسها) لا يعني شيئاً للمستمع الذي ركب بعده.
 */
export function useGhostClickShield(active: boolean) {
  const ref = useRef<HTMLDivElement | null>(null);
  const judge = useRef<{ pairs: Map<number, Element | null>; lastDown: { el: Element | null; at: number } | null }>({
    pairs: new Map(),
    lastDown: null,
  });

  useEffect(() => {
    if (!active) return undefined;
    const host = ref.current;
    if (!host) return undefined;
    const { pairs } = judge.current;

    const onDown = (e: PointerEvent) => {
      // هدف الهبوط: شاهد اتصال الزوج — EventTarget للحدث، Node للفحص
      pairs.set(e.pointerId, e.target as Element | null);
      if (pairs.size > 32) pairs.clear();
      judge.current.lastDown = { el: e.target as Element | null, at: performance.now() };
    };

    const onClick = (e: MouseEvent) => {
      const pid = (e as PointerEvent).pointerId;
      if (pid !== undefined) {
        const downEl = pairs.get(pid) ?? null;
        // زوج حقيقي: هبوطه هنا وعنصره ما زال موصولاً بالطبقة
        if (downEl && host.contains(downEl)) return;
      } else {
        const { lastDown } = judge.current;
        if (
          lastDown
          && performance.now() - lastDown.at < FRESH_DOWN_MS
          && lastDown.el
          && host.contains(lastDown.el)
        ) {
          return; // محرك بلا ختم معرف: هبوط حديث موصول يكفي
        }
      }
      // نقرة زوجها فُكِّك (أو ما هبط هنا أصلاً): مصنّعة من لمسة الشاشة الخارجة — تُبتلع
      e.preventDefault();
      e.stopPropagation();
    };

    host.addEventListener('pointerdown', onDown, true);
    host.addEventListener('click', onClick, true);
    return () => {
      host.removeEventListener('pointerdown', onDown, true);
      host.removeEventListener('click', onClick, true);
    };
  }, [active]);

  return ref;
}
