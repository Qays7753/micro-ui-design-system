/**
 * bookings.test.ts — اختبارات وحدة طبقة بيانات التوصيل 3.3 (وكيل المحاكاة).
 *
 * تغطي ما طلبته الجولة: سائقون وحجوزات بكل الحالات وأسمائها بحسب من يرى
 * (جدول 3.3 كاملًا)، والأوقات والمهل (3.1/3.2) وبطاقة الخطوة التالية لكل
 * حالة (جدولا 3.4)، وحجزًا بموقع دقيق وآخر بلا موقع (د1) وسائقًا جديدًا،
 * وتغطية مسارات الحالات (4.5) — كلها بيانات محاكاة بلا أي مكوّن.
 *
 * قاعدة ثابتة في كل نصول (ر-24/ف-ح4): الأرقام الغربية 0–9 حصرًا — حروف
 * U+0660–U+0669 ممنوعة في كل جملة تولّدها البطاقات والتسميات.
 */
import { describe, expect, it } from 'vitest';
import {
  ARRIVAL_SLOTS,
  BOOKINGS,
  BOOKINGS_BY_STATE,
  BOOKING_DRIVERS,
  DELIVERY_TRANSITIONS,
  FINAL_BOOKING_STATES,
  bookingDeadlines,
  bookingNumber,
  bookingStateLabel,
  clockOf,
  dayDisplay,
  directoryDrivers,
  driverById,
  driverNumber,
  moneyD,
  needsUpdate,
  nextActionCard,
  pickupOf,
  resolveArrivalWindow,
  type Booking,
  type BookingDriver,
  type BookingState,
} from './bookings';

const ALL_STATES: readonly BookingState[] = [
  'awaitingDriver', 'awaitingPriceApproval', 'confirmed', 'withDriver', 'failed',
  'delivered', 'withAdmin', 'done', 'notDone', 'cancelled', 'declined', 'expired',
];

const ARABIC_INDIC = /[\u0660-\u0669]/;

function byId(id: string): Booking {
  const found = BOOKINGS.find((b) => b.id === id);
  if (!found) throw new Error(`حجز غير موجود: ${id}`);
  return found;
}

describe('طبقة بيانات التوصيل 3.3 — الحجوزات والسائقون', () => {
  it('كل حالة داخلية ممثَّلة في BOOKINGS', () => {
    for (const state of ALL_STATES) {
      expect(BOOKINGS_BY_STATE[state], `حالة بلا حجز: ${state}`).toBeDefined();
    }
  });

  it('كل حجز لسائق موجود ومشروع معروف وله رقم فريد', () => {
    const ids = new Set<string>();
    for (const b of BOOKINGS) {
      ids.add(b.id);
      expect(() => driverById(b.driverId)).not.toThrow();
      expect(['yasmine', 'reef']).toContain(b.project);
    }
    expect(ids.size).toBe(BOOKINGS.length);
  });

  it('د1: حجز بموقع دقيق وآخر بلا موقع', () => {
    const withLocation = byId('B-20912');
    expect(withLocation.to?.mapLocation).toEqual({ lat: 32.0719, lng: 36.0928 });
    const withoutLocation = byId('B-20931');
    expect(withoutLocation.to?.mapLocation).toBeUndefined();
    expect(withoutLocation.to?.mapQuery).toBeTruthy();
    // على الأقل حجز واحد من كل شكل في البيانات كلها
    expect(BOOKINGS.some((b) => b.to?.mapLocation != null || b.from.mapLocation != null)).toBe(true);
    expect(BOOKINGS.filter((b) => !b.to?.mapLocation && !b.from.mapLocation).length).toBeGreaterThan(0);
  });

  it('سائق جديد قيد المراجعة لا يظهر في الدليل (قرار 14) — وعشرة سائقين بترتيب أرقامهم (قرار 76)', () => {
    const muhannad = driverById('D-1061');
    expect(muhannad.rating).toEqual({ isNew: true });
    expect(muhannad.status).toBe('pendingReview');
    expect(muhannad.submittedAt).toBeTruthy();
    const directory = directoryDrivers();
    // القرار 76: عشرة رجال — الموقوف (D-1068) والجديد (D-1061) خارج الدليل
    // والباقي الثمانية المستقبِلون بترتيب أرقامهم.
    expect(directory.map((d) => d.id)).toEqual(
      ['D-1042', 'D-1047', 'D-1050', 'D-1053', 'D-1055', 'D-1058', 'D-1064', 'D-1072'],
    );
    expect(BOOKING_DRIVERS.length).toBe(10);
    expect(BOOKING_DRIVERS.map((d: BookingDriver) => d.id)).toEqual(
      ['D-1042', 'D-1047', 'D-1050', 'D-1053', 'D-1055', 'D-1058', 'D-1061', 'D-1064', 'D-1068', 'D-1072'],
    );
    // تنوّع القرار 76: أربعة أنواع مركبات، وواحد موقوف بخط ثابت، وواحد بلا تقييم.
    expect(new Set(BOOKING_DRIVERS.map((d: BookingDriver) => d.vehicle.kind)).size).toBe(4);
    expect(BOOKING_DRIVERS.filter((d: BookingDriver) => d.status === 'paused').map((d: BookingDriver) => d.id)).toEqual(['D-1068']);
    expect(BOOKING_DRIVERS.filter((d: BookingDriver) => 'isNew' in d.rating).map((d: BookingDriver) => d.id)).toEqual(['D-1061']);
    const rated = BOOKING_DRIVERS.filter(
      (d: BookingDriver): d is BookingDriver & { rating: { value: number; count: number; deliveries: number } } =>
        !('isNew' in d.rating),
    );
    expect(rated.length).toBe(9);
    expect(rated.every((d) => d.rating.value >= 3.9 && d.rating.value <= 4.9)).toBe(true);
  });

  it('يوم كامل واحد على الأقل بتسمياته الخاصة', () => {
    expect(BOOKINGS.some((b) => b.kind === 'fullDay')).toBe(true);
  });

  it('الأرقام الغربية فقط في كل جملة وبطاقة ووسم (ر-24)', () => {
    for (const b of BOOKINGS) {
      for (const viewer of ['owner', 'driver'] as const) {
        const card = nextActionCard(b, viewer);
        for (const text of [card.sentence, card.explanation ?? '', ...card.secondary, ...card.menu, card.primary?.label ?? '', card.secondaryContact ?? '', card.codBlock?.line ?? '']) {
          expect(text, `${b.id}/${viewer}/${text}`).not.toMatch(ARABIC_INDIC);
        }
      }
    }
  });
});

