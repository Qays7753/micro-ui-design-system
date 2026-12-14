/**
 * motion/flipRows.ts — FLIP القوائم لح14/ح15 (الملحق §5-أ): العناصر
 * **بعده** تتحرك بـ`translateY(±الفرق) → 0` في `presence.reflow` 200
 * بـmicro — لا `height` ولا `max-height` (الممنوع)، فالتحويل فقط.
 *
 * القياس: تأثير تخطيط واحد يُخزّن مواضع الصفوف (بمفاتيح data-flip-key)
 * بعد كل التزام؛ في الالتزام التالي يقارن — الصف الذي تغيّر موضعه
 * العمودي يُقلب من موضعه القديم إلى الجديد بتحويل مؤقت يُنظَّف عند
 * transitionend (القسم الصرف عند تنظيف inline — درس M4). الداخل
 * الجديد بلا موضع قديم فلا يُقلب (حركته دخول ح14)، والخارج أثناء
 * تلاشيه يظل في موضعه فما بعده يتحرك عند إسقاطه.
 *
 * عند النقل: FLIP يدخل Surface (تعارض 5) وتُحذف الأداة.
 */

import { useLayoutEffect, useRef, type RefObject } from 'react';

export function useFlipRows(containerRef: RefObject<HTMLElement | null>): void {
  const prev = useRef<Map<string, number>>(new Map());

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    // §3.9 — المستويات: الخفيف وتقليل الحركة «تلاشٍ فقط» — لا قلب FLIP
    // (التلاشي يأتي من presence ح14/ح15 نفسه).
    const root = document.documentElement;
    if (
      root.getAttribute('data-ds-motion-reduced') === 'true' ||
      root.getAttribute('data-ds-motion-tier') === 'light'
    ) {
      const nowCalm = new Map<string, number>();
      el.querySelectorAll<HTMLElement>('[data-flip-key]').forEach((n) => {
        const k = n.getAttribute('data-flip-key');
        if (k) nowCalm.set(k, n.getBoundingClientRect().top);
      });
      prev.current = nowCalm;
      return undefined;
    }
    const now = new Map<string, number>();
    const nodes = el.querySelectorAll<HTMLElement>('[data-flip-key]');
    nodes.forEach((n) => {
      const k = n.getAttribute('data-flip-key');
      if (k) now.set(k, n.getBoundingClientRect().top);
    });

    const prevMap = prev.current;
    nodes.forEach((n) => {
      const k = n.getAttribute('data-flip-key');
      if (!k) return;
      const before = prevMap.get(k);
      const after = now.get(k);
      if (before === undefined || after === undefined) return; // داخلة جديدة — بلا قلب
      const dy = before - after;
      if (Math.abs(dy) < 0.5) return;
      n.style.transition = 'none';
      n.style.transform = `translateY(${dy}px)`;
      const raf = typeof requestAnimationFrame === 'function'
        ? requestAnimationFrame
        : (cb: FrameRequestCallback) => window.setTimeout(() => cb(performance.now()), 0);
      raf(() => {
        n.style.transition =
          'transform calc(var(--ds-motion-presence-reflow, 200) * var(--ds-motion-scale, 1)) var(--ds-motion-ease-micro, ease)';
        n.style.transform = '';
      });
      const cleanup = (e: TransitionEvent) => {
        if (e.propertyName !== 'transform') return;
        n.style.transition = '';
        n.style.transform = '';
        n.removeEventListener('transitionend', cleanup);
      };
      n.addEventListener('transitionend', cleanup);
    });

    prev.current = now;
    return undefined;
  });
}
