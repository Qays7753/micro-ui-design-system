/**
 * PhotoCrop.types.ts — قص صورة المشروع/الصورة الشخصية
 * (micro-r3-2/6-help-photo-install §2، H03/H04 — القرار 89).
 *
 * شاشة قص على brand-anchor: الإطار ثابت (مربع باستدارة 22%
 * لصورة المشروع، أو دائرة للصورة الشخصية؛ 296، وعلى 320:
 * العرض−48) والصورة تتحرك تحته — بالإصبع، وبإصبعين للتكبير،
 * أو بالشريط، من 1 إلى 3. لا فراغ داخل الإطار أبدًا (تقف
 * الصورة عند حافتها)، وخارجه مغطى بbrand-anchor ‏78%.
 * لوحة المفاتيح: الأسهم تحرّك 8 (`size.photo-crop-move`)
 * و«+» و«−» للتكبير.
 *
 * المكتبة ترسم الإطار والشريط وتعطي موضع القص؛ التطبيق
 * يقص ويرفع (لا قص ولا رفع هنا — † القسم 4 من المواصفة).
 */
import type { HTMLAttributes, Ref } from 'react';
/** شكل الإطار: مربع 22% (صورة المشروع) أو دائرة (صورتك). */
export type PhotoCropShape = 'square' | 'circle';
/** موضع القص الذي يعطيه المكوّن للتطبيق (نِسَب 0..1). */
export interface PhotoCropValue {
    /** إزاحة مركز النافذة عن مركز الصورة (نسبة من عرض/ارتفاع الإطار) — RTL-safe. */
    x: number;
    y: number;
    /** التكبير 1..3 (1 = الإطار يملؤه الطول الأدنى من الصورة). */
    scale: number;
}
export interface PhotoCropProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> {
    /** الشكل: مربع 22% (مشروع) أو دائرة (شخصي) — الافتراضي square. */
    shape?: PhotoCropShape;
    /** عنوان لقارئ الشاشة («قص صورة المشروع»). */
    label: string;
    /** رابط الصورة (أو data-URI) — تُعرض تحت الإطار وتتحرك وحدها. */
    src: string;
    /** الوصف البديل للصورة نفسها («صورة غلاف الورشة»). */
    alt: string;
    /** القيمة المتحكم بها (متحكم بها أو داخلية — دائمًا تُعطى عند التغيير). */
    value?: PhotoCropValue;
    /** يتغير موضع القص — بالإصبع أو الشريط أو الأسهم. */
    onChange?: (value: PhotoCropValue) => void;
    /** React 19 ref-as-prop على الجذر. */
    ref?: Ref<HTMLDivElement>;
}
