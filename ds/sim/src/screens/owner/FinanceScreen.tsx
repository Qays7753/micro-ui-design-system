/**
 * FinanceScreen — «المالية» (م1 §2.7): the header + «سجّل حركة», the hero
 * with the live total / diff / source (real HeroSurface, live §5.2 numbers),
 * the PeriodSwitcher's PLACE (unbuilt marker), the real 8.1 weekly bars, the
 * needs-you draft row (a real ObjectRow — the map names it so), and the
 * funds / movements / debts sections whose batch-2 cards are still unbuilt —
 * their places carry the internal marker, never an invented substitute.
 */
import {
  Button,
  DeltaDownIcon,
  DeltaUpIcon,
  DraftIcon,
  EntityMark,
  HeroSurface,
  ObjectRow,
  PageHeader,
  Section,
  Surface,
  Money,
  pluralAr,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ValueSwap } from '../../motion/valueSwap';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import {
  ContextBarShell,
  LaterChip,
  OwnerTabBar,
  QuickActionsRow,
  WeekBars,
  moneyText,
  whenLine,
} from '../parts';
import { FINANCE_HERO } from '../../texts';
import { DEBT_KIND_WORDS, FUNDS, MOVEMENT_OP_WORDS, fundBalance, incomeByDay, totalBalance, endOfDayBalances, debtsSummary } from '../../data';
import { projectView } from '../parts';
import { useOpenedMark } from '../../motion/useOpenedMark';

