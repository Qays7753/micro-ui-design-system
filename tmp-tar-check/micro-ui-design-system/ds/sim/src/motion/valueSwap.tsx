/**
 * motion/valueSwap.tsx — ح17: تبدّل الرقم (الملحق جدول ب). المكوّنات لا
 * تملك الحركة (تعارض 4: `Money` و`Metric` لا خاصية لها) — الأداة تحيط
 * العرض بchildren-as-function فتُعاد طبقتان:
 *
 *  - **القديم** نسخة مطلقة فوق الجديد من نقطة البداية نفسها: opacity 1→0
 *    وtranslateY(0 → ∓6px) بـ`value.out` 120 بـexit.
 *  - **الجديد** opacity 0→1 وtranslateY(±6px → 0) بـ`value.in` 200
 *    بـmicro، يبدأ بعد `value.overlap` 60.
 *  - **الإضاءة** خلف الرقم من `brand-selected-bg` إلى شفاف بـ`value.flash`
 *    800 (وعلى المرساة بلون `value-flash-on-anchor` من رموز 8.3).
 *  - الإشارة: زيادة → القديم يصعد والجديد من الأسفل؛ نقص → العكس.
 *  - العرض بعرض الجديد من الإطار الأول (القديم مطلق لا يؤثر).
 *  - تقليل الحركة: تلاشٍ متقاطع xs 120 بلا انزياح ولا إضاءة (CSS).
 *  - الممنوع: حركة في أول عرض (لا تبدّل إلا بعد تغيّر حقيقي)، ولا عدّ.
 *
 * عند النقل: المنطق يسكن داخل `Money`/`Metric` نفسها في ds/src وتُحذف
 * الأداة (سجل النقل).
 */

import { useEffect, useState, type ReactNode } from 'react';
import { MOTION } from './tokens';

export interface ValueSwapProps {
  /** الرقم المنطقي — الاتجاه يُقاس منه (زيادة/نقص). */
  value: number | null | undefined;
  /** يرسم العرض بقيمة معينة — الطبقة القديمة تستقبل القديم والجديدة الجديد. */
  children: (v: number | null | undefined) => ReactNode;
  /** الإضاءة على مرساة داكنة (رقم HeroSurface) بلون رموز 8.3. */
  onAnchor?: boolean;
  className?: string;
}

interface SwapState {
  n: number;
  dir: 'up' | 'down';
  from: number | null | undefined;
}

export function ValueSwap({ value, children, onAnchor = false, className }: ValueSwapProps) {
  const [prev, setPrev] = useState(value);
  const [swap, setSwap] = useState<SwapState | null>(null);

  // تعديل حالة وقت الرسم بالنمط الموثق — التغيّر الحقيقي فقط (ق3: لا
  // حركة عند التركيب الأول، والقيمة المتساوية لا تعيد الحركة).
  if (prev !== value) {
    const dir: 'up' | 'down' =
      value !== null && value !== undefined && prev !== null && prev !== undefined
        ? value > prev
          ? 'up'
          : 'down'
        : 'up';
    setPrev(value);
    setSwap((s) => ({ n: (s?.n ?? 0) + 1, dir, from: prev }));
  }

  // نافذة الحركة: أطول مسار = overlap 60 + in 200 — وتنظيف الطبقة القديمة
  // بعد الإضاءة (800) بهامش، فلا يبقى رقم قديم في DOM بعد انتهاء الحركة.
  const swapN = swap?.n ?? null;
  useEffect(() => {
    if (swapN === null) return undefined;
    const t = window.setTimeout(() => setSwap(null), MOTION.value.flash + 240);
    return () => window.clearTimeout(t);
  }, [swapN]);

  const attrs = swap
    ? {
        'data-sim-value-swap': swap.dir,
        'data-sim-value-n': String(swap.n),
        ...(onAnchor ? { 'data-sim-value-flash': 'anchor' } : null),
      }
    : { 'data-sim-value-swap': undefined };

  return (
    <span className={className ? `sim-value-swap ${className}` : 'sim-value-swap'} {...attrs}>
      {swap ? (
        <span className="sim-value-swap__old" aria-hidden="true" key={`o${swap.n}`}>
          {children(swap.from)}
        </span>
      ) : null}
      <span className="sim-value-swap__new" key={`n${swapN ?? 0}`}>
        {children(value)}
      </span>
      {swap ? <span className="sim-value-swap__flash" aria-hidden="true" key={`f${swap.n}`} /> : null}
    </span>
  );
}
