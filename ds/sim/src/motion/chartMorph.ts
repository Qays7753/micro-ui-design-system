/**
 * motion/chartMorph.ts — ح19/ح20 «ظهور الرسم وتغيّر بياناته» (الملحق
 * §5-ب) — الأعمدة 8.1/8.2/8.3/8.7:
 *
 * - **ح19 الظهور**: الرسم كله `opacity 0 → 1` في `chart.appear` 200
 *   بـmicro — **بلا نمو ولا scaleY من الصفر** (الممنوع)، وتقليل الحركة xs.
 * - **ح20 التغيّر بعدد الخانات نفسه**: الأعمدة `scaleY(القديم ÷ الجديد) →
 *   1` والأصل على **خط الصفر** (transform-origin: bottom) — العمود يُرسم
 *   بارتفاعه الجديد فالبداية هي القيمة القديمة بالضبط (ق2: أول إطار =
 *   ارتفاعه القديم ±1px)؛ القيم المكتوبة opacity 0 من أول الحركة ثم
 *   `chart.labels-in` 120 بـmicro **بعد** morph 280 (تأخير 280)؛ عمود
 *   قيمته 0→غير 0 يظهر بتلاشٍ بلا scaleY والعكس يختفي بالتلاشي.
 *   **عدد الخانات مختلف أو خط/مكدّس: تلاشٍ متقاطع sm 200** (القاعدة
 *   تنطبق تلقائيًا من الأداة).
 *
 * المكونات الحقيقية (8.1–8.7) يبنيها الوكيل الأول — الأداة هنا تجرب في
 * المختبر على رسم تجريبي بأعمدة، وعند النقل يدخل المنطق `ds/src/motion`.
 */

import { useCallback, useRef, useState } from 'react';
import { MOTION } from './tokens';

export interface BarDatum {
  key: string;
  /** القيمة الحالية (الجديدة). */
  value: number;
}

export interface MorphBar extends BarDatum {
  scaleYFrom: number | null;
  zeroReveal: boolean;
  zeroHide: boolean;
}

export interface ChartMorphApi {
  /** الأعمدة بسمات الرسم الجارية — القسم يرسم من هنا. */
  bars: MorphBar[];
  /** طور الرسم: appearing عند الظهور الأول، morphing عند التغيّر، idle. */
  phase: 'idle' | 'appearing' | 'morphing';
  /** عدد الخانات مختلف — الرسم كله تلاشٍ متقاطع sm 200 (الحاوي). */
  fadeContainer: boolean;
  /** القيم المكتوبة: مخفية حتى انتهاء morph. */
  labelsHidden: boolean;
  /** يشغّل الظهور (ح19). */
  appear: () => void;
  /** يشغّل التغيّر إلى بيانات جديدة (ح20). */
  morph: (next: BarDatum[]) => void;
}

export function useChartMorph(initial: BarDatum[]): ChartMorphApi {
  const [bars, setBars] = useState<MorphBar[]>(initial.map((b) => ({ ...b, scaleYFrom: null, zeroReveal: false, zeroHide: false })));
  const [phase, setPhase] = useState<ChartMorphApi['phase']>('idle');
  const [fadeContainer, setFadeContainer] = useState(false);
  const [labelsHidden, setLabelsHidden] = useState(false);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const appear = useCallback(() => {
    clear();
    setPhase('appearing');
    timers.current.push(window.setTimeout(() => setPhase('idle'), MOTION.chart.appear + 40));
  }, []);

  const morph = useCallback((next: BarDatum[]) => {
    clear();
    setBars((prev) => {
      const sameCount = prev.length === next.length;
      if (!sameCount) {
        // عدد الخانات مختلف: الرسم كله تلاشٍ متقاطع sm 200 — الأداة تُعلن
        // الطور وCSS يعمل التلاشى المتقاطع على الحاوي.
        setPhase('morphing');
        setFadeContainer(true);
        setLabelsHidden(true);
        timers.current.push(window.setTimeout(() => {
          setBars(next.map((b) => ({ ...b, scaleYFrom: null, zeroReveal: false, zeroHide: false })));
          setPhase('idle');
          setFadeContainer(false);
          setLabelsHidden(false);
        }, MOTION.duration.sm + 40));
        return prev;
      }
      // نفس العدد: الأعمدة scaleY من النسبة القديمة÷الجديدة.
      const old = new Map(prev.map((b) => [b.key, b.value]));
      const merged = next.map((b) => {
        const o = old.get(b.key);
        const scaleYFrom = o !== undefined && b.value > 0 && o > 0 ? o / b.value : null;
        const zeroReveal = o === 0 && b.value > 0;
        const zeroHide = o !== undefined && o > 0 && b.value === 0;
        return { ...b, scaleYFrom, zeroReveal, zeroHide };
      });
      setPhase('morphing');
      setFadeContainer(false);
      setLabelsHidden(true);
      timers.current.push(window.setTimeout(() => {
        setBars(next.map((b) => ({ ...b, scaleYFrom: null, zeroReveal: false, zeroHide: false })));
        setPhase('idle');
        setLabelsHidden(false);
      }, MOTION.chart.morph + MOTION.chart['labels-in'] + 40));
      return merged;
    });
  }, []);

  return { bars, phase, fadeContainer, labelsHidden, appear, morph };
}
