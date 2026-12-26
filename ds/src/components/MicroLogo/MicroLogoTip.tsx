/**
 * MicroLogoTip.tsx — البطاقة تحت زر «اسأل»، في أول يومين.
 * أي ضغطة على الشاشة تخفيها، والضغطة تصل إلى هدفها كاملة.
 * زينة لقارئ الشاشة: اسم الزر يقول ما هو.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getToken } from '../../tokens/tokens';
import { useReduced } from '../../lib/micro-logo';
import type { MicroLogoTipProps } from './MicroLogo.types';
import './MicroLogo.css';

const APPEAR_AT = getToken('motion.brand.logo.tip.appear-at-ms');
const APPEAR = getToken('motion.brand.logo.tip.appear-ms');
const LEAVE = getToken('motion.brand.logo.tip.leave-ms');
const STAY = getToken('motion.brand.logo.tip.stay-ms');

export function MicroLogoTip({ open, anchor, title, children, onDismiss, reduced, at }: MicroLogoTipProps) {
  const calm = useReduced(reduced);
  const box = useRef<HTMLSpanElement | null>(null);
  const close = useRef(onDismiss);
  const [phase, setPhase] = useState<'off' | 'in' | 'out'>(open ? 'in' : 'off');
  const [was, setWas] = useState(open);
  if (was !== open) {
    setWas(open);
    setPhase(open ? 'in' : phase === 'in' ? 'out' : 'off');
  }

  useEffect(() => {
    close.current = onDismiss;
  });

  // المكان: تحت الشعار، وسهمها على مركزه، وداخل حافتي الشاشة.
  useLayoutEffect(() => {
    const el = box.current;
    const mark = anchor.current;
    const parent = el?.offsetParent ?? document.documentElement;
    if (!el || !mark) return;
    const m = mark.getBoundingClientRect();
    const p = parent.getBoundingClientRect();
    const gap = getToken('space')[3];
    const center = m.left - p.left + m.width / 2;
    const left = Math.max(gap, Math.min(m.left - p.left, p.width - gap - el.offsetWidth));
    el.style.left = `${left}px`;
    el.style.top = `${m.bottom - p.top + gap}px`;
    el.style.setProperty('--mds-micro-logo-tip-point', `${center - left}px`);
  }, [phase, anchor]);

  useEffect(() => {
    if (phase !== 'in' || at !== undefined) return undefined;
    const shown = calm ? 0 : APPEAR_AT;
    const leave = (): void => close.current();
    let armed = false;
    const arm = window.setTimeout(() => {
      armed = true;
    }, shown);
    const end = window.setTimeout(leave, shown + STAY);
    const onDown = (): void => {
      if (armed) leave();
    };
    window.addEventListener('pointerdown', onDown, true);
    window.addEventListener('keydown', onDown, true);
    return () => {
      window.clearTimeout(arm);
      window.clearTimeout(end);
      window.removeEventListener('pointerdown', onDown, true);
      window.removeEventListener('keydown', onDown, true);
    };
  }, [phase, calm, at]);

  useEffect(() => {
    if (phase !== 'out') return undefined;
    const id = window.setTimeout(() => setPhase('off'), LEAVE);
    return () => window.clearTimeout(id);
  }, [phase]);

  if (phase === 'off') return null;
  return (
    <span
      ref={box}
      aria-hidden="true"
      className={['mds-micro-logo-tip', `mds-micro-logo-tip--${phase}`, calm ? 'mds-micro-logo-tip--calm' : ''].filter(Boolean).join(' ')}
      style={at === undefined ? undefined : pinned(at, calm)}
    >
      <span className="mds-micro-logo-tip-title">{title}</span>
      {children}
    </span>
  );
}

function pinned(at: number, calm: boolean): React.CSSProperties {
  return { animationPlayState: 'paused', animationDelay: `${(calm ? 0 : APPEAR_AT) - Math.min(at, APPEAR_AT + APPEAR)}ms` };
}
