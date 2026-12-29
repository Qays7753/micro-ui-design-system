/**
 * paymentSchedule.test.ts — كاسر منطق «مواعيد الدفع» L1 إلى L11
 * (MICRO-PAYMENTS-REVIEW-LOGIC-1.1 §2). الحساب أولًا بلا واجهة:
 * الموعد ودفعاته، وتاريخ استحقاق اختياري على «عليك»، و«يبقى
 * بعدها» في دالة واحدة. القسم 1 من ملف المنطق يخص مستودع
 * التطبيق ويُتجاهل هنا.
 */
import { describe, expect, test } from 'vitest';
import { EXPENSE_CATEGORIES } from '../texts';
import {
  groupOccurrences,
  isNearing,
  lapsedWindow,
  monthlyDueOn,
  occurrenceView,
  occurrencesOf,
  remainsAfterwards,
  type PaymentOccurrence,
  type PaymentSchedule,
} from './paymentSchedule';

const TODAY = '2026-11-27';

/** موعد مرجعي: إيجار شهري 45.000 د يستحق أول الشهر. */
const rent: PaymentSchedule = {
  id: 'P1',
  name: 'إيجار المحل',
  amount: 45_000,
  firstDueOn: '2026-10-01',
  repeat: 'monthly',
  category: 'إيجار',
  stoppedOn: null,
  source: 'user',
};

/** دفعة مخزنة (مدفوعة مثلًا) — الفريد على (الموعد، dueOn). */
function occ(scheduleId: string, dueOn: string, state: PaymentOccurrence['state'] = 'open'): PaymentOccurrence {
  return { id: `${scheduleId}:${dueOn}`, scheduleId, dueOn, amount: 45_000, state };
}

describe('L1 — PS-1: الشهري يستحق في رقم اليوم نفسه', () => {
  test('أول كل شهر من بداية 1/10: نوفمبر وديسمبر ويناير', () => {
    expect(monthlyDueOn('2026-10-01', 1)).toBe('2026-11-01');
    expect(monthlyDueOn('2026-10-01', 2)).toBe('2026-12-01');
    expect(monthlyDueOn('2026-10-01', 3)).toBe('2027-01-01');
  });
});

describe('L2 — PS-1: اليوم غير الموجود في الشهر القصير', () => {
  test('31 يناير ← 28 فبراير (2026 ليست كبيسة) ← 31 مارس', () => {
    expect(monthlyDueOn('2026-01-31', 1)).toBe('2026-02-28');
    expect(monthlyDueOn('2026-01-31', 2)).toBe('2026-03-31');
    // والسنة الكبيسة: 31/1/2028 ← 29/2/2028
    expect(monthlyDueOn('2028-01-31', 1)).toBe('2028-02-29');
  });
});

describe('L3 — 2.3: فريد على (الموعد، dueOn) والحالة محسوبة لا مخزنة', () => {
  test('لا تتكرر دفعة شهر واحد — المخزنة تعود كما هي والجديدة تولد مرة', () => {
    const existing = [occ('P1', '2026-10-01', 'paid'), occ('P1', '2026-11-01', 'paid')];
    const list = occurrencesOf(rent, existing, TODAY);
    const novembers = list.filter((o) => o.dueOn === '2026-11-01');
    expect(novembers).toHaveLength(1);
    expect(novembers[0]!.state).toBe('paid');
    // دفعات البداية إلى اليوم تولد كلها (أكتوبر ونوفمبر من
    // المخزن + لا شيء جديد مفتوح قبل اليوم من مولد الشهر).
    expect(list.filter((o) => o.dueOn === '2026-12-01')).toHaveLength(1);
  });
  test('«قادم» و«اليوم» و«فات موعده» تُحسب من التاريخ', () => {
    expect(occurrenceView('2026-11-26', TODAY)).toBe('overdue');
    expect(occurrenceView(TODAY, TODAY)).toBe('today');
    expect(occurrenceView('2026-11-28', TODAY)).toBe('upcoming');
  });
});

describe('L4 — PS-2/2.1: تذكير لا قيد — المصدر دين بلا تاريخ لا يظهر', () => {
  test('الموعد المصدر debt له linkedDebtId، والمستخدم عادي', () => {
    const debtSchedule: PaymentSchedule = { ...rent, id: 'P2', source: 'debt', linkedDebtId: 'د3', name: 'دين المورد' };
    expect(debtSchedule.linkedDebtId).toBe('د3');
    expect(rent.source).toBe('user');
    // الفلترة على المصدرين مسؤولية القائمة (تُختبر في الشاشة).
  });
});

describe('L5 — 3.1-2/2.5: «عليك حتى آخر الشهر»', () => {
  test('مجموع المفتوح المستحق حتى آخر شهر اليوم', () => {
    const open = [
      { dueOn: '2026-11-28', amount: 205_000 },
      { dueOn: '2026-11-30', amount: 250_000 },
      { dueOn: '2026-12-15', amount: 45_000 }, // خارج الشهر
      { dueOn: '2026-11-20', amount: 45_000 }, // ماضٍ مفتوح — يدخل
    ];
    const r = remainsAfterwards(595_500, open, TODAY);
    // 595.500 − (45 + 205 + 250) = 95.500 حتى آخر نوفمبر.
    expect(r).toBe(95_500);
  });
  test('صندوق غير معروف الرصيد: يُخفى (null)', () => {
    expect(remainsAfterwards(null, [{ dueOn: TODAY, amount: 45_000 }], TODAY)).toBeNull();
  });
});

