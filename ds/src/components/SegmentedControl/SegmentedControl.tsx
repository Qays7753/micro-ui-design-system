/**
 * SegmentedControl — the 2–4 segment switcher (BRIEF 9.1).
 *
 * - 48 high on a `track` background with a full radius and 4 padding; the
 *   selected segment is white with a 1px surface-edge border and NO shadow
 *   (9.1: المحدد أبيض بحد 1px بلا ظل); its label is label-strong, the rest
 *   label (14/20).
 * - Every segment's ACTUAL touch region rides size.touch-min over the
 *   track's own 4-block padding (the ::before hit box — the owner's
 *   "judge by the actual region" ruling) while the drawn pill stays 40;
 *   every label is ONE line (long options ellipsize — the one-line contract).
 * - Every segment is ≥ 72 wide and they share the width equally when the
 *   control fills its container (23.20); 4 segments maximum.
 * - MICRO-ADMIN-C: `layout="content"` sizes the control to its words from
 *   breakpoint.laptop-min up; below it nothing changes.
 * - Selection is not color alone: the selected label is bold (label-strong)
 *   and the segment's aria-pressed/aria-checked state is announced (23.2).
 * - Press: surface-pressed background on the segment (23.2), no scale, no
 *   ripple; the press cancels when the pointer moves more than 8px
 *   (lib/use-press). Focus ring 2px brand-text offset 2, :focus-visible only.
 * - The control is an element group: role="group" with an aria-label; the
 *   selected segment is marked aria-pressed="true" on its button.
 * - It renders real buttons; the app owns the selection state (BRIEF 11).
 * - Item 272 (design-kit/8-edit-movement V02): `shape="rounded"` — the
 *   edit-movement switch: a rounded-rectangle track (radius.md) and segment
 *   (radius.segment-rounded), the segment size.segmented-compact (44) high.
 */
import { usePress } from '../../lib/use-press';
import type { SegmentOption } from './SegmentedControl.types';
import type { SegmentedControlProps } from './SegmentedControl.types';
import './SegmentedControl.css';

export function SegmentedControl({
  leading,
  value,
  onChange,
  disabled = false,
  equal = false,
  shape = 'pill',
  layout = 'fill',
  label,
  className,
  id,
  style,
  ref,
  ...rest
}: SegmentedControlProps) {
  // MANAGE §3.8 (criterion 2): the control REFUSES more than 4 segments —
  // a warning in development, and only the first four ever render.
  let shown = leading;
  if (leading.length > 4) {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console -- the spec's own dev warning (§3.8 ق2)
      console.warn('SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio.');
    }
    shown = leading.slice(0, 4);
  }
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-segmented',
        equal ? 'mds-segmented--equal' : '',
        /* البند 272: الشكل المستطيل المدوّر (نموذج V08 ‏.sg). */
        shape === 'rounded' ? 'mds-segmented--rounded' : '',
        layout === 'content' ? 'mds-segmented--content' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="group"
      aria-label={label}
      data-ds-check="segmented-control"
      {...rest}
    >
      {shown.map((segment) => (
        <Segment
          key={segment.value}
          segment={segment}
          selected={segment.value === value}
          disabled={disabled || segment.disabled === true}
          onChange={onChange}
          content={layout === 'content'}
        />
      ))}
    </div>
  );
}

/** One segment button: the selected look (white, 1px border, no shadow) + press. */
function Segment({
  segment,
  selected,
  disabled,
  onChange,
  content,
}: {
  segment: SegmentOption;
  selected: boolean;
  disabled: boolean;
  onChange: (value: string) => void;
  /** بعرض كلامه: الاسم يحجز عرضه بالخط العريض (SegmentedControl.css). */
  content: boolean;
}) {
  const { isPressed, pressProps } = usePress({ onPress: () => onChange(segment.value), disabled });
  const classes = [
    'mds-segmented-segment',
    selected ? 'mds-segmented-segment--selected' : '',
    isPressed ? 'mds-segmented-segment--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      data-ds-check="segmented-control"
      type="button"
      className={classes}
      aria-pressed={selected === true}
      disabled={disabled}
      // The closure round (the owner's standing ruling — judge by the ACTUAL
      // touch region): the drawn pill stays 40 while an out-of-flow ::before
      // hit box rides the full size.touch-min over the track's own 4-block
      // padding (the sm Button's أ17/#23 idiom, 23.3). The BOX stays under
      // the floor, so the documented exemption marker stays.
      data-ds-exempt={disabled ? undefined : ''}
      {...pressProps}
    >
      {segment.leading ? <span className="mds-segmented-segment-icon" aria-hidden="true">{segment.leading}</span> : null}
      <span className="mds-segmented-segment-label" data-label={content ? segment.label : undefined}>{segment.label}</span>
    </button>
  );
}
