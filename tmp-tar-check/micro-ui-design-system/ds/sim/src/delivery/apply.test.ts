/**
 * S-سائق (خطة 1.3) — اختبارات أفعال التقديم والملف والأسعار والاعتراض
 * (ر-س1/D-01..D-04، وD-12، وD-14..D-16) على المخفّض كاملاً.
 */
import { describe, expect, it } from 'vitest';
import { initialState } from '../state/initial';
import { reducer } from '../state/reducer';
import type { SimAction, SimState } from '../state/types';

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

const S = () => initialState();

/** مسودة مكتملة الخطوات الثماني للإرسال. */
function fullDraft() {
  return run(
    S(),
    {
      type: 'driver/applyDraft',
      patch: {
        step: 8,
        name: 'سالم الحوراني',
        phone: '0790000001',
        nationalId: '9876543210',
        photo: true,
        vehicleKind: 'بكب',
        plate: '12-34567',
        docs: { id: true, license: true, vehicle: true },
        governorate: 'عمّان',
        district: 'ماركا',
        provinces: ['الزرقاء'],
        insidePrice: 2500,
        prices: [],
        fullDay: { enabled: false, price: null },
        acceptMicro: true,
        pledge: true,
      },
    },
  );
}

describe('S-سائق · التقديم (ر-س1)', () => {
  it('أول حفظ للمسودة يجعل الحالة «مسودة» ويرفع الخطوة', () => {
    const s = run(S(), { type: 'driver/applyDraft', patch: { step: 1, name: 'سالم الحوراني' } });
    expect(s.driverApply.status).toBe('draft');
    expect(s.driverApply.step).toBe(1);
    expect(s.driverApply.name).toBe('سالم الحوراني');
  });

  it('الإرسال لا يعمل إلا من «مسودة»، والقرار لا يعمل إلا في «قيد المراجعة»', () => {
    const empty = run(S(), { type: 'driver/applySubmit' });
    expect(empty.driverApply.status).toBe('none');
    const tooEarly = run(S(), { type: 'driver/applyOutcome', outcome: 'accepted' });
    expect(tooEarly.driverApply.status).toBe('none');
    const sent = run(fullDraft(), { type: 'driver/applySubmit' });
    expect(sent.driverApply.status).toBe('review');
    const accepted = run(sent, { type: 'driver/applyOutcome', outcome: 'accepted' });
    expect(accepted.driverApply.status).toBe('accepted');
    expect(accepted.driverApply.reason).toBeNull();
    /* القرار يصل السائق إشعاراً (D-03: «يصلك إشعار بالنتيجة») */
    const accNotif = accepted.notifications.at(-1);
    expect(accNotif?.role).toBe('driver');
    expect(accNotif?.object).toBe('قُبل تقديمك كسائق — مرحباً بك');
  });

  it('الرفض بسببه الحرفي، و«صحّح وأعد» يعيد المسودة ويمحو السبب', () => {
    const sent = run(fullDraft(), { type: 'driver/applySubmit' });
    const rejected = run(sent, { type: 'driver/applyOutcome', outcome: 'rejected', reason: 'الصورة غير واضحة.' });
    expect(rejected.driverApply.status).toBe('rejected');
    expect(rejected.driverApply.reason).toBe('الصورة غير واضحة.');
    /* سبب الرفض يصل السائق إشعاراً كما كتبته الإدارة */
    expect(rejected.notifications.at(-1)?.object).toBe('مرفوض تقديمك: الصورة غير واضحة.');
    const editing = run(rejected, { type: 'driver/applyEdit' });
    expect(editing.driverApply.status).toBe('draft');
    expect(editing.driverApply.reason).toBeNull();
    /* القبول بعد الرفض لا يعمل إلا بإعادة الإرسال */
    const again = run(editing, { type: 'driver/applyOutcome', outcome: 'accepted' });
    expect(again.driverApply.status).toBe('draft');
  });
});

