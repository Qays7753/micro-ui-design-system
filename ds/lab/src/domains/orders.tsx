/**
 * orders.tsx — the B2 orders & appointments wing of the domains lab
 * (plan B). Every interactive example owns real state (owner note §1).
 * Sections: the five components + the orders compose page (§3.7).
 *
 * The compose page builds only what exists on this branch; SegmentedControl
 * and FilterChips come from batch 1; PeriodSwitcher, PartyPicker,
 * DatePicker, TimePicker, DurationPicker and the new-order sheet's
 * stage-4 pieces do NOT exist yet — their places are left and listed in
 * REPORT-B under «يُكمَّل بعد الدمج».
 */
import { useCallback, useRef, useState } from 'react';
import {AgendaList, AskButton, Button, ContextBar, DayTimeline, FilterChips, IsolatedText, IconButton, NotificationsButton, OrderCard, PageHeader, ProjectSwitcher, SearchField, Section, SlotPicker, Surface, TabBar, TabBarTab, WeekStrip, ar, t, NavTodayIcon, NavOrdersIcon, NavFinanceIcon, NavMarketIcon, formatPeriod } from '@micro/ds';
import type { DomainSection } from './index';
import { OrdersCalendarSample } from '../samples/orders-calendar';
import '../screens/navigation/orders.css';
import { usePressLog, PressLog } from '../press-log';

const WEEK = [
  { date: '2026-11-22', items: 1 },
  { date: '2026-11-23', items: 2 },
  { date: '2026-11-24' },
  { date: '2026-11-25', items: 3 },
  { date: '2026-11-26', items: 5 },
  { date: '2026-11-27', items: 3 },
  { date: '2026-11-28' },
];

function OrderCardGarden() {
  const [deliveries, setDeliveries] = useState(0);
  return (
    <div><svg width="1" height="1" />
      <p className="lab-note">قديم: لا يُستعمل في شاشة معتمدة ولا يُثبَّت في مكان جديد (ROUND-FIX القسم 5).</p>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <OrderCard
          label="سلمى الحوراني"
          caption="فستان سهرة × 2"
          value={45}
          time="التسليم اليوم 4:00 م"
          tone="done"
          action={<Button variant="secondary" size="sm" onPress={() => setDeliveries(deliveries + 1)}>{ar['order.deliver'].text}</Button>}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('order.duration')}</span>
        <OrderCard
          label="رنا العبادي"
          caption="فستان خطوبة مقاس 38"
          value={120}
          time="اليوم 10:00 ص – 11:30 ص"
          tone="waiting"
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['badge.cancelled'].text}</span>
        <OrderCard label="أبو محمد (بقالة النور)" caption="ستائر محل" value={60} cancelled />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <OrderCard label="…" value={1} state="loading" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['order.deliver'].text}: <bdi dir="ltr">{deliveries}</bdi></span></div>
      <div className="lab-row lab-row--full"><span className="lab-label">#20 «يتطلب إجراءً» بلا نص وقت: شارة بلا ساعة</span>
        {/* ر-16 «لا يُرسم الفراغ»: الأيقونة تتبع نص الوقت — بطاقة بشارة
            وحيدة (بيانات غير مكتملة) لا ترسم أيقونة الساعة (بند 20). */}
        <OrderCard label="سلمى الحوراني" caption="فستان سهرة × 2" value={45} tone="done" />
      </div>
    </div>
  );
}

