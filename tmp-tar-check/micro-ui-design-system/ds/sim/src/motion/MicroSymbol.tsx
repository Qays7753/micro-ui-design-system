/**
 * motion/MicroSymbol.tsx — الرمز في الكود (الملحق §6) بأركانه الأربعة:
 * `module-top/right/bottom/left` بنفس ترتيب الملف وتدويرها حول (96,96)،
 * المسار حرفيًا من `micro-symbol-master.svg` (Outside R36 C8 G12) بلا أي
 * تعديل، والألوان من الرموز (brand-logo/signal/data)، ونقطة غير المقروء
 * في المركز بقطر 6px أياً كان المقاس (r بوحدات الشبكة = 3×192÷المقاس).
 *
 * الحركة على `.ds-m` وحدها: translateY(calc(var(--ds-o) × −1px)) — لأن
 * كل وحدة مُدارة بدورانها يصير «−Y» المحلي خارجيًا دائمًا (§6.1-4)،
 * والدوران على عنصر `<svg>` نفسه (عنصر HTML بأصل مركزي) بعكس عقارب
 * الساعة (ح35)، ولا `transform-origin` على عناصر SVG الداخلية (§6.1-5).
 * لا حركة تحت 20px (§6.2-4).
 *
 * عند النقل: المكوّن ينتقل كما هو إلى `ds/src/motion/MicroSymbol.tsx`
 * (أو `ds/src/components` بحسب قرار النقل) — المسار والألوان من الرموز.
 */

import { useEffect, useRef, useState } from 'react';
import { MOTION } from './tokens';
import { MICRO_SYMBOL_SIZE } from './symbol-metrics';

/** مسار الوحدة الواحدة حرفيًا من الملف الرئيسي (الوحدات الأربع نفسه). */
const MODULE_SHAPE =
  'M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z';

/** ألوان الوحدات من لوحة العلامة (petrol/terracotta/blue_petrol) عبر الرموز. */
const MODULE_FILLS = {
  top: 'var(--mds-color-brand-logo, #164D59)',
  right: 'var(--mds-color-brand-signal, #D97757)',
  bottom: 'var(--mds-color-brand-logo, #164D59)',
  left: 'var(--mds-color-brand-data, #507F8B)',
} as const;

export type MicroSymbolMotion = 'none' | 'assemble' | 'think' | 'listen';

export interface MicroSymbolProps {
  /** sm = 28 (size.micro-symbol.sm) وlg = 96 (size.micro-symbol.lg) أو رقم. */
  size?: number;
  motion?: MicroSymbolMotion;
  /** ح36 — مستوى الصوت 0..1 (تستعمل مع motion="listen"). */
  level?: number;
  /** ح31 — نقطة غير المقروء في المركز. */
  unread?: boolean;
  /** ح34/ح35 — نهاية الحركة (بعد 640 للتجمّع، وبعد الإنهاء للتفكير). */
  onMotionEnd?: () => void;
  /** ح35 — التفكير جارٍ؟ (idle يوقف الدوران وينهي الخطوات). */
  thinking?: boolean;
  className?: string;
}

/** تأخيرات التجمّع ح34: left 0، top 60، bottom 120، right 200. */
const ASSEMBLE_DELAY: Record<string, number> = { left: 0, top: 60, bottom: 120, right: 200 };
const MODULE_ORDER = ['top', 'right', 'bottom', 'left'] as const;