describe('3.3 — أسماء الحالات بحسب من يرى', () => {
  it('جدول التسميات كاملًا للمالك', () => {
    const owner: Record<BookingState, string> = {
      awaitingDriver: 'بانتظار رد السائق',
      awaitingPriceApproval: 'بانتظار موافقتك على السعر',
      confirmed: 'مؤكد',
      withDriver: 'مع السائق',
      failed: 'تعذّر التسليم',
      delivered: 'وصل، أكّد',
      withAdmin: 'لدى الإدارة',
      done: 'مكتمل',
      notDone: 'لم يكتمل',
      cancelled: 'ملغى',
      declined: 'اعتذر',
      expired: 'انتهى بلا رد',
    };
    for (const state of ALL_STATES) {
      expect(bookingStateLabel(state, 'owner').text).toBe(owner[state]);
    }
  });

  it('جدول التسميات كاملًا للسائق', () => {
    const driver: Record<BookingState, string> = {
      awaitingDriver: 'طلب جديد',
      awaitingPriceApproval: 'بانتظار موافقته على السعر',
      confirmed: 'مؤكد',
      withDriver: 'معك',
      failed: 'تعذّر التسليم',
      delivered: 'بانتظار تأكيده',
      withAdmin: 'لدى الإدارة',
      done: 'مكتمل',
      notDone: 'لم يكتمل',
      cancelled: 'ملغى',
      declined: 'اعتذرت',
      expired: 'انتهى',
    };
    for (const state of ALL_STATES) {
      expect(bookingStateLabel(state, 'driver').text).toBe(driver[state]);
    }
  });

  it('اليوم الكامل يغيّر تسميتَي «مع السائق» و«وصل» فقط', () => {
    expect(bookingStateLabel('withDriver', 'owner', true).text).toBe('اليوم جارٍ');
    expect(bookingStateLabel('withDriver', 'driver', true).text).toBe('جارٍ');
    expect(bookingStateLabel('delivered', 'owner', true).text).toBe('انتهى اليوم، أكّد');
    expect(bookingStateLabel('delivered', 'driver', true).text).toBe('بانتظار تأكيده');
    expect(bookingStateLabel('done', 'owner', true).text).toBe('مكتمل');
  });

  it('«مؤكد» محايد بأيقونة status-scheduled، والإدارة ترى الاسم الداخلي', () => {
    expect(bookingStateLabel('confirmed', 'owner')).toEqual({ text: 'مؤكد', tone: 'neutral', icon: 'status-scheduled' });
    expect(bookingStateLabel('awaitingDriver', 'admin').text).toBe('بانتظار السائق');
    expect(bookingStateLabel('withAdmin', 'admin').text).toBe('بانتظار الإدارة');
    expect(bookingStateLabel('done', 'admin').text).toBe('تم');
    expect(bookingStateLabel('notDone', 'admin').text).toBe('ما تم');
  });

  it('نغمات الحالات كما في الجدول (waiting للمالك في «بانتظار موافقتك» فقط)', () => {
    expect(bookingStateLabel('awaitingPriceApproval', 'owner').tone).toBe('waiting');
    expect(bookingStateLabel('awaitingPriceApproval', 'driver').tone).toBe('info');
    expect(bookingStateLabel('failed', 'owner').tone).toBe('problem');
    expect(bookingStateLabel('done', 'owner').tone).toBe('done');
    expect(bookingStateLabel('cancelled', 'owner').tone).toBe('neutral');
  });
});

