/**
 * AskPoints — نقاط الرأي في «اسأل مايكرو» (ASK-2، البند 3).
 *
 * السبب والاستشارة والأفكار شكل واحد: عنوان قصير، ورقمه، وجملته، وزر
 * اختياري. بلا أرقام ترتيب ولا إطار: خط شعري فوق كل نقطة، فتبقى جزءاً من
 * الكلام. `ObjectRow` لا يكفي: عنوانه سطر واحد يُقص، ولا مكان فيه لجملة
 * من سطرين ولا لزر تحتها.
 */
import { IsolatedText } from '../../lib/isolate';
import type { AskPointsProps } from './AskPoints.types';
import './AskPoints.css';

/** ASK-2، النوعان 6 و10: نقطتان أو ثلاث. */
const MAX_POINTS = 3;

export function AskPoints({ label, items, layout = 'points', className, ref, ...rest }: AskPointsProps) {
  if (items.length === 0) return null;
  return (
    <ul
      ref={ref}
      className={['mds-ask-points', layout === 'list' ? 'mds-ask-points--list' : '', className].filter(Boolean).join(' ')}
      aria-label={label}
      data-ds-check="ask-points"
      {...rest}
    >
      {(layout === 'list' ? items : items.slice(0, MAX_POINTS)).map((point) => (
        <li key={point.label} className="mds-ask-point">
          <span className="mds-ask-point-head">
            <span className="mds-ask-point-label mds-type-body-strong"><IsolatedText text={point.label} /></span>
            {point.value ? <span className="mds-ask-point-value">{point.value}</span> : null}
          </span>
          {/* R3 (check 21 / DIAGNOSIS 300): a STRING caption's date («منذ 12/12/2026») rides the shared LTR isolation like the label; a node caption (Money inside a sentence) renders composed, as before. */}
          {point.caption ? (
            <span className="mds-ask-point-caption mds-type-body">
              {typeof point.caption === 'string' ? <IsolatedText text={point.caption} /> : point.caption}
            </span>
          ) : null}
          {point.action ? (
            <button type="button" className="mds-ask-point-action mds-type-label-strong" onClick={point.action.onPress}>
              {point.action.label}
              {layout === 'list' ? <>{' '}<span className="mds-visually-hidden">{point.label}</span></> : null}
            </button>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
