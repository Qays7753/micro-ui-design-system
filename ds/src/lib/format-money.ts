/**
 * format-money.ts — BRIEF section 8, complete, pure (no DOM, no Arabic text:
 * all words come from the `texts` argument, bound by callers to
 * src/i18n/ar.ts `getMoneyTexts()`).
 *
 * Rules implemented (BRIEF 8, amended by القرار 79(ز) / ف2 —
 * MICRO-POLISH-R2-1.0):
 * - Western digits only; thousands separator ',' and decimal '.'.
 * - Signs (§1 rule 5): ONE sign in all of manage — '−' (U+2212, the
 *   real minus) — and it means BELOW ZERO alone. NO '+' for in, no '−'
 *   for out/transfer/loss: a direction renders its magnitude unsigned
 *   and the circle and the color carry the meaning. `loss` is a
 *   POSITIVE value rendered red with no sign («خسارتك 140.000»).
 * - Fils: ALWAYS exactly 3 decimals — whole amounts included
 *   («12.500 د», «150.000 د», «9.000 د», «0.000 د»). The old compact
 *   rule of the القرار 25 (fils only when non-zero) is REPEALED by
 *   79(ز): every amount carries its three decimal places and the
 *   thousands separator everywhere, through this one function.
 * - Counts (not amounts) group through formatCount («1,554») — the
 *   same western grouping rule, no decimals.
 * - Unit 'د' after the number; the component draws the 4px gap from
 *   --mds-layout-amount-unit-gap, this function returns parts (and a
 *   `display` assembly for tests and non-React callers — the number and
 *   the unit join in a NON-BREAKING space, U+00A0, so «د» never leaves
 *   its number at a wrap point; the debt word and the words of the aria
 *   sentence stay in plain spaces).
 * - Debts: «لك 45 د» / «عليك 20 د» (word + amount, no sign).
 * - Hidden: '•••• د' (4 × U+2022), no sign, no fils, debt word kept.
 * - Missing (null/undefined): '—', never a zero.
 * - Screen-reader text in full words (§6): «دخل 12 دينار و500 فلس»،
 *   «خرج 3 دنانير»، «تحويل 20 ديناراً»، «تحت الصفر بـ3 دنانير» — ف19:
 *   never «سالب» nor «ناقص» — «لك 45 ديناراً»، «المبلغ مخفي». `loss`
 *   reads the bare amount: the adjacent label carries the meaning.
 */

/**
 * The unified money meaning (القرار 85 توضيح 2): in → green, out →
 * petrol, transfer → terracotta, loss → red with NO sign (a positive
 * value the adjacent label names). Without a direction the amount is
 * ordinary; below zero renders '−'.
 */
export type MoneyDirection = 'in' | 'out' | 'transfer' | 'loss';

/** Money flow — the OLD name of the same axis (و-1 item 31), an alias
 *  of `direction` with the SAME new behavior (القرار 85 توضيح 2: it
 *  stays until its call sites are replaced, then it is deleted). */
export type MoneyFlow = Extract<MoneyDirection, 'in' | 'out' | 'transfer'>;

/** Debt side (BRIEF 8: لك / عليك). */
export type DebtSide = 'forYou' | 'againstYou';

