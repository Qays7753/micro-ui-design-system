/**
 * PhotoCropScreen — قص الصورة (MICRO-HELP-PHOTO-INSTALL-1.0 §2 —
 * H03/H04، خلف PANEL_NEXT_READY): شاشة كاملة على brand-anchor بلا
 * شريط ولا تبويبات — صورة المشروع مربعة (استدارة 22%) وصورتك دائرة،
 * والقص نفسه من مكتبة ds (PhotoCrop: الإطار والشريط واللمس والتكبير
 * 1–3)، والتطبيق يقص ويحفظ: الصورة تُحفظ في المحاكاة وحدها (512×512
 * في تعديلات الإعدادات — لا رفع ولا شبكة).
 */
import { PhotoCrop } from '@micro/ds';
import { useRef, useState } from 'react';
import { useSimDispatch } from '../../state/store';
import type { PhotoCropValue } from '@micro/ds';

export type CropTarget = 'project' | 'person';

export function PhotoCropScreen({ target }: { target: CropTarget }) {
  const dispatch = useSimDispatch();
  const [src, setSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const valueRef = useRef<PhotoCropValue | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const isProject = target === 'project';
  const title = isProject ? 'صورة المشروع' : 'صورتك';

  const pick = (file: File | null | undefined) => {
    setError(null);
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      const probe = new Image();
      probe.onload = () => {
        /* §2: صورة أصغر من 256 — «الصورة صغيرة. اختر أوضح منها.» */
        if (probe.width < 256 || probe.height < 256) {
          setError('الصورة صغيرة. اختر أوضح منها.');
          return;
        }
        setSrc(url);
      };
      probe.src = url;
    };
    reader.readAsDataURL(file);
  };

  /* القص: 512×512 من موضع الإطار والتكبير (canvas محلي — لا شبكة). */
  const confirm = () => {
    const v = valueRef.current;
    const img = imgRef.current;
    if (!v || !img || !src) return;
    const natural = Math.min(img.naturalWidth, img.naturalHeight);
    const side = natural / v.size;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, v.x - side / 2, v.y - side / 2, side, side, 0, 0, 512, 512);
    const out = canvas.toDataURL('image/png');
    /* §2 (أمر المالك 27/12/2026): الصورة تبقى بعد إعادة الفتح —
        شريحة photos المحفوظة (settings/apply وحده عابر في ui). */
    dispatch({ type: 'photos/set', target, dataUrl: out });
    dispatch({ type: 'ui/back' });
  };

  return (
    <div className="sim-screen sim-photocrop" data-sim-screen-body={isProject ? 'cropProject' : 'cropPerson'}>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="sim-photocrop__input"
        onChange={(e) => pick(e.target.files?.[0])}
      />
      {src ? (
        /* المكوّن يرسم الشاشة كلها: الرأس والإطار والشريط والزرين
            (H03/H04 حرفياً) — المربع لل والدائرة للشخص. */
        <>
          <img ref={imgRef} src={src} alt="" className="sim-photocrop__source" onLoad={() => { fileRef.current?.blur(); }} />
          <PhotoCrop
            src={src}
            shape={isProject ? 'square' : 'circle'}
            title={title}
            hint="حرّك الصورة بإصبعك"
            stageLabel="موضع الصورة"
            zoomLabel="تكبير الصورة"
            closeLabel="إغلاق"
            changeText="صورة أخرى"
            confirmText="استعملها"
            initialZoom={1.25}
            onChange={(v) => { valueRef.current = v; }}
            onConfirm={confirm}
            onChangePhoto={() => { setSrc(null); setError(null); fileRef.current?.click(); }}
            onClose={() => dispatch({ type: 'ui/back' })}
          />
        </>
      ) : (
        <div className="sim-photocrop__pick">
          <p className="sim-photocrop__pick-title">{title}</p>
          {error ? <p className="sim-photocrop__pick-error">{error}</p> : null}
          <button type="button" className="sim-photocrop__pick-btn" onClick={() => fileRef.current?.click()}>
            اختر صورة
          </button>
          <button type="button" className="sim-photocrop__pick-cancel" onClick={() => dispatch({ type: 'ui/back' })}>
            رجوع
          </button>
        </div>
      )}
    </div>
  );
}
