/**
 * motion/logoRefs.ts — مراجع الشعار المشتركة في المحاكاة (MICRO-R6 §4):
 * مرجع واحد لكل حامل شعار، تلتقطه كل أماكن الربط من مكان واحد:
 *
 * - `askMarkRef`: جذر MicroLogo داخل AskButton في الشريط (parts.tsx يمرره
 *   بmarkRef) — هدف الفتح `to`، ومرساة البطاقة `<MicroLogoTip>`، ومنطلق
 *   رحلة start/arm من الزر إلى وسط المحادثة، ومقصد العودة عند الإغلاق
 *   (returnFrom/returnRun).
 * - `guestMarkRef`: جذر شعار الزائر في GuestShell — هدف الفتح في رحلة
 *   الزائر (الشريط بلا «اسأل» — القرار 35).
 *
 * مرجعان على مستوى الوحدة: نسخة واحدة من التطبيق في المتصفح (نمط سلاح
 * voice.ts نفسه — قيمة معلنة بين ملفات المحاكاة).
 */
import { createRef } from 'react';

/** جذر MicroLogo داخل AskButton (زر «اسأل» في الشريط). */
export const askMarkRef = createRef<HTMLSpanElement>();

/** جذر شعار الزائر في GuestShell (شريط الزائر). */
export const guestMarkRef = createRef<HTMLSpanElement>();
