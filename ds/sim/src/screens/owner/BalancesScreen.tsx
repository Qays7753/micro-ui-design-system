/**
 * BalancesScreen — O-15 مبالغ لدى السائقين (المجموعة 4، مواصفة 3.3 الجزء
 * 8): المجموع وتحته عدد السائقين، وصفوف BalanceRow الأكبر أولًا (2.2.10:
 * «من 3 حجوزات» بلا عمر)، والضغط يفتح صفحة السائق: حجوزاتها التي فيها
 * مبلغ لم يُستكمل (الرقم والتاريخ والمستلم والأجرة المخصومة والصافي
 * وحالة التسليم) وتواصلها بالرسالة 13.4.3 وزر «استلمت المبلغ» يفتح
 * O-11.6 متعدد الحجوزات بمربعات الاختيار والمجموع الحي. الرصيد السالب
 * (الأجرة أكبر من المستلم — قرار 13) قسم منفصل «مبالغ عليك للسائقين»،
 * و«ما استلمته» إفصاحًا.
 */
import {
  ActionBar,
  BalanceRow,
  ContextBar,
  Checkbox,
  Disclosure,
  IconButton,
  KeyValueList,
  Metric,
  Surface,
  Section,
  Well,
  BackIcon,
  Button,
  Sheet,
  ContactBar,
  Money,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { bookingNumber, moneyD, dayDisplay } from '../../data/bookings';
import type { Booking } from '../../data/bookings';
import { codNetOf, liveDriver } from '../../delivery/parts';
import { moneyText } from '../parts';
import { arabicCount } from '../../lib/arabicCount';
import { SimActionBar } from '../../shell/SimActionBar';

/** صافي مبلغ حجز عند السائق (لم يسلّمه أو سلّمه ولم يؤكده المالك). */
function pendingCod(b: Booking): number | null {
  return codNetOf(b);
}

export function BalancesScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [openDriver, setOpenDriver] = useState<string | null>(null);
  const [receivedOpen, setReceivedOpen] = useState(false);
  const mine = state.bookings.filter((b) => b.project === state.project);

  const withCod = mine.filter((b) => b.cod);
  // الرصيد لكل سائق: مجموع الصوافي الموجبة، والسالب قسمه.
  const byDriver = new Map<string, Booking[]>();
  for (const b of withCod) {
    if (pendingCod(b) === null) continue;
    const list = byDriver.get(b.driverId) ?? [];
    list.push(b);
    byDriver.set(b.driverId, list);
  }
  const rows = [...byDriver.entries()]
    .map(([driverId, list]) => ({
      driverId,
      list,
      net: list.reduce((s, b) => s + (pendingCod(b) ?? 0), 0),
    }))
    .filter((r) => r.net !== 0);
  const positive = rows.filter((r) => r.net > 0).sort((a, b) => b.net - a.net);
  const negative = rows.filter((r) => r.net < 0);
  const total = positive.reduce((s, r) => s + r.net, 0);
  const settled = mine.filter((b) => b.cod?.ownerConfirmedHandover);

  const driver = openDriver ? liveDriver(state.bookingDrivers, openDriver) : null;
  const driverList = openDriver ? (byDriver.get(openDriver) ?? []) : [];

  if (driver) {
    const driverName = driver.name;
    const net = driverList.reduce((s, b) => s + (pendingCod(b) ?? 0), 0);
    const waNumbers = driverList.map((b) => bookingNumber(b.id)).join('، ');
    // 13.4.3: رسالة المبالغ.
    const waMessage = `مرحبا ${driverName}، معك صاحب مشروع ${state.project === 'yasmine' ? 'ورشة الياسمين للخياطة' : 'حلويات بيت الريف'}. بخصوص المبالغ اللي معك من توصيلاتنا على مايكرو: ${moneyD(net)} دينار، من الطلبات رقم ${waNumbers}.\n`;
    return (
      <div className="sim-screen" data-sim-screen-body="balances">
        <ContextBar
          label={driverName}
          leading={
            <IconButton label="رجوع إلى مبالغ السائقين" onPress={() => setOpenDriver(null)}>
              <BackIcon size={20} />
            </IconButton>
          }
        />
        <div className="sim-screen__body">
          {/* ب3 (خطة 1.1 O-15): رأس القراءة داخل سطح واحد — لا رقم عائم
              على الأرضية. البند 191 (7856fac06): قيمة Metric عقدة Money
              فتحمل لون معناها — «المجموع لديه» لك مع السائقين أخضر
              (§2.3)، والإخفاء يقرأه Money نفسه. */}
          <Surface>
            <Metric
              label="المجموع لديه"
              value={<Money size="lg" value={moneyText(net)} direction="in" srDebt="forYou" />}
            />
          </Surface>
          <Section label="الحجوزات">
            <div className="sim-rows">
              {driverList.map((b) => (
                <Well key={b.id}>
                  <KeyValueList
                    items={[
                      { label: 'الحجز', value: `${bookingNumber(b.id)} · ${dayDisplay(b.events.deliveredAt ?? b.deliveryDate)}` },
                      { label: 'المستلم', value: b.to?.contact?.name ?? '—' },
                      ...(b.cod!.feePayer === 'driverDeducts'
                        ? [{ label: 'الأجرة المخصومة', value: <Money value={moneyText(b.offeredPrice ?? b.expectedPrice ?? 0)} direction="out" /> }]
                        : []),
                      { label: 'الصافي', value: <Money value={moneyText(Math.max(pendingCod(b) ?? 0, 0))} direction="in" /> },
                      {
                        label: 'الحالة',
                        value: b.cod!.driverHandedToOwner ? 'سجّل أنه سلّمه' : 'لم يسلّمه بعد',
                      },
                    ]}
                  />
                </Well>
              ))}
            </div>
          </Section>
          <ContactBar value={driver.phone} label={driverName} showNumber message={waMessage} />
          {/* SimActionBar يقيس ارتفاع الشريط فيحجز نهاية الجسم مساحته (P6.2). */}
          <SimActionBar>
            <ActionBar
              label="استلمت المبلغ"
              onPress={() => dispatch({ type: 'ui/openSheet', id: `receivedMulti:${driver.id}` })}
            />
          </SimActionBar>
        </div>
      </div>
    );
  }

  if (mine.length === 0 || rows.length === 0) {
    return (
      <div className="sim-screen" data-sim-screen-body="balances">
        <ContextBar
          label="مبالغ لدى السائقين"
          leading={
            <IconButton label="رجوع إلى التوصيل" onPress={() => dispatch({ type: 'ui/back' })}>
              <BackIcon size={20} />
            </IconButton>
          }
        />
        <div className="sim-screen__body">
          <p className="sim-delivery-empty__line">لا توجد مبالغ لك لدى أحد.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sim-screen" data-sim-screen-body="balances">
      <ContextBar
        label="مبالغ لدى السائقين"
        leading={
          <IconButton label="رجوع إلى التوصيل" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        {/* ب3/ب1 (خطة 1.1 O-15): الرأس داخل سطح واحد، والصفوف داخل سطح
            القائمة — عدد السائقين في caption القسم (ب1: العدد في
            caption الخاص بـSection) لا فقرة عائمة ولا مكرر، والمال
            compact (قرار 25). */}
        <Surface>
          {/* البند 191 (7856fac06): قيمة Metric عقدة Money — مجموع
              «السائقون» (لك معهم) أخضر (§2.3). */}
          <Metric
            label="المجموع"
            value={<Money size="lg" value={moneyText(total)} direction="in" srDebt="forYou" />}
          />
        </Surface>
        <Section label="السائقون" caption={positive.length}>
          <Surface>
            <div className="sim-rows">
              {positive.map((r) => {
                const d = liveDriver(state.bookingDrivers, r.driverId);
                return (
                  <BalanceRow
                    key={r.driverId}
                    label={d?.name ?? r.driverId}
                    caption={`من ${arabicCount(r.list.length, { one: 'حجز', two: 'حجوزتين', few: 'حجوزات', many: 'حجزاً' })}`}
                    amount={moneyText(r.net)}
                    /* القرار 85 §2.3: مبالغ لك مع السائقين — دائرة خضراء
                       ومبلغ أخضر (المعنى من direction لا لون من الشاشة). */
                    direction="in"
                    mode="compact"
                    onPress={() => setOpenDriver(r.driverId)}
                  />
                );
              })}
            </div>
          </Surface>
        </Section>
        {negative.length ? (
          <Section label="مبالغ عليك للسائقين" caption={negative.length}>
            <Surface>
              <div className="sim-rows">
                {negative.map((r) => {
                  const d = liveDriver(state.bookingDrivers, r.driverId);
                  return (
                    <BalanceRow
                      key={r.driverId}
                      label={`عليك لـ${d?.name ?? r.driverId}`}
                      caption={`من ${arabicCount(r.list.length, { one: 'حجز', two: 'حجوزتين', few: 'حجوزات', many: 'حجزاً' })}`}
                      amount={moneyText(Math.abs(r.net))}
                      /* §2.3: عليك للسائقين — دائرة بترولية ومبلغ بترولي. */
                      direction="out"
                      mode="compact"
                      onPress={() => setOpenDriver(r.driverId)}
                    />
                  );
                })}
              </div>
            </Surface>
          </Section>
        ) : null}
        {settled.length ? (
          <Disclosure label="ما استلمته" caption={String(settled.length)} selected={receivedOpen} onChange={setReceivedOpen}>
            {receivedOpen ? (
              <Surface>
                <div className="sim-rows">
                  {settled.map((b) => (
                    <BalanceRow
                      key={b.id}
                      label={liveDriver(state.bookingDrivers, b.driverId)?.name ?? b.driverId}
                      caption={`الحجز ${bookingNumber(b.id)}`}
                      amount={moneyText(b.cod?.amount ?? 0)}
                      /* §2.3: ما استلمته منهم — دائرة خضراء ومبلغ أخضر. */
                      direction="in"
                      mode="compact"
                    />
                  ))}
                </div>
              </Surface>
            ) : null}
          </Disclosure>
        ) : null}
        {/* R4-7: نصف الشاشة السفلي كان فراغاً صامتاً — سطر يشرح ما هذه
            المبالغ ومصيرها، بلا فراغ ميت أسفل آخر قسم. */}
        <p className="sim-form-help">
          هذه المبالغ لدى السائقين لحجوزاتك — تُسوّى عند التسليم، وما استلمته يظهر في «ما استلمته» أسفلها.
        </p>
      </div>
    </div>
  );
}

/** O-11.6 متعدد الحجوزات: مربعات اختيار والمجموع يتبعها. */
export function ReceivedMultiSheet({ driverId, onDismiss }: { driverId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const bookings = state.bookings.filter(
    (b) => b.project === state.project && b.driverId === driverId && b.cod && pendingCod(b) !== null && b.cod.collectedByDriver && b.cod.driverHandedToOwner && !b.cod.ownerConfirmedHandover,
  );
  const [picked, setPicked] = useState<string[]>(bookings.map((b) => b.id));
  const total = bookings
    .filter((b) => picked.includes(b.id))
    .reduce((s, b) => s + (pendingCod(b) ?? 0), 0);
  const driver = liveDriver(state.bookingDrivers, driverId);
  return (
    <Sheet label={`هل استلمت ${moneyD(total)} د من ${driver?.name ?? ''}؟`} onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        {bookings.map((b) => (
          <Checkbox
            key={b.id}
            label={`الحجز ${bookingNumber(b.id)} · ${dayDisplay(b.events.deliveredAt ?? b.deliveryDate)}`}
            selected={picked.includes(b.id)}
            onChange={(sel) =>
              setPicked((prev) => (sel ? [...prev, b.id] : prev.filter((x) => x !== b.id)))
            }
          />
        ))}
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            disabled={!picked.length}
            onPress={() => {
              dispatch({ type: 'booking/ownerReceivedMoney', bookingIds: picked });
              onDismiss();
            }}
          >
            نعم، استلمت {moneyD(total)} د
          </Button>
          <Button variant="text" onPress={onDismiss}>
            رجوع
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
