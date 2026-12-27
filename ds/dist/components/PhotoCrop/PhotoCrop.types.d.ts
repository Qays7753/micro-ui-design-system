/**
 * PhotoCrop.types.ts — قص صورة المشروع والصورة الشخصية.
 * النموذج المعتمد: 6-help-photo-install (H03 مربعة، وH04 دائرة).
 */
import type { HTMLAttributes, Ref } from 'react';
/** `square`: صورة المشروع، باستدارة 22%. و`circle`: الصورة الشخصية. */
export type PhotoCropShape = 'square' | 'circle';
/**
 * موضع القص والتكبير، لا غير. المربع ببكسل الصورة الأصلية نفسها
 * (naturalWidth وnaturalHeight)، فلا يعتمد على مقاس الهاتف:
 * `drawImage(img, x, y, size, size, 0, 0, 512, 512)`.
 * الدائرة تعطي المربع الذي يحيط بها.
 */
export interface PhotoCropValue {
    /** بداية المربع من يسار الصورة. */
    x: number;
    /** بداية المربع من أعلى الصورة. */
    y: number;
    /** ضلع المربع. */
    size: number;
    /** التكبير، من 1 إلى 3. */
    zoom: number;
}
export interface PhotoCropProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'title'> {
    /** رابط الصورة أو `blob:`. */
    src: string;
    /** شكل الإطار. الافتراضي `square`. */
    shape?: PhotoCropShape;
    /** عنوان الشاشة: «صورة المشروع» أو «صورتك». */
    title: string;
    /** السطر تحت الصورة: «حرّك الصورة بإصبعك». */
    hint: string;
    /** اسم منطقة الصورة لقارئ الشاشة: «موضع الصورة». */
    stageLabel: string;
    /** اسم شريط التكبير: «تكبير الصورة». */
    zoomLabel: string;
    /** اسم زر الإغلاق: «إغلاق». */
    closeLabel: string;
    /** زر تغيير الصورة: «صورة أخرى». */
    changeText: string;
    /** زر الاستعمال: «استعملها». */
    confirmText: string;
    /** موضع البداية، إن فُتحت صورة قُصّت من قبل. يُقرأ عند تحميل الصورة. */
    initialValue?: Pick<PhotoCropValue, 'x' | 'y' | 'size' | 'zoom'>;
    /** التكبير عند الفتح، بلا موضع سابق. الافتراضي 1. */
    initialZoom?: number;
    /** يصل عند تحميل الصورة، ومع كل حركة أو تكبير. */
    onChange?: (value: PhotoCropValue) => void;
    /** زر «استعملها». لا يعمل قبل أن تُحمَّل الصورة. */
    onConfirm: (value: PhotoCropValue) => void;
    /** زر «صورة أخرى». */
    onChangePhoto: () => void;
    /** زر الإغلاق. */
    onClose: () => void;
    /** الصورة لم تُفتح. الرسالة من التطبيق. */
    onImageError?: () => void;
    /** React 19: المرجع خاصية، على الجذر. */
    ref?: Ref<HTMLElement>;
}
