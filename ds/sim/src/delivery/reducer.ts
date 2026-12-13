/**
 * delivery/reducer.ts — المجموعة 4: مخفّض شريحة التوصيل — كل انتقالات
 * جدول 4.5 (PLAN-DELIVERY §4ب على مواصفة 3.3) تطبَّق على الحجوزات
 * الحية (state.bookings) بساعة المحاكاة المثبتة SIM_NOW فتصير حتمية:
 *
 * - كل حدث يسجَّل بلحظة SIM_NOW (لا ساعة جهاز — الأداة نفسها تثبّت
 *   تقويم المحاكاة على الجمعة 27/11/2026 11:00).
 * - «الأخطاء المتوقعة رحلات آمنة»: إجراء على حجز في حالة لا يقبلها
 *   (موافقة على سعر لحجز مؤكد مثلًا) لا يغيّر شيئًا — الشاشة تسأل
 *   التأكيد أولًا والمخفّض لا يثق بمدخله مرتين.
 * - الرقم الجديد للحجز فوق أعلى رقم قائم (B-20931 ← B-20932).
 */
import { SIM_NOW } from '../data/bookings';
import type { Booking, BookingDriver, BookingState } from '../data/bookings';
import type { BookingSuggestion } from '../data/bookings';
import type { DeliveryAction, DeliveryUiState } from './types';
import type { SimState } from '../state/types';