function WeekStripGarden() {
  const [picked, setPicked] = useState('2026-11-27');
  // The live gate's retry presses the SAME cell twice: the first press
  // selects it, the second writes the same value — no visible move. The
  // count in the status row gives every press its own trace.
  const [presses, setPresses] = useState(0);
  // جولة الإصلاح (1/1/2027، ds-lab-live): عيّنة الخطأ حيّة أيضاً — أيامها
  // قابلة للاختيار كالعاديّة (البيانات وحدها تعذّرت)، فلها حالتها.
  const [pickedError, setPickedError] = useState('2026-11-27');
  return (
    <div>
      {/* كما يظهر في شاشة «الطلبات» قبل أول طلب: أيام بلا نقاط. */}
      <div className="lab-row lab-row--full"><span className="lab-label">قبل أول طلب</span>
        <WeekStrip className="mds-week-strip--contained" items={WEEK.map(({ date }) => ({ date }))} value={picked} today="2026-11-27" weekStart={0} onChange={setPicked} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <WeekStrip className="mds-week-strip--contained" items={WEEK} value={picked} today="2026-11-27" onChange={(v) => { setPicked(v); setPresses((n) => n + 1); }} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.loading')}</span>
        <WeekStrip className="mds-week-strip--contained" items={WEEK} state="loading" />
      </div>
      {/* البند 4 (جولة المكوّنات): الخطأ — الحالة الرابعة للبيانات. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.error')}</span>
        <WeekStrip className="mds-week-strip--contained" items={WEEK} state="error" value={pickedError} today="2026-11-27" onChange={setPickedError} data-ds-check="week-strip-error" />
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{t('state.selected')}: {formatPeriod({ size: 'day', start: picked }, 6, { year: 2026, month: 11, day: 27 }).spoken} ({presses})</span></div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{t('state.error')} — {t('state.selected')}: {formatPeriod({ size: 'day', start: pickedError }, 6, { year: 2026, month: 11, day: 27 }).spoken}</span></div>
    </div>
  );
}

/** تقويم الطلبات: المكوّن نفسه الذي يستدعيه المحاكي، داخل نافذة تتمرر. */
function OrdersCalendarGarden() {
  const stage = useRef<HTMLDivElement | null>(null);
  const scroller = useCallback(() => stage.current, []);
  const [said, setSaid] = useState('');
  return (
    <div>
      <div className="lab-orders-stage" ref={stage} data-ds-check="orders-calendar">
        <OrdersCalendarSample className="lab-orders-body" scroller={scroller} say={setSaid} style={{ '--mds-ordcal-bar-h': '0px' } as React.CSSProperties} />
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{said || 'مرّر لينطوي الشهر إلى أسبوع'}</span></div>
    </div>
  );
}

function DayTimelineGarden() {
  const [opened, setOpen] = useState('');
  const [presses, setPresses] = useState(0);
  return (
    <div>
      <p className="lab-note">قديم، بديله AgendaList وMonthGrid: لا يُستعمل في شاشة معتمدة ولا يُثبَّت في مكان جديد (ROUND-FIX القسم 5).</p>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <DayTimeline
          now={11 * 60 + 10}
          items={[
            { hour: 10, minutes: 90, label: 'رنا العبادي', time: '10:00 ص – 11:30 ص', tone: 'waiting', onPress: () => { setOpen('رنا'); setPresses((n) => n + 1); } },
            { hour: 11, minutes: 60, label: 'قياس ثانٍ', time: '11:30 – 12:30', tone: 'info', onPress: () => { setOpen('ثانٍ'); setPresses((n) => n + 1); } },
            { hour: 16, label: 'سلمى الحوراني', time: '4:00 م', onPress: () => { setOpen('سلمى'); setPresses((n) => n + 1); } },
          ]}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <DayTimeline items={[]} />
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{t('state.opened')}: {opened} ({presses})</span></div>
    </div>
  );
}

function AgendaListGarden() {
  const [opened, setOpen] = useState('');
  const [presses, setPresses] = useState(0);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        {/* القرار 21 (#108): الكلمة الافتتاحية «اليوم» بالتراكوتا
            (brand-signal-text) — قناة highlight نفسها في ObjectRow #51،
            والعدد بلا لون، والتاريخ معزولاً. */}
        {/* R4 (جولة الإصلاح): العنوان المعتمد هو numeric — «اليوم» و«غداً»
            بلا اسم يوم (MANAGE 3.11)، والصيغة legacy الخيار القديم. */}
        <AgendaList
          highlight="اليوم"
          headerFormat="numeric"
          items={[
            {
              label: 'اليوم',
              rows: [
                { label: 'خالد الزعبي', caption: 'تفصيل قميص', time: '11:05 ص', tone: 'done', onPress: () => setOpen('خالد') },
                { label: 'سلمى الحوراني', caption: 'جلسة قياس', time: '11:00 ص', onPress: () => { setOpen('سلمى'); setPresses((n) => n + 1); } },
              ],
            },
            {
              label: 'غداً',
              rows: [
                { label: 'رنا العبادي', caption: 'فستان خطوبة مقاس 38', time: '10:00 ص', tone: 'waiting', onPress: () => { setOpen('رنا'); setPresses((n) => n + 1); } },
                { label: 'أبو محمد (بقالة النور)', caption: 'مرايل عمل × 6', time: '—', onPress: () => setOpen('أبو محمد') },
              ],
            },
          ]}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <AgendaList items={[]} />
      </div>
      {/* القسم 5 من ROUND-FIX وR4: الصيغة legacy خيار قديم — عيّنة واحدة
          معلّمة، وبأسماء أيام صحيحة (‏28/11/2026 سبت). */}
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — headerFormat="legacy" (عنوان يكتبه المضيف بأسماء الأيام)</span>
        <AgendaList
          headerFormat="legacy"
          items={[
            { label: 'اليوم · الجمعة 27/11', rows: [{ label: 'خالد الزعبي', caption: 'تفصيل قميص', time: '11:05 ص', tone: 'done', onPress: () => setOpen('خالد') }] },
            { label: 'غداً · السبت 28/11', rows: [{ label: 'رنا العبادي', caption: 'فستان خطوبة', time: '10:00 ص', tone: 'waiting', onPress: () => setOpen('رنا') }] },
          ]}
        />
      </div>
      {/* A7 (`mark`†): mark=false renders the rows with NO EntityMark —
          the row-plain anatomy (C5's operational form; the default keeps
          the customer letter exactly). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.markOff')}</span>
        <AgendaList
          highlight="اليوم"
          mark={false}
          headerFormat="numeric"
          items={[
            {
              label: 'اليوم',
              rows: [
                { label: 'خالد الزعبي', caption: 'تفصيل قميص', time: '11:05 ص', tone: 'done', onPress: () => { setOpen('خالد'); setPresses((n) => n + 1); } },
              ],
            },
          ]}
        />
      </div>
      {/* جولة المكوّنات (أمر المالك، البند 3): `tight` — المجموعات متراصة
          بلا فجوة بينها ولا بين العنوان والسطح (نموذج 6-orders O02). */}
      <div className="lab-row lab-row--full"><span className="lab-label">جولة المكوّنات — tight (مجموعات متراصة)</span>
        <AgendaList
          tight
          mark={false}
          headerFormat="numeric"
          items={[
            { label: 'اليوم', rows: [{ label: 'سلمى الحوراني', caption: 'جلسة قياس', time: '11:00 ص', onPress: () => setOpen('سلمى') }] },
            { label: 'غداً', rows: [{ label: 'رنا العبادي', caption: 'فستان خطوبة', time: '10:00 ص', onPress: () => setOpen('رنا') }] },
          ]}
          data-ds-check="agenda-list-tight"
        />
      </div>
      {/* البند 4 (جولة المكوّنات): نص طويل — الاسم يمشي بطرافه الخفيف
          والشرح يلتف عند الضيق وخط 200%. */}
      <div className="lab-row lab-row--full"><span className="lab-label">نص طويل</span>
        <AgendaList
          headerFormat="numeric"
          items={[
            {
              label: 'اليوم',
              rows: [
                { label: 'أبو محمد (بقالة النور للمواد الغذائية والتمور)', caption: 'مرايل عمل قماشية بتطريز يدوي × 6 والباقي بعد أسبوع', time: '—', onPress: () => setOpen('أبو محمد') },
                { label: 'سلمى الحوراني', caption: 'جلسة قياس لفستان سهرة بطرازة خاصة وبطانة حريرية وتطريز يدوي على الأكمام', time: '11:00 ص', onPress: () => setOpen('سلمى') },
              ],
            },
          ]}
          data-ds-check="agenda-list-long"
        />
      </div>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{t('state.opened')}: {opened} ({presses})</span></div>
    </div>
  );
}

function SlotPickerGarden() {
  const [slot, setSlot] = useState('4:00 م');
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <SlotPicker
          items={[
            { label: ar['slot.morning'].text, slots: ['9:00 ص', '10:30 ص', '11:00 ص'], disabled: ['10:30 ص'] },
            { label: ar['slot.evening'].text, slots: ['4:00 م', '5:30 م', '6:00 م'] },
          ]}
          value={slot}
          onChange={setSlot}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.empty')}</span>
        <SlotPicker items={[{ label: ar['slot.morning'].text, slots: [] }]} value="" onChange={() => {}} />
      </div>
      {/* R3 (check 21): the selected slot's time digits isolated LTR. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.selected')}: {IsolatedText({ text: slot })}</span></div>
    </div>
  );
}

function OrdersCompose() {
  // البند 256: أزرار الشريط كانت بلا فعل — كل ضغطة تُكتب في سطر النتيجة تحت الشريط.
  const [barLog, barPress] = usePressLog('الشريط');
  const [calNote, setCalNote] = useState('');
  const [calPresses, setCalPresses] = useState(0);
  const [chips, setChips] = useState<string[]>(['all']);
  const [picked, setPicked] = useState('2026-11-27');
  const [search, setSearch] = useState(false);
  return (
    <div className="lab-compose-screen" data-ds-check="orders-compose">
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption={ar['role.owner'].text} onPress={() => barPress('تغيير المشروع')} />}
        trailing={<><NotificationsButton value={3} onPress={() => barPress('الإشعارات')} /><AskButton onPress={() => barPress('اسأل')} /></>}
      />
        <PressLog text={barLog} />
      <PageHeader label={t('nav.orders')} />
      {/* #84 (الملحق ب، P4 + الفحص 45): المبدّل «القائمة/التقويم» حُذف —
          وجهتان بمحتوى مختلف لا عروضٌ للمحتوى نفسه (ليس SegmentedControl،
          P4)، والمنظران يُعرضان مكدّسين على عرف الشاشات المجمدة في
          المختبر: التقويم أولًا (WeekStrip وDayTimeline بلا صف أدوات
          فوقهما)، ثم القائمة وخلية «الحالة ▾» وحدها فوق بطاقاتها —
          صف أدوات واحد كحد أقصى فوق أي محتوى (L1). */}
      <>
          {/* PeriodSwitcher (stage 4) غير موجود بعد — موضعه يُكمَّل بعد الدمج */}
          <WeekStrip items={WEEK} value={picked} today="2026-11-27" onChange={(v) => { setPicked(v); setCalPresses((n) => n + 1); }} />
          <DayTimeline
            now={11 * 60 + 10}
            items={[
              { hour: 10, minutes: 90, label: 'رنا العبادي', time: '10:00 ص – 11:30 ص', tone: 'waiting', onPress: () => { setCalNote('رنا العبادي'); setCalPresses((n) => n + 1); } },
              { hour: 16, label: 'سلمى الحوراني', time: '4:00 م', onPress: () => { setCalNote('سلمى الحوراني'); setCalPresses((n) => n + 1); } },
            ]}
          />
          <div role="status"><span className="lab-label">{calNote ? `فُتح: ${calNote} (${calPresses})` : 'لا موعد مفتوح'}</span></div>

          {/* القائمة: خلية «الحالة ▾» في سطر النتيجة وحدها فوق البطاقات
              (P4.1)؛ فلاتر الحالة الأربعة (الكل/تحتاج منك/نشطة/السجل)
              خيارات قائمتها. */}
          <div className="lab-result-line">
            <FilterChips
              layout="cells"
              label={t('nav.orders')}
              leading={[]}
              cells={[
                { value: 'all', label: 'الحالة', menu: { clearLabel: 'كل الحالات', options: [
                  { value: 'all', label: ar['orders.all'].text },
                  { value: 'needs', label: t('title.needsYou') },
                  { value: 'active', label: ar['orders.active'].text },
                  { value: 'log', label: ar['orders.log'].text },
                ] } },
              ]}
              value={chips}
              onChange={setChips}
              allLabel={ar['orders.all'].text}
            />
            <span className="mds-type-caption">4 طلبات</span>
          </div>
          {search ? (
            <SearchField label={t('title.searchField')} value="" onChange={() => {}} />
          ) : null}
          <IconButton label={search ? ar['button.back'].text : t('title.searchField')} onPress={() => setSearch(!search)} className="lab-key" />
          <Section label={t('title.needsYou')} caption={2}>
            {/* البند 168 (جولة متابعة 79): البطاقتان مجموعة واحدة —
                طلبان محتاجان قراراً من النوع نفسه (عقد P1 للقراءة
                المتتابعة) — فتُدمجان في سطح واحد مثل قسم «الجارية» تحتَه،
                وبطاقات السطح تركب في غلاف عمود بفجوة 12 (space-12) كما
                تركب الصفوف داخل أسطح المحاكاة (sim-rows) — فلا تبقى
                بين سطحين فجوة 8 (13.4: ≥ surface-to-surface). */}
            <Surface>
              <div className="lab-cards">
                <OrderCard label="سلمى الحوراني" caption="فستان سهرة" value={45} time="التسليم اليوم 4:00 م" tone="done" />
                <OrderCard label="خالد الزعبي" caption="بدلة كاملة" value={120} time="غداً 12:00 م" tone="problem" />
              </div>
            </Surface>
          </Section>
          <Section label={ar['orders.active'].text} caption={2}>
            <Surface>
              <OrderCard label="رنا العبادي" caption="فستان خطوبة مقاس 38" value={120} time="غداً 10:00 ص" tone="waiting" />
              <OrderCard label="أبو محمد (بقالة النور)" caption="مرايل عمل × 6" value={36} time="غداً" tone="waiting" />
            </Surface>
          </Section>
      </>
      <TabBar>
        <TabBarTab label={t('nav.today')} icon={NavTodayIcon} onPress={() => {}} />
        <TabBarTab label={t('nav.orders')} icon={NavOrdersIcon} onPress={() => {}} />
        <TabBarTab label={t('nav.finance')} icon={NavFinanceIcon} onPress={() => {}} />
        <TabBarTab label={t('nav.market')} icon={NavMarketIcon} onPress={() => {}} />
      </TabBar>
    </div>
  );
}

export const ordersSections: DomainSection[] = [
  { id: 'order-card', name: t('lab.h.orderCard'), content: <OrderCardGarden /> },
  { id: 'orders-calendar', name: 'تقويم الطلبات', content: <OrdersCalendarGarden /> },
  { id: 'week-strip', name: t('lab.h.weekStrip'), content: <WeekStripGarden /> },
  { id: 'day-timeline', name: t('lab.h.dayTimeline'), content: <DayTimelineGarden /> },
  { id: 'agenda-list', name: t('lab.h.agendaList'), content: <AgendaListGarden /> },
  { id: 'slot-picker', name: t('lab.h.slotPicker'), content: <SlotPickerGarden /> },
  { id: 'orders-compose', name: t('lab.h.ordersCompose'), content: <OrdersCompose /> },
];