/** Every word formatMoney needs; bound to ar.ts `getMoneyTexts()` by callers. */
export interface MoneyAriaTexts {
  /** Display unit after the number, e.g. د */
  readonly unit: string;
  /** Aria currency word, e.g. دينار */
  readonly dinar: string;
  /** Aria fils word, e.g. فلس */
  readonly fils: string;
  /** Aria conjunction, e.g. و */
  readonly and: string;
  /** Debt word: لك */
  readonly forYou: string;
  /** Debt word: عليك */
  readonly againstYou: string;
  /** Aria phrase for hidden amounts, e.g. المبلغ مخفي */
  readonly hidden: string;
  /** The in-flow word for the screen reader, e.g. دخل (القرار 85 §6) */
  readonly inWord: string;
  /** The out-flow word for the screen reader, e.g. خرج (القرار 85 §6) */
  readonly outWord: string;
  /** The transfer word for the screen reader, e.g. تحويل (القرار 85 §6) */
  readonly transferWord: string;
  /** The below-zero phrase prefix, e.g. تحت الصفر بـ — concatenated
   *  DIRECTLY onto the amount («تحت الصفر بـ3 دنانير»); ف19: never
   *  «سالب» nor «ناقص» (القرار 85 §6). */
  readonly belowZero: string;
  /** Aria phrase for missing values, e.g. القيمة غير متوفرة */
  readonly missing: string;
  /** Four U+2022 bullets for hidden display (BRIEF 23.22) */
  readonly hiddenGlyph: string;
  /** The em dash shown for missing values (BRIEF 8) */
  readonly missingGlyph: string;
}

export type MoneyInput = string | number | null | undefined;

export interface MoneyFormatOptions {
  /**
   * The unified money meaning (القرار 85 توضيح 2): 'in' | 'out' |
   * 'transfer' | 'loss'. A direction renders the MAGNITUDE unsigned —
   * no '+' and no '−' (§1 rule 5) — and picks the reader's word; `loss`
   * reads the bare amount (the adjacent label carries it, توضيح 1).
   * When omitted, the value's own sign is used (below zero → '−').
   */
  readonly direction?: MoneyDirection;
  /** The OLD name of the same axis — an alias of `direction` with the
   *  SAME new behavior (القرار 85 توضيح 2); `direction` wins when both
   *  are passed. It stays until its call sites are replaced, then it
   *  is deleted. */
  readonly flow?: MoneyFlow;
  /** Renders «لك …» / «عليك …» (no +/− sign). */
  readonly debt?: DebtSide;
  /** Hidden amounts: bullets + unit, no sign, no fils (BRIEF 23.22). */
  readonly hidden?: boolean;
  /** Whole dinars (لوحة المؤشرات، micro-final/4-dashboard): an amount
   *  whose fils are exactly zero renders WITHOUT its decimal part —
   *  «1.379 د» not «1.379.000 د». An amount WITH fils keeps its three
   *  decimals (ف2: never rounded, never hidden). Hidden and missing are
   *  untouched by this option. */
  readonly whole?: boolean;
  /** 79(ز): the shape is ONE — three decimals and grouping ALWAYS.
  *  The old `mode` ('compact' | 'detailed') is repealed; there is
  *  nothing to choose anymore. */
  /** Required for display and aria strings. */
  readonly texts: MoneyAriaTexts;
}

/** Formatted money: parts for precise rendering + assembled strings. */
export interface MoneyResult {
  /** True when the input was null/undefined (display is the em dash). */
  readonly missing: boolean;
  /** True when amounts are hidden (display is bullets + unit). */
  readonly hidden: boolean;
  readonly debt: DebtSide | null;
  /** '', '+', or '−' (U+2212). */
  readonly sign: '' | '+' | '−';
  /** Grouped integer digits, e.g. '12,450' ('' when hidden/missing). */
  readonly int: string;
  /** Fraction with dot, e.g. '.125' ('' when zero fils with `whole`,
   *  hidden or missing). */
  readonly frac: string;
  /** The unit word ('' when missing). */
  readonly unit: string;
  /** Debt word ('لك'/'عليك') or ''. */
  readonly debtWord: string;
  /** Full display assembly (plain single spaces). */
  readonly display: string;
  /** Full screen-reader sentence in words. */
  readonly aria: string;
}

const MINUS = '−'; // U+2212 — the real minus sign: below zero ALONE (القرار 85 §1 rule 5)
const FRACTION_DIGITS = 3; // Fils are always 3 digits when present (BRIEF 8)
const NBSP = '\u00A0'; // «د» لا تنفصل عن رقمها عند الالتفاف (ب1-4/بند 213)

