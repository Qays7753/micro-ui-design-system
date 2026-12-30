/**
 * firstProject.tsx — MICRO-R8 (القسم 4: المشروع الجديد): ما يُقرأ من
 * البيانات ليظهر كل قسم حين تصنعه أول حركة — والمشترك بين الشاشات
 * الأربع (مشروعي الآن والمالية والطلبات والتوصيل): لافتة «أول…»
 * الخضراء، وقسم «أكمل متى شئت»، وبطاقة «كم معك الآن؟»، وصفّا «دين
 * قديم».
 *
 * القرار المعتمد (30/12/2026): لا يظهر رقم قبل أول حركة تصنعه، ومكانه
 * يعرض الخطوة التي تصنعه، والتحول بالتدريج شيئاً بعد شيء. جدول «متى
 * يظهر كل قسم لأول مرة» (README): البداية حين المشروع بلا طلب ولا مبلغ
 * ولا توصيلة؛ بطاقة «مبيعات اليوم» والأزرار بعد أول بيع أو مصروف؛
 * النسبة عن أمس حين يوجد يوم سابق فيه بيع؛ الخط الصغير من اليوم
 * الثالث؛ «رصيدك» بعد كتابة الرصيد أو أول حركة؛ «طلبات اليوم» و«غداً»
 * بعد أول طلب؛ «التوصيل» بعد أول حجز. الصفر الحقيقي يظهر، و«—» لما لا
 * نعرفه فقط.
 */
