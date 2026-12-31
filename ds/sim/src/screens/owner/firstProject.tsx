/**
 * firstProject.tsx — MICRO-R8 (القسم 4: المشروع الجديد): ما يُقرأ من
 * البيانات ليظهر كل قسم حين تصنعه أول حركة — والمشترك بين الشاشات
 * الأربع (مشروعي الآن والمالية والطلبات والتوصيل): لافتة «أول…»
 * الخضراء، وقسم «أكمل متى شئت»، وبطاقة «كم معك الآن؟»، وأزرار «بيع»
 * و«مصروف» قبل أول بيع، وصفّا «دين قديم».
 *
 * القرار المعتمد (30/12/2026): لا يظهر رقم قبل أول حركة تصنعه، ومكانه
 * يعرض الخطوة التي تصنعه، والتحول بالتدريج شيئاً بعد شيء. جدول «متى
 * يظهر كل قسم لأول مرة» (README): البداية حين المشروع بلا طلب ولا مبلغ
 * ولا توصيلة؛ بطاقة «مبيعات اليوم» والأزرار بعد أول بيع أو مصروف؛
 * النسبة عن أمس حين يوجد يوم سابق فيه بيع؛ الخط الصغير من اليوم
 * الثالث؛ «رصيدك» بعد كتابة الرصيد أو أول حركة؛ «طلبات اليوم» و«غداً»
 * بعد أول طلب؛ «التوصيل» بعد أول حجز. الصفر الحقيقي يظهر، و«—» لما لا
 * نعرفه فقط (الرصيد المكتوب صفر يظهر صفراً، وما لا نعرفه «—» لا رقم
 * من الحركات وحدها).
 */
import {
  AmountField,
  Button,
  CategoryStoreIcon,
  DeliveryIcon,
  EmptyState,
  FundWalletIcon,
  InlineBanner,
  ObjectRow,
  OpExpenseIcon,
  OpSaleIcon,
  QuickActions,
  Section,
  StartArt,
  Surface,
} from '@micro/ds';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { daysBetween } from '../../state/review';
import { fundOpeningKnown, hasSaleOrExpense, projectHasBooking, projectStage } from '../../state/projectStage';
import type { FirstKind, ProjectStage } from '../../state/projectStage';
import { SIM_TODAY, FUNDS, fundBalance } from '../../data';
import { daySalesOf } from '../../indicators/figures';
import type { SimState } from '../../state/types';
import type { FundId, Movement } from '../../data/types';
import { projectView, quickDrawerSheetOf } from '../parts';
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
    body: 'اكتب النقد وما في الحساب. من هنا يبدأ حساب فلوسك.',
    cash: 'نقد',
    account: 'حساب',
    start: 'ابدأ',
    later: 'لاحقاً',
    write: 'اكتب كم معك',
    saveFailed: 'لم يُحفظ. أعد المحاولة.',
  },
  balanceIn: 'رصيدك في',
  delivery: 'التوصيل',
  /** الشاشة الفارغة كلها (R01 الطلبات، T01 التوصيل): عنوان + جملة + زر. */
  empty: {
    orders: { heading: 'كل طلب يظهر في يومه', label: 'سجّل أول طلب، ويذكّرك مايكرو بموعده.', action: 'سجّل أول طلب' },
    delivery: { heading: 'سائقون من كل المحافظات', label: 'تختار السائق، وتتفق معه على السعر، وتتابع الغرض حتى يصل.', action: 'احجز توصيلاً' },
  },
  /** المالك بلا مشروع (N01–N04): الزر نفسه في الأربعة يفتح شاشة الاسم. */
  noProject: {
    create: 'أنشئ مشروعك',
    today: { heading: 'كل مشروعك في مكان واحد', label: 'أنشئ مشروعك، ويلزم اسمه فقط.' },
    finance: { heading: 'هنا فلوس مشروعك', label: 'أنشئ مشروعك، ثم سجّل البيع والمصروف.' },
    orders: { heading: 'هنا طلبات مشروعك', label: 'أنشئ مشروعك، ثم أضف طلباتك بمواعيدها.' },
    delivery: { heading: 'هنا توصيلات مشروعك', label: 'أنشئ مشروعك، ثم احجز مع أي سائق.' },
  },
  /** وصف الرسم لقارئ الشاشة — كما في states/ (StartArt role=img). */
  artLabel: {
    orders: 'تقويم عليه يوم مختار',
    money: 'أعمدة من النقود',
    delivery: 'طريق عليه طرد ومكان الوصول',
    project: 'صندوق فيه منتجات مشروع',
  } as Record<StageArt, string>,
  /** بعد 7 أيام من إنشاء المشروع يختفي «أكمل متى شئت» كله. */
  finishDays: 7,
  /** الخط الصغير وبطاقة الأسبوع من اليوم الثالث (يومان كاملان بعده). */
  thirdDay: 2,
} as const;

