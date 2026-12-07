/**
 * DeliveryScreen — «التوصيل» للمالك (O-09 — النصف العلوي الموحد
 * مؤقتًا على محتوى المفهوم القديم حتى تُبنى شاشات التوصيل 3.3 في
 * المجموعة 4): بطل «بانتظار قرارك» بعدد ما ينتظر قراره، والسطر الثالث
 * «N حجوزات قادمة»، ثم زوج «احجز توصيلاً» (Truck Fill) — «مبالغ لدى
 * السائقين» تظهر فقط عند وجود رصيد (3.4/الوحدة 4 من المجموعة 4 تبني
 * الباقي). بلا PageHeader (MAIN-SCREENS 1.2).
 */
import { DeliveryRequestCard, Disclosure, DriverJobCard, HeroSurface, NavDeliveryIcon, ObjectRow, QuickActions, Section, StatusBadge, Surface } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, QuoteExpiry, moneyText, projectView, whenLine } from '../parts';
import { minutesSinceOpen } from '../../clock';
import { SCREEN_NAMES } from '../../texts';
import { useState } from 'react';

/** مراحل التوصيل بأسمائها (JobTrack) — من بيانات المحاكاة. */
const STAGES = ['أُنشئ', 'بانتظار عرض السعر', 'عرض سعر وصل', 'مقبول', 'قيد التنفيذ', 'تمّ'];
/** رقم المرحلة الحالية من حالة التوصيل. */
function stageIndex(status: string): number {
  const order = ['created', 'awaitingQuote', 'quoteArrived', 'accepted', 'inProgress', 'done'];
  return Math.max(0, order.indexOf(status));
}

