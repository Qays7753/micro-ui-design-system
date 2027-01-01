/**
 * dashboard.tsx — لوحة المؤشرات 2.0 (micro-final/4-dashboard، القرار 87؛
 * الصور D01–D06؛ ROUND-FIX §9 د4): عيّنة واحدة ترسم اللوحة المعتمدة كلها
 * من مكوّنات المكتبة وحدها — ContextBar وSegmentedControl وHeroSurface
 * (بطاقة الربح) وNeedsYou (الصفوف بالنقاط) وChartQuad وChartCard+ChartBars
 * (المحور) وChartRing وChartTanks وSurface+ObjectRow.
 *
 * الصفوف: D01 اللوحة كاملة (العين تخفي المبالغ فتصير D02)، D03 شهر فيه
 * خسارة، D04 مشروع جديد (EmptyState ثم مربعات الأصفار)، D05 بعد الضغط
 * (بند في الحلقة وإنجاز في الخزانات؛ ويوم الأعمدة باللمس). وD06 هاتف 320
 * هي D01 نفسها على عرض 320 (المقاسات تتبع عرض البطاقة من قواعد المكتبة).
 * الأرقام والكلمات من الصور حرفياً؛ التنسيق en-US بلا كسور.
 */
import { useState, type ReactNode } from 'react';
import {
  AmountVisibilityProvider, ArrowNextIcon, AskButton, ChartBars, ChartCard, ChartQuad, ChartRing, ChartTanks, ContextBar,
  DeltaDownIcon, DeltaUpIcon, EmptyState, HeroSurface, IconButton, Money, NeedsYou, ObjectRow, SegmentedControl, Surface,
  Button, t,
} from '@micro/ds';
import type { ChartQuadCenter, ChartQuadItem, ChartRingCenter, ChartRingItem, ChartTanksItem } from '@micro/ds';
import type { DomainSection } from './index';
import { usePressLog, PressLog } from '../press-log';

/* مسارا خط الربح في D01 (أربعة عشر يوماً والربح المتراكم من الصفر) —
   نفس مسار صفّي hero-profit في صفحة البطل. */
const PROFIT_NOW = [43.4, 38, 46.9, 55.3, 53.5, 63.1, 70.8, 69.6, 79.5, 88.2, 94.7, 93.5, 104.6, 111.5, 118];
const PROFIT_PREVIOUS = [46.3, 46.3, 45.1, 52.3, 57.7, 56.5, 64.3, 69, 67.8, 74.4, 78.6, 85.2, 88.5, 94.1, 100.1];
const LOSS_NOW = [0, 14, 30, 22, 41, 35, 20, 28, 6, -12, -4, -30, -52, -61, -85];
const LOSS_PREVIOUS = [0, 10, 6, 30, 48, 44, 70, 86, 82, 104, 118, 140, 151, 170, 190];

const text = (v: number | null) => (v === null ? '' : v.toLocaleString('en-US').replace('-', '−'));
const color = (name: string) => `var(--mds-color-${name})`;

const quadMoney = (values: [number | null, number | null, number | null, number | null], center: number): ChartQuadProps => ({
  title: 'مالك',
  center: { label: 'معك الآن', value: center, text: text(center), unit: 'د' },
  items: [
    { id: 'due', name: 'لك', value: values[0], text: text(values[0]), unit: 'د', color: color('brand-logo') },
    { id: 'owe', name: 'عليك', value: values[1], text: text(values[1]), unit: 'د', color: color('brand-signal') },
    { id: 'daily', name: 'مصروف يومي', value: values[2], text: text(values[2]), unit: 'د', color: color('on-anchor-secondary') },
    { id: 'average', name: 'معدل الطلب', value: values[3], text: text(values[3]), unit: 'د', color: color('brand-data') },
  ],
});
const quadOrders: ChartQuadProps = {
  title: 'طلباتك هذا الشهر',
  center: { label: 'المجموع', value: 25, text: '25' },
  items: [
    { id: 'running', name: 'قيد التنفيذ', value: 4, text: '4', color: color('brand-logo') },
    { id: 'ready', name: 'جاهزة', value: 1, text: '1', color: color('brand-signal') },
    { id: 'waiting', name: 'بانتظار الدفع', value: 3, text: '3', color: color('brand-signal') },
    { id: 'done', name: 'مكتملة', value: 17, text: '17', color: color('on-anchor-secondary') },
  ],
};

type ChartQuadProps = {
  title: string;
  center: ChartQuadCenter;
  items: [ChartQuadItem, ChartQuadItem, ChartQuadItem, ChartQuadItem];
};