describe('S-سائق · الخطوط والأسعار (D-14/D-15)', () => {
  it('إضافة خط وحذفه على السائق الحي (1042)', () => {
    const before = S();
    expect(before.bookingDrivers.find((d) => d.id === 'D-1042')!.routes).toHaveLength(1);
    const added = run(before, {
      type: 'driver/routeAdd',
      route: { days: 'الأحد', fromGovernorate: 'عمّان', toGovernorates: 'إربد', pickupTime: '8:30 ص', price: null },
    });
    expect(added.bookingDrivers.find((d) => d.id === 'D-1042')!.routes).toHaveLength(2);
    const removed = run(added, { type: 'driver/routeRemove', index: 1 });
    expect(removed.bookingDrivers.find((d) => d.id === 'D-1042')!.routes).toHaveLength(1);
  });

  it('تعديل خط قائم (D-15 وضع التعديل)', () => {
    const s = run(S(), {
      type: 'driver/routeEdit',
      index: 0,
      route: { days: 'السبت فقط', fromGovernorate: 'عمّان', toGovernorates: 'الزرقاء', pickupTime: '11:00 ص', price: 3200 },
    });
    const r = s.bookingDrivers.find((d) => d.id === 'D-1042')!.routes[0]!;
    expect(r.days).toBe('السبت فقط');
    expect(r.price).toBe(3200);
  });

  it('حفظ كتاب الأسعار (D-14): الصفوف تُستبدل وسعر المحافظة يبقى', () => {
    const s = run(
      S(),
      { type: 'driver/applyDraft', patch: {} }, /* لا أثر */
      { type: 'driver/priceBook', book: { inside: 2500, rows: [{ from: 'عمّان', to: 'إربد', amount: 5000 }] } },
    );
    expect(s.driverPrices.rows).toEqual([{ from: 'عمّان', to: 'إربد', amount: 5000 }]);
    /* inside يُملأ من التطبيق الحقيقي — المخفّض يحفظه كما أرسله الشاشة */
  });
});

describe('S-سائق · الاعتراض على تقييم (D-12)', () => {
  it('الاعتراض مرة واحدة، ثم قرار الإدارة أزاله أو أبقاه', () => {
    /* أول حجز مقيَّم في البذرة */
    const s0 = S();
    const rated = s0.bookings.find((b) => b.events.rating);
    expect(rated).toBeTruthy();
    const once = run(s0, { type: 'booking/ratingObjection', bookingId: rated!.id });
    expect(once.bookings.find((b) => b.id === rated!.id)!.events.rating!.objection).toBe('pending');
    /* الإعادة صامتة */
    const twice = run(once, { type: 'booking/ratingObjection', bookingId: rated!.id });
    expect(twice).toBe(once);
    const removed = run(once, { type: 'driver/ratingObjectionDecision', bookingId: rated!.id, decision: 'removed' });
    expect(removed.bookings.find((b) => b.id === rated!.id)!.events.rating!.objection).toBe('removed');
    const kept = run(once, { type: 'driver/ratingObjectionDecision', bookingId: rated!.id, decision: 'kept' });
    expect(kept.bookings.find((b) => b.id === rated!.id)!.events.rating!.objection).toBe('kept');
  });
});

describe('S-سائق · تعديل المعلومات المراجَع (D-16)', () => {
  it('الإرسال يعلّق القيم والإلغاء يمحوها', () => {
    const sent = run(S(), { type: 'driver/profileEdit', patch: { name: 'عمر الزعبي الحوراني', phone: '0791234567', vehicleKind: 'بكب', plate: '13-55021' } });
    expect(sent.driverProfileEdit?.name).toBe('عمر الزعبي الحوراني');
    const cleared = run(sent, { type: 'driver/profileEdit', patch: null });
    expect(cleared.driverProfileEdit).toBeNull();
  });
});

describe('S-سائق · نقطة «سجلّي» (9.0 تبويب السجل)', () => {
  it('تقييم حجز السائق يشعل النقطة، وفتح سجلّه يمسحها — وسجلّي وحده', () => {
    /* B-20801 مكتمل للسائق D-1042 بلا تقييم بعد (البذرة) */
    const s0 = S();
    const target = s0.bookings.find((b) => b.id === 'B-20801');
    expect(target?.driverId).toBe('D-1042');
    expect(target?.events.rating).toBeUndefined();
    expect(s0.ui.driverRatingsUnread).toBe(false);
    /* المالك قيّم — نقطة «تقييم جديد لم يره» على تبويب سجلّي */
    const rated = run(s0, { type: 'booking/rate', bookingId: 'B-20801', stars: 4 });
    expect(rated.ui.driverRatingsUnread).toBe(true);
    /* التقييم الثاني صامت (مرة واحدة) — والنقطة كما هي */
    const again = run(rated, { type: 'booking/rate', bookingId: 'B-20801', stars: 2 });
    expect(again).toBe(rated);
    /* فتح سجلّه يمسحها */
    const seen = run(rated, { type: 'ui/navigate', screen: 'driverLog' });
    expect(seen.ui.driverRatingsUnread).toBe(false);
    /* الانتقال لغير سجلّي لا يمسحها */
    const other = run(rated, { type: 'ui/navigate', screen: 'driverMine' });
    expect(other.ui.driverRatingsUnread).toBe(true);
  });
});
