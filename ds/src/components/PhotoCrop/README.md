# PhotoCrop — قص الصورة

الحالة: مسودة (micro-final/2-start §11.1 — منقول حرفياً من MICRO-HELP-PHOTO-INSTALL.html)

شاشة قص صورة المشروع أو الصورة الشخصية: الصورة تحت إطار مربع أو دائري،
تُحرَّك بالإصبع وتُكبَّر بشريط التكبير الأصلي (أو بلوحة المفاتيح)، ثم «استعملها». المكوّن لا يرفع شيئاً —
يعطي الموضع والتكبير للمضيف.

- `src` الصورة، و`shape` بين `square` و`circle`، ونصوص العنوان والتلميح
  والأزرار كلها خصائص.
- `onChange(value)` مع كل تحريك، و`onConfirm(value)` بالضغطة على «استعملها»
  (الموضع ببكسل الصورة الأصلية: `x` و`y` و`size` و`zoom`).
- `onChangePhoto` و`onClose` و`onImageError`؛ و`initialValue` و`initialZoom`
  لبدء القص من موضع محفوظ.

```tsx
import { PhotoCrop } from '@micro/ds';

<PhotoCrop src={url} shape="square" title="صورة المشروع" hint="حرّك الصورة بإصبعك حتى تستقيم"
  stageLabel="موضع الصورة" zoomLabel="تكبير الصورة" closeLabel="إغلاق" changeText="صورة أخرى" confirmText="استعملها"
  onChange={setValue} onConfirm={save} onChangePhoto={pick} onClose={close} />
```