const ringItems = (withChange: boolean): ChartRingItem[] => {
  const names = ['مواد', 'توصيل', 'أجور', 'إيجار', 'غير ذلك'];
  const colors = ['brand-anchor', 'brand-signal', 'brand-data', 'on-anchor-secondary', 'surface-edge'];
  const values = [288, 128, 96, 64, 64];
  const shares = ['45%', '20%', '15%', '10%', '10%'];
  return names.map((name, i) => {
    const item: ChartRingItem = {
      id: `ring-${i}`, name, value: values[i], text: text(values[i]), unit: 'د', shareText: shares[i], color: color(colors[i]),
    };
    if (withChange && i === 1) item.change = { text: '45%', direction: 'up', label: 'زاد 45%' };
    return item;
  });
};
const ringCenter: ChartRingCenter = { label: 'خرج الشهر', value: 640, text: '640', unit: 'د' };

const tankItems = (): ChartTanksItem[] => {
  const names = ['التسليم', 'بالموعد', 'السداد', 'التحصيل'];
  const details = ['20 من 25 طلباً', '15 من 20 طلباً', '345 من 505 د', '390 من 600 د'];
  const values = [80, 75, 68, 65];
  return names.map((name, i) => {
    const item: ChartTanksItem = { id: `tank-${i}`, name, value: values[i], text: `${values[i]}%`, detail: details[i] };
    if (i === 3) {
      item.color = color('brand-signal');
      item.edgeColor = color('brand-signal-text');
    }
    return item;
  });
};

const DAYS = [
  { label: 'السبت', shortLabel: 'سبت', value: 85 },
  { label: 'الأحد', shortLabel: 'أحد', value: 120 },
  { label: 'الإثنين', shortLabel: 'إثنين', value: 64 },
  { label: 'الثلاثاء', shortLabel: 'ثلاثاء', value: 142 },
  { label: 'الأربعاء', shortLabel: 'أربعاء', value: 98 },
  { label: 'الخميس', shortLabel: 'خميس', value: 176 },
  { label: 'اليوم', shortLabel: 'اليوم', value: 131 },
];
const PREVIOUS = [92, 88, 104, 96, 120, 130, 98];

/** عمود الهاتف: خلفية الصفحة وحشوتها (12 و16) والبطاقات بمسافة 12. */
function Phone({ children, hidden = false, name }: { children: ReactNode; hidden?: boolean; name: string }) {
  return (
    <div className="lab-dashboard" data-ds-check={`dashboard-${name}`}>
      <AmountVisibilityProvider hidden={hidden}>{children}</AmountVisibilityProvider>
    </div>
  );
}

function TopBar({ press }: { press: (label: string) => void }) {
  return (
    <ContextBar
      variant="sub"
      label="لوحة المؤشرات"
      leading={<IconButton label="رجوع" onPress={() => press('رجوع')}><ArrowNextIcon /></IconButton>}
      trailing={<AskButton onPress={() => press('اسأل مايكرو')} />}
    />
  );
}

function Period() {
  const [period, setPeriod] = useState('month');
  return (
    <SegmentedControl
      label="الفترة"
      value={period}
      onChange={setPeriod}
      leading={[
        { value: 'week', label: 'الأسبوع' },
        { value: 'month', label: 'الشهر' },
        { value: 'year', label: 'السنة' },
      ]}
    />
  );
}

function BarsCard({ hidden, onPressDay }: { hidden: boolean; onPressDay: (label: string) => void }) {
  return (
    <ChartCard
      label="مبيعات آخر 7 أيام"
      total={<Money value="816" size="lg" whole unit={t('money.unit')} />}
      change={hidden ? undefined : <><DeltaUpIcon size={14} />12%</>}
      note={hidden ? undefined : <>117 {t('money.unit')} في اليوم</>}
    >
      <ChartBars items={DAYS} previous={PREVIOUS} axis onSelect={onPressDay} />
    </ChartCard>
  );
}

function Details({ press }: { press: (label: string) => void }) {
  return (
    <Surface density="list">
      <h2 className="mds-chart-kit-title">التفاصيل</h2>
      {['قائمة الدخل', 'الأعلى مبيعاً', 'الأعلى ربحاً', 'المركز المالي'].map((label) => (
        <ObjectRow key={label} label={label} onPress={() => press(label)} />
      ))}
    </Surface>
  );
}

