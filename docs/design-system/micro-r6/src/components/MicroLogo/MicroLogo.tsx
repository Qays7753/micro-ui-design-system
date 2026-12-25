/**
 * MicroLogo.tsx — شعار مايكرو في كل الأماكن: الرمز وحده، أو الرمز والاسم.
 *
 * - motion يختار الحركة. تغييره يكمل من الشكل الحالي بلا قفزة، و'none'
 *   ينهي أي حركة بسلاسة. وكل نهاية هي الشعار كما في ملفه حرفاً بحرف.
 * - from: الرمز ينتقل من مكان سابق إلى مكانه هنا، فوق الصفحة.
 * - to (مع open-*): فتح التطبيق. انظر MicroLogoOpening.tsx.
 * - لا يمسك اللمس أبداً: الضغط يصل إلى الزر الذي يحمله.
 * - لا صوت ولا شبكة ولا تخزين: المستوى والمواعيد من التطبيق.
 */
import { useLayoutEffect, useRef } from 'react';
import { getToken } from '../../tokens/tokens';
import {
  LOCKUP,
  LockupArt,
  SymbolSvg,
  createPlayer,
  symbolInLockup,
  useReduced,
  type MicroLogoOpeningMotion,
  type MicroLogoSymbolMotion,
  type Player,
} from '../../lib/micro-logo';
import type { MicroLogoProps } from './MicroLogo.types';
import { MicroLogoOpening } from './MicroLogoOpening';
import './MicroLogo.css';

const isOpening = (motion: string): motion is MicroLogoOpeningMotion => motion.startsWith('open-');

export function MicroLogo({ shape = 'symbol', motion = 'none', size, to, reduced, ...rest }: MicroLogoProps) {
  const calm = useReduced(reduced);
  if (to !== undefined) {
    return (
      <MicroLogoOpening
        motion={isOpening(motion) ? motion : 'none'}
        size={size ?? getToken('size.splash-lockup')}
        to={to}
        reduced={calm}
        {...rest}
      />
    );
  }
  return (
    <MicroLogoMark
      shape={shape}
      motion={isOpening(motion) ? 'none' : motion}
      size={size ?? (shape === 'lockup' ? getToken('size.splash-lockup') : getToken('size.ask-button'))}
      reduced={calm}
      {...rest}
    />
  );
}

type MarkProps = Omit<MicroLogoProps, 'to' | 'motion' | 'size' | 'reduced'> &
  Record<'motion', MicroLogoSymbolMotion> & Record<'size', number> & Record<'reduced', boolean>;

function MicroLogoMark({
  shape,
  motion,
  size,
  from,
  run,
  paused = false,
  level = 0,
  unread = false,
  onEnd,
  reduced,
  at,
  rate = 1,
  label,
  className,
  ref,
}: MarkProps) {
  const root = useRef<HTMLSpanElement | null>(null);
  const player = useRef<Player | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const svg = el?.querySelector<SVGSVGElement>('.mds-micro-logo-symbol');
    if (!el || !svg) return undefined;
    const p = createPlayer(el, svg);
    player.current = p;
    return () => {
      p.destroy();
      player.current = null;
    };
  }, [shape, unread]);

  // في كل رسم: المشغّل يقارن بنفسه ولا يبدأ إلا إن تغيرت الحركة أو run.
  useLayoutEffect(() => {
    player.current?.update({ motion, run, from, paused, level, reduced, at, rate, onEnd });
  });

  const lockup = shape === 'lockup';
  const height = lockup ? (size * LOCKUP.height) / LOCKUP.width : size;
  return (
    <span
      ref={(node) => {
        root.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={['mds-micro-logo', lockup ? 'mds-micro-logo--lockup' : '', className].filter(Boolean).join(' ')}
      style={{ width: size, height }}
      data-motion={motion}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {lockup ? (
        <LockupArt width={size}>
          <SymbolSvg size={symbolInLockup(size).box} unread={unread} />
        </LockupArt>
      ) : (
        <SymbolSvg size={size} unread={unread} />
      )}
    </span>
  );
}
