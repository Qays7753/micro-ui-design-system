/**
 * TodayScreen — «مشروعي الآن» (أ8/s.now، P-10 بتركيب 4.13): تنبيهات
 * InlineBanner بالترتيب، ثم صف الأزرار السريعة (C-07 بأ7/د1 تحت العنوان
 * ويصعد مع الصفحة)، ثم أقسام مانج compact («رصيدك»، «طلبات اليوم والغد»،
 * «الطلبات المتأخرة»، «المستحقات المتأخرة»، «المستحقات لك»، «الالتزامات
 * عليك») — والقسم مانج الفارغ يختفي كله بلا EmptyState (مانج 3.6) — ثم
 * أقسام التوصيل والسوق بمكوناتها الحالية («يحتاجك» لجانب التوصيل)، والبلاطات.
 * المكوّنات مانج غير المركّبة (OrderRow وBalanceRow وFundCard وQuickActions
 * وInsightCard) مواضعها موسومة «يُركَّب لاحقًا» ولا يُبتدع بدلها.
 */
import {
  InlineBanner,
  Money,
  NavDeliveryIcon,
  NavFinanceIcon,
  NavMarketIcon,
  NavOrdersIcon,
  PageHeader,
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
  LaterChip,
  LaterMark,
  OwnerTabBar,
  QuoteExpiry,
  QuickActionsRow,
  todayNeedsAfterManag,
  deliveryRunningCount,
  marketCount,
  moneyText,
  needsCard,
  ordersTodayTile,
  projectView,
} from '../parts';
import { DEBT_KIND_WORDS, FUNDS, SIM_TODAY, debtAgeWord, endOfDayBalances, fundBalance, orderStatusOf, totalBalance } from '../../data';
import { time12 } from '../../format';
import { NOW_SECTIONS, SCREEN_NAMES, TODAY_LINE } from '../../texts';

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
        <Section label={NOW_SECTIONS.balance} caption={amountWord(totalBalance(view.movements))}>
          <Surface>
            {FUNDS.map((f) => (
              <ObjectRow
                key={f.id}
                label={f.name}
                caption="الرصيد الآن"
                value={<Money value={moneyText(fundBalance(view.movements, f.id))} />}
                trailing={<LaterChip name="FundCard" />}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${f.id}` })}
              />
            ))}
          </Surface>
        </Section>
        {todayAndTomorrow.length ? (
          <Section label={NOW_SECTIONS.todayOrders} caption={todayAndTomorrow.length}>
            <Surface>
              {todayAndTomorrow.map((o) => (
                <ObjectRow
                  key={o.id}
                  label={`${o.customer} · ${o.content}`}
                  caption={`طلب ${o.id} · ${o.time ? time12(o.time)! : o.dueDate ? o.dueDate.split('-').reverse().join('/') : '—'}`}
                  trailing={<StatusBadge tone={orderStatusOf(o) === 'overdue' ? 'problem' : 'info'} label="مجدول" />}
                  leading={<LaterChip name="OrderRow" />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {overdueOrders.length ? (
          <Section label={NOW_SECTIONS.overdueOrders} caption={overdueOrders.length}>
            <Surface>
              {overdueOrders.map((o) => (
                <ObjectRow
                  key={o.id}
                  label={`${o.customer} · ${o.content}`}
                  caption={`طلب ${o.id} · ${o.dueDate ? o.dueDate.split('-').reverse().join('/') : '—'}`}
                  trailing={<StatusBadge tone="problem" label="متأخر" />}
                  leading={<LaterChip name="OrderRow" />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {overdueReceivables.length ? (
          <Section label={NOW_SECTIONS.overdueReceivables} caption={overdueReceivables.length}>
            <Surface>
              {overdueReceivables.map((d) => (
                <ObjectRow
                  key={d.id}
                  label={d.party}
                  caption={`${DEBT_KIND_WORDS[d.kind]} · ${debtAgeWord(d.since)}`}
                  value={<Money value={moneyText(d.remaining)} />}
                  leading={<LaterChip name="BalanceRow" />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {openReceivables.length ? (
          <Section label={NOW_SECTIONS.receivables(amountWord(openReceivables.reduce((s, d) => s + d.remaining, 0)))} caption={openReceivables.length}>
            <Surface>
              {openReceivables.map((d) => (
                <ObjectRow
                  key={d.id}
                  label={d.party}
                  caption={`${DEBT_KIND_WORDS[d.kind]} · ${debtAgeWord(d.since)}`}
                  value={<span className="sim-money">{moneyText(d.remaining)} د</span>}
                  leading={<LaterChip name="BalanceRow" />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {openPayables.length ? (
          <Section label={NOW_SECTIONS.payables(amountWord(openPayables.reduce((s, d) => s + d.remaining, 0)))} caption={openPayables.length}>
            <Surface>
              {openPayables.map((d) => (
                <ObjectRow
                  key={d.id}
                  label={d.party}
                  caption={`${DEBT_KIND_WORDS[d.kind]} · ${debtAgeWord(d.since)}`}
                  value={<Money value={moneyText(d.remaining)} />}
                  leading={<LaterChip name="BalanceRow" />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        {incomplete.length ? (
          <Section label="بيانات غير مكتملة" caption={incomplete.length}>
            <Surface>
              {incomplete.map((o) => (
                <ObjectRow
                  key={o.id}
                  label={`${o.customer} · ${o.content}`}
                  caption={`طلب ${o.id} · أكمل: ${o.missing!.join(' و')}`}
                  trailing={<StatusBadge tone="waiting" label="مجدول" />}
                  leading={<LaterChip name="OrderRow" />}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                />
              ))}
            </Surface>
          </Section>
        ) : null}
        <Section
          label="يحتاجك"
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
                return (
                  <div key={item.ref} className="sim-card-expiry">
                    <LaterMark
                      name={needsCard(item.kind)}
                      note={item.line}
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` })}
                    />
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
      <OwnerTabBar />
    </div>
  );
}