/** D01 (وD06 على 320): اللوحة كاملة؛ العين تخفي المبالغ فتصير D02. */
function DashboardFull({ loss = false, pressed = false }: { loss?: boolean; pressed?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [log, press] = usePressLog();
  const money = (v: string, suffix: string) => <><Money value={v} whole unit={t('money.unit')} /> {suffix}</>;
  const needs = loss
    ? [
        { id: 'lost', sentence: 'خسرت هذا الشهر', reason: money('85', 'والمصاريف هي السبب') },
        { id: 'payment', sentence: 'دفعة عليك بعد يومين', reason: money('160', 'لمورّد القماش') },
        { id: 'unpaid', sentence: '3 طلبات سُلّمت ولم تُدفع', reason: money('210', 'بانتظار التحصيل') },
      ]
    : [
        { id: 'payment', sentence: 'دفعة عليك بعد يومين', reason: money('160', 'لمورّد القماش') },
        { id: 'unpaid', sentence: '3 طلبات سُلّمت ولم تُدفع', reason: money('210', 'بانتظار التحصيل') },
        { id: 'delivery', sentence: hidden ? 'التوصيل زاد' : 'التوصيل زاد 45%', reason: 'أكثر بند ارتفع هذا الشهر' },
      ];
  return (
    <Phone hidden={hidden} name={loss ? 'loss' : pressed ? 'pressed' : 'full'}>
      <TopBar press={press} />
      <Period />
      <HeroSurface
        label={loss ? 'خسارتك هذا الشهر' : 'صافي ربحك هذا الشهر'}
        value={loss ? '85' : '250'}
        trailing={t('money.unit')}
        direction={hidden ? undefined : loss ? <span>مصاريفك أكبر من مبيعاتك</span> : (
          <>
            <span>أعلى من الشهر الماضي بـ </span>
            <Money size="inherit" value="60" whole />
          </>
        )}
        split={{
          in: { value: loss ? '610' : '890', whole: true, change: <>{loss ? <DeltaDownIcon size={14} />19% : <><DeltaUpIcon size={14} />17%</>}</> },
          out: { value: loss ? '695' : '640', whole: true, change: <>{loss ? <DeltaUpIcon size={14} />22% : <><DeltaDownIcon size={14} />12%</>}</> },
        }}
        draft={loss ? LOSS_NOW : PROFIT_NOW}
        trend={{ previous: loss ? LOSS_PREVIOUS : PROFIT_PREVIOUS, label: 'الشهر الماضي' }}
        start="1 آذار"
        onChange={setHidden}
      />
      <NeedsYou
        dots
        label="يحتاج انتباهك"
        items={needs.map((row) => ({ ...row, action: { label: 'فتح', onPress: () => press(row.sentence) }, onPress: () => press(row.sentence) }))}
      />
      <ChartQuad {...quadMoney([210, 160, 43, 45], 1240)} />
      <BarsCard hidden={hidden} onPressDay={(label) => press(`يوم ${label}`)} />
      <ChartQuad {...quadOrders} />
      <ChartRing title="أين يذهب مالك" center={ringCenter} items={ringItems(true)} defaultSelectedId={pressed ? 'ring-1' : undefined} onSelectItem={(id) => press(`بند ${id ?? ''}`)} />
      <ChartTanks title="إنجازك هذا الشهر" items={tankItems()} defaultSelectedId={pressed ? 'tank-3' : undefined} onSelectItem={(id) => press(`إنجاز ${id ?? ''}`)} />
      <Details press={press} />
      <PressLog text={log} />
    </Phone>
  );
}

/** D04: مشروع جديد بلا حركات — الجملة وزرها، ثم مربعات الأصفار. */
function DashboardEmpty() {
  const [log, press] = usePressLog();
  return (
    <Phone name="empty">
      <TopBar press={press} />
      <Surface>
        <EmptyState
          heading="سجّل أول عملية بيع، وستظهر مؤشراتك هنا"
          trailing={<Button variant="secondary" onClick={() => press('سجّل بيعاً')}>سجّل بيعاً</Button>}
        />
      </Surface>
      <ChartQuad {...quadMoney([0, 0, 0, 0], 300)} />
      <PressLog text={log} />
    </Phone>
  );
}

export const dashboardSections: DomainSection[] = [
  {
    id: 'dashboard-2',
    name: 'لوحة المؤشرات 2.0 (D01–D06)',
    content: (
      <div>
        <div className="lab-row lab-row--full" data-ds-check="dashboard-full">
          <span className="lab-label">D01 اللوحة كاملة من المكتبة وحدها — العين تخفي المبالغ (D02)؛ وعلى عرض 320 هي D06</span>
          <DashboardFull />
        </div>
        <div className="lab-row lab-row--full" data-ds-check="dashboard-loss">
          <span className="lab-label">D03 شهر فيه خسارة</span>
          <DashboardFull loss />
        </div>
        <div className="lab-row lab-row--full" data-ds-check="dashboard-empty">
          <span className="lab-label">D04 مشروع جديد بلا حركات</span>
          <DashboardEmpty />
        </div>
        <div className="lab-row lab-row--full" data-ds-check="dashboard-pressed">
          <span className="lab-label">D05 بعد الضغط: بند في الحلقة وإنجاز في الخزانات (ويوم الأعمدة باللمس)</span>
          <DashboardFull pressed />
        </div>
      </div>
    ),
  },
];