export function MicroSymbol({
  size = MICRO_SYMBOL_SIZE.sm,
  motion = 'none',
  level = 0,
  unread = false,
  onMotionEnd,
  thinking = false,
  className,
}: MicroSymbolProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  // ح35 — الزاوية الحالية بمضاعفات −90 والانتهاء حتى مضاعف 360.
  const [angle, setAngle] = useState(0);
  // ح34 — التجمّع مشتق: يعمل ما دام motion=assemble ولم يكتمل 640 (المفتاح
  // يعيد التشغيل عند إعادة التركيب — بلا setState في التأثير).
  const [assembleDone, setAssembleDone] = useState(false);
  const assembleOn = motion === 'assemble' && !assembleDone;
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (motion !== 'assemble') return undefined;
    const t = window.setTimeout(() => {
      setAssembleDone(true);
      onMotionEnd?.();
    }, MOTION.brand.assemble.total + 40);
    timers.current.push(t);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion]);

  // ح35 — التفكير: خطوة −90 كل 240 بـmove + توقف 120، ما دام thinking؛
  // عند idle: الإنهاء بخطوات 160 حتى مضاعف 360 ثم onMotionEnd وإعادة
  // الزاوية إلى 0 بلا انتقال (الشكل مطابق).
  useEffect(() => {
    if (motion !== 'think') return;
    if (thinking) {
      const t = window.setTimeout(() => setAngle((a) => a - 90), MOTION.brand.think.pause);
      timers.current.push(t);
      return () => window.clearTimeout(t);
    }
    if (angle % 360 !== 0) {
      const steps = Math.abs(Math.round(angle / 90)) % 4 || 4;
      let left = steps;
      const tick = () => {
        if (left <= 0) {
          // الإنهاء: إعادة الزاوية إلى 0 **بلا انتقال** (الشكل مطابق).
          const svg = svgRef.current;
          if (svg) svg.style.transition = 'none';
          setAngle(0);
          onMotionEnd?.();
          return;
        }
        setAngle((a) => a - 90);
        left -= 1;
        const t2 = window.setTimeout(tick, MOTION.brand.think['finish-step']);
        timers.current.push(t2);
      };
      const t0 = window.setTimeout(tick, MOTION.brand.think['finish-step']);
      timers.current.push(t0);
      return () => window.clearTimeout(t0);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thinking, motion]);

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    },
    [],
  );

  // ح36 — التنعيم: L = L + (level − L) × (1 − e^(−Δt/τ)) — τ=50 صعوداً
  // و200 هبوطاً، والإزاحة = 32 × L بتحويل 80 خطي عند كل تحديث. التنعيم
  // في CSS transform عبر متغير --ds-o (المكوّن يكتب القيمة).
  const [smoothed, setSmoothed] = useState(0);
  const smoothRef = useRef(0);
  const lastAt = useRef(0);
  useEffect(() => {
    if (motion !== 'listen') return;
    const now = performance.now();
    const dt = Math.max(now - lastAt.current, 1);
    lastAt.current = now;
    const tau = level > smoothRef.current ? MOTION.brand.listen.attack : MOTION.brand.listen.release;
    const next = smoothRef.current + (level - smoothRef.current) * (1 - Math.exp(-dt / tau));
    smoothRef.current = next;
    setSmoothed(next);
  }, [level, motion]);

  // §3.9 — تقليل الحركة: قراءة الصفة في متن الرسم (المزوّد يكتبها قبل
  // أول رسم) — الاستماع: انفصال ثابت 8 وحدات بلا تحويل حي.
  const reduced = typeof document !== 'undefined'
    && document.documentElement.getAttribute('data-ds-motion-reduced') === 'true';
  // ح36 — الإزاحة الحية على الجذر: كل وحدة translateY(−o) — النهاية عند
  // إيقاف التسجيل: الإزاحة → 0 في sm 200 (المستدعي يمرر level=0).
  // تقليل الحركة (§3.9): انفصال ثابت 8 وحدات بلا تنعيم ولا تحويل.
  const listenOffset = motion === 'listen'
    ? (reduced ? 8 : Math.round(MOTION.brand['offset-max'] * smoothed))
    : 0;

  if (size < 20) {
    // §6.2-4 — لا حركة تحت 20px ولا مقاس أصغر.
    return (
      <svg viewBox="0 0 192 192" width={size} height={size} aria-hidden="true" className={className}>
        {MODULE_ORDER.map((m) => (
          <g key={m} data-module={m} transform={`rotate(${(MODULE_ORDER.indexOf(m) * 90)} 96 96)`}>
            <path d={MODULE_SHAPE} fill={MODULE_FILLS[m]} />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 192 192"
      width={size}
      height={size}
      aria-hidden="true"
      className={className ? `sim-micro-symbol ${className}` : 'sim-micro-symbol'}
      data-sim-symbol-motion={motion}
      data-sim-symbol-thinking={motion === 'think' ? String(thinking) : undefined}
      style={{
        // ح35 — الدوران على svg نفسه بأصل المركز (عنصر HTML).
        transform: motion === 'think' ? `rotate(${angle}deg)` : undefined,
        transition: motion === 'think' && !reduced
          ? `transform ${MOTION.brand.think.step}ms var(--ds-motion-ease-move, ease)`
          : undefined,
      }}
    >
      {MODULE_ORDER.map((m, i) => {
        const delay = assembleOn ? ASSEMBLE_DELAY[m] : 0;
        return (
          <g key={m} data-module={m} transform={`rotate(${i * 90} 96 96)`}>
            <g
              className="ds-m"
              style={{
                // ح34 — الإزاحة 32→0 بتأخيرات الوحدة، أو ح36 الإزاحة الحية.
                transform: assembleOn && !reduced
                  ? 'translateY(-32px)'
                  : listenOffset
                    ? `translateY(${-listenOffset}px)`
                    : undefined,
                opacity: assembleOn && !reduced ? 0 : undefined,
                transition: assembleOn
                  ? undefined
                  : motion === 'listen' && !reduced
                    ? `transform ${MOTION.brand.listen.update}ms linear`
                    : undefined,
                // ح34 — حركة الدخول CSS عند التجمّع (الإزاحة والشفافية).
                animation: assembleOn && !reduced
                  ? `ds-symbol-assemble ${MOTION.brand.assemble.ms}ms var(--ds-motion-ease-micro, ease) ${delay}ms both`
                  : undefined,
                animationDuration: assembleOn && !reduced
                  ? `${MOTION.brand.assemble.ms}ms`
                  : undefined,
                ...(assembleOn && !reduced
                  ? ({ '--ds-m-delay': `${delay}ms` } as React.CSSProperties)
                  : {}),
              }}
            >
              <path d={MODULE_SHAPE} fill={MODULE_FILLS[m]} />
            </g>
          </g>
        );
      })}
      {unread ? (
        <circle
          className="ds-unread"
          cx={96}
          cy={96}
          r={(3 * 192) / size}
          fill="var(--mds-color-brand-signal, #D97757)"
          style={{ opacity: 1 }}
        />
      ) : null}
    </svg>
  );
}
