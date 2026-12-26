/**
 * Toast — the bottom feedback bar (BRIEF 23.12, 23.17).
 *
 * Fixed above the bars at toast-offset; the timer is 3000ms, or 5000ms
 * with an action; it pauses while focus is inside the toast. Polite
 * role=status. The app keeps ONE toast: rendering a new label replaces
 * the old (23.12 «الجديد يحل محل القديم»).
 *
 * micro-r4/1-notifications §6 (دفعة 0.21.0) — the top notification
 * card — moved to its OWN component `NotificationBanner`
 * (micro-r5/2-notifications-search، القرار 91: النسخ أولاً); the
 * `top` placement was deleted from here with it, together with its
 * `caption` and `media` slots.
 */
import { useEffect, useRef } from 'react';
import type { ToastProps } from './Toast.types';
import './Toast.css';

export function Toast({
  label,
  trailing,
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
  // 3000ms, or 5000ms with «تراجع» (23.12).
  const duration = trailing ? 5000 : 3000;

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

  const classes = ['mds-toast', className].filter(Boolean).join(' ');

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
      <span className="mds-toast-text mds-clamp-2">{label}</span>
      {trailing ? <span className="mds-toast-action">{trailing}</span> : null}
    </div>
  );
}