export function FinanceScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const view = projectView(state);
  const { amountsHidden } = state;

  // ح04 — الصف المفتوح يبقى معلّمًا حتى onClosed ثم يتلاشى 600 ميكرو.
  const openedMark = useOpenedMark(state.ui.sheet);

  // ح26 — صفوف «وصل هنا»: الإضاءة النشطة بعد onClosed (يراقبها LandedWatcher).
  const landedIds = state.ui.land?.ids ?? [];

  // M8/ح13 — تتابع الأقسام أول زيارة للمالية في الجلسة فقط.
  const stagger = useStaggerOnce('finance');

  // The hero's live numbers (§5.1 HeroSurface المالية) — the project's own.
  const total = totalBalance(view.movements);
  const savedCount = view.movements.filter((m) => m.saved).length;
  const balances = endOfDayBalances(view.movements);
  const yesterday = balances.length >= 2 ? balances[balances.length - 2]!.balance : total;
  const diff = total - yesterday;
  const percent = yesterday === 0 ? 0 : Math.round((Math.abs(diff) / yesterday) * 100);
  const up = diff >= 0;
  const spark = balances.slice(-7).map((d) => d.balance / 1000);

  // The 8.1 chart's per-day income (الأحد 22 → الجمعة 27).
  const daily = incomeByDay(view.movements).map((d) => d.total);

  // «يحتاجك» (2.7 item 5): drafts (real ObjectRow) + overdue receivables, up to 3.
  const drafts = view.movements.filter((m) => !m.saved);
  const overdue = view.debts.filter((d) => d.side === 'forYou' && d.overdue && !d.settled);
  // الأزرار السريعة تفتح ورقة الحركة بمفتاح العملية (C-07 بأ7).
  const quick = (value: string) => dispatch({ type: 'ui/openSheet', id: `movement:${value}` });
  // مانج s.receivables / s.payables — الأرقام حية من المحددات لا ثابتة.
  const summary = debtsSummary(view.debts);
  const summaryNote = `المستحقات لك ${moneyText(summary.forYou)} د من ${summary.forYouParties} عملاء، والالتزامات عليك ${moneyText(summary.againstYou)} د`;

  // The period's movements (this week), up to 5 rows.
  const periodMovements = view.movements
    .filter((m) => m.saved && m.date >= '2026-11-22' && m.date <= '2026-11-28')
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const visibleMovements = periodMovements.slice(0, 5);

  return (
    <div className="sim-screen" data-sim-screen-body="finance">
      <ContextBarShell />
      <PageHeader
        label="المالية"
        trailing={
          <Button size="sm" variant="primary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'movement' })}>
            سجّل حركة
          </Button>
        }
      />
      {/* C-07 بأ7/د1 — صف الأزرار السريعة في المالية أيضاً، تحت العنوان ويصعد مع الصفحة.
          م5 — الهيرو والأزرار السريعة وعلامة الدور **داخل جسم الشاشة** بهوامشه
          (16) كما في مختبر المكتبة — كانت خارج الجسم فتالمت للحواف (0→390). */}
      <div className="sim-screen__body" {...staggerRootAttrs(stagger)}>
      <QuickActionsRow onPress={quick} />
      <HeroSurface
        label={FINANCE_HERO.label}
        value={moneyText(total)}
        trailing="د"
        draft={spark}
        direction={
          <span className="sim-hero-delta">
            {up ? <DeltaUpIcon /> : <DeltaDownIcon />}
            <span>
              {amountsHidden
                ? up
                  ? FINANCE_HERO.higherHidden
                  : FINANCE_HERO.lowerHidden
                : up
                  ? FINANCE_HERO.higher(`${percent}%`)
                  : FINANCE_HERO.lower(`${percent}%`)}
            </span>
          </span>
        }
        debt={FINANCE_HERO.source(pluralAr(savedCount, FINANCE_HERO.counted))}
        onDismiss={() => dispatch({ type: 'ui/openSheet', id: 'source' })}
        onChange={(visible) => dispatch({ type: 'amountsHidden/set', hidden: !visible })}
      />
      <div className="sim-later-inline sim-period" data-sim-later="PeriodSwitcher">
        <span className="sim-later__name">يُركَّب لاحقًا: PeriodSwitcher</span>
        <span className="sim-later__note">أسبوع 22/11 – 28/11</span>
      </div>
      <WeekBars
        values={daily}
        label="دخل هذا الأسبوع"
        ariaLabel="رسم دخل هذا الأسبوع اليومي من الأحد إلى الجمعة"
      />
      {drafts.length || overdue.length ? (
        <Section label="يحتاجك" caption={drafts.length + overdue.length || undefined}>
          <Surface>
            {drafts.map((m) => (
              <ObjectRow
                key={m.id}
                label={`مسودة · ${m.note}`}
                caption={`${m.type === 'in' ? 'داخل' : 'خارج'} · ${FUNDS.find((f) => f.id === m.fund)?.name} · ${whenLine(m.date, m.time)}`}
                value={<Money value={moneyText(m.amount)} flow={m.type} />}
                leading={<DraftIcon size={24} />}
                {...openedMark(`object:${m.id}`)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
              />
            ))}
            {overdue.map((d) => (
              <ObjectRow
                key={d.id}
                label={d.party}
                caption="مستحق متأخر"
                value={
                  <ValueSwap value={d.remaining}>{(v) => <Money value={moneyText(v ?? 0)} />}</ValueSwap>
                }
                leading={<EntityMark value={d.party} />}
                trailing={<LaterChip name="DebtCard" />}
                landed={landedIds.includes(d.id)}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
              />
            ))}
          </Surface>
        </Section>
      ) : null}
      <Section label="الصناديق">
        <Surface>
          {FUNDS.map((fund) => (
            <ObjectRow
              key={fund.id}
              label={fund.name}
              caption="الرصيد الآن"
              value={
                <ValueSwap value={fundBalance(view.movements, fund.id)}>
                  {(v) => <span className="sim-money"><Money value={moneyText(v ?? 0)} /> د</span>}
                </ValueSwap>
              }
              leading={<EntityMark value={fund.name} />}
              trailing={<LaterChip name="FundCard" />}
              landed={landedIds.includes(fund.id)}
              {...openedMark(`object:${fund.id}`)}
              onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${fund.id}` })}
            />
          ))}
        </Surface>
      </Section>
      <Section
        label="الحركات"
        caption={periodMovements.length}
        onPress={() => dispatch({ type: 'ui/navigate', screen: 'movements', kind: 'forward' })}
      >
        <Surface>
          {visibleMovements.map((m) => (
            <ObjectRow
              key={m.id}
              label={`${MOVEMENT_OP_WORDS[m.op]} · ${m.party ?? m.note ?? '—'}`}
              caption={`${m.id} · ${whenLine(m.date, m.time)}`}
              value={<Money value={moneyText(m.amount)} flow={m.type} />}
              trailing={<LaterChip name={m.type === 'transfer' ? 'TransferRow' : 'MovementRow'} />}
              landed={landedIds.includes(m.id)}
              {...openedMark(`object:${m.id}`)}
              onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${m.id}` })}
            />
          ))}
        </Surface>
      </Section>
      <Section label="المستحقات والالتزامات">
        <Surface>
          <div className="sim-later-inline" data-sim-later="DebtSummary">
            <span className="sim-later__name">يُركَّب لاحقًا: DebtSummary</span>
            <span className="sim-later__note">{summaryNote}</span>
          </div>
          {view.debts.map((d) => (
            <ObjectRow
              key={d.id}
              label={d.party}
              caption={`${d.side === 'forYou' ? 'لك' : 'عليك'} · ${d.settled ? 'سُدِّد' : d.overdue ? 'متأخر' : DEBT_KIND_WORDS[d.kind]}`}
              value={<Money value={moneyText(d.remaining)} />}
              leading={<EntityMark value={d.party} />}
              trailing={<LaterChip name="DebtCard" />}
              landed={landedIds.includes(d.id)}
              onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
            />
          ))}
        </Surface>
      </Section>
      </div>
      <OwnerTabBar />
    </div>
  );
}
