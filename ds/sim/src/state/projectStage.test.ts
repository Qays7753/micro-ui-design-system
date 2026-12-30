/**
 * projectStage.test.ts — MICRO-R8 (القسم 4: المشروع الجديد): مراحل
 * المشروع واختبار لكل حالة — السيناريو العادي 'active' ولا تتغيّر
 * بياناته؛ 'empty' و'none' ببيانات فارغة فعلاً وZman Greens محفوظة
 * كاملة؛ الدخول مرتين لا يمس النسخة؛ 'active' يستعدها؛ أول طلب يجعل
 * المرحلة 'active' من البيانات وحدها؛ وproject/wipe يؤدي إلى 'empty'.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { initialState } from './initial';
import { reducer } from './reducer';
import { fundOpeningKnown, hasSaleOrExpense, openingUnasked, projectIsEmpty, projectStage } from './projectStage';
import type { SimAction, SimState } from './types';

const S = () => initialState();

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

const enter = (stage: 'none' | 'empty' | 'active'): SimAction => ({ type: 'project/enter-stage', stage });

/** بيانات المالك كلها فارغة فعلاً (وليس علم واجهة) — والمنتجات في
 *  الدخول من صفحة السيناريوهات؛ project/wipe القائم لا يمسها. */
function expectTrulyEmpty(s: SimState, withProducts = true) {
  expect(s.movements).toEqual([]);
  expect(s.debts).toEqual([]);
  expect(s.deliveries).toEqual([]);
  expect(s.orders.filter((o) => o.project === 'yasmine')).toEqual([]);
  expect(s.bookings.filter((b) => b.project === 'yasmine')).toEqual([]);
  expect(s.paymentSchedules).toEqual([]);
  if (withProducts) expect(s.products).toEqual([]);
  expect(projectIsEmpty(s)).toBe(true);
}

afterEach(() => {
  window.localStorage.clear();
});

