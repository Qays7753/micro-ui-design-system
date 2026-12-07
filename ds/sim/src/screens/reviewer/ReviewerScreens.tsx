/**
 * ReviewerScreens — the reviewer's three tabs (م1 §6.5 / §5.1 المراجع):
 * المراجعة (the queue ع3، ع8، ع4-تعديل at their ReviewQueueItem places with
 * the DecisionCard place for each), البلاغات (ع6's three reports), and
 * السائقون (يزن القضاة). Every batch-2 component's place carries the
 * internal marker with its live queue data; the TabBar carries the three
 * tabs.
 */
import { EmptyState, EntityMark, ReportItem, ReviewQueueItem, Section, Surface, useAmountVisibility } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';

/** A queue item's line (§6.1: the title + the type · sender + the age). */
function queueLine(title: string, type: string, sender: string, since: string): string {
  return `${title} · ${type} · ${sender} · ${since}`;
}

export function ReviewScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // ف-ح6: إخفاء المبالغ يسري على أرقام السطور النصية أيضًا (23.22) —
  // السعر في سطر الطابور يُبدَّل بالنقاط حين تُخفى المبالغ.
  const { hidden } = useAmountVisibility();
  const items = state.reviewQueue.map((r) => {
    if (r.kind === 'driver') {
      const driver = state.drivers.find((d) => d.id === r.ref);
      return { ref: r.ref, since: r.since, line: queueLine(driver?.name ?? r.ref, 'سائق جديد', '', r.since) };
    }
    const listing = state.listings.find((l) => l.id === r.ref);
    const kind = r.kind === 'listingEdit' ? 'تعديل عرض' : 'عرض جديد';
    const priceText = listing?.tiers
      ? `${listing.tiers.length} شرائح`
      : listing?.editedPrice
        ? `المعدّل ${listing.editedPrice / 1000} د`
        : `${(listing?.price ?? 0) / 1000} د`;
    const price = hidden ? '••••' : priceText;
    return {
      ref: r.ref,
      since: r.since,
      line: queueLine(listing?.title ?? r.ref, `${kind} · ${price}`, listing?.supplier ?? '', r.since),
    };
  });

  return (
    <div className="sim-screen" data-sim-screen-body="review">
      {/* MAIN-SCREENS 1.2: الشريط الرئيسي ولا PageHeader — h1 مخفي. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
      <h1 className="sim-screen__h1">المراجعة</h1>
        {items.length ? (
          <Section label="طابور المراجعة" caption={items.length} data-section-kind="needs-you" data-primary="">
            {/* أ14/ق1: سطح التركيز الواحد للشاشة المحورية على قسم
                needs-you العلوي — الصفوف داخله (ر-09). */}
            <Surface focus>
              <div className="sim-rows">
                {items.map((item) => (
                  <ReviewQueueItem
                    key={item.ref + item.since}
                    label={item.line.split(' · ')[0]!}
                    caption={item.line.split(' · ').slice(1, -1).join(' · ')}
                    age={item.line.split(' · ').at(-1)}
                    unread
                    leading={<EntityMark value={item.ref} />}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `decision:${item.ref}` })}
                  />
                ))}
              </div>
            </Surface>
          </Section>
        ) : (
          <EmptyState label="لا شيء ينتظر المراجعة." />
        )}
      </div>
    </div>
  );
}

export function ReportsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const items = state.reportsQueue.map((r) => {
    const listing = state.listings.find((l) => l.id === r.ref);
    const mostCommon = listing?.reports?.[0] ?? '';
    return { ref: r.ref, line: `${listing?.title ?? r.ref} · السبب الأكثر تكرارًا: ${mostCommon} · ${r.since}` };
  });

  return (
    <div className="sim-screen" data-sim-screen-body="reports">
      {/* MAIN-SCREENS 1.2: الشريط الرئيسي ولا PageHeader — h1 مخفي. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
      <h1 className="sim-screen__h1">البلاغات</h1>
        {items.length ? (
          <Section label="العروض المبلَّغ عنها" caption={items.length} data-section-kind="needs-you">
            <div className="sim-rows">
              {items.map((item) => (
                <ReportItem
                  key={item.ref}
                  label={item.line.split(' · ')[0]!}
                  caption={item.line.split(' · ')[1] ?? ''}
                  value={3}
                  leading={<EntityMark value={item.ref} />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `reports:${item.ref}` })}
                />
              ))}
            </div>
          </Section>
        ) : (
          <EmptyState label="لا بلاغات." />
        )}
      </div>
    </div>
  );
}

export function DriversScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const items = state.driversQueue.map((r) => {
    const driver = state.drivers.find((d) => d.id === r.ref);
    return { ref: r.ref, line: `${driver?.name ?? r.ref} · بانتظار الاعتماد · ${r.since}` };
  });

  return (
    <div className="sim-screen" data-sim-screen-body="drivers">
      {/* MAIN-SCREENS 1.2: الشريط الرئيسي ولا PageHeader — h1 مخفي. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
      <h1 className="sim-screen__h1">السائقون</h1>
        {items.length ? (
          <Section label="طلبات الاعتماد" caption={items.length} data-section-kind="needs-you">
            <div className="sim-rows">
              {items.map((item) => (
                <ReviewQueueItem
                  key={item.ref}
                  label={item.line.split(' · ')[0]!}
                  caption={item.line.split(' · ')[1] ?? ''}
                  age={item.line.split(' · ').at(-1)}
                  unread
                  leading={<EntityMark value={item.ref} />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `driverDecision:${item.ref}` })}
                />
              ))}
            </div>
          </Section>
        ) : (
          <EmptyState label="لا طلبات اعتماد." />
        )}
      </div>
    </div>
  );
}
