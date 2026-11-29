/**
 * motion/expandInPlace.ts — ح39 «التوسيع والطي في المكان» (§6.1 من مواصفة
 * مانج، جاءت مع البيانات M9/MC1).
 *
 * التوسيع: يُقاس ارتفاع الحاوي h0، يُطبَّق التخطيط الجديد (h1)، فالحاوي
 * `clip-path: inset(0 0 (h1−h0)px 0 round <استدارته>) → inset(0 0 0 0
 * round)` في md 280 بـmicro — **استثناء الملحق 3.7 (1): clip-path (inset)
 * مسموح على حاويات ح39** — وما بعده في الحاوي القابل للتمرير FLIP
 * translateY(−Δ)→0، والمحتوى الجديد opacity 0→1 في sm 200 بعد 80،
 * والسهم rotate(0→180deg).
 * الطي: المحتوى opacity 1→0 في exit.sm 120 **قبل** القص، ثم القص والعكس،
 * وفي آخر إطار يُطبَّق التخطيط الجديد ويُرفع القص والتحويل معًا (درس M4:
 * رفعها معًا فلا أنيميشن عالقة)، والسهم 180→0.
 *
 * الممنوع: تحريك height أو max-height، وتمرير تلقائي إلى الموسّع.
 * المستويات: الخفيف وتقليل الحركة — التخطيط فوري والمحتوى xs والسهم فورًا.
 *
 * الاستعمال الحقيقي في المحاكاة: «إظهار المزيد» في نموذج الطلب (الموعد
 * والحالة الاختيارية)، والمختبر يعرضها على عنصر مستقل. عند النقل تنتقل
 * الأداة إلى `ds/src/motion/use-expand-in-place.ts`.
 */

import { useCallback, useRef, useState } from 'react';
import { MOTION } from './tokens';

export interface ExpandInPlaceOptions {
  /* محجوز: حاوي التمرير لFLIP ما بعد التوسيع (يدخل مع النقل إلى المكتبة). */
  /** الحاوي القابل للتمرير الذي يقع فيه العنصر — لFLIP ما بعده. */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

export interface ExpandBindings {
  /** مطوي افتراضيًا (إظهار المزيد). */
  expanded: boolean;
  /** يبدأ التوسيع/الطي — يقيس ثم يقلب بالقصّ. */
  toggle: () => void;
  /** أثناء الجولة: المدى الحالي للقصّ (style جاهز للحاوي). */
  clipStyle: React.CSSProperties | undefined;
  /** المحتوى الجديد: opacity بالطوري (اختفاء قبل القص في الطي). */
  contentStyle: React.CSSProperties | undefined;
  /** السهم: 0 مطوي → 180 مفتوح. */
  arrowStyle: React.CSSProperties;
}

export function useExpandInPlace(containerRef: React.RefObject<HTMLElement | null>, _options: ExpandInPlaceOptions = {}): ExpandBindings {
  const [expanded, setExpanded] = useState(false);
  const [clip, setClip] = useState<{ inset: string; withTransition: boolean; dur: number } | null>(null);
  const [contentHidden, setContentHidden] = useState(false);
  const measured = useRef<{ collapsed: number; expanded: number } | null>(null);

  const reduced = useCallback(
    () => document.documentElement.getAttribute('data-ds-motion-reduced') === 'true',
    [],
  );

  const toggle = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const collapsedH = el.getBoundingClientRect().height;
    const next = !expanded;
    const durFull = Math.round(MOTION.duration.md);
    if (next) {
      // التوسيع: قياس h0 → فتح التخطيط → قياس h1 → القصّ من الفرق إلى الصفر.
      setExpanded(true);
      requestAnimationFrame(() => {
        const el2 = containerRef.current;
        if (!el2) return;
        const expandedH = el2.getBoundingClientRect().height;
        measured.current = { collapsed: collapsedH, expanded: expandedH };
        const diff = Math.max(expandedH - collapsedH, 0);
        if (reduced() || diff < 1) {
          setClip(null);
          setContentHidden(false);
          return;
        }
        setContentHidden(true);
        setClip({ inset: `inset(0 0 ${Math.round(diff)}px 0)`, withTransition: false, dur: durFull });
        requestAnimationFrame(() => {
          setClip({ inset: 'inset(0 0 0px 0)', withTransition: true, dur: durFull });
          window.setTimeout(() => {
            setClip(null);
            setContentHidden(false);
          }, durFull + 40);
        });
      });
    } else {
      // الطي: المحتوى يخفت exit.sm 120 قبل القصّ، ثم القصّ من الصفر إلى
      // الفرق، وفي آخرها التخطيط يطبَّق والقصّ يُرفع معًا.
      const diff = Math.max((measured.current?.expanded ?? collapsedH) - (measured.current?.collapsed ?? collapsedH), 0);
      const durOut = MOTION.exit.sm;
      setContentHidden(true);
      window.setTimeout(() => {
        if (reduced() || diff < 1) {
          setExpanded(false);
          setContentHidden(false);
          setClip(null);
          return;
        }
        setClip({ inset: 'inset(0 0 0px 0)', withTransition: false, dur: durFull });
        requestAnimationFrame(() => {
          setClip({ inset: `inset(0 0 ${Math.round(diff)}px 0)`, withTransition: true, dur: durFull });
          window.setTimeout(() => {
            setExpanded(false);
            setClip(null);
            setContentHidden(false);
          }, durFull + 40);
        });
      }, durOut);
    }
  }, [expanded, containerRef, reduced]);

  const clipStyle: React.CSSProperties | undefined = clip
    ? {
        clipPath: clip.inset,
        ...(clip.withTransition
          ? { transition: `clip-path ${clip.dur}ms var(--ds-motion-ease-micro, ease)` }
          : { transition: 'none' }),
      }
    : undefined;

  const contentStyle: React.CSSProperties | undefined = contentHidden
    ? { opacity: 0, transition: `opacity ${MOTION.duration.sm}ms var(--ds-motion-ease-micro, ease)` }
    : undefined;

  const arrowStyle: React.CSSProperties = {
    transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: reduced()
      ? 'none'
      : `transform ${MOTION.duration.md}ms var(--ds-motion-ease-micro, ease)`,
  };

  return { expanded, toggle, clipStyle, contentStyle, arrowStyle };
}
