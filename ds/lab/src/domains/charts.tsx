/**
 * charts.tsx — the B7 charts wing of the domains lab (plan B). Every
 * example owns real state (the scrub demos through the gates; the
 * presses toggle real state). Sections: the six chart components +
 * the charts compose page (§8.8).
 *
 * The «جدول» toggle of §8.0 needs DataTable (an agent-1 phase-4
 * piece) — «يُكمَّل بعد الدمج» (REPORT-B). Disclosure (§8.8's
 * «توزيع الخارج») is likewise absent: the stacked chart rides a
 * plain Surface in the compose.
 */
import { useState } from 'react';
import {
  AmountVisibilityProvider, AskAnswer, ChartBalance, ChartBars, ChartCard, ChartCompare, ChartLine, ChartQuad, ChartRing, ChartRanked, ChartStacked, ChartTanks,
  ContextBar, HeroSurface, Metric, MetricSmall, Money, NotificationsButton, ProjectSwitcher,
  Surface, Tile,
  ar, t,
} from '@micro/ds';
import type { DomainSection } from './index';
import { usePressLog, PressLog } from '../press-log';
import type { ChartQuadCenter, ChartQuadItem, ChartRingCenter, ChartRingItem, ChartTanksItem } from '@micro/ds';

const DAYS = [
  { label: '23/11', value: 120 },
  { label: '24/11', value: 200 },
  { label: '25/11', value: 90 },
  { label: '26/11', value: 310 },
  { label: '27/11', value: 260 },
  { label: '28/11', value: 180 },
  { label: '29/11', value: 240 },
];

const NET_WEEKS = [
  { label: 'أ 20', value: 40 },
  { label: 'أ 21', value: 85 },
  { label: 'أ 22', value: -35 },
  { label: 'أ 23', value: 60 },
  { label: 'أ 24', value: 95 },
  { label: 'أ 25', value: 70 },
];

const INCOMPLETE_DAYS = [
  { label: '23/11', value: 120 },
  { label: '24/11', value: 200 },
  { label: '25/11', value: 90, incomplete: true },
  { label: '26/11', value: 310 },
  { label: '27/11', value: 260 },
  { label: '28/11', value: 180 },
  { label: '29/11', value: 240 },
];

/* البند 34 (قرار المالك 2027-01-02): «الأكثر مبيعاً» منتجات لا زبائن —
   منتجات بذرة المحاكي نفسها بأسعارها وكمياتها الحقيقية من طلباتها. */
const TOP5 = [
  { label: 'توزيعة عصاريات وصباريات', value: 600, caption: '300 قطعة' },
  { label: 'توزيعة عرس — عصاريات وشموع', value: 450, caption: '200 قطعة' },
  { label: 'توزيعة مطبوعة UV DTF — عصارية', value: 375, caption: '150 قطعة' },
  { label: 'شمعة معطرة — قارورة كونكريت', value: 375, caption: '150 قطعة' },
  { label: 'استيكر مخصص — شعار الزبون', value: 225, caption: '150 قطعة' },
];

/* 79/ف21: سبعة عملاء (بقية عدد > 0) يُظهرون رابط «عرض الكل» —
   الرابط النصي بلا خط تحت النص وبلون brand-text وحده (R2 §6). */
/* 79/ف21: سبعة منتجات (بقية عدد > 0) تُظهر رابط «عرض الكل» — الرابط
   النصي بلا خط تحت النص وبلون brand-text وحده (R2 §6). */
const TOP7 = [
  ...TOP5,
  { label: 'صبارية — عبوة كونكريت', value: 90, caption: '45 قطعة' },
  { label: 'صبار صغير — عبوة كونكريت', value: 36, caption: '24 قطعة' },
];

const YEAR = Array.from({ length: 12 }, (_, i) => ({
  /* A real chronological year ending at the current month (12/2026):
     i=0 → 1/2026 (the oldest, on the LEFT) … i=11 → 12/2026 (the latest,
     on the right — 4-dashboard §3: time runs left to right).
     The old generator ran 12/2026→1/2026, an impossible chronology. */
  label: `${i + 1}/2026`,
  value: 900 + i * 120 + (i % 3) * 40,
}));

const MONTH_OUT = [
  { label: 'مواد', value: 180, percent: 60 },
  { label: 'توصيل', value: 75, percent: 25 },
  { label: 'أخرى', value: 45, percent: 15 },
];

const TWO_WEEKS = [
  { label: 'أحد', value: 120, previous: 90 },
  { label: 'اثنين', value: 200, previous: 180 },
  { label: 'ثلاثاء', value: 90, previous: 110 },
  { label: 'أربعاء', value: 310, previous: 260 },
  { label: 'خميس', value: 260, previous: 240 },
  { label: 'جمعة', value: 180, previous: 160 },
  { label: 'سبت', value: 240, previous: 210 },
];

