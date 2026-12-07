/**
 * DriverScreen — «التوصيل» for the driver (م1 §4.10): NO TabBar, the
 * SegmentedControl «الطلبات» / «مهامي» under the header switches the two
 * parts. The real DriverJobCard (§4.8) rides every job: «الطلبات» — ت4
 * awaiting HIS quote (the card's own quote form: AmountField + its ONE
 * primary «أرسل العرض») and ت1 his quote awaiting the owner's decision
 * (the card's awaiting-owner area with the real StatusBadge); «مهامي» —
 * ت3 in progress (the real EvidenceSlot «التقط صورة» + SlideToConfirm,
 * and «تعذّر» opens the issue sheet) and «السجل» the real Disclosure with
 * the done rows. The card itself is the operating surface now — its
 * ContactBar, its LocationSlots, its forms own the touches (ق1), so it
 * carries no root press: a press on a form field must not open a sheet.
 */
import {
  AmountField,
  Button,
  Disclosure,
  DriverJobCard,
  EvidenceSlot,
  HeroSurface,
  ObjectRow,
  Section,
  SegmentedControl,
  SlideToConfirm,
  StatusBadge,
  Surface,
} from '@micro/ds';
import type { DriverJobStage, SegmentOption } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, moneyText, simPhotoDataUrl } from '../parts';
import { time12 } from '../../format';
import { SCREEN_NAMES } from '../../texts';
import { SIM_TODAY } from '../../data';
import type { Delivery } from '../../data/types';

const SEGMENTS: readonly SegmentOption[] = [
  { value: 'orders', label: 'الطلبات' },
  { value: 'jobs', label: 'مهامي' },
];

/** مراحل التوصيل بأسمائها (JobTrack) — من بيانات المحاكاة (كشاشة المالك). */
const STAGES = ['أُنشئ', 'بانتظار عرض السعر', 'عرض سعر وصل', 'مقبول', 'قيد التنفيذ', 'تمّ'];
const STAGE_ORDER = ['created', 'awaitingQuote', 'quoteArrived', 'accepted', 'inProgress', 'done'];
function stageIndex(status: string): number {
  return Math.max(0, STAGE_ORDER.indexOf(status));
}

/** بطاقة عمل السائق الحقيقية (§4.8) بحالة التوصيل نفسها:
 *  quoting/active/blocked/awaiting-owner، وكل إجراء بمكوّنه الحقيقي. */
