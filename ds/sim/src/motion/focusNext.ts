/**
 * motion/focusNext.ts — ت20 «المراجِع» (الملحق قسم 9، دليل التطبيق المضيف):
 * بعد `onPresenceEnd` لعنصر حُسم (خرج من القائمة بح15)، التركيز على العنصر
 * **التالي** في القائمة نفسها — كي يواصل قارئ الشاشة/لوحة المفاتيح من حيث
 * كان دون أن يعود إلى أعلى القائمة.
 *
 * الحاوي والمعرّف يُمرران من مكان الوصل: الصفوف تحمل `data-flip-key` (نفس
 * مفاتيح FLIP في ح14/ح15) فالأداة تجد موضع المحسوم ثم تركّز زر الصف الذي
 * أتى بعده — أو الذي قبله إن كان آخر القائمة.
 */

/** يركّز الصف التالي بعد العنصر المحسوم داخل حاوي القائمة. */
export function focusNextInList(
  container: HTMLElement | null,
  resolvedId: string,
  attr = 'data-flip-key',
): boolean {
  if (!container) return false;
  const rows = Array.from(container.querySelectorAll<HTMLElement>(`[${attr}]`));
  const idx = rows.findIndex((r) => r.getAttribute(attr) === resolvedId);
  if (idx < 0) return false;
  const next = rows[idx + 1] ?? rows[idx - 1];
  if (!next) return false;
  const target = (next.querySelector('button') as HTMLElement | null) ?? next;
  target.focus();
  return document.activeElement === target;
}