describe('3.1 — أوقات الحجز', () => {
  it('فترات الوصول الجاهزة بنوافذها', () => {
    expect(ARRIVAL_SLOTS.morning).toMatchObject({ start: '09:00', end: '12:00' });
    expect(ARRIVAL_SLOTS.evening).toMatchObject({ start: '18:00', end: '20:00' });
  });

  it('«أي وقت في اليوم»: الأبعد بين 8:00 ص وجاهز_من، والنهاية 8:00 م', () => {
    // جاهز_من 09:00 بعد 8:00 → البداية جاهز_من نفسه
    const b1 = byId('B-20925');
    expect(resolveArrivalWindow(b1)).toEqual({ start: '2026-11-28T09:00', end: '2026-11-28T20:00' });
    // جاهز_من قبل 8:00 → البداية 8:00
    const early = { ...b1, readyFrom: '2026-11-28T06:30' };
    expect(resolveArrivalWindow(early)).toEqual({ start: '2026-11-28T08:00', end: '2026-11-28T20:00' });
  });

  it('الوقت المحدد كما اختير والفترة الجاهزة بنافذتها', () => {
    expect(resolveArrivalWindow(byId('B-20844'))).toEqual({ start: '2026-11-27T08:00', end: '2026-11-27T10:00' });
    expect(resolveArrivalWindow(byId('B-20912'))).toEqual({ start: '2026-11-27T15:00', end: '2026-11-27T18:00' });
  });

  it('اليوم الكامل: الجلب = وقت البداية ثابتًا (قرار 3)', () => {
    const b = byId('B-20905');
    expect(pickupOf(b)).toBe('2026-11-27T08:00');
    expect(resolveArrivalWindow(b).end).toBe('2026-11-27T17:00');
  });

  it('الجلب null قبل رد السائق، ووقت واحد بعده', () => {
    expect(pickupOf(byId('B-20931'))).toBeNull();
    expect(pickupOf(byId('B-20912'))).toBe('2026-11-27T15:00');
  });
});

describe('3.2 — المهل', () => {
  it('ينتهي الطلب بلا رد عند بداية_الوصول', () => {
    const dl = bookingDeadlines(byId('B-20931')).find((d) => d.key === 'requestExpires');
    expect(dl?.at).toBe('2026-11-27T15:00');
  });

  it('ظهور «لم يحضر السائق» عند الجلب + ساعة (في «مؤكد»)', () => {
    const dl = bookingDeadlines(byId('B-20912')).find((d) => d.key === 'noShowAction');
    expect(dl?.at).toBe('2026-11-27T16:00');
    // B-20897: الجلب 09:30 → 10:30 (مضى عند SIM_NOW 11:00)
    expect(bookingDeadlines(byId('B-20897')).find((d) => d.key === 'noShowAction')?.at).toBe('2026-11-27T10:30');
  });

  it('«مع السائق» ← «لدى الإدارة» عند نهاية_الوصول + 24 ساعة', () => {
    const dl = bookingDeadlines(byId('B-20861')).find((d) => d.key === 'autoAdmin');
    expect(dl?.at).toBe('2026-11-28T12:00');
  });

  it('«تعذّر» ← «لدى الإدارة» عند الأبعد بين نهاية_الوصول + 24 ووقت التعذّر + 24', () => {
    // B-20830: نهاية 15:00 → +24 = 28T15:00؛ التعذّر 10:00 → +24 = 28T10:00؛ الأبعد 28T15:00
    expect(bookingDeadlines(byId('B-20830')).find((d) => d.key === 'autoAdmin')?.at).toBe('2026-11-28T15:00');
    // لو تعذّر متأخرًا: التعذّر 19:00 + 24 = 28T19:00 هو الأبعد
    const late = { ...byId('B-20830'), events: { ...byId('B-20830').events, failedAt: '2026-11-27T19:00' } };
    expect(bookingDeadlines(late).find((d) => d.key === 'autoAdmin')?.at).toBe('2026-11-28T19:00');
  });

  it('«وصل» ← «مكتمل» بعد 24 ساعة والتذكير قبلها بأربع', () => {
    const dl = bookingDeadlines(byId('B-20822'));
    expect(dl.find((d) => d.key === 'autoDone')?.at).toBe('2026-11-28T10:15');
    expect(dl.find((d) => d.key === 'autoDoneReminder')?.at).toBe('2026-11-28T06:15');
  });

  it('نافذة التقييم 48 ساعة والتذكير بعد 24 (المكتمل المفتوح)', () => {
    const dl = bookingDeadlines(byId('B-20801'));
    expect(dl.find((d) => d.key === 'ratingWindow')?.at).toBe('2026-11-28T20:00');
    expect(dl.find((d) => d.key === 'ratingReminder')?.at).toBe('2026-11-27T20:00');
  });

  it('نافذة «بلّغ الإدارة» بعد الإغلاق 48 ساعة، واعتراض «لم يحضر» 48 ساعة', () => {
    expect(bookingDeadlines(byId('B-20790')).find((d) => d.key === 'reportWindow')?.at).toBe('2026-11-27T15:00');
    expect(bookingDeadlines(byId('B-20770')).find((d) => d.key === 'noShowObjection')?.at).toBe('2026-11-28T12:00');
  });

  it('«حجز مضى وقته ولم تُسجَّل خطوته» (تذكير المساء)', () => {
    // مؤكد ومضى الجلب + ساعة (09:30+1 = 10:30 < 11:00)
    expect(needsUpdate(byId('B-20897'))).toBe(true);
    // مع السائق ومضت نهاية_الوصول (B-20844 نهاية 10:00)
    expect(needsUpdate(byId('B-20844'))).toBe(true);
    // مع السائق داخل الفترة (B-20861 نهاية 12:00)
    expect(needsUpdate(byId('B-20861'))).toBe(false);
    // مؤكد قبل الجلب
    expect(needsUpdate(byId('B-20912'))).toBe(false);
  });
});

