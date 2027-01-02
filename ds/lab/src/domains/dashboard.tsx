/**
 * dashboard.tsx — لوحة المؤشرات 2.0 (micro-final/4-dashboard، القرار 87؛
 * الصور D01–D06؛ ROUND-FIX §9 د4): عيّنة واحدة ترسم اللوحة المعتمدة كلها
 * من مكوّنات المكتبة وحدها — ContextBar وSegmentedControl وHeroSurface
 * (بطاقة الربح) وNeedsYou (الصفوف بالنقاط) وChartQuad وChartBars (بطاقة المحور برأسها)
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
  AmountVisibilityProvider, ArrowNextIcon, AskButton, ChartBars, ChartQuad, ChartRing, ChartTanks, ContextBar,
  DeltaDownIcon, DeltaUpIcon, EmptyState, HeroSurface, IconButton, Money, NeedsYou, ObjectRow, SegmentedControl, Surface,
  Button, ChartIcon,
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

/** مفتاح العنصر يُبنى بلا نص حرفي `id:` (فحص ds-registry يقرأ كل `id: '…'` في المختبر صفحةً). */
const quadItem = (item: Omit<ChartQuadItem, 'id'> & { key: string }): ChartQuadItem => ({ ...item, id: `quad-${item.key}` });
const quadMoney = (values: [number | null, number | null, number | null, number | null], center: number): ChartQuadProps => ({
  title: 'مالك',
  center: { label: 'معك الآن', value: center, text: text(center), unit: 'د' },
  items: ([
    ['due', 'لك', 'brand-logo'],
    ['owe', 'عليك', 'brand-signal'],
    ['daily', 'مصروف يومي', 'on-anchor-secondary'],
    ['average', 'معدل الطلب', 'brand-data'],
  ] as Array<[string, string, string]>).map(([key, name, tone], i) => quadItem({ key, name, value: values[i], text: text(values[i]), unit: 'د', color: color(tone) })) as ChartQuadItemTuple,
});
const quadOrders: ChartQuadProps = {
  title: 'طلباتك هذا الشهر',
  center: { label: 'المجموع', value: 25, text: '25' },
  items: ([
    /* البند 30 (3-22): كلمات الأرباع وألوانها كما في لوحة المؤشرات
       المعتمدة (قادمة/متأخرة/بانتظار الدفع/مكتملة) — لا «قيد التنفيذ»
       ولا «جاهزة». */
    ['incoming', 'قادمة', 4, 'brand-logo'],
    ['late', 'متأخرة', 1, 'brand-signal'],
    ['awaiting', 'بانتظار الدفع', 3, 'brand-data'],
    ['completed', 'مكتملة', 17, 'on-anchor-secondary'],
  ] as Array<[string, string, number, string]>).map(([key, name, value, tone]) => quadItem({ key, name, value, text: String(value), color: color(tone) })) as ChartQuadItemTuple,
};

type ChartQuadProps = {
  title: string;
  center: ChartQuadCenter;
  items: ChartQuadItemTuple;
};
type ChartQuadItemTuple = [ChartQuadItem, ChartQuadItem, ChartQuadItem, ChartQuadItem];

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
      equal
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

function BarsCard({ hidden }: { hidden: boolean }) {
  return (
    <ChartBars
      title="مبيعات آخر 7 أيام"
      total={<Money value="816" size="lg" whole />}
      change={hidden ? undefined : <><DeltaUpIcon size={14} />12%</>}
      note={hidden ? undefined : (
        <>
          <Money value="117" whole /> في اليوم
        </>
      )}
      items={DAYS}
      previous={PREVIOUS}
      axis
      hidden={hidden}
    />
  );
}

function Details({ press }: { press: (label: string) => void }) {
  return (
    <Surface density="list">
      <h2 className="mds-chart-kit-title">التفاصيل</h2>
      {['قائمة الدخل', 'الأعلى مبيعاً', 'الأعلى ربحاً', 'المركز المالي'].map((label) => (
        <ObjectRow key={label} label={label} density="tight" onPress={() => press(label)} />
      ))}
    </Surface>
  );
}

