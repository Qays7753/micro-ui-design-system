/**
 * state/clock.ts — ساعة الأهلية (ح41، ملحق الحركة 1.1): اليوم هنا تاريخ
 * الجهاز المحلي (مقابل «بتاريخ الخادم» في التطبيق الحقيقي)، والمحاكاة
 * تختبر القواعد بساعة مصطنعة على الدوال النقية في inviteEligibility (ق5).
 */

/** اليوم المحلي بصيغة ISO (yyyy-mm-dd) — يوم الأهلية لا وحدته. */
export function todayISO(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** فرق الأيام الكامل بين يومين ISO (b − a؛ نفس اليوم = 0). */
export function daysBetween(a: string, b: string): number {
  const pa = Date.parse(`${a}T00:00:00Z`);
  const pb = Date.parse(`${b}T00:00:00Z`);
  return Math.round((pb - pa) / 86_400_000);
}