describe('3.4 — بطاقة الخطوة التالية (صاحب المشروع ص1–ص18)', () => {
  it('ص1: بانتظار السائق — ContactBar في الرئيسي والتعديل والإلغاء', () => {
    const card = nextActionCard(byId('B-20931'), 'owner');
    expect(card.id).toBe('ص1');
    expect(card.sentence).toBe('طلبك لدى عمر الزعبي، ولم يرد بعد.');
    expect(card.primary).toEqual({ kind: 'contact', label: 'اتصل وذكّره عبر واتساب' });
    expect(card.secondary).toEqual(['عدّل الطلب', 'أرسل لسائق آخر', 'طلب آخر للسائق']);
    expect(card.menu).toEqual(['ألغِ الطلب', 'بلّغ الإدارة']);
  });

  it('ص2/ص3: بانتظار موافقتك — بالسعرين حين وُجد متوقع، وبالسعر وحده وإلا', () => {
    const c2 = nextActionCard(byId('B-20925'), 'owner');
    expect(c2.id).toBe('ص2');
    expect(c2.sentence).toBe('وافق عمر الزعبي، لكن بـ 3.500 د بدل 3.000 د.');
    expect(c2.primary).toEqual({ kind: 'action', label: 'وافق بـ 3.500 د' });
    expect(c2.secondary).toEqual(['ارفض']);
    const c3 = nextActionCard(byId('B-20918'), 'owner');
    expect(c3.id).toBe('ص3');
    expect(c3.sentence).toBe('وافق سائد الحوراني بـ 2.750 د.');
    expect(c3.primary?.label).toBe('وافق بـ 2.750 د');
  });

  it('ص4: مؤكد قبل الجلب+ساعة — رقم اللوحة في الشرح', () => {
    const card = nextActionCard(byId('B-20912'), 'owner');
    expect(card.id).toBe('ص4');
    expect(card.sentence).toBe('مؤكد. يأتي عمر الزعبي للاستلام 27/11/2026 الساعة 3:00 م.');
    expect(card.explanation).toBe('قبل تسليم الغرض، تأكد أن رقم اللوحة 13-55021.');
  });

  it('ص5: مؤكد بعد الجلب+ساعة وقبل بداية الوصول — «لم يحضر السائق» ثانويًا', () => {
    const card = nextActionCard(byId('B-20897'), 'owner');
    expect(card.id).toBe('ص5');
    expect(card.sentence).toBe('مضت ساعة على وقت الجلب، ولم يسجّل السائق الاستلام.');
    expect(card.secondary).toEqual(['لم يحضر السائق']);
  });

  it('ص6: مؤكد بعد بداية_الوصول — «وصل الغرض» رئيسيًا والإغلاق بعد 24 ساعة', () => {
    const card = nextActionCard(byId('B-20880'), 'owner');
    expect(card.id).toBe('ص6');
    expect(card.primary).toEqual({ kind: 'action', label: 'وصل الغرض' });
    expect(card.explanation).toContain('يُغلق الحجز «لم يكتمل» 28/11/2026 12:00 م.');
    // مضى الجلب+1 (08:45+1=09:45) → «لم يحضر» ظاهر
    expect(card.secondary).toEqual(['لم يحضر السائق']);
  });

  it('ص7/ص8/ص9: مع السائق قبل الفترة وداخلها وبعدها', () => {
    expect(nextActionCard(byId('B-20876'), 'owner').id).toBe('ص7');
    const c7 = nextActionCard(byId('B-20876'), 'owner');
    expect(c7.sentence).toBe('استلم عمر الزعبي الغرض 27/11/2026 9:00 ص.');
    const c8 = nextActionCard(byId('B-20861'), 'owner');
    expect(c8.id).toBe('ص8');
    expect(c8.sentence).toBe('الغرض في الطريق.');
    expect(c8.explanation).toBe('الوصول حتى 12:00 م.');
    expect(c8.secondary).toEqual(['وصل الغرض']);
    const c9 = nextActionCard(byId('B-20844'), 'owner');
    expect(c9.id).toBe('ص9');
    expect(c9.sentence).toBe('انتهى وقت الوصول، ولم يسجّل السائق التسليم.');
    expect(c9.secondary).toEqual(['وصل الغرض', 'الغرض لم يصل']);
  });

  it('اليوم الكامل يغيّر جملة ص7 بالمنطق نفسه («بدأ … اليوم»)', () => {
    const card = nextActionCard(byId('B-20905'), 'owner');
    expect(card.id).toBe('ص7');
    expect(card.sentence).toBe('بدأ سائد الحوراني اليوم 8:30 ص.');
    expect(card.explanation).toBe('يوم كامل لمشروعك حتى 5:00 م.');
  });

  it('ص10: تعذّر — السبب في الجملة والتواصل رئيسيًا', () => {
    const card = nextActionCard(byId('B-20830'), 'owner');
    expect(card.id).toBe('ص10');
    expect(card.sentence).toBe('تعذّر على عمر الزعبي التسليم: العميل غير موجود في العنوان ورقمه لا يرد.');
    expect(card.primary?.kind).toBe('contact');
  });

  it('ص11: وصل — سطر المبلغ عند التسليم والإغلاق بعد 24 ساعة', () => {
    const card = nextActionCard(byId('B-20822'), 'owner');
    expect(card.id).toBe('ص11');
    expect(card.sentence).toBe('سجّل عمر الزعبي التسليم 27/11/2026 10:15 ص. واستلم 12.000 د.');
    expect(card.primary).toEqual({ kind: 'action', label: 'كل شيء سليم' });
    expect(card.secondary).toEqual(['هناك مشكلة']);
    expect(card.explanation).toContain('يصير الحجز «مكتملاً» 28/11/2026 10:15 ص.');
  });

  it('ص11 بلا مبلغ مستلم: سطر السبب إن لم يستلم', () => {
    const b = { ...byId('B-20822'), cod: { amount: 12000, feePayer: 'ownerPays' as const, notReceivedReason: 'سمح لي المشروع' } };
    const card = nextActionCard(b, 'owner');
    expect(card.sentence).toContain('ولم يستلم المبلغ: سمح لي المشروع.');
  });

  it('ص12: لدى الإدارة — سبب «الغرض لم يصل»', () => {
    const card = nextActionCard(byId('B-20815'), 'owner');
    expect(card.id).toBe('ص12');
    expect(card.explanation).toBe('سجّلت أن الغرض لم يصل. تتواصل الإدارة معكما وتغلق الحجز.');
  });

  it('ص13/ص14: مكتمل — التقييم مفتوحًا ثم بعد التقييم', () => {
    const c13 = nextActionCard(byId('B-20801'), 'owner');
    expect(c13.id).toBe('ص13');
    expect(c13.primary).toEqual({ kind: 'action', label: 'قيّم عمر الزعبي' });
    expect(c13.explanation).toBe('قيّم عمر الزعبي قبل 28/11/2026 8:00 م.');
    const c14 = nextActionCard(byId('B-20790'), 'owner');
    expect(c14.id).toBe('ص14');
    expect(c14.sentence).toBe('اكتمل التوصيل. وقيّمت عمر الزعبي 5 من 5.');
    expect(c14.primary).toEqual({ kind: 'action', label: 'احجز الطلب نفسه' });
  });

  it('ص13 تنقلب ص14 بعد انتهاء نافذة التقييم', () => {
    const afterWindow = '2026-11-29T12:00';
    expect(nextActionCard(byId('B-20801'), 'owner', afterWindow).id).toBe('ص14');
  });

  it('كتلة المبالغ لدى السائق في الحالة النهائية (ص14 مع تسليم غير مؤكد)', () => {
    const card = nextActionCard(byId('B-20790'), 'owner');
    expect(card.codBlock).toEqual({ line: 'سجّل عمر الزعبي أنه سلّمك المبلغ. أكّد إن استلمته.', button: 'استلمت المبلغ' });
    // السائق لا يرى الكتلة (زره «سلّمت المبلغ» في بطاقته)
    expect(nextActionCard(byId('B-20790'), 'driver').codBlock).toBeNull();
    // وبلا تسليم من السائق: «لدى {السائق} {المبلغ}.»
    const unHanded = { ...byId('B-20790'), cod: { ...byId('B-20790').cod!, driverHandedToOwner: false } };
    expect(nextActionCard(unHanded, 'owner').codBlock).toEqual({ line: 'لدى عمر الزعبي 6.000 د.', button: 'استلمت المبلغ' });
    // الحالة غير النهائية لا كتلة فيها
    expect(nextActionCard(byId('B-20876'), 'owner').codBlock).toBeNull();
  });

  it('ص15: لم يكتمل — الأسباب واعتراض السائق والتقييم للمتأخر', () => {
    const returned = nextActionCard(byId('B-20778'), 'owner');
    expect(returned.id).toBe('ص15');
    expect(returned.explanation).toBe('أرجع السائق الغرض.');
    const noShow = nextActionCard(byId('B-20770'), 'owner');
    expect(noShow.explanation).toBe('سجّلت أن السائق لم يحضر.');
    expect(noShow.secondary).toEqual(['قيّم السائق']);
    const objected = { ...byId('B-20770'), events: { ...byId('B-20770').events, driverObjectionAt: '2026-11-26T14:00' } };
    expect(nextActionCard(objected, 'owner').explanation).toBe('سجّلت أن السائق لم يحضر. اعترض السائق، والإدارة ستقرر.');
  });

  it('ص16/ص17/ص18: الملغي والمعتذر والمنتهي بلا رد', () => {
    const c16 = nextActionCard(byId('B-20762'), 'owner');
    expect(c16.id).toBe('ص16');
    expect(c16.explanation).toBe('ألغيته أنت: لم أعد بحاجة إلى التوصيل اليوم.');
    const c17 = nextActionCard(byId('B-20755'), 'owner');
    expect(c17.id).toBe('ص17');
    expect(c17.sentence).toBe('اعتذر سائد الحوراني.');
    expect(c17.primary).toEqual({ kind: 'action', label: 'أرسل لسائق آخر' });
    const c18 = nextActionCard(byId('B-20741'), 'owner');
    expect(c18.id).toBe('ص18');
    expect(c18.sentence).toBe('انتهى الطلب بلا رد.');
  });
});

