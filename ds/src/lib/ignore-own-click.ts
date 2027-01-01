/**
 * ignore-own-click.ts — ASK-2-3. الضغطة تعمل عند رفع الإصبع، فإن اختفى
 * زرها وقعت نقرتها نفسها على ما صار مكانه: سؤال يُرسل وحده، أو حقل يفتح
 * لوحة المفاتيح. يُستدعى قبل فعل كهذا، فتُهمل تلك النقرة وحدها.
 */

/** المدة التي يعدّها `usePress` نقرة الضغطة نفسها. */
const OWN_CLICK_MS = 100;

/** المؤقّتات المنتظرة: يملكها الاستدعاء حتى تنتهي، أو يمسحها التفكيك (البند 312). */
const pending = new Set<number>();

export function ignoreOwnClick(): void {
  const stop = (event: MouseEvent) => {
    // نقرة لوحة المفاتيح وقارئ الشاشة (detail 0) ضغطة جديدة، فلا تُهمل.
    if (event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
  };
  // النافذة تُمسك هنا لا تُقرأ عند انتهاء المهلة: بعد تفكيك jsdom في
  // الاختبارات يكون `window` غير معرّف فيرمي المؤقّت خطأ غير معالَج (البند 312).
  const target = window;
  target.addEventListener('mousedown', stop, true);
  target.addEventListener('click', stop, true);
  const timer = target.setTimeout(() => {
    pending.delete(timer);
    target.removeEventListener('mousedown', stop, true);
    target.removeEventListener('click', stop, true);
  }, OWN_CLICK_MS);
  pending.add(timer);
}

/**
 * يمسح كل حماية ما زالت تنتظر مهلتها — يستدعيها المكوّن عند تفكيكه، فلا
 * يعيش مؤقّت أطول من المكوّن الذي طلبه (البند 312).
 */
export function releaseOwnClickGuards(): void {
  for (const timer of pending) window.clearTimeout(timer);
  pending.clear();
}