/* MICRO-R8 (الدفعة 1): ربح الشهور حتى آب — العمود الذي يجيب سؤال
   «أحسن شهر» يأخذ `best`. */
const MONTHS_PROFIT = [
  { label: 'كانون الثاني', value: 210 },
  { label: 'شباط', value: 320 },
  { label: 'آذار', value: 280 },
  { label: 'نيسان', value: 450 },
  { label: 'أيار', value: 390 },
  { label: 'حزيران', value: 520 },
  { label: 'تموز', value: 480 },
  { label: 'آب', value: 615 },
];

function ChartCardGarden() {
  return (
    <div>
      <p className="lab-note">قديم، بديله Surface وعنوان الرسم من الرسم نفسه (label على ChartBars وChartStacked وChartRanked) — بانتظار قرار المالك بالحذف (القسم 5).</p>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <ChartCard label={<>مبيعات ثلاثة أيام: <Money value="700" /></>} caption="مبيعات الأيام">
          <ChartBars items={DAYS.slice(0, 3)} />
        </ChartCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <ChartCard label="مبيعات الأسبوع" caption="مبيعات الأسبوع" state="loading">
          <ChartBars items={DAYS} />
        </ChartCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <ChartCard label="مبيعات الأسبوع" caption="مبيعات الأسبوع" state="empty">
          <ChartBars items={DAYS} />
        </ChartCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">أقل من نقطتين (§8.0)</span>
        <ChartCard label={<>مبلغ وحيد: <Money value="640" /></>} caption="المبلغ">
          <MetricSmall label="المبلغ" value="640" trailing="د" />
        </ChartCard>
      </div>
    </div>
  );
}

function ChartBarsGarden() {
  // البند 256 (أزرار «اسأل عن هذا» بلا فعل) صار في عيّنة ChartCard وحدها:
  // عناوين هذه العيّنة من الرسم نفسه (label) بلا زر سؤال.
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        {/* R4/2 (ROUND-FIX ب5): العنوان هو الجواب ومكانه فوق الرسم من
            المكوّن نفسه (label) — يلتف بقدر ما يحتاج ولا يُقصّ؛ وبطاقة
            Surface حولهما. */}
        <Surface>
          <ChartBars label={<>مبيعات الأسبوع: <Money value="1,400" />، أعلى يوم الخميس</>} items={DAYS} />
        </Surface>
      </div>
      {/* البند 92 (المالك 2027-01-02): مشاهدات الإعلان — الأعداد بلا
          «د» (رمز count)، والشارة عند الطرفين داخل الشاشة. */}
      <div className="lab-row lab-row--full"><span className="lab-label">مشاهدات الإعلان، آخر 7 أيام</span>
        <Surface>
          <ChartBars
            label="مشاهدات الإعلان، آخر 7 أيام"
            items={[
              { label: 'سبت', value: 85 },
              { label: 'أحد', value: 120 },
              { label: 'إثنين', value: 64 },
              { label: 'ثلاثاء', value: 142 },
              { label: 'أربعاء', value: 96 },
              { label: 'خميس', value: 188 },
              { label: 'الجمعة', value: 121 },
            ]}
            count
          />
        </Surface>
      </div>
      {/* لوحة المؤشرات §1.2 البند 5: التسمية القصيرة تحت المحور حين لا
          يتسع الاسم الكامل — 12 خانة شهر، «11» قصيرة و«11/2026» كاملة
          لقارئ الشاشة ولشارة اللمس (المس أي عمود). */}
      <div className="lab-row lab-row--full" data-ds-check="chart-bars-short"><span className="lab-label">التسمية القصيرة تحت المحور (لوحة المؤشرات)</span>
        <Surface>
          <ChartBars
            label={<>ربح 12 شهراً: <Money value="1,900" /></>}
            items={Array.from({ length: 12 }, (_, i) => ({
              label: `${i + 1}/2026`,
              shortLabel: String(i + 1),
              value: 40 + i * 12 + (i % 3) * 8,
            }))}
            latest={11}
          />
        </Surface>
      </div>
      {/* لوحة المؤشرات §4.4 (ROUND-FIX ب4): عمود الفترة الماضية خلف عمود
          اليوم (26 بـsurface-edge خلف 14)، ومحور بثلاثة خطوط وأرقامه في
          عمود عند النهاية — الأعلى مدوّر فوق أطول عمود. */}
      <div className="lab-row lab-row--full"><span className="lab-label">الأسبوع الماضي والمحور (لوحة المؤشرات §4.4)</span>
        <Surface>
          <ChartBars
            label={<>مبيعات آخر 7 أيام: <Money value="816" /></>}
            items={[
              { label: 'سبت', value: 85 },
              { label: 'أحد', value: 120 },
              { label: 'إثنين', value: 64 },
              { label: 'ثلاثاء', value: 142 },
              { label: 'أربعاء', value: 98 },
              { label: 'خميس', value: 176 },
              { label: 'اليوم', value: 131 },
            ]}
            previous={[92, 88, 104, 96, 120, 130, 98]}
            axis
          />
        </Surface>
      </div>
      {/* MICRO-R8 (الدفعة 1): العمود الذي يجيب السؤال («أحسن شهر») بلون
          brand-anchor — والباقي بلون السلسلة. */}
      <div className="lab-row lab-row--full" data-ds-check="chart-bars-best"><span className="lab-label">MICRO-R8: العمود الذي يجيب السؤال (أحسن شهر)</span>
        <Surface>
          <ChartBars label={<>أحسن شهر ربحاً: آب <Money value="615" /></>} items={MONTHS_PROFIT} best={7} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['lab.h.chartNegative'].text}</span>
        <Surface>
          <ChartBars label="صافي 6 أسابيع: أسبوع خاسر واحد" items={NET_WEEKS} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['chart.incomplete'].text}</span>
        <Surface>
          <ChartBars label="مبيعات الأسبوع (بيانات 25/11 غير مكتملة)" items={INCOMPLETE_DAYS} />
        </Surface>
      </div>
    </div>
  );
}