describe('3.4.2 — بطاقة الخطوة التالية (السائق س1–س14)', () => {
  it('س1: طلب جديد — «وافق» رئيسيًا و«اعتذر» ثانويًا', () => {
    const card = nextActionCard(byId('B-20931'), 'driver');
    expect(card.id).toBe('س1');
    expect(card.sentence).toBe('طلب جديد من ورشة الياسمين.');
    expect(card.primary).toEqual({ kind: 'action', label: 'وافق' });
    expect(card.secondary).toEqual(['اعتذر']);
  });

  it('س2: بانتظار موافقته على السعر — لا زر رئيسيًا', () => {
    const card = nextActionCard(byId('B-20925'), 'driver');
    expect(card.id).toBe('س2');
    expect(card.sentence).toBe('وافقت بـ 3.500 د.');
    expect(card.primary).toBeNull();
    expect(card.explanation).toContain('بانتظار موافقة ورشة الياسمين على السعر');
  });

  it('س3: مؤكد قبل الجلب — «اسأل عن» ContactBar في الثانوي', () => {
    const card = nextActionCard(byId('B-20912'), 'driver');
    expect(card.id).toBe('س3');
    expect(card.sentence).toBe('الجلب 27/11/2026 الساعة 3:00 م.');
    expect(card.explanation).toBe('من ماركا الشمالية، عمّان.');
    expect(card.primary).toEqual({ kind: 'action', label: 'استلمت الغرض' });
    expect(card.secondaryContact).toBeNull();
  });

  it('س3 بـ«اسأل عن» في نقطة الجلب', () => {
    // حجز مؤكد قبل الجلب من نقطة لها «اسأل عن» (إحضار أغراض — B-20912 من نقطة B-20931)
    const pickup: Booking = { ...byId('B-20912'), from: byId('B-20931').from };
    const card = nextActionCard(pickup, 'driver');
    expect(card.id).toBe('س3');
    expect(card.explanation).toBe('من طبربور، عمّان. اسأل عن أم حسين.');
    expect(card.secondaryContact).toBe('اسأل عن أم حسين');
  });

  it('س4: مؤكد بعد الجلب — رابط «سلّمت الغرض أيضاً؟»', () => {
    const card = nextActionCard(byId('B-20897'), 'driver');
    expect(card.id).toBe('س4');
    expect(card.secondary).toEqual(['سلّمت الغرض أيضاً؟ سجّل التسليم']);
  });

  it('س5: مع السائق — «وصّلت» رئيسيًا والتعذّر ثانويًا والمبلغ في الشرح', () => {
    const card = nextActionCard(byId('B-20861'), 'driver');
    expect(card.id).toBe('س5');
    expect(card.sentence).toBe('الغرض معك.');
    expect(card.primary).toEqual({ kind: 'action', label: 'وصّلت' });
    expect(card.secondary).toEqual(['تعذّر التسليم']);
    expect(card.explanation).toContain('استلم 5.000 د قبل التسليم.');
    expect(card.explanation).toContain('في ماركا الشمالية، عمّان.');
  });

  it('س5 للمستلم في «توصيل لعميل» — ContactBar للمستلم في الثانوي', () => {
    const card = nextActionCard(byId('B-20876'), 'driver');
    expect(card.id).toBe('س5');
    expect(card.secondaryContact).toBe('المستلم فاطمة الزعبي');
    expect(card.explanation).toContain('في حي معصوم، الزرقاء.');
    expect(card.explanation).toContain('استلم 7.500 د قبل التسليم.');
  });

  it('اليوم الكامل عند السائق: «أنهيت اليوم» و«تعذّر إكمال اليوم»', () => {
    const card = nextActionCard(byId('B-20905'), 'driver');
    expect(card.id).toBe('س5');
    expect(card.sentence).toBe('اليوم جارٍ.');
    expect(card.primary).toEqual({ kind: 'action', label: 'أنهيت اليوم' });
    expect(card.secondary).toEqual(['تعذّر إكمال اليوم']);
  });

  it('س6: تعذّر — «وصّلت» و«أرجعت الغرض»', () => {
    const card = nextActionCard(byId('B-20830'), 'driver');
    expect(card.id).toBe('س6');
    expect(card.sentence).toBe('سجّلت أن التسليم تعذّر: العميل غير موجود في العنوان ورقمه لا يرد.');
    expect(card.primary).toEqual({ kind: 'action', label: 'وصّلت' });
    expect(card.secondary).toEqual(['أرجعت الغرض']);
  });

  it('س7: وصل — «سلّمت المبلغ» إن كان لديه مبلغ غير مسلّم', () => {
    const card = nextActionCard(byId('B-20822'), 'driver');
    expect(card.id).toBe('س7');
    expect(card.sentence).toBe('وصّلت 27/11/2026 10:15 ص.');
    expect(card.primary).toEqual({ kind: 'action', label: 'سلّمت المبلغ' });
  });

  it('س8: لدى الإدارة بصياغة السائق', () => {
    const card = nextActionCard(byId('B-20815'), 'driver');
    expect(card.id).toBe('س8');
    expect(card.explanation).toBe('سجّل المشروع أن الغرض لم يصل. تتواصل الإدارة معك.');
  });

  it('س9: «لم يحضر» ضمن مهلة الاعتراض — «غير صحيح» و«استلمت الغرض»', () => {
    const card = nextActionCard(byId('B-20770'), 'driver');
    expect(card.id).toBe('س9');
    expect(card.sentence).toBe('سجّل ورشة الياسمين أنك لم تحضر.');
    expect(card.primary).toEqual({ kind: 'action', label: 'غير صحيح' });
    expect(card.secondary).toEqual(['استلمت الغرض']);
    // بعد اعتراضه أو مضي المهلة → س11
    const objected = { ...byId('B-20770'), events: { ...byId('B-20770').events, driverObjectionAt: '2026-11-26T14:00' } };
    expect(nextActionCard(objected, 'driver').id).toBe('س11');
    expect(nextActionCard(byId('B-20770'), 'driver', '2026-11-29T12:00').id).toBe('س11');
  });

  it('س10: بعد «أرجعت الغرض» — اقتراح أجرة الإرجاع [قرار 19]', () => {
    const card = nextActionCard(byId('B-20778'), 'driver');
    expect(card.id).toBe('س10');
    expect(card.sentence).toBe('أرجعت الغرض.');
    expect(card.primary).toEqual({ kind: 'action', label: 'اقترح أجرة الإرجاع' });
  });

  it('س11: مكتمل/لم يكتمل — تقييم المشروع له والمبلغ إن بقى', () => {
    const card = nextActionCard(byId('B-20790'), 'driver');
    expect(card.id).toBe('س11');
    expect(card.sentence).toBe('اكتمل.');
    expect(card.explanation).toBe('قيّمك ورشة الياسمين 5 من 5.');
    expect(card.primary).toBeNull(); // سلّم المبلغ ولم يؤكد المالك بعد — لا زر للسائق
    const doneNoMoney = nextActionCard(byId('B-20801'), 'driver');
    expect(doneNoMoney.id).toBe('س11');
    expect(doneNoMoney.primary).toBeNull();
  });

  it('س12/س13/س14: الملغي والمعتذر والمنتهي بصياغة السائق', () => {
    expect(nextActionCard(byId('B-20762'), 'driver').explanation).toBe('ألغاه المشروع: لم أعد بحاجة إلى التوصيل اليوم.');
    expect(nextActionCard(byId('B-20755'), 'driver').sentence).toBe('اعتذرت عن الطلب.');
    const expired = nextActionCard(byId('B-20741'), 'driver');
    expect(expired.id).toBe('س14');
    expect(expired.explanation).toBe('لم ترد قبل وقت الوصول.');
  });

  it('كل حجز له بطاقة عند الرائيين معًا بلا استثناء', () => {
    for (const b of BOOKINGS) {
      expect(nextActionCard(b, 'owner').sentence.length).toBeGreaterThan(0);
      expect(nextActionCard(b, 'driver').sentence.length).toBeGreaterThan(0);
    }
  });
});

