/**
 * indicators/percents.ts — «أين يذهب مالك» (§3.3-6/7): النسب أعداد صحيحة
 * مجموعها 100 بطريقة **الباقي الأكبر** — لا «الأكبر يأخذ الفرق».
 *
 * فحص المنسق (d4cc013e، 360×780): من أصل 460.000 د عرضت اللوحة
 * 83% و9% و5% و3% — لأن الخوارزمية القديمة أعطت كل الباقي المتساقط
 * للصف الأكبر قيمةً (المواد 373.500). الصحيح بالباقي الأكبر: 81% و10%
 * و6% و3% — الكسور الأعلى تأخذ الواحد أولاً (44.000 → 9.565 و27.000
 * → 5.87 كسراهما أعلى من كسر المواد 0.196).
 */

/** النسب الصحيحة بطريقة الباقي الأكبر: floors لكل جزء، ثم الواحدات
 *  المتساقطة (100 − مجموع الـfloors) للكسور الأعلى أولاً — وعند تساوي
 *  الكسرين يقدّم الأكبر قيمةً حتى تكون النتيجة مستقرة بين المحركات.
 *  `total` صراحةً (مجموع الأجزاء عند المستدعي قد يختلف عنه بترتيب
 *  الحساب، والموثوق هنا مقام النسب). */
export function largestRemainderPercents(parts: readonly number[], total: number): number[] {
  if (parts.length === 0) return [];
  if (total <= 0) return parts.map(() => 0);
  const exact = parts.map((v) => (v * 100) / total);
  const floors = exact.map((x) => Math.floor(x));
  let leftover = 100 - floors.reduce((s, p) => s + p, 0);
  if (leftover > 0) {
    const order = exact
      .map((x, i) => ({ i, frac: x - Math.floor(x), val: parts[i]! }))
      .sort((a, b) => b.frac - a.frac || b.val - a.val);
    for (const o of order) {
      if (leftover <= 0) break;
      floors[o.i]! += 1;
      leftover -= 1;
    }
  }
  return floors;
}
