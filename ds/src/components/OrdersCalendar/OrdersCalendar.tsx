/**
 * OrdersCalendar — تقويم الطلبات (MICRO-ORDERS-CALENDAR-1.0، القرار 81أ):
 * شريط الشهر بأزراره، والشهر مربعات تنطوي لأسبوع مع التمرير، وعنوان اليوم
 * المختار، وطلباته.
 *
 * منقول حرفاً من شاشة «الطلبات» في المحاكي (أمر المالك 02/01/2027: نسخة
 * واحدة في المكتبة، والمحاكي يستدعيها). البيانات والوجهات عند المضيف:
 * المكوّن يعرض اليوم المختار ويبلّغ بالضغطات، ولا يعرف طلباً ولا مخزناً.
 */
import { useLayoutEffect, useRef } from 'react';
import { t } from '../../i18n/ar';
import { CalendarIcon, CategoryStoreIcon, PlusIcon, ViewListIcon } from '../../icons';
import { IsolatedText } from '../../lib/isolate';
import { Button } from '../Button/index';
import { IconButton } from '../IconButton/index';
import { MonthGrid, useMonthFold, type MonthGridFoldHandle } from '../MonthGrid/index';
import { OrderRow } from '../OrderRow/index';
import { PeriodSwitcher } from '../PeriodSwitcher/index';
import { Surface } from '../Surface/index';
import type { OrdersCalendarProps } from './OrdersCalendar.types';
import './OrdersCalendar.css';

const WEEKDAYS = [
  'sr.weekday.0', 'sr.weekday.1', 'sr.weekday.2', 'sr.weekday.3', 'sr.weekday.4', 'sr.weekday.5', 'sr.weekday.6',
] as const;

