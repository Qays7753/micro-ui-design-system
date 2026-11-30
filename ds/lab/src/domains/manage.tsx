/**
 * manage.tsx — the MB wing of the domains lab (plan B, section ب of
 * PLAN-MANAGE). Every example owns real state (the press-stable
 * discipline). Sections: the five MB1 components + the MB2 options +
 * the «مالية مانج» compose page (MB4).
 *
 * What the compose needs from agent-1 beyond this branch
 * (DataTable, Disclosure, HeroSurface's manage variants…): «يُكمَّل
 * بعد الدمج» — the page builds from what exists.
 */
import { useState } from 'react';
import {
  BalanceRow, Button, ChartBars, ChartCard, ContextBar, InsightCard, LedgerRow,
  Money, NotificationsButton, OrderRow, ProjectSwitcher, Statement, StatusBadge, Surface,
  TabBar, TabBarTab, WeekStrip, ar, t,
} from '@micro/ds';
import { PageHeader } from '@micro/ds';
import type { DomainSection } from './index';

const DAYS = [
  { date: '2026-11-23', items: 2 },
  { date: '2026-11-24', items: 1 },
  { date: '2026-11-25' },
  { date: '2026-11-26', items: 4 },
  { date: '2026-11-27', items: 3 },
  { date: '2026-11-28' },
  { date: '2026-11-29', items: 1 },
];

function OrderRowGarden() {
  // Every example owns real state: the action press toggles the status
  // word (the sheet-opening flow is the app's own).
  const [done, setDone] = useState<string[]>([]);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['manage.stScheduled'].text}</span>
        <Surface>
          <OrderRow
            label="سلمى الحوراني"
            caption={['فستان سهرة · ', { label: 'المدفوع', money: 10 }]}
            status={{ label: 'مجدول', tone: 'neutral' }}
            action={{ label: 'تم التسليم', onPress: () => setDone((d) => [...d, 'سلمى']) }}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['manage.stLate'].text}</span>
        <Surface>
          <OrderRow
            label="أبو محمد"
            caption={['منذ يومين · طقم صلاة']}
            status={{ label: 'متأخر', tone: 'waiting' }}
            action={{ label: 'تم التسليم', onPress: () => setDone((d) => [...d, 'أبو محمد']) }}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['manage.stCancelled'].text}</span>
        <Surface>
          <OrderRow label="سلمى" caption={['ملغى · طقم']} status={{ label: 'ملغى', tone: 'neutral' }} />
        </Surface>
      </div>
      {done.length ? <div className="lab-row lab-row--full"><span className="lab-label">{done.join('، ')}</span></div> : null}
    </div>
  );
}

function LedgerRowGarden() {
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <Surface>
          <LedgerRow label="بيع أو طلب" caption={['سلمى الحوراني', 'نقد']} amount={{ value: 25, direction: 'in' }} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['manage.cancelledOn'].text.replace('{date}', '')}</span>
        <Surface>
          <LedgerRow
            label="إيجار"
            caption={['حساب · معدَّلة']}
            amount={{ value: 150, direction: 'out' }}
            cancelled={{ label: 'ملغاة' }}
          />
        </Surface>
      </div>
    </div>
  );
}

function BalanceRowGarden() {
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('lab.variant.row')}</span>
        <Surface>
          <BalanceRow label="سلمى الحوراني" caption="متبقٍ على طلب" amount={15} ageDays={5} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('lab.variant.sentence')}</span>
        <Surface>
          <BalanceRow label="سلمى الحوراني" amount={15} ageDays={5} layout="sentence" />
        </Surface>
      </div>
    </div>
  );
}

function InsightCardGarden() {
  // The expandable card's toggle owns real state; the collapsed card
  // never composes its chart (q3).
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <InsightCard
          title="صافي الربح"
          note="حسب تكلفة منتجاتك"
          sentence={['صافي ربحك ', { money: 312 }, ' د']}
          lines={[{ parts: ['منها معدات بقيمة ', { money: 90 }, ' د'] }]}
          expandable="inline"
          onToggle={() => setOpen((o) => (o === 'net' ? null : 'net'))}
        >
          <ChartBars items={[{ label: 'أ', value: 2 }, { label: 'ب', value: 3 }]} />
        </InsightCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('lab.variant.navigate')}</span>
        <InsightCard
          title="الأعلى ربحاً"
          sentence={['قمة الأرباح ', { money: 400 }, ' د']}
          expandable="navigate"
          onNavigate={() => setOpen('nav')}
        />
      </div>
      {open === 'nav' ? <div className="lab-row lab-row--full"><span className="lab-label">تنقّل</span></div> : null}
    </div>
  );
}

function StatementGarden() {
  return (
    <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
      <Statement
        items={[
          {
            title: 'قائمة الدخل',
            rows: [
              { mode: 'item', label: 'المبيعات', amount: { value: 1420 } },
              { mode: 'item', label: 'المرتجعات والخصومات', amount: { value: -35 } },
              { mode: 'subtotal', label: 'صافي المبيعات', amount: { value: 1385 } },
              { mode: 'item', label: 'المصاريف', amount: { value: -1073 } },
              { mode: 'total', label: 'صافي الربح', amount: { value: 312 } },
            ],
          },
        ]}
      />
    </div>
  );
}

