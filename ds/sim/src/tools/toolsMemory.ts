/**
 * tools/toolsMemory.ts — ذاكرة الجلسة للأدوات (قرار المالك في البند 6
 * «إن رفضت»: «ما كُتب يبقى في ذاكرة الجلسة وحدها، ويختفي بإغلاق
 * التطبيق»). خريطة على مستوى الوحدة: لا تلمس المخزن ولا التخزين على
 * الجهاز، وتموت بإغلاق الصفحة — من خرج ليرى رقماً ثم عاد وجد ما كتبه.
 */
const memory = new Map<string, unknown>();

/** احفظ حالة أداة (تُستدعى عند كل تغيير). */
export function rememberTool(key: string, value: unknown): void {
  memory.set(key, value);
}

/** استرجع حالة أداة — undefined أول مرة في الجلسة. */
export function recallTool<T>(key: string): T | undefined {
  return memory.get(key) as T | undefined;
}

/** اختبارات وحدها: تصفير الذاكرة بين الاختبارات — التجربة الحقيقية
 * تموت بإغلاق الصفحة وهذا بديلها في ملف الاختبار. */
export function resetToolMemory(): void {
  memory.clear();
}
