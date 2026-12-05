/**
 * TodayScreen — «مشروعي الآن» (أ8/s.now، P-10 بتركيب 4.13): تنبيهات
 * InlineBanner بالترتيب، ثم صف الأزرار السريعة (C-07 بأ7/د1 تحت العنوان
 * ويصعد مع الصفحة)، ثم أقسام مانج compact («رصيدك»، «طلبات اليوم والغد»،
 * «الطلبات المتأخرة»، «المستحقات المتأخرة»، «المستحقات لك»، «الالتزامات
 * عليك») — والقسم مانج الفارغ يختفي كله بلا EmptyState (مانج 3.6) — ثم
 * أقسام التوصيل والسوق بمكوناتها («يحتاجك» لجانب التوصيل)، والبلاطات.
 * كل المكوّنات مكوّنات المكتبة الحقيقية: الصفوف والبطاقات (OrderRow
 * وBalanceRow وFundCard) والأزرار السريعة (QuickActions) وبطاقات يحتاجك
 * (QuoteCard وIssueProposalCard وOrderCard) — لا موضع موسوم في هذه
 * الشاشة، ولا يُبتدع بدل لأي مكوّن.
 */
import {
  BalanceRow,
  Button,
  FundCard,
  InlineBanner,
  IssueProposalCard,
  NavDeliveryIcon,
  NavFinanceIcon,
  NavMarketIcon,
  NavOrdersIcon,
  OrderCard,
  OrderRow,
  PageHeader,
  QuoteCard,
  Section,
  StatusBadge,
  Surface,
  ObjectRow,
  Tile,
  useAmountVisibility,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import {
  ContextBarShell,
  QuoteExpiry,
  QuickActionsRow,
  todayNeedsAfterManag,
  deliveryRunningCount,
  marketCount,
  moneyText,
  ordersTodayTile,
  projectView,
} from '../parts';
import { DEBT_KIND_WORDS, FUNDS, SIM_TODAY, debtAgeWord, endOfDayBalances, fundBalance, orderStatusOf, totalBalance } from '../../data';
import { time12 } from '../../format';
import { NOW_SECTIONS, SCREEN_NAMES, TODAY_LINE } from '../../texts';

/** كلمات الحالات الخمس كما في شاشة الطلبات (§4.1). */
const STATUS_WORDS: Record<string, string> = {
  scheduled: 'مجدول', overdue: 'متأخر', deliveredUnpaid: 'مُسلّم – بانتظار الدفع',
  completed: 'مكتمل', cancelled: 'ملغى',
};

/** سطر الموعد لبطاقة يحتاجك (نفس صياغة شاشة الطلبات). */
function appointmentLine(o: { dueDate: string | null; time: string | null }): string {
  const t = o.time ? time12(o.time) : null;
  if (o.dueDate === SIM_TODAY) return t ? `التسليم اليوم ${t}` : 'التسليم اليوم';
  const tomorrow = new Date(`${SIM_TODAY}T00:00:00Z`);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  if (o.dueDate === tomorrow.toISOString().slice(0, 10)) return t ? `التسليم غداً ${t}` : 'التسليم غداً';
  const d = o.dueDate ? o.dueDate.split('-').reverse().join('/') : null;
  if (d && t) return `التسليم ${d} · ${t}`;
  if (d) return `التسليم ${d}`;
  return t ? `التسليم ${t}` : '';
}

/** غد اليوم المثبت — «طلبات اليوم والغد» تنظر إلى اليوم وغده فقط. */
function tomorrowIso(today: string): string {
  const d = new Date(`${today}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** R-20 — فلس → نص عرض بفواصل الآلاف و3 منازل عند الكسر (لعناوين الأقسام). */
function displayFils(fils: number): string {
  const abs = Math.abs(fils);
  const int = Math.floor(abs / 1000);
  const frac = abs % 1000;
  const intStr = int.toLocaleString('en-US');
  return frac === 0 ? intStr : `${intStr}.${String(frac).padStart(3, '0')}`;
}

export function TodayScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // ب5/د5 — إخفاء المبالغ يسري على كل رقم مالي في الشاشة (23.22):
  // الصفوف بـMoney، وعناوين الأقسام المبالغة بـ•••• حين يُخفى.
  const { hidden } = useAmountVisibility();
  const amountWord = (fils: number): string => (hidden ? '••••' : displayFils(fils));

  const view = projectView(state);
  const viewOrders = view.orders;

  // الأزرار السريعة تفتح ورقة الحركة بمفتاح العملية (C-07 بأ7).
  const quick = (value: string) => dispatch({ type: 'ui/openSheet', id: `movement:${value}` });

  // القسم مانج الفارغ يختفي كله (مانج 3.6) — فالأقسام تُبنى من بيانات حية.
  const todayAndTomorrow = viewOrders
    .filter((o) => orderStatusOf(o) === 'scheduled' && (o.dueDate === SIM_TODAY || o.dueDate === tomorrowIso(SIM_TODAY)))
    .sort((a, b) => (a.dueDate + (a.time ?? '')).localeCompare(b.dueDate + (b.time ?? '')));
  const overdueOrders = viewOrders.filter((o) => orderStatusOf(o) === 'overdue');
  const openReceivables = view.debts.filter((d) => d.side === 'forYou' && !d.settled);
  const overdueReceivables = openReceivables.filter((d) => d.overdue);
  const openPayables = view.debts.filter((d) => d.side === 'againstYou' && !d.settled);

  // بيانات غير مكتملة (1190): تحتاجك بما يخص الطلبات الناقصة.
  const incomplete = viewOrders.filter((o) => o.missing?.length);

  // «يحتاجك» لجانب التوصيل وحده (العرض الساري ومقترح التعذّر).
  const needs = todayNeedsAfterManag(state);
  const visibleNeeds = needs.slice(0, 3);

  // البلاطات الحية (§5.1).
  const ordersTile = ordersTodayTile(state);
  const deliveriesTile = deliveryRunningCount(state);
  const hasQuote = view.deliveries.some((d) => d.status === 'quoteArrived');

  return (
    <div className="sim-screen" data-sim-screen-body="today">
      <ContextBarShell />
      <PageHeader label={SCREEN_NAMES.today} />
      <div className="sim-screen__body">
        <p className="sim-screen__date"> {TODAY_LINE} </p>
        {view.movements.some((m) => m.saved) && FUNDS.some((f) => fundBalance(view.movements, f.id) < 0) ? (
          <InlineBanner
            tone="info"
            label={NOW_SECTIONS.negativeBanner}
            trailing={
              <button type="button" className="sim-toast-undo" onClick={() => dispatch({ type: 'ui/openSheet', id: 'recon' })}>
                {NOW_SECTIONS.startRecon}
              </button>
            }
          />
        ) : null}
        <QuickActionsRow onPress={quick} />
        <Section label={NOW_SECTIONS.balance} caption={amountWord(totalBalance(view.movements))} data-section-kind="now" data-primary="">
          <Surface>
            {FUNDS.map((f) => (
              <FundCard
                key={f.id}
                label={f.name}
                value={moneyText(fundBalance(view.movements, f.id))}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${f.id}` })}
              />
            ))}
          </Surface>
        </Section>
        {todayAndTomorrow.length ? (
          <Section label={NOW_SECTIONS.todayOrders} caption={todayAndTomorrow.length} data-section-kind="data">
            <Surface>
              {todayAndTomorrow.map((o) => (
                <OrderRow
                  key={o.id}
                  mode="compact"
                  label={o.customer}
                  caption={[o.content, `طلب ${o.id}`, o.time ? time12(o.time)! : o.dueDate ? o.dueDate.split('-').reverse().join('/') : '—'].filter(Boolean)}
                  status={{ label: 'مجدول', tone: 'neutral' }}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {overdueOrders.length ? (
          <Section label={NOW_SECTIONS.overdueOrders} caption={overdueOrders.length} data-section-kind="needs-you">
            <Surface>
              {overdueOrders.map((o) => (
                <OrderRow
                  key={o.id}
                  mode="compact"
                  label={o.customer}
                  caption={[o.content, `طلب ${o.id}`, o.dueDate ? o.dueDate.split('-').reverse().join('/') : '—'].filter(Boolean)}
                  status={{ label: 'متأخر', tone: 'waiting' }}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {overdueReceivables.length ? (
          <Section label={NOW_SECTIONS.overdueReceivables} caption={overdueReceivables.length} data-section-kind="needs-you">
            <Surface>
              {overdueReceivables.map((d) => (
                <BalanceRow
                  key={d.id}
                  label={d.party}
                  caption={`${DEBT_KIND_WORDS[d.kind]} · ${debtAgeWord(d.since)}`}
                  amount={moneyText(d.remaining)}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {openReceivables.length ? (
          <Section label={NOW_SECTIONS.receivables(amountWord(openReceivables.reduce((s, d) => s + d.remaining, 0)))} caption={openReceivables.length} data-section-kind="data">
            <Surface>
              {openReceivables.map((d) => (
                <BalanceRow
                  key={d.id}
                  label={d.party}
                  caption={`${DEBT_KIND_WORDS[d.kind]} · ${debtAgeWord(d.since)}`}
                  amount={moneyText(d.remaining)}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {openPayables.length ? (
          <Section label={NOW_SECTIONS.payables(amountWord(openPayables.reduce((s, d) => s + d.remaining, 0)))} caption={openPayables.length} data-section-kind="data">
            <Surface>
              {openPayables.map((d) => (
                <BalanceRow
                  key={d.id}
                  label={d.party}
                  caption={`${DEBT_KIND_WORDS[d.kind]} · ${debtAgeWord(d.since)}`}
                  amount={moneyText(d.remaining)}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {incomplete.length ? (
          <Section label="بيانات غير مكتملة" caption={incomplete.length} data-section-kind="data">
            <Surface>
              {incomplete.map((o) => (
                <OrderRow
                  key={o.id}
                  mode="compact"
                  label={o.customer}
                  caption={[o.content, `طلب ${o.id}`, `أكمل: ${o.missing!.join(' و')}`]}
                  status={{ label: 'مجدول', tone: 'neutral' }}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        <Section
          label="يحتاجك"
          data-section-kind="needs-you"
          caption={needs.length || undefined}
          onPress={() => dispatch({ type: 'ui/openSheet', id: 'needsYouAll' })}
        >
          {visibleNeeds.length ? (
            <div className="sim-cards">
              {visibleNeeds.map((item) => {
                // ت18/ح23 — شارة العرض الحية تحت بطاقة العرض (الطور لا عدّاد).
                const quoteDelivery = item.kind === 'quote'
                  ? view.deliveries.find((d) => d.id === item.ref)
                  : null;
                const validQuote = quoteDelivery?.quotes.find((q) => q.state === 'valid');
                const open = () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` });
                // بطاقات يحتاجك الحقيقية حسب نوع العنصر (خريطة needsCard):
                // العرض QuoteCard، وطلبات مانج OrderCard، ومقترح التعذّر
                // IssueProposalCard، والمسودة ObjectRow الحقيقي.
                let card: React.ReactNode;
                if (item.kind === 'quote') {
                  card = (
                    <button type="button" className="sim-card-tap" onClick={open} aria-label={`${quoteDelivery?.driver ?? 'سائق'}، ${item.ref}، عرض سعر ساري`}>
                      <QuoteCard
                        label={quoteDelivery?.driver ?? 'سائق'}
                        caption={`${item.ref} · عرض سعر ساري`}
                        value={validQuote ? moneyText(validQuote.amount) : '—'}
                      />
                    </button>
                  );
                } else if (item.kind === 'proposal') {
                  card = (
                    <IssueProposalCard
                      items={[
                        { key: 'الحالة', value: `${item.ref} · مقترح تعذّر ينتظر موافقتك` },
                      ]}
                      audience="owner"
                      accept={
                        <Button size="sm" variant="secondary" onPress={() => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: true })}>
                          وافق
                        </Button>
                      }
                      reject={
                        <Button size="sm" variant="text" onPress={() => dispatch({ type: 'issue/resolve', deliveryId: item.ref, approve: false })}>
                          ارفض
                        </Button>
                      }
                    />
                  );
                } else if (item.kind === 'draft') {
                  card = <ObjectRow label={item.line} onPress={open} />;
                } else {
                  const o = viewOrders.find((x) => x.id === item.ref);
                  const st = o ? STATUS_WORDS[orderStatusOf(o)] : 'مجدول';
                  card = (
                    <OrderCard
                      label={o?.customer ?? item.line}
                      caption={`${o?.content ?? ''} · طلب ${item.ref}`}
                      value={o?.price !== null && o?.price !== undefined ? moneyText(o.price) : undefined}
                      time={o ? appointmentLine(o) : undefined}
                      badge={item.kind === 'needsReview'
                        ? <StatusBadge tone="waiting" label="يحتاج مراجعة" />
                        : item.kind === 'incomplete'
                          ? <StatusBadge tone="waiting" label="بيانات غير مكتملة" />
                          : <StatusBadge tone={item.kind === 'deliveredUnpaid' ? 'waiting' : 'info'} label={item.kind === 'deliveredUnpaid' ? 'مُسلّم – بانتظار الدفع' : st} />}
                      onPress={open}
                    />
                  );
                }
                return (
                  <div key={item.ref} className="sim-card-expiry">
                    {card}
                    {item.kind === 'quote' ? <QuoteExpiry expiresInMinutes={validQuote?.expiresInMinutes} /> : null}
                  </div>
                );
              })}
            </div>
          ) : null}
        </Section>
        <div className="mds-tile-grid sim-tiles">
          <Tile
            tone="start"
            label="المالية"
            leading={<NavFinanceIcon size={20} />}
            value={moneyText(totalBalance(view.movements))}
            trailing="في الصناديق الآن"
            draft={endOfDayBalances(view.movements).slice(-7).map((d) => d.balance / 1000)}
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}
          />
          <Tile
            label="الطلبات"
            leading={<NavOrdersIcon size={20} />}
            value={ordersTile.count === 0 ? undefined : String(ordersTile.count)}
            trailing={ordersTile.next ? `اليوم · التالي ${time12(ordersTile.next)}` : 'اليوم'}
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'orders' })}
          />
          <Tile
            label="التوصيل"
            leading={<NavDeliveryIcon size={20} />}
            state={hasQuote}
            caption="يوجد عرض سعر ينتظرك"
            value={deliveriesTile === 0 ? undefined : String(deliveriesTile)}
            trailing="جارية"
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'delivery' })}
          />
          <Tile
            tone="end"
            label="السوق"
            leading={<NavMarketIcon size={20} />}
            value={String(marketCount(state))}
            trailing="عروض"
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'market' })}
          />
        </div>
      </div>
    </div>
  );
}
