/**
 * arabicCount.ts — صياغة العدد العربي (قرار تنفيذي من المنسّق في توزيع
 * «العين الجديدة» 18/12/2026، لبند R2-A5 وما معه): «دالة عدد عربي مشتركة
 * (مفرد، ومثنى، وجمع 3-10، و11+)».
 *
 * قواعد العدد مع الاسم العربي (الأعداد المفردة المبنية):
 * - 1        → المفرد + «واحد»: «طلب واحد» (العدد يتبع الاسم).
 * - 2        → المثنى وحده: «طلبان» رفعاً / «حجوزتين» جرّاً بعد «من» —
 *              البادئ يختار صورة الإعراب لأن الدالة لا تعرف الموقع.
 * - 3–10     → العدد + جمع القلة: «3 طلبات» (العدد يسبق، والاسم مجرور).
 * - 11+      → العدد + المفرد المنصوب: «11 طلباً».
 * - 0 (أو سالب) → «لا» + جمع القلة: «لا طلبات» — جملة الفراغ المعتادة.
 *
 * والصفة (اختيارية) تُطابق العدد: «حجز قادم واحد» / «حجزان قادمان» /
 * «3 حجوزات قادمة» / «11 حجزاً قادماً».
 *
 * الأرقام غربية 0–9 كما في كل التطبيق (الموجز §8).
 */

/** صيغ الاسم الأربع التي تحتاجها الدالة — يمررها البادئ. */
export interface ArabicCountNoun {
  /** المفرد: «طلب» (تُستعمل مع «واحد» وبعد 11+ إن اتفقت مع many). */
  readonly one: string;
  /** المثنى بصيغة إعرابية تناسب موضعها: «طلبان» رفعاً، «حجوزتين» جرّاً. */
  readonly two: string;
  /** جمع القلة (3–10): «طلبات». */
  readonly few: string;
  /** المفرد المنصوب (11+): «طلبًا» / «حجزاً». */
  readonly many: string;
}

/** صيغ الصفة الأربع إن أُريدت مطابقة العدد (اختيارية). */
export interface ArabicCountAdjective {
  /** «قادم» (مع المفرد + واحد). */
  readonly one: string;
  /** «قادمان» (مع المثنى — بنفس إعراب الاسم). */
  readonly two: string;
  /** «قادمة» (مع جمع 3–10). */
  readonly few: string;
  /** «قادماً» (مع 11+). */
  readonly many: string;
}

/** صياغة العدد مع الاسم (وصفة اختيارية) على قواعد العربية أعلاه. */
export function arabicCount(
  count: number,
  noun: ArabicCountNoun,
  adjective?: ArabicCountAdjective,
): string {
  const n = Math.trunc(count);
  if (!(n > 0)) return `لا ${noun.few}`;
  if (n === 1) {
    return adjective ? `${noun.one} ${adjective.one} واحد` : `${noun.one} واحد`;
  }
  if (n === 2) {
    return adjective ? `${noun.two} ${adjective.two}` : noun.two;
  }
  if (n <= 10) {
    return adjective ? `${n} ${noun.few} ${adjective.few}` : `${n} ${noun.few}`;
  }
  return adjective ? `${n} ${noun.many} ${adjective.many}` : `${n} ${noun.many}`;
}