/** D01 (وD06 على 320): اللوحة كاملة؛ العين تخفي المبالغ فتصير D02. */
function DashboardFull({ loss = false, pressed = false }: { loss?: boolean; pressed?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [log, press] = usePressLog();
  const money = (v: string, suffix: string) => <><Money value={v} whole /> {suffix}</>;
  const needs = (loss
    ? [
        ['lost', 'خسرت هذا الشهر', money('85', 'والمصاريف هي السبب'), true],
        ['payment', 'دفعة عليك بعد يومين', money('160', 'لمورّد القماش'), false],
        ['unpaid', '3 طلبات سُلّمت ولم تُدفع', money('210', 'بانتظار التحصيل'), false],
      ]
    : [
        ['payment', 'دفعة عليك بعد يومين', money('160', 'لمورّد القماش'), false],
        ['unpaid', '3 طلبات سُلّمت ولم تُدفع', money('210', 'بانتظار التحصيل'), false],
        ['delivery', hidden ? 'التوصيل زاد' : 'التوصيل زاد 45%', 'أكثر بند ارتفع هذا الشهر', false],
      ]) as Array<[string, string, ReactNode, boolean]>;
  return (
    <Phone hidden={hidden} name={loss ? 'loss' : pressed ? 'pressed' : 'full'}>
      <TopBar press={press} />
      <Period />
      <HeroSurface
        label={loss ? 'خسارتك هذا الشهر' : 'صافي ربحك هذا الشهر'}
        value={loss ? '85' : '250'}
        trailing="د"
        direction={hidden ? undefined : loss ? <span>مصاريفك أكبر من مبيعاتك</span> : (
          <>
            <span>أعلى من الشهر الماضي بـ </span>
            <Money size="inherit" value="60" whole />
          </>
        )}
        split={{
          in: { value: loss ? '610' : '890', whole: true, change: loss ? <><DeltaDownIcon size={14} />19%</> : <><DeltaUpIcon size={14} />17%</> },
          out: { value: loss ? '695' : '640', whole: true, change: loss ? <><DeltaUpIcon size={14} />22%</> : <><DeltaDownIcon size={14} />12%</> },
        }}
        draft={loss ? LOSS_NOW : PROFIT_NOW}
        trend={{ previous: loss ? LOSS_PREVIOUS : PROFIT_PREVIOUS, label: 'الشهر الماضي' }}
        start="1 آذار"
        onChange={(visible) => setHidden(!visible)}
      />
      <NeedsYou
        dots
        label="يحتاج انتباهك"
        items={needs.map(([key, sentence, reason, urgent]) => ({
          id: `need-${key}`,
          sentence,
          reason,
          urgent,
          action: { label: 'فتح', onPress: () => press(sentence) },
          onPress: () => press(sentence),
        }))}
      />
      <ChartQuad {...quadMoney([210, 160, 43, 45], 1240)} hidden={hidden} />
      <BarsCard hidden={hidden} />
      <ChartQuad {...quadOrders} />
      <ChartRing title="أين يذهب مالك" center={ringCenter} items={ringItems(true)} defaultSelectedId={pressed ? 'ring-1' : undefined} onSelectItem={(id) => press(`بند ${id ?? ''}`)} hidden={hidden} />
      <ChartTanks title="إنجازك هذا الشهر" items={tankItems().map((item) => (item.id === 'tank-2' || item.id === 'tank-3' ? { ...item, hidden } : item))} defaultSelectedId={pressed ? 'tank-0' : undefined} onSelectItem={(id) => press(`إنجاز ${id ?? ''}`)} />
      <Details press={press} />
      <PressLog text={log} />
    </Phone>
  );
}

/** D04: مشروع جديد بلا حركات — بطاقة الفراغ الموسّطة (EmptyState align="center"،
 *  البند 331: الأيقونة العارية الرمادية والجملة والزر في الوسط، والبطاقة نفسها
 *  بحشوة 28 و24 واستدارة 20 بلا حد)، ثم مربعات الأصفار. */
function DashboardEmpty() {
  const [log, press] = usePressLog();
  return (
    <Phone name="empty">
      <TopBar press={press} />
      <EmptyState
        align="center"
        label="سجّل أول عملية بيع، وستظهر مؤشراتك هنا"
        icon={<ChartIcon />}
        trailing={<Button onClick={() => press('سجّل بيعاً')}>سجّل بيعاً</Button>}
      />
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