function ChartRankedGarden() {
  // البند 256: «اسأل عن هذا» و«الكل» في الرسوم المرتبة كانت بلا فعل.
  const [log, press] = usePressLog();
  return (
    <div className="lab-row lab-row--full" data-ds-check="chart-ranked-all"><span className="lab-label">{t('state.normal')}</span>
      <Surface>
        <ChartRanked label="الأكثر مبيعاً هذا الشهر" items={TOP5} onPress={() => press('الكل')} />
      </Surface>
      <Surface>
        <ChartRanked label="الأكثر مبيعاً هذا الشهر" items={TOP7} onPress={() => press('الكل')} />
      </Surface>
      <PressLog text={log} />
    </div>
  );
}

/* البند 92 (المالك 2027-01-02): ChartLine عاد للمكتبة (الدفعة ج من
   لوحة الإدارة): مشاهدات الإعلان — الأعداد بلا «د» برمز count،
   والشارة داخل الشاشة عند الطرفين، والقيمة غير المعروفة تقطع الخط. */
function ChartLineGarden() {
  const [log, press] = usePressLog();
  const VIEWS = Array.from({ length: 30 }, (_, i) => ({
    label: `${i + 1}/12/2026`,
    value: Math.round(24 + i * 1.2 + 11 * Math.sin(i * 1.7)),
  }));
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">مشاهدات الإعلان، آخر 30 يوماً</span>
        <ChartCard label="مشاهدات الإعلان، آخر 30 يوماً" onPress={() => press('اسأل عن هذا')}>
          <ChartLine items={VIEWS} count />
        </ChartCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <ChartCard label={<>حركة سنة: من <Money value="900" /> إلى أعلى، صاعدة غالبًا</>} caption="حركة السنة" onPress={() => press('اسأل عن هذا')}>
          <ChartLine items={YEAR} />
        </ChartCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">قيمة غير معروفة</span>
        <ChartCard label="مشاهدات الإعلان، آخر 30 يوماً" onPress={() => press('اسأل عن هذا')}>
          <ChartLine items={VIEWS.map((d, i) => (i >= 12 && i <= 15 ? { ...d, value: null } : d))} count />
        </ChartCard>
      </div>
      <div className="lab-row lab-row--full" role="status"><PressLog text={log} /></div>
    </div>
  );
}

function ChartStackedGarden() {
  return (
    <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
      <Surface>
        <ChartStacked label="خارج الشهر: المواد 60% والتوصيل 25%" items={MONTH_OUT} />
      </Surface>
    </div>
  );
}

function ChartCompareGarden() {
  const [log, press] = usePressLog();
  return (
    <div className="lab-row lab-row--full">
      <p className="lab-note">قديم — ينتظر قرار المالك بالحذف (القسم 5 من ROUND-FIX): لا يُستعمل في شاشة معتمدة الآن ولا في مكان جديد.</p><span className="lab-label">{t('state.normal')}</span>
      <ChartCard label="هذا الأسبوع أعلى من الماضي في 6 من 7 أيام" caption="مقارنة الأسبوعين" onPress={() => press('اسأل عن هذا')}>
        <ChartCompare items={TWO_WEEKS} />
      </ChartCard>
      <PressLog text={log} />
    </div>
  );
}

