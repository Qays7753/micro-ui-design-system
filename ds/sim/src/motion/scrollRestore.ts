/**
 * motion/scrollRestore.ts — ت9 «استعادة الموضع» (الملحق قسم 9، دليل التطبيق
 * المضيف): scrollTop وحالة الشاشة في الذاكرة لكل شاشة — وحدة جلسة، لا تخزين
 * على الجهاز — ويُعاد في useLayoutEffect **قبل أول رسم** بـ`appear=false`
 * (الاستعادة صامتة: لا دخول يُعاد تشغيله بسببه).
 *
 * حالة الشاشة نفسها (أي شاشة كنت عليها) يملكها مخزن المحاكاة في الذاكرة
 * أصلاً (ui.screen خارج التخزين — state/storage.ts يسقط ui) — فهذا الملف
 * يكمل النصف الآخر: الموضع.
 *
 * حاوي التمرير في المحاكاة واحد للشاشة (ت7): النافذة نفسها
 * (`document.scrollingElement`) — والصندوق الديموقي في المختبر يستعمل
 * مسار العنصر (`element`) لتجربة الأداة نفسها على حاوي محلي.
 */

import { useLayoutEffect } from 'react';

/** الذاكرة: آخر موضع لكل مفتاح شاشة (وحدة الجلسة — تُمسح مع التحديث). */
const memory = new Map<string, number>();

/** الموضع المحفوظ لمفتاح شاشة (للاختبارات والفحص). */
export function scrollPositionOf(key: string): number | undefined {
  return memory.get(key);
}

/** ر-17: الضغط على التبويب النشط يعيد إلى الأعلى — والموضع المحفوظ
 *  للشاشة نفسها يُصفَّر حتى لا تعود بالموضع القديم عند العودة لاحقًا. */
export function scrollToTopOf(key: string): void {
  memory.set(key, 0);
  const el = (document.scrollingElement as HTMLElement | null) ?? document.documentElement;
  if (el) el.scrollTop = 0;
}

function scroller(el?: HTMLElement | null): HTMLElement | null {
  if (el) return el;
  return (document.scrollingElement as HTMLElement | null) ?? document.documentElement;
}

/**
 * ت9 — يحفظ موضع الشاشة عند مغادرتها ويعيده قبل أول رسم عند عودتها.
 * `element` يوجّه الأداة إلى حاوي محلي (المختبر)؛ بلا عنصر يُستعمل التمرير
 * على النافذة كما في الشاشات الحقيقية.
 */
export function useScrollRestore(
  key: string,
  opts?: { element?: () => HTMLElement | null },
): void {
  useLayoutEffect(() => {
    const el = scroller(opts?.element?.());
    const saved = memory.get(key);
    if (el) {
      if (saved !== undefined) {
        // قبل أول رسم: الموضع يعاد فورًا — بلا حركة دخول مرتبطة (appear=false).
        el.scrollTop = saved;
      } else {
        // ف-ح9: التبويب الذي يُفتح أول مرة يبدأ من صفر — لا يرث موضع
        // الشاشة السابقة من حاوي التمرير نفسه.
        el.scrollTop = 0;
      }
    }
    return () => {
      // عند مغادرة المفتاح: آخر موضع يُحفظ في الذاكرة. الترتيب مضبوط:
      // تنظيف الأثر القديم يسبق تركيب الأثر الجديد في الالتزام نفسه،
      // فالقيمة المقروءة هنا ما زالت موضع الشاشة المغادَرة.
      const out = scroller(opts?.element?.());
      if (out) memory.set(key, out.scrollTop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