describe('MICRO-R8 — projectStage: مراحل المشروع (القسم 4)', () => {
  it('السيناريو العادي: active — ولا يتغيّر بوجود الفعل (رصيد البداية معروف من بياناته)', () => {
    const s = S();
    expect(projectStage(s)).toBe('active');
    expect(s.openingState).toBeUndefined();
    expect(openingUnasked(s)).toBe(false);
    expect(fundOpeningKnown(s, 'cash')).toBe(true);
    expect(fundOpeningKnown(s, 'account')).toBe(true);
    expect(hasSaleOrExpense(s)).toBe(true);
    expect(s.noProject).toBeUndefined();
    expect(s.stageBackup).toBeUndefined();
  });

  it('enter-stage none: المالك بلا مشروع — بيانات فارغة فعلاً، وZman Greens محفوظة كاملة، والسوق والإدارة والجلسة كما هي', () => {
    const base = S();
    const s = run(base, enter('none'));
    expect(projectStage(s)).toBe('none');
    expect(s.noProject).toBe(true);
    expectTrulyEmpty(s);
    // بيانات Zman Greens المزروعة محفوظة كاملة لا مُغيَّرة.
    expect(s.stageBackup?.movements).toEqual(base.movements);
    expect(s.stageBackup?.orders).toEqual(base.orders);
    expect(s.stageBackup?.debts).toEqual(base.debts);
    expect(s.stageBackup?.bookings).toEqual(base.bookings);
    expect(s.stageBackup?.paymentSchedules).toEqual(base.paymentSchedules);
    expect(s.stageBackup?.products).toEqual(base.products);
    expect(s.stageBackup?.openingState).toBeUndefined();
    // السوق والإدارة وبياناتهما لكل المشاريع — لا تُمَس.
    expect(s.market).toBe(base.market);
    expect(s.admin).toBe(base.admin);
    expect(s.bookingDrivers).toBe(base.bookingDrivers);
    // الطلب الآخر (الريف) باقٍ في الحالة — المسح للمشروع المفتوح وحده.
    expect(s.orders.some((o) => o.project === 'reef')).toBe(true);
    // رصيد البداية: لم يُسأل بعد — «كم معك الآن؟» مكان بطاقة الرصيد.
    expect(s.openingState).toBe('unasked');
    expect(openingUnasked(s)).toBe(true);
    expect(fundOpeningKnown(s, 'cash')).toBe(false);
    // لا يغيّر الدور: الشاشة التي تستعمله ترسل role/change بعده.
    expect(s.role).toBe(base.role);
  });

  it('enter-stage empty: مشروع جديد فارغ باسم مشروعه — نفس البيانات الفارغة، والمشروع موجود', () => {
    const base = S();
    const s = run(base, enter('empty'));
    expect(projectStage(s)).toBe('empty');
    expect(s.noProject).toBe(false);
    expectTrulyEmpty(s);
    expect(s.stageBackup?.movements).toEqual(base.movements);
    expect(s.openingState).toBe('unasked');
    expect(fundOpeningKnown(s, 'cash')).toBe(false);
    expect(hasSaleOrExpense(s)).toBe(false);
    expect(s.ui.sheet).toBeNull();
  });

  it('الدخول مرتين (none ثم empty) لا يكتب فوق النسخة المحفوظة البيانات الفارغة', () => {
    const base = S();
    const s = run(base, enter('none'), enter('empty'));
    expect(projectStage(s)).toBe('empty');
    expect(s.stageBackup?.movements).toEqual(base.movements);
    expect(s.stageBackup?.orders).toEqual(base.orders);
  });

  it('enter-stage active يستعيد Zman Greens كاملة كما كانت — وكل شرائح مشروعها', () => {
    const base = S();
    const s = run(base, enter('none'), enter('active'));
    expect(projectStage(s)).toBe('active');
    expect(s.noProject).toBe(false);
    expect(s.stageBackup).toBeUndefined();
    expect(s.movements).toEqual(base.movements);
    expect(s.orders).toEqual(base.orders);
    expect(s.debts).toEqual(base.debts);
    expect(s.deliveries).toEqual(base.deliveries);
    expect(s.bookings).toEqual(base.bookings);
    expect(s.paymentSchedules).toEqual(base.paymentSchedules);
    expect(s.products).toEqual(base.products);
    expect(s.reviews).toEqual(base.reviews);
    expect(s.pricing).toEqual(base.pricing);
    expect(s.openingState).toBeUndefined();
    expect(fundOpeningKnown(s, 'cash')).toBe(true);
    expect(s.toggles.unknownOpening).toBe(base.toggles.unknownOpening);
  });

  it('active بلا نسخة محفوظة (مشروع مُسح) لا يغيّر شيئاً في البيانات', () => {
    const wiped = run(S(), { type: 'project/wipe' });
    const s = run(wiped, enter('active'));
    expect(s.movements).toEqual(wiped.movements);
    expect(s.orders).toEqual(wiped.orders);
    expect(projectStage(s)).toBe('empty');
  });

  it('من الجديد الفارغ: أول طلب يجعل المرحلة active من البيانات وحدها، ورصيد البداية باقٍ «—» حتى يُكتب', () => {
    const s = run(
      S(),
      enter('empty'),
      { type: 'order/save', input: { customer: 'رنا العبادي', content: 'توزيعة عصارية، عبوة كونكريت', price: 150000, dueDate: '2026-11-28', time: '09:00', durationMinutes: null } },
    );
    expect(projectStage(s)).toBe('active');
    expect(s.stageBackup?.movements.length).toBeGreaterThan(0);
    expect(s.openingState).toBe('unasked');
    expect(fundOpeningKnown(s, 'cash')).toBe(false);
    // ليس بيعاً: بطاقة «مبيعات اليوم» لا تظهر قبل أول بيع أو مصروف.
    expect(hasSaleOrExpense(s)).toBe(false);
  });

  it('أول مبلغ: كتابة «كم معك الآن؟» تصنع حركتَي افتتاح (الصفر بلا حركة، والفارغ «—») — والرصيد معروف', () => {
    const s0 = run(S(), enter('empty'));
    const s = run(s0, { type: 'project/opening', cash: 120000, account: 250000 });
    expect(projectStage(s)).toBe('active');
    expect(s.openingState).toBe('written');
    expect(s.openingUnknown).toEqual([]);
    expect(s.movements.map((m) => [m.op, m.fund, m.amount])).toEqual([
      ['opening', 'cash', 120000],
      ['opening', 'account', 250000],
    ]);
    expect(fundOpeningKnown(s, 'cash')).toBe(true);
    expect(fundOpeningKnown(s, 'account')).toBe(true);
    expect(s.toggles.unknownOpening).toBe(false);
    // الافتتاح حركة مال لا بيع.
    expect(hasSaleOrExpense(s)).toBe(false);
    // صفر حقيقي: كتب صفراً فالصفر جوابه (بلا حركة) — والحقل الفارغ «—».
    const z = run(run(S(), enter('empty')), { type: 'project/opening', cash: 0, account: null });
    expect(z.movements).toEqual([]);
    expect(z.openingState).toBe('written');
    expect(fundOpeningKnown(z, 'cash')).toBe(true);
    expect(fundOpeningKnown(z, 'account')).toBe(false);
  });

  it('«لاحقاً» تتخطى السؤال: الرصيد «—» لا رقم من الحركات وحدها — و«اكتب كم معك» بعده يكتب ما معه الآن', () => {
    const s = run(S(), enter('empty'), { type: 'project/openingSkip' });
    expect(s.openingState).toBe('skipped');
    expect(projectStage(s)).toBe('empty');
    expect(fundOpeningKnown(s, 'cash')).toBe(false);
    // بيع بعدها: الرصيد يبقى «—» (لا 25.000 من الحركة وحدها).
    const sold = run(
      s,
      { type: 'movement/save', input: { type: 'in', fund: 'cash', amount: 25000, party: null, note: '' } },
    );
    expect(projectStage(sold)).toBe('active');
    expect(sold.openingState).toBe('skipped');
    expect(fundOpeningKnown(sold, 'cash')).toBe(false);
    // «اكتب كم معك» بعد البيع: 100.000 الآن = 75.000 افتتاحاً بعد بيع 25.000.
    const written = run(sold, { type: 'project/opening', cash: 100000, account: null });
    expect(written.openingState).toBe('written');
    expect(written.openingUnknown).toEqual(['account']);
    const opening = written.movements.find((m) => m.op === 'opening')!;
    expect(opening.amount).toBe(75000);
    expect(opening.type).toBe('in');
    expect(fundOpeningKnown(written, 'cash')).toBe(true);
    expect(fundOpeningKnown(written, 'account')).toBe(false);
  });

  it('project/wipe يؤدي إلى empty — ياسمين (من الحالة) والريف (بعلمه)، ورصيد بدايته غير مكتوب', () => {
    const base = S();
    const y = run(base, { type: 'project/wipe' });
    expect(projectStage(y)).toBe('empty');
    expect(y.openingState).toBe('unasked');
    // الممسوح: الطلبات والحركات والديون ومواعيد الدفع وحدها.
    expect(y.movements).toEqual([]);
    expect(y.debts).toEqual([]);
    expect(y.orders.filter((o) => o.project === 'yasmine')).toEqual([]);
    expect(y.paymentSchedules).toEqual([]);
    /* أمر المالك (31/12): المسح لا يشمل السوق ولا التوصيل — التوصيلات
       والحجوزات باقية كما هي (تبقى ظاهرة في «التوصيل») والمرحلة مع ذلك
       «فارغ» (شاشة البداية في «مشروعي الآن»). */
    expect(y.deliveries).toBe(base.deliveries);
    expect(y.bookings).toBe(base.bookings);
    expect(projectIsEmpty(y)).toBe(true);
    // MICRO-R8 (البند 3): إشعارات البيانات الممسوحة تذهب معها — والبيانات
    // الممسوحة الطلباتُ وحدها (31/12): إشعار عن طلب من طلبات المشروع يذهب،
    // وإشعارات ما بقي (توصيلات المشروع ت1 وت3، والسوق 20942، وت4 لمشروع
    // آخر، وإشعارات المورد والسائق) لا تتغير.
    const before = S().notifications;
    const withOrderNotice: SimState = {
      ...base,
      notifications: [...before, { key: 'status_changed', role: 'owner', object: '1195', time: '12:00 م', read: false }],
    };
    const wipedWithNotice = run(withOrderNotice, { type: 'project/wipe' });
    expect(wipedWithNotice.notifications.some((n) => n.object === '1195')).toBe(false);
    expect(wipedWithNotice.notifications.some((n) => n.object === 'ت1' && n.key === 'quote_submitted')).toBe(true);
    expect(wipedWithNotice.notifications.some((n) => n.object === '20942' && n.key === 'report_action_taken')).toBe(true);
    expect(wipedWithNotice.notifications.filter((n) => n.role !== 'owner')).toEqual(before.filter((n) => n.role !== 'owner'));
    // والريف كذلك: طلباته وحدها، وحجوزاته باقية.
    const rb = run(S(), { type: 'project/switch', project: 'reef' });
    const r = run(rb, { type: 'project/wipe' });
    expect(projectStage(r)).toBe('empty');
    expect(r.wipedProjects).toEqual(['reef']);
    expect(r.openingState).toBe('unasked');
    expect(r.orders.filter((o) => o.project === 'reef')).toEqual([]);
    expect(r.bookings).toBe(rb.bookings);
    // وإشعارات الريف الممسوح: طلباته بلا إشعارات في البذرة فلا شيء يذهب —
    // إشعارات المشروع الآخر (ياسمين من بعيد) كما هي.
    expect(r.notifications).toEqual(before);
  });

  it('من «بلا مشروع»: «مشروع جديد بسرعة» يجعل المشروع فارغاً (المشروع موجود بلا بيانات)', () => {
    const s = run(S(), enter('none'), { type: 'project/quickCreate', name: 'مشروعي', field: 'عام' });
    expect(projectStage(s)).toBe('empty');
    expect(s.noProject).toBe(false);
    expect(s.admin.quickProjectName).toBe('مشروعي');
    // باسمه: الاسم الذي كتبه المالك في تحريرات الإعدادات باقٍ بعد الدخول
    // (شاشة البداية تعرضه عنواناً) — وباقي ui عاد إلى بدايته.
    expect(s.ui.settingsEdits.nameOverrides.yasmine).toBe('مشروعي');
    expect(s.ui.screen).toBe(S().ui.screen);
    expectTrulyEmpty(s);
  });

  it('enter-stage لا يُستعمل في السيناريو العادي إلا من صفحة السيناريوهات — ولذلك رصيد البداية لا يُكتب ولا يُتخطى فيه', () => {
    const s = run(S(), { type: 'project/opening', cash: 1, account: 1 }, { type: 'project/openingSkip' });
    expect(s.movements).toEqual(S().movements);
    expect(s.openingState).toBeUndefined();
  });
});

