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

/** يركّز الصف التالي بعد العنصر المحسوم داخل حاوي القائمة. الفهرس
 *  المحفوظ من الأداة (موضع الخارج السابق) يصلح حال سقوطه من الرسم قبل
 *  التركيز — فالتالي هو من أُخذ مكانه في الترتيب نفسه، أو الأخير إن كان
 *  المحسوم آخر القائمة. */
export function focusNextInList(
  container: HTMLElement | null,
  resolvedId: string,
  attr = 'data-flip-key',
  resolvedIndex?: number,
): boolean {
  if (!container) return false;
  const rows = Array.from(container.querySelectorAll<HTMLElement>(`[${attr}]`));
  const at = rows.findIndex((r) => r.getAttribute(attr) === resolvedId);
  // غائب بلا فهرس محفوظ: لا يمكن تحديد «التالي» — لا تركيز.
  if (at < 0 && resolvedIndex === undefined) return false;
  // القائمة بلا المحسوم: في مسار الحدث ما زال مرسومًا فنستخرجه، وفي
  // مسار الاحتياط يكون قد سقط فالقائمة جاهزة كما هي.
  const filtered = rows.filter((_, i) => i !== at);
  if (!filtered.length) return false;
  const idx = Math.min(Math.max((at >= 0 ? at : resolvedIndex) ?? 0, 0), filtered.length - 1);
  const next = filtered[idx];
  const target = (next.querySelector('button') as HTMLElement | null) ?? next;
  target.focus();
  return document.activeElement === target;
}
