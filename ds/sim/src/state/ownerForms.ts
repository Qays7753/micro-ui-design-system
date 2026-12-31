/**
 * ownerForms.ts — منطق نماذج العمليات الأربعة النقي (P-63/P-64/P-65/P-66،
 * الكونسبت §5.2–§5.4 و§13.4/13.5 والمواصفة OP-COLLECT/OP-PAY/OP-EXPENSE/
 * OP-OWNER-DEPOSIT/OP-OWNER-WITHDRAWAL/OP-TRANSFER). لا ربط بالواجهة ولا
 * بالـreducer — الربط في reducer.ts بأسطر قليلة (الوكيل الثاني يعدّله أيضًا).
 *
 * القاعدة الوحيدة (§13.4): لا يتغير رقم بلا قيد من الجدول. المال بالفلس
 * الصحيح، والمبالغ موجبة والاتجاه في `type`.
 *
 * أثر كل خيار على الصندوق والربح والمستحقات والالتزامات (للاختبارات
 * الكاسرة): `FormEffect` يصرّح بالدلتا كلها — fundDeltas للصناديق،
 * revenueDelta للإيراد، expenseDelta للمصاريف (كلاهما يغيّر الربح)،
 * receivableDelta لـ«لك»، payableDelta لـ«عليك».
 */
import type { Debt, DebtKind, ExpenseCategory, FundId, Movement } from '../data/types';

/** رموز الأخطاء الحرفية من §11 — النص العربي في ownerFormsTexts (الشاشة). */
export type FormErrorCode =
  | 'E-AMOUNT'
  | 'E-NAME-REQUIRED'
  | 'E-NO-OPEN-BALANCE'
  | 'E-OVERPAY'
  | 'E-FUTURE-DATE'
  | 'E-BOX-STATE'
  | 'E-SAME-BOX';

/** أثر القيود على الأرقام الخمسة (اختبارات القبول تقرؤه). */
export interface FormEffect {
  fundDeltas: Partial<Record<string, number>>;
  /** الربح: الإيراد − المصاريف. */
  revenueDelta: number;
  expenseDelta: number;
  receivableDelta: number;
  payableDelta: number;
}

function emptyEffect(): FormEffect {
  return { fundDeltas: {}, revenueDelta: 0, expenseDelta: 0, receivableDelta: 0, payableDelta: 0 };
}

/** الصندوق الذي صافي دلتاه صفر لم يُمسّ — يُحذف من الخريطة. */
function stripZeroDeltas(fx: FormEffect): FormEffect {
  for (const k of Object.keys(fx.fundDeltas)) {
    if (fx.fundDeltas[k as string] === 0) delete fx.fundDeltas[k as string];
  }
  return fx;
}

function mv(
  op: Movement['op'],
  type: Movement['type'],
  amount: number,
  input: { date: string; party: string | null; note: string; fund?: FundId; from?: FundId; to?: FundId; category?: ExpenseCategory },
): Omit<Movement, 'id'> {
  return {
    op,
    type,
    date: input.date,
    time: nowTimeSafe(),
    amount,
    party: input.party,
    note: input.note,
    saved: true,
    ...(type === 'transfer' ? { from: input.from, to: input.to } : { fund: input.fund }),
    ...(input.category ? { category: input.category } : {}),
  };
}

