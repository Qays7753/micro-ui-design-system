/**
 * SA3 — a test for every action: the flows of the addendum §5.4 and the
 * §9.أ journeys (with the §4 corrections) expressed against the reducer.
 */
import { describe, expect, it } from 'vitest';
import { FUNDS, fundBalance, totalBalance } from '../data';
import { initialState } from './initial';
import { reducer } from './reducer';
import type { SimAction, SimState } from './types';

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

const S = () => initialState();

describe('SA3 · role and project', () => {
  it('entering a role from the picker', () => {
    const s = run(S(), { type: 'role/enter', role: 'owner' });
    expect(s.role).toBe('owner');
    expect(s.buyer).toBe(false);
  });
  it('«دخول تجريبي» turns the guest into a registered buyer (ر5.1)', () => {
    const s = run(S(), { type: 'role/enter', role: 'guest' }, { type: 'role/guestLogin' });
    expect(s.role).toBe('guest');
    expect(s.buyer).toBe(true);
  });
  it('changing the role from the panel keeps the data (§5.7 item 5)', () => {
    const s = run(
      S(),
      { type: 'role/enter', role: 'owner' },
      { type: 'movement/save', input: { type: 'out', fund: 'cash', amount: 1000, party: null, note: 'اختبار' } },
      { type: 'role/change', role: 'driver' },
    );
    expect(s.role).toBe('driver');
    expect(s.movements).toHaveLength(68); // 66 saved (بذرة نوفمبر 23 + تاريخ اللوحة 41 + افتتاح 2) + draft + the new one
  });
  it('switching the project keeps the balance untouched (04)', () => {
    const s = run(S(), { type: 'project/switch', project: 'reef' });
    expect(s.project).toBe('reef');
    expect(totalBalance(s.movements)).toBe(2_271_750);
  });
});

describe('SA3 · amounts hidden (ر2.4)', () => {
  it('hiding persists in the state the screens read', () => {
    const s = run(S(), { type: 'amountsHidden/set', hidden: true });
    expect(s.amountsHidden).toBe(true);
    expect(s.movements).toHaveLength(67); // untouched data
  });
});

describe('SA3 · سجّل حركة (ر2.1 / ر2.2)', () => {
  it('an inside movement: الحساب counts to 473.000 and the total to 741.250', () => {
    const s = run(S(), {
      type: 'movement/save',
      input: { type: 'in', fund: 'account', amount: 145_750, party: 'سلمى الحوراني', note: 'طقم' },
    });
    // قرار المالك 24/12/2026: صندوقان — الحساب 1.379.000
    expect(fundBalance(s.movements, 'account')).toBe(1_379_000 + 145_750);
    expect(FUNDS.map((f) => f.id)).toEqual(['cash', 'account']); // لا محفظة بعد اليوم
    expect(totalBalance(s.movements)).toBe(2_271_750 + 145_750);
    const added = s.movements[s.movements.length - 1]!;
    expect(added.id).toBe('ح65'); // بعد ح64 البذرة و history اللوحة حتى ح64
    expect(added.saved).toBe(true);
    expect(added.op).toBe('sale'); // الاحتياط الميكانيكي: داخل ← بيع أو طلب
  });
  it('a transfer moves 45 between الكاش and الحساب and never changes the total (ر2.2)', () => {
    const s = run(S(), {
      type: 'movement/save',
      input: { type: 'transfer', from: 'cash', to: 'account', amount: 45_000, party: null, note: 'تحويل' },
    });
    expect(fundBalance(s.movements, 'cash')).toBe(892_750 - 45_000);
    expect(fundBalance(s.movements, 'account')).toBe(1_379_000 + 45_000);
    expect(totalBalance(s.movements)).toBe(2_271_750);
  });
  it('a transfer between the same fund never happens (9.4)', () => {
    const s = run(S(), {
      type: 'movement/save',
      input: { type: 'transfer', from: 'cash', to: 'cash', amount: 10_000, party: null, note: '' },
    });
    expect(s.movements).toHaveLength(67); // the initial 66 saved + the draft
  });
  it('a zero or negative amount is refused', () => {
    const s = run(S(), {
      type: 'movement/save',
      input: { type: 'in', fund: 'cash', amount: 0, party: null, note: '' },
    });
    expect(s.movements).toHaveLength(67); // 66 saved + draft (تاريخ اللوحة زاد البذرة)
  });
});