export type StageArt = 'orders' | 'money' | 'delivery' | 'project';

/** بطاقة الشاشة الفارغة كلها (MICRO-R8 §4 — R01/T01 وN01–N04): رسم
 *  من StartArt في مكان الأيقونة، وعنوان، وجملة، وزر أساسي بعرض البطاقة
 *  (EmptyState `art` + `heading` — تعديل الرابع في المكتبة). */
export function StageEmptyCard({
  art,
  heading,
  label,
  action,
  onPress,
}: {
  art: StageArt;
  heading: string;
  label: string;
  action: string;
  onPress: () => void;
}) {
  return (
    <EmptyState
      art={<StartArt scene={art} label={FIRST.artLabel[art]} />}
      heading={heading}
      label={label}
      trailing={<Button onPress={onPress}>{action}</Button>}
    />
  );
}

/** كلمة اليوم في الجمل: «اليوم» أو «غداً» أو اسم اليوم (لافتة أول
 *  طلب، صف «التوصيل»). */
export function dayWord(iso: string): string {
  if (iso === SIM_TODAY) return 'اليوم';
  const d = new Date(`${SIM_TODAY}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  if (iso === d.toISOString().slice(0, 10)) return 'غداً';
  return weekdayAr(iso) ?? iso;
}

/* ── ما يُقرأ من البيانات ─────────────────────────────────────────── */

/** أول يوم فيه بيع (بيع مباشر أو تسليم — عمليات الدالة الواحدة) أو
 *  مصروف محفوظ (ISO) أو null — منه «الخط الصغير من اليوم الثالث».
 *  تسليم الطلب بيع (MICRO-R8 البند 1) فحركته «تسليم — إيراد» تحسب
 *  يوماً كالبيع المباشر. */
function firstActivityDay(movements: readonly Movement[]): string | null {
  let first: string | null = null;
  for (const m of movements) {
    if (!m.saved || m.cancelled) continue;
    const isSale = m.type === 'in' && (m.op === 'sale' || m.op === 'deliver' || m.op === 'priceCorrection');
    const isReversal = m.op === 'deliver' && m.type === 'out';
    if (!isSale && !isReversal && m.op !== 'expense') continue;
    if (first === null || m.date < first) first = m.date;
  }
  return first;
}

/** هل فيه يوم سابق فيه بيع؟ — النسبة عن أمس تظهر حينها فقط (README:
 *  «حين يوجد يوم سابق فيه بيع»). المصروف وحده ليس بيعاً، واليوم الذي
 *  صار بيعه معكوساً بعكس تسليمه ليس يوماً فيه بيع (الدالة الواحدة
 *  تحسب صافي يومه). */
function hasPrevSalesDay(movements: readonly Movement[], today: string): boolean {
  const days = new Set<string>();
  for (const m of movements) {
    if (!m.saved || m.cancelled || m.date >= today) continue;
    if (m.type === 'in' && (m.op === 'sale' || m.op === 'deliver' || m.op === 'priceCorrection')) days.add(m.date);
  }
  for (const day of days) {
    if (daySalesOf(movements, day) > 0) return true;
  }
  return false;
}

/** حركة حيّة محفوظة من غير الافتتاح — «حركات» المالك التي صنعها (الرصيد
 *  الافتتاحي مال لا عمل: F04 بعد «ابدأ» بلا قسم «الحركات»). */
export function tradeMovements(movements: readonly Movement[]): Movement[] {
  return movements.filter((m) => m.saved && !m.cancelled && m.op !== 'opening');
}

export interface FirstFacts {
  stage: ProjectStage;
  /** مشروع جديد (دخل من صفحة السيناريوهات أو مُسح) — «أكمل متى شئت»
   *  واللافتات الخضراء وتركيب المالية الجديد له وحده. */
  fresh: boolean;
  /** مضى 7 أيام على إنشاء المشروع: «أكمل متى شئت» يختفي كله. */
  freshExpired: boolean;
  /** أي حركة محفوظة حيّة (الافتتاح منها) — «رصيدك» يظهر بعدها. */
  hasMovement: boolean;
  /** حركة من غير الافتتاح — «الحركات» وصفوف «دين قديم» تظهر بعدها. */
  hasTrade: boolean;
  hasSale: boolean;
  hasOrder: boolean;
  hasDebt: boolean;
  hasBooking: boolean;
  /** يوم سابق فيه بيع محفوظ — النسبة عن أمس تظهر حينها فقط. */
  hasPrevSaleDay: boolean;
  /** الخط الصغير وبطاقة الأسبوع: من اليوم الثالث. */
  chartReady: boolean;
  balanceFundKnown: Record<FundId, boolean>;
  balanceKnown: boolean;
}

/** قراءة «متى يظهر كل قسم» من البيانات — مشتقة لا مخزنة. */
export function firstFacts(state: SimState): FirstFacts {
  const view = projectView(state);
  const live = view.movements.filter((m) => m.saved && !m.cancelled);
  const first = firstActivityDay(view.movements);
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
    hasTrade: tradeMovements(view.movements).length > 0,
    hasSale: hasSaleOrExpense(state),
    hasOrder: view.orders.length > 0,
    hasDebt: view.debts.length > 0,
    hasBooking: projectHasBooking(state),
    hasPrevSaleDay: hasPrevSalesDay(view.movements, SIM_TODAY),
    chartReady: first !== null && daysBetween(first, SIM_TODAY) >= FIRST.thirdDay,
    balanceFundKnown,
    balanceKnown: balanceFundKnown.cash && balanceFundKnown.account,
  };
}

/** رصيد صندوق بالفلس أو null حين لا نعرفه («—»). */
export function fundFilsOrUnknown(state: SimState, movements: readonly Movement[], fund: FundId): number | null {
  return fundOpeningKnown(state, fund) ? fundBalance(movements, fund) : null;
}

/** مجموع الصندوقين أو null: صندوق غير معروف يجعل المجموع «—». */
export function totalFilsOrUnknown(state: SimState): number | null {
  if (!fundOpeningKnown(state, 'cash') || !fundOpeningKnown(state, 'account')) return null;
  const movements = projectView(state).movements;
  return FUNDS.reduce((s, f) => s + fundBalance(movements, f.id), 0);
}

/* ── لافتة «أول…» ─────────────────────────────────────────────────── */

/** جملة لافتة أول طلب: «سجّلت أول طلب. موعده غداً 9:00 ص.» — أول طلب
 *  بحسب رقمه. */
function orderBannerLabel(state: SimState): ReactNode {
  const first = [...projectView(state).orders].sort((a, b) =>
    a.id.localeCompare(b.id, undefined, { numeric: true }),
  )[0];
  const when = first?.dueDate ? dayWord(first.dueDate) : '';
  const clock = first?.time ? time12(first.time) : null;
  const clockDigits = clock ? clock.replace(/\s*(ص|م)$/u, '') : '';
  const clockHalf = clock && clock.endsWith('م') ? 'م' : 'ص';
  return (
    <>
      {FIRST.banner.orderLead} {when}
      {clock ? (
        <>
          {' '}
          <bdi dir="ltr">{clockDigits}</bdi> {clockHalf}
        </>
      ) : null}
      .
    </>
  );
}

/** لافتة خضراء بعد أول طلب أو أول مبلغ أو أول حجز — تظهر مرة واحدة
 *  وتذهب عند الخروج من الشاشة (المخفّض يحفظها مرئية: ui/firstSeen). */
export function FirstBanner({ kind }: { kind: FirstKind }) {
  const state = useSim();
  const label = kind === 'order' ? orderBannerLabel(state) : FIRST.banner[kind];
  // الشريط الأخضر كما في النموذج (H02/H03/H05): النغمة على سطحه الملون
  // لا سطحاً أبيض — بلا placement="inline".
  return <InlineBanner tone="done" label={label} />;
}

/* ── «أكمل متى شئت» ───────────────────────────────────────────────── */

export interface FinishRow {
  key: 'money' | 'order' | 'market' | 'delivery';
  label: string;
  icon: ReactNode;
  onPress: () => void;
}

/** الصفوف الباقية بالترتيب الثابت (كم معك الآن؟ / سجّل أول طلب / ابحث
 *  عن مورّد / احجز توصيلاً) — كل صف يختفي حين يُعمل، و«ابحث عن مورّد»
 *  بعد أول فتح للسوق، والقسم كله بعد 7 أيام من إنشاء المشروع، ولا
 *  يظهر إلا في المشروع الجديد ذي الحركات. */
export function finishRows(
  state: SimState,
  actions: Record<'money' | 'order' | 'market' | 'delivery', () => void>,
): FinishRow[] {
  const f = firstFacts(state);
  if (!f.fresh || f.freshExpired || f.stage !== 'active') return [];
  const rows: FinishRow[] = [];
  if (state.openingState === 'unasked') {
    rows.push({ key: 'money', label: FIRST.finishRows.money, icon: <FundWalletIcon size={20} />, onPress: actions.money });
  }
  if (!f.hasOrder) {
    rows.push({ key: 'order', label: FIRST.finishRows.order, icon: <CategoryStoreIcon size={20} />, onPress: actions.order });
  }
  if (!state.marketOpened) {
    rows.push({ key: 'market', label: FIRST.finishRows.market, icon: <CategoryStoreIcon size={20} />, onPress: actions.market });
  }
  if (!f.hasBooking) {
    rows.push({ key: 'delivery', label: FIRST.finishRows.delivery, icon: <DeliveryIcon size={20} />, onPress: actions.delivery });
  }
  return rows;
}

/** «أكمل متى شئت»: الصفوف الباقية في سطح قائمة. */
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

/* ── أزرار المال قبل أول بيع ──────────────────────────────────────── */

/** «بيع» و«مصروف» زران قبل أول بيع أو مصروف (F01/F04/F05) — بعدها
 *  الدرج الكامل (QuickActionsDrawer كما هو). */
export function FirstQuickChips() {
  const dispatch = useSimDispatch();
  const items = (['sale', 'expense'] as const).map((value) => {
    const a = QUICK_CHIPS[value];
    return { value, label: a.label, fullLabel: a.fullLabel, featured: value === 'sale', icon: a.icon };
  });
  return (
    <QuickActions
      layout="row"
      label="سجّل"
      items={items}
      onPress={(value) => dispatch({ type: 'ui/openSheet', id: quickDrawerSheetOf(value) })}
    />
  );
}

/* الكلمات والأيقونات نفسها التي في الدرج (QUICK_DRAWER_ICONS في parts.tsx). */
const QUICK_CHIPS: Record<'sale' | 'expense', { label: string; fullLabel: string; icon: ReactNode }> = {
  sale: { label: 'بيع', fullLabel: 'بيع مباشر', icon: <OpSaleIcon weight="fill" /> },
  expense: { label: 'مصروف', fullLabel: 'مصروف أو شراء', icon: <OpExpenseIcon /> },
};

/* ── «كم معك الآن؟» ───────────────────────────────────────────────── */

/** بطاقة «كم معك الآن؟» في المالية: حقلان وزران — «ابدأ» يعمل حين
 *  كُتب مبلغ واحد على الأقل (وصفر مقبول)، والفارغ يبقى «—»؛ «لاحقاً»
 *  يتخطى ف«رصيدك —» و«اكتب كم معك»؛ وفشل الحفظ يبقي ما كتبه في مكانه
 *  ويقول «لم يُحفظ. أعد المحاولة.» (مفتاحا saveError/offline في لوحة
 *  المحاكاة). */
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
          onChange={(v) => {
            setCashRaw(v);
            setFailed(false);
          }}
          mode="on-dark"
          allowZero
          state={cashRaw.trim() !== '' && cash === null ? 'error' : 'idle'}
        />
        <AmountField
          label={FIRST.money.account}
          value={accountRaw}
          onChange={(v) => {
            setAccountRaw(v);
            setFailed(false);
          }}
          allowZero
          state={accountRaw.trim() !== '' && account === null ? 'error' : 'idle'}
        />
      </div>
      {/* شريط المشكلة كما في النموذج (F03): سطحه الملون داخل البطاقة. */}
      {failed ? <InlineBanner tone="problem" label={FIRST.money.saveFailed} /> : null}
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

/** «دين قديم لك» و«دين قديم عليك»: مدخل دين نشأ قبل استعمال مايكرو
 *  ولم يُدفع — يظهران دائماً في المشروع الذي فيه حركات (آخر كل قائمة
 *  وبالبحث المعتمد كذلك: اليوم كانا يختفيان). */
export function PriorDebtRow({ side }: { side: 'forYou' | 'againstYou' }) {
  const dispatch = useSimDispatch();
  return (
    <ObjectRow
      label={side === 'forYou' ? 'مستحق سابق' : 'التزام سابق'}
      caption="قبل استعمال مايكرو"
      onPress={() =>
        dispatch({ type: 'ui/openSheet', id: side === 'forYou' ? 'priorDebt:collect' : 'priorDebt:pay' })
      }
    />
  );
}
