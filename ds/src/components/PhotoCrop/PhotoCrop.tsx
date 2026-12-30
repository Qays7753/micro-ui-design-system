/**
 * PhotoCrop.tsx — قص صورة المشروع (مربع 22%) والصورة الشخصية (دائرة).
 *
 * - الإطار ثابت، والصورة تتحرك تحته: بإصبع، وبإصبعين للتكبير، وبالشريط.
 * - من 1 إلى 3. الصورة تقف عند حافتها، فلا يظهر فراغ داخل الإطار.
 * - لوحة المفاتيح: الأسهم تحرّك 8، و+ و− يكبّران. والشريط `range` أصلي.
 * - يُرجع الموضع والتكبير فقط. لا يقص، ولا يرفع، ولا يحفظ.
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import { CloseGlyph, ImageGlyph } from './PhotoCrop.icons';
import {
  ZOOM_MAX,
  ZOOM_MIN,
  baseScale,
  clampView,
  fromValue,
  toValue,
  zoomAt,
} from './PhotoCrop.math';
import type { CropBox, CropView } from './PhotoCrop.math';
import type { PhotoCropProps } from './PhotoCrop.types';
import './PhotoCrop.css';

/** سهم واحد = 8 بكسل (size.photo-crop-move). */
const KEY_MOVE = 8;
/** + أو − = عُشر درجة. */
const KEY_ZOOM = 0.1;
const SLIDER_STEP = 0.01;

type Point = { x: number; y: number };

