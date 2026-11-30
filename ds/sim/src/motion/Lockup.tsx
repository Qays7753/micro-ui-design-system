/**
 * motion/Lockup.tsx — الشعار العربي الكامل «مايكرو» (ملحق الحركة 1.1 §1):
 * الملف الرئيسي `micro-lockup-arabic-master.svg` **كما هو حرفيًا** (مسارات
 * بلا أي تعديل — نسخة بايت-بايت من `assets/brand/.../master/`) داخل SVG
 * مضمَّن، بمقاس عرض `size.splash-lockup` 240 (فالصندوق 240×75).
 *
 * الهندسة (ملحق 1.1 §1.1 — محسوبة من الملف نفسه بك = 240÷1440 = 0.16667،
 * وتحققت آليًا من التحويلات `lockup-ar` و`ar-symbol-position` و
 * `ar-lettering-position`):
 *  - `ar-symbol-position` داخل الصندوق: (177.37، 17.36، 42.35، 42.35)
 *    ومركزه من مركز الصندوق (+78.55، +1.04).
 *  - `ar-lettering-position`: (20.28، 15.28، 144.59، 46.52)
 *    ومركزه (−27.43، +1.04).
 *
 * التحريك (1.1 §1.3): على مجموعتي الموضع وحدهما —
 *  - `ar-lettering-position`: شفافية فقط (خروج الاسم بلا حركة — ممنوع
 *    تحريك حروف `wordmark-ar` منفصلة، وممنوع تكبير الاسم أو تصغيره).
 *  - `ar-symbol-position`: الطيران (transform يُستبدل من الأداة — التكوين
 *    يعيد إنتاج تحويل الملف الأصلي `translate(945 52) scale(1.270833)`
 *    ثم الهدف نفسه بنظام إحداثيات المجموعة).
 *  - `module-*` داخل الرمز: الانفصال والالتئام على الوحدات بترتيب الملف
 *    (القسم 6 من ملحق 1.0) — CSS يعيد إنتاج دوران كل وحدة عن (96،96)
 *    مع إزاحة محلية (‎−Y بعد الدوران = خارجيًا دائمًا، أسلوب `.ds-m`).
 *
 * عند النقل: ينتقل الملف والملف المستخرج منه إلى `ds/src/motion/assets/`
 * (أو `ds/src/components/AskButton/` بحسب قرار النقل) كما هما.
 */

import { useMemo } from 'react';
// الملف الرئيسي كما هو — Vite ?raw يعيد النص بايت-بايت.
import lockupSvg from './micro-lockup-arabic-master.svg?raw';

/** ملحق 1.1 §1.1 — هندسة الصندوق 240×75 وعناصره داخله. */
export const LOCKUP_GEOMETRY = {
  /** صندوق الشعار (العرض × الارتفاع). */
  box: { w: 240, h: 75 },
  /** `ar-symbol-position` داخل الصندوق (x، y، الحجم — مربع). */
  symbol: { x: 177.37, y: 17.36, size: 42.35 },
  /** `ar-lettering-position` داخل الصندوق. */
  name: { x: 20.28, y: 15.28, w: 144.59, h: 46.52 },
} as const;

export function Lockup({ className, id }: { className?: string; id?: string }) {
  // dangerouslySetInnerHTML على العنصر الغلاف فقط: المحتوى نص الملف نفسه —
  // React لا يعيد بناء عناصر SVG الداخلية فلا يلمس مسارًا ولا صفة.
  const html = useMemo(() => ({ __html: lockupSvg }), []);
  return (
    <div
      id={id}
      className={className ? `sim-lockup ${className}` : 'sim-lockup'}
      data-sim-lockup=""
      aria-hidden="true"
      dangerouslySetInnerHTML={html}
    />
  );
}
