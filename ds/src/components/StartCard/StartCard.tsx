/**
 * StartCard.tsx — بطاقتا البداية (micro-final/2-start §11.1، القرار 87).
 *
 * زر واحد بشكلين: choice لخيارات «ماذا تريد؟» (J05) — صف: رسم 60،
 * الاسم title-card، سطر label، ومربع 24 عند النهاية يُرسم دائمًا
 * ويمتلئ بعلامة عند الاختيار (المختار: brand-selected-bg وحد 2
 * brand-text). وtile لبلاطات «من أين تحب أن تبدأ؟» (J07) — عمود:
 * الرسم أعلى والنص أسفل، أدنى 172. البطاقة كلها تُضغط (زر واحد)،
 * وقارئ الشاشة يسمع الاسم والسطر وحالة الاختيار معًا.
 */
import { SelectedIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { usePress } from '../../lib/use-press';
import type { StartCardProps } from './StartCard.types';
import './StartCard.css';

export function StartCard({
  variant = 'choice',
  label,
  line,
  art,
  selected = false,
  ref,
  type = 'button',
  onPress,
  ...rest
}: StartCardProps) {
  /* البطاقة كلها تُضغط — use-press كما Tile (23.2): الضغط
     الفعلي على onPress لا onClick، بمفاتيح لوحة الأوامر
     مجانًا عبر الزر الأصلي. */
  const { isPressed, pressProps } = usePress({ onPress });
  const cls = [
    'mds-start-card',
    `mds-start-card--${variant}`,
    selected ? 'mds-start-card--selected' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      ref={ref}
      type={type}
      className={cls + (isPressed ? ' mds-start-card--pressed' : '')}
      aria-pressed={variant === 'choice' ? selected : undefined}
      aria-label={variant === 'choice' && selected ? t('startCard.selectedSr', { label }) : undefined}
      {...pressProps}
      {...rest}
    >
      <span className={`mds-start-card-art mds-start-card-art--${variant}${variant === 'tile' ? ' mds-art-fill' : ''}`} aria-hidden="true">
        {art}
      </span>
      <span className="mds-start-card-text">
        <span className="mds-start-card-label mds-type-title-card">{label}</span>
        <span className="mds-start-card-line">{line}</span>
      </span>
      {variant === 'choice' ? (
        <span className="mds-start-card-mark" aria-hidden="true">
          <SelectedIcon />
        </span>
      ) : null}
    </button>
  );
}