function ManageOptionsGarden() {
  // WeekStrip's manage header (3.9): the app's own handlers. Real day
  // state (ds-lab-live round 2): the specimen was mounted with a frozen
  // value and NO onChange, so every cell press was a deliberate no-op
  // and the gate read all seven cells inert — the day now rides real
  // state like every other specimen (lab-live: no inert presses).
  const [jumped, setJumped] = useState<string | null>(null);
  const [day, setDay] = useState('2026-11-27');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">WeekStrip · header</span>
        <WeekStrip
          className="mds-week-strip--contained"
          items={DAYS}
          value={day}
          onChange={setDay}
          header={{
            monthLabel: '11/2026',
            monthSr: 'تشرين الثاني 2026',
            isCurrentWeek: true,
            onPrev: () => setJumped('السابق'),
            onNext: () => setJumped('التالي'),
            onToday: () => setJumped('اليوم'),
            onMonthPress: () => setJumped('الشهر'),
          }}
        />
      </div>
      {jumped ? <div className="lab-row lab-row--full"><span className="lab-label">{jumped}</span></div> : null}
    </div>
  );
}

function ManageFinanceCompose() {
  // MB4: «مالية مانج» from my own components — «مشروعي الآن»'s wings
  // (the receivables, the orders), the ledger rows, the InsightCard
  // dashboard, and the Statement. What needs agent-1's phase-4 pieces
  // stays deferred («يُكمَّل بعد الدمج»). Every interactive element owns
  // REAL state (lab-live: no inert presses).
  const [tab, setTab] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [notes, setNotes] = useState(0);
  return (
    <div className="lab-compose-screen" data-ds-check="manage-compose">
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption={ar['role.owner'].text} onPress={() => setNotes((n) => n + 1)} />}
        trailing={<NotificationsButton value={3} onPress={() => setNotes((n) => n + 1)} />}
      />
      <PageHeader label={notes > 0 ? `المالية · ${notes}` : 'المالية'} />
      <InsightCard
        title="صافي الربح"
        note="حسب تكلفة منتجاتك"
        sentence={['صافي ربحك ', { money: 312 }, ' د']}
        lines={[{ parts: ['منها معدات بقيمة ', { money: 90 }, ' د'] }]}
        expandable="inline"
        onToggle={() => setExpanded((v) => !v)}
      >
        <ChartCard label={expanded ? 'مبيعات الأسبوع — موسّع' : 'مبيعات الأسبوع'} caption="مبيعات الأسبوع">
          <ChartBars items={[{ label: 'أ', value: 2 }, { label: 'ب', value: 3 }]} />
        </ChartCard>
      </InsightCard>
      <Surface label="المستحقات والالتزامات">
        <BalanceRow label="سلمى الحوراني" caption="متبقٍ على طلب" amount={15} ageDays={5} />
        <BalanceRow label="مؤسسة الخطيب" caption="التزام مورد" amount={40} ageDays={2} />
      </Surface>
      <Surface label="الحركات">
        <LedgerRow label="بيع أو طلب" caption={['سلمى · نقد']} amount={{ value: 25, direction: 'in' }} />
        <LedgerRow label="إيجار" caption={['حساب']} amount={{ value: 150, direction: 'out' }} />
      </Surface>
      <Statement
        items={[
          {
            title: 'قائمة الدخل',
            rows: [
              { mode: 'item', label: 'المبيعات', amount: { value: 1420 } },
              { mode: 'subtotal', label: 'صافي المبيعات', amount: { value: 1385 } },
              { mode: 'total', label: 'صافي الربح', amount: { value: 312 } },
            ],
          },
        ]}
      />
      <TabBar value={tab} onChange={setTab}>
        <TabBarTab label="مشروعي الآن" onPress={() => setTab(0)} selected={tab === 0} />
        <TabBarTab label="المالية" onPress={() => setTab(1)} selected={tab === 1} />
        <TabBarTab label="الطلبات" onPress={() => setTab(2)} selected={tab === 2} />
      </TabBar>
      <div className="lab-row lab-row--full">
        <StatusBadge tone="neutral" label={ar['manage.stCancelled'].text} />
        <Money value={1280} />
      </div>
      <div className="lab-row lab-row--full">
        <Button variant="secondary" size="sm" onPress={() => setNotes((n) => n + 1)}>{ar['manage.aDeliver'].text}</Button>
      </div>
    </div>
  );
}

export const manageSections: DomainSection[] = [
  { id: 'order-row', name: 'صف الطلب (مانج)', content: <OrderRowGarden /> },
  { id: 'ledger-row', name: 'صف الحركة (مانج)', content: <LedgerRowGarden /> },
  { id: 'balance-row', name: 'صف المستحق (مانج)', content: <BalanceRowGarden /> },
  { id: 'insight-card', name: 'بطاقة المؤشر (مانج)', content: <InsightCardGarden /> },
  { id: 'statement', name: 'قائمة الدخل (مانج)', content: <StatementGarden /> },
  { id: 'manage-options', name: 'خيارات مانج (3.9)', content: <ManageOptionsGarden /> },
  { id: 'manage-compose', name: 'تركيب مالية مانج', content: <ManageFinanceCompose /> },
];