describe('L6 — §2.5 المثال الحرفي: 95.500', () => {
  test('595.500 − (45.000 + 205.000 + 250.000) = 95.500', () => {
    const open = [
      { dueOn: '2026-11-01', amount: 45_000 },
      { dueOn: '2026-11-10', amount: 205_000 },
      { dueOn: '2026-11-25', amount: 250_000 },
    ];
    expect(remainsAfterwards(595_500, open, TODAY)).toBe(95_500);
  });
});

describe('L7 — §2.5: الناتج السالب «ينقصك»', () => {
  test('رصيد أقل من المستحق: ناتج سالب', () => {
    const open = [{ dueOn: '2026-11-10', amount: 205_000 }];
    expect(remainsAfterwards(100_000, open, TODAY)).toBe(-105_000);
  });
});

describe('L8 — 2.6: سؤال الانقطاع المجمّع', () => {
  test('شهران فاتا أو أكثر: نافذة بعدد ومدى ومجموع — ولا شيء يُفترض مدفوعًا', () => {
    const w = lapsedWindow(rent, [], TODAY);
    // من 1/10 إلى اليوم: أكتوبر ونوفمبر مفتوحتان (نوفمبر لم يحن).
    expect(w).not.toBeNull();
    expect(w!.count).toBe(2);
    expect(w!.firstDueOn).toBe('2026-10-01');
    expect(w!.total).toBe(90_000);
    // دفعة واحدة فاتت: لا سؤال مجمّع.
    const w2 = lapsedWindow({ ...rent, firstDueOn: '2026-11-01' }, [], TODAY);
    expect(w2).toBeNull();
    // المدفوعة لا تدخل: لا شيء يُفترض مدفوعًا والعكس صحيح.
    const w3 = lapsedWindow(rent, [occ('P1', '2026-10-01', 'paid')], TODAY);
    expect(w3).toBeNull();
  });
});

describe('L9 — 2.7: التنبيه قبل الموعد بثلاثة أيام', () => {
  test('اليوم وقبله بثلاثة داخل النافذة، الرابع خارجها، والماضي خارجها', () => {
    expect(isNearing({ ...occ('P1', '2026-11-27') }, TODAY)).toBe(true);
    expect(isNearing({ ...occ('P1', '2026-11-30') }, TODAY)).toBe(true);
    expect(isNearing({ ...occ('P1', '2026-12-01') }, TODAY)).toBe(false);
    expect(isNearing({ ...occ('P1', '2026-11-26') }, TODAY)).toBe(false);
    expect(isNearing({ ...occ('P1', '2026-11-27', 'paid') }, TODAY)).toBe(false);
  });
});

describe('L10 — 3.1-3: تجميع «فات موعدها» و«هذا الأسبوع» و«لاحقاً هذا الشهر»', () => {
  test('التصنيف بالتاريخ: المجموعات الفارغة لا تظهر', () => {
    /* conf93 ج3-3: الأسبوع ينتهي السبت (اليوم جمعة 27/11 —
     *  السبت 28/11)، ولاحقًا هذا الشهر حتى 30/11، والشهر
     *  القادم حتى آخر ديسمبر، ولا شيء بعده. */
    const list = [
      occ('P1', '2026-11-20'), // فات
      occ('P1', '2026-11-28'), // هذا الأسبوع (السبت نفسه)
      occ('P1', '2026-11-29'), // لاحقًا هذا الشهر
      occ('P1', '2026-12-20'), // الشهر القادم
    ];
    const g = groupOccurrences(list, TODAY);
    expect(g.map((x) => x.kind)).toEqual(['overdue', 'thisWeek', 'restOfMonth', 'nextMonth']);
    // ما بعد الشهر القادم لا يُعرض أصلًا
    const g3 = groupOccurrences([occ('P1', '2027-02-01')], TODAY);
    expect(g3).toHaveLength(0);
    // المدفوعة لا تدخل التجميع أصلًا.
    const g2 = groupOccurrences([occ('P1', '2026-11-20', 'paid')], TODAY);
    expect(g2).toHaveLength(0);
  });
});

describe('L11 — 2.3: الأصناف والافتراضي والتكرار', () => {
  test('الافتراضي «أخرى» ومن R-10، والتكرار none أو monthly', () => {
    /* أمر المالك 29/12/2026 (البند 8): SCHEDULE_CATEGORIES حُذفت —
     *  الأصناف من EXPENSE_CATEGORIES نفسها (قائمة واحدة للنماذج
     *  ومواعيد الدفع والتقارير والفلاتر)، و«أخرى» آخرها. */
    expect(EXPENSE_CATEGORIES.map((c) => c.label)).toContain('إيجار');
    expect(EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1]!.label).toBe('أخرى');
    expect(EXPENSE_CATEGORIES.map((c) => c.label)).toEqual([
      'مواد وتغليف', 'كهرباء ومياه', 'غاز', 'إيجار', 'رواتب وأجور', 'اشتراكات',
      'تنقّل', 'إعلانات', 'أدوات', 'معدات', 'أخرى',
    ]);
    const once: PaymentSchedule = { ...rent, repeat: 'none' };
    const list = occurrencesOf(once, [], TODAY);
    expect(list).toHaveLength(1);
    expect(list[0]!.dueOn).toBe(once.firstDueOn);
  });
});