/* ── ChartQuad (لوحة المؤشرات 2.0 §4.3 — القرار 87، والقرار 91) ── حالات العرض
   التجريبي نفسها بالبيانات نفسها حرفياً (ua/p1/v1): بطاقة حية يقلب
   زرها بين مجموعات الأرقام الثلاث (u)، وإحدى عشرة بطاقة حالة.
   التنسيق كما في النموذج (Ll): en-US بلا كسور، والسالب بإشارة −،
   والوسط بلا إشارة أبداً (النص بلا إشارة — «ينقصك» تحمل المعنى). */
const quadText = (v: number | null): string =>
  v === null ? '' : v.toLocaleString('en-US').replace('-', '−');

const quadColor = (name: string) => (name.startsWith('role-') ? `var(--mds-${name})` : `var(--mds-color-${name})`);

const QUAD_NAMES_MONEY = ['لك', 'عليك', 'مصروف يومي', 'الطلب الواحد'];
/* chart-quad-colors (R4، ج4): «لك» أخضر role.money-in و«عليك» بترولي
   role.money-out دائماً، وألوان اللوجو لكل شيء آخر. */
const QUAD_COLORS_MONEY = ['role-money-in', 'role-money-out', 'on-anchor-secondary', 'brand-data'];
const QUAD_NAMES_ORDERS = ['قادمة', 'متأخرة', 'بانتظار الدفع', 'مكتملة'];
const QUAD_COLORS_ORDERS = ['brand-logo', 'brand-signal', 'brand-data', 'on-anchor-secondary'];

function quadMoneyProps(items: Array<number | null>, center: number | null, label = 'الرصيد المتاح') {
  return {
    title: 'مالك',
    center: { label, value: center, text: quadText(center === null ? null : Math.abs(center)), unit: 'د' } as ChartQuadCenter,
    items: quadItems(QUAD_NAMES_MONEY, QUAD_COLORS_MONEY, items, 'د'),
  };
}

function quadOrdersProps(items: Array<number | null>, total: number) {
  return {
    title: 'طلباتك هذا الشهر',
    center: { label: 'المجموع', value: total, text: quadText(total) } as ChartQuadCenter,
    items: quadItems(QUAD_NAMES_ORDERS, QUAD_COLORS_ORDERS, items),
  };
}

/* الأربعة دائماً (عقد §2.4: tuple مرتب — أعلى اليمين فأعلى اليسار
   فأسفل اليمين فأسفل اليسار) — والوحدة للمبالغ وحدها لا للأعداد. */
function quadItems(
  names: string[],
  colors: string[],
  items: Array<number | null>,
  unit?: string,
): [ChartQuadItem, ChartQuadItem, ChartQuadItem, ChartQuadItem] {
  return names.map((name, i) => {
    const item: ChartQuadItem = {
      id: String(i),
      name,
      value: items[i] ?? null,
      text: quadText(items[i] ?? null),
      color: quadColor(colors[i]),
    };
    if (unit) item.unit = unit;
    return item;
  }) as [ChartQuadItem, ChartQuadItem, ChartQuadItem, ChartQuadItem];
}

function QuadLiveCard() {
  const FLIPS = [
    quadMoneyProps([210, 160, 43, 45], 1240),
    quadMoneyProps([80, 320, 60, 38], 915),
    quadMoneyProps([410, 0, 22, 51], 2060),
  ];
  const [k, setK] = useState(0);
  return (
    <div>
      <ChartQuad {...FLIPS[k]} />
      <p style={{ margin: '8px 0 0' }}>
        <button type="button" className="lab-key" onClick={() => setK((c) => (c + 1) % 3)}>غيّر الأرقام</button>
      </p>
    </div>
  );
}