/** فوق أعلى رقم حجز قائم (B-20931 ← B-20932). */
export function nextBookingId(bookings: readonly Booking[]): string {
  const max = bookings.reduce((m, b) => {
    const n = Number.parseInt(b.id.replace('B-', ''), 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `B-${max + 1}`;
}

/** السائق الذي يمثّله دور السائق في المحاكاة (شريط السياق: عمر الزعبي). */
export const SIM_DRIVER_ID = 'D-1042';

/** أعدّ الحجز المطلوب بخلطٍ آمن (لا شيء حين لا وجود له أو لا يغيّر شيئًا). */
function mapBooking(state: SimState, id: string, when: (b: Booking) => Booking | null): SimState {
  let touched = false;
  const bookings = state.bookings.map((b) => {
    if (b.id !== id) return b;
    const next = when(b);
    if (!next || next === b) return b;
    touched = true;
    return next;
  });
  return touched ? { ...state, bookings } : state;
}

/** S-سائق: تعديل بيانات السائق الحي (D-1042) — خطوطه وأسعارها (D-15). */
function mapLiveDriver(state: SimState, when: (d: BookingDriver) => BookingDriver): SimState {
  let touched = false;
  const bookingDrivers = state.bookingDrivers.map((d) => {
    if (d.id !== SIM_DRIVER_ID) return d;
    const next = when(d);
    if (next === d) return d;
    touched = true;
    return next;
  });
  return touched ? { ...state, bookingDrivers } : state;
}

/** هل الحجز في إحدى الحالات المعطاة؟ */
function inState(b: Booking, states: readonly BookingState[]): boolean {
  return states.includes(b.state);
}

/** شريحة الواجهة: تحديث عابر بسيط. */
function ui(state: SimState, patch: Partial<DeliveryUiState>): SimState {
  return { ...state, delivery: { ...state.delivery, ...patch } };
}

/** بناء حجز جديد من مسودة O-05 — يبدأ «بانتظار السائق» (ص1/س1). */
function bookingFromDraft(state: SimState, draft: DeliveryAction & { type: 'booking/create' }): Booking {
  const d = draft.draft;
  const isPickup = d.kind === 'pickup';
  const isFullDay = d.kind === 'fullDay';
  return {
    id: nextBookingId(state.bookings),
    project: state.project,
    driverId: d.driverId,
    kind: d.kind,
    from: {
      governorate: d.from.governorate,
      area: d.from.area,
      address: d.from.address,
      // «اسأل عن» في إحضار أغراض؛ موقع المشروع في توصيل لعميل بلا شخص.
      ...(isPickup && d.from.contactName ? { contact: { label: 'askFor' as const, name: d.from.contactName, phone: d.from.contactPhone } } : {}),
      mapQuery: `${d.from.address}، ${d.from.area}، ${d.from.governorate}، الأردن`,
    },
    to: isFullDay || !d.to
      ? null
      : {
          governorate: d.to.governorate,
          area: d.to.area,
          address: d.to.address,
          ...(d.kind === 'toCustomer' && d.to.recipientName
            ? { contact: { label: 'recipient' as const, name: d.to.recipientName, phone: d.to.recipientPhone } }
            : {}),
          mapQuery: `${d.to.address}، ${d.to.area}، ${d.to.governorate}، الأردن`,
        },
    readyFrom: `${d.readyDate}T${d.readyTime}`,
    deliveryDate: `${d.deliveryDate}T00:00`,
    arrival: d.arrival ?? { kind: 'anyTime' },
    pickup: null,
    // المحاكاة: السائق يحدد سعره عند الموافقة (لا قائمة أسعار عامة في
    // نموذج الملف) — فالسعر المتوقع يبقى مجهولًا حتى يرد.
    expectedPrice: null,
    offeredPrice: null,
    cod: d.cod && d.cod.enabled && d.kind === 'toCustomer'
      ? { amount: Math.round(Number.parseFloat(d.cod.amount || '0') * 1000), feePayer: d.cod.feePayer }
      : null,
    load: isFullDay ? null : d.load,
    notes: d.notes || undefined,
    state: 'awaitingDriver',
    events: { requestedAt: SIM_NOW },
  };
}

/** مخفّض شريحة التوصيل — يُستدعى من المخفّد الرئيسي لكل DeliveryAction. */
export function deliveryReducer(state: SimState, action: DeliveryAction): SimState {
  switch (action.type) {
    // ── الواجهة العابرة (O-01/O-02/O-05/D) ──
    case 'delivery/segment':
      return ui(state, { segment: action.segment });
    case 'delivery/filters':
      return ui(state, { filters: { ...state.delivery.filters, ...action.patch } });
    case 'delivery/filtersClear':
      return ui(state, { filters: { from: '', to: '', day: [], vehicle: '', favoritesOnly: false } });
    case 'delivery/filterSheet':
      return ui(state, { filterSheet: action.which });
    case 'delivery/openDriver':
      return ui(state, { openDriverId: action.id });
    case 'delivery/openBooking':
      return ui(state, { openBookingId: action.id });
    case 'delivery/driverSegment':
      return ui(state, { driverSegment: action.segment });
    case 'delivery/selection':
      return ui(state, { selection: action.selection });
    case 'delivery/draft':
      return ui(state, { draft: action.draft, editOf: action.draft ? state.delivery.editOf : null });
    case 'delivery/draftPatch':
      return state.delivery.draft ? ui(state, { draft: { ...state.delivery.draft, ...action.patch } }) : state;
    case 'delivery/editOf':
      return ui(state, { editOf: action.bookingId });
    case 'delivery/guestSegment':
      return ui(state, { guestSegment: action.segment });
    case 'delivery/guestShare':
      return ui(state, { guestFromShare: action.fromShare });
    case 'delivery/projectLocation':
      return ui(state, {
        projectLocations: { ...state.delivery.projectLocations, [action.project]: action.location },
      });

    // ── المفضلة واستقبال السائق ──
    case 'driver/favorite':
      return {
        ...state,
        bookingDrivers: state.bookingDrivers.map((d) =>
          d.id === action.driverId ? { ...d, favorite: !d.favorite } : d,
        ),
      };
    case 'driver/toggleReceiving':
      return {
        ...state,
        bookingDrivers: state.bookingDrivers.map((d) =>
          d.id === SIM_DRIVER_ID ? { ...d, status: d.status === 'receiving' ? 'paused' : 'receiving' } : d,
        ),
      };

    // ── إنشاء الحجز (O-05 → ص1/س1) ──
    case 'booking/create': {
      const booking = bookingFromDraft(state, action);
      return {
        ...state,
        bookings: [...state.bookings, booking],
        // المسودة تُمسح عند الإرسال (بند المسودة).
        delivery: { ...state.delivery, draft: null, editOf: null, openBookingId: booking.id },
      };
    }

    // ── رد السائق (D-06 الورقة أ/ب — س1) ──
    case 'booking/driverAccept':
      // المتوقع نفسه → مؤكد مباشرة؛ وإلا بانتظار موافقة المشروع.
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'awaitingDriver'
          ? null
          : b.expectedPrice != null && action.price === b.expectedPrice
            ? {
                ...b,
                state: 'confirmed',
                pickup: action.pickup,
                offeredPrice: null,
                events: { ...b.events, driverRespondedAt: SIM_NOW },
              }
            : {
                ...b,
                state: 'awaitingPriceApproval',
                offeredPrice: action.price,
                pickup: action.pickup,
                events: { ...b.events, driverRespondedAt: SIM_NOW },
              },
      );
    case 'booking/driverDecline':
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'awaitingDriver'
          ? null
          : {
              ...b,
              state: 'declined',
              events: { ...b.events, driverRespondedAt: SIM_NOW, cancelledAt: SIM_NOW, cancelledBy: 'driver', cancelReason: action.reason },
            },
      );
    case 'booking/acceptAll': {
      // D-07: كل طلب بحسب سعره — المطابق يتأكد والباقي ينتظر الموافقة.
      let next = state;
      for (const id of action.bookingIds) {
        next = deliveryReducer(next, { type: 'booking/driverAccept', bookingId: id, price: action.price, pickup: action.pickup });
      }
      return next;
    }

    // ── قرارات صاحب المشروع ──
    case 'booking/approvePrice':
      // ص2/ص3 → مؤكد.
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'awaitingPriceApproval'
          ? null
          : { ...b, state: 'confirmed', events: { ...b.events, driverRespondedAt: SIM_NOW } },
      );
    case 'booking/rejectPrice':
      // O-11.1: يُلغى الطلب ويصل السائق إشعار.
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'awaitingPriceApproval'
          ? null
          : { ...b, state: 'cancelled', events: { ...b.events, cancelledAt: SIM_NOW, cancelledBy: 'owner', cancelReason: 'رفض السعر' } },
      );
    case 'booking/ownerNoShow':
      // O-11.2: «لم يكتمل» ويمكن للسائق الاعتراض (س9).
      return mapBooking(state, action.bookingId, (b) =>
        !inState(b, ['confirmed'])
          ? null
          : {
              ...b,
              state: 'notDone',
              notDoneReason: 'driverNoShow',
              events: { ...b.events, noShowAt: SIM_NOW, closedAt: SIM_NOW, ratingOpenedAt: SIM_NOW },
            },
      );
    case 'booking/ownerConfirmArrival':
      // ص6/ص8/ص11 «وصل/كل شيء سليم» → مكتمل وتفتح نافذة التقييم.
      return mapBooking(state, action.bookingId, (b) => {
        if (!inState(b, ['confirmed', 'withDriver', 'delivered', 'failed'])) return null;
        const cod =
          b.cod && action.paidAmount !== undefined
            ? { ...b.cod, collectedByDriver: true }
            : b.cod && b.cod.collectedByDriver
              ? b.cod
              : b.cod && action.paidAmount === undefined && b.state === 'delivered'
                ? b.cod
                : b.cod;
        return {
          ...b,
          state: 'done',
          cod,
          events: { ...b.events, closedAt: SIM_NOW, ratingOpenedAt: SIM_NOW },
        };
      });
    case 'booking/ownerNotArrived':
      // O-11.4: ينتقل إلى الإدارة (adminReason: notArrived).
      return mapBooking(state, action.bookingId, (b) =>
        !inState(b, ['withDriver', 'failed', 'delivered'])
          ? null
          : { ...b, state: 'withAdmin', events: { ...b.events, adminAt: SIM_NOW, adminReason: 'notArrived', adminNote: action.reason } },
      );
    case 'booking/ownerProblem':
      // O-11.5: هناك مشكلة → الإدارة.
      return mapBooking(state, action.bookingId, (b) =>
        !inState(b, ['confirmed', 'withDriver', 'delivered', 'failed'])
          ? null
          : { ...b, state: 'withAdmin', events: { ...b.events, adminAt: SIM_NOW, adminReason: 'ownerProblem', adminNote: action.reason } },
      );
    case 'booking/ownerReceivedMoney':
      // O-11.6: يُزال الرصيد إن كان السائق سجّل التسليم.
      return {
        ...state,
        bookings: state.bookings.map((b) => {
          if (!action.bookingIds.includes(b.id) || !b.cod) return b;
          if (b.cod.ownerConfirmedHandover) return b;
          return { ...b, cod: { ...b.cod, ownerConfirmedHandover: true } };
        }),
      };
    case 'booking/undoConfirmArrival':
      // قرار 34: «تراجع» Toast «كل شيء سليم» — يعيد الحجز كما كان بالضبط
      // (الحالة ونافذة التقييم معًا — لقطة ما قبل التأكيد).
      return mapBooking(state, action.snapshot.id, () => action.snapshot);
    case 'booking/undoReceivedMoney':
      // قرار 34: «تراجع» Toast «استلمت» — يعيد الرصيد الذي أُزيل للتو.
      return {
        ...state,
        bookings: state.bookings.map((b) => {
          if (!action.bookingIds.includes(b.id) || !b.cod) return b;
          if (!b.cod.ownerConfirmedHandover) return b;
          return { ...b, cod: { ...b.cod, ownerConfirmedHandover: false } };
        }),
      };
    case 'booking/rate':
      // O-12: التقييم مرة واحدة ولا يتغير. §9.0 (تبويب «سجلّي»): تقييم
      // حجز السائق يشعل نقطة «تقييم جديد لم يره» حتى يفتح سجلّه.
      {
        const next = mapBooking(state, action.bookingId, (b) =>
          b.events.rating || !inState(b, ['done', 'notDone'])
            ? null
            : { ...b, events: { ...b.events, rating: { stars: action.stars, ...(action.reason ? { note: action.reason } : {}) } } },
        );
        if (next === state) return state;
        const rated = state.bookings.find((b) => b.id === action.bookingId);
        return rated?.driverId === 'D-1042'
          ? { ...next, ui: { ...next.ui, driverRatingsUnread: true } }
          : next;
      }
    case 'booking/cancel':
      // G-09: ألغِ الطلب (قبل رد السائق) أو ألغِ الحجز (مؤكد قبل الجلب).
      return mapBooking(state, action.bookingId, (b) => {
        if (action.by === 'owner' && !inState(b, ['awaitingDriver', 'awaitingPriceApproval', 'confirmed'])) return null;
        if (action.by === 'driver' && !inState(b, ['confirmed', 'awaitingDriver'])) return null;
        return {
          ...b,
          state: 'cancelled',
          events: { ...b.events, cancelledAt: SIM_NOW, cancelledBy: action.by, cancelReason: action.reason },
        };
      });

    // ── الاقتراحات (G-08): واحد مفتوح في كل مرة، والرد يطبّقه أو يرفضه.
    case 'booking/suggest':
      return mapBooking(state, action.bookingId, (b) =>
        !['confirmed', 'withDriver', 'failed'].includes(b.state) || b.suggestion
          ? null
          : {
              ...b,
              suggestion: {
                by: action.by,
                ...action.suggestion,
                suggestedAt: SIM_NOW,
              } satisfies BookingSuggestion,
            },
      );
    case 'booking/respondSuggestion':
      return mapBooking(state, action.bookingId, (b) => {
        const sug = b.suggestion;
        if (!sug) return null;
        const next: Booking = { ...b, suggestion: undefined };
        if (action.accept) {
          if (sug.price !== undefined) {
            if (sug.by === 'driver') next.offeredPrice = sug.price;
            else next.expectedPrice = sug.price;
          }
          if (sug.deliveryDate) next.deliveryDate = `${sug.deliveryDate}T00:00`;
          if (sug.arrival) next.arrival = sug.arrival;
          if (sug.pickup) next.pickup = sug.pickup;
        }
        return next;
      });

    // ── أوراق التنفيذ (D-10) ──
    case 'booking/pickup':
      // D-10.1 «استلمت الغرض» (واليوم الكامل «بدأت اليوم») — وس9 «استلمت
      // الغرض» بعد «لم يحضر» تعيده معك.
      return mapBooking(state, action.bookingId, (b) => {
        if (b.state === 'confirmed') {
          return { ...b, state: 'withDriver', events: { ...b.events, pickupAt: SIM_NOW } };
        }
        if (b.state === 'notDone' && b.notDoneReason === 'driverNoShow') {
          return {
            ...b,
            state: 'withDriver',
            notDoneReason: undefined,
            events: { ...b.events, pickupAt: SIM_NOW, driverObjectionAt: undefined },
          };
        }
        return null;
      });
    case 'booking/deliver':
      // D-10.2 «وصّلت» — من معك، أو مؤكد (وصّلت دون استلمت)، أو تعذّر
      // (المحاولة الثانية)؛ والمبلغ عند التسليم يسجَّل معه.
      return mapBooking(state, action.bookingId, (b) => {
        if (!inState(b, ['withDriver', 'confirmed', 'failed'])) return null;
        const cod = (() => {
          if (!b.cod || !action.cod) return b.cod;
          if (!action.cod.collected) {
            return { ...b.cod, collectedByDriver: false, notReceivedReason: action.cod.reason };
          }
          const amount = action.cod.amount !== undefined ? Math.round(action.cod.amount * 1000) : b.cod.amount;
          return { ...b.cod, collectedByDriver: true, amount, notReceivedReason: undefined };
        })();
        return { ...b, state: 'delivered', cod, events: { ...b.events, deliveredAt: SIM_NOW } };
      });
    case 'booking/fail':
      // D-10.3 «تعذّر التسليم» مع سببه.
      return mapBooking(state, action.bookingId, (b) =>
        !inState(b, ['withDriver'])
          ? null
          : { ...b, state: 'failed', events: { ...b.events, failedAt: SIM_NOW, failedReason: action.reason } },
      );
    case 'booking/returnGoods':
      // D-10.4 «أرجعت الغرض» → لم يكتمل (أجرة الإرجاع اقتراح G-08 لاحقًا).
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'failed'
          ? null
          : {
              ...b,
              state: 'notDone',
              notDoneReason: 'goodsReturned',
              events: { ...b.events, returnedAt: SIM_NOW, closedAt: SIM_NOW },
            },
      );
    case 'booking/driverHandedMoney':
      // D-10.5 «سلّمت المبلغ» — بانتظار تأكيد المشروع.
      return {
        ...state,
        bookings: state.bookings.map((b) => {
          if (!action.bookingIds.includes(b.id) || !b.cod) return b;
          if (b.cod.driverHandedToOwner) return b;
          return { ...b, cod: { ...b.cod, driverHandedToOwner: true } };
        }),
      };
    case 'booking/objection':
      // D-10.6 «غير صحيح» — يذهب الاعتراض إلى الإدارة (يبقى لم يكتمل).
      return mapBooking(state, action.bookingId, (b) =>
        b.state === 'notDone' && b.notDoneReason === 'driverNoShow' && !b.events.driverObjectionAt
          ? { ...b, events: { ...b.events, driverObjectionAt: SIM_NOW } }
          : null,
      );
    // ── S-سائق (خطة 1.3): التقديم والملف والأسعار والاعتراض على تقييم ──
    case 'driver/applyDraft':
      // D-02: كل «التالي» يحفظ المسودة (ح40) — الحالة «مسودة» منذ أول حفظ.
      return {
        ...state,
        driverApply: {
          ...state.driverApply,
          ...action.patch,
          status: state.driverApply.status === 'none' ? 'draft' : state.driverApply.status,
        },
      };
    case 'driver/applySubmit':
      // D-02.8 «أرسل التقديم» → D-03 قيد المراجعة.
      return state.driverApply.status === 'draft'
        ? { ...state, driverApply: { ...state.driverApply, status: 'review' } }
        : state;
    case 'driver/applyOutcome':
      // قرار الإدارة (مفتاحا المحاكاة في لوحة المحاكاة): مقبول أو مرفوض
      // بسبب حرفي. لا يعمل إلا في «قيد المراجعة» — ويصل السائق إشعاراً
      // بالنتيجة كما في التطبيق الحقيقي (D-03: «يصلك إشعار بالنتيجة»).
      if (state.driverApply.status !== 'review') return state;
      return {
        ...state,
        driverApply:
          action.outcome === 'accepted'
            ? { ...state.driverApply, status: 'accepted', reason: null }
            : { ...state.driverApply, status: 'rejected', reason: action.reason ?? 'معلومات ناقصة في تقديمك.' },
        notifications: [
          ...state.notifications,
          action.outcome === 'accepted'
            ? { key: 'driver_apply_accepted', role: 'driver', object: 'قُبل تقديمك كسائق — مرحباً بك', time: notifTime(), read: false }
            : { key: 'driver_apply_rejected', role: 'driver', object: `مرفوض تقديمك: ${action.reason ?? 'معلومات ناقصة في تقديمك.'}`, time: notifTime(), read: false },
        ],
      };
    case 'driver/applyEdit':
      // D-03 «صحّح وأعد التقديم» — المرفوض يعود مسودة قابلة للتعديل.
      return state.driverApply.status === 'rejected'
        ? { ...state, driverApply: { ...state.driverApply, status: 'draft', reason: null } }
        : state;
    case 'driver/profileEdit':
      // D-16: إرسال للمراجعة يعلّق القيم الجديدة (D-13 يعرضها)، وإلغاء
      // المعلّق يمحوه.
      return { ...state, driverProfileEdit: action.patch };
    case 'driver/priceBook':
      // D-14 «احفظ الأسعار» — كتاب واحد للاتجاهين (داخل المحافظة لا يمس).
      return { ...state, driverPrices: { inside: state.driverPrices.inside, rows: action.book.rows } };
    case 'driver/routeAdd':
      // D-15 «احفظ الخط» (وضع الإضافة).
      return mapLiveDriver(state, (d) => ({ ...d, routes: [...d.routes, action.route] }));
    case 'driver/routeEdit':
      return mapLiveDriver(state, (d) => ({
        ...d,
        routes: d.routes.map((r, i) => (i === action.index ? action.route : r)),
      }));
    case 'driver/routeRemove':
      // D-15 «احذف الخط» — ح15 يزيل العنصر من القائمة فوراً.
      return mapLiveDriver(state, (d) => ({ ...d, routes: d.routes.filter((_, i) => i !== action.index) }));
    case 'booking/ratingObjection':
      // D-12: اعتراض السائق على تقييم — بانتظار قرار الإدارة (قرار 15).
      return mapBooking(state, action.bookingId, (b) =>
        b.events.rating && !b.events.rating.objection
          ? { ...b, events: { ...b.events, rating: { ...b.events.rating, objection: 'pending' } } }
          : null,
      );
    case 'driver/ratingObjectionDecision':
      // قرار الإدارة (مفتاحا المحاكاة): أزاله من المعدل أو أبقاه.
      return mapBooking(state, action.bookingId, (b) =>
        b.events.rating?.objection === 'pending'
          ? { ...b, events: { ...b.events, rating: { ...b.events.rating, objection: action.decision } } }
          : null,
      );

    /* ── S-مراجع (خطة 1.5): شاشات الإدارة — الأهداف والقرارات ── */
    case 'admin/openDriver':
      return {
        ...state,
        delivery: { ...state.delivery, adminDriverId: action.id, adminReviewMode: action.mode ?? state.delivery.adminReviewMode },
      };
    case 'admin/openBooking':
      return { ...state, delivery: { ...state.delivery, adminBookingId: action.id } };
    case 'admin/openProject':
      return { ...state, delivery: { ...state.delivery, adminProjectId: action.id } };
    case 'admin/openHoldings':
      return { ...state, delivery: { ...state.delivery, adminHoldingsFilter: action.filter } };
    case 'admin/docDecision':
      // A-03: قرار وثيقة واحدة — «مقبولة» أو «مرفوضة» (يُشترط الكل مقبول
      // قبل «اقبل السائق» — تتحقق به الشاشة لا بالمخفّض).
      return {
        ...state,
        admin: {
          ...state.admin,
          docDecisions: { ...state.admin.docDecisions, [`${action.driverId}:${action.doc}`]: action.decision },
        },
      };
    case 'driver/editDecision': {
      // A-04: قبول التعديل يطبّقه على السائق الحي ويمحو المعلّق؛ والرفض
      // يمحوه مع سببه الذي يصل السائق حرفياً (ر-أ2).
      const edit = state.driverProfileEdit;
      if (!edit) return state;
      if (action.decision === 'rejected') {
        return {
          ...state,
          driverProfileEdit: null,
          notifications: [
            ...state.notifications,
            { key: 'admin_profile_edit', role: 'driver', object: 'رفض: سبب غير مذكور', time: notifTime(), read: false },
          ],
        };
      }
      return mapLiveDriver(
        {
          ...state,
          driverProfileEdit: null,
          notifications: [
            ...state.notifications,
            { key: 'admin_profile_edit', role: 'driver', object: 'قبِلت الإدارة تعديلك', time: notifTime(), read: false },
          ],
        },
        (d) => ({
          ...d,
          name: edit.name,
          phone: edit.phone,
          vehicle: { ...d.vehicle, kind: edit.vehicleKind },
          plate: edit.plate,
        }),
      );
    }
    case 'admin/closeBooking': {
      // A-09 ورقة الإغلاق: النتيجة والملاحظة تصلان الطرفين، والحجز يغلق
      // (مكتمل/لم يكتمل) — وعلى السائق إن احتُسب عليه يفتح التقييم للمالك.
      const b = state.bookings.find((x) => x.id === action.bookingId);
      if (!b || (b.state !== 'withAdmin' && !(b.state === 'notDone' && b.events.driverObjectionAt))) return state;
      const notice = (role: 'owner' | 'driver') => ({
        key: 'admin_closed' as const,
        role,
        object: `الحجز ${b.id.replace('B-', '')}: ${action.decision.outcome === 'done' ? 'مكتمل' : 'لم يكتمل'} — ${action.decision.note}`,
        time: notifTime(),
        read: false,
      });
      return {
        ...state,
        bookings: state.bookings.map((x) =>
          x.id === b.id
            ? {
                ...x,
                state: action.decision.outcome === 'done' ? 'done' : 'notDone',
                notDoneReason: action.decision.outcome === 'done' ? undefined : x.notDoneReason ?? 'adminDecision',
                events: { ...x.events, driverObjectionAt: undefined, adminAt: undefined },
              }
            : x,
        ),
        admin: { ...state.admin, closed: { ...state.admin.closed, [b.id]: action.decision } },
        notifications: [...state.notifications, notice('owner'), notice('driver')],
      };
    }
    case 'admin/noShowDecision': {
      // A-10 على «لم يحضر»: التثبيت يبقيه محتسباً على السائق؛ والإلغاء
      // يعيد الحجز «لم يكتمل» بلا إشارة ولا احتساب (ر-أ4) — كلاهما بملاحظة.
      const b = state.bookings.find((x) => x.id === action.bookingId);
      if (!b || b.state !== 'notDone' || !b.events.driverObjectionAt) return state;
      const notice = (role: 'owner' | 'driver') => ({
        key: 'admin_no_show_decision' as const,
        role,
        object: action.uphold
          ? `ثبّتت الإدارة «لم يحضر» — ${action.note}`
          : `ألغت الإدارة «لم يحضر» فلا يُحتسب — ${action.note}`,
        time: notifTime(),
        read: false,
      });
      return {
        ...state,
        bookings: state.bookings.map((x) =>
          x.id === b.id
            ? action.uphold
              ? { ...x, events: { ...x.events, driverObjectionAt: undefined } }
              : { ...x, events: { ...x.events, driverObjectionAt: undefined, noShowAt: undefined } }
            : x,
        ),
        admin: { ...state.admin, noShowDecisions: { ...state.admin.noShowDecisions, [b.id]: { uphold: action.uphold, note: action.note } } },
        notifications: [...state.notifications, notice('owner'), notice('driver')],
      };
    }
    case 'admin/suspendDriver': {
      // A-07: السائق يختفي من الدليل (ر-ص13)، وطلباته المنتظرة تُلغى،
      // ويصله السبب حرفياً إشعاراً.
      const driver = state.bookingDrivers.find((d) => d.id === action.driverId);
      if (!driver || driver.status === 'suspended') return state;
      return {
        ...state,
        bookingDrivers: state.bookingDrivers.map((d) => (d.id === action.driverId ? { ...d, status: 'suspended' as const } : d)),
        bookings: state.bookings.map((b) =>
          b.driverId === action.driverId && (b.state === 'awaitingDriver' || b.state === 'awaitingPriceApproval')
            ? {
                ...b,
                state: 'cancelled',
                events: { ...b.events, cancelledAt: SIM_NOW, cancelledBy: 'driverSuspended', cancelReason: 'أُوقف السائق' },
              }
            : b,
        ),
        notifications: [
          ...state.notifications,
          { key: 'admin_suspend', role: 'driver', object: `أُوقفت كسائق: ${action.reason}`, time: notifTime(), read: false },
        ],
      };
    }
    case 'admin/restoreDriver': {
      // «أعد السائق» من السجل نفسه (ر-أ6) — تأكيد ثم إشعار.
      const driver = state.bookingDrivers.find((d) => d.id === action.driverId);
      if (!driver || driver.status !== 'suspended') return state;
      return {
        ...state,
        bookingDrivers: state.bookingDrivers.map((d) => (d.id === action.driverId ? { ...d, status: 'receiving' as const } : d)),
        notifications: [
          ...state.notifications,
          { key: 'admin_restore', role: 'driver', object: 'أُعدت إلى الدليل — استقبل الطلبات', time: notifTime(), read: false },
        ],
      };
    }
    case 'admin/stopProjectDelivery':
      // A-15: إيقاف حجز التوصيل للمشروع (ر-أ7) — طلباته المنتظرة تُلغى
      // ويصل صاحبه السبب، وصاحبه يرى اللافتة في شاشاته.
      return {
        ...state,
        bookings: state.bookings.map((b) =>
          b.project === action.projectId && (b.state === 'awaitingDriver' || b.state === 'awaitingPriceApproval')
            ? {
                ...b,
                state: 'cancelled',
                events: { ...b.events, cancelledAt: SIM_NOW, cancelledBy: 'projectSuspended', cancelReason: 'أُوقف حجز التوصيل للمشروع' },
              }
            : b,
        ),
        admin: {
          ...state.admin,
          suspendedProjects: state.admin.suspendedProjects.includes(action.projectId)
            ? state.admin.suspendedProjects
            : [...state.admin.suspendedProjects, action.projectId],
        },
        notifications: [
          ...state.notifications,
          { key: 'admin_suspend', role: 'owner', object: `أُوقف حجز التوصيل لمشروعك: ${action.reason}`, time: notifTime(), read: false },
        ],
      };
    case 'admin/restoreProjectDelivery':
      // «أعد حجز التوصيل» من A-15 — تأكيد ثم إشعار.
      return {
        ...state,
        admin: { ...state.admin, suspendedProjects: state.admin.suspendedProjects.filter((p) => p !== action.projectId) },
        notifications: [
          ...state.notifications,
          { key: 'admin_restore', role: 'owner', object: 'عاد حجز التوصيل لمشروعك — احجز متى شئت', time: notifTime(), read: false },
        ],
      };
    case 'admin/signalIgnore':
      // A-11 «تجاهل»: يخرج الاسم من الطابور حتى إشارة جديدة (ر-أ5).
      return { ...state, admin: { ...state.admin, ignoredSignals: [...state.admin.ignoredSignals, action.party] } };
    case 'admin/roadRequest':
      // O-03 «أريد سائقاً لطريق»: يُسجّل لدى الإدارة (A-13 تجمعه بالطريق).
      return {
        ...state,
        admin: { ...state.admin, roadRequests: [...state.admin.roadRequests, { from: action.from, to: action.to, day: action.day, at: SIM_NOW }] },
      };
    case 'admin/driverAdmit': {
      // A-03 قرار متقدم من دليل الحجوزات (مهند D-1061): قبوله يدخله الدليل،
      // ورفضه يسجل سببه ويختفي من الطابور — ويصله إشعار في الحالين.
      const driver = state.bookingDrivers.find((d) => d.id === action.driverId);
      if (!driver || driver.status !== 'pendingReview') return state;
      return {
        ...state,
        bookingDrivers: state.bookingDrivers.map((d) =>
          d.id === action.driverId ? { ...d, status: action.admit ? ('receiving' as const) : ('rejected' as const) } : d,
        ),
        notifications: [
          ...state.notifications,
          {
            key: 'driver_review_decision',
            role: 'driver',
            object: action.admit ? 'قُبل تقديمك — أهلاً بك سائقًا' : `رُفض تقديمك: ${action.reason ?? ''}`,
            time: notifTime(),
            read: false,
          },
        ],
      };
    }
    case 'admin/sendAlert':
      // A-16 «نبّه»: النص يصل الطرف إشعاراً (ر-أ5) ويسجّل.
      return {
        ...state,
        admin: { ...state.admin, alerts: [...state.admin.alerts, { to: action.to, text: action.text, at: SIM_NOW }] },
        notifications: [
          ...state.notifications,
          { key: 'admin_alert', role: action.to, object: action.text, time: notifTime(), read: false },
        ],
      };
    case 'admin/reportHandled': {
      // معالجة بلاغ G-06: يخرج من طابور الإدارة ويصل المبلّغ الرد.
      const report = state.admin.reports[action.index];
      if (!report) return state;
      return {
        ...state,
        admin: { ...state.admin, reports: state.admin.reports.filter((_, i) => i !== action.index) },
        notifications: [
          ...state.notifications,
          { key: 'report_replied', role: report.from, object: 'عولج بلاغك', time: notifTime(), read: false },
        ],
      };
    }

    /* ── S-مراجع (خطة 1.4): الشاشات المشتركة ── */
    case 'report/toAdmin':
      // G-06: البلاغ يسجل لدى الإدارة (يراه المراجع في طابور البلاغات).
      return {
        ...state,
        admin: {
          ...state.admin,
          reports: [
            ...state.admin.reports,
            { from: action.from, reason: action.reason, details: action.details, bookingId: action.bookingId, at: SIM_NOW },
          ],
        },
        notifications: [
          ...state.notifications,
          { key: 'admin_report', role: 'reviewer', object: `${action.reason}${action.bookingId ? ` — الحجز ${action.bookingId.replace('B-', '')}` : ''}`, time: notifTime(), read: false },
        ],
      };
    case 'admin/notificationsToggle':
      // G-05: مفتاح إشعارات الجهاز (محاكاة المحاكاة — التخزين على الجهاز
      // مسموح في المحاكاة وحدها).
      return { ...state, admin: { ...state.admin, notificationsEnabled: action.enabled } };
    case 'admin/testNotification':
      // G-05 «جرّب الإشعار»: إشعار حقيقي يصل مركز الإشعارات للدور الحالي.
      return {
        ...state,
        notifications: [
          ...state.notifications,
          {
            key: 'admin_test_notification',
            role: state.role && state.role !== 'guest' ? state.role : 'owner',
            object: 'تجربة الإشعارات تعمل',
            time: notifTime(),
            read: false,
          },
        ],
      };
    case 'project/quickCreate':
      // V-04 «مشروع جديد بسرعة»: المستخدم بلا مشروع يدخل واجهة المالك
      // باسم مشروعه الجديد (المحاكاة: تعليق الاسم على المشروع الأول).
      return {
        ...state,
        role: 'owner',
        admin: { ...state.admin, quickProjectName: action.name },
        ui: { ...state.ui, settingsEdits: { ...state.ui.settingsEdits, nameOverrides: { ...state.ui.settingsEdits.nameOverrides, yasmine: action.name } } },
      };
    default:
      return state;
  }
}

/** وقت الإشعارات التي تولّده الإدارة — بعد ساعة المحاكاة بقليل. */
function notifTime(): string {
  return '11:05 ص';
}
