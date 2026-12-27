/**
 * motion/use-ghost-click-shield.ts — نمط #34 (البند 120) على شاشات
 * الانتقال: كروميوم يولّد بعد كل لمسة نقرة click مصنّعة تلحقها بعد
 * touchend؛ حين تبدأ اللمسة على الشاشة الخارجة («رجوع إلى السوق» في
 * تفاصيل الإعلان) تصل النقرة المصنّعة والشاشة الداخلة قد حلّت مكانها
 * فتسقط على بلاطة قسم فتفتح القسم بدل السوق.
 *
 * الدرع — نمط #34 بالاسم نفسه («النقرة اللاحقة تخترق عنصراً فُكِّك»):
 * لا يسلّم الدرع حكمه (armed) إلا بعد أول هبوط حي يراه على طبقته:
 * pointerdown مؤشر حقيقي أو mousedown — سلسلة المتصفح الحقيقية
 * تحمل mousedown قبل click دائماً (المصنّعة نفسها: مسبار dbg يقيس
 * mousedown→mouseup→click على البلاطة داخل الـ48ms)، بينما بيئة
 * النقر الخالص (اختبارات jsdom التي ترسل click وحده) لا ترى الدرعُ
 * هبوطاً قط فتمر نقراتها كما قرر Sheet (#17) للمحيط نفسه. بعد أول
 * هبوط: مستمعا التقاط على الطبقة يسجلان كل هبوط بعنصره، وكل نقرة لا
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
 * مستمعين ولا حكم. الحالة (أزواج الهبوط والتسليح) تعبر النوافذ: هبوط
 * قبل فتح النافذة (لمسة زر الرجوع نفسها) لا يعني شيئاً للمستمع الذي
 * ركب بعده، والتسليح من أول هبوط حي يبقى — المحيط الحي لا يعود خالصاً.
 */
export function useGhostClickShield(active: boolean) {
  const ref = useRef<HTMLDivElement | null>(null);
  const judge = useRef<{
    pairs: Map<number, Element | null>;
    lastDown: { el: Element | null; at: number } | null;
    armed: boolean;
  }>({
    pairs: new Map(),
    lastDown: null,
    armed: false,
  });

  useEffect(() => {
    if (!active) return undefined;
    const host = ref.current;
    if (!host) return undefined;
    const { pairs } = judge.current;

    const onDown = (e: PointerEvent) => {
      // هدف الهبوط: شاهد اتصال الزوج — EventTarget للحدث، Node للفحص
      judge.current.armed = true;
      pairs.set(e.pointerId, e.target as Element | null);
      if (pairs.size > 32) pairs.clear();
      judge.current.lastDown = { el: e.target as Element | null, at: performance.now() };
    };

    // سلسلة النقر الحقيقية في المتصفح تحمل mousedown قبل click — تسلّح
    // الدرع بلا لمس الحكم (لا زوج ولا هبوط حديث: المصنّعة بلا معرف على
    // الويبكِت يبقى ابتلاعها بزوجها المفقود من pointerdown وحده)
    const onMouseDown = () => {
      judge.current.armed = true;
    };

    const onClick = (e: MouseEvent) => {
      // بيئة نقر خالص (jsdom بلا هبوط حي): لم يسلّح الدرع بعد فلا حكم
      // له هنا — النقرات تمر كما قرر Sheet (#17) للمحيط نفسه
      if (!judge.current.armed) return;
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
    host.addEventListener('mousedown', onMouseDown, true);
    host.addEventListener('click', onClick, true);
    return () => {
      host.removeEventListener('pointerdown', onDown, true);
      host.removeEventListener('mousedown', onMouseDown, true);
      host.removeEventListener('click', onClick, true);
    };
  }, [active]);

  return ref;
}