function DriverJob({ d }: { d: Delivery }) {
  const dispatch = useSimDispatch();
  // الإثبات داخل المحاكاة: بطاقة الالتقاط الحقيقية (EvidenceSlot)، والصورة
  // نفسها صورة محاكاة (SVG بيانات) — الكاميرا الحقيقية خارج المحاكاة.
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  // نموذج العرض داخل البطاقة: AmountField + الأساسي الوحيد (ق2).
  const [amount, setAmount] = useState('');
  const quoteFils = Math.round(Number.parseFloat(amount) * 1000);
  const quoteOk = Number.isFinite(quoteFils) && quoteFils > 0;

  const failed = d.status === 'failed';
  const stage: DriverJobStage = d.status === 'awaitingQuote'
    ? 'quoting'
    : d.status === 'quoteArrived'
      ? 'awaiting-owner'
      : failed
        ? (d.issueClosed ? 'awaiting-owner' : 'blocked')
        : 'active';

  const valid = d.quotes.find((q) => q.state === 'valid');
  const superseded = d.quotes.find((q) => q.state === 'superseded');
  const hisQuote = valid?.amount ?? superseded?.amount ?? 0;

  // JobTrack: مؤشر المرحلة، والمتعذّر يحمل «تعذّر» بنغمته على خطوته.
  const value = stageIndex(failed ? 'inProgress' : d.status);
  const items = STAGES.map((label, i) => ({
    label: failed && i === value ? 'تعذّر' : label,
    tone: failed && i === value ? ('problem' as const) : i <= value ? ('done' as const) : undefined,
  }));

  // quoting — نموذج العرض (ر4.1): السعر حقيقي ويُستبدل العرض السابق.
  const quote = (
    <>
      <AmountField label="سعرك" value={amount} onChange={setAmount} caption="بالدينار" />
      <Button
        variant="primary"
        disabled={!quoteOk}
        onPress={() => {
          if (!quoteOk) return;
          dispatch({ type: 'quote/submit', deliveryId: d.id, amount: quoteFils });
        }}
      >
        أرسل العرض
      </Button>
    </>
  );

  // active — الإثبات المطلوب قبل السحب (§4.8 بند 2): بطاقة الالتقاط
  // الحقيقية، والسحب معطّل حتى تلتقط الصورة (الورقة القديمة قيدت الزر
  // بالصورة نفسها — ر4.3).
  const evidence = d.evidence === 'photo' ? (
    <EvidenceSlot
      mode="photo"
      value={photo}
      density="large"
      onChange={(v) => setPhoto(v ? simPhotoDataUrl() : undefined)}
    />
  ) : false;

  const action = failed
    ? d.issueClosed
      ? null
      : (
          <Button
            variant="secondary"
            onPress={() => dispatch({ type: 'ui/openSheet', id: `issue:${d.id}` })}
          >
            لم أستطع التسليم
          </Button>
        )
    : (
        <SlideToConfirm
          label="اسحب: تمّ التسليم"
          disabled={d.evidence === 'photo' && !photo}
          onChange={() => {
            dispatch({ type: 'delivery/complete', deliveryId: d.id, evidence: 'photo' });
          }}
        />
      );

  // awaiting-owner — عرضه/مقترحه بانتظار المالك: مكوّنات حقيقية فقط
  // (ObjectRow + StatusBadge) — البطاقة تعرض الحالة، لا زرًّا له.
  // ف-ب1/ر-09: الصف الوحيد بلا سطح — يُرى مباشرة فوق سطح البطاقة نفسها
  // (سطحان بصف واحد كانا مخالفة «الصف لا يأخذ بطاقة وحده»).
  const proposal = failed && d.issueClosed ? (
    <ObjectRow
      label="تعذّر — قرار المالك على المقترح"
      trailing={<StatusBadge tone="waiting" label="بانتظار قرار المالك" />}
    />
  ) : (
    <ObjectRow
      label={`عرضك ${moneyText(hisQuote)} د بانتظار قرار المالك`}
      caption={superseded && !valid ? 'العرض السابق مستبدل' : undefined}
      trailing={<StatusBadge tone="waiting" label="بانتظار قرار المالك" />}
    />
  );

  return (
    <DriverJobCard
      label={d.to}
      origin={d.from}
      destination={d.to}
      owner={d.owner}
      phone=""
      items={items}
      value={value}
      stage={stage}
      evidence={evidence}
      action={action}
      quote={quote}
      proposal={proposal}
    />
  );
}

