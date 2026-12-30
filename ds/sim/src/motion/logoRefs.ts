/**
 * motion/logoRefs.ts — مراجع الشعار المشتركة في المحاكاة (MICRO-R6 §4):
 * مرجع واحد لكل حامل شعار، تلتقطه كل أماكن الربط من مكان واحد:
 *
 * - `askMarkRef`: جذر MicroLogo داخل AskButton في الشريط (parts.tsx
 *   وSearchNext.tsx يمررانه بmarkRef) — مرساة البطاقة `<MicroLogoTip>`،
 *   ومنطلق رحلة start/arm من الزر إلى وسط المحادثة، ومقصد العودة عند
 *   الإغلاق (returnFrom/returnRun).
 * - `guestMarkRef`: جذر شعار الزائر في GuestShell — هدف الفتح في رحلة
 *   الزائر (الشريط بلا «اسأل» — القرار 35).
 *
 * مرجعان على مستوى الوحدة: نسخة واحدة من التطبيق في المتصفح (نمط سلاح
 * voice.ts نفسه — قيمة معلنة بين ملفات المحاكاة).
 *
 * ── هدف الفتح الحي (جولة MICRO-R8، الوكيل الأول، البند 2) ──────────
 * `LogoGate` أخ `<main>` في الشجرة، فتأثيره (__begin__ في محرك الفتح)
 * يقرأ المرجع في طور التخطيط قبل أن تركّبه React على شعار الشريط: الهدف
 * قرأ فراغاً، فلا إخفاء لشعار الشريط أثناء الطيران ولا تسجيل له —
 * والشعار الساكن (BarLogo) للسائق والمورد والمراجع لا يحمل مرجعاً أصلاً
 * فلم يجد الفتح هدفه قط. هنا `current` يُقرأ من الشجرة نفسها في كل مرة
 * يُسأل (لا مرة واحدة): عنصر شعار الشريط حاضر منذ أول إطار — فالفتح
 * يخفيه حتى الهبوط ويستقر فيه كما صُمم في محرك الفتح (opening.ts)، بلا
 * أي تعديل على الحركة ولا على المكتبة.
 */
import { createRef } from 'react';
import type { RefObject } from 'react';

/** جذر MicroLogo داخل AskButton (زر «اسأل» في الشريط). */
export const askMarkRef = createRef<HTMLSpanElement>();

/** جذر شعار الزائر في GuestShell (شريط الزائر). */
export const guestMarkRef = createRef<HTMLSpanElement>();

/** مرجع حي: `current` يُحسب من الشجرة في كل قراءة (للقراءة وحدها — لا
 *  يُركَّب كref على عنصر). */
function liveMark(pick: () => Element | null): RefObject<Element | null> {
  return {
    get current(): Element | null {
      if (typeof document === 'undefined') return null;
      return pick();
    },
  };
}

/** هدف الفتح لشعار الشريط في أدوار المالك والسائق والمورد والمراجع:
 *  رمز زر «اسأل» (ContextBarShell أو شريط البحث)، وإلا الشعار الساكن
 *  BarLogo. */
export const askMarkLive: RefObject<Element | null> = liveMark(
  () =>
    document.querySelector('.mds-ask-button .mds-micro-logo') ??
    document.querySelector('.sim-bar-logo .mds-micro-logo'),
);

/** هدف الفتح في رحلة الزائر: شعار GuestShell، وإلا ما أمسكه guestMarkRef
 *  (شعار صفحة بحث الزائر). */
export const guestMarkLive: RefObject<Element | null> = liveMark(
  () => document.querySelector('.mds-guest-mark') ?? guestMarkRef.current,
);