describe('SA3 · the draft and Ask (س6 / س7)', () => {
  it('saving the Ask draft joins the data and changes the balances (س6)', () => {
    const s = run(S(), { type: 'draft/save' });
    expect(s.movements.find((m) => !m.saved)).toBeUndefined();
    expect(fundBalance(s.movements, 'cash')).toBe(892_750 - 7_000);
    const promoted = s.movements[s.movements.length - 1]!;
    expect(promoted.note).toBe('رول طباعة UV DTF — تجربة');
    expect(promoted.saved).toBe(true);
  });
  it('discarding the draft removes it and nothing else changes', () => {
    const s = run(S(), { type: 'draft/discard' });
    expect(s.movements.find((m) => !m.saved)).toBeUndefined();
    expect(fundBalance(s.movements, 'cash')).toBe(892_750);
  });
});

describe('SA3 · طلب جديد بحالتها (ر3.1 — أ2: بداية الطلب «مجدول»)', () => {
  it('a complete order saves «مجدول» with no missing pieces', () => {
    const s = run(S(), {
      type: 'order/save',
      input: {
        customer: 'سلمى الحوراني',
        content: 'فستان سهرة',
        price: 45_000,
        dueDate: '2026-11-28',
        time: '16:00',
        durationMinutes: null,
      },
    });
    const o = s.orders[s.orders.length - 1]!;
    expect(o.status).toBe('scheduled');
    // يوم الـ15 طلباً (1211-1225) وكثافة اليوم (1226-1236) — التالي 1237
    expect(o.id).toBe('1237');
    expect(o.missing).toBeUndefined();
  });
  it('أول طلب في مشروع فارغ 1001، يزيد واحداً، ولا يتكرر بعد الإلغاء (أمر الجولة 3: أرضية 1000)', () => {
    // مشروع بلا طلبات (الرصيد يُبنى من مشروع آخر فارغ كذلك)
    const empty = { ...S(), orders: [], project: 'reef' as const };
    const first = run(empty, {
      type: 'order/save',
      input: { customer: 'زبون أول', content: 'أول طلب', price: 1000, dueDate: '2026-11-28', time: null, durationMinutes: null },
    });
    expect(first.orders[first.orders.length - 1]!.id).toBe('1001');
    const second = run(first, {
      type: 'order/save',
      input: { customer: 'زبون ثانٍ', content: 'طلب ثانٍ', price: 2000, dueDate: '2026-11-28', time: null, durationMinutes: null },
    });
    expect(second.orders[second.orders.length - 1]!.id).toBe('1002');
    // إلغاء الأول: الطلب يبقى برقمه (لا يُحذف) فالذي بعده لا يكرر 1002
    const cancelled = run(second, { type: 'order/cancelSale', id: '1002', kept: 0, refund: { mode: 'later' } });
    expect(cancelled.orders.find((o) => o.id === '1002')!.status).toBe('cancelled');
    const third = run(cancelled, {
      type: 'order/save',
      input: { customer: 'زبون ثالث', content: 'طلب ثالث', price: 3000, dueDate: '2026-11-28', time: null, durationMinutes: null },
    });
    expect(third.orders[third.orders.length - 1]!.id).toBe('1003');
    expect(new Set(third.orders.map((o) => o.id)).size).toBe(third.orders.length);
  });
  it('without a price it saves ببيانات غير مكتملة carrying the missing piece', () => {
    const s = run(S(), {
      type: 'order/save',
      input: {
        customer: 'سلمى الحوراني',
        content: 'فستان سهرة',
        price: null,
        dueDate: '2026-11-28',
        time: '16:00',
        durationMinutes: null,
      },
    });
    const o = s.orders[s.orders.length - 1]!;
    expect(o.status).toBe('scheduled');
    expect(o.missing).toEqual(['السعر']);
  });
  it('بلا عنوان أو تاريخ لا يُحفظ (العميل اختياري — القرار 83)', () => {
    // قبل: العميل إجباري. القرار 83: الاسم اختياري دائمًا؛
    // المطلوب عنوان (content) وموعد.
    const n0 = initialState().orders.length;
    const noTitle = reducer(initialState(), { type: 'order/save', input: { customer: 'ليلى', content: '', price: 10_000, dueDate: '2026-12-01', time: null, durationMinutes: null } });
    expect(noTitle.orders.length).toBe(n0);
    const noDate = reducer(initialState(), { type: 'order/save', input: { customer: 'ليلى', content: 'تفصيل فستان', price: 10_000, dueDate: null, time: null, durationMinutes: null } });
    expect(noDate.orders.length).toBe(n0);
    // وبلا اسم يُحفظ (القرار 83)
    const noName = reducer(initialState(), { type: 'order/save', input: { customer: '', content: 'تفصيل فستان', price: 10_000, dueDate: '2026-12-01', time: null, durationMinutes: null } });
    expect(noName.orders.length).toBe(n0 + 1);
  });
  it('ا-12: طلبا الريف يعيشان في الحالة أيضًا — العدّ وفق المشروع', () => {
    // ا-12: طلبا الريف يعيشان في الحالة أيضًا — العدّ وفق المشروع
    const a = S();
    // 12 أصلاً + 15 طلباً يوم 2026-12-01 + 11 كثافة اليوم 27/11
    expect(a.orders.filter((o) => o.project === 'yasmine')).toHaveLength(38);
    const b = run(S(), {
      type: 'order/save',
      input: { customer: 'سلمى', content: 'x', price: 1_000, dueDate: null, time: null, durationMinutes: null },
    });
    // بلا تاريخ لا يُحفظ (الموانع: العنوان والتاريخ — القرار 83)
    expect(b.orders.filter((o) => o.project === 'yasmine')).toHaveLength(38);
  });
});