function nowTimeSafe(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** خط «لك/عليك» جديد جاهز للإلحاق (بلا id — الملحق يعيّنها). */
export type NewDebt = Omit<Debt, 'id'>;

/** دفعة على خط قائم (التوزيع من الأقدم). */
export interface DebtPayment {
  debtId: string;
  amount: number;
}

/* ── P-63 — تحصيل أو سداد (OP-COLLECT / OP-PAY) ───────────────
 * concept §5.2: نفس الآلية في الاتجاهين — التوزيع من الأقدم إلى الأحدث،
 * والزيادة على طلب تُحتسب لك (Q18)، وما دون ذلك مرفوض (E-OVERPAY).
 * المستحق/الالتزام السابق: Q2/Q3 ثم Q6/Q7 — لا يؤثر على الربح.
 */
export interface CollectPayInput {
  direction: 'collect' | 'pay';
  party: string;
  /** «مستحق سابق» (تحصيل) أو «التزام سابق» (سداد) — Q2/Q3 ثم Q6/Q7. */
  prior: boolean;
  amount: number;
  fund: FundId;
  /** ISO؛ المستقبلي مرفوض (E-FUTURE-DATE). */
  date: string;
  note: string;
  /** مقفول على خط (من صف الدين): يوزَّع عليه وحده. */
  lockedDebtId?: string;
}

export interface CollectPayResult {
  ok: boolean;
  error?: FormErrorCode;
  movements: Omit<Movement, 'id'>[];
  newDebts: NewDebt[];
  payments: DebtPayment[];
  /** Q18: الزيادة المحصَّلة على طلب (S-OVERPAY-KEPT «تم احتساب الزيادة {amount} لصالحك»). */
  overpayKept: number;
  effect: FormEffect;
}

/** الخطوط المفتوحة للاسم بالاتجاه، من الأقدم إلى الأحدث (origin ثم created). */
export function openLinesFor(
  debts: readonly Debt[],
  party: string,
  side: Debt['side'],
): Debt[] {
  return debts
    .filter((d) => d.side === side && !d.settled && d.remaining > 0 && d.party === party.trim())
    .sort((a, b) => (a.since === b.since ? a.id.localeCompare(b.id, 'ar') : a.since < b.since ? -1 : 1));
}

export function collectPay(
  input: CollectPayInput,
  debts: readonly Debt[],
  today: string,
): CollectPayResult {
  const fx = emptyEffect();
  const res: CollectPayResult = { ok: false, movements: [], newDebts: [], payments: [], overpayKept: 0, effect: fx };
  // أخطاء الحقول أولاً — نصوص §11 حرفيًا في الشاشة.
  if (!(input.amount > 0)) return { ...res, error: 'E-AMOUNT' };
  if (input.date > today) return { ...res, error: 'E-FUTURE-DATE' };
  if (!input.party.trim()) return { ...res, error: 'E-NAME-REQUIRED' };

  // مستحق/التزام سابق: Q2/Q3 (خط جديد منشأ مسدَّدًا) ثم Q6/Q7.
  if (input.prior) {
    const kind: DebtKind = input.direction === 'collect' ? 'priorReceivable' : 'priorPayable';
    const side = input.direction === 'collect' ? 'forYou' : 'againstYou';
    const movement = input.direction === 'collect'
      ? mv('collect', 'in', input.amount, { date: input.date, party: input.party.trim(), note: input.note || 'تحصيل دين قديم لك', fund: input.fund })
      : mv('pay', 'out', input.amount, { date: input.date, party: input.party.trim(), note: input.note || 'سداد دين قديم عليك', fund: input.fund });
    res.movements.push(movement);
    res.newDebts.push({
      party: input.party.trim(),
      kind,
      since: input.date,
      ...(input.note ? { note: input.note } : {}),
      side,
      total: input.amount,
      paid: input.amount,
      paidByMovement: undefined,
      remaining: 0,
      dueDate: null,
      overdue: false,
      settled: true,
    });
    fx.fundDeltas[input.fund] = (fx.fundDeltas[input.fund] ?? 0) + (input.direction === 'collect' ? input.amount : -input.amount);
    // الربح لا يتأثر (الثابت I5)؛ AR/AP صافي صفر: خط ينشأ ويسدَّد فورًا.
    return { ...res, ok: true };
  }

  // التوزيع بالاسم من الأقدم (أو الخط المقفول وحده).
  const side: Debt['side'] = input.direction === 'collect' ? 'forYou' : 'againstYou';
  const lines = input.lockedDebtId
    ? debts.filter((d) => d.id === input.lockedDebtId && !d.settled && d.remaining > 0)
    : openLinesFor(debts, input.party, side);
  // E-NO-OPEN-BALANCE يُفحص قبل قاعدة الزيادة (spec OP-COLLECT).
  if (lines.length === 0) return { ...res, error: 'E-NO-OPEN-BALANCE' };

  let left = input.amount;
  let lastLine: Debt | null = null;
  for (const line of lines) {
    if (left <= 0) break;
    const take = Math.min(left, line.remaining);
    res.payments.push({ debtId: line.id, amount: take });
    left -= take;
    lastLine = line;
  }
  if (left > 0) {
    // الزيادة مسموحة فقط على متبقٍّ في طلب (Q18) — غير ذلك مرفوضة.
    if (input.direction === 'collect' && lastLine && lastLine.kind === 'saleRemainder') {
      res.overpayKept = left;
      fx.revenueDelta += left;
    } else {
      return { ...res, error: 'E-OVERPAY' };
    }
  }

  const note = input.note || (input.direction === 'collect' ? 'تحصيل' : 'سداد');
  const movement = input.direction === 'collect'
    ? mv('collect', 'in', input.amount, { date: input.date, party: input.party.trim(), note, fund: input.fund })
    : mv('pay', 'out', input.amount, { date: input.date, party: input.party.trim(), note, fund: input.fund });
  res.movements.push(movement);
  fx.fundDeltas[input.fund] = (fx.fundDeltas[input.fund] ?? 0) + (input.direction === 'collect' ? input.amount : -input.amount);
  if (input.direction === 'collect') fx.receivableDelta -= input.amount - res.overpayKept;
  else fx.payableDelta -= input.amount;
  return { ...res, ok: true };
}

/* ── P-64 — مصروف أو شراء (OP-EXPENSE) ────────────────────────
 * concept §5.3: الإجمالي (المبلغ + التوصيل) يُخصم من الربح مهما كانت
 * طريقة الدفع؛ المدفوع ينقص الصندوق، والآجل يصير التزام مورد.
 */
export interface ExpenseInput {
  amount: number;
  category: ExpenseCategory | null;
  deliveryCost: number;
  payKind: 'full' | 'credit' | 'partial';
  /** partial: المبلغ المدفوع (0 < m < t). */
  paidAmount: number;
  /** full/partial: الصندوق أو 'personal' (من مالي الشخصي). */
  source: FundId | 'personal';
  supplier: string;
  date: string;
  note: string;
}

export interface ExpenseResult {
  ok: boolean;
  error?: FormErrorCode;
  movements: Omit<Movement, 'id'>[];
  /** Q9: خط «عليك» نوع مورد (الآجل كله أو غير المدفوع من الجزئي). */
  newDebt: NewDebt | null;
  /** partial: دفعة m على الخط الجديد نفسه (Q7). */
  debtPaid: number;
  effect: FormEffect;
}

export function expense(input: ExpenseInput, today: string): ExpenseResult {
  const fx = emptyEffect();
  const res: ExpenseResult = { ok: false, movements: [], newDebt: null, debtPaid: 0, effect: fx };
  const t = input.amount + Math.max(0, input.deliveryCost);
  if (!(input.amount > 0) || (input.payKind === 'partial' && !(input.paidAmount > 0 && input.paidAmount < t))) {
    return { ...res, error: 'E-AMOUNT' };
  }
  if (!input.category || input.category === 'sale_delivery') return { ...res, error: 'E-AMOUNT' };
  if (input.date > today) return { ...res, error: 'E-FUTURE-DATE' };
  const creditPart = input.payKind === 'credit' ? t : input.payKind === 'partial' ? t - input.paidAmount : 0;
  if (creditPart > 0 && !input.supplier.trim()) return { ...res, error: 'E-NAME-REQUIRED' };

  fx.expenseDelta += t; // الإجمالي في المصاريف دائمًا (الربح يتأثر مهما الدفع)
  const supplier = input.supplier.trim();
  const note = input.note || 'مصروف';
  stripZeroDeltas(fx);

  if (input.payKind === 'full') {
    if (input.source === 'personal') {
      // Q10 + Q8 على النقد (R-18): الإيداع يغطي المصروف — الصندوق صافي صفر.
      res.movements.push(mv('deposit', 'in', t, { date: input.date, party: null, note: 'من مالي الشخصي — يغطي المصروف', fund: 'cash' }));
      res.movements.push(mv('expense', 'out', t, { date: input.date, party: supplier || null, note, fund: 'cash', category: input.category }));
    } else {
      // Q8 من الصندوق.
      res.movements.push(mv('expense', 'out', t, { date: input.date, party: supplier || null, note, fund: input.source, category: input.category }));
      fx.fundDeltas[input.source] = (fx.fundDeltas[input.source] ?? 0) - t;
    }
    return { ...res, ok: true };
  }

  // آجل أو جزئي: Q9 خط مورد بالإجمالي (t)، والجزئي يدفع m فورًا (Q7).
  // أمر المالك 29/12/2026 (البند 3 — كل خطأ يظهر: أصلحه): الفاتورة
  // كلها تدخل الدفاتر مهما كانت طريقة الدفع (عقد النموذج: «الإجمالي
  // يدخل المصاريف مهما كانت طريقة الدفع — الربح يتأثر»، و§8: المصروف
  // بصندوق أو بلا صندوق). قبل هذا كان الآجل بلا قيد أصلاً فلا يدخل
  // الربح إطلاقاً خلافاً للعقدين. القيد: حركة مصروف بلا صندوق
  // بالإجمالي (كإيراد التسليم Q5 بلا صندوق)، والمدفوع نقداً حركة
  // سداد تسدّد الخط — فالمصروف t مرة واحدة والنقد m، لا ازدواج.
  // الفاتورة أول القيد والسداد بعدها (حركة السداد تظل آخر الحركات).
  res.movements.push(
    mv('expense', 'out', t, { date: input.date, party: supplier || null, note, fund: undefined, category: input.category }),
  );
  res.newDebt = {
    party: supplier,
    kind: 'supplier',
    since: input.date,
    ...(input.note ? { note: input.note } : {}),
    side: 'againstYou',
    total: t,
    paid: input.payKind === 'partial' ? input.paidAmount : 0,
    remaining: creditPart,
    dueDate: null,
    overdue: false,
    settled: false,
  };
  fx.payableDelta += creditPart;
  if (input.payKind === 'partial') {
    res.debtPaid = input.paidAmount;
    const m = input.paidAmount;
    if (input.source === 'personal') {
      // Q10 + Q7 بالنقد: الإيداع ثم السداد — الصندوق صافي صفر.
      res.movements.push(mv('deposit', 'in', m, { date: input.date, party: null, note: 'من مالي الشخصي — يغطي المدفوع', fund: 'cash' }));
      res.movements.push(mv('pay', 'out', m, { date: input.date, party: supplier, note: `سداد مدفوع من مصروف ${note}`, fund: 'cash' }));
    } else {
      res.movements.push(mv('pay', 'out', m, { date: input.date, party: supplier, note: `سداد مدفوع من مصروف ${note}`, fund: input.source }));
      fx.fundDeltas[input.source] = (fx.fundDeltas[input.source] ?? 0) - m;
    }
  }
  return { ...res, ok: true };
}

/* ── P-65 — إيداع أو سحب شخصي (OP-OWNER-DEPOSIT / OP-OWNER-WITHDRAWAL) ──
 * concept §5.4: فلوس المالك — لا تأثير على الربح أبدًا (I5). المستدان
 * يصير التزامًا عليك، والسلفة مستحقًا لك.
 */
export interface OwnerMoneyInput {
  direction: 'deposit' | 'withdraw';
  amount: number;
  fund: FundId;
  /** إيداع: 'personal' | 'borrowed'. سحب: 'personal' | 'loan'. */
  kind: 'personal' | 'borrowed' | 'loan';
  name: string;
  date: string;
  note: string;
}

export interface OwnerMoneyResult {
  ok: boolean;
  error?: FormErrorCode;
  movements: Omit<Movement, 'id'>[];
  newDebt: NewDebt | null;
  effect: FormEffect;
}

export function ownerMoney(input: OwnerMoneyInput, today: string): OwnerMoneyResult {
  const fx = emptyEffect();
  const res: OwnerMoneyResult = { ok: false, movements: [], newDebt: null, effect: fx };
  if (!(input.amount > 0)) return { ...res, error: 'E-AMOUNT' };
  if (input.date > today) return { ...res, error: 'E-FUTURE-DATE' };
  const needsName = input.kind === 'borrowed' || input.kind === 'loan';
  if (needsName && !input.name.trim()) return { ...res, error: 'E-NAME-REQUIRED' };
  const name = input.name.trim();

  if (input.direction === 'deposit') {
    // Q10 (من مالي الشخصي) أو Q11 (مبلغ مستدان — التزام عليك).
    res.movements.push(
      mv('deposit', 'in', input.amount, {
        date: input.date,
        party: input.kind === 'borrowed' ? name : null,
        note: input.note || (input.kind === 'borrowed' ? 'مبلغ مستدان من شخص' : 'إيداع من مالي الشخصي'),
        fund: input.fund,
      }),
    );
    if (input.kind === 'borrowed') {
      res.newDebt = {
        party: name,
        kind: 'borrowed',
        since: input.date,
        ...(input.note ? { note: input.note } : {}),
        side: 'againstYou',
        total: input.amount,
        paid: 0,
        remaining: input.amount,
        dueDate: null,
        overdue: false,
        settled: false,
      };
      fx.payableDelta += input.amount;
    }
  } else {
    // Q12 (سحب شخصي) أو Q13 (سلفة لشخص — مستحق لك).
    res.movements.push(
      mv('withdraw', 'out', input.amount, {
        date: input.date,
        party: input.kind === 'loan' ? name : null,
        note: input.note || (input.kind === 'loan' ? 'سلفة لشخص' : 'سحب شخصي'),
        fund: input.fund,
      }),
    );
    if (input.kind === 'loan') {
      res.newDebt = {
        party: name,
        kind: 'loan',
        since: input.date,
        ...(input.note ? { note: input.note } : {}),
        side: 'forYou',
        total: input.amount,
        paid: 0,
        remaining: input.amount,
        dueDate: null,
        overdue: false,
        settled: false,
      };
      fx.receivableDelta += input.amount;
    }
  }
  fx.fundDeltas[input.fund] = (fx.fundDeltas[input.fund] ?? 0) + (input.direction === 'deposit' ? input.amount : -input.amount);
  return { ...res, ok: true };
}

/* ── P-66 — تحويل (OP-TRANSFER) ───────────────────────────────
 * concept §6: المبلغ ومن أين وإلى أين — لا يؤثر على الإجمالي ولا على
 * الربح (Q14).
 */
export interface TransferInput {
  from: FundId;
  to: FundId;
  amount: number;
  date: string;
  note: string;
}

export interface TransferResult {
  ok: boolean;
  error?: FormErrorCode;
  movements: Omit<Movement, 'id'>[];
  effect: FormEffect;
}

export function transfer(input: TransferInput, today: string): TransferResult {
  const fx = emptyEffect();
  const res: TransferResult = { ok: false, movements: [], effect: fx };
  if (!(input.amount > 0)) return { ...res, error: 'E-AMOUNT' };
  if (input.from === input.to) return { ...res, error: 'E-SAME-BOX' };
  if (input.date > today) return { ...res, error: 'E-FUTURE-DATE' };
  res.movements.push(
    mv('transfer', 'transfer', input.amount, {
      date: input.date,
      party: null,
      note: input.note || 'تحويل',
      from: input.from,
      to: input.to,
    }),
  );
  fx.fundDeltas[input.from] = (fx.fundDeltas[input.from] ?? 0) - input.amount;
  fx.fundDeltas[input.to] = (fx.fundDeltas[input.to] ?? 0) + input.amount;
  return { ...res, ok: true };
}
