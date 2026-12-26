/** PhotoCrop.math.ts — حساب الموضع وحده، بلا واجهة. كل طول ببكسل الشاشة. */
import type { PhotoCropValue } from './PhotoCrop.types';

export const ZOOM_MIN = 1;
export const ZOOM_MAX = 3;

/** ما نعرفه عن الصورة والشاشة. */
export interface CropBox {
  /** عرض الصورة الأصلي وارتفاعها. */
  naturalWidth: number;
  naturalHeight: number;
  /** عرض منطقة الصورة على الشاشة. */
  stage: number;
  /** ضلع الإطار على الشاشة. */
  frame: number;
}

/** التكبير، وإزاحة وسط الصورة عن وسط الإطار. */
export interface CropView {
  zoom: number;
  dx: number;
  dy: number;
}

const between = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/** كم بكسل شاشة لكل بكسل من الصورة عند التكبير 1: بعرض الشاشة،
 *  ولو كانت عريضة قصيرة تكبر حتى تغطي الإطار. */
export function baseScale(box: CropBox): number {
  return Math.max(box.stage / box.naturalWidth, box.frame / box.naturalWidth, box.frame / box.naturalHeight);
}

/** الصورة تقف عند حافتها: لا فراغ داخل الإطار أبداً. */
export function clampView(view: CropView, box: CropBox): CropView {
  const zoom = between(view.zoom, ZOOM_MIN, ZOOM_MAX);
  const scale = baseScale(box) * zoom;
  const maxX = Math.max(0, (box.naturalWidth * scale - box.frame) / 2);
  const maxY = Math.max(0, (box.naturalHeight * scale - box.frame) / 2);
  return { zoom, dx: between(view.dx, -maxX, maxX), dy: between(view.dy, -maxY, maxY) };
}

/** تكبير حول نقطة: ما تحتها يبقى تحتها. `px` و`py` من وسط الإطار. */
export function zoomAt(view: CropView, zoom: number, px: number, py: number): CropView {
  const next = between(zoom, ZOOM_MIN, ZOOM_MAX);
  const ratio = next / view.zoom;
  return { zoom: next, dx: px - (px - view.dx) * ratio, dy: py - (py - view.dy) * ratio };
}

export function toValue(view: CropView, box: CropBox): PhotoCropValue {
  const scale = baseScale(box) * view.zoom;
  const size = Math.min(box.frame / scale, box.naturalWidth, box.naturalHeight);
  return {
    x: between(box.naturalWidth / 2 - view.dx / scale - size / 2, 0, box.naturalWidth - size),
    y: between(box.naturalHeight / 2 - view.dy / scale - size / 2, 0, box.naturalHeight - size),
    size,
    zoom: view.zoom,
  };
}

export function fromValue(value: PhotoCropValue, box: CropBox): CropView {
  const zoom = between(value.zoom, ZOOM_MIN, ZOOM_MAX);
  const scale = baseScale(box) * zoom;
  return clampView(
    {
      zoom,
      dx: (box.naturalWidth / 2 - value.x - value.size / 2) * scale,
      dy: (box.naturalHeight / 2 - value.y - value.size / 2) * scale,
    },
    box,
  );
}