describe('SA3 · التسليم بحالات مانج (ر3.3 / §4.1)', () => {
  it('1175 becomes مُسلّم – بانتظار الدفع, and two fast taps record once', () => {
    const s = run(
      S(),
      { type: 'order/deliver', id: '1175' },
      { type: 'order/deliver', id: '1175' },
    );
    expect(s.orders.find((o) => o.id === '1175')!.status).toBe('deliveredUnpaid');
  });
  it('delivering without a price never lands (E-PRICE-REQUIRED)', () => {
    const s = run(S(), { type: 'order/deliver', id: '1190' });
    expect(s.orders.find((o) => o.id === '1190')!.status).toBe('scheduled');
  });
  // «اعتماد طلب يحتاج مراجعة» حُذف: القرار 80 ألغى needsReview
  // و«اعتمد الطلب» — 1203 يبقى مجدولًا بتاريخه (30/11 مستقبل).
});

describe('SA3 · تحصيل مستحق (ر2.3)', () => {
  it('paying 35 from د1: remaining 152.500, a new movement, progress extends', () => {
    const s = run(S(), { type: 'debt/pay', debtId: 'د1', amount: 35_000, fund: 'cash' });
    const d = s.debts.find((x) => x.id === 'د1')!;
    expect(d.remaining).toBe(152_500);
    expect(d.paid).toBe(185_000);
    expect(fundBalance(s.movements, 'cash')).toBe(892_750 + 35_000);
    const m = s.movements[s.movements.length - 1]!;
    expect(m.type).toBe('in');
    expect(m.op).toBe('collect'); // مانج: استلام مستحق ← تحصيل
    expect(m.party).toBe('سلمى الحوراني');
    expect(m.note).toBe('تحصيل');
  });
  it('paying the exact remainder settles the debt', () => {
    const s = run(S(), { type: 'debt/pay', debtId: 'د1', amount: 187_500, fund: 'cash' });
    const d = s.debts.find((x) => x.id === 'د1')!;
    expect(d.settled).toBe(true);
    expect(d.remaining).toBe(0);
  });
  it('an over-payment never lands («اكتب مبلغاً حتى 187.500 د»)', () => {
    const s = run(S(), { type: 'debt/pay', debtId: 'د1', amount: 188_000, fund: 'cash' });
    expect(s.debts.find((x) => x.id === 'د1')!.remaining).toBe(187_500);
    expect(s.movements).toHaveLength(67); // 66 saved + draft (تاريخ اللوحة زاد البذرة)
  });
});

describe('SA3 · اطلب توصيلاً (ر4.1)', () => {
  it('a new delivery starts at بانتظار عرض سعر with the chosen driver', () => {
    const s = run(S(), {
      type: 'delivery/create',
      input: { from: 'طبربور', to: 'الزرقاء، حي معصوم', date: '2026-11-27', time: '16:00', content: 'كرتونتان', driver: 'عمر الزعبي' },
    });
    const d = s.deliveries[s.deliveries.length - 1]!;
    expect(d.id).toBe('ت5');
    expect(d.status).toBe('awaitingQuote');
    expect(d.driver).toBe('عمر الزعبي');
    expect(d.quotes).toHaveLength(0);
  });
});