export function PhotoCrop({
  src,
  shape = 'square',
  title,
  hint,
  stageLabel,
  zoomLabel,
  closeLabel,
  changeText,
  confirmText,
  initialValue,
  initialZoom = ZOOM_MIN,
  onChange,
  onConfirm,
  onChangePhoto,
  onClose,
  onImageError,
  className,
  ref,
  ...rest
}: PhotoCropProps) {
  const titleId = useId();
  const hintId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const [box, setBox] = useState<CropBox | null>(null);
  const [view, setView] = useState<CropView>({ zoom: initialZoom, dx: 0, dy: 0 });
  const latest = useRef({ box, view, onChange });

  useLayoutEffect(() => {
    latest.current = { box, view, onChange };
  });

  /** كل تغيير يمر من هنا: يُقيَّد، ثم يُعرض، ثم يُبلَّغ. */
  const move = useCallback((change: (now: CropView) => CropView) => {
    const now = latest.current;
    if (!now.box) return;
    const next = clampView(change(now.view), now.box);
    if (next.zoom === now.view.zoom && next.dx === now.view.dx && next.dy === now.view.dy) return;
    now.view = next;
    setView(next);
    now.onChange?.(toValue(next, now.box));
  }, []);

  const readBox = useCallback((): CropBox | null => {
    const image = imageRef.current;
    const stage = stageRef.current;
    const frame = frameRef.current;
    if (!image?.naturalWidth || !stage?.clientWidth || !frame?.offsetWidth) return null;
    return {
      naturalWidth: image.naturalWidth,
      naturalHeight: image.naturalHeight,
      stage: stage.clientWidth,
      frame: frame.offsetWidth,
    };
  }, []);

  const start = () => {
    const nextBox = readBox();
    if (!nextBox) return;
    const nextView = initialValue
      ? fromValue(initialValue, nextBox)
      : clampView({ zoom: initialZoom, dx: 0, dy: 0 }, nextBox);
    latest.current.box = nextBox;
    latest.current.view = nextView;
    setBox(nextBox);
    setView(nextView);
    onChange?.(toValue(nextView, nextBox));
  };

  // تغيّر عرض الشاشة: يبقى المقصوص نفسه تحت الإطار.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => {
      const now = latest.current;
      const nextBox = readBox();
      if (!now.box || !nextBox) return;
      if (nextBox.stage === now.box.stage && nextBox.frame === now.box.frame) return;
      const nextView = fromValue(toValue(now.view, now.box), nextBox);
      now.box = nextBox;
      now.view = nextView;
      setBox(nextBox);
      setView(nextView);
      now.onChange?.(toValue(nextView, nextBox));
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [readBox]);

  /** النقطة من وسط الإطار. */
  const pointOf = (event: PointerEvent<HTMLDivElement>): Point => {
    const area = event.currentTarget.getBoundingClientRect();
    return {
      x: event.clientX - area.left - area.width / 2,
      y: event.clientY - area.top - area.height / 2,
    };
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (pointers.current.size >= 2 || (event.pointerType === 'mouse' && event.button !== 0)) return;
    pointers.current.set(event.pointerId, pointOf(event));
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const before = pointers.current.get(event.pointerId);
    if (!before) return;
    const after = pointOf(event);
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
    pointers.current.set(event.pointerId, after);
    if (!other) {
      move((now) => ({ ...now, dx: now.dx + after.x - before.x, dy: now.dy + after.y - before.y }));
      return;
    }
    // إصبعان: التكبير بالمسافة بينهما، حول وسطهما، والصورة تتبع الوسط.
    const gapBefore = Math.hypot(before.x - other.x, before.y - other.y);
    const gapAfter = Math.hypot(after.x - other.x, after.y - other.y);
    const middle = { x: (before.x + other.x) / 2, y: (before.y + other.y) / 2 };
    move((now) => {
      const zoomed = gapBefore > 0 ? zoomAt(now, (now.zoom * gapAfter) / gapBefore, middle.x, middle.y) : now;
      return {
        ...zoomed,
        dx: zoomed.dx + (after.x - before.x) / 2,
        dy: zoomed.dy + (after.y - before.y) / 2,
      };
    });
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
  };

  const setZoom = (zoom: number) => move((now) => zoomAt(now, zoom, 0, 0));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, [number, number]> = {
      ArrowLeft: [-KEY_MOVE, 0],
      ArrowRight: [KEY_MOVE, 0],
      ArrowUp: [0, -KEY_MOVE],
      ArrowDown: [0, KEY_MOVE],
    };
    const step = steps[event.key];
    if (step) move((now) => ({ ...now, dx: now.dx + step[0], dy: now.dy + step[1] }));
    else if (event.key === '+' || event.key === '=') setZoom(view.zoom + KEY_ZOOM);
    else if (event.key === '-' || event.key === '−') setZoom(view.zoom - KEY_ZOOM);
    else return;
    event.preventDefault();
  };

  const imageStyle: CSSProperties = box
    ? {
        inlineSize: box.naturalWidth * baseScale(box),
        // البند 253 (13.20): التمركز بلا جهة فيزيائية — حافة بداية الصورة على
        // وسط المسرح (inset-inline-start: 50% في CSS) وهامش بداية سالب بنصف
        // عرضها المعروف هنا، فوسطها على الوسط في الاتجاهين، والتحويل
        // يبدأ من dy وحده (dx في الموضع لا في التحويل).
        marginInlineStart: (-box.naturalWidth * baseScale(box)) / 2,
        transform: `translate(${view.dx}px, calc(-50% + ${view.dy}px)) scale(${view.zoom})`,
      }
    : { visibility: 'hidden' };

  return (
    <section
      {...rest}
      ref={ref}
      className={['mds-photo-crop', `mds-photo-crop--${shape}`, className].filter(Boolean).join(' ')}
      aria-labelledby={titleId}
    >
      <header className="mds-photo-crop-header">
        <button type="button" className="mds-photo-crop-close" aria-label={closeLabel} onClick={onClose}>
          <CloseGlyph className="mds-photo-crop-close-icon" />
        </button>
        <h1 id={titleId} className="mds-photo-crop-title">
          {title}
        </h1>
      </header>
      <div
        ref={stageRef}
        className="mds-photo-crop-stage"
        role="application"
        tabIndex={0}
        aria-label={stageLabel}
        aria-describedby={hintId}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onLostPointerCapture={onPointerEnd}
        onKeyDown={onKeyDown}
      >
        <img
          key={src}
          ref={imageRef}
          className="mds-photo-crop-image"
          src={src}
          alt=""
          draggable={false}
          style={imageStyle}
          onLoad={start}
          onError={() => {
            latest.current.box = null;
            setBox(null);
            onImageError?.();
          }}
        />
        <span ref={frameRef} className="mds-photo-crop-frame" />
      </div>
      <p id={hintId} className="mds-photo-crop-hint">
        {hint}
      </p>
      <div className="mds-photo-crop-zoom">
        <ImageGlyph className="mds-photo-crop-zoom-small" />
        <input
          className="mds-photo-crop-slider"
          type="range"
          min={ZOOM_MIN}
          max={ZOOM_MAX}
          step={SLIDER_STEP}
          value={view.zoom}
          disabled={!box}
          aria-label={zoomLabel}
          aria-valuetext={`${view.zoom.toFixed(1)}×`}
          onChange={(event) => setZoom(Number(event.target.value))}
        />
        <ImageGlyph className="mds-photo-crop-zoom-large" />
      </div>
      <div className="mds-photo-crop-actions">
        <button type="button" className="mds-photo-crop-button mds-photo-crop-button--quiet" onClick={onChangePhoto}>
          {changeText}
        </button>
        <button
          type="button"
          className="mds-photo-crop-button mds-photo-crop-button--main"
          disabled={!box}
          onClick={() => {
            if (box) onConfirm(toValue(view, box));
          }}
        >
          {confirmText}
        </button>
      </div>
    </section>
  );
}
