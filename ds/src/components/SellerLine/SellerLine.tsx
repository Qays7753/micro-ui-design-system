/**
 * SellerLine — the market's seller line (MICRO-MARKET-2.0 §1.6, S03).
 *
 * - For a supplier who has not posted a listing yet: one band with
 *   «تبيع بالجملة؟» over «أضف إعلانك، ويصلك أصحاب المشاريع» and a
 *   forward caret at its end. It leaves after the first listing, or when
 *   the user closes it — the app decides whether to render it (§1.6).
 * - Measured on the approved model at 360 (design-kit/13-market `.sl`):
 *   296 wide (the page's own padding), brand-selected-bg, radius 16,
 *   padding 12/16, min-height 64 (the model's content makes it 68: two
 *   lines of 24 and 20 inside the 12 padding), 12 above it; the title
 *   16/24 weight 600, the line 13/20 in text-secondary; the caret in
 *   text-secondary.
 * - The caret: the model draws it 18; the icon scale (size.icon) carries
 *   14, 16, 20, 22, 24 and 28 — 16, as the simulator drew it.
 * - Press: the model's `button:active` scale (0.97 = motion.press-scale
 *   tile) through usePress.
 */
import { t } from '../../i18n/ar';
import { usePress } from '../../lib/use-press';
import { ForwardIcon } from '../../icons';
import type { SellerLineProps } from './SellerLine.types';
import './SellerLine.css';

export function SellerLine({ onPress, className, id, style, ref, ...rest }: SellerLineProps) {
  const { isPressed, pressProps } = usePress({ onPress });
  const classes = ['mds-seller-line', isPressed ? 'mds-seller-line--pressed' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    /* ف1: pressProps BEFORE rest — the caller's own onClick (if any) wins
       over the hook's keyboard fallback (one press, one call). */
    <button
      ref={ref}
      id={id}
      style={style}
      data-ds-check="seller-line"
      {...pressProps}
      {...rest}
      type="button"
      className={classes}
    >
      <span className="mds-seller-line-text">
        <b className="mds-seller-line-title">{t('sellerLine.title')}</b>
        <small className="mds-seller-line-body">{t('sellerLine.body')}</small>
      </span>
      <ForwardIcon size={16} className="mds-seller-line-arrow" />
    </button>
  );
}