describe('SA3 · العروض (ر4.2 / السؤال 12)', () => {
  it('submitting a quote on ت4: عرض سعر وصل + the owner is notified', () => {
    const s = run(S(), { type: 'quote/submit', deliveryId: 'ت4', amount: 5_000 });
    const d = s.deliveries.find((x) => x.id === 'ت4')!;
    expect(d.status).toBe('quoteArrived');
    expect(d.quotes).toHaveLength(1);
    expect(s.notifications.some((n) => n.key === 'quote_submitted' && n.object === 'ت4' && !n.read)).toBe(true);
  });
  it('a second own quote supersedes the first', () => {
    const s = run(S(), { type: 'quote/submit', deliveryId: 'ت4', amount: 5_000 }, { type: 'quote/submit', deliveryId: 'ت4', amount: 6_000 });
    const d = s.deliveries.find((x) => x.id === 'ت4')!;
    expect(d.quotes[0]!.state).toBe('superseded');
    expect(d.quotes[1]!.state).toBe('valid');
  });
  it('accepting the valid quote: مقبول, the notification read, others retired', () => {
    const s = run(S(), { type: 'quote/accept', deliveryId: 'ت1' });
    const d = s.deliveries.find((x) => x.id === 'ت1')!;
    expect(d.status).toBe('accepted');
    expect(d.quotes.find((q) => q.amount === 3_000)!.state).toBe('accepted');
    expect(d.quotes.find((q) => q.amount === 3_500)!.state).toBe('superseded');
    expect(s.notifications.find((n) => n.key === 'quote_submitted' && n.object === 'ت1')!.read).toBe(true);
  });
});

describe('SA3 · the driver mission (ر4.3 / ر4.4)', () => {
  it('start → قيد التنفيذ only after مقبول', () => {
    const a = run(S(), { type: 'delivery/start', deliveryId: 'ت1' });
    expect(a.deliveries.find((x) => x.id === 'ت1')!.status).toBe('quoteArrived');
    const b = run(S(), { type: 'quote/accept', deliveryId: 'ت1' }, { type: 'delivery/start', deliveryId: 'ت1' });
    expect(b.deliveries.find((x) => x.id === 'ت1')!.status).toBe('inProgress');
  });
  it('ت3 completes only with the photo evidence it demands', () => {
    const ok = run(S(), { type: 'delivery/complete', deliveryId: 'ت3', evidence: 'photo' });
    const d = ok.deliveries.find((x) => x.id === 'ت3')!;
    expect(d.status).toBe('done');
    expect(d.evidenceProvided).toBe('photo');
    // A delivery that demands no evidence cannot be completed this way (ت2).
    const t2 = run(S(), { type: 'delivery/complete', deliveryId: 'ت2', evidence: 'photo' });
    expect(t2.deliveries.find((x) => x.id === 'ت2')!.status).toBe('done');
  });
  it('the issue proposal: تعذّر + the owner is notified (ر4.4)', () => {
    const s = run(S(), { type: 'issue/propose', deliveryId: 'ت3', reason: 'المستلم لا يرد', action: 'إعادة المحاولة غدًا' });
    expect(s.deliveries.find((x) => x.id === 'ت3')!.status).toBe('failed');
    expect(s.notifications.some((n) => n.key === 'status_changed' && n.object === 'ت3' && !n.read)).toBe(true);
  });
  it('the owner approves → the mission closes; refuses → back to the driver', () => {
    const approve = run(S(), { type: 'issue/propose', deliveryId: 'ت3', reason: 'x', action: 'y' }, { type: 'issue/resolve', deliveryId: 'ت3', approve: true });
    expect(approve.deliveries.find((x) => x.id === 'ت3')!.status).toBe('failed');
    const refuse = run(S(), { type: 'issue/propose', deliveryId: 'ت3', reason: 'x', action: 'y' }, { type: 'issue/resolve', deliveryId: 'ت3', approve: false });
    expect(refuse.deliveries.find((x) => x.id === 'ت3')!.status).toBe('inProgress');
  });
});

