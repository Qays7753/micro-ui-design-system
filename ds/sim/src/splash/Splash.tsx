/**
 * Splash — the in-app boot screen (§9.ب item 2) **بعد ملحق الحركة 1.1**:
 * الشعار العربي الكامل «مايكرو» بصندوق 240×75 في وسط الشاشة على canvas —
 * التوأم المرئي لصورة البدء الثابتة (1.2) فلا قفزة بين صورة النظام
 * والسبلاش الداخلي (ق4/ق5 ح32)، وأول ما يراه المستخدم يقول اسم المنتج.
 * ثابت 600ms ثم تلاشٍ 150 إلى شاشة الأدوار؛ تقليل الحركة: ثبات 300 بلا
 * تجمّع (الشعار كله ثابت أصلًا).
 */
import { useEffect, useState } from 'react';
import { Lockup } from '../motion/Lockup';
import './Splash.css';

const SPLASH_MS = 600;
const REDUCED_MS = 300;
const FADE_MS = 150;

export function Splash({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'hold' | 'fade'>('hold');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hold = reduced ? REDUCED_MS : SPLASH_MS;
    const t1 = window.setTimeout(() => setPhase('fade'), hold);
    const t2 = window.setTimeout(onDone, hold + FADE_MS);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      className={`sim-splash${phase === 'fade' ? ' sim-splash--fade' : ''}`}
      data-sim-splash={phase}
      role="img"
      aria-label="مايكرو"
    >
      <Lockup className="sim-splash__lockup" />
    </div>
  );
}