/** ISO 'YYYY-MM-DD' → 'DD/MM/YYYY'. */
function dateDisplay(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/** 'D/M/YYYY' → ISO 'YYYY-MM-DD'. */
function dmyToIso(dmy: string): string {
  const [d = '', m = '', y = ''] = dmy.split('/');
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

function weekdayAr(iso: string): string {
  const key = WEEKDAYS[new Date(`${iso}T00:00:00Z`).getUTCDay()];
  return key ? t(key) : '';
}

/** ISO ± أيام (أسبوع ج3 بخطوة ±7) — UTC فلا تعتمد ساعة الجهاز (م9). */
function isoPlusDays(iso: string, days: number): string {
  const [y = 0, m = 1, d = 1] = iso.split('-').map(Number);
  const t = Date.UTC(y, m - 1, d) + days * 86400000;
  const dt = new Date(t);
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

export function OrdersCalendar({
  view = 'calendar',
  value: selected,
  today,
  max,
  items,
  countText,
  lateCount = 0,
  rows,
  rowProps,
  rowsRef,
  onChange,
  onAdd,
  onProducts,
  onViewChange,
  onLatePress,
  contextBar,
  scroller,
  className,
  children,
  ...rest
}: OrdersCalendarProps) {
  /* ── الطيّ: محرك المكتبة على تمرير الصفحة نفسها (ت7: النافذة) ── */
  const gridRef = useRef<MonthGridFoldHandle | null>(null);
  /** ج3 — الشهر خطوة: 1 من الشهر الهدف، وإن كان الشهر الحالي: اليوم. */
  const monthStep = (delta: 1 | -1) => {
    const [y = 0, m = 1] = selected.split('-').map(Number);
    const total = y * 12 + (m - 1) + delta;
    const ny = Math.floor(total / 12);
    const nm = (total % 12) + 1;
    const first = `${ny}-${String(nm).padStart(2, '0')}-01`;
    onChange(first.slice(0, 7) === today.slice(0, 7) ? today : first);
  };
  /** ج3 — الأسبوع خطوة: ±7 أيام من المختار. */
  const weekStep = (delta: 1 | -1) => {
    onChange(isoPlusDays(selected, delta * 7));
  };
  const fold = useMonthFold({ grid: gridRef, onMonthStep: monthStep, onWeekStep: weekStep, ...(scroller ? { scroller } : {}) });

  /* ج3 — النقض في وضع الأسبوع: أي تغيير لليوم المختار (اختيار من
   * الشبكة في وضع الأسبوع، أو خطوة أسبوع، أو «ارجع لليوم») يضبط
   * التمرير على D الجديدة في الإطار نفسه مع الشبكة (لا نصف طيّ — م3).
   * «الوضع أسبوع» يُقرأ قبل تغيير اليوم لا بعده: isWeek آخر قيمة
   * عاشها التمرير، والوضع الراهن للشبكة قبل الالتزام. أول تركيب
   * (فتح الشاشة/الرجوع إليها) لا ينقض شيئاً — ت9 يعيد المكان (م8). */
  /* البند 212ج: إسناد المرجع أثناء الرسم ممنوع (react-compiler) —
     المزامنة في useLayoutEffect قبل أثر selected (ترتيب الإعلان) فلا
     يتغير المعنى: عند تغير fold وselected معاً في الإطار نفسه تسبق
     المزامنةُ الأثرَ فيرى القيمة الجديدة كما كان. */
  const foldRef = useRef(fold);
  useLayoutEffect(() => {
    foldRef.current = fold;
  }, [fold]);
  const selectedSnapRef = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (selectedSnapRef.current === null) {
      selectedSnapRef.current = selected;
      return;
    }
    if (selectedSnapRef.current === selected) return;
    selectedSnapRef.current = selected;
    if (foldRef.current.isWeek) foldRef.current.scrollTo('week', 'auto');
  }, [selected]);

  /* ── ب3-7: القياس الحي لللاصق — كل ارتفاع من عنصره لا من رقم ──
   * الشريط، وصف الشهر، وطيات الطيّ (أسماء + صف واحد + مقبض). تُكتب
   * متغيرات CSS على جسم الشاشة فتصح الإزاحات بخط 200% (ResizeObserver
   * يعيد القراءة حين تنمو الأسطر)، وقيم jsdom الصفرية لا تُكتب.
   * عناصر الشبكة تُسأل من DOM المكدس نفسه لا من gridRef: تأثيرات
   * الابن (التي تسند foldRef) تجري بعد تأثيرات الأب كله، فالقراءة
   * عبر الجذر في أول تركيب — أو عند أي إعادة تركيب للتقويم (العودة
   * من «القائمة») — تجد قيمة فارغة فلا يُكتب نطاق الطيّ أبداً ويبقى
   * البديل الرمزي وحده (يصح عند 100% ويكذب عند 200%): 56/56/92 حية
   * الآن في كل تركيب. */
  const stackRef = useRef<HTMLDivElement | null>(null);
  const toolsRef = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    if (view !== 'calendar') return undefined;
    const stack = stackRef.current;
    if (!stack) return undefined;
    const bar = contextBar?.(stack) ?? null;
    const tools = toolsRef.current;
    const names = stack.querySelector<HTMLElement>('.mds-month-days') ?? null;
    const row = stack.querySelector<HTMLElement>('.mds-month-week') ?? null;
    const hz = stack.querySelector<HTMLElement>('.mds-month-collapse') ?? null;
    const write = () => {
      const barH = bar?.offsetHeight ?? 0;
      const toolsH = tools?.offsetHeight ?? 0;
      const bandH = (names?.offsetHeight ?? 0) + (row?.offsetHeight ?? 0) + (hz?.offsetHeight ?? 0);
      if (barH > 0) stack.style.setProperty('--mds-ordcal-bar-h', `${barH}px`);
      if (toolsH > 0) stack.style.setProperty('--mds-ordcal-tools-h', `${toolsH}px`);
      if (bandH > 0) stack.style.setProperty('--mds-ordcal-band-h', `${bandH}px`);
    };
    write();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(write);
    if (bar) ro.observe(bar);
    if (tools) ro.observe(tools);
    if (names) ro.observe(names);
    if (row) ro.observe(row);
    if (hz) ro.observe(hz);
    return () => ro.disconnect();
  }, [view, contextBar]);

  /* ── أ5: عنوان اليوم — 48 دائماً فظهور الزر لا يحرّك شيئاً ────── */
  const isToday = selected === today;
  const backToToday = () => onChange(today);

  const switchToList = (
    <IconButton label={t('ordersCalendar.srList')} variant="secondary" onPress={() => onViewChange('list')}>
      <ViewListIcon size={20} />
    </IconButton>
  );
  const switchToCalendar = (
    <IconButton label={t('ordersCalendar.srCalendar')} variant="secondary" onPress={() => onViewChange('calendar')}>
      <CalendarIcon size={20} />
    </IconButton>
  );

  return (
    <div
      {...rest}
      className={['mds-ordcal', className].filter(Boolean).join(' ')}
      ref={stackRef}
      data-ordcal-mode={view}
    >
      <div className="mds-ordcal-tools" ref={toolsRef}>
        <PeriodSwitcher
          value={{ size: 'month', start: `01/${selected.slice(5, 7)}/${selected.slice(0, 4)}` }}
          items={['month']}
          weekStart={0}
          max={max}
          today={today}
          /* MICRO-R7 (2/09-week-and-month §ب — رفعة 24c6af20): وسط
             شريط الحجم الواحد زر يرجع لليوم — backToToday الموجودة
             (ui/selectDate today: في الشهر الحالي يختار اليوم إن
             كان يوم آخر مختاراً، وفي غيره يعيد شهر اليوم)، وتلميحه
             يُحسب من قيمة الفترة واليوم (اليوم 27 في الشهر الحالي
             و«ارجع لليوم» خارجه — M01/M02) وhideJump صارت بلا حاجة
             هنا (البند 10 في «يختلف عن المعتمد»). */
          onToday={backToToday}
          {...(view === 'calendar' && fold.isWeek
            ? { weekArrows: { from: selected, onStep: weekStep } }
            : {})}
          onChange={(v) => {
            // ج3 — الشهر التالي/السابق: 1 من ذلك الشهر، وإن كان
            // الشهر الحالي: اليوم. التمرير يبقى 0.
            const iso = dmyToIso(v.start);
            onChange(iso.slice(0, 7) === today.slice(0, 7) ? today : iso);
          }}
          /* أ4 — من اليسار إلى الداخل: القائمة ثم المنتجات ثم «+»
              (الافتراضيان secondary والزائد primary ممتلئ). */
          trailing={
            <>
              <IconButton
                variant="primary"
                label={t('ordersCalendar.srAdd', { day: dateDisplay(selected) })}
                onPress={onAdd}
              >
                <PlusIcon size={20} />
              </IconButton>
              <IconButton
                variant="secondary"
                label={t('ordersCalendar.srProducts')}
                onPress={onProducts}
              >
                <CategoryStoreIcon size={20} />
              </IconButton>
              {view === 'calendar' ? switchToList : switchToCalendar}
            </>
          }
        />
      </div>
      {view === 'calendar' ? (
        <>
          {/* ب3 — التقويم لاصق تحت صف الشهر، محتفظاً بارتفاعه الكامل
              في الصفحة دائماً (القص على الشبكة نفسها). أ2 — عرض
              الشبكة = الشاشة − 14 من كل جهة فتقع حافة المربع الأول
              على هامش 16 مع حافة البطاقة (الجسم بحاشية 16 والشبكة
              تمتد 2 = inset المربع). today بساعة المحاكاة المثبتة
              (م9 — لا Date داخل المكوّن). */}
          <div className="mds-ordcal-cal">
            <MonthGrid
              bleed
              month={`${selected.slice(5, 7)}/${selected.slice(0, 4)}`}
              mode="single"
              cellShape="tile"
              foldRef={gridRef}
              onToggle={fold.toggle}
              today={today}
              value={dateDisplay(selected)}
              items={items}
              weekStart={0}
              max={max}
              data-ds-check="month-grid-tile"
              onChange={(v) => {
                // ج3 — ضغط يوم: ذلك اليوم. في الشهر لا يُلمس التمرير
                // (لا يطوي ولا يقفز)، وفي الأسبوع ينقض للـD الجديدة
                // (useLayoutEffect أعلاه — في الإطار نفسه).
                if (typeof v === 'string') onChange(dmyToIso(v));
              }}
            />
          </div>
          {/* أ5/أ1-6 — منطقة اليوم: الفراغ 8 يختفي عند تثبيت العنوان
              (margin-block-start أعلاه)، والعنوان لاصق تحت الطيّ،
              والقائمة لها ارتفاع أدنى (ب3-5) حتى ينطوي يوم بلا
              طلبات. */}
          <div className="mds-ordcal-day">
            {/* ج5 — تغيير اليوم يُعلن مرة واحدة: العنوان حي والجملة
                نفسها «اليوم، لا طلبات» / «الثلاثاء 29/12، طلبان».
                48 دائماً — ظهور الزر لا يحرّك شيئاً. وحدة إشارة
                واحدة (النقطة والكلمة) بعلامة l6-today (الفحص 34). */}
            <div
              className="mds-ordcal-hd"
              role="heading"
              aria-level={2}
              data-ds-signal-line={isToday ? 'l6-today' : undefined}
            >
              <span className="mds-ordcal-hd-main" aria-live="polite">
                {isToday ? (
                  <>
                    <span className="mds-ordcal-dot" aria-hidden="true" />
                    <span className="mds-ordcal-hd-today">{t('period.today')}</span>
                    {/* المطابقة مع الصورة: «اليوم» ثم العدد بلا فاصل «•»
                        بينهما — وحدة الإشارة هي نقطة التراكوتا قبل
                        الكلمة وحدها (أ5)، والفاصل المحذوف كان يشوش
                        الوحدة. */}
                    <span className="mds-ordcal-hd-count">{countText}</span>
                  </>
                ) : (
                  <>
                    <IsolatedText
                      text={`${weekdayAr(selected)} ${dateDisplay(selected).split('/').slice(0, 2).join('/')}`}
                    />
                    <span className="mds-ordcal-hd-count">{countText}</span>
                  </>
                )}
              </span>
              {isToday ? (
                lateCount ? (
                  <Button variant="text" size="sm" className="mds-ordcal-late" onPress={onLatePress}>
                    {t('ordersCalendar.late', { count: lateCount })}
                  </Button>
                ) : null
              ) : (
                <Button variant="text" className="mds-ordcal-back" onPress={backToToday}>
                  {t('period.backToToday')}
                </Button>
              )}
            </div>
            <div className="mds-ordcal-list">
              {rows.length ? (
                /* rows من المضيف: الخارج الأخير يظل
                   مرسوماً يلفح 120 (ح15) قبل أن يسقط القسم.
                   القرار 78ج + المطابقة مع الصورة: الصفوف أبناء السطح
                   مباشرة بلا غلاف sim-rows — الغلاف يفصل الصف عن السطح
                   فينكسر مبدّل الأبناء المباشرين، وفاصل القوائم العام
                   ([data-ds-row] + [data-ds-row] من list-divider.css)
                   يرسم الخط الشعري بين كل صفين متلاصقين كما في الصورة
                   المعتمدة وفي عرض القائمة: من نص إلى نص، لا شيء فوق
                   الأول ولا بعد الأخير. حاوية التركيز نفسها صارت السطح
                   (focusNextInList يقريء [data-flip-key] من أي حاوي). */
                <Surface flip density="list" ref={rowsRef}>
                  {rows.map(({ id: rowId, row }) => (
                    <div
                      key={rowId}
                      className="mds-ordcal-row"
                      data-ds-row=""
                      {...rowProps?.(rowId)}
                    >
                      {/* أ6 + القرار 83 (المنتج أولاً، PRODUCT-FIRST-
                          NAMING): السطر الأول عنوان الطلب (ما يبيعه
                          المشروع — o.content) ونهايته الوقت، والثاني
                          اسم العميل إن وُجد ثم رقم الطلب ونهايته
                          الحالة (لثلاثها وحدها — عمود النهاية الحر).
                          لا «بدون اسم» إن غاب الاسم: السطر الثاني
                          يبدأ برقم الطلب وحده. البحث يجد الطلب باسم
                          العميل كما كان (orderSearchText يشمله)،
                          والاسم المقروء بالترتيب المرسوم نفسه (label
                          ثم caption — بناء sr في OrderRow). */}
                      {/* MICRO-R7 (06-rows §3): الكمية أول السطر الثاني،
                          والوقت في عمود النهاية والحالة كلمة تحته —
                          قارئ الشاشة يسمع الكل مرة واحدة (sr في OrderRow).
                          الصف نفسه في القائمة (orderRow). */}
                      <OrderRow {...row} />
                    </div>
                  ))}
                </Surface>
              ) : (
                /* أ6 — يوم بلا طلبات: نص المرجع e.empty_orders_day
                   بلا بطاقة ولا رسم. */
                <p className="mds-ordcal-empty">{t('ordersCalendar.emptyDay')}</p>
              )}
            </div>
          </div>
        </>
      ) : (
        children
      )}
    </div>
  );
}