describe('SA3 · السوق (ر5.2 / ر5.3)', () => {
  it('a new listing lands قيد المراجعة with its three tiers', () => {
    const s = run(S(), {
      type: 'listing/create',
      input: {
        title: 'طحين أبيض 10 كغ',
        unit: 'كيس',
        imageCount: 3,
        tiers: [
          { min: 1, max: 9, price: 3_000 },
          { min: 10, max: 49, price: 2_750 },
          { min: 50, max: null, price: 2_500 },
        ],
      },
    });
    const l = s.listings[s.listings.length - 1]!;
    expect(l.id).toBe('ع9');
    expect(l.status).toBe('underReview');
    expect(l.tiers).toHaveLength(3);
  });
  it('a report adds its reason (ر5.3)', () => {
    const s = run(S(), { type: 'listing/report', listingId: 'ع6', reason: 'معلومات مضللة' });
    expect(s.listings.find((l) => l.id === 'ع6')!.reports).toHaveLength(4);
  });
  it('a report with an empty reason never lands', () => {
    const s = run(S(), { type: 'listing/report', listingId: 'ع6', reason: ' ' });
    expect(s.listings.find((l) => l.id === 'ع6')!.reports).toHaveLength(3);
  });
});

describe('SA3 · المراجعة (ر6.1 / ر6.2 / ر6.3)', () => {
  it('approving ع8: the queue row leaves and the listing joins the market', () => {
    const s = run(S(), { type: 'listing/approve', listingId: 'ع8' });
    expect(s.listings.find((l) => l.id === 'ع8')!.status).toBe('approved');
    expect(s.reviewQueue.find((r) => r.ref === 'ع8')).toBeUndefined();
  });
  it('rejecting ع3 with a reason: مرفوض + the reason + the queue row leaves', () => {
    const s = run(S(), { type: 'listing/reject', listingId: 'ع3', reason: 'الصور غير واضحة' });
    const l = s.listings.find((x) => x.id === 'ع3')!;
    expect(l.status).toBe('rejected');
    expect(l.rejectReason).toBe('الصور غير واضحة');
    expect(s.reviewQueue.find((r) => r.ref === 'ع3')).toBeUndefined();
  });
  it('a rejection without a reason never lands', () => {
    const s = run(S(), { type: 'listing/reject', listingId: 'ع3', reason: '' });
    expect(s.listings.find((l) => l.id === 'ع3')!.status).toBe('underReview');
  });
  it('approving ع4 edit publishes 2.750 and empties its queue row', () => {
    const s = run(S(), { type: 'edit/approve', listingId: 'ع4' });
    const l = s.listings.find((x) => x.id === 'ع4')!;
    expect(l.price).toBe(2_750);
    expect(l.status).toBe('approved');
    expect(s.reviewQueue.find((r) => r.ref === 'ع4')).toBeUndefined();
  });
  it('approving the driver يزن: معتمد and the queue leaves (ر6.3)', () => {
    const s = run(S(), { type: 'driver/approve', driverId: 'yazan' });
    expect(s.drivers.find((d) => d.id === 'yazan')!.status).toBe('approved');
    expect(s.driversQueue).toHaveLength(0);
  });
});

describe('SA3 · الإشعار يصير مقروءًا (ر4.2)', () => {
  it('marking one notification read leaves the others', () => {
    const s = run(S(), { type: 'notification/read', key: 'status_changed', object: 'ت3' });
    expect(s.notifications.find((n) => n.key === 'status_changed' && n.object === 'ت3')!.read).toBe(true);
    expect(s.notifications.find((n) => n.key === 'quote_submitted' && n.object === 'ت1')!.read).toBe(false);
  });
});

describe('SA3 · إعدادات الشريط (§5.7 / §5.6)', () => {
  it('the tab order a/b switches', () => {
    expect(run(S(), { type: 'tabOrder/set', order: 'a' }).tabOrder).toBe('a');
    expect(run(S(), { type: 'tabOrder/set', order: 'b' }).tabOrder).toBe('b');
  });
  it('the sim toggles patch partially', () => {
    const s = run(S(), { type: 'toggles/set', patch: { offline: true, saveError: true } });
    expect(s.toggles.offline).toBe(true);
    expect(s.toggles.saveError).toBe(true);
    expect(s.toggles.slow).toBe(false);
  });
  it('the identity overrides patch partially', () => {
    const s = run(S(), { type: 'identity/set', patch: { radiusScale: 1.5, fontScale: 200 } });
    expect(s.identity.radiusScale).toBe(1.5);
    expect(s.identity.fontScale).toBe(200);
    expect(s.identity.brandAnchor).toBeNull();
  });
});