describe('المصدر الواحد لمعرفة الرصيد — fundOpeningKnown يقرأ مفتاح اللوحة (البند 1، 31/12/2026)', () => {
  it('مفتاح «افتتاحي غير معروف (الكاش)»: الكاش غير معروف والحساب معروف — والمجموع غير معروف', () => {
    const base = S();
    const on = run(base, { type: 'toggles/set', patch: { unknownOpening: true } });
    expect(fundOpeningKnown(on, 'cash')).toBe(false);
    expect(fundOpeningKnown(on, 'account')).toBe(true);
    expect(fundOpeningKnown(base, 'cash')).toBe(true);
  });

  it('بعد أول مطابقة تُتم (recon/apply بknownFund) يعود الكاش معروفاً — والسيناريو العادي لا يُمس', () => {
    const on = run(S(), { type: 'toggles/set', patch: { unknownOpening: true } });
    const off = run(on, { type: 'recon/apply', opening: null, unexplained: [], knownFund: 'cash' });
    expect(fundOpeningKnown(off, 'cash')).toBe(true);
    expect(off.openingState).toBeUndefined();
    expect(off.openingUnknown).toBeUndefined();
  });

  it('في المشروع الجديد (تُرك الرصيد): المطابقة تكتب المعرفة حيث تُقرأ — الصندوق المحسوب معروف وما عداه «—»', () => {
    const skipped = run(S(), enter('empty'), { type: 'project/openingSkip' });
    expect(fundOpeningKnown(skipped, 'cash')).toBe(false);
    expect(fundOpeningKnown(skipped, 'account')).toBe(false);
    const after = run(skipped, { type: 'recon/apply', opening: null, unexplained: [], knownFund: 'cash' });
    expect(fundOpeningKnown(after, 'cash')).toBe(true);
    expect(fundOpeningKnown(after, 'account')).toBe(false);
    expect(after.openingState).toBe('written');
    expect(after.openingUnknown).toEqual(['account']);
    expect(after.toggles.unknownOpening).toBe(false);
    // الصندوق الآخر بدورته: يصير معروفاً هو أيضاً، ولا يُفسد ما قبله.
    const both = run(after, { type: 'recon/apply', opening: null, unexplained: [], knownFund: 'account' });
    expect(fundOpeningKnown(both, 'cash')).toBe(true);
    expect(fundOpeningKnown(both, 'account')).toBe(true);
    expect(both.openingUnknown).toEqual([]);
  });

  it('المشروع الجديد بعد كتابة الرصيد بصندوق فارغ: المطابقة تعرّف الفارغ وحده', () => {
    const written = run(S(), enter('empty'), { type: 'project/opening', cash: 500_000, account: null });
    expect(fundOpeningKnown(written, 'cash')).toBe(true);
    expect(fundOpeningKnown(written, 'account')).toBe(false);
    const after = run(written, { type: 'recon/apply', opening: null, unexplained: [], knownFund: 'account' });
    expect(fundOpeningKnown(after, 'cash')).toBe(true);
    expect(fundOpeningKnown(after, 'account')).toBe(true);
    expect(after.openingUnknown).toEqual([]);
  });
});