/** Parse a decimal string/number into exact integer fils (BigInt math). */
function parseFils(input: string | number): { negative: boolean; fils: bigint } {
  const raw = String(input).trim();
  // السالب يحمله الحرفان معاً: '-' ‏ASCII و'−' (U+2212) الطرح الحقيقية —
  // moneyText يعيد تركيب أجزاء formatMoney (`${r.sign}${r.int}${r.frac}`)
  // بعلامة U+2212، وإعادة إدخال سلسلته في Money/Statement (صفحات لوحة
  // المؤشرات) كانت تبتلع إشارته هنا فيقرأ المبلغ موجباً — formatCount
  // قبله كان يقبل الحرفين أصلاً.
  const negative = raw.startsWith('-') || raw.startsWith(MINUS);
  const unsigned = negative ? raw.slice(1) : raw;
  const [intPart = '0', fracPart = ''] = unsigned.split('.');
  const intDigits = intPart.replace(/[^0-9]/g, '') || '0';
  const fracDigits = (fracPart + '000').slice(0, FRACTION_DIGITS);
  const fils = BigInt(intDigits) * 10n ** BigInt(FRACTION_DIGITS) + BigInt(fracDigits || '0');
  return { negative, fils };
}

/** Group integer digits with ',' every three (western grouping). */
function groupInteger(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** 79(ز) / ف2: a plain COUNT with the same western grouping rule —
 *  «1,554» (مشاهدات، تواصل، عدد…) — no decimals, no unit; amounts go
 *  through formatMoney alone. A negative keeps the real minus (U+2212)
 *  exactly like formatMoney's own signs. Pure: same input, same output. */
export function formatCount(input: number | string): string {
  const raw = String(input).trim();
  const negative = raw.startsWith('-') || raw.startsWith(MINUS);
  const digits = raw.replace(/[^0-9]/g, '') || '0';
  return `${negative ? MINUS : ''}${groupInteger(digits)}`;
}

/** Format the magnitude in fils into [intGrouped, fracWithDot].
 *  79(ز): three decimals ALWAYS — the compact shape is repealed. */
function formatMagnitude(fils: bigint): { int: string; frac: string } {
  const base = 10n ** BigInt(FRACTION_DIGITS);
  const intFils = fils / base;
  const fracFils = fils % base;
  const frac = `.${fracFils.toString().padStart(FRACTION_DIGITS, '0')}`;
  return { int: groupInteger(intFils.toString()), frac };
}

/** Amount in words for the screen reader, e.g. «12 دينار و500 فلس». */
function amountWords(fils: bigint, texts: MoneyAriaTexts): string {
  const base = 10n ** BigInt(FRACTION_DIGITS);
  const intFils = fils / base;
  const fracFils = fils % base;
  let words = `${intFils.toString()} ${texts.dinar}`;
  if (fracFils !== 0n) {
    // «و500 فلس» — the brief's own spacing (BRIEF 23.17 example).
    words += ` ${texts.and}${fracFils.toString()} ${texts.fils}`;
  }
  return words;
}

/**
 * Format one money value. Pure: same input, same output.
 *
 * ```ts
 * formatMoney('-35', { texts: getMoneyTexts() }).display   // '−35' + NBSP + 'د'
 * formatMoney('12.500', { texts: getMoneyTexts() }).aria    // '12 دينار و500 فلس'
 * formatMoney(45, { debt: 'forYou', texts }).display   // 'لك 45' + NBSP + 'د'
 * formatMoney('1379000', { whole: true, texts }).display // '1.379' + NBSP + 'د'
 * ```
 */
export function formatMoney(input: MoneyInput, opts: MoneyFormatOptions): MoneyResult {
  const texts = opts.texts;
  const missing = input === null || input === undefined;
  if (missing) {
    return {
      missing: true,
      hidden: false,
      debt: opts.debt ?? null,
      sign: '',
      int: '',
      frac: '',
      unit: '',
      debtWord: opts.debt === 'forYou' ? texts.forYou : opts.debt === 'againstYou' ? texts.againstYou : '',
      display: texts.missingGlyph,
      aria: texts.missing,
    };
  }

  if (opts.hidden) {
    const debtWord =
      opts.debt === 'forYou' ? texts.forYou : opts.debt === 'againstYou' ? texts.againstYou : '';
    const display = debtWord
      ? `${debtWord} ${texts.hiddenGlyph}${NBSP}${texts.unit}`
      : `${texts.hiddenGlyph}${NBSP}${texts.unit}`;
    return {
      missing: false,
      hidden: true,
      debt: opts.debt ?? null,
      sign: '',
      int: '',
      frac: '',
      unit: texts.unit,
      debtWord,
      display,
      aria: texts.hidden,
    };
  }

  const { negative, fils } = parseFils(input);
  const magnitude = formatMagnitude(fils);
  const debtWord =
    opts.debt === 'forYou' ? texts.forYou : opts.debt === 'againstYou' ? texts.againstYou : '';
  // القرار 85 توضيح 2: `direction` is the unified name; the old `flow`
  // stays its alias with the SAME new behavior — direction wins when both.
  const dir: MoneyDirection | null = opts.direction ?? opts.flow ?? null;
  // §1 rule 5: ONE sign in all of manage — '−' — and it means below zero
  // ALONE. A direction (in/out/transfer/loss) renders its magnitude
  // unsigned; the circle and the color carry the meaning.
  const sign: '' | '+' | '−' = debtWord || dir ? '' : negative ? MINUS : '';

  // whole (لوحة المؤشرات): أصفار الفلس تسقط الجزء العشري كله — «1.379 د».
  // الفلس الحقيقي باقٍ بثلاث خاناته (ف2: لا تقريب أبدًا).
  const frac = opts.whole && fils % 1000n === 0n ? '' : magnitude.frac;

  const number = `${sign}${magnitude.int}${frac}`;
  const display = debtWord
    ? `${debtWord} ${number}${NBSP}${texts.unit}`
    : `${number}${NBSP}${texts.unit}`;

  let aria: string;
  if (debtWord) {
    aria = `${debtWord} ${amountWords(fils, texts)}`;
  } else if (dir === 'in') {
    // §6: «دخل 12 دينار و500 فلس».
    aria = `${texts.inWord} ${amountWords(fils, texts)}`;
  } else if (dir === 'out') {
    // §6: «خرج 3 دنانير».
    aria = `${texts.outWord} ${amountWords(fils, texts)}`;
  } else if (dir === 'transfer') {
    // §6: «تحويل 20 ديناراً» — the from-to tail is the row's own caption.
    aria = `${texts.transferWord} ${amountWords(fils, texts)}`;
  } else if (dir === 'loss') {
    // توضيح 1: the reader text comes from the ADJACENT label
    // («خسارتك») — the amount reads its bare words.
    aria = amountWords(fils, texts);
  } else if (sign === MINUS) {
    // §6: «سالب 3 دنانير» — MICRO-UI-TEXTS-2026-12-31 (owner, 31/12/2026)
    // gives money.ariaBelowZero the standalone word «سالب», which stands
    // before the amount with a space. A host override that ends with a
    // joining letter (the former «تحت الصفر بـ») still concatenates
    // DIRECTLY onto the amount.
    const joiner = /[\s\u0640]$/.test(texts.belowZero) ? '' : ' ';
    aria = `${texts.belowZero}${joiner}${amountWords(fils, texts)}`;
  } else {
    aria = amountWords(fils, texts);
  }

  return {
    missing: false,
    hidden: false,
    debt: opts.debt ?? null,
    sign,
    int: magnitude.int,
    frac,
    unit: texts.unit,
    debtWord,
    display,
    aria,
  };
}
