/**
 * Section — the titled group of surfaces (BRIEF 9.2, 23.24(16)).
 *
 * - Header: `title-section` title, then the count `caption-strong` in
 *   text-secondary 8 away, and at the line's end «الكل» `label-strong` in
 *   brand-text with the forward icon. All three share ONE baseline
 *   (align-items: baseline). The «الكل» is a 48 touch zone. The count is
 *   NEUTRAL by default (ر-05/ف-ت6, DIAGNOSIS-PHONE #19); the waiting tone
 *   is opt-in via countTone for the «يحتاجك» composition only.
 * - «الكل» never renders for an empty section (owner decision
 *   2026-11-25): a "see everything" link with nothing to see is noise.
 * - القرار 79 (MICRO-POLISH-R2 §1): `action` — the header's END
 *   action («حوّل» with its icon 20) replaces «الكل» while passed,
 *   riding the same anatomy (label-strong brand-text, 48 zone).
 * - Spacing: header → surface 12 (layout.section-title-to-surface);
 *   section → section 32 (layout.section-to-section) applied by the
 *   consuming screen's vertical rhythm via the --mds-space-block token.
 */
import { usePress } from '../../lib/use-press';
import { ForwardIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { IsolatedText } from '../../lib/isolate';
import { amountComparable, useValueSwap } from '../../motion/use-value-swap';
import type { SectionAction, SectionProps } from './Section.types';
import './Section.css';

export function Section({
  label,
  caption,
  countTone = 'neutral',
  onPress,
  action,
  children,
  className,
  id,
  style,
  ref,
  ...rest
}: SectionProps) {
  const empty = children === undefined || children === null;
  /* القرار 79: the ACTION replaces «الكل» while passed — its own
   * press fires, and the end slot reads the action's label/icon. */
  const endAction: SectionAction | undefined = action;
  const { isPressed, pressProps } = usePress({ onPress: () => (endAction ? endAction.onPress() : onPress?.()), disabled: empty });
  // Owner decision 2026-11-25: no «الكل» for an empty section.
  const showSeeAll = endAction !== undefined || (!empty && onPress !== undefined);
  // ح17 (A10, the addendum §5-ب — «مجاميع العناوين المثبتة»): the sticky
  // header's total swaps on a real change after the first paint; the old
  // count fades out and the new one slides in (never a count-up).
  const captionSwap = useValueSwap<number | string | undefined>(amountComparable(caption), {
    raw: caption,
  });
  const classes = ['mds-section', className].filter(Boolean).join(' ');

  return (
    <section ref={ref} id={id} style={style} className={classes} data-ds-check="section" {...rest}>
      <header className="mds-section-header">
        <h2 className="mds-section-title mds-type-title-section">
          {/* R3 (check 21): the label («27/11» — a calendar day header,
              decision 36) — its date digits ride the shared LTR
              isolation like the rest of the row components. */}
          {IsolatedText({ text: label })}
        </h2>
        {caption !== undefined ? (
          <span
            className={['mds-section-count', countTone === 'waiting' ? 'mds-section-count--waiting' : '', captionSwap.n !== null ? 'mds-value-swap' : '']
              .filter(Boolean)
              .join(' ')}
            {...captionSwap.attrs}
          >
            {captionSwap.n !== null ? (
              <span className="mds-value-swap-old" key={`o${captionSwap.n}`}>
                {captionSwap.from ?? caption}
              </span>
            ) : null}
            <span className="mds-value-swap-new" key={`n${captionSwap.n ?? 0}`}>
              {caption}
            </span>
            {captionSwap.n !== null ? <span className="mds-value-swap-flash" key={`f${captionSwap.n}`} /> : null}
          </span>
        ) : null}
        {showSeeAll ? (
          <button
            type="button"
            className={['mds-section-see-all', isPressed ? 'mds-section-see-all--pressed' : '']
              .filter(Boolean)
              .join(' ')}
            // 23.24(16): «الكل» منطقة لمس 48 — the 48 zone is the button's
            // own min-height; exempt from the 48-floor check like every
            // other header control.
            data-ds-exempt=""
            {...pressProps}
          >
            <span className="mds-section-see-all-label">{endAction ? endAction.label : t('button.all')}</span>
            <span className="mds-section-see-all-icon">{endAction?.icon ?? <ForwardIcon size={16} />}</span>
          </button>
        ) : null}
      </header>
      {children}
    </section>
  );
}
