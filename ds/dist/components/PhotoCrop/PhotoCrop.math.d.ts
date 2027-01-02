/** PhotoCrop.math.ts — حساب الموضع وحده، بلا واجهة. كل طول ببكسل الشاشة. */
import type { PhotoCropValue } from './PhotoCrop.types';
export declare const ZOOM_MIN = 1;
export declare const ZOOM_MAX = 3;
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
/** كم بكسل شاشة لكل بكسل من الصورة عند التكبير 1: بعرض الشاشة،
 *  ولو كانت عريضة قصيرة تكبر حتى تغطي الإطار. */
export declare function baseScale(box: CropBox): number;
/** الصورة تقف عند حافتها: لا فراغ داخل الإطار أبداً. */
export declare function clampView(view: CropView, box: CropBox): CropView;
/** تكبير حول نقطة: ما تحتها يبقى تحتها. `px` و`py` من وسط الإطار. */
export declare function zoomAt(view: CropView, zoom: number, px: number, py: number): CropView;
export declare function toValue(view: CropView, box: CropBox): PhotoCropValue;
export declare function fromValue(value: PhotoCropValue, box: CropBox): CropView;