import {
  AmountField,
  Button,
  CategoryStoreIcon,
  DeliveryIcon,
  FundWalletIcon,
  InlineBanner,
  ObjectRow,
  Section,
  Surface,
} from '@micro/ds';
import { useEffect, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { daysBetween } from '../../state/review';
import { fundOpeningKnown, hasSaleOrExpense, projectStage } from '../../state/projectStage';
import type { ProjectStage } from '../../state/projectStage';
import { SIM_TODAY, FUNDS, fundBalance } from '../../data';
import type { SimState } from '../../state/types';
import type { FundId } from '../../data/types';
import type { Debt, Movement } from '../../data/types';
import { moneyText, projectView } from '../parts';
import { time12, weekdayAr } from '../../format';

/* ── النصوص (MICRO-R8/1/TEXTS.md — القسم 4) ────────────────────────── */
export const FIRST = {
  banner: {
    amount: 'من هنا يبدأ حساب فلوسك.',
    delivery: 'حجزت أول توصيلة. ينتظر موافقة السائق.',
    orderLead: 'سجّلت أول طلب. موعده',
  } as const,
  finishTitle: 'أكمل متى شئت',
  finishRows: {
    money: 'كم معك الآن؟',
    order: 'سجّل أول طلب',
    market: 'ابحث عن مورّد',
    delivery: 'احجز توصيلاً',
  },
  money: {
    title: 'كم معك الآن؟',
    body: 'اكتب الكاش وما في الحساب. من هنا يبدأ حساب فلوسك.',
    cash: 'الكاش',
    account: 'الحساب',
    start: 'ابدأ',
    later: 'لاحقاً',
    write: 'اكتب كم معك',
    saveFailed: 'لم يُحفظ. أعد المحاولة.',
  },
  balanceIn: 'رصيدك في',
  delivery: 'التوصيل',
  /** بعد 7 أيام من إنشاء المشروع يختفي «أكمل متى شئت» كله. */
  finishDays: 7,
  /** الخط الصغير وبطاقة الأسبوع من اليوم الثالث (يومان كاملان بعده). */
  thirdDay: 2,
} as const;

/** «اليوم» من الغد؟ — كلمة اليوم في الجمل (لافتة أول طلب، صف التوصيل). */
function dayWord(iso: string): string {
  if (iso === SIM_TODAY) return 'اليوم';
  const d = new Date(`${SIM_TODAY}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  if (iso === d.toISOString().slice(0, 10)) return 'غداً';
  return weekdayAr(iso) ?? iso;
}

export type FirstKind = 'order' | 'amount' | 'delivery';

/* ── ما يُقرأ من البيانات ─────────────────────────────────────────── */

/** أول يوم فيه بيع أو مصروف محفوظ (ISO) أو null. */
function firstSaleDay(movements: readonly Movement[]): string | null {
  let first: string | null = null;
  for (const m of movements) {
    if (!m.saved || m.cancelled || (m.op !== 'sale' && m.op !== 'expense')) continue;
    if (first === null || m.date < first) first = m.date;
  }
  return first;
}

export interface FirstFacts {
  stage: ProjectStage;
  /** مشروع جديد (دخل من صفحة السيناريوهات أو مُسح) — «أكمل متى شئت»
   *  واللافتات الخضراء له وحده. */
  fresh: boolean;
  /** مضى 7 أيام على إنشاء المشروع: «أكمل متى شئت» يختفي كله. */
  freshExpired: boolean;
  hasMovement: boolean;
  hasSale: boolean;
  hasOrder: boolean;
  hasDebt: boolean;
  hasBooking: boolean;
  /** يوم سابق فيه بيع محفوظ — النسبة عن أمس تظهر حينها فقط. */
  hasPrevSaleDay: boolean;
  /** الخط الصغير وبطاقة الأسبوع: من اليوم الثالث. */
  chartReady: boolean;
  balanceKnown: boolean;
  balanceFundKnown: Record<FundId, boolean>;
}

/** المشروع الحالي: حجوزاته (شاشة «التوصيل» تقرأها كذلك). */
export function projectBookings(state: SimState) {
  return state.bookings.filter((b) => b.project === state.project);
}

/** قراءة «متى يظهر كل قسم» من البيانات — مشتقة لا مخزنة. */
export function firstFacts(state: SimState): FirstFacts {
  const view = projectView(state);
  const live = view.movements.filter((m) => m.saved && !m.cancelled);
  const hasSale = hasSaleOrExpense(state);
  const first = firstSaleDay(view.movements);
  const created = state.projectCreatedAt;
  const balanceFundKnown = {
    cash: fundOpeningKnown(state, 'cash'),
    account: fundOpeningKnown(state, 'account'),
  };
  return {
    stage: projectStage(state),
    fresh: created !== undefined,
    freshExpired: created !== undefined && daysBetween(created, SIM_TODAY) >= FIRST.finishDays,
    hasMovement: live.length > 0,
    hasSale,
    hasOrder: view.orders.length > 0,
    hasDebt: view.debts.length > 0,
    hasBooking: projectBookings(state).length > 0,
    hasPrevSaleDay: first !== null && first < SIM_TODAY && view.movements.some(
      (m) => m.saved && !m.cancelled && m.op === 'sale' && m.date < SIM_TODAY,
    ),
    chartReady: first !== null && daysBetween(first, SIM_TODAY) >= FIRST.thirdDay,
    balanceKnown: balanceFundKnown.cash && balanceFundKnown.account,
    balanceFundKnown,
  };
}

/** رصيد صندوق بالفلس أو null حين لا نعرفه («—»). */
export function fundFilsOrUnknown(state: SimState, fund: FundId): number | null {
  return fundOpeningKnown(state, fund) ? fundBalance(projectView(state).movements, fund) : null;
}

/** مجموع «معك الآن» أو null: أي صندوق غير معروف يجعل المجموع «—» لا
 *  رقمًا من الحركات وحدها. */
export function totalFilsOrUnknown(state: SimState): number | null {
  const known = fundOpeningKnown(state, 'cash') && fundOpeningKnown(state, 'account');
  if (!known) return null;
  const movements = projectView(state).movements;
  return FUNDS.reduce((s, f) => s + fundBalance(movements, f.id), 0);
}

/** رصيد الصندوقين معروفان معاً؟ (بطاقة «رصيدك في») — في مشروع جديد
 *  الرقم من الكاش + الحساب لا من «الحساب مفقود» (MONEY_NEXT): الصندوقان
 *  موجودان دائماً هنا. */
export function balanceTotal(movements: readonly Movement[]): number {
  return FUNDS.reduce((s, f) => s + fundBalance(movements, f.id), 0);
}

/* ── لافتة «أول…» ─────────────────────────────────────────────────── */

/** أي لافتة تُعرض الآن: أول «أول» حصل ولم يُرَ (يخرج من الشاشة
 *  فتُحفظ مرئية وتختفي إلى الأبد في الجلسة). المشروع الجديد وحده. */
export function firstBannerKind(state: SimState): FirstKind | null {
  if (state.projectCreatedAt === undefined) return null;
  const seen = state.ui.firstSeen ?? {};
  const f = firstFacts(state);
  const orderFirst = state.openingState !== undefined && f.hasOrder;
  const amountFirst = state.openingState === 'written';
  const deliveryFirst = state.hasBooking && state.openingState !== undefined;
  if (orderFirst && !seen.order) return 'order';
  if (deliveryFirst && !seen.delivery) return 'delivery';
  if (amountFirst && !seen.amount) return 'amount';
  return null;
}

/** جملة لافتة أول طلب: «سجّلت أول طلب. موعده غداً 9:00 ص.» */
function orderBannerLabel(state: SimState): React.ReactNode {
  const orders = projectView(state).orders;
  const first = [...orders].sort((a, b) => (a.id.localeCompare(b.id, undefined, { numeric: true })))[0];
  const when = first?.dueDate ? dayWord(first.dueDate) : '';
  const clock = first?.time ? time12(first.time) : null;
  return (
    <>
      {FIRST.banner.orderLead} {when}
      {clock ? (
        <>
          {' '}
          <bdi dir="ltr">{clock.replace(/\s*(ص|م)$/, '')}</bdi> {clock.endsWith('م') ? 'م' : 'ص'}
        </>
      ) : null}
      .
    </>
  );
}

/** لافتة خضراء تظهر مرة واحدة بعد أول طلب أو أول مبلغ أو أول حجز —
 *  تذهب عند الخروج من الشاشة (الجملة من TEXTS). */
export function FirstBanner({ kind }: { kind: FirstKind }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  // الخروج من الشاشة (أو تبدّل اللافتة): هذه اللافتة صارت مرئية.
  useEffect(() => () => dispatch({ type: 'ui/firstSeen', kind }), [dispatch, kind]);
  const label = kind === 'order' ? orderBannerLabel(state) : FIRST.banner[kind];
  return <InlineBanner tone="done" placement="inline" label={label} />;
}

/* ── «أكمل متى شئت» ───────────────────────────────────────────────── */

export interface FinishRow {
  key: 'money' | 'order' | 'market' | 'delivery';
  label: string;
  icon: React.ReactNode;
  onPress: () => void;
}

/** الصفوف الباقية بالترتيب الثابت — كل صف يختفي حين يُعمل. */
export function finishRows(state: SimState, actions: Record<'money' | 'order' | 'market' | 'delivery', () => void>): FinishRow[] {
  const f = firstFacts(state);
  if (!f.fresh || f.freshExpired || f.stage !== 'active') return [];
  const rows: FinishRow[] = [];
  if (state.openingState === 'unasked') rows.push({ key: 'money', label: FIRST.finishRows.money, icon: <FundWalletIcon size={20} />, onPress: actions.money });
  if (!f.hasOrder) rows.push({ key: 'order', label: FIRST.finishRows.order, icon: <CategoryStoreIcon size={20} />, onPress: actions.order });
  if (!state.marketOpened) rows.push({ key: 'market', label: FIRST.finishRows.market, icon: <CategoryStoreIcon size={20} />, onPress: actions.market });
  if (!f.hasBooking) rows.push({ key: 'delivery', label: FIRST.finishRows.delivery, icon: <DeliveryIcon size={20} />, onPress: actions.delivery });
  return rows;
}

/** «أكمل متى شئت»: قائمة الصفوف الباقية في سطح قائمة، بلا عنوان فرعي. */
export function FinishSection({ rows }: { rows: readonly FinishRow[] }) {
  if (!rows.length) return null;
  return (
    <Section label={FIRST.finishTitle} data-section-kind="finish">
      <Surface density="list">
        {rows.map((r) => (
          <ObjectRow key={r.key} leading={r.icon} label={r.label} onPress={r.onPress} />
        ))}
      </Surface>
    </Section>
  );
}

/* ── «كم معك الآن؟» ───────────────────────────────────────────────── */

/** بطاقة «كم معك الآن؟» في المالية: حقلان وزران — «ابدأ» يعمل حين
 *  كُتب مبلغ واحد على الأقل (وصفر مقبول)، والفارغ يبقى «—»؛ «لاحقاً»
 *  يتخطى ف«رصيدك —» و«اكتب كم معك»؛ وفشل الحفظ يبقي ما كتبه في مكانه
 *  ويقول «لم يُحفظ. أعد المحاولة.» (مفتاح saveError في لوحة المحاكاة). */
export function FirstMoneyCard({ onDone }: { onDone: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [cashRaw, setCashRaw] = useState('');
  const [accountRaw, setAccountRaw] = useState('');
  const [failed, setFailed] = useState(false);
  const toFils = (raw: string): number | null => {
    if (raw.trim() === '') return null;
    const v = Math.round(Number.parseFloat(raw) * 1000);
    return Number.isFinite(v) && v >= 0 ? v : null;
  };
  const cash = toFils(cashRaw);
  const account = toFils(accountRaw);
  // «ابدأ» يعمل حين كُتب مبلغ واحد على الأقل — وصفر مقبول.
  const canStart = (cash !== null && cashRaw.trim() !== '') || (account !== null && accountRaw.trim() !== '');
  return (
    <section className="sim-first-money" aria-label={FIRST.money.title}>
      <h2 className="mds-type-title-section">{FIRST.money.title}</h2>
      <p className="mds-type-body">{FIRST.money.body}</p>
      <div className="sim-first-money-fields">
        <AmountField
          label={FIRST.money.cash}
          value={cashRaw}
          onChange={(v) => { setCashRaw(v); setFailed(false); }}
          allowZero
          state={cashRaw.trim() !== '' && cash === null ? 'error' : 'idle'}
        />
        <AmountField
          label={FIRST.money.account}
          value={accountRaw}
          onChange={(v) => { setAccountRaw(v); setFailed(false); }}
          allowZero
          state={accountRaw.trim() !== '' && account === null ? 'error' : 'idle'}
        />
      </div>
      {failed ? <InlineBanner tone="problem" placement="inline" label={FIRST.money.saveFailed} /> : null}
      <Button
        variant="secondary"
        mode="focus"
        disabled={!canStart}
        onPress={() => {
          if (state.toggles.offline || state.toggles.saveError) {
            setFailed(true);
            return;
          }
          dispatch({ type: 'project/opening', cash, account });
          onDone();
        }}
      >
        {FIRST.money.start}
      </Button>
      <button
        type="button"
        className="sim-first-later"
        onClick={() => {
          dispatch({ type: 'project/openingSkip' });
          onDone();
        }}
      >
        {FIRST.money.later}
      </button>
    </section>
  );
}

/* ── «دين قديم» ───────────────────────────────────────────────────── */

/** «دين قديم لك» و«دين قديم عليك» يظهران دائماً في المشروع الذي فيه
 *  حركات — آخر كل قائمة، وبالبحث المعتمد كذلك (اليوم كانا يختفيان). */
export function PriorDebtRows({ side }: { side: 'forYou' | 'againstYou' }) {
  const dispatch = useSimDispatch();
  return (
    <ObjectRow
      label={side === 'forYou' ? 'دين قديم لك' : 'دين قديم عليك'}
      caption="قبل استعمال مايكرو"
      onPress={() => dispatch({ type: 'ui/openSheet', id: side === 'forYou' ? 'priorDebt:collect' : 'priorDebt:pay' })}
    />
  );
}

/** رصيد صندوق للعرض: نص مبلغ أو «—» (لا رقم من الحركات وحدها). */
export function fundMoneyOrDash(state: SimState, fund: FundId): string {
  const v = fundFilsOrUnknown(state, fund);
  return v === null ? '—' : moneyText(v);
}

export function debtRowsOf(debts: readonly Debt[], side: 'forYou' | 'againstYou') {
  return debts.filter((d) => !d.settled && d.side === side);
}
