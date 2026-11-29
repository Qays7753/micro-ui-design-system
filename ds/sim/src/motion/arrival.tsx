/**
 * motion/arrival.tsx — ح32 «أول فتح بعد التثبيت» وح33 «كل فتح بعد ذلك»
 * (الملحق §5-د): طبقة ثابتة بملء الشاشة على `layer.brand` 80 بخلفية
 * canvas وفي وسطها الرمز.
 *
 * **م1 (تشخيص الهاتف 0.3.13) — الاستمرار من شاشة البدء:** نص الملحق يفرض
 * مقاس `size.splash-symbol` 96 للرمز في الطبقة، بينما شاشة البدء في
 * المحاكاة (السبلاش الداخلي وشاشة الأدوار) تري الرمز 64 — فكانت القفزة
 * 64←96 أول ما رآه المالك. القاعدة المعتمدة: **الرمز يبدأ من مستطيل رمز
 * شاشة البدء نفسه** (المقاس والموضع — يُلتقط بـ`captureArrivalStart`
 * قبل تفكيك الشاشة) ثم ينفصل ويلتحم ويطير من هناك. التعارض مع نص الملحق
 * (96) مسجّل «يحتاج قرار المالك» في DIAGNOSIS-PHONE.md (م1).
 *
 * **ح32 (first-launch)**: أ. الانفصال 0–240 (الوحدات معاً إزاحة 0→16
 * بـmove)؛ ب. الالتئام 240–640 (كل وحدة 16→0 في 240 بـmicro بتأخيرات
 * left 0 / top 40 / bottom 80 / right 160 — التراكوتا آخر ما يستقر)؛
 * ج. الطيران `BRAND_FLIGHT_START` 640→1000: الرمز translate(dx,dy)
 * scale(s) من **مستطيله المرئي المقاس لحظة الإقلاع** إلى مركز الهدف،
 * s = مقاس الهدف ÷ 96، في 360 بـmicro، وخلفية الطبقة **فقط** (لا الرمز)
 * opacity 1→0 من 640 إلى 840 (layer-fade 200) — الرمز مرئي كل الطريق
 * حتى يستقر على زر Ask. النهاية عند 1000: رمز الهدف opacity 1 في الإطار
 * نفسه والطبقة تُحذف و`onArrivalEnd`.
 *
 * **ح33 (handoff)**: المرحلة ج وحدها 0–360 والخلفية 1→0 من 0 إلى 200،
 * والانطلاق من مستطيل رمز السبلاش الداخلي (استمرار شاشة البدء).
 *
 * اللمس يمر عبر الطبقة من بداية الطيران (pointer-events:none — ق3)،
 * والهدف يُقاس مستطيل رمزه 28 (`getBoundingClientRect`) فs = 0.2917.
 * الخفيف وتقليل الحركة: الطبقة كلها opacity 1→0 في xs 120 بلا أ/ب/ج
 * ورمز الهدف ظاهر من البداية.
 *
 * عند النقل: أداة `ds/src/motion/arrival.tsx` كما هي (جزء التطبيق —
 * ت4 يبقى دليلًا، والالتقاط يصير مسؤولية شاشة البدء في Micro).
 */

import { useEffect, useRef, useState } from 'react';
import { MicroSymbol } from './MicroSymbol';
import { BRAND_FLIGHT_START, MICRO_SYMBOL_SIZE, MOTION } from './tokens';

export type ArrivalKind = 'first-launch' | 'handoff';

export interface SymbolArrivalProps {
  kind: ArrivalKind;
  /** الغرض: مستطيل الهدف — عنصر الـAskButton أو الشعار. */
  getTargetRect: () => DOMRect | null;
  onArrivalEnd: () => void;
}

/** مستطيل رمز شاشة البدء (لقطة مسطحة — لا مرجع حي لعنصر تفكك). */
interface StartRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

let startRect: StartRect | null = null;

/**
 * م1 — التقاط مستطيل رمز شاشة البدء لحظة الانتقال منها (قبل تفكيكها):
 * رمز السبلاش الداخلي إن كان موجودًا، وإلا رمز شاشة الأدوار. يُستدعى من
 * شاشة البدء نفسها (Splash في طور التلاشي، وRoleScreen في لمس الدور).
 */
export function captureArrivalStart(): void {
  if (typeof document === 'undefined') return;
  const el = document.querySelector('[data-sim-splash] .sim-splash__mark')
    ?? document.querySelector('[data-sim-role-screen] .sim-role__mark .sim-micro-symbol');
  const r = el?.getBoundingClientRect();
  startRect = r
    ? { left: r.left, top: r.top, width: r.width, height: r.height }
    : null;
}