export function DriverScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const part = state.ui.screen === 'myJobs' ? 'jobs' : 'orders';

  // §5.1 الطلبات: the jobs waiting on HIM (his quote) or on the owner's
  // decision over his quote.
  const orders = state.deliveries.filter(
    (d) => d.status === 'awaitingQuote' || d.status === 'quoteArrived',
  );
  // §5.1 مهامي: the running job + السجل.
  const running = state.deliveries.filter(
    (d) => d.status === 'inProgress' || d.status === 'accepted' || d.status === 'failed',
  );
  const done = state.deliveries.filter((d) => d.status === 'done');
  // «السجل» مفتوح افتراضيًا كقسم عامل (كشاشة المالك والطلبات).
  const [logOpen, setLogOpen] = useState(true);

  // MAIN-SCREENS 2.3 (D-05/D-08): أبطال واجهة السائق من بيانات المفهوم
  // الحالي (تُستبدل بشاشات التوصيل 3.3 في المجموعة 4): «طلبات جديدة»
  // بعدد ما لم يُرد عليه ومنها لليوم، و«عمل اليوم» بعدد عمل اليوم وأول
  // جلب. بلا إجراءات (كل فعل للسائق على حجز بعينه — 2.3).
  const newToday = orders.filter((d) => d.date === SIM_TODAY).length;
  const firstPickup = running
    .filter((d) => d.time)
    .map((d) => d.time!)
    .sort()[0];

  return (
    <div className="sim-screen" data-sim-screen-body={part === 'jobs' ? 'myJobs' : 'driverOrders'}>
      {/* MAIN-SCREENS 1.2/9.0: الشريط الرئيسي — مربع الحساب بصورة السائق،
          والإشعارات و«اسأل» في النهاية. ولا PageHeader. */}
      <ContextBarShell variant="main" />
      <SegmentedControl
        leading={SEGMENTS}
        value={part}
        onChange={(v) => dispatch({ type: 'ui/navigate', screen: v === 'jobs' ? 'myJobs' : 'driverOrders' })}
        label="أجزاء التوصيل"
      />
      <div className="sim-screen__body">
      <h1 className="sim-screen__h1">{part === 'jobs' ? SCREEN_NAMES.myJobs : SCREEN_NAMES.driverOrders}</h1>
      {part === 'orders' ? (
        <HeroSurface
          data-section-kind="now"
          data-primary=""
          label="طلبات جديدة"
          value={String(orders.length)}
          direction={
            <span className="sim-hero-delta">
              <span>{newToday === 0 ? 'لا طلبات لليوم' : newToday === 1 ? 'منها طلب واحد لليوم' : `منها ${newToday} طلبات لليوم`}</span>
            </span>
          }
        />
      ) : (
        <HeroSurface
          data-section-kind="now"
          data-primary=""
          label="عمل اليوم"
          value={String(running.length)}
          direction={
            <span className="sim-hero-delta">
              <span>{running.length === 0 ? 'لا عمل اليوم' : firstPickup ? `أول جلب ${time12(firstPickup)}` : 'لا جلب اليوم'}</span>
            </span>
          }
        />
      )}
        {part === 'orders' ? (
          <div className="sim-cards">
            {orders.map((d) => (
              <DriverJob key={d.id} d={d} />
            ))}
          </div>
        ) : (
          <>
            {/* أ14/ق1: سطح التركيز الواحد للشاشة المحورية على قسم now
                (المهام الجارية للسائق) — بطاقات المهام داخله، وسطح واحد
                فقط في الشاشة (ف-ل2). */}
            <Section label="الجارية" caption={running.length} data-section-kind="now" data-primary="">
              <Surface focus>
                <div className="sim-cards">
                  {running.map((d) => (
                    <div key={d.id} className="sim-job-mount">
                      <DriverJob d={d} />
                      {/* ر4.4 — مخرج التعذّر لكل مهمة جارية: زر نصي من التطبيق
                          تحت البطاقة (البطاقة نفسها بيد السحب وحدها — ق2)،
                          والمتعذّر المسجَّل يحمل الزر داخل بطاقته (blocked). */}
                      {d.status !== 'failed' ? (
                        <Button
                          variant="text"
                          onPress={() => dispatch({ type: 'ui/openSheet', id: `issue:${d.id}` })}
                        >
                          لم أستطع التسليم
                        </Button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </Surface>
            </Section>
            {done.length ? (
              <Disclosure label="السجل" caption={String(done.length)} selected={logOpen} onChange={setLogOpen}>
                <div className="sim-rows">
                  {done.map((d) => (
                    <ObjectRow
                      key={d.id}
                      label={`${d.id} · إلى ${d.to} · تمّ ${time12(d.time) ?? ''}`}
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                    />
                  ))}
                </div>
              </Disclosure>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
