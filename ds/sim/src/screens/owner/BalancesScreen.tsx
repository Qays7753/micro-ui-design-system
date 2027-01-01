/**
 * BalancesScreen — MICRO-R7 (14-delivery §3/§5): مبالغ عند السائقين.
 *
 * - **البطاقة (B01):** بطاقة المجموع — «المجموع» وتحته المبلغ
 *   (title-screen، ثلاث خانات دائماً) وتحت خط شعري الحقائق: «عند
 *   N سائقين» و«متأخر N د» بلون الانتظار. المجموع = ما للسائقين
 *   الذين لك عندهم (لا يُطرح منه ما عليك لسائق آخر — §5)، وعددهم
 *   عدد السائقين لا الحجوزات، و«متأخر» ما مر على تسليمه أكثر من
 *   24 ساعة ولم تُستلم (قرار المالك 27/12: من سجّل أنه سلّمك — مثل
 *   عمر — لا يُحسب متأخراً).
 * - **الصفوف (B01/B03):** صفوف 06 بصورة السائق: المتأخر أولاً
 *   والأقدم قبله، ثم من سجّل أنه سلّمك (وزره «استلمت» يفتح O-11.6
 *   متعدد الحجوزات)، ثم الباقي؛ وسطر السبب «متأخر 3 أيام» بلون
 *   الانتظار أو «قال إنه سلّمك» أو «منذ اليوم 2:10 م». وعليك لسائق
 *   قسمه «عليك لسائقين» (B03) بسطر «أجرة حجز {N}».
 * - **هذه الفلوس لا تدخل في أي رقم في المالية** حتى تضغط «استلمت»
 *   (§5) — الدخل والمصروف من حركات التطبيق وحدها.
 * - **الحالات:** B04 لا مبالغ — EmptyState؛ وB05 الإخفاء — المبالغ
 *   «••••» وسطر «فيها متأخر»؛ وصف السائق يفتح صفحة مبالغه الموجودة.
 */
import {
  ActionBar,
  Button,
  Checkbox,
  ContactBar,
  ContextBar,
  Disclosure,
  EmptyState,
  EntityMark,
  IconButton,
  KeyValueList,
  Metric,
  Money,
  ObjectRow,
  Section,
  Sheet,
  Surface,
  Well,
  BackIcon,
  DebtIcon,
  useAmountVisibility, t } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { bookingNumber, moneyD, dayDisplay } from '../../data/bookings';
import type { Booking } from '../../data/bookings';
import { balanceRowCaption, codNetOf, driverPhoto, driversBalances, driversCountAfterAt, liveDriver } from '../../delivery/parts';
import { moneyText } from '../parts';
import { SimActionBar } from '../../shell/SimActionBar';

/** صافي مبلغ حجز عند السائق (لم يسلّمه أو سلّمه ولم يؤكده المالك). */
function pendingCod(b: Booking): number | null {
  return codNetOf(b);
}

