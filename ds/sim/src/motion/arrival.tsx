/**
 * motion/arrival.tsx — ح32 «أول فتح بعد التثبيت» وح33 «كل فتح بعد ذلك»
 * (الملحق §5-د): طبقة ثابتة بملء الشاشة على `layer.brand` 80 بخلفية
 * canvas وفي وسطها الرمز بمقاس `size.splash-symbol` 96.
 *
 * **ح32 (first-launch)**: أ. الانفصال 0–240 (الوحدات معاً إزاحة 0→16
 * بـmove)؛ ب. الالتئام 240–640 (كل وحدة 16→0 في 240 بـmicro بتأخيرات
 * left 0 / top 40 / bottom 80 / right 160 — التراكوتا آخر ما يستقر)؛
 * ج. الطيران 640–1000: الرمز translate(dx,dy) scale(s) من مركز الشاشة
 * إلى مركز الهدف، s = مقاس الهدف ÷ 96، في 360 بـmicro، وخلفية الطبقة
 * opacity 1→0 من 640 إلى 840 (layer-fade 200). النهاية عند 1000: رمز
 * الهدف opacity 1 في الإطار نفسه والطبقة تُحذف و`onArrivalEnd`.
 *
 * **ح33 (handoff)**: المرحلة ج وحدها 0–360 والخلفية 1→0 من 0 إلى 200.
 *
 * اللمس يمر عبر الطبقة من بداية الطيران (pointer-events:none — ق3)،
 * والهدف يُقاس مستطيل رمزه 28 (`getBoundingClientRect`) فs = 0.2917.
 * الخفيف وتقليل الحركة: الطبقة كلها opacity 1→0 في xs 120 بلا أ/ب/ج
 * ورمز الهدف ظاهر من البداية.
 *
 * عند النقل: أداة `ds/src/motion/arrival.tsx` كما هي (جزء التطبيق —
 * ت4 يبقى دليلًا).
 */

import { useEffect, useRef, useState } from 'react';
import { MicroSymbol } from './MicroSymbol';
import { MICRO_SYMBOL_SIZE, MOTION } from './tokens';

export type ArrivalKind = 'first-launch' | 'handoff';

export interface SymbolArrivalProps {
  kind: ArrivalKind;
  /** الغرض: مستطيل الهدف — عنصر الـAskButton أو الشعار. */
  getTargetRect: () => DOMRect | null;
  onArrivalEnd: () => void;
}

export function SymbolArrival({ kind, getTargetRect, onArrivalEnd }: SymbolArrivalProps) {
  const [flight, setFlight] = useState<{ dx: number; dy: number; s: number } | null>(null);
  const [fading, setFading] = useState(kind === 'handoff');
  // ح32-ب — الالتئام يبدأ بعد الانفصال (240): وحدات طبقة الوصول تعود.
  const [joining, setJoining] = useState(false);
  const [gone, setGone] = useState(false);
  const layerRef = useRef<HTMLDivElement | null>(null);
  // §3.9 — المستويات: الخفيف وتقليل الحركة «تلاشي الطبقة xs فقط» —
  // بلا انفصال ولا التئام ولا طيران. قراءة الصفة في التركيب (المزوّد
  // يكتب الصفتين قبل أول رسم).
  const [calm] = useState(() => {
    if (typeof document === 'undefined') return false;
    const root = document.documentElement;
    return (
      root.getAttribute('data-ds-motion-reduced') === 'true' ||
      root.getAttribute('data-ds-motion-tier') === 'light'
    );
  });

  useEffect(() => {
    if (calm) {
      // الخفيف وتقليل الحركة: الطبقة كلها xs 120 بلا أ/ب/ج.
      const t = window.setTimeout(() => {
        setGone(true);
        onArrivalEnd?.();
      }, MOTION.duration.xs + 20);
      return () => window.clearTimeout(t);
    }
    const joinT = kind === 'first-launch'
      ? window.setTimeout(() => setJoining(true), MOTION.brand['first-launch'].split.ms)
      : 0;
    const flightDelay = kind === 'first-launch' ? MOTION.brand['first-launch'].flight : 0;
    const total = kind === 'first-launch' ? MOTION.brand['first-launch'].total : MOTION.brand.handoff.flight;
    const fadeAt = kind === 'first-launch' ? flightDelay : 0;
    const fadeT = window.setTimeout(() => setFading(true), fadeAt);
    const flightT = window.setTimeout(() => {
      const rect = getTargetRect();
      if (rect) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const s = rect.width / MICRO_SYMBOL_SIZE.lg;
        setFlight({
          dx: cx - window.innerWidth / 2,
          dy: cy - (window.innerHeight - 60) / 2,
          s,
        });
      } else {
        setFlight({ dx: 0, dy: 0, s: 0.2917 });
      }
    }, flightDelay);
    const endT = window.setTimeout(() => {
      setGone(true);
      onArrivalEnd?.();
    }, total + 40);
    return () => {
      window.clearTimeout(joinT);
      window.clearTimeout(fadeT);
      window.clearTimeout(flightT);
      window.clearTimeout(endT);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  const style: React.CSSProperties = {
    // الطبقة: layer.brand 80 — واللمس يمر من بداية الطيران (ق3).
    pointerEvents: flight ? 'none' : undefined,
    ...(calm
      ? { animation: 'ds-arrival-fade 120ms ease both' }
      : fading
        ? { transition: `opacity ${MOTION.brand['first-launch']['layer-fade']}ms var(--ds-motion-ease-micro, ease)`, opacity: 0 }
        : undefined),
  };
  return (
    <div
      ref={layerRef}
      className="sim-arrival"
      data-sim-arrival={kind}
      style={style}
      aria-hidden="true"
    >
      <div
        className="sim-arrival__symbol"
        data-sim-joining={joining && kind === 'first-launch' ? 'true' : undefined}
        style={
          flight && !calm
            ? {
                transform: `translate(${flight.dx}px, ${flight.dy}px) scale(${flight.s})`,
                transition: `transform ${MOTION.brand['first-launch'].flight}ms var(--ds-motion-ease-micro, ease)`,
              }
            : undefined
        }
      >
        <MicroSymbol size={MICRO_SYMBOL_SIZE.lg} motion="none" />
      </div>
    </div>
  );
}