describe('4.5 — تغطية مسارات الحالات', () => {
  it('كل انتقال بين حالات معروفة، وكل حالة وردت في الجدول', () => {
    const known = new Set<string>(ALL_STATES);
    for (const tr of DELIVERY_TRANSITIONS) {
      expect(known.has(tr.from), `حالة مجهولة: ${tr.from}`).toBe(true);
      expect(known.has(tr.to), `حالة مجهولة: ${tr.to}`).toBe(true);
      expect(tr.journeys.length).toBeGreaterThan(0);
    }
    const appeared = new Set<BookingState>([...DELIVERY_TRANSITIONS.map((t) => t.from), ...DELIVERY_TRANSITIONS.map((t) => t.to)]);
    for (const state of ALL_STATES) {
      expect(appeared.has(state), `حالة خارج التغطية: ${state}`).toBe(true);
    }
  });

  it('الإغلاق من الإدارة والرجوع بعد «لم يحضر» داخل الجدول', () => {
    expect(DELIVERY_TRANSITIONS.some((t) => t.from === 'withAdmin' && t.to === 'done')).toBe(true);
    expect(DELIVERY_TRANSITIONS.some((t) => t.from === 'withAdmin' && t.to === 'notDone')).toBe(true);
    expect(DELIVERY_TRANSITIONS.some((t) => t.from === 'notDone' && t.to === 'withDriver')).toBe(true);
  });

  it('الحالات النهائية لا تخرج من الجدول (إلا رجوع «لم يحضر» المعلن)', () => {
    for (const tr of DELIVERY_TRANSITIONS) {
      if (tr.from === 'notDone') continue; // رجوع «لم يحضر» معلن في الجدول نفسه
      expect(FINAL_BOOKING_STATES.includes(tr.from), `خروج من حالة نهائية: ${tr.from} → ${tr.to}`).toBe(false);
    }
  });
});

