/**
 * Toast — the bottom feedback bar (BRIEF 23.12, 23.17) and the top
 * notification card (micro-r4/1-notifications §6, batch 0.21.0).
 *
 * - Bottom (default): fixed above the bars at toast-offset; the timer is
 *   3000ms, or 5000ms with an action; it pauses while focus is inside the
 *   toast. Polite role=status. The app keeps ONE toast: rendering a new
 *   label replaces the old (23.12 «الجديد يحل محل القديم»).
 * - `placement="top"`† (§6): the white card dropping from the top for
 *   FIVE seconds — the 44 media, the sentence (two lines max) and the
 *   context line under it, NO buttons. The press opens its screen and
 *   the swipe up hides it: both ride the host's own handlers through
 *   the standard pass-throughs (the card itself stays a polite status).
 */
import { useEffect, useRef } from 'react';
import type { ToastProps } from './Toast.types';
import './Toast.css';

export function Toast({
  label,
  caption,
  media,
  trailing,
  placement = 'bottom',
  onDismiss,
  className,
  id,
  style,
  ref,
  ...rest
}: ToastProps) {
  const timer = useRef<number | null>(null);
  const remaining = useRef<number>(0);
  const startedAt = useRef<number>(0);
  // §6: the top card stays five seconds; the bottom bar 3000ms, or
  // 5000ms with «تراجع» (23.12).
  const duration = placement === 'top' ? 5000 : trailing ? 5000 : 3000;

  useEffect(() => {
    remaining.current = duration;
    startedAt.current = Date.now();
    timer.current = window.setTimeout(() => onDismiss?.(), duration);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [label, duration]);

  const pause = () => {
    if (!timer.current) return;
    window.clearTimeout(timer.current);
    timer.current = null;
    remaining.current -= Date.now() - startedAt.current;
  };

  const resume = () => {
    if (timer.current) return;
    startedAt.current = Date.now();
    timer.current = window.setTimeout(() => onDismiss?.(), Math.max(0, remaining.current));
  };

  const classes = [
    'mds-toast',
    placement === 'top' ? 'mds-toast--top' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      role="status"
      onFocus={pause}
      onBlur={resume}
      data-ds-check="toast"
      {...rest}
    >
      {media ? <span className="mds-toast-media">{media}</span> : null}
      {placement === 'top' ? (
        <span className="mds-toast-top-text">
          <span className="mds-toast-top-line">{label}</span>
          {/* §6: the context line UNDER the sentence — «المنتج أولاً ثم
              المكان أو الموعد». */}
          {caption ? <span className="mds-toast-caption">{caption}</span> : null}
        </span>
      ) : (
        <span className="mds-toast-text mds-clamp-2">{label}</span>
      )}
      {trailing ? <span className="mds-toast-action">{trailing}</span> : null}
    </div>
  );
}
