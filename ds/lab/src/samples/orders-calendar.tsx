/**
 * بيانات تقويم الطلبات وحالته في المختبر. الشكل كله من OrdersCalendar في
 * المكتبة، وهو نفسه ما تستدعيه شاشة «الطلبات» في المحاكي: هنا بيانات فقط.
 */
import { useState } from 'react';
import { AgendaList, OrdersCalendar } from '@micro/ds';
import type { OrderRowProps, OrdersCalendarProps, OrdersCalendarView } from '@micro/ds';

const TODAY = '2026-11-27';
type Seed = readonly [id: string, day: string, time: string, title: string, qty: string, customer: string, duration?: string];

const ORDERS: readonly Seed[] = [
  ['1205', '2026-11-14', '11:00 ص', 'شمعة معطرة — قارورة كونكريت', '× 40', 'سلمى الحوراني'],
  ['1206', '2026-11-20', '4:00 م', 'توزيعة عصاريات وصباريات', '× 60', 'خالد الزعبي'],
  ['1209', '2026-11-26', '12:00 م', 'صبارية — عبوة كونكريت', '× 80', 'رنا العبادي'],
  ['1226', TODAY, '9:00 ص', 'توزيعة عصارية — عبوة كونكريت', '× 150', 'رنا العبادي'],
  ['1227', TODAY, '9:30 ص', 'شمعة معطرة — قارورة كونكريت', '× 200', 'سلمى الحوراني'],
  ['1228', TODAY, '10:00 ص', 'صبارية — عبوة كونكريت', '× 300', 'خالد الزعبي'],
  ['1229', TODAY, '10:30 ص', 'استيكر مخصص — شعار الزبون', '× 150', 'أبو محمد (محل النور للهدايا)'],
  ['1210', TODAY, '11:00 ص', 'جلسة اختيار — عينات الأعراس', '', 'سلمى الحوراني', '45 دقيقة'],
  ['1230', TODAY, '12:00 م', 'توزيعة عصاريات وصباريات', '× 200', 'رنا العبادي'],
  ['1232', TODAY, '1:00 م', 'توزيعة كونكريت مخصصة — شكل الزبون', '× 150', 'خالد الزعبي'],
  ['1234', TODAY, '2:00 م', 'توزيعة عرس — عصاريات وشموع', '× 300', 'رنا العبادي', '45 دقيقة'],
  ['1240', '2026-11-28', '10:00 ص', 'صبار صغير — عبوة كونكريت', '× 20', 'خالد الزعبي'],
  ['1241', '2026-11-29', '1:00 م', 'استيكر مخصص — شعار الزبون', '× 150', 'سلمى الحوراني'],
  ['1242', '2026-11-30', '5:00 م', 'شمعة معطرة — قارورة كونكريت', '× 30', 'رنا العبادي'],
];

const dmy = (iso: string) => iso.split('-').reverse().join('/');
const countText = (n: number) =>
  n === 0 ? 'لا طلبات' : n === 1 ? 'طلب واحد' : n === 2 ? 'طلبان' : n <= 10 ? `${n} طلبات` : `${n} طلبًا`;

const ITEMS = Object.fromEntries(
  ORDERS.map(([, day]) => [dmy(day), { count: ORDERS.filter((o) => o[1] === day).length, attention: false }]),
);

export function OrdersCalendarSample({
  say = () => undefined,
  ...host
}: { say?: (text: string) => void } & Partial<OrdersCalendarProps>) {
  const [day, setDay] = useState(TODAY);
  const [view, setView] = useState<OrdersCalendarView>('calendar');
  const rowOf = ([id, , time, title, qty, customer, duration]: Seed): OrderRowProps => ({
    label: title,
    labelLines: 2,
    density: 'tight',
    caption: [qty, customer, `طلب ${id}`].filter(Boolean),
    value: time,
    ...(duration ? { extraStatus: { label: duration, tone: 'neutral' as const } } : {}),
    onPress: () => say(`طلب ${id}`),
  });
  const ofDay = (iso: string) => ORDERS.filter((o) => o[1] === iso);
  const upcoming = [
    { iso: TODAY, label: 'اليوم', today: true },
    { iso: '2026-11-28', label: 'غداً' },
    { iso: '2026-11-29', label: 'الأحد 29/11' },
    { iso: '2026-11-30', label: 'الاثنين 30/11' },
  ];
  return (
    <OrdersCalendar
      view={view}
      value={day}
      today={TODAY}
      max="31/12/2027"
      items={ITEMS}
      countText={countText(ofDay(day).length)}
      rows={ofDay(day).map((o) => ({ id: o[0], row: rowOf(o) }))}
      onChange={setDay}
      onAdd={() => say('طلب جديد')}
      onProducts={() => say('المنتجات')}
      onViewChange={setView}
      {...host}
    >
      <AgendaList
        tight
        mark={false}
        items={upcoming.map(({ iso, ...head }) => ({
          ...head,
          count: countText(ofDay(iso).length),
          date: iso,
          rows: ofDay(iso).map((o) => ({ label: o[3], time: o[2], detail: rowOf(o) })),
        }))}
        initialDate={TODAY}
        headerFormat="numeric"
      />
    </OrdersCalendar>
  );
}
