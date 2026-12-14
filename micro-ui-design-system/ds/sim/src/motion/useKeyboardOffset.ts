/**
 * motion/useKeyboardOffset.ts — ح12: `ActionBar` فوق لوحة المفاتيح
 * (الملحق جدول أ). المُطلِق `visualViewport` `resize` و`scroll`؛
 * `translateY = −(ارتفاع النافذة − visualViewport.height − offsetTop)`
 * بمدة `keyboard` 280 ميكرو من الرموز على أي تغيّر.
 *
 * المصدر قابل للحقن: الافتراضي `visualViewport` الحقيقي، والمختبر
 * (واختبارات الخطاف) يمرران مصدرًا وهميًا — فلا يحتاج فحص الحركة لوحة
 * مفاتيح نظام. عند النقل يدخل الخطاف `ActionBar.tsx` في ds/src ويُحذف
 * من المحاكاة (سجل النقل).
 */

import { useEffect, useState, type CSSProperties } from 'react';

/** مصدر أبعاد المنظور — الحقيقي أو الوهمي (المختبر/الاختبارات). */
export interface ViewportSource {
  /** ارتفاع نافذة التخطيط (window.innerHeight). */
  readonly windowH: number;
  /** ارتفاع المنظور البصري الحالي (يتقلص مع لوحة المفاتيح). */
  readonly height: number;
  /** إزاحة المنظور البصري من أعلى نافذة التخطيط. */
  readonly offsetTop: number;
  /** الاستماع لتغيّر resize/scroll، ويعيد إلغاء الاستماع. */
  onChange(cb: () => void): () => void;
}

/** المصدر الحقيقي: يقرأ window/visualViewport عند كل قراءة حية. */
export function visualViewportSource(): ViewportSource {
  const vv = () => window.visualViewport;
  return {
    get windowH() {
      return window.innerHeight;
    },
    get height() {
      return vv()?.height ?? window.innerHeight;
    },
    get offsetTop() {
      return vv()?.offsetTop ?? 0;
    },
    onChange(cb) {
      const v = vv();
      if (!v) return () => undefined;
      v.addEventListener('resize', cb);
      v.addEventListener('scroll', cb);
      return () => {
        v.removeEventListener('resize', cb);
        v.removeEventListener('scroll', cb);
      };
    },
  };
}

/** مصدر وهمي للمختبر والاختبارات: حقول قابلة للكتابة تُشعر المستمعين. */
export function fakeViewportSource(init?: { windowH?: number; height?: number; offsetTop?: number }) {
  const src = {
    windowH: init?.windowH ?? 800,
    height: init?.height ?? 800,
    offsetTop: init?.offsetTop ?? 0,
    listeners: new Set<() => void>(),
    onChange(cb: () => void) {
      src.listeners.add(cb);
      return () => src.listeners.delete(cb);
    },
    /** يغيّر القيم ويشعر المستمعين (مفتاح «لوحة مفاتيح وهمية» في المختبر). */
    set(next: { windowH?: number; height?: number; offsetTop?: number }) {
      if (next.windowH !== undefined) src.windowH = next.windowH;
      if (next.height !== undefined) src.height = next.height;
      if (next.offsetTop !== undefined) src.offsetTop = next.offsetTop;
      for (const cb of src.listeners) cb();
    },
  };
  return src;
}

/** الإزاحة بقاعدة ح12: −(النافذة − المنظور − إزاحته)، ولا سالب. */
export function keyboardOffsetOf(src: ViewportSource): number {
  return Math.max(0, Math.round(src.windowH - src.height - src.offsetTop));
}

let defaultSource: ViewportSource | null = null;

/** الإزاحة وصفات الشريط — التحويل بمدة `keyboard` 280 ميكرو (الرموز). */
export function useKeyboardOffset(source?: ViewportSource): {
  offsetPx: number;
  style: CSSProperties;
} {
  // بلا مصدر صريح: المصدر الحقيقي (كسول — jsdom بلا visualViewport يصفر).
  const src = source ?? defaultViewportSource();
  const [offsetPx, setOffsetPx] = useState(() => keyboardOffsetOf(src));

  useEffect(() => {
    const update = () => setOffsetPx(keyboardOffsetOf(src));
    update();
    return src.onChange(update);
  }, [src]);

  return {
    offsetPx,
    style: {
      transform: offsetPx > 0 ? `translateY(${-offsetPx}px)` : undefined,
      transition: `transform calc(var(--ds-motion-keyboard) * var(--ds-motion-scale)) var(--ds-motion-ease-micro)`,
    },
  };
}

/** المصدر الافتراضي (كسول — jsdom بلا visualViewport يصفر الإزاحة). */
export function defaultViewportSource(): ViewportSource {
  if (!defaultSource) defaultSource = visualViewportSource();
  return defaultSource;
}
