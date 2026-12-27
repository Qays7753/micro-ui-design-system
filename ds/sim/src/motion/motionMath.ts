/**
 * motion/motionMath.ts — أدوات القطع والاستئناف وقاعدة الإفلات (الملحق
 * §3.5)، الدليل الرقمي الوحيد للحركات التي تتبع الإصبع:
 *
 * قاعدة الإفلات (3.5-3) انتقلت إلى المكتبة (الجزء 5ج من جرد النقل):
 * ds/src/motion/motion-math.ts — لأن useSwipeAction المكتبية تعتمد عليها.
 * 2. الاستئناف بعد القطع (3.5-2): مدة = الأساسية × (المتبقي ÷ الكامل)،
 *    ولا تقل عن 120.
 * 3. قراءة الموضع الحالي عبر getComputedStyle().transform (للاستئناف
 *    من موضع الحركة المقطوعة فعلًا).
 */

import type { ReleaseInput } from '@micro/ds'; // العقد انتقل مع قاعدة الإفلات إلى المكتبة (الجزء 5ج)

/** الاستئناف بعد القطع §3.5-2: الأساسية × المتبقي÷الكامل، بحد أدنى 120. */
export function resumeDuration({ distanceLeft, distanceFull, baseMs }: Omit<ReleaseInput, 'velocityPxMs'>): number {
  if (distanceFull <= 0) return 120;
  const scaled = Math.round((baseMs * Math.min(1, Math.max(0, distanceLeft / distanceFull))));
  return Math.max(120, scaled);
}

/**
 * قراءة الموضع الحالي لعنصر يتحرك بtranslateY: تعيد الإزاحة بالبكسل من
 * `getComputedStyle().transform` (matrix) — موضع استئناف الحركة المقطوعة.
 */
export function currentTranslateY(el: Element): number {
  const t = getComputedStyle(el).transform;
  if (!t || t === 'none') return 0;
  const m = t.match(/matrix\(([^)]+)\)/);
  if (!m) return 0;
  const parts = m[1].split(',').map((v) => parseFloat(v.trim()));
  if (parts.length < 6 || parts.every((v) => v === 0)) return 0;
  return parts[5];
}

/** قراءة translateX بنفس الطريقة (الشاشات والسحب الأفقي). */
export function currentTranslateX(el: Element): number {
  const t = getComputedStyle(el).transform;
  if (!t || t === 'none') return 0;
  const m = t.match(/matrix\(([^)]+)\)/);
  if (!m) return 0;
  const parts = m[1].split(',').map((v) => parseFloat(v.trim()));
  if (parts.length < 6 || parts.every((v) => v === 0)) return 0;
  return parts[4];
}
