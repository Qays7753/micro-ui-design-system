/**
 * DriverPickSheet — O-14 «اختيار سائق من طلبات مانج» (التوصيل 3.3،
 * ورقة 1402 ور-ص10): حجز توصيل لطلب عميل بأسرع طريق.
 *
 * - العنوان «من يوصّل الطلب؟»، وتحته caption «إلى {العميل}، {المنطقة}».
 * - قسم «المفضلون» وقسم «استعملتهم مؤخراً» (آخر 5، غير المفضلين) — صفوف
 *   بصورة واسم وتقييم، و«{السعر} لهذا الطريق» إن كان معروفاً من خطوط
 *   السائق. لا يظهر غير المتاحين (قرار 14).
 * - «كل السائقين» يفتح O-01 بوضع الاختيار وبفلتري «من» و«إلى» من الطلب.
 * - اختيار سائق: O-05 بنوع «توصيل لعميل»، والمستلم والعنوان من الطلب —
 *   **لا يُعبّأ المبلغ عند التسليم من مانج (§0.6)**.
 * - القسمان فارغان: لا تظهر الورقة — تفتح O-01 بوضع الاختيار مباشرة
 *   (يقررها فاتح الورقة عبر pickSectionsFor).
 */
import {
  Button,
  EntityMark,
  Money,
  ObjectRow,
  Section,
  Sheet,
} from '@micro/ds';
import { useEffect } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { moneyText } from '../parts';
import { directoryDrivers } from '../../data/bookings';
import type { Booking, BookingDriver } from '../../data/bookings';
import type { Order } from '../../data/types';
import { driverPhoto } from '../../delivery/parts';
import { draftFromOrder } from '../../delivery/drafts';

/** سعر السائق لهذا الطريق إن كان لخطوطه سعر مطابق (بأي اتجاه). */
function routePriceFor(d: BookingDriver, from: string, to: string): number | null {
  const r = d.routes.find(
    (x) =>
      (x.fromGovernorate === from && x.toGovernorates.includes(to)) ||
      (x.fromGovernorate === to && x.toGovernorates.includes(from)),
  );
  return r?.price ?? null;
}

/** قسما O-14: المفضلون، والمستعملون مؤخراً (غير المفضلين) — للفاتح
 *  والورقة معاً (القسمان فارغان = لا ورقة أصلاً). */
export function pickSectionsFor(
  state: { bookings: readonly Booking[]; bookingDrivers: readonly BookingDriver[] },
  order: Order,
): { favorites: BookingDriver[]; recent: BookingDriver[] } {
  const directory = directoryDrivers([...state.bookingDrivers]);
  const favorites = directory.filter((d) => d.favorite);
  // آخر من حجز معهم المشروع (بطلب حجز حديث أولاً) — غير المفضلين، حتى 5.
  const ordered = [...state.bookings]
    .filter((b) => b.project === order.project)
    .sort((a, b) => (a.events.requestedAt < b.events.requestedAt ? 1 : -1));
  const seen = new Set<string>();
  const recent: BookingDriver[] = [];
  for (const b of ordered) {
    if (seen.has(b.driverId)) continue;
    seen.add(b.driverId);
    const d = directory.find((x) => x.id === b.driverId);
    if (d && !d.favorite && !recent.includes(d)) recent.push(d);
    if (recent.length >= 5) break;
  }
  return { favorites, recent };
}

/** فتح الدليل بوضع الاختيار لطلب مانج (O-14 «كل السائقين» والقسمان الفارغان). */
export function openOrderSelection(
  dispatch: ReturnType<typeof useSimDispatch>,
  order: Order,
  fromGovernorate: string,
) {
  dispatch({ type: 'delivery/editOf', bookingId: null });
  dispatch({ type: 'delivery/selection', selection: { kind: 'order', id: order.id } });
  dispatch({
    type: 'delivery/filters',
    patch: { from: fromGovernorate, to: order.location?.governorate ?? '' },
  });
  dispatch({ type: 'delivery/segment', segment: 'drivers' });
  // الطريق من شاشة الطلبات: التبويب نفسه يفتح الدليل بوضع الاختيار.
  dispatch({ type: 'ui/navigate', screen: 'delivery', kind: 'tab' });
}

