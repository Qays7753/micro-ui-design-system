/**
 * StartArt.tsx — لوحة رسم البداية (micro-final/2-start §11.1/11.3).
 *
 * لوحة بعرض الشاشة تستقبل الرسم كما هو (يصغر كاملًا بلا قص)،
 * ووصفًا واحدًا قصيرًا لقارئ الشاشة (11.4)، وpaused (نافذة
 * Google مفتوحة أو التطبيق في الخلفية — 11.3). الحركة دورة
 * هادئة تتوقف مع paused ومع «تقليل الحركة» — والرسم الثابت
 * باقٍ دائمًا. ارتفاعات اللوحة من نوعها (welcome ‏500 وband
 * ‏236، وقيم القصيرة تحت 700 من r3-2/7).
 */
import type { StartArtProps } from './StartArt.types';
import './StartArt.css';

export function StartArt({
  variant = 'band',
  art,
  label,
  paused = false,
  ref,
  ...rest
}: StartArtProps) {
  return (
    <div
      ref={ref}
      className={`mds-start-art mds-start-art--${variant}`}
      data-paused={paused ? 'true' : 'false'}
      {...rest}
    >
      <span className="mds-start-art-frame mds-art-fill" role="img" aria-label={label}>
        {art}
      </span>
    </div>
  );
}
