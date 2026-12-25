/**
 * PhotoCrop.tsx — قص صورة المشروع/الصورة الشخصية (micro-r3-2/6
 * §2، H03/H04 — القرار 89).
 *
 * الإطار ثابت (مربع 22% أو دائرة؛ 296، وعلى 320: العرض−48)
 * والصورة تتحرك تحته: سحب بإصبع (pointer events)، وتكبير 1..3
 * بالشريط (أزرار − + ومسار)، ولوحة المفاتيح: الأسهم تحرّك 8
 * (size.photo-crop-move) و+ و− تكبّر. الإزاحة مقيدة (clamp)
 * فلا يظهر فراغ داخل الإطار أبدًا — تقف الصورة عند حافتها.
 * المكوّن يعطي موضع القص (onChange: {x,y,scale}) ولا يقص
 * ولا يرفع — التطبيق يقص ويرفع (المواصفة §4: PhotoCrop†
 * تركيب جديد في التطبيق؛ المكتبة ترسم الإطار والشريط).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import type { PhotoCropProps, PhotoCropValue } from './PhotoCrop.types';
import './PhotoCrop.css';

const SCALE_MIN = 1;
const SCALE_MAX = 3;

/** القيد: أقصى إزاحة بحيث تغطي الصورةُ الإطارَ كاملًا (لا فراغ).
 *  x بوحدات «نسبة من ضلع الإطار»: النصف الظاهر من الصورة عند
 *  تكبير s هو 0.5s من ضلع الإطار، فأقصى إزاحة مركز = 0.5(s−1). */
function clampXY(x: number, y: number, scale: number): { x: number; y: number } {
  const lim = (scale - 1) / 2;
  const cl = (v: number) => Math.min(lim, Math.max(-lim, v));
  return { x: cl(x), y: cl(y) };
}

function clampScale(s: number): number {
  return Math.min(SCALE_MAX, Math.max(SCALE_MIN, s));
}

export function PhotoCrop({
  shape = 'square',
  label,
  src,
  alt,
  value,
  onChange,
  ref,
  ...rest
}: PhotoCropProps) {
  // الحالة الداخلية تُستعمل حين لا يُمرر value (uncontrolled)
  const [internal, setInternal] = useState<PhotoCropValue>({ x: 0, y: 0, scale: 1 });
  const v = value ?? internal;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ id: number; lastX: number; lastY: number } | null>(null);

  const commit = useCallback(
    (next: PhotoCropValue) => {
      const fixed = { ...clampXY(next.x, next.y, next.scale), scale: clampScale(next.scale) };
      if (!value) setInternal(fixed);
      onChange?.(fixed);
    },
    [onChange, value],
  );

  // السحب بإصبع: الصورة تتحرك تحت الإطار الثابت
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragRef.current = { id: e.pointerId, lastX: e.clientX, lastY: e.clientY };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const unit = rect.width || 1;
    commit({
      ...v,
      x: v.x - (e.clientX - d.lastX) / unit,
      y: v.y - (e.clientY - d.lastY) / unit,
    });
    d.lastX = e.clientX;
    d.lastY = e.clientY;
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.id === e.pointerId) dragRef.current = null;
  };

  // لوحة المفاتيح (§2): الأسهم تحرّك 8 (بوحدة الإطار)، و+ و− للتكبير
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 8 / (stageRef.current?.getBoundingClientRect().width || 296);
    if (e.key === 'ArrowUp') { commit({ ...v, y: v.y - step }); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { commit({ ...v, y: v.y + step }); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { commit({ ...v, x: v.x + step }); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { commit({ ...v, x: v.x - step }); e.preventDefault(); }
    else if (e.key === '+' || e.key === '=') { commit({ ...v, scale: v.scale + 0.1 }); e.preventDefault(); }
    else if (e.key === '-') { commit({ ...v, scale: v.scale - 0.1 }); e.preventDefault(); }
  };

  // حفظ CSS: تُستعمل في إعادة الرسم فقط (لا state إضافي)
  useEffect(() => () => { dragRef.current = null; }, []);

  return (
    <div
      ref={ref}
      className={`mds-photo-crop mds-photo-crop--${shape}`}
      {...rest}
    >
      <div
        ref={stageRef}
        className="mds-photo-crop__stage"
        role="application"
        aria-label={`${label} · ${t('photo.crop.hint')}`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <img
          className="mds-photo-crop__photo"
          src={src}
          alt={alt}
          draggable={false}
          style={{
            /* الإزاحة بنِسَب من ضلع المسرح (الوحدة = ضلع الإطار) —
               نسب الصورة نفسها لا تصلح لأن أبعادها مستقلة. */
            transform: `translate(${(-v.x * 100).toFixed(3)}cqw, ${(-v.y * 100).toFixed(3)}cqh) scale(${v.scale.toFixed(3)})`,
          }}
        />
        <span className="mds-photo-crop__frame" aria-hidden="true" />
      </div>
      <div className="mds-photo-crop__zoom">
        <button
          type="button"
          aria-label={t('photo.crop.zoomOut')}
          onClick={() => commit({ ...v, scale: v.scale - 0.2 })}
        >
          −
        </button>
        <span
          className="mds-photo-crop__track"
          role="slider"
          aria-label={t('photo.crop.zoom')}
          aria-valuemin={SCALE_MIN}
          aria-valuemax={SCALE_MAX}
          aria-valuenow={Number(v.scale.toFixed(2))}
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <span
            className="mds-photo-crop__track-fill"
            style={{ inlineSize: `${((v.scale - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100}%` }}
          />
        </span>
        <button
          type="button"
          aria-label={t('photo.crop.zoomIn')}
          onClick={() => commit({ ...v, scale: v.scale + 0.2 })}
        >
          +
        </button>
      </div>
    </div>
  );
}