function ChartQuadGarden() {
  const STATES: Array<[string, React.ReactNode]> = [
    ['مالك', <ChartQuad {...quadMoneyProps([210, 160, 43, 45], 1240)} />],
    ['الطلبات: أعداد بلا وحدة', <ChartQuad {...quadOrdersProps([4, 1, 3, 17], 25)} />],
    ['مبالغ مخفية: الأرباع بأحجامها وبلا رقم (D02)', <ChartQuad {...quadMoneyProps([210, 160, 43, 45], 1240)} hidden />],
    ['كلها صفر', <ChartQuad {...quadMoneyProps([0, 0, 0, 0], 300)} />],
    ['رقمان ناقصان', <ChartQuad {...quadMoneyProps([210, null, 43, 45], null)} />],
    ['أرقام كبيرة', <ChartQuad {...quadMoneyProps([24600, 18250, 980, 1450], 138500)} />],
    ['أرقام كبيرة جداً', <ChartQuad {...quadMoneyProps([1234567, 9999999, 86400, 2450000], 9999999)} />],
    ['سالب، و«ينقصك» في الوسط', <ChartQuad {...quadMoneyProps([210, 160, 43, -12], -40, 'ينقصك')} />],
    ['اللون يلتف حول الكلام', <ChartQuad {...quadMoneyProps([230, 310, 60, 150], 915)} />],
    ['الطلبات بأرقام أخرى', <ChartQuad {...quadOrdersProps([9, 3, 6, 12], 30)} />],
    ['متساوية وبأكبر حجم', <ChartQuad {...quadMoneyProps([888, 888, 888, 888], 8888)} />],
  ];
  return (
    <div>
      <div className="lab-row lab-row--full" data-ds-check="chart-quad-live"><span className="lab-label">تغيّر الرقم: الأرباع تتحول من حجمها</span>
        <QuadLiveCard />
      </div>
      {STATES.map(([label, node]) => (
        <div key={label} className="lab-row lab-row--full"><span className="lab-label">{label}</span>
          {node}
        </div>
      ))}
    </div>
  );
}

/* ── ChartRing (micro-r5/1-components §2.5 — القرار 91) ── حالات العرض
   التجريبي نفسها بالبيانات نفسها حرفياً: بطاقة حية صفوفها تُضغط (النسبة
   في الوسط والبقية يبهت، وضغطة ثانية ترجع المجموع)، وثماني بطاقات حالة
   من عينات MICRO-R5-demo.html نفسها. التنسيق كما في النموذج: en-US
   والسالب بإشارة −، والنسب نصوص جاهزة من التطبيق («45%»). */
const RING_IDS = ['a', 'b', 'c', 'd', 'e'];
const RING_NAMES = ['مواد', 'توصيل', 'أجور', 'إيجار', 'أخرى'];
const RING_COLORS = ['brand-anchor', 'brand-signal', 'brand-data', 'on-anchor-secondary', 'surface-edge'];
const RING_SHARES = ['45%', '20%', '15%', '10%', '10%'];
const ringColor = (name: string) => `var(--mds-color-${name})`;

function ringItems(values: Array<number | null>, withChange = false): ChartRingItem[] {
  return RING_NAMES.map((name, i) => {
    const item: ChartRingItem = {
      id: RING_IDS[i],
      name,
      value: values[i] ?? null,
      text: quadText(values[i] ?? null),
      unit: 'د',
      shareText: RING_SHARES[i],
      color: ringColor(RING_COLORS[i]),
    };
    if (withChange && i === 1) item.change = { text: '45%', direction: 'up', label: 'زاد 45%' };
    return item;
  });
}

const ringCenter = (v: number | null): ChartRingCenter => ({
  label: 'مصاريف الشهر', value: v, text: quadText(v), unit: 'د',
});

function ChartRingGarden() {
  const STATES: Array<[string, React.ReactNode]> = [
    ['المضغوطة: نسبتها في الوسط', <ChartRing title="أين يذهب مالك" center={ringCenter(640)} items={ringItems([288, 128, 96, 64, 64], true)} defaultSelectedId="b" />],
    ['مخفية: الأجزاء بألوانها وبلا رقم (D02)', <ChartRing title="أين يذهب مالك" center={ringCenter(640)} items={ringItems([288, 128, 96, 64, 64], true)} hidden />],
    ['كلها صفر', <ChartRing title="أين يذهب مالك" center={ringCenter(0)} items={ringItems([0, 0, 0, 0, 0])} />],
    ['رقم ناقص', <ChartRing title="أين يذهب مالك" center={ringCenter(640)} items={ringItems([288, null, 96, 64, 64])} />],
    ['بند واحد: دائرة كاملة', <ChartRing title="أين يذهب مالك" center={ringCenter(288)} items={[ringItems([288])[0]]} />],
    ['أرقام كبيرة', <ChartRing title="أين يذهب مالك" center={ringCenter(6006)} items={ringItems([5000, 2, 900, 4, 100])} />],
    ['أرقام كبيرة جداً', <ChartRing title="أين يذهب مالك" center={ringCenter(9999999)} items={ringItems([4500000, 2500000, 1500000, 900000, 599999], true)} />],
    ['سالب: صف بلا جزء', <ChartRing title="أين يذهب مالك" center={ringCenter(524)} items={ringItems([288, 128, -20, 64, 64])} />],
  ];
  return (
    <div>
      <div className="lab-row lab-row--full" data-ds-check="chart-ring-live"><span className="lab-label">اضغط صفاً: نسبته في الوسط والباقي يبهت</span>
        <ChartRing title="أين يذهب مالك" center={ringCenter(640)} items={ringItems([288, 128, 96, 64, 64], true)} />
      </div>
      {STATES.map(([label, node]) => (
        <div key={label} className="lab-row lab-row--full"><span className="lab-label">{label}</span>
          {node}
        </div>
      ))}
    </div>
  );
}

