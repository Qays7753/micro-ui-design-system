/**
 * NeedsYou — بطاقة «يحتاجك» الواحدة في كل الشاشات (MICRO-R7، النقطة 5).
 * الأهم أولاً ومعه زره، ثم صفّان من النقطة 06. الترتيب والجمل من المضيف.
 */
import { Button } from '../Button/index';
import { ForwardIcon } from '../../icons';
import { SlideName } from '../SlideName/index';
import { IsolatedText } from '../../lib/isolate';
import type { NeedsYouProps } from './NeedsYou.types';
import './NeedsYou.css';

/** الأول، ثم اثنان. */
const SHOWN = 3;

export function NeedsYou({ items, dots = false, label, className, ref, ...rest }: NeedsYouProps) {
  const [first, ...others] = items.slice(0, SHOWN);
  if (first === undefined) return null;
  if (dots) {
    /* 4-dashboard §4.2 (ROUND-FIX د4): the dashboard's attention rows — a dot,
       the title and its line, a caret; three at most, no button (the row opens). */
    return (
      <div
        ref={ref}
        className={['mds-surface', 'mds-needs-you', 'mds-needs-you--dots', className].filter(Boolean).join(' ')}
        data-ds-check="needs-you"
        {...rest}
      >
        {label ? <h2 className="mds-needs-you-title mds-type-body-strong">{label}</h2> : null}
        <ul className="mds-needs-you-rows">
          {items.slice(0, SHOWN).map((item) => (
            <li key={item.id} className="mds-needs-you-row-item">
              <button type="button" className="mds-needs-you-row" onClick={item.onPress}>
                <i
                  className={['mds-needs-you-dot', item.urgent ? 'mds-needs-you-dot--urgent' : ''].filter(Boolean).join(' ')}
                  aria-hidden="true"
                />
                <span className="mds-needs-you-row-text">
                  <span className="mds-needs-you-row-title mds-type-body-strong">{item.sentence}</span>
                  {item.reason ? (
                    <span className="mds-needs-you-row-line mds-type-caption">
                      {typeof item.reason === 'string' ? IsolatedText({ text: item.reason }) : item.reason}
                    </span>
                  ) : null}
                </span>
                {/* The row caret: the library's icon scale has no 18 (the
                    approved picture's size), so the ObjectRow caret's 16. */}
                <span className="mds-needs-you-row-caret" aria-hidden="true">
                  <ForwardIcon size={16} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <div
      ref={ref}
      className={['mds-surface', 'mds-needs-you', className].filter(Boolean).join(' ')}
      data-ds-check="needs-you"
      {...rest}
    >
      <div className="mds-needs-you-first">
        <span className={`mds-row-circle mds-row-circle--${first.tone ?? 'neutral'}`} aria-hidden="true">
          {first.icon}
        </span>
        <div className="mds-needs-you-text">
          <h3 className="mds-needs-you-sentence mds-type-title-card">{first.sentence}</h3>
          {first.reason ? (
            /* البند 300 (check 21): a STRING reason isolates its date/time runs
               («ينتهي اليوم 8:27 م»، «6:00») like every ObjectRow caption; a
               NODE reason passes through untouched (the host's own markup). */
            <p className={`mds-needs-you-reason${first.urgent ? ' mds-needs-you-reason--urgent' : ''}`}>
              {typeof first.reason === 'string' ? IsolatedText({ text: first.reason }) : first.reason}
            </p>
          ) : null}
        </div>
        <Button variant="primary" className="mds-needs-you-action" onPress={first.action.onPress}>
          {first.action.label}
        </Button>
      </div>
      {others.map((item) => (
        <button key={item.id} type="button" className="mds-object-row mds-object-row--circle" data-ds-row="" onClick={item.onPress}>
          <span className={`mds-row-circle mds-row-circle--${item.tone ?? 'neutral'}`} aria-hidden="true">
            {item.icon}
          </span>
          <span className="mds-object-row-text">
            <span className="mds-object-row-title mds-type-body-strong">
              <SlideName>{item.sentence}</SlideName>
            </span>
            {item.reason ? (
              <span className="mds-object-row-caption mds-type-caption">
                {typeof item.reason === 'string' ? IsolatedText({ text: item.reason }) : item.reason}
              </span>
            ) : null}
          </span>
          {item.value !== undefined ? (
            <span className="mds-object-row-end">
              <span className="mds-object-row-value mds-type-amount-row">{item.value}</span>
              {item.status ? (
                <span className="mds-object-row-time mds-object-row-time--waiting mds-type-caption">{item.status}</span>
              ) : null}
            </span>
          ) : (
            <span className="mds-needs-you-arrow" aria-hidden="true">
              <ForwardIcon size={16} />
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
