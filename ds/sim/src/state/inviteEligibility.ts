/**
 * state/inviteEligibility.ts — أهلية ح41 (ملحق الحركة 1.1 §3، التطبيق):
 * **كلها معًا**:
 *  1. أول ظهور لـ«مشروعي الآن» في اليوم (السلاح من InviteGate عند الدخول).
 *  2. ليس يوم التثبيت.
 *  3. لم يُفتح Ask في الأيام السبعة الماضية.
 *  4. فُتح Ask في أقل من 3 أيام مختلفة منذ التثبيت.
 *  5. profile = "standard" (السائق لا تُطلق — أهلية).
 *  6. لا ورقة مفتوحة.
 *  7. AskThinking ليس في loading.
 * والقاعدة اليومية (مرة في اليوم كحد أقصى) جزء من (2/4) عبر lastInviteDay.
 *
 * دوال نقية بساعة مصطنعة (ق5: «أهلية التطبيق بساعة مصطنعة») — الاختبارات
 * تمرر التواريخ صراحة، والمحاكاة تقرأ تاريخ الجهاز المحلي (state/clock).
 */

import { daysBetween } from './clock';

export interface InviteRecord {
  /** يوم التثبيت (أول تشغيل) — null يعني لا سجل (محجوب). */
  installDay: string | null;
  /** أيام فتح Ask المختلفة. */
  askOpenDays: readonly string[];
  /** آخر يوم لُعبت فيه الدعوة. */
  lastInviteDay: string | null;
}

export interface InviteMoment {
  /** profile = "standard" أو "driver" (وضع السائق). */
  profile: 'standard' | 'driver';
  /** ورقة مفتوحة الآن؟ */
  sheetOpen: boolean;
  /** AskThinking في loading؟ */
  askLoading: boolean;
}

/** قواعد الأيام (1–4 + مرة في اليوم) — وضع التقييم يخطّيها وحدها. */
export function inviteDayRulesOk(today: string, rec: InviteRecord): boolean {
  if (rec.installDay === null) return false; // لا سجل تثبيت — محجوب
  if (rec.installDay === today) return false; // 2: ليس يوم التثبيت
  if (rec.lastInviteDay === today) return false; // مرة واحدة في اليوم
  // 3: لم يُفتح Ask في الأيام السبعة الماضية (1..7 قبل اليوم).
  for (const d of rec.askOpenDays) {
    const diff = daysBetween(d, today);
    if (diff >= 1 && diff <= 7) return false;
  }
  // 4: فُتح Ask في أقل من 3 أيام مختلفة.
  if (rec.askOpenDays.length >= 3) return false;
  return true;
}

/** الأهلية كاملة (1–7) — لا وضع تقييم هنا (هو قرار المضيف في InviteGate). */
export function inviteEligible(today: string, rec: InviteRecord, m: InviteMoment): boolean {
  // 5: profile standard (السائق لا تُطلق — أهلية ح41 المستويات).
  if (m.profile !== 'standard') return false;
  // 6: لا ورقة مفتوحة. 7: AskThinking ليس في loading.
  if (m.sheetOpen || m.askLoading) return false;
  return inviteDayRulesOk(today, rec);
}

/* ── MICRO-R6 §3 (القرار 93): البطاقة تحت الزر — أول يومين، مرة في اليوم ── */

/** أول يومين (يوم التثبيت والذي بعده): البطاقة تحل محل inviteTip.
 *  نقية كالأهلية نفسها — الاختبارات تمرر التواريخ صراحة. */
export function tipDaysOk(installDay: string | null, today: string): boolean {
  if (installDay === null) return false;
  const parse = (s: string): number => {
    const [y, m, d] = s.split('-').map(Number);
    return Date.UTC(y, (m ?? 1) - 1, d ?? 1);
  };
  return Math.abs(Math.round((parse(today) - parse(installDay)) / 86400000)) < 2;
}
