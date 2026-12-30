/**
 * EmptyState — the empty state surface (BRIEF 23.7 as amended by addendum
 * 1.7 ت9 and K6 of DESIGN-STANDARD-4.0 / owner Decision 48).
 *
 * K6 (ت6): the ghost rows are gone (ت9) AND the state carries Micro's
 * mark — the object's icon inside a `size.empty-mark` circle of
 * brand-signal-tint. First element, START-aligned (ت9: centering is a
 * template tell), aria-hidden (the sentence is the information), no
 * motion (M2), and it counts as ONE terracotta position (T5).
 * The ONE body sentence stays text-primary (the content here), then
 * `layout.empty-state-gap`, then AT MOST one secondary action (و-1
 * item 14). Content ≤ 280 wide (size.empty-state-content-max).
 */
import type { EmptyStateProps } from './EmptyState.types';
import './EmptyState.css';

export function EmptyState({
  label,
  icon,
  heading,
  art,
  trailing,
  className,
  id,
  style,
  ref,
  ...rest
}: EmptyStateProps) {
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-empty-state', art ? 'mds-empty-state--art' : '', className].filter(Boolean).join(' ')}
      data-ds-check="empty-state"
      {...rest}
    >
      {art ? <div className="mds-empty-state-art">{art}</div> : null}
      {heading ? <h2 className="mds-empty-state-heading mds-type-title-card">{heading}</h2> : null}
      {icon && !art ? (
        <span className="mds-empty-state-mark mds-mark-circle" aria-hidden="true" data-ds-check="empty-mark">
          {icon}
        </span>
      ) : null}
      <p className="mds-empty-state-sentence">{label}</p>
      {trailing ? <div className="mds-empty-state-action">{trailing}</div> : null}
    </div>
  );
}