export function SymbolArrival({ kind, getTargetRect, onArrivalEnd }: SymbolArrivalProps) {
  const [flight, setFlight] = useState<{ dx: number; dy: number; s: number } | null>(null);
  // التلاشي على **خلفية الطبقة** فقط (م1) — الرمز مرئي حتى يستقر.
  const [fading, setFading] = useState(kind === 'handoff');
  // ح32-ب — الالتئام يبدأ بعد الانفصال (240): وحدات طبقة الوصول تعود.
  const [joining, setJoining] = useState(false);
  const [gone, setGone] = useState(false);
  const layerRef = useRef<HTMLDivElement | null>(null);
  // م1 — لقطة شاشة البدء تُقرأ مرة عند أول تركيب (الالتقاط حدث قبل
  // التركيب من الشاشة نفسها) — حالة أولية لا مرجع قراءة في الرسم.
  const [start] = useState<StartRect | null>(() => startRect);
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
    // م1/ح32-ج — الطيران والتلاشي بعد اكتمال الالتئام (640)، لا `flight`
    // (360 — مدة الطيران نفسها، كانت تستعمل تأخيرًا فيقتل الطيران بالفيدي).
    const flightStart = kind === 'first-launch' ? BRAND_FLIGHT_START : 0;
    const total = kind === 'first-launch' ? MOTION.brand['first-launch'].total : MOTION.brand.handoff.flight;
    const fadeT = window.setTimeout(() => setFading(true), flightStart);
    const flightT = window.setTimeout(() => {
      const target = getTargetRect();
      // م1 — التحويل يُستبدل لا يُضاف: الطبقة تمركز الرمز بـflex على مركز
      // المنظر، فالانطلاق (بداية التحويل) والمقصلة كلاهما نسبيان إلى ذلك
      // الأساس — قياس المستطيل المتحول كان يعطي دلتا مضاعفة بالبداية.
      if (target) {
        const cx = target.left + target.width / 2;
        const cy = target.top + target.height / 2;
        setFlight({
          dx: cx - window.innerWidth / 2,
          dy: cy - window.innerHeight / 2,
          s: target.width / MICRO_SYMBOL_SIZE.lg,
        });
      } else {
        setFlight({ dx: 0, dy: 0, s: 0.2917 });
      }
    }, flightStart);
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
  // م1 — الاستمرار من شاشة البدء: الطبقة تفتح والرمز فوق رمز شاشة البدء
  // بالمقاس والموضع نفسهين (إطار أول بلا انتقال — لا قفزة 64←96).
  const s0 = start ? start.width / MICRO_SYMBOL_SIZE.lg : 1;
  const startStyle: React.CSSProperties | undefined = !calm && start
    ? {
        transform: `translate(${start.left + start.width / 2 - window.innerWidth / 2}px, ${start.top + start.height / 2 - window.innerHeight / 2}px) scale(${s0})`,
      }
    : undefined;
  const layerStyle: React.CSSProperties = {
    // الطبقة: layer.brand 80 — واللمس يمر من بداية الطيران (ق3).
    pointerEvents: flight ? 'none' : undefined,
    ...(calm ? { animation: 'ds-arrival-fade 120ms ease both' } : undefined),
  };
  return (
    <div
      ref={layerRef}
      className="sim-arrival"
      data-sim-arrival={kind}
      style={layerStyle}
      aria-hidden="true"
    >
      {/* م1 — الخلفية عنصر مستقل: تلاشيها وحده لا يلمس الرمز (ح32-ج). */}
      <div
        className="sim-arrival__bg"
        style={
          fading && !calm
            ? {
                transition: `opacity ${kind === 'first-launch' ? MOTION.brand['first-launch']['layer-fade'] : MOTION.brand.handoff['layer-fade']}ms var(--ds-motion-ease-micro, ease)`,
                opacity: 0,
              }
            : undefined
        }
      />
      <div
        className="sim-arrival__symbol"
        data-sim-joining={joining && kind === 'first-launch' ? 'true' : undefined}
        style={
          flight && !calm
            ? {
                transform: `translate(${flight.dx}px, ${flight.dy}px) scale(${flight.s})`,
                transition: `transform ${MOTION.brand['first-launch'].flight}ms var(--ds-motion-ease-micro, ease)`,
              }
            : startStyle
        }
      >
        <MicroSymbol size={MICRO_SYMBOL_SIZE.lg} motion="none" />
      </div>
    </div>
  );
}