/* ── ChartTanks (micro-r5/1-components §2.6 — القرار 91) ── حالات العرض
   التجريبي نفسها بالبيانات نفسها حرفياً: بطاقة حية مكعباتها تُضغط (شارة
   التفصيل تظهر فوق المكعب وضغطة ثانية تخفيها)، وأربع بطاقات حالة من
   عينات MICRO-R5-demo.html نفسها. التنسيق كما في النموذج: en-US والسالب
   بإشارة −، والنص الجاهز يحمل النسبة الحقيقية ولو فوق المئة. */
const TANK_NAMES = ['سلّمت', 'بالموعد', 'سدّدت', 'حصّلت'];
const TANK_DETAILS = ['20 من 25 طلباً', '15 من 20 طلباً', '345 من 505 د', '390 من 600 د'];

function tankItems(values: Array<number | null>, hiddenFrom?: number): ChartTanksItem[] {
  return values.map((v, i) => {
    const item: ChartTanksItem = {
      id: RING_IDS[i],
      name: TANK_NAMES[i],
      value: v,
      text: v === null ? '' : `${quadText(v)}%`,
      detail: TANK_DETAILS[i],
    };
    if (i === 3) {
      item.color = 'var(--mds-color-brand-signal)';
      item.edgeColor = 'var(--mds-color-brand-signal-text)';
    }
    if (hiddenFrom !== undefined && i >= hiddenFrom) item.hidden = true;
    return item;
  });
}

function ChartTanksGarden() {
  const STATES: Array<[string, React.ReactNode]> = [
    ['مخفية: مكعبات فارغة وبلا أرقام', <ChartTanks title="إنجازك هذا الشهر" items={tankItems([80, 75, 68, 65])} hidden />],
    ['إخفاء البند وحده: سدّدت وحصّلت', <ChartTanks title="إنجازك هذا الشهر" items={tankItems([80, 75, 68, 65], 2)} />],
    ['الصفر والناقص وفوق المئة', <ChartTanks title="إنجازك هذا الشهر" items={tankItems([0, null, 4, 135])} />],
    ['سالب وضخم ومئة', <ChartTanks title="إنجازك هذا الشهر" items={tankItems([-20, 12500, 100, 1])} />],
  ];
  return (
    <div>
      <div className="lab-row lab-row--full" data-ds-check="chart-tanks-live"><span className="lab-label">اضغط مكعباً: شارة تفصيله فوقه وضغطة ثانية تخفيها</span>
        <ChartTanks title="إنجازك هذا الشهر" items={tankItems([80, 75, 68, 65])} />
      </div>
      {STATES.map(([label, node]) => (
        <div key={label} className="lab-row lab-row--full"><span className="lab-label">{label}</span>
          {node}
        </div>
      ))}
    </div>
  );
}

/* ── ChartBalance (micro-r5/1-components §2.7 — القرار 91: النسخ أولاً) ──
   عينة المختبر تعكس حالات MICRO-R5-demo.html نفسها بالبيانات نفسها
   حرفياً: بطاقة حيّة تتنقل بين أسابيع b1، وثماني بطاقات حالة من nv.
   التنسيق كما في النموذج (Rs): en-US بثلاث خانات والسالب بإشارة − —
   العينة تنسّق والرسم لا ينسّق (عقد §2.7: «المكوّن لا ينسّق»). */
type BalanceWeek = { title: string; caption: string; income: number | null; expense: number | null };

/* MICRO-R7 (2/09 §أ): من أسبوعين فأبعد كلمة البعد عنواناً والتاريخ
   تحته — الأسبوعان الأولان كما كانا. */
const BALANCE_WEEKS: BalanceWeek[] = [
  { title: 'هذا الأسبوع', caption: '22 إلى 28/11', income: 294.75, expense: 136.75 },
  { title: 'الأسبوع الماضي', caption: '15 إلى 21/11', income: 180, expense: 262.5 },
  { title: 'قبل أسبوعين', caption: '8 إلى 14/11', income: 150, expense: 150 },
  { title: 'قبل 3 أسابيع', caption: '1 إلى 7/11', income: 0, expense: 0 },
];

