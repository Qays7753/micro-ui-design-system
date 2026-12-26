/**
 * MicroLogoWrite.tsx — الجواب يُكتب: خط رفيع يمر من اليمين إلى اليسار
 * والكلام يظهر وراءه. النص كامل في الصفحة من البداية (قارئ الشاشة
 * يقرؤه، والمكان محجوز فلا يتحرك شيء)، والكشف قصّ للرسم وحده.
 *
 * المعتمد سطران. إن كان الجواب أطول، يظهر ما بعد السطر الثاني معاً عند
 * نهايته، فلا ينتظر المستخدم.
 */
import { useLayoutEffect, useRef } from 'react';
import { createClock, createWriter, useReduced } from '../../lib/micro-logo';
import type { MicroLogoWriteProps } from './MicroLogo.types';
import './MicroLogo.css';

export function MicroLogoWrite({ play, children, onEnd, paused = false, reduced, at, rate = 1, className }: MicroLogoWriteProps) {
  const calm = useReduced(reduced);
  const box = useRef<HTMLSpanElement | null>(null);
  const pen = useRef<HTMLSpanElement | null>(null);
  const live = useRef({ onEnd, rate });
  const time = useRef(0);

  useLayoutEffect(() => {
    live.current = { onEnd, rate };
  });

  // بداية جديدة كل مرة يصير فيها play صحيحاً.
  useLayoutEffect(() => {
    time.current = 0;
  }, [play]);

  useLayoutEffect(() => {
    if (!box.current || !pen.current) return undefined;
    const w = createWriter(box.current, pen.current);
    if (!play) {
      w.hide();
      return undefined;
    }
    if (calm) {
      w.show();
      live.current.onEnd?.();
      return undefined;
    }
    w.measure();
    w.draw(at ?? time.current);
    if (at !== undefined || paused) return undefined;
    const clock = createClock((dt) => {
      if (time.current >= w.end()) return false;
      time.current += dt * live.current.rate;
      w.draw(time.current);
      if (time.current < w.end()) return true;
      live.current.onEnd?.();
      return false;
    });
    clock.start();
    return clock.stop;
  }, [play, paused, calm, at]);

  return (
    <span className={['mds-micro-logo-write', className].filter(Boolean).join(' ')}>
      <span ref={box} className="mds-micro-logo-write-text">
        {children}
      </span>
      <span ref={pen} className="mds-micro-logo-write-line" aria-hidden="true" />
    </span>
  );
}
