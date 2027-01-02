/**
 * ResultLine — the result count with the sort choice, and the «لا نتائج»
 * card (MICRO-R7 3/10-search §2, `component.css`; MICRO-MARKET-2.0 §2.4).
 *
 * - Over a result list: the count sentence («5 إعلانات») in body with the
 *   button weight, and — when the app passes a sort — the sort choice
 *   (its name in brand-text, the button weight, a chevron 16) at the row's
 *   end. The row is touch-min (48) high and announces politely
 *   (role=status). It replaces the big title «5 إعلانات» and the space
 *   around it (market §2.4).
 * - «لا نتائج»: the count says so, and the card under the row says what
 *   to do — the title, the reason sentence, one action (10-search:
 *   «بطاقة تقول ماذا تفعل»). The card is the row's next sibling, so a
 *   screen that used to draw the two apart keeps its order and spacing.
 * - The shapes are the approved package's CSS verbatim
 *   (`.mds-result-line`, `.mds-result-sort`, `.mds-result-none`), moved
 *   from the simulator's sim.css into the library (ROUND-FIX §9). The
 *   delivery screens keep their own copies until delivery is redesigned.
 */
import { usePress } from '../../lib/use-press';
import { ChevronDownIcon } from '../../icons';
import type { ResultLineProps } from './ResultLine.types';
import './ResultLine.css';

export function ResultLine({
  count,
  sort,
  onSort,
  clearLabel,
  onClearAll,
  none,
  className,
  id,
  style,
  ref,
  ...rest
}: ResultLineProps) {
  const sortPress = usePress({ onPress: onSort });
  const clearPress = usePress({ onPress: onClearAll });
  const sortClasses = ['mds-result-sort', sortPress.isPressed ? 'mds-result-sort--pressed' : '']
    .filter(Boolean)
    .join(' ');
  const clearClasses = ['mds-result-clear', clearPress.isPressed ? 'mds-result-clear--pressed' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div
        ref={ref}
        id={id}
        style={style}
        className={['mds-result-line', className].filter(Boolean).join(' ')}
        role="status"
        aria-live="polite"
        data-ds-check="result-line"
        {...rest}
      >
        <b className="mds-type-body">{count}</b>
        {clearLabel && onClearAll ? (
          <button type="button" className={clearClasses} data-ds-check="result-clear" {...clearPress.pressProps}>
            {clearLabel}
          </button>
        ) : null}
        {sort ? (
          /* ف1: pressProps first — the caller's own handlers, if any, win. */
          <button type="button" className={sortClasses} data-ds-check="result-sort" {...sortPress.pressProps}>
            {sort}
            <ChevronDownIcon size={16} />
          </button>
        ) : null}
      </div>
      {none ? (
        <div className="mds-result-none" data-ds-check="result-none">
          <h2 className="mds-type-title-card">{none.heading}</h2>
          {none.label ? <p>{none.label}</p> : null}
          {none.trailing ?? null}
        </div>
      ) : null}
    </>
  );
}
