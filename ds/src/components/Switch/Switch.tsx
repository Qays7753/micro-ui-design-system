/**
 * Switch.tsx — زر التشغيل والإطفاء (design-kit/1-toggle — القرار 91:
 * النسخ أولاً).
 *
 * - مسار 52×32 كامل الاستدارة: متوقف بحدّ رمادي فوق السطح، ومشغّل
 *   ممتلئ بالبترولي. الكرة 24 تبدأ صغيرة (16 بصرياً) ورمادية عند
 *   البداية، وتنتهي بيضاء كبيرة وفيها ✓ (مقروء بلا ألوان من موضعها).
 * - الضغط يكبّر الكرة تحت الإصبع ويغيّر خلفية المسار للحظة الضغطة.
 * - ينتظر الحفظ: الكرة واقفة وفيها دولاب يدور (والحفظ يجري فعلاً —
 *   النموذج لا يعطّل الزر أثناء الانتظار).
 * - المعطّل رمادي كله، والمشغّل المعطّل رمادي بمقبض أبيض و✓ باهت.
 * - المدخل الحقيقي role="switch" مخفي بصرياً، والملصق الجذري هو منطقة
 *   اللمس — بلا جافاسكربت يعمل النموذج بهذا العقد نفسه (input:checked
 *   + المسار).
 */
import type { SwitchProps } from './Switch.types';
import './Switch.css';

export function Switch({
  selected = false,
  busy = false,
  disabled = false,
  onChange,
  switchLabel,
  className,
  id,
  style,
  ref,
  ...rest
}: SwitchProps) {
  const classes = ['mds-switch', busy ? 'mds-switch--busy' : '', className].filter(Boolean).join(' ');

  return (
    <label
      ref={ref}
      id={id}
      style={style}
      className={classes}
      data-ds-check="switch"
      {...rest}
    >
      <input
        type="checkbox"
        role="switch"
        className="mds-switch-input mds-sr-input"
        checked={selected}
        disabled={disabled}
        aria-checked={selected}
        aria-label={switchLabel}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="mds-switch-track" aria-hidden="true">
        <span className="mds-switch-thumb">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 256 256" focusable="false">
            <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" />
          </svg>
        </span>
      </span>
    </label>
  );
}
