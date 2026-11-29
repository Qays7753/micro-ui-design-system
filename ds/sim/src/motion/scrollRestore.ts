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
    if (saved !== undefined && el) {
      // قبل أول رسم: الموضع يعاد فورًا — بلا حركة دخول مرتبطة (appear=false).
      el.scrollTop = saved;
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