/** صف سائق واحد في O-14: صورة واسم وتقييم، وسعر الطريق إن عُرف. */
function PickRow({
  d,
  order,
  fromGovernorate,
  location,
}: {
  d: BookingDriver;
  order: Order;
  fromGovernorate: string;
  location: { governorate: string; area: string; address: string } | null;
}) {
  const dispatch = useSimDispatch();
  const price = routePriceFor(d, fromGovernorate, order.location!.governorate);
  const rating = 'isNew' in d.rating ? 'سائق جديد' : `${d.rating.value.toFixed(1)} (${d.rating.count} تقييماً)`;
  return (
    <ObjectRow
      leading={<EntityMark src={driverPhoto(d)} value={d.name} />}
      label={d.name}
      caption={rating}
      value={price != null ? <Money value={moneyText(price)} mode="compact" /> : undefined}
      trailing={price != null ? <span className="sim-driverpick-route">لهذا الطريق</span> : undefined}
      onPress={() => {
        // O-05 بنوع «توصيل لعميل»: الاسم والعنوان وحدهما من الطلب (§0.6).
        // فتح النموذج يستبدل هذه الورقة في خانتها — لا إغلاق قبله (كان
        // الإغلاق الأخير يلغي الفتح فلا يظهر النموذج أبداً).
        dispatch({ type: 'delivery/editOf', bookingId: null });
        dispatch({ type: 'delivery/selection', selection: null });
        dispatch({ type: 'delivery/draft', draft: draftFromOrder(d.id, order, location) });
        // O-05 شاشة عمق (L1.1 قاعدة 2): الورقة تُغلق ثم تُفتح الوجهة.
        dispatch({ type: 'ui/openSheet', id: null });
        dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward' });
      }}
    />
  );
}

export function DriverPickSheet({ orderId, onDismiss }: { orderId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const order = state.orders.find((o) => o.id === orderId);
  // موقع المشروع من الحالة (O-06) — وسعر الطريق منه.
  const location = state.delivery.projectLocations[state.project] ?? null;
  const fromGovernorate = location?.governorate ?? '';
  const { favorites, recent } = order
    ? pickSectionsFor(state, order)
    : { favorites: [], recent: [] as BookingDriver[] };

  // القسمان فارغان (لا يقع ببيانات اليوم): لا ورقة — O-01 بوضع الاختيار.
  useEffect(() => {
    if (order && favorites.length === 0 && recent.length === 0) {
      openOrderSelection(dispatch, order, fromGovernorate);
      onDismiss();
    }
  }, [order, favorites.length, recent.length, dispatch, onDismiss, state.project, fromGovernorate]);

  if (!order || !order.location) return null;

  return (
    <Sheet label="من يوصّل الطلب؟" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-driverpick-caption">إلى {order.customer}، {order.location.area}</p>
        {favorites.length ? (
          <Section label="المفضلون">
            <div className="sim-rows">
              {favorites.map((d) => (
                <PickRow key={d.id} d={d} order={order} fromGovernorate={fromGovernorate} location={location} />
              ))}
            </div>
          </Section>
        ) : null}
        {recent.length ? (
          <Section label="استعملتهم مؤخراً">
            <div className="sim-rows">
              {recent.map((d) => (
                <PickRow key={d.id} d={d} order={order} fromGovernorate={fromGovernorate} location={location} />
              ))}
            </div>
          </Section>
        ) : null}
        <Button
          variant="secondary"
          onPress={() => {
            openOrderSelection(dispatch, order, fromGovernorate);
            onDismiss();
          }}
        >
          كل السائقين
        </Button>
      </div>
    </Sheet>
  );
}