const balanceText = (v: number | null): string =>
  v === null ? '' : v.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 }).replace('-', '−');

function balanceProps(
  w: BalanceWeek,
  hidden: boolean,
  live: boolean,
  onStep?: (dir: 'previous' | 'next') => void,
  atEdge?: { previous?: boolean; next?: boolean },
) {
  const d = w.income === null || w.expense === null ? null : Math.round((w.income - w.expense) * 1000) / 1000;
  return {
    title: w.title,
    caption: w.caption,
    hidden,
    income: { name: 'وارد', value: w.income, text: balanceText(w.income), unit: 'د' },
    expense: { name: 'صادر', value: w.expense, text: balanceText(w.expense), unit: 'د' },
    center: {
      label: d === null ? 'زاد أو نقص' : d > 0 ? 'زاد معك' : d < 0 ? 'نقص معك' : 'لا زاد ولا نقص',
      text: d === null ? null : balanceText(Math.abs(d)),
      unit: 'د',
      color: d ? (d > 0 ? 'var(--mds-role-money-in)' : 'var(--mds-role-money-out)') : undefined,
    },
    emptyText: 'لا شيء مسجّل في هذا الأسبوع',
    hiddenCenterLabel: 'زاد أو نقص',
    /* الفرق الموثق الوحيد عن النموذج في بطاقات الحالة: زر السابق في
       العرض التجريبي مفعّل بلا أثر (سلك ميت — قاعدة المختبر 23.24(15)
       وبوابة ds-lab-live تمنعه)، فالزران هنا معطّلان معاً — الهندسة
       كما في النموذج بالضبط والفرق تعتيم الزر وحده؛ والبطاقة الحية
       أعلاه تثبت الخطوتين تعملان بالإمالة الحقيقية. */
    previous: live
      ? { label: 'الأسبوع السابق', onPress: () => onStep?.('previous'), disabled: atEdge?.previous }
      : { label: 'الأسبوع السابق', onPress: () => {}, disabled: true },
    next: live
      ? { label: 'الأسبوع التالي', onPress: () => onStep?.('next'), disabled: atEdge?.next }
      : { label: 'الأسبوع التالي', onPress: () => {}, disabled: true },
  };
}

function BalanceLiveCard() {
  const [w, setW] = useState(0);
  return (
    <ChartBalance
      {...balanceProps(BALANCE_WEEKS[w], false, true, (dir) => {
        setW((cur) => Math.min(3, Math.max(0, cur + (dir === 'previous' ? 1 : -1))));
      }, { previous: w === 3, next: w === 0 })}
      /* MICRO-R7 (2/09 §أ): الوسط كله زر يرجع — حين يبتعد الأسبوع
         فقط (قانون المختبر: الضغطة حية وتغيّر). */
      onReturn={w > 0 ? { label: 'ارجع', srLabel: 'ارجع لهذا الأسبوع', onPress: () => setW(0) } : undefined}
    />
  );
}

/** بطاقة الحالة: إن كانت لأسبوع ماضٍ فوسطها زر رجوع حي يبدّلها إلى
 *  الأسبوع الحالي (MICRO-R7 §أ — قانون المختبر: لا زر ميت). بطاقات
 *  الأسبوع الحالي (الإخفاء والنقص والقصّة) بلا رجوع: onReturn حين
 *  back > 0 وحده. */
function BalanceStateCard({ week, hidden, past }: { week: BalanceWeek; hidden: boolean; past: boolean }) {
  const [returned, setReturned] = useState(false);
  const current = returned ? BALANCE_WEEKS[0] : week;
  return (
    <ChartBalance
      {...balanceProps(current, hidden, false)}
      onReturn={
        past && !returned
          ? { label: 'ارجع', srLabel: 'ارجع لهذا الأسبوع', onPress: () => setReturned(true) }
          : undefined
      }
    />
  );
}

