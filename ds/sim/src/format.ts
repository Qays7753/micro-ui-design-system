/**
 * Formatting helpers for the simulation (app-side, not library business):
 * fils integers → the library's money input strings, and 24h clock → the
 * addendum's ص/م display.
 */

/** Integer fils → a western-digit decimal string for Money/formatMoney. */
export function filsToMoneyString(fils: number): string {
  const sign = fils < 0 ? '-' : '';
  const abs = Math.abs(Math.trunc(fils));
  const int = Math.floor(abs / 1000);
  const frac = abs % 1000;
  if (frac === 0) return `${sign}${int}`;
  return `${sign}${int}.${String(frac).padStart(3, '0')}`;
}

/** القرار 88 (بطاقات المال §2 — MICRO-MONEY-TILES-1.0): شريط حجم المبلغ
 *  للصف كله — الأربعة (أو البطاقتين) بحجم واحد دائماً يحدده أطولها:
 *  'a' حتى 9,999 د، و'b' حتى 99,999 د، و'c' فوقهما (المقاسات نفسها في
 *  Tile.css — الحاوية الضيقة ≤310 تبدّلها وحدها)، والسالب من 1,000 د
 *  فأكثر ينزل درجة (إشارة «−» تطيل العرض). المبالغ بالفلس كما في بيانات
 *  المحاكاة كلها، والشريط الأعرض من الجميع يسود على الصف. */
export type MoneyBand = 'a' | 'b' | 'c';

export function moneyBandOf(amounts: readonly number[]): MoneyBand {
  let worst: MoneyBand = 'a';
  for (const fils of amounts) {
    const abs = Math.abs(fils);
    let band: MoneyBand = abs <= 9_999_999 ? 'a' : abs <= 99_999_999 ? 'b' : 'c';
    if (fils < 0 && abs >= 1_000_000 && band !== 'c') {
      band = band === 'a' ? 'b' : 'c';
    }
    if (band === 'c') return 'c';
    if (band === 'b') worst = 'b';
  }
  return worst;
}

/** 24h 'HH:MM' → the addendum's 12-hour display with ص/م. */
export function time12(time: string | null | undefined): string | null {
  if (!time) return null;
  const [hStr, mStr] = time.split(':');
  let h = Number.parseInt(hStr, 10);
  const m = Number.parseInt(mStr, 10);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
  const period = h < 12 ? 'ص' : 'م';
  h = h % 12;
  if (h === 0) h = 12;
  // ب1-4 (بند 213 جولة المنسق): مسافة غير قابلة للكسر (U+00A0)
  // بين الوقت وحرفه — «8:00 م» انكسرت على 320 في صفوف «قيّم»،
  // والحرف لا يعيش وحده في سطر. المكان المشترك الوحيد لكل وقت.
  return `${h}:${String(m).padStart(2, '0')}` + '\u00A0' + period;
}

/** ISO 'YYYY-MM-DD' → 'DD/MM/YYYY' (ف-ح4: صيغة كاملة بأرقام غربية 0–9).
 * الأجزاء لا تُبطَّن بـ Number() كي تبقى الصيغة DD (لا D) — الموجز §8:
 * «الأرقام: 0 إلى 9 الغربية فقط، في كل مكان»، وف-ح4 حدها 0 حروف
 * U+0660–U+0669 (ممنوعة لا مطلوبة). */
export function dateDisplay(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/** جولة المستخدم: the temporary time input for the order form until the
 *  real TimePicker mounts — accepts «16:00» (24h) or «4:00 م»/«4:00 ص»
 *  (12h with the period). Returns the ISO 'HH:MM' or null when unparseable
 *  (the form then keeps the field and its help line). */
export function parseTimeInput(raw: string): string | null {
  const text = raw.trim().replace(/\u0660/g, '0');
  const m = text.match(/^(\d{1,2})[:٫.](\d{2})\s*(ص|م)?$/) ?? text.match(/^(\d{1,2})\s*(ص|م)$/);
  if (!m) return null;
  const hRaw = Number.parseInt(m[1]!, 10);
  const min = m[2] && /^\d{2}$/.test(m[2]) ? Number.parseInt(m[2], 10) : 0;
  const period = m[3];
  if (!Number.isFinite(hRaw) || !Number.isFinite(min)) return null;
  if (min > 59) return null;
  let h = hRaw;
  if (period === 'ص') {
    if (hRaw < 1 || hRaw > 12) return null;
    h = hRaw % 12;
  } else if (period === 'م') {
    if (hRaw < 1 || hRaw > 12) return null;
    h = (hRaw % 12) + 12;
  } else {
    // بلا ص/م: وقت 24 ساعة حرفيًا (0–23).
    if (hRaw > 23) return null;
  }
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

/** Minutes since midnight → ISO 'HH:MM' (TimePicker's field → the form input). */
export function minutesToClock(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

/** Padded 'DD/MM/YYYY' → ISO 'YYYY-MM-DD' (the date fields' value → the input). */
export function displayToIso(display: string): string {
  const [d, m, y] = display.split('/');
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** ISO 'YYYY-MM-DD' → padded 'DD/MM/YYYY' (the pickers' min/max display form). */
export function isoToDisplay(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}

/**
 * القرار 75(د): اسم اليوم العربي الكامل لرأس قسم اليوم في «الطلبات» حين
 * يُختار يوماً غير اليوم («الخميس 24/12 · طلبان») — خريطة ثابتة بلا Intl
 * (المحاكي يبقى حتمياً في كل بيئة). أسماء الأيام خارج رؤوس الأعمدة كانت
 * محصورة بالقرار 36، وقرار 75(د) نفسه فتح هذا الرأس وحده.
 */
const WEEKDAYS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] as const;

export function weekdayAr(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return WEEKDAYS_AR[d.getDay()] ?? '';
}