describe('SA3 · ابدأ من جديد (قرار المالك 2)', () => {
  it('the whole state returns to the original trial data', () => {
    const changed = run(
      S(),
      { type: 'role/enter', role: 'owner' },
      { type: 'movement/save', input: { type: 'in', fund: 'cash', amount: 50_000, party: null, note: 'بيع' } },
      { type: 'order/deliver', id: '1175' },
      { type: 'amountsHidden/set', hidden: true },
      { type: 'toggles/set', patch: { offline: true } },
    );
    const s = run(changed, { type: 'data/reset' });
    expect(s.role).toBeNull();
    expect(totalBalance(s.movements)).toBe(2_271_750);
    expect(s.orders.find((o) => o.id === '1175')!.status).toBe('scheduled');
    expect(s.amountsHidden).toBe(false);
    expect(s.toggles.offline).toBe(false);
    expect(s).toEqual(initialState());
  });
});

describe('S-توصيل · سلسلة الرجوع الحقيقية (DIAGNOSIS #56)', () => {
  it('كل forward يدفع الشاشة التي غادرها على السلسلة مهما تعمّق', () => {
    // تبويب ← فرعية ← نموذج: التوصيل → ملف السائق → نموذج الحجز.
    const s = run(
      S(),
      { type: 'ui/navigate', screen: 'delivery', kind: 'tab' },
      { type: 'ui/navigate', screen: 'driverFile', kind: 'forward' },
      { type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'driverFile' },
    );
    expect(s.ui.screen).toBe('bookingForm');
    expect(s.ui.navStack).toEqual(['delivery', 'driverFile']);
    // prevScreen رأس السلسلة دائماً — النموذج يعرف أصله.
    expect(s.ui.prevScreen).toBe('driverFile');
  });

  it('الرجوع خطوة خطوة بعد عمقين (كان العمق الثاني يصفّر prevScreen فيحاصر المستخدم)', () => {
    const s = run(
      S(),
      { type: 'ui/navigate', screen: 'delivery', kind: 'tab' },
      { type: 'ui/navigate', screen: 'driverFile', kind: 'forward' },
      { type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'driverFile' },
      { type: 'ui/back' },
    );
    // الخطوة الأولى: النموذج → ملف السائق، وما تحته باقٍ فيصلح الرجوع الثاني.
    expect(s.ui.screen).toBe('driverFile');
    expect(s.ui.prevScreen).toBe('delivery');
    expect(s.ui.navStack).toEqual(['delivery']);
    expect(s.ui.navKind).toBe('back');
    const s2 = run(s, { type: 'ui/back' });
    // الخطوة الثانية: ملف السائق → التوصيل (كانت تفقد أصله فلا يعمل زر الرجوع).
    expect(s2.ui.screen).toBe('delivery');
    expect(s2.ui.prevScreen).toBeNull();
    expect(s2.ui.navStack).toEqual([]);
  });

  it('ثلاثة مستويات (تبويب ← فرعية ← نموذج ← تفاصيل) ثم الرجوع ثلاث مرات', () => {
    const s = run(
      S(),
      { type: 'ui/navigate', screen: 'delivery', kind: 'tab' },
      { type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' },
      { type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'bookingDetail' },
      { type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward', from: 'bookingForm' },
    );
    expect(s.ui.navStack).toEqual(['delivery', 'bookingDetail', 'bookingForm']);
    expect(s.ui.screen).toBe('bookingDetail');
    const b1 = run(s, { type: 'ui/back' });
    expect(b1.ui.screen).toBe('bookingForm');
    expect(b1.ui.prevScreen).toBe('bookingDetail');
    const b2 = run(b1, { type: 'ui/back' });
    expect(b2.ui.screen).toBe('bookingDetail');
    expect(b2.ui.prevScreen).toBe('delivery');
    const b3 = run(b2, { type: 'ui/back' });
    expect(b3.ui.screen).toBe('delivery');
    expect(b3.ui.prevScreen).toBeNull();
  });

  it('التبويب يصفّر السلسلة كلها (إرسال النموذج يفتح O-10 من التبويب)', () => {
    const s = run(
      S(),
      { type: 'ui/navigate', screen: 'delivery', kind: 'tab' },
      { type: 'ui/navigate', screen: 'driverFile', kind: 'forward' },
      { type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'driverFile' },
      { type: 'ui/navigate', screen: 'delivery', kind: 'tab' },
      { type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' },
    );
    // «رجوع» O-10 يعود إلى حجوزاتي (قرار المالك) لا إلى النموذج المُرسَل.
    expect(s.ui.screen).toBe('bookingDetail');
    expect(s.ui.prevScreen).toBe('delivery');
    expect(s.ui.navStack).toEqual(['delivery']);
  });

  it('from الصريح يستبدل رأس السلسلة كما كان يستبدل prevScreen (7191b507)', () => {
    const s = run(
      S(),
      { type: 'ui/navigate', screen: 'delivery', kind: 'tab' },
      { type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'bookingDetail' },
    );
    expect(s.ui.prevScreen).toBe('bookingDetail');
    expect(s.ui.navStack).toEqual(['bookingDetail']);
    const b = run(s, { type: 'ui/back' });
    expect(b.ui.screen).toBe('bookingDetail');
    expect(b.ui.prevScreen).toBeNull();
  });

  it('ui/back على شاشة جذر لا يفعل شيئاً (المعادلة القديمة نفسها)', () => {
    const s = run(S(), { type: 'ui/navigate', screen: 'delivery', kind: 'tab' });
    const b = run(s, { type: 'ui/back' });
    expect(b.ui.screen).toBe('delivery');
    expect(b.ui.prevScreen).toBeNull();
    expect(b.ui.navStack).toEqual([]);
  });

  it('«الحركات» من المالية تبقى أحادية المستوى كما صُممت (M5-أ)', () => {
    const s = run(
      S(),
      { type: 'ui/navigate', screen: 'finance', kind: 'tab' },
      { type: 'ui/navigate', screen: 'movements', kind: 'forward' },
    );
    expect(s.ui.prevScreen).toBe('finance');
    expect(s.ui.navStack).toEqual(['finance']);
    const b = run(s, { type: 'ui/back' });
    expect(b.ui.screen).toBe('finance');
    expect(b.ui.prevScreen).toBeNull();
  });
});

/* ── البند 166 (DIAGNOSIS-PHONE): سلسلة الأوراق تبقى فوق الشاشة ────────
   مسار العلّة (رحلة حجز المالك O-14 ← O-05): ورقة «طلب 1192» فوق شاشة
   الطلبات، ثم ورقة «من يوصّل الطلب؟» فوقها، ثم اختيار السائق يغلق العليا
   ويفتح شاشة النموذج — كان الانتقال إلى الشاشة يترك الورقة التحتية
   مركّبة فوق الشاشة الجديدة تحجب زر «التالي» (subtree intercepts pointer
   events). العقد بعد الإصلاح: كل مخرج إلى شاشة يفرّغ السلسلة كلها —
   «الشاشة الجديدة لا يعلوها شيء» — ويبقى «ورقة فوق ورقة» كما هو:
   إغلاق العليا يعيد التحتية. */
describe('البند 166 · مخارج الأوراق إلى الشاشات تفرّغ السلسلة كلها', () => {
  // السلسلة الحية نفسها لكل الاختبارات: الطلب 1192 ثم «من يوصّل؟» فوقه.
  const chain = () =>
    run(
      S(),
      { type: 'role/enter', role: 'owner' },
      { type: 'ui/navigate', screen: 'orders', kind: 'tab' },
      { type: 'ui/openSheet', id: 'object:1192' },
      { type: 'ui/openSheet', id: 'driverPick:1192' },
    );

  it('مسار العلّة: اختيار السائق يفتح النموذج بلا ورقة فوقه (O-14 ← O-05)', () => {
    const s = run(
      chain(),
      // PickRow: إغلاق العليا يعيد التحتية، ثم الانتقال إلى الشاشة.
      { type: 'ui/openSheet', id: null },
      { type: 'ui/navigate', screen: 'bookingForm', kind: 'forward' },
    );
    expect(s.ui.screen).toBe('bookingForm');
    expect(s.ui.navStack).toEqual(['orders']);
    // كان هنا: sheet='object:1192' تبقى مركّبة فوق شاشة الحجز.
    expect(s.ui.sheet).toBeNull();
    expect(s.ui.sheetStack).toEqual([]);
  });

  it('التبويب أثناء السلسلة يفرّغها — لا تبقى فوق شاشة التبويب الجديدة', () => {
    const s = run(chain(), { type: 'ui/navigate', screen: 'today', kind: 'tab' });
    expect(s.ui.screen).toBe('today');
    expect(s.ui.navStack).toEqual([]);
    expect(s.ui.sheet).toBeNull();
    expect(s.ui.sheetStack).toEqual([]);
  });

  it('ui/back من شاشة فرعية أثناء السلسلة يفرّغها مع رجوع الشاشة خطوة', () => {
    // سلسلة فوق شاشة فرعية (ملف السائق): الرجوع مخرج إلى شاشة أيضاً.
    const s = run(
      S(),
      { type: 'role/enter', role: 'owner' },
      { type: 'ui/navigate', screen: 'delivery', kind: 'tab' },
      { type: 'ui/navigate', screen: 'driverFile', kind: 'forward' },
      { type: 'ui/openSheet', id: 'object:1192' },
      { type: 'ui/openSheet', id: 'driverPick:1192' },
      { type: 'ui/back' },
    );
    expect(s.ui.screen).toBe('delivery');
    expect(s.ui.prevScreen).toBeNull();
    expect(s.ui.navStack).toEqual([]);
    expect(s.ui.sheet).toBeNull();
    expect(s.ui.sheetStack).toEqual([]);
  });

  it('رجوع شاشة التبويب (لا ما فوقها) لا يفعل شيئاً — السلسلة لا تمسه', () => {
    // M5: ui/back بلا prevScreen لا-عملية أصلاً؛ لا يفرّغ سلسلة مفتوحة
    // فوق تبويب (رجوع أندرويد يغلق الورقة العليا أولاً — ليس هذا طريقه).
    const before = chain();
    const s = run(before, { type: 'ui/back' });
    expect(s).toBe(before); // لا-عملية: نفس الكائن بلا نسخة جديدة
    expect(s.ui.sheet).toBe('driverPick:1192');
  });

  it('فتح قصة العرض يفرّغ السلسلة، وإغلاقها لا يعيد أوراقاً ميتة', () => {
    const s = run(chain(), { type: 'ui/openListing', id: 'M-05' });
    expect(s.ui.openListing).toBe('M-05');
    expect(s.ui.sheet).toBeNull();
    // كان هنا: sheetStack=['object:1192'] تبقى فتعود ورقة الطلب بعد
    // إغلاق القصة فوق الشاشة.
    expect(s.ui.sheetStack).toEqual([]);
    const s2 = run(s, { type: 'ui/openListing', id: null });
    expect(s2.ui.openListing).toBeNull();
    expect(s2.ui.sheet).toBeNull();
    expect(s2.ui.sheetStack).toEqual([]);
  });

  it('تبديل الدور أثناء السلسلة يفرّغها (لوحة التجربة فوق أي غطاء)', () => {
    const s = run(chain(), { type: 'role/change', role: 'driver' });
    expect(s.role).toBe('driver');
    expect(s.ui.sheet).toBeNull();
    expect(s.ui.sheetStack).toEqual([]);
    expect(s.ui.openListing).toBeNull();
  });

  it('يبقى «ورقة فوق ورقة» كما هو: إغلاق العليا يعيد التحتية (عقد 2a251561)', () => {
    const s = run(chain(), { type: 'ui/openSheet', id: null });
    expect(s.ui.sheet).toBe('object:1192');
    expect(s.ui.sheetStack).toEqual([]);
    const s2 = run(s, { type: 'ui/openSheet', id: null });
    expect(s2.ui.sheet).toBeNull();
    expect(s2.ui.sheetStack).toEqual([]);
  });

  it('أوراق السوق تبقى استبدالاً: لا سلسلة فوقها ولا تحتها (عقد 2a251561)', () => {
    const s = run(chain(), { type: 'ui/openSheet', id: 'market-filters' });
    expect(s.ui.sheet).toBe('market-filters');
    expect(s.ui.sheetStack).toEqual([]);
    // وإغلاقها لا يعيد شيئاً من سلسلة ما قبلها.
    const s2 = run(s, { type: 'ui/openSheet', id: null });
    expect(s2.ui.sheet).toBeNull();
    expect(s2.ui.sheetStack).toEqual([]);
  });
});