function ChartBalanceGarden() {
  const STATES: Array<[string, BalanceWeek, boolean?, boolean?]> = [
    ['نقص معك', { title: 'الأسبوع الماضي', caption: '15 إلى 21/11', income: 180, expense: 262.5 }, false, true],
    ['تساويا', { title: 'قبل أسبوعين', caption: '8 إلى 14/11', income: 150, expense: 150 }, false, true],
    ['صفر وصفر', { title: 'قبل 3 أسابيع', caption: '1 إلى 7/11', income: 0, expense: 0 }, false, true],
    ['مبالغ مخفية: رمادي كله', { title: 'هذا الأسبوع', caption: '22 إلى 28/11', income: 294.75, expense: 136.75 }, true],
    ['رقم ناقص', { title: 'هذا الأسبوع', caption: '22 إلى 28/11', income: 294.75, expense: null }],
    ['خرج قليل جداً: نقطة', { title: 'هذا الأسبوع', caption: '22 إلى 28/11', income: 900, expense: 0.25 }],
    ['دخل فقط', { title: 'هذا الأسبوع', caption: '22 إلى 28/11', income: 120, expense: 0 }],
    ['أرقام كبيرة جداً', { title: 'هذا الأسبوع', caption: '22 إلى 28/11', income: 9999999.75, expense: 1234567.5 }],
  ];
  return (
    <div>
      <div className="lab-row lab-row--full" data-ds-check="chart-balance-live"><span className="lab-label">زاد معك. اضغط السهمين: الميزان يميل</span>
        <BalanceLiveCard />
      </div>
      {STATES.map(([label, w, hidden, past]) => (
        <div key={label} className="lab-row lab-row--full"><span className="lab-label">{label}</span>
          <BalanceStateCard week={w} hidden={hidden === true} past={past === true} />
        </div>
      ))}
    </div>
  );
}

function ChartsCompose() {
  // البند 256: أزرار الشريط كانت بلا فعل — كل ضغطة تُكتب في سطر النتيجة تحت الشريط.
  const [barLog, barPress] = usePressLog('الشريط');
  // 8.8: finance (bars under HeroSurface, the stacked in a Surface —
  // Disclosure «يُكمَّل بعد الدمج»), the Tile's own sparkline, and the
  // Ask answer hosting a chart. The hero's embedded visibility toggle is
  // WIRED through a REAL local provider (the lab-live lesson: the
  // composes sat under the app's master provider — the onChange moved
  // garden state only, the label never flipped, both signatures flat,
  // the gate read the press inert).
  const [heroHidden, setHeroHidden] = useState(false);
  return (
    <AmountVisibilityProvider hidden={heroHidden}>
    <div className="lab-compose-screen" data-ds-check="charts-compose">
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption={ar['role.owner'].text} onPress={() => barPress('تغيير المشروع')} />}
        trailing={<NotificationsButton value={3} onPress={() => barPress('الإشعارات')} />}
      />
        <PressLog text={barLog} />
      <HeroSurface
        label="الإجمالي"
        value="1,280"
        trailing="د"
        direction={<span className="mds-type-caption-strong">+18%</span>}
        onChange={(visible) => setHeroHidden(!visible)}
      />
      <div role="status"><span className="lab-label">{heroHidden ? 'المبالغ مخفية من البطل' : 'مبالغ البطل ظاهرة'}</span></div>
      {/* the provider closes before this screen's end */}
      <Surface label="مبيعات الأسبوع تحت البطل">
        <ChartBars items={DAYS} />
      </Surface>
      <Surface label="توزيع الخارج">
        <ChartStacked items={MONTH_OUT} />
      </Surface>
      <Tile label="صافي اليوم" value={<Money value={240} size="lg" />} trailing="آخر قيمة" />
      <AskAnswer>
        <p>مبيعاتك هذا الأسبوع أعلى من الأسبوع الماضي.</p>
        <ChartCard label="مقارنة الأسبوعين داخل الجواب">
          <ChartCompare items={TWO_WEEKS} />
        </ChartCard>
      </AskAnswer>
      <Metric label="مبيعات الأسبوع" value="1,280" trailing="د" />
    </div>
    </AmountVisibilityProvider>
  );
}

export const chartSections: DomainSection[] = [
  { id: 'chart-card', name: t('lab.h.chartCard'), content: <ChartCardGarden /> },
  { id: 'chart-bars', name: t('lab.h.chartBars'), content: <ChartBarsGarden /> },
  { id: 'chart-ranked', name: t('lab.h.chartRanked'), content: <ChartRankedGarden /> },
  { id: 'chart-line', name: t('lab.h.chartLine'), content: <ChartLineGarden /> },
  { id: 'chart-stacked', name: t('lab.h.chartStacked'), content: <ChartStackedGarden /> },
  { id: 'chart-compare', name: t('lab.h.chartCompare'), content: <ChartCompareGarden /> },
  { id: 'chart-balance', name: t('lab.h.chartBalance'), content: <ChartBalanceGarden /> },
  { id: 'chart-quad', name: t('lab.h.chartQuad'), content: <ChartQuadGarden /> },
  { id: 'chart-ring', name: t('lab.h.chartRing'), content: <ChartRingGarden /> },
  { id: 'chart-tanks', name: t('lab.h.chartTanks'), content: <ChartTanksGarden /> },
  { id: 'charts-compose', name: t('lab.h.chartsCompose'), content: <ChartsCompose /> },
];
