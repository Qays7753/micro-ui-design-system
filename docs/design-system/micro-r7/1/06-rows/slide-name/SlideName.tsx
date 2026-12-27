/**
 * SlideName — الاسم الأساسي في أي صف: سطر واحد دائماً (MICRO-R7، النقطة 6).
 * إن اتسع له السطر فهو نص عادي ساكن. وإن كان أطول، خفّ طرفه ومشى ببطء إلى
 * آخره ثم رجع. الحركة كلها في lib/slide-name، والمقاس واللون من الصف نفسه.
 */
import { useEffect, useRef } from 'react';
import { observeSlideName } from '../../lib/slide-name';
import type { SlideNameProps } from './SlideName.types';
import './SlideName.css';

export function SlideName({ children, className, ...rest }: SlideNameProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => (ref.current ? observeSlideName(ref.current) : undefined), []);
  return (
    <span
      ref={ref}
      className={['mds-slide-name', className].filter(Boolean).join(' ')}
      data-ds-check="slide-name"
      {...rest}
    >
      <span className="mds-slide-name-text">{children}</span>
    </span>
  );
}