export function DeliveryScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();

  const needs = projectView(state).deliveries.filter((d) => d.status === 'quoteArrived');
  // جولة المستخدم: «الجارية» تشمل كل ما ليس في السجل ولا في «يحتاجك» —
  // بانتظار عرض السعر، مقبول، قيد التنفيذ (كانت تختفي الطلبات الجديدة!).
  const running = projectView(state).deliveries.filter((d) =>
    ['awaitingQuote', 'accepted', 'inProgress'].includes(d.status),
  );
  const done = projectView(state).deliveries.filter((d) => d.status === 'done');

  // MAIN-SCREENS 2.3 (O-09): بطل «بانتظار قرارك» — عدد ما ينتظر قرار
  // المالك (عروض وصلت في المفهوم القديم)، والسطر الثالث «N حجوزات
  // قادمة» (المؤكدة والجارية). الصفر «0» (2.3 قاعدة الصفر).
  const pendingDecision = needs.length;
  const upcoming = running.length;

  return (
    <div className="sim-screen" data-sim-screen-body="delivery">
      {/* MAIN-SCREENS 1.2/2.1: الشريط الرئيسي ولا PageHeader — h1 مخفي. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
      <h1 className="sim-screen__h1">{SCREEN_NAMES.delivery}</h1>
      {/* 2.3 (O-09): البطل عددي بلا خط صغير. */}
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        label="بانتظار قرارك"
        value={String(pendingDecision)}
        direction={
          <span className="sim-hero-delta">
            <span>{upcoming === 0 ? 'لا حجوزات قادمة' : upcoming === 1 ? 'حجز قادم واحد' : upcoming === 2 ? 'حجزان قادمان' : `${upcoming} حجوزات قادمة`}</span>
          </span>
        }
      />
      {/* MAIN-SCREENS 3.4 (O-09): زوج «احجز توصيلاً» — الأساسي وحده بعرض
          كامل ما لم يوجد رصيد لدى السائقين (3.4: عنصر واحد = الأساسي
          وحده؛ الثانوي «مبالغ لدى السائقين» يظهر عند وجود رصيد في
          المجموعة 4 حين تُبنى O-15 من طبقة بيانات 3.3). */}
      <QuickActions
        layout="pair"
        label="الإجراءات"
        items={[
          {
            value: 'book',
            label: 'احجز توصيلاً',
            fullLabel: 'احجز توصيلاً',
            icon: <NavDeliveryIcon weight="fill" />,
          },
        ]}
        onPress={() => dispatch({ type: 'ui/openSheet', id: 'newDelivery' })}
      />
      {running.length ? (
        <Section label="الجارية" data-section-kind="now" data-primary="">
          {/* أ14/ق1: سطح التركيز الواحد على قسم now العلوي — البطاقات
              داخله (ج-2 تسمح أعلى «التوصيل») وسطح واحد فقط (ف-ل2). */}
          <Surface focus>
            <div className="sim-cards">
              {running.map((d) => (
                <OwnerJobCard
                  key={d.id}
                  id={d.id}
                  delivery={d}
                  onOpen={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
            </div>
          </Surface>
        </Section>
      ) : null}
      {needs.length ? (
        <Section label="يحتاجك" data-section-kind="needs-you">
          <div className="sim-cards">
            {needs.map((d) => {
              const valid = d.quotes.find((q) => q.state === 'valid');
              // ت18/ح23 — الشارة الحية من الطور لا عدّاد دقائق (الممنوع).
              return (
                <div key={d.id} className="sim-card-expiry">
                  {/* DeliveryRequestCard الحقيقية: الزر الوحيد يفتح ورقة
                      الكائن حيث القبول (§4.2-2). */}
                  <DeliveryRequestCard
                    label={d.to}
                    caption={`${d.id} · من ${d.from}${d.linkedOrderId ? ` · طلب ${d.linkedOrderId}` : ''}`}
                    time={`${whenLine(d.date, d.time)} · ${moneyText(valid?.amount ?? 0)} د`}
                    tone="waiting"
                    badge={<StatusBadge tone="waiting" label="عرض سعر ينتظرك" />}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                  />
                  <QuoteExpiry expiresInMinutes={valid?.expiresInMinutes} />
                </div>
              );
            })}
          </div>
        </Section>
      ) : null}
      {done.length ? (
        <DeliveryLog done={done} onOpen={(id) => dispatch({ type: 'ui/openSheet', id: `object:${id}` })} />
      ) : null}
      </div>
    </div>
  );
}

/** بطاقة الجارية للمالك: DriverJobCard الحقيقية بمراحل JobTrack، ووضع
 *  المالك يقرأ فقط (stage='awaiting-owner' بلا إجراء داخل البطاقة —
 *  الأفعال في ورقة الكائن). */
function OwnerJobCard({ id, delivery, onOpen }: {
  id: string;
  delivery: { from: string; to: string; owner: string; status: string; driver: string | null };
  onOpen: () => void;
}) {
  return (
    <DriverJobCard
      label={`${id} · إلى ${delivery.to}`}
      origin={delivery.from}
      destination={delivery.to}
      owner={delivery.owner}
      phone=""
      items={STAGES.map((label, i) => ({ label, tone: i <= stageIndex(delivery.status) ? 'done' : undefined }))}
      value={stageIndex(delivery.status)}
      stage="awaiting-owner"
      onClick={onOpen}
    />
  );
}

/** «السجل» ت2: Disclosure الحقيقي بصفوف ObjectRow المكتملة. */
function DeliveryLog({ done, onOpen }: { done: readonly { id: string; date: string; time: string | null; to: string }[]; onOpen: (id: string) => void }) {
  const [open, setOpen] = useState(true);
  return (
    <Disclosure label="السجل" selected={open} onChange={setOpen}>
      <div className="sim-rows">
        {done.map((d) => (
          <ObjectRow key={d.id} label={`${d.id} · إلى ${d.to} · تمّ ${whenLine(d.date, d.time)}`} onPress={() => onOpen(d.id)} />
        ))}
      </div>
    </Disclosure>
  );
}

/** Minutes since this simulation opened (the quote's §5.2 clock). */
export { minutesSinceOpen };