describe('اصطلاحات العرض', () => {
  it('«الحجز 20931» و«السائق 1042» — البادئات للبحث الإداري فقط', () => {
    expect(bookingNumber('B-20931')).toBe('20931');
    expect(driverNumber('D-1042')).toBe('1042');
  });

  it('المال بالفلس (ج3، 79ز/ف2): ثلاث خانات دائماً وفاصل آلاف وبلا د — الشكل الواحد من منسّق المكتبة (الوحدة عند من يستدعيها)', () => {
    expect(moneyD(3500)).toBe('3.500');
    expect(moneyD(3000)).toBe('3.000');
    expect(moneyD(0)).toBe('0.000');
    expect(moneyD(2750)).toBe('2.750');
    expect(moneyD(125)).toBe('0.125');
    expect(moneyD(1472500)).toBe('1,472.500');
    expect(moneyD(1472000)).toBe('1,472.000');
    expect(moneyD(-3500)).toBe('−3.500');
  });

  it('الوقت 12 ساعة بص/م والتاريخ DD/MM/YYYY بأرقام غربية', () => {
    expect(clockOf('2026-11-27T15:00')).toBe('3:00 م');
    expect(clockOf('2026-11-27T08:30')).toBe('8:30 ص');
    expect(dayDisplay('2026-11-27T08:30')).toBe('27/11/2026');
  });

  it('المهل كلها بصيغة YYYY-MM-DDTHH:mm القابلة للمقارنة', () => {
    for (const b of BOOKINGS) {
      for (const dl of bookingDeadlines(b)) {
        expect(dl.at).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
      }
    }
  });
});
