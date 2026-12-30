/**
 * MICRO-R8 (30/12/2026) — جدول الأسئلة الـ84: يجمع أقسام q84 (أ…ك)،
 * يجد السؤال المطابَق، ويحوّل جوابه (Answer84) إلى أجزاء تُعرض في شاشة
 * «اسأل» إلى أن تصل مكوّنات المكتبة للأشكال التسعة (البند 2).
 *
 * الترتيب في المحرك (ask.ts): السائق خارج الصلاحيات، ثم الأسئلة الـ84
 * وخارجها أسئلة الدور القديمة بالتطابق التام، ثم القديمة بالمفاتيح.
 * المبالغ في قنواتها المستقلة (23.22) — العارض يفرغها مع «إخفاء
 * المبالغ» — والعدد والكسر العشري كذلك.
 */
import { PRODUCTS } from '../data';
import { moneyText } from '../screens/parts';
import type { AskCell, AskPart } from './types';
import { normalizeArabic } from './normalize';
import type { Answer84, Question84, Row84 } from './q84/shared';
import { A_MONEY } from './q84/a-money';
import { B_PROFIT } from './q84/b-profit';
import { C_SALES } from './q84/c-sales';
import { D_EXPENSES } from './q84/d-expenses';
import { E_OWED } from './q84/e-owed';
import { F_OWING } from './q84/f-owing';
import { G_ORDERS } from './q84/g-orders';
import { H_PRODUCTS } from './q84/h-products';
import { I_PARTIES, J_PERSONAL } from './q84/ij-parties-personal';
import { K_SUMMARY } from './q84/k-summary';
import { X_PERIOD, X_UNKNOWN } from './q84/extra';

/** الأسئلة الـ84 بالترتيب. */
export const QUESTIONS_84: readonly Question84[] = [...A_MONEY, ...B_PROFIT, ...C_SALES, ...D_EXPENSES, ...E_OWED, ...F_OWING, ...G_ORDERS, ...H_PRODUCTS, ...I_PARTIES, ...J_PERSONAL, ...K_SUMMARY].sort((x, y) => x.n - y.n);

/** الشاشات التي يعرفها صف النقل في شاشة «اسأل» اليوم (دعوة لا فعل مالي). */
const NAV_SCREENS: readonly string[] = ['finance', 'indicators', 'moneyReview', 'today'];

/** كلمة يعقبها الاسم/المنتج في السؤال ([اسم] أو [منتج]) — من نصه المطابَق. */
const PARAM_AFTER: Readonly<Record<number, string>> = { 42: 'على', 56: 'طلب', 64: 'من', 92: 'يدفعلي' };

/** كلمة نوع المصروف كما يكتبها المستخدم → مفتاح التصنيف (33: كم دفعت على X؟). */
const CATEGORY_WORDS: Readonly<Record<string, string>> = {
  مواد: 'materials_packaging', تغليف: 'materials_packaging', ايجار: 'rent', غاز: 'gas',
  اعلانات: 'ads', كهرباء: 'utilities', مياه: 'utilities', اشتراكات: 'subscriptions',
  تنقل: 'transport', ادوات: 'tools', معدات: 'equipment', اخري: 'other', رواتب: 'salaries', اجور: 'salaries',
};

function categoryIn(normalized: string): string | undefined {
  return Object.entries(CATEGORY_WORDS).find(([word]) => normalized.includes(word))?.[1];
}

/** ما بعد الكلمة في السؤال كما كتبه المستخدم (همزاته وتشكيله باقية) —
 *  التطبيع حرف بحرف فموضع كل حرف معروف، والاسم يبقى كما كُتب. */
function afterMarker(raw: string, marker: string): string | undefined {
  const chars = [...raw];
  const rawIndexOf: number[] = [];
  let normalized = '';
  chars.forEach((ch, i) => {
    const n = normalizeArabic(ch);
    if (n === '') return;
    normalized += n;
    rawIndexOf.push(i);
  });
  const i = normalized.indexOf(normalizeArabic(marker));
  if (i < 0) return undefined;
  const tail = chars.slice(rawIndexOf[i + marker.length] ?? chars.length).join('').replace(/[؟?]/g, '').trim();
  return tail === '' ? undefined : tail;
}

/** أول منتج حي اسمه مكتوب في السؤال. */
function productIn(normalized: string): string | undefined {
  return PRODUCTS.find((p) => !p.archived && normalized.includes(normalizeArabic(p.name)))?.name;
}

export interface Match84 {
  q: Question84;
  param?: string;
}

