/**
 * DeliveryScreen — «التوصيل» (م1 §4.10): the header + «اطلب توصيلاً», the
 * «يحتاجك» DeliveryRequestCard place (ت1 — its valid quote 3 د, expiring),
 * the «الجارية» DriverJobCard place (ت3), and «السجل» (Disclosure marker).
 * The live quote expiry follows the simulation clock (sim.quote-expiry-minutes).
 */
import { Button, DeliveryRequestCard, Disclosure, DriverJobCard, ObjectRow, PageHeader, Section, StatusBadge, Surface } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, QuoteExpiry, moneyText, projectView, whenLine } from '../parts';
import { minutesSinceOpen } from '../../clock';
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

  return (
    <div className="sim-screen" data-sim-screen-body="delivery">
      <ContextBarShell />
      <PageHeader
        label="التوصيل"
        trailing={
          <Button size="sm" variant="primary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'newDelivery' })}>
            اطلب توصيلاً
          </Button>
        }
      />
      <div className="sim-screen__body">
      {running.length ? (
        <Section label="الجارية" caption={running.length} data-section-kind="now" data-primary="">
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
        <Section label="يحتاجك" caption={needs.length} data-section-kind="needs-you">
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
    <Disclosure label="السجل" caption={String(done.length)} selected={open} onChange={setOpen}>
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
