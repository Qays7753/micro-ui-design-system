/**
 * Disclosure.tsx — the secondary-content expander (BATCH2-SPECS §1.26).
 *
 * - The header: a pressable `size.row-plain` row (a real button) with the
 *   row inline padding — the title `body-strong` in text-primary, the
 *   optional count `caption-strong` in text-secondary after 8, and the
 *   `expand` icon 20 in text-secondary at the end.
 * - The content renders directly under the header, riding its container's
 *   padding (no padding of its own), appearing with `motion.fade` — NO
 *   height animation (§1.26-5).
 * - Motion: the icon rotates 180° over `motion.quick`; reduced-motion
 *   stops the rotation (23.14) while the content fade stays (a fade is
 *   what reduced motion reduces everything TO).
 * - Screen reader (§1.26-7): the header is a real `button` with
 *   `aria-expanded` + `aria-controls`.
 * - Closed by default; `selected` (23.18 vocabulary) is the open state.
 */
import { useId } from 'react';
import { ExpandIcon } from '../../icons';
import type { DisclosureProps } from './Disclosure.types';
import './Disclosure.css';

export function Disclosure({
  label,
  caption,
  selected = false,
  onChange,
  children,
  className,
  id,
  style,
  ref,
  ...rest
}: DisclosureProps) {
  const contentId = useId();
  const classes = [
    'mds-disclosure',
    selected ? 'mds-disclosure--open' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    /* R3/7 (31/12/2026): صفّ في قائمة — داخل Surface density="list"
       (بطاقة الأسئلة المعتمدة: الأسئلة في بطاقة واحدة بينها خطوط
       شعرية) يرسم السطح الفواصل بين كل صفّين متجاورين بعلامة data-ds-row
       (قواعد Surface نفسها)، ولا يتغير شيء خارج القائمة. */
    <div ref={ref} id={id} style={style} className={classes} data-ds-check="disclosure" data-ds-row="" {...rest}>
      <button
        type="button"
        className="mds-disclosure-head"
        aria-expanded={selected}
        aria-controls={contentId}
        onClick={() => onChange?.(!selected)}
      >
        <span className="mds-disclosure-title mds-type-body-strong">{label}</span>
        {caption ? <span className="mds-disclosure-count">{caption}</span> : null}
        <span className="mds-disclosure-icon" aria-hidden="true">
          <ExpandIcon size={20} />
        </span>
      </button>
      {selected ? (
        <div className="mds-disclosure-content" id={contentId}>
          {children}
        </div>
      ) : null}
    </div>
  );
}