/** السؤال الـ84 الذي تطابقه كل مفاتيحه، والاسم/المنتج الذي يسأل عنه. */
export function findQuestion84(text: string): Match84 | undefined {
  const normalized = normalizeArabic(text);
  const q = [...QUESTIONS_84, ...X_UNKNOWN, ...X_PERIOD].find((row) => row.keys.every((k) => normalized.includes(normalizeArabic(k))));
  if (q === undefined) return undefined;
  const marker = PARAM_AFTER[q.n];
  const param = marker === undefined ? undefined : afterMarker(text, marker);
  return { q, param: param ?? (q.n === 33 || q.n === 93 ? categoryIn(normalized) : undefined) ?? productIn(normalized) };
}

const cell = (text: string): AskCell => ({ text });
const cellAmount = (fils: number): AskCell => ({ amount: fils });
/** خانة المبلغ: null = مفقود «—»؛ بلا حقل = خانة فارغة (لا مبلغ له). */
const amountCell = (amount: number | null | undefined): AskCell => (amount === undefined ? cell('') : amount === null ? cell('—') : cellAmount(amount));
const rowCells = (r: Row84): AskCell[] => [
  cell([r.label, r.caption].filter(Boolean).join(' · ')),
  amountCell(r.amount),
];

/** جداول الشكل المؤقتة: قائمة، أو مقارنة، أو أعمدة، أو مجموعات مواعيد. */
function tablesOf(x: Answer84): { headers: readonly string[]; rows: readonly (readonly AskCell[])[] }[] {
  const out: { headers: readonly string[]; rows: readonly (readonly AskCell[])[] }[] = [];
  if (x.list !== undefined) {
    const rows = (x.list.first === undefined ? [] : [x.list.first]).concat(x.list.rows).map(rowCells);
    if (rows.length > 0) out.push({ headers: ['الاسم', 'المبلغ'], rows });
  }
  if (x.compare !== undefined) {
    const rows: AskCell[][] = [
      [cell(x.compare.a.label), cellAmount(x.compare.a.amount)],
      [cell(x.compare.b.label), cellAmount(x.compare.b.amount)],
      ...(x.compare.changes ?? []).map((ch) => [cell(ch.label), cellAmount(ch.delta)] as AskCell[]),
    ];
    out.push({ headers: ['الفترة', 'المبلغ'], rows });
  }
  if (x.time !== undefined) {
    out.push({ headers: ['الفترة', 'الربح'], rows: x.time.bars.map((b) => [cell(b.label), cellAmount(b.value)]) });
  }
  for (const g of x.schedule?.groups ?? []) {
    out.push({ headers: [g.label, 'المبلغ'], rows: g.rows.map((r) => [cell([r.label, r.caption].filter(Boolean).join(' · ')), amountCell(r.amount)]) });
  }
  return out;
}

/** صفوف النقل المؤقتة: أسطر الملخص إلى شاشاتها، والفعل إلى شاشة معروفة فقط —
 *  لا فعل مالي بضغطة (قاعدة 2: «دفعتها» و«سجّل تحصيل» من بطاقة المراجعة
 *  مع المكتبة، البند 2). المبالغ في نص الصف كما في ملخص س80 القديم. */
function navsOf(x: Answer84, hidden: boolean): AskPart[] {
  const out: AskPart[] = [];
  for (const line of x.summary?.lines ?? []) {
    if (!NAV_SCREENS.includes(line.target.replace(/^screen:/, '')) || !line.target.startsWith('screen:')) continue;
    out.push({ kind: 'nav', label: `${line.label}${line.amount === null || hidden ? '' : ` ${moneyText(line.amount)} د`}`, target: line.target });
  }
  const act = x.action;
  if (act !== undefined && act.target.startsWith('screen:') && NAV_SCREENS.includes(act.target.slice('screen:'.length))) {
    out.push({ kind: 'nav', label: act.label, target: act.target });
  }
  return out;
}

/** الجواب كأجزاء تُعرض اليوم: الجملة، فالرقم ومصدره، فالجداول، فصفوف النقل. */
export function parts84(x: Answer84, hidden: boolean): AskPart[] {
  const parts: AskPart[] = [{ kind: 'answer', inline: hidden && x.sentenceHidden !== undefined ? x.sentenceHidden : x.sentence }];
  if (x.nearest !== undefined) parts.push({ kind: 'answer', inline: [{ t: 'word', text: `أقرب ما أعرفه: «${x.nearest}»` }] });
  if (x.value !== null && 'fils' in x.value) parts.push({ kind: 'computed', fils: x.value.fils, source: x.source });
  for (const t of tablesOf(x)) parts.push({ kind: 'table', headers: t.headers, rows: t.rows });
  parts.push(...navsOf(x, hidden));
  return parts;
}