export function BalancesScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { hidden } = useAmountVisibility();
  const [openDriver, setOpenDriver] = useState<string | null>(null);
  const [receivedOpen, setReceivedOpen] = useState(false);
  const mine = state.bookings.filter((b) => b.project === state.project);

  /* §5: الحساب المشترك مع مربع التوصيل — الترتيب والحقائق والسطور
     من driversBalances (المتأخر أولاً والأقدم قبله، ثم من سجّل أنه
     سلّمك، ثم الباقي). */
  const balances = driversBalances(mine);
  const positive = balances.filter((r) => r.net > 0);
  const negative = balances.filter((r) => r.net < 0);
  const total = positive.reduce((s, r) => s + r.net, 0);
  const lateTotal = positive.reduce((s, r) => s + r.lateNet, 0);
  const settled = mine.filter((b) => b.cod?.ownerConfirmedHandover);

  const driver = openDriver ? liveDriver(state.bookingDrivers, openDriver) : null;
  const driverList = openDriver
    ? mine.filter((b) => b.driverId === openDriver && pendingCod(b) !== null)
    : [];

  if (driver) {
    const driverName = driver.name;
    const net = driverList.reduce((s, b) => s + (pendingCod(b) ?? 0), 0);
    const waNumbers = driverList.map((b) => bookingNumber(b.id)).join('، ');
    // 13.4.3: رسالة المبالغ.
    const waMessage = `مرحبا ${driverName}، معك صاحب مشروع ${state.project === 'yasmine' ? 'Zman Greens' : 'حلويات بيت الريف'}. بخصوص المبالغ اللي معك من توصيلاتنا على مايكرو: ${moneyD(net)} دينار، من الطلبات رقم ${waNumbers}.\n`;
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
          <ContactBar value={driver.phone} label={driverName} showNumber message={waMessage} pair="links" />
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

  if (mine.length === 0 || balances.length === 0) {
    /* B04: لا مبالغ — EmptyState بجملة TEXTS. */
    return (
      <div className="sim-screen" data-sim-screen-body="balances">
        <ContextBar
          label={t('tile.actionBalances')}
          leading={
            <IconButton label="رجوع إلى التوصيل" onPress={() => dispatch({ type: 'ui/back' })}>
              <BackIcon size={20} />
            </IconButton>
          }
        />
        <div className="sim-screen__body">
          <EmptyState icon={<DebtIcon />} label="لا فلوس لك عند أي سائق الآن." />
        </div>
      </div>
    );
  }

  return (
    <div className="sim-screen" data-sim-screen-body="balances">
      <ContextBar
        label={t('tile.actionBalances')}
        leading={
          <IconButton label="رجوع إلى التوصيل" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        {/* B01: بطاقة المجموع — المبلغ ثلاث خانات دائماً (§5)، والحقائق
            تحت خط شعري: العدد ثم المتأخر (المربع فيه الفلس فقط إن لم
            يكن صفراً؛ الصفحة ثلاث خانات). */}
        <Surface className="mds-balance-head">
          <p className="mds-type-label">المجموع</p>
          <span className="mds-balance-total">
            <Money size="title" value={moneyText(total)} direction="in" srDebt="forYou" />
          </span>
          <div className="mds-balance-facts">
            <span>
              عند <b>{driversCountAfterAt(positive.length)}</b>
            </span>
            {lateTotal > 0 ? (
              <span className="mds-tile-action-line--late">
                {hidden ? 'فيها متأخر' : <>متأخر <Money size="inherit" whole value={moneyText(lateTotal)} /></>}
              </span>
            ) : null}
          </div>
        </Surface>
        <Section label="السائقون" caption={positive.length}>
          <Surface density="list">
            {positive.map((r) => {
              const d = liveDriver(state.bookingDrivers, r.driverId);
              const name = d?.name ?? r.driverId;
              const caption = balanceRowCaption(r);
              return (
                <ObjectRow
                  key={r.driverId}
                  leading={<EntityMark src={d ? driverPhoto(d) ?? undefined : undefined} value={name} />}
                  label={name}
                  caption={
                    caption && r.lateNet > 0 ? (
                      <span className="mds-tile-action-line--late">{caption}</span>
                    ) : (
                      caption ?? undefined
                    )
                  }
                  value={<Money value={moneyText(r.net)} fils="small" direction="in" srDebt="forYou" />}
                  trailing={
                    r.handed ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        onPress={() => dispatch({ type: 'ui/openSheet', id: `receivedMulti:${r.driverId}` })}
                      >
                        استلمت
                      </Button>
                    ) : undefined
                  }
                  onPress={() => setOpenDriver(r.driverId)}
                />
              );
            })}
          </Surface>
        </Section>
        {negative.length ? (
          <Section label="عليك لسائقين" caption={negative.length}>
            <Surface density="list">
              {negative.map((r) => {
                const d = liveDriver(state.bookingDrivers, r.driverId);
                const name = d?.name ?? r.driverId;
                /* B03: سطر السبب «أجرة حجز {N}» — الأجرة المخصومة أكبر
                   من المبلغ. */
                const fee = r.list.find((b) => b.cod?.feePayer === 'driverDeducts');
                return (
                  <ObjectRow
                    key={r.driverId}
                    leading={<EntityMark src={d ? driverPhoto(d) ?? undefined : undefined} value={name} />}
                    label={name}
                    caption={fee ? `أجرة حجز ${bookingNumber(fee.id)}` : undefined}
                    value={<Money value={moneyText(Math.abs(r.net))} fils="small" direction="out" srDebt="againstYou" />}
                    onPress={() => setOpenDriver(r.driverId)}
                  />
                );
              })}
            </Surface>
          </Section>
        ) : null}
        {settled.length ? (
          <Disclosure label="ما استلمته" caption={String(settled.length)} selected={receivedOpen} onChange={setReceivedOpen}>
            {receivedOpen ? (
              <Surface density="list">
                {settled.map((b) => (
                  <ObjectRow
                    key={b.id}
                    leading={
                      <EntityMark
                        src={(() => {
                          const dd = liveDriver(state.bookingDrivers, b.driverId);
                          return dd ? driverPhoto(dd) ?? undefined : undefined;
                        })()}
                        value={liveDriver(state.bookingDrivers, b.driverId)?.name ?? b.driverId}
                      />
                    }
                    label={liveDriver(state.bookingDrivers, b.driverId)?.name ?? b.driverId}
                    caption={`الحجز ${bookingNumber(b.id)}`}
                    value={<Money value={moneyText(b.cod?.amount ?? 0)} fils="small" direction="in" srDebt="forYou" />}
                  />
                ))}
              </Surface>
            ) : null}
          </Disclosure>
        ) : null}
        {/* R4-7: سطر يشرح ما هذه المبالغ ومصيرها، بلا فراغ ميت أسفلها. */}
        <p className="sim-form-help">
          هذه المبالغ لدى السائقين لحجوزاتك — لا تدخل أرقام المالية حتى تستلمها، وما استلمته يظهر في «ما استلمته» أسفلها.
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
    <Sheet label={`هل استلمت ${moneyD(total)} د من ${driver?.name ?? ''}؟`} variant="choice" onDismiss={onDismiss}>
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
