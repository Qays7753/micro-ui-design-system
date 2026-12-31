/**
 * ignore-own-click.ts — ASK-2-3. الضغطة تعمل عند رفع الإصبع، فإن اختفى
 * زرها وقعت نقرتها نفسها على ما صار مكانه: سؤال يُرسل وحده، أو حقل يفتح
 * لوحة المفاتيح. يُستدعى قبل فعل كهذا، فتُهمل تلك النقرة وحدها.
 */

/** المدة التي يعدّها `usePress` نقرة الضغطة نفسها. */
const OWN_CLICK_MS = 100;

export function ignoreOwnClick(): void {
  const stop = (event: MouseEvent) => {
    // نقرة لوحة المفاتيح وقارئ الشاشة (detail 0) ضغطة جديدة، فلا تُهمل.
    if (event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
  };
  window.addEventListener('mousedown', stop, true);
  window.addEventListener('click', stop, true);
  window.setTimeout(() => {
    window.removeEventListener('mousedown', stop, true);
    window.removeEventListener('click', stop, true);
  }, OWN_CLICK_MS);
}
