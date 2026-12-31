/**
 * SplitView.tsx — MICRO-ADMIN: list and open item, side by side.
 *
 * The list keeps its scroll place while items change. The detail returns to
 * its top with every new item, and its content is announced by its label.
 */
import { useEffect, useLayoutEffect, useRef } from 'react';
import { keyPlace } from '../../lib/key-place';
import type { SplitViewProps } from './SplitView.types';
import './SplitView.css';

export function SplitView({
  list,
  listLabel,
  detail,
  detailLabel,
  detailKey,
  open,
  onNext,
  onPrevious,
  className,
  ref,
  ...rest
}: SplitViewProps) {
  const detailRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (detailRef.current) detailRef.current.scrollTop = 0;
  }, [detailKey]);

  useEffect(() => {
    if (!onNext && !onPrevious) return undefined;
    const onKey = (e: KeyboardEvent) => {
      const place = keyPlace(e);
      const move = place === 'KeyJ' ? onNext : place === 'KeyK' ? onPrevious : undefined;
      if (!move) return;
      e.preventDefault();
      move();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onNext, onPrevious]);

  return (
    <div
      ref={ref}
      className={['mds-split-view', open ? 'mds-split-view--open' : '', className].filter(Boolean).join(' ')}
      data-ds-check="split-view"
      {...rest}
    >
      <section className="mds-split-view-list" aria-label={listLabel}>{list}</section>
      <section className="mds-split-view-detail" aria-label={detailLabel} ref={detailRef}>{detail}</section>
    </div>
  );
}
