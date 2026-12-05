/**
 * TodayScreen — «مشروعي الآن» بتركيب و-1 بعد قرارات المالك (2026-12-05):
 * بطاقة الموقف (السالب/المطابقة) ثم قسم «رصيدك» (MetricSmall number-lg +
 * سطر نقد·حساب عبر Money + صفّا المستحقات والالتزامات — الصف الصفري
 * يُخفى ر11/ف-ب6) ثم «يحتاجك» (ف-ت4: needs-you قبل البيانات) ثم
 * «الطلبات المتأخرة» و«المستحقات المتأخرة» قبل «طلبات اليوم والغد» (ق3،
 * ف-ت4)، بلا بلاطات (ق2 — تكرر الرصيد وعدد الطلبات) وبلا قسم «بيانات غير
 * مكتملة» المستقل (كرر عناصر يحتاجك ف-ت5)، و«طلبات اليوم والغد» حتى 5
 * صفوف مع «الكل» (ف-ب3)، والعدد في العناوين نص رمادي بلا مبالغ (ف-ت6) —
 * وشريط العمليات السريعة C-07 ثابت أسفل الشاشة (ر-13: هذه الشاشة
 * والمالية فقط). كل المكوّنات من المكتبة: لا يُبتدع بدل.
 */
import {
  BalanceRow,
  Button,
  InlineBanner,
  IssueProposalCard,
  MetricSmall,
  Money,
  ObjectRow,
  OrderCard,
  OrderRow,
  PageHeader,
  QuoteCard,
  Section,
  StatusBadge,
  Surface,
  useAmountVisibility,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import {
  ContextBarShell,
  QuoteExpiry,
  QuickActionsRow,
  moneyText,
  todayNeedsAfterManag,
  projectView,
} from '../parts';
import { DEBT_KIND_WORDS, FUNDS, SIM_TODAY, debtAgeWord, fundBalance, orderStatusOf, totalBalance } from '../../data';
import { arDigits, time12 } from '../../format';
import { NOW_SECTIONS, SCREEN_NAMES, TODAY_LINE } from '../../texts';

/** كلمات الحالات الخمس كما في شاشة الطلبات (§4.1). */
const STATUS_WORDS: Record<string, string> = {
  scheduled: 'مجدول', overdue: 'متأخر', deliveredUnpaid: 'مُسلّم – بانتظار الدفع',
  completed: 'مكتمل', cancelled: 'ملغى',
};

/** سطر الموعد لبطاقة يحتاجك (نفس صياغة شاشة الطلبات) — بأرقام عربية. */
function appointmentLine(o: { dueDate: string | null; time: string | null }): string {
  const t = o.time ? time12(o.time) : null;
  if (o.dueDate === SIM_TODAY) return t ? `التسليم اليوم ${t}` : 'التسليم اليوم';
  const tomorrow = new Date(`${SIM_TODAY}T00:00:00Z`);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  if (o.dueDate === tomorrow.toISOString().slice(0, 10)) return t ? `التسليم غداً ${t}` : 'التسليم غداً';
  const d = o.dueDate ? arDigits(o.dueDate.split('-').reverse().join('/')) : null;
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

/** ف-ب1: صف واحد بلا سطح واحد له — يُرسم مباشرة (بطاقة موقف لها سببها). */
function RowsOrBare({ count, surface, bare }: { count: number; surface: React.ReactNode; bare: React.ReactNode }) {
  return count >= 2 ? <>{surface}</> : <>{bare}</>;
}

export function TodayScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // ب5/د5 — إخفاء المبالغ يسري على كل رقم مالي في الشاشة (23.22).
  const { hidden } = useAmountVisibility();
  const hide = (fils: number): string => (hidden ? '••••' : moneyText(fils));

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

  // «يحتاجك» لجانب التوصيل وحده (العرض الساري ومقترح التعذّر والناقص).
  const needs = todayNeedsAfterManag(state);
  const visibleNeeds = needs.slice(0, 3);

  // ق2 — البلاطات حُذفت من هذه الشاشة؛ تكرارها للرصيد وعدد الطلبات كان
  // يطيل الشاشة ويمحو التسلسل البصري (ف-ت2/ف-ب4).

  const total = totalBalance(view.movements);
  const cash = FUNDS[0] ? fundBalance(view.movements, FUNDS[0].id) : 0;
  const account = FUNDS[1] ? fundBalance(view.movements, FUNDS[1].id) : 0;

  return (
    <div className="sim-screen" data-sim-screen-body="today">
      <ContextBarShell />
      <PageHeader label={SCREEN_NAMES.today} />
      <div className="sim-screen__body sim-screen__body--with-quickbar">
        <p className="sim-screen__date">{arDigitsDateLine()}</p>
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
        {/* و-1: «رصيدك» سطح واحد — الرقم الكبير ثم سطر النقد والحساب ثم
            صفّا المستحقات والالتزامات (الصف الصفري يُخفى ر11/ف-ب6). */}
        <Section label={NOW_SECTIONS.balance} data-section-kind="now" data-primary="">
          <Surface>
            <MetricSmall
              size="sm"
              label="إجمالي الصناديق"
              value={hide(total)}
              trailing="د"
            />
            <p className="sim-balance-line">
              <span>{FUNDS[0]?.name} <Money value={hide(cash)} /></span>
              <span aria-hidden="true"> · </span>
              <span>{FUNDS[1]?.name} <Money value={hide(account)} /></span>
            </p>
            {openReceivables.length ? (
              <BalanceRow
                label="المستحقات لك"
                caption={`${pluralCount(openReceivables.length)} · أقربها ${debtAgeWord(overdueReceivables[0]?.since ?? openReceivables[0]?.since)}`}
                amount={hide(openReceivables.reduce((s, d) => s + d.remaining, 0))}
                onPress={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}
              />
            ) : null}
            {openPayables.length ? (
              <BalanceRow
                label="الالتزامات عليك"
                caption={pluralCount(openPayables.length)}
                amount={hide(openPayables.reduce((s, d) => s + d.remaining, 0))}
                onPress={() => dispatch({ type: 'ui/navigate', screen: 'finance' })}
              />
            ) : null}
          </Surface>
        </Section>
        {needs.length ? (
          <Section
            label="يحتاجك"
            data-section-kind="needs-you"
            caption={needs.length}
            onPress={() => dispatch({ type: 'ui/openSheet', id: 'needsYouAll' })}
          >
            <div className="sim-cards">
              {visibleNeeds.map((item) => {
                // ت18/ح23 — شارة العرض الحية تحت بطاقة العرض (الطور لا عدّاد).
                const quoteDelivery = item.kind === 'quote'
                  ? view.deliveries.find((d) => d.id === item.ref)
                  : null;
                const validQuote = quoteDelivery?.quotes.find((q) => q.state === 'valid');
                const open = () => dispatch({ type: 'ui/openSheet', id: `object:${item.ref}` });
                // بطاقات يحتاجك الحقيقية حسب نوع العنصر (خريطة needsCard):
                // العرض QuoteCard بزري القائمة §4.2 (قبول ثانوي يفتح ورقة
                // الكائن حيث الأساسي — ولا رفض هنا فلا دلالة رفض للعرض
                // في المحاكاة، انتهاؤه بالزمن §5.2)، وطلبات مانج
                // OrderCard، ومقترح التعذّر IssueProposalCard، والمسودة
                // ObjectRow الحقيقي.
                let card: React.ReactNode;
                if (item.kind === 'quote') {
                  card = (
                    <QuoteCard
                      label={quoteDelivery?.driver ?? 'سائق'}
                      caption={`${item.ref} · عرض سعر ساري`}
                      value={validQuote ? moneyText(validQuote.amount) : '—'}
                      accept={
                        validQuote ? (
                          /* §4.2-2: القبول الثانوي في القائمة — فتح ورقة
                             الكائن حيث الأساسي؛ لا رفض قائمة فلا دلالة رفض
                             للعرض في المحاكاة (انتهاؤه بالزمن §5.2). */
                          <span onClick={(e) => e.stopPropagation()}>
                            <Button size="sm" variant="secondary" onPress={() => dispatch({ type: 'quote/accept', deliveryId: item.ref })}>
                              اقبل
                            </Button>
                          </span>
                        ) : undefined
                      }
                      onClick={open}
                    />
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
          </Section>
        ) : null}
        {overdueOrders.length ? (
          <Section label={NOW_SECTIONS.overdueOrders} caption={overdueOrders.length} data-section-kind="needs-you">
            <RowsOrBare
              count={Math.min(overdueOrders.length, 3)}
              surface={
                <Surface>
                  {overdueOrders.slice(0, 3).map((o) => (
                    <OrderRow
                      key={o.id}
                      mode="compact"
                      label={o.customer}
                      caption={[o.content, `طلب ${o.id}`, o.dueDate ? arDigits(o.dueDate.split('-').reverse().join('/')) : '—'].filter(Boolean)}
                      status={{ label: 'متأخر', tone: 'waiting' }}
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                    />
                  ))}
                </Surface>
              }
              bare={
                <OrderRow
                  mode="compact"
                  label={overdueOrders[0]!.customer}
                  caption={[overdueOrders[0]!.content, `طلب ${overdueOrders[0]!.id}`, overdueOrders[0]!.dueDate ? arDigits(overdueOrders[0]!.dueDate.split('-').reverse().join('/')) : '—'].filter(Boolean)}
                  status={{ label: 'متأخر', tone: 'waiting' }}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${overdueOrders[0]!.id}` })}
                />
              }
            />
          </Section>
        ) : null}
        {overdueReceivables.length ? (
          <Section label={NOW_SECTIONS.overdueReceivables} caption={overdueReceivables.length} data-section-kind="needs-you">
            <RowsOrBare
              count={Math.min(overdueReceivables.length, 3)}
              surface={
                <Surface>
                  {overdueReceivables.slice(0, 3).map((d) => (
                    <BalanceRow
                      key={d.id}
                      label={d.party}
                      caption={`${DEBT_KIND_WORDS[d.kind]} · ${debtAgeWord(d.since)}`}
                      amount={moneyText(d.remaining)}
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
                    />
                  ))}
                </Surface>
              }
              bare={
                <BalanceRow
                  label={overdueReceivables[0]!.party}
                  caption={`${DEBT_KIND_WORDS[overdueReceivables[0]!.kind]} · ${debtAgeWord(overdueReceivables[0]!.since)}`}
                  amount={moneyText(overdueReceivables[0]!.remaining)}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${overdueReceivables[0]!.id}` })}
                />
              }
            />
          </Section>
        ) : null}
        {todayAndTomorrow.length ? (
          <Section
            label={NOW_SECTIONS.todayOrders}
            caption={todayAndTomorrow.length}
            data-section-kind="data"
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'orders' })}
          >
            <RowsOrBare
              count={Math.min(todayAndTomorrow.length, 5)}
              surface={
                <Surface>
                  {todayAndTomorrow.slice(0, 5).map((o) => (
                    <OrderRow
                      key={o.id}
                      mode="compact"
                      label={o.customer}
                      caption={[o.content, `طلب ${o.id}`, o.time ? time12(o.time)! : o.dueDate ? arDigits(o.dueDate.split('-').reverse().join('/')) : '—'].filter(Boolean)}
                      status={{ label: 'مجدول', tone: 'neutral' }}
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                    />
                  ))}
                </Surface>
              }
              bare={
                <OrderRow
                  mode="compact"
                  label={todayAndTomorrow[0]!.customer}
                  caption={[todayAndTomorrow[0]!.content, `طلب ${todayAndTomorrow[0]!.id}`, todayAndTomorrow[0]!.time ? time12(todayAndTomorrow[0]!.time)! : '—'].filter(Boolean)}
                  status={{ label: 'مجدول', tone: 'neutral' }}
                  onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${todayAndTomorrow[0]!.id}` })}
                />
              }
            />
          </Section>
        ) : null}
      </div>
      {/* C-07 / ر-13: شريط العمليات السريعة ثابت أسفل الشاشة — فوق شريط
          التبويب، في هذه الشاشة وفي المالية فقط. */}
      <div className="sim-quickbar" data-sim-quickbar="">
        <QuickActionsRow onPress={quick} />
      </div>
    </div>
  );
}

/** «2 عملاء» بعدّ المانج الصحيح — نص رمادي لا مبالغ في العنوان (ف-ت6). */
function pluralCount(n: number): string {
  if (n === 0) return 'لا عملاء';
  if (n === 1) return 'من عميل واحد';
  if (n === 2) return 'من عميلين';
  if (n <= 10) return `من ${n} عملاء`;
  return `من ${n} عميل`;
}

/** سطر التاريخ بأرقام عربية-هندية (ف-ح4) على صيغة DD/MM/YYYY. */
function arDigitsDateLine(): string {
  const m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(TODAY_LINE);
  if (!m) return TODAY_LINE;
  return TODAY_LINE.replace(m[0], arDigits(m[0]));
}
