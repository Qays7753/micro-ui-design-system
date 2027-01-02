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
  AmountVisibilityProvider,
  BalanceRow, Button, ChartBars, ChartCard, ContextBar, InsightCard, LedgerRow,
  Money, MovementRow, NotificationsButton, ObjectRow, OrderRow, ProjectSwitcher, Statement, StatusBadge, Surface,
  TabBar, TabBarTab, Tile, WeekStrip, ar, t, NavTodayIcon, NavFinanceIcon } from '@micro/ds';
import { PageHeader } from '@micro/ds';
/* MB5: the six new manage components land on this page at their journey
   positions (PLAN-MANAGE MB5: the row under the header in «مشروعي الآن»
   and المالية, the category in the expense form, the name and the date in
   the forms, the lines in the sale form, the review on the return). */
import { ChoiceGrid, DateLine, LineItemRow, NameField, QuickActions, ReviewCard, Section } from '@micro/ds';
import { NeedsYou } from '@micro/ds';
import { DeliveryIcon, EditIcon, FundBankIcon, HandArrowDownIcon, OrderIcon, RetryIcon } from '@micro/ds';
import {
  NavOrdersIcon, OpCollectPayIcon, OpExpenseIcon, OpOwnerIcon, OpSaleIcon,
} from '@micro/ds';
import { TransferIcon, MetricSmall } from '@micro/ds';
import type { DomainSection } from './index';


/* MICRO-R7 (05-needs-you): حديقة «يحتاجك» — كل حالاتها من 05: أكثر من
   ثلاثة، وواحد، واسم طويل وسبع خانات وسالب، وقيمة مفقودة (سهم)، وسبب
   مستعجل، ونغمات الدوائر. الأزرار تفتح شيئاً حقيقياً (عدّاد الحديقة). */
function NeedsYouGarden() {
  const [done, setDone] = useState<string[]>([]);
  const fire = (label: string) => setDone((d) => [...d, label]);
  /* معرفات البيانات عبر دالة لا نص حرفي — ماسح الكتالوج في
     ds-registry يقرأ حرفياً معرفاً نصياً بعد id كقسم (نمط NOTIF_DEMO_IDS). */
  const nyId = (i: number) => `ny-${i}`;
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">أكثر من ثلاثة — الأول كبيراً ثم صفّان (N01)</span>
        <NeedsYou
          items={[
            {
              id: nyId(1),
              icon: <HandArrowDownIcon size={20} />,
              tone: 'in',
              sentence: <>حصّل <Money value={45} /> من سلمى الحوراني</>,
              reason: 'تأخرت 5 أيام، طلب 1172',
              urgent: true,
              action: { label: 'سجّل التحصيل', onPress: () => fire('سجّل التحصيل 45') },
              onPress: () => fire('فتح دين سلمى'),
            },
            {
              id: nyId(2),
              icon: <RetryIcon size={20} />,
              tone: 'waiting',
              /* R3 (ج4): العيّنة القديمة كرّرت المبلغ في الجملة وفي
                 الطرف — المعتمد (N01) جملة بلا مبلغ والمبلغ في طرف
                 الصف مع «لم يُحفظ». */
              sentence: 'أعد حفظ: رول طباعة UV DTF',
              reason: 'لم تُحفظ بعد',
              value: <Money value={45} />,
              status: 'لم يُحفظ',
              action: { label: 'أعد الحفظ', onPress: () => fire('أعد الحفظ') },
              onPress: () => fire('تفاصيل الحركة'),
            },
            {
              id: nyId(3),
              icon: <FundBankIcon size={20} />,
              sentence: 'مطابقة الرصيد',
              reason: 'رصيدك سالب في الحساب',
              value: <Money value={-12.5} direction="out" />,
              action: { label: 'مطابقة الرصيد', onPress: () => fire('مطابقة الرصيد') },
              onPress: () => fire('صفحة الصندوق'),
            },
            {
              id: nyId(4),
              icon: <EditIcon size={20} />,
              sentence: 'أكمل طلب 1190',
              reason: 'يسجل ناقص',
              action: { label: 'أكمل الطلب', onPress: () => fire('أكمل 1190') },
              onPress: () => fire('صفحة الطلب'),
            },
          ]}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">شيء واحد (N04)</span>
        <NeedsYou
          items={[
            {
              id: nyId(5),
              icon: <HandArrowDownIcon size={20} />,
              tone: 'in',
              sentence: <>حصّل <Money value={3} /> من رنا العبادي</>,
              reason: 'ينتهي اليوم 6:00 م',
              urgent: true,
              action: { label: 'سجّل التحصيل', onPress: () => fire('سجّل التحصيل 3') },
              onPress: () => fire('دين رنا'),
            },
          ]}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">اسم طويل وسبع خانات وسالب وقيمة مفقودة (N05 وN06)</span>
        <NeedsYou
          items={[
            {
              id: nyId(6),
              icon: <HandArrowDownIcon size={20} />,
              tone: 'in',
              sentence: <>حصّل <Money value={1274250} /> من مؤسسة الورشة الياسمين للخياطة والمطرزات الفنية</>,
              reason: 'تأخرت 3 أسابيع',
              urgent: true,
              action: { label: 'سجّل التحصيل', onPress: () => fire('سجّل التحصيل مليون') },
              onPress: () => fire('دين الورشة'),
            },
            {
              id: nyId(7),
              icon: <OrderIcon size={20} />,
              sentence: 'طلب متأخر — توزيعة شموع معطرة لعرس أهل الزعبطططططط في عمّان الغربية',
              reason: 'متأخر',
              value: <Money value={-1375.5} direction="out" />,
              action: { label: 'افتح', onPress: () => fire('طلب متأخر') },
              onPress: () => fire('صفحة الطلب المتأخر'),
            },
            {
              id: nyId(8),
              icon: <DeliveryIcon size={20} />,
              sentence: 'مقترح توصيلة بلا سعر',
              reason: 'ينتظر قرارك',
              action: { label: 'افتح المقترح', onPress: () => fire('مقترح') },
              onPress: () => fire('صفحة التوصيلة'),
            },
          ]}
        />
      </div>
      {done.length ? <div className="lab-row lab-row--full"><span className="lab-label">{done.join(' ، ')}</span></div> : null}
    </div>
  );
}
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
            label="جلسة اختيار، عينات الأعراس"
            caption={['سلمى الحوراني', 'طلب 1210']}
            value="11:00 ص"
            action={{ label: 'تم التسليم', onPress: () => setDone((d) => [...d, 'سلمى']) }}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['manage.stLate'].text}</span>
        <Surface>
          <OrderRow
            label="أبو محمد"
            caption={['منذ يومين', 'طقم صلاة']}
            value="4:00 م"
            status={{ label: 'متأخر', tone: 'problem' }}
            action={{ label: 'تم التسليم', onPress: () => setDone((d) => [...d, 'أبو محمد']) }}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['manage.stCancelled'].text}</span>
        <Surface>
          <OrderRow label="سلمى" caption={['طقم']} status={{ label: 'ملغى', tone: 'neutral' }} />
        </Surface>
      </div>
      {/* 06-rows TEXTS: الكمية أول السطر الثاني («150 حبة، رنا العبادي»)،
          وبلا وقت القيمة المفقودة «بلا وقت»، والاسم الطويل يمشي وحده. */}
      <div className="lab-row lab-row--full"><span className="lab-label">الكمية أول السطر الثاني — وبلا وقت</span>
        <Surface>
          <OrderRow
            label="شمعة معطرة، قارورة كونكريت"
            caption={['150 حبة', 'رنا العبادي']}
            value="بلا وقت"
          />
          <OrderRow
            label="صبار صغير مع عبوة كونكريت ملونة وبطاقة إهداء مطبوعة"
            caption={['18 حبة', 'أبو محمد']}
            value="10:00 ص"
          />
        </Surface>
      </div>
      {/* أ6 (DELIVERY 3.1 §2.3.6 / 2.2.12): the booking-row states. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['order.a6Route'].text}</span>
        <Surface>
          <OrderRow
            label="عمر الزعبي"
            caption={['الجلب 11:30 ص', { label: '', money: 25 }, '20931']}
            route={{ from: 'ماركا', to: 'الرصيفة' }}
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['order.a6Attention'].text}</span>
        <Surface>
          <OrderRow
            label="عمر الزعبي"
            caption={['الجلب 11:30 ص']}
            route={{ from: 'ماركا', to: 'الرصيفة' }}
            attention
          />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['order.a6Full'].text}</span>
        <Surface>
          <OrderRow
            label="عمر الزعبي"
            caption={['الجلب 11:30 ص', { label: '', money: 25 }, '20931']}
            route={{ from: 'ماركا', to: 'الرصيفة' }}
            attention
            value="11:30 ص"
            status={{ label: 'مؤكد', tone: 'waiting' }}
            action={{ label: 'استلمت', onPress: () => setDone((d) => [...d, 'أ6']) }}
          />
        </Surface>
      </div>
      {/* MARKET R2 §5 («إعلاناتي» المجمّعة): the grouped-list row — the
          badge INLINE at the price line's start, the 56 thumbnail with
          radius.entity-44, the reason clamped at two, and the action
          line INSIDE the text column (button at start, «⋯» at end). */}
      <div className="lab-row lab-row--full"><span className="lab-label">سوق R2 §5 — صف إعلاناتي المجمّع</span>
        <Surface>
          <OrderRow
            label="أكواب ورقية 7 أونصة — رول 1000 كوب"
            // البند 186: المبلغ عبر Money لا نصاً خاماً (ن-خ5 OrderCaptionPart).
            caption={[{ money: 11.5 }]}
            statusInline
            labelLines={2}
            status={{ label: 'مرفوض', tone: 'problem' }}
            meta={['الصور من كتالوج المصنع لا من المنتج المجهز']}
            action={{ label: 'عدّل وأعد الإرسال', onPress: () => setDone((d) => [...d, 'أكواب']) }}
            more={{ label: 'خيارات أخرى', onPress: () => setDone((d) => [...d, 'خيارات أكواب']) }}
          />
          <OrderRow
            label="كراتين شحن مضلعة 40×30 سم — كرتون خمس طبقات"
            caption={[{ label: 'من', money: 0.45 }]}
            statusInline
            labelLines={2}
            status={{ label: 'منشور', tone: 'done' }}
            meta={['320 مشاهدة\u00A0·\u00A014 تواصل']}
            more={{ label: 'خيارات أخرى', onPress: () => setDone((d) => [...d, 'خيارات كراتين']) }}
          />
        </Surface>
      </div>
      {/* جولة المكوّنات (أمر المالك، البند 3): `density="tight"` — صف
          التقويم/القائمة في «الطلبات» (64، حشوة 10، سطرا النص بلا فجوة)
          مع الاسم على سطرين؛ وتحته الصف المعتاد للمقارنة. */}
      <div className="lab-row lab-row--full"><span className="lab-label">جولة المكوّنات — density="tight" مع labelLines=2 (والمعتاد تحته)</span>
        <Surface density="list">
          <OrderRow
            label="جلسة قياس لفستان سهرة بطرازة خاصة"
            labelLines={2}
            density="tight"
            caption={['سلمى الحوراني', 'طلب 1210']}
            value="11:00 ص"
            extraStatus={{ label: '45 دقيقة', tone: 'neutral' }}
            status={{ label: 'مؤكد', tone: 'waiting' }}
            onPress={() => setDone((d) => [...d, 'tight'])}
            data-ds-check="order-row-tight"
          />
          <OrderRow
            label="فستان سهرة، بتالة كتف"
            caption={['سلمى الحوراني', 'طلب 1175']}
            value="4:00 م"
            onPress={() => setDone((d) => [...d, 'regular'])}
          />
        </Surface>
      </div>
      {/* البند 4 (جولة المكوّنات): مبالغ مخفية — المبلغ في الوصف ••••
          والوقت والحالة كما هما؛ واسم طويل يمشي بطرافه الخفيف. */}
      <div className="lab-row lab-row--full"><span className="lab-label">مبالغ مخفية واسم طويل</span>
        <AmountVisibilityProvider hidden>
          <Surface>
            <OrderRow
              label="ستائر صالون قماش ثقيل بثلاث طبقات وبطانة عازلة للضوء — 4 قطع"
              caption={['أم أحمد', { label: 'المدفوع', money: 60 }, 'طلب 1160']}
              value="20/11"
              status={{ label: 'متأخر', tone: 'problem' }}
              onPress={() => setDone((d) => [...d, 'مخفي'])}
              data-ds-check="order-row-hidden"
            />
          </Surface>
        </AmountVisibilityProvider>
      </div>
      {done.length ? <div className="lab-row lab-row--full"><span className="lab-label">{done.join(' ، ')}</span></div> : null}
    </div>
  );
}

function LedgerRowGarden() {
  return (
    <div>
      <p className="lab-note">قديم — ينتظر قرار المالك بالحذف (القسم 5 من ROUND-FIX): لا يُستعمل في شاشة معتمدة الآن ولا في مكان جديد.</p>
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
      {/* A7 (`mark`†): the party's EntityMark opted in — the 72
          row-with-mark anatomy (the default keeps NO mark exactly, C5). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.markOn')}</span>
        <Surface>
          <LedgerRow label="بيع أو طلب" caption={['سلمى الحوراني', 'نقد']} amount={{ value: 25, direction: 'in' }} />
        </Surface>
      </div>
    </div>
  );
}

function BalanceRowGarden() {
  // ت12 demo pattern (البند 153): press replays the one-shot landing light.
  const [landedOn, setLandedOn] = useState(false);
  return (
    <div>
      {/* MICRO-R7 (06-rows §3): الصف لبس أصناف mds-object-row — الدائرة
          40 بلون الاتجاه، والاسم سطر واحد داخل SlideName، والعمر تحت
          المبلغ في خانة trailing الجديدة. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('lab.variant.row')}</span>
        <Surface>
          <BalanceRow label="سلمى الحوراني" caption="متبقٍ على طلب" amount={15} direction="in" ageDays={5} />
        </Surface>
      </div>
      {/* لك / عليك بالدائرتين الممتلئتين (06-rows §1): الفرق في السهم
          واللون فقط. */}
      <div className="lab-row lab-row--full"><span className="lab-label">لك / عليك بالدائرتين (06-rows)</span>
        <Surface>
          <BalanceRow label="سلمى الحوراني" caption="طلب 1172" amount="45.000" direction="in" trailing={{ label: 'متأخر 5 أيام', tone: 'waiting' }} />
          <BalanceRow label="مؤسسة الخطيب للشمع والفتائل والعطور" caption="مورّد" amount="1,280.000" direction="out" trailing="منذ 12 يوماً" />
        </Surface>
      </div>
      {/* الاسم الطويل يمشي (R01) — والوفاء الجزئي في الوصف. */}
      <div className="lab-row lab-row--full"><span className="lab-label">اسم طويل ووفاء جزئي (R01)</span>
        <Surface>
          <BalanceRow label="أبو محمد (محل النور للهدايا والتغليف والمناسبات)" caption={<>المدفوع <Money value={150} unit="none" size="inherit" /> من <Money value="337.500" size="inherit" /></>} amount="187.500" direction="in" trailing="منذ 7 أيام" />
        </Surface>
      </div>
      {/* المبالغ الكبيرة: سبع خانات والفلس صغير (R06/R13). */}
      <div className="lab-row lab-row--full"><span className="lab-label">مبلغ من سبع خانات (R06)</span>
        <Surface>
          <BalanceRow label="مؤسسة الخطيب للشمع والفتائل والعطور" caption="مورّد" amount="1,892,750.250" direction="out" trailing="منذ 12 يوماً" />
        </Surface>
      </div>
      {/* المبلغ الأقل من دينار بحجم واحد (06-rows §3). */}
      <div className="lab-row lab-row--full"><span className="lab-label">مبلغ أقل من دينار بحجم واحد</span>
        <Surface>
          <BalanceRow label="مواصلات" caption="صندوق" amount="0.450" direction="out" />
        </Surface>
      </div>
      {/* تحت الصفر: المبلغ أحمر بعلامة «−» وكلمة التنبيه تحت المبلغ
          (R06). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.negativeBalance')}</span>
        <Surface>
          <BalanceRow label="درج النقد" caption="صندوق" amount="-120.500" direction="out" trailing={{ label: 'سالب', tone: 'problem' }} />
        </Surface>
      </div>
      {/* جولة المكوّنات (31/12/2026، البند 3): المبلغ المفقود «—» لا صفر. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.missing')}</span>
        <Surface>
          <BalanceRow label="سلمى الحوراني" caption="متبقٍ على طلب" amount={null} direction="in" ageDays={5} />
        </Surface>
      </div>
      {/* صف بلا سطر ثانٍ: في الوسط (R06 — الأم جهاد). */}
      <div className="lab-row lab-row--full"><span className="lab-label">صف بسطر واحد (R06)</span>
        <Surface>
          <BalanceRow label="أم جهاد" amount="30.000" direction="out" />
        </Surface>
      </div>
      {/* المبالغ مخفية: الدائرة تبقى شكلاً وترتاح رمادياً (06-rows R09). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.hidden')}</span>
        <AmountVisibilityProvider hidden>
          <Surface>
            <BalanceRow label="سلمى الحوراني" caption="دُفع جزء من المبلغ" amount="187.500" direction="in" trailing="منذ 7 أيام" />
          </Surface>
        </AmountVisibilityProvider>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('lab.variant.sentence')}</span>
        <Surface>
          <BalanceRow label="سلمى الحوراني" amount={15} ageDays={5} layout="sentence" />
        </Surface>
      </div>
      {/* A7 (`mark`†): علامة الطرف على تخطيط الصف؛ والجملة تتجاهلها. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.markOn')}</span>
        <Surface>
          <BalanceRow label="مؤسسة الخطيب" caption="يستحق 30/11 · طلب 1175" amount={45} direction="out" mark="خ" />
        </Surface>
      </div>
      {/* البند 153 — وصف بتاريخ معزول وضوء «وصل هنا» (ح26): اضغط
          لتعيد الضوء. */}
      <div className="lab-row lab-row--full"><span className="lab-label">البند 153 — تاريخ معزول وضوء «وصل هنا»</span>
        <Surface>
          <BalanceRow label="سلمى الحوراني" caption="يستحق 14/07/2026" amount={80} direction="in" mark="س"
            landed={landedOn ? 'frequent' : false}
            onLandedEnd={() => setLandedOn(false)}
            onPress={() => {
              setLandedOn(false);
              window.setTimeout(() => setLandedOn(true), 60);
            }} />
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
      <p className="lab-note">قديم — ينتظر قرار المالك بالحذف (القسم 5 من ROUND-FIX): لا يُصلَح ولا يُستعمل في مكان جديد.</p>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <InsightCard
          title="صافي الربح"
          note="حسب تكلفة منتجاتك"
          sentence={['ربحك ', { money: 312 }, ' د']}
          lines={[{ parts: ['منها معدات بقيمة ', { money: 90 }, ' د'] }]}
          expandable="inline"
          onToggle={() => setOpen((o) => (o === 'net' ? null : 'net'))}
        >
          <ChartBars items={[{ label: 'أ', value: 2 }, { label: 'ب', value: 3 }]} />
        </InsightCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('lab.variant.navigate')}</span>
        <InsightCard
          title="الأكثر ربحاً"
          sentence={['قمة الأرباح ', { money: 400 }, ' د']}
          expandable="navigate"
          onNavigate={() => setOpen('nav')}
        />
      </div>
      {/* القرار 85 §2.6 exception: the card's NUMBER is its title and may
          carry the meaning — «ينقصك 1,069.750» red, with the prepayments
          line under it (§2.8). */}
      <div className="lab-row lab-row--full"><span className="lab-label">ينقصك — استثناء الجمل (القرار 85)</span>
        <InsightCard
          title="صافي قيمة المشروع"
          sentence={['إذا حصّلت ما لك ودفعت ما عليك، ينقصك ', { money: '1,069.750', direction: 'loss' }, ' د.']}
          lines={[{ parts: ['منها ', { money: '275.750', direction: 'out' }, ' د دفعها زبائن لطلبات لم تُسلَّم'] }]}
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
              // البند 35: صفوف قائمة الدخل كما في المحاكي (صفحة قائمة
              // الدخل): المبيعات والمرتجعات وصافيها، والمصاريف وبنودها
              // الست مسنّدة (مواد وتغليف...) — لا «نقاط صفر».
              // القرار 85 §2.4: المبيعات وصافيها أخضر، والمصاريف وبنودها
              // بترولية بلا «−»، و«صافي الربح» أخضر.
              { mode: 'item', label: 'المبيعات', amount: { value: '720.000', direction: 'in' } },
              { mode: 'item', label: 'المرتجعات والخصومات', amount: { value: '20.000', direction: 'out' } },
              { mode: 'subtotal', label: 'صافي المبيعات', amount: { value: '700.000', direction: 'in' } },
              { mode: 'item', label: 'المصاريف', amount: { value: '445.250', direction: 'out' } },
              { mode: 'item', indent: 1, label: 'مواد وتغليف', amount: { value: '180.000', direction: 'out' } },
              { mode: 'item', indent: 1, label: 'أدوات', amount: { value: '120.000', direction: 'out' } },
              { mode: 'item', indent: 1, label: 'تنقّل', amount: { value: '45.250', direction: 'out' } },
              { mode: 'item', indent: 1, label: 'كهرباء ومياه', amount: { value: '60.000', direction: 'out' } },
              { mode: 'item', indent: 1, label: 'توصيل طلب', amount: { value: '40.000', direction: 'out' } },
              { mode: 'total', label: 'صافي الربح', amount: { value: '254.750', direction: 'in' } },
            ],
          },
          {
            title: 'شهر فيه خسارة',
            rows: [
              { mode: 'item', label: 'صافي المبيعات', amount: { value: '300.000', direction: 'in' } },
              { mode: 'item', label: 'المصاريف', amount: { value: '440.000', direction: 'out' } },
              { mode: 'total', label: 'خسارتك', amount: { value: '140.000', direction: 'loss' } },
            ],
          },
        ]}
      />
      {/* «كيف حُسبت» (R7 2/08 §4 Q12–Q15، ROUND-FIX ب7): ورقة «فلوسك» —
          صفوف الحساب للقراءة، كل صف بعمليته قبل الاسم (leading). */}
      <Surface>
        <Statement
          items={[
            {
              rows: [
                { mode: 'item', label: 'نقد', leading: '', amount: { value: '42.000' } },
                { mode: 'item', label: 'حساب', leading: '+', amount: { value: '12.500' } },
                { mode: 'item', label: 'لك', leading: '+', amount: { value: '5.000', direction: 'in' } },
                { mode: 'item', label: 'عليك', leading: '−', amount: { value: '3.000', direction: 'out' } },
                { mode: 'item', label: 'رصيد مجهول', leading: '+', amount: { value: null } },
                { mode: 'subtotal', label: 'يبقى لك', leading: '=', amount: { value: '56.500' } },
              ],
            },
          ]}
        />
      </Surface>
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
  // MB5 journeys: the quick-operation row, the expense category, the sale
  // form's name/date/lines, and the return-after-interruption review.
  const [qaMsg, setQaMsg] = useState('');
  // ج9 garden: the grid reports its last press (the pair garden was
  // deleted with its layout — B4, القرار 47; the P6.1 action row has
  // its own page: action-row.tsx).
  const [gridMsg, setGridMsg] = useState('');
  const [presses, setPresses] = useState(0);
  const [cat, setCat] = useState<string | null>(null);
  const [catPresses, setCatPresses] = useState(0);
  const [customer, setCustomer] = useState('');
  const [saleDay, setSaleDay] = useState('2026-11-27');
  // Above the stepper's floor (the lab-live lesson): at 1 the second
  // minus press parks the value at 0 and every retry reads inert.
  const [lineQty, setLineQty] = useState(3);
  const [reviewValue, setReviewValue] = useState<string | null>(null);
  const [reviewState, setReviewState] = useState<'idle' | 'sending' | 'failed'>('idle');
  return (
    <div className="lab-compose-screen" data-ds-check="manage-compose">
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption={ar['role.owner'].text} onPress={() => setNotes((n) => n + 1)} />}
        trailing={<NotificationsButton value={3} onPress={() => setNotes((n) => n + 1)} />}
      />
      <PageHeader label={notes > 0 ? `المالية · ${notes}` : 'المالية'} />
      {/* MB5 §2.1: the quick-actions row rides under the header (the owner's
         decision: the row alone in «مشروعي الآن» والمالية). */}
      <QuickActions
        items={[
          { value: 'sale', label: ar['manage.qaSale'].text, fullLabel: ar['manage.opSale'].text, icon: <OpSaleIcon /> },
          { value: 'collect', label: ar['manage.qaCollectPay'].text, fullLabel: ar['manage.opCollectPay'].text, icon: <OpCollectPayIcon /> },
          { value: 'expense', label: ar['manage.qaExpense'].text, fullLabel: ar['manage.opExpense'].text, icon: <OpExpenseIcon /> },
          { value: 'owner', label: ar['manage.qaOwner'].text, fullLabel: ar['manage.opOwner'].text, icon: <OpOwnerIcon /> },
        ]}
        onPress={(v) => { setQaMsg(v); setPresses((n) => n + 1); }}
      />
      {/* MAIN-SCREENS 3.3 — ج9: the grid (equal tiles, the featured
          petroleum signals, «المزيد» → the all-operations sheet). The
          featured tile's icon carries the Fill weight (the app binds
          the weights, §8.2); nav-orders' package renders it. */}
      <Section label="شبكة العمليات (ج9)" caption={gridMsg ? `آخر ضغطة: ${gridMsg}` : undefined}>
        <QuickActions
          layout="grid"
          items={[
            { value: 'sale', label: ar['manage.qaSale'].text, fullLabel: ar['manage.opSale'].text, featured: true, icon: <NavOrdersIcon weight="fill" /> },
            { value: 'collect', label: ar['manage.qaCollectPay'].text, fullLabel: ar['manage.opCollectPay'].text, icon: <OpCollectPayIcon /> },
            { value: 'expense', label: ar['manage.qaExpense'].text, fullLabel: ar['manage.opExpense'].text, icon: <OpExpenseIcon /> },
            { value: 'owner', label: ar['manage.qaOwner'].text, fullLabel: ar['manage.opOwner'].text, icon: <OpOwnerIcon /> },
          ]}
          onPress={(v) => setGridMsg(v)}
        />
        <QuickActions
          layout="grid"
          label="شبكة مع أكثر من أربعة"
          items={[
            { value: 'sale', label: ar['manage.qaSale'].text, fullLabel: ar['manage.opSale'].text, featured: true, icon: <NavOrdersIcon weight="fill" /> },
            { value: 'collect', label: ar['manage.qaCollectPay'].text, fullLabel: ar['manage.opCollectPay'].text, icon: <OpCollectPayIcon /> },
            { value: 'expense', label: ar['manage.qaExpense'].text, fullLabel: ar['manage.opExpense'].text, icon: <OpExpenseIcon /> },
            { value: 'owner', label: ar['manage.qaOwner'].text, fullLabel: ar['manage.opOwner'].text, icon: <OpOwnerIcon /> },
            /* القرار 85 §4: «تحويل» تبقى بسهميها المتقابلين — بعد أن صارت
               OpCollectPayIcon يدَين بعملة (hand-coins) لصاحبيها،
               أصبح سهم التحويل من TransferIcon وحده. */
            { value: 'transfer', label: 'تحويل', fullLabel: 'تحويل بين الحسابات', icon: <TransferIcon /> },
            { value: 'withdraw', label: 'سحب', fullLabel: 'سحب كاش', icon: <OpOwnerIcon /> },
          ]}
          onPress={(v) => setGridMsg(v)}
        />
      </Section>
      <InsightCard
        title="صافي الربح"
        note="حسب تكلفة منتجاتك"
        sentence={['ربحك ', { money: 312 }, ' د']}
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
      {/* MB5 journeys: the expense form (the category grid) and the sale
         form (the name, the date, the lines) ride the page's forms zone. */}
      <Surface label="نموذج مصروف">
        <div style={{ padding: '12px 16px' }}>
          <ChoiceGrid
            label={ar['manage.fCategory'].text}
            items={[
              { value: 'materials', label: ar['manage.catMaterials'].text },
              { value: 'utilities', label: ar['manage.catUtilities'].text },
              { value: 'gas', label: ar['manage.catGas'].text },
              { value: 'rent', label: ar['manage.catRent'].text },
              { value: 'other', label: ar['manage.catOther'].text },
            ]}
            value={cat}
            onChange={(v) => { setCat(v); setCatPresses((n) => n + 1); }}
          />
          <div role="status"><span className="lab-label">{cat ? `فئة المصروف: ${cat} (${catPresses})` : 'لا فئة مختارة'}</span></div>
        </div>
      </Surface>
      {/* MB5 §2.1: the sale form's line items ride the FORM's own surface
          directly — L4.1/P2: no Surface inside a Surface (#93/check 5);
          the outer form surface IS the row's host (check 6's own contract). */}
      <Surface label="نموذج بيع">
        <div style={{ padding: '12px 16px' }}>
          <NameField label={ar['manage.fCustomer'].text} value={customer} onChange={setCustomer} suggestions={[{ value: 'سلمى الحوراني' }, { value: 'سامر عودة' }, { value: 'أحمد الخطيب' }]} />
          <div style={{ height: 12 }} />
          <DateLine value={saleDay} today="2026-11-27" onChange={setSaleDay} />
          <div style={{ height: 12 }} />
          <LineItemRow
            label="فستان سهرة"
            quantity={lineQty}
            unit={ar['manage.qtyUnitPiece'].text}
            caption={<Money value="25" />}
            onQuantityChange={setLineQty}
            onEdit={() => setQaMsg(ar['manage.aEdit'].text)}
          />
        </div>
      </Surface>
      {/* MB5 §2.9: the return-after-interruption review (P-12).
          L4.1 (#67-4): ReviewCard IS a surface itself (mds-review-card-
          surface) — it never rides inside another Surface. The specimen
          shows the card alone under its section title, as P2 cards do —
          and the card's edge sits on the title's own line (#93/check 37:
          the old 16px padding wrapper pushed the card off its surface's
          start — the alignment rule wants the section title and its
          first surface on ONE start line). */}
      <Section label="العودة بعد الانقطاع">
        <ReviewCard
            label="أبو محمد · طقم صلاة"
            caption="مراجعة حالة الطلب"
            amount={{ value: 18 }}
            choices={[
              { value: 'delivered', label: ar['manage.aDeliver'].text },
              { value: 'cancelled', label: ar['manage.stCancelled'].text },
              { value: 'open', label: ar['manage.rStillOpen'].text },
            ]}
            value={reviewValue}
            resultLabel={reviewValue === 'open' ? ar['manage.rStillOpen'].text : reviewValue === 'cancelled' ? ar['manage.stCancelled'].text : reviewValue === 'delivered' ? ar['manage.aDeliver'].text : undefined}
            saveState={reviewState}
            onChoose={(v) => {
              // The sample stays open on choose and answers with a visible
              // effect (the app would open the P-70 sheet here); no static
              // sending window for the ds-states scan to catch disabled.
              setQaMsg(`اختيار المراجعة: ${v}`);
            }}
            onReopen={() => { setReviewValue(null); setReviewState('idle'); }}
        />
      </Section>
      {/* البند 191: مبلغ بمعنى — «راجع فلوسك» الديون: الباقي «لك» أخضر
          (in) ومواعيد الدفع «عليك» بترولية (out)؛ سعر بطاقة الطلب بلا
          direction يبقى عادياً (§2.5). */}
      <Section label={ar['lab.reviewDirection'].text}>
        <ReviewCard
            label="مؤسسة الخطيب · قماش"
            caption="مراجعة الدين"
            amount={{ value: 275.750, direction: 'in' }}
            choices={[
              { value: 'settled', label: 'سُدّد' },
              { value: 'open', label: 'ما زال قائماً' },
            ]}
          />
      </Section>
      <div className="lab-row lab-row--full" role="status"><span className="lab-label">{qaMsg ? `اختيار سريع: ${qaMsg} (${presses})` : 'لم يُختر بعد'}</span></div>
      <TabBar value={tab} onChange={setTab}>
        <TabBarTab label="مشروعي الآن" icon={NavTodayIcon} onPress={() => setTab(0)} selected={tab === 0} />
        <TabBarTab label="المالية" icon={NavFinanceIcon} onPress={() => setTab(1)} selected={tab === 1} />
        <TabBarTab label="الطلبات" icon={NavOrdersIcon} onPress={() => setTab(2)} selected={tab === 2} />
      </TabBar>
      <div className="lab-row lab-row--full">
        <StatusBadge tone="neutral" label={ar['manage.stCancelled'].text} />
        <Money value={1280} />
      </div>
      <div className="lab-row lab-row--full">
        <div className="lab-touch-row">
          <Button variant="secondary" size="sm" onPress={() => setNotes((n) => n + 1)}>{ar['manage.aDeliver'].text}</Button>
        </div>
      </div>
    </div>
  );
}

/* القرار 75(أ) — the internal hairline between the rows of a LIST
 * surface: every lead kind (mark 44, icon 20, bare), the mixed list,
 * the sub-header break (no line around it), the lone row (no line at
 * all), and the negative controls (a REGULAR surface, cards) that stay
 * lineless. Specimens for the probe at 360×780, fonts 100% and 200%. */
function Decision75DividerGarden() {
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">صفوف بعلامة 44 — الخط من بداية النص (72)</span>
        <Surface density="list">
          {/* ع5 (audit): الصف التدميري — نغمة danger من المكتبة. */}
          <ObjectRow danger leading="س" label="سجّل الخروج" />
          <ObjectRow leading="س" label="سلمى الحوراني" caption="يستحق 30/11 · طلب 1175" value={<Money value="45.000" />} />
          <ObjectRow leading="أ" label="أبو محمد" caption="يستحق 28/11 · طلب 1163" value={<Money value="12.500" />} />
          <ObjectRow leading="ن" label="مؤسسة النورس" caption="يستحق 24/12 · طلب 1201" value={<Money value="8.250" />} />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">صفوف بأيقونة 20 — الخط من بداية النص (48)</span>
        <Surface density="list">
          <ObjectRow leading={<NavTodayIcon size={20} />} label="بياناتي" caption="الاسم ورقم الهاتف" />
          <ObjectRow leading={<NavFinanceIcon size={20} />} label="الإشعارات" caption="مفعّلة" />
          <ObjectRow leading={<NavOrdersIcon size={20} />} label="اللغة" caption="العربية" />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">صفوف بلا مقدمة — الخط من النص (16)</span>
        <Surface density="list">
          <ObjectRow label="سلمى الحوراني · فستان سهرة" caption="اليوم" value="4:00 م" />
          <ObjectRow label="أم أحمد · تعديل مقاس" caption="اليوم" value="6:00 م" />
          <ObjectRow label="ريم · جلسة قياس" caption="غداً" value="11:00 ص" />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">مختلطة — كل خط من نص صفه</span>
        <Surface density="list">
          <ObjectRow leading="س" label="سلمى الحوراني" value={<Money value="45.000" />} />
          <MovementRow label="بيع لرنا العبادي" caption="بيع · درج النقد" value="+25.000 د" direction="in" time="10:40 ص" />
          <ObjectRow label="طباعة" caption="مصروف · درج النقد" value={<Money value={-7} />} />
          <BalanceRow label="مؤسسة الخطيب" caption="التزام مورد" amount={40} ageDays={2} mark="خ" />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">عنوان فرعي بين المجموعتين — لا خط حوله</span>
        <Surface density="list">
          <ObjectRow leading="س" label="سلمى الحوراني" value={<Money value="45.000" />} />
          <ObjectRow leading="أ" label="أبو محمد" value={<Money value="12.500" />} />
          <p className="lab-divider-group-label">غداً</p>
          <ObjectRow leading="ر" label="ريم" value="جلسة قياس" />
          <ObjectRow leading="ل" label="ليان" value="فستان عروس" />
        </Surface>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">صف وحيد — لا خط إطلاقاً</span>
        <Surface density="list">
          <ObjectRow leading="س" label="سلمى الحوراني" value={<Money value="45.000" />} />
        </Surface>
      </div>
      {/* The negative controls: a REGULAR surface with the very same
          rows stays lineless — the hairline lives in density="list"
          alone, and cards keep their own border+spacing separation. */}
      <div className="lab-row lab-row--full"><span className="lab-label">سطح عادي وبطاقات — لا خطوط (الصورة الضدية)</span>
        <Surface>
          <ObjectRow leading="س" label="سلمى الحوراني" value={<Money value="45.000" />} />
          <ObjectRow leading="أ" label="أبو محمد" value={<Money value="12.500" />} />
        </Surface>
      </div>
      {/* 75(ب): the section title now HOLDS its group — 8 from title to
          surface (was 12), the probe's own specimen. */}
      <div className="lab-row lab-row--full"><span className="lab-label">عنوان القسم ← سطحه: 8</span>
        <Section label="المستحقات والالتزامات" caption={57}>
          <Surface density="list">
            <BalanceRow label="سلمى الحوراني" caption="يستحق 30/11" amount={45} mark="س" />
            <BalanceRow label="مؤسسة الخطيب" caption="التزام مورد" amount={40} mark="خ" />
          </Surface>
        </Section>
      </div>
      {/* 75(ج) — the fund tiles specimen for «المالية» (الوكيل الثالث):
          the new Tile option — valueVariant="amount-row" carries the
          balance as the Money line (16/24/600), and the negative rides
          valueTone="problem" (status-problem-fg text, NO background). */}
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — بلطات الصناديق 2× (خيار 75ج للثالث) بثلاثة صناديق قبل قرار الصندوقين</span>
        <div className="mds-tile-grid">
          {/* 78ب/79أ: corner="auto" — زوايا الشبكة الخارجية من موضع
              البلاطة (الفحص 50 يقيسها هندسياً) */}
          <Tile corner="auto" label="درج النقد" value={<Money value={412500} />} valueVariant="amount-row" onPress={() => {}} />
          <Tile corner="auto" label="الحساب البنكي" value={<Money value={210000} />} valueVariant="amount-row" onPress={() => {}} />
          <Tile corner="auto" label="المحفظة" value={<Money value={-27000} />} valueVariant="amount-row" valueTone="problem" onPress={() => {}} />
          <Tile corner="auto" label="الصندوق الرابع" value={<Money value={88000} />} valueVariant="amount-row" onPress={() => {}} />
        </div>
      </div>
    </div>
  );
}

/* البند 152 — عقود شبكة الصناديق على Tile (تطبيق 75ج أ.1): الخلية
 * الرابعة فعل حين الصناديق ثلاثة — valueSlot="none" فلا «—» تحت
 * «تحويل» (العلامة تشريح قراءة والفعل لا يقرأ رقمًا)، والزاوية 28
 * خارجية واحدة لكل بلطة في مواضع الشبكة الأربعة (tone)، وضوء «وصل
 * هنا» (ح26) الذي حملته FundCard قبل الشبكة رجع بعقد landed نفسه.
 * شبكة الشبكة نفسها (minmax(0,1fr) + استعلام الحاوية) تمتلك سلوك
 * الخط الكبير — لا حل مضيف مؤقت بعد الآن.
 */
function BoxesGridGarden() {
  // ت12 demo pattern: press replays the one-shot landing light.
  const [landedOn, setLandedOn] = useState(false);
  return (
    <div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">قديم — ثلاثة صناديق + فعل «تحويل» الرابع (قبل قرار الصندوقين)</span>
        <div className="mds-tile-grid">
          <Tile label="درج النقد" tone="start" value={<Money value={412500} />} valueVariant="amount-row" onPress={() => {}} />
          <Tile label="الحساب البنكي" tone="start-end" value={<Money value={210000} />} valueVariant="amount-row" onPress={() => {}} />
          <Tile label="المحفظة" tone="end-start" value={<Money value={-27000} />} valueVariant="amount-row" valueTone="problem" onPress={() => {}} />
          <Tile label="تحويل" tone="end" valueSlot="none" leading={<TransferIcon size={20} />} trailing="بين الصناديق" onPress={() => {}} />
        </div>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">قديم — ضوء «وصل هنا» (ح26) ببلطات ثلاثة صناديق (قبل قرار الصندوقين): اضغط لتعيد الضوء</span>
        <div className="mds-tile-grid">
          <Tile
            corner="auto"
            label="درج النقد"
            value={<Money value={412500} />}
            valueVariant="amount-row"
            landed={landedOn ? 'frequent' : false}
            onLandedEnd={() => setLandedOn(false)}
            onPress={() => {
              setLandedOn(false);
              window.setTimeout(() => setLandedOn(true), 60);
            }}
          />
          <Tile corner="auto" label="الحساب البنكي" value={<Money value={210000} />} valueVariant="amount-row" onPress={() => {}} />
          <Tile corner="auto" label="لك" value={<Money value={82500} />} valueVariant="amount-row" onPress={() => {}} />
          <Tile corner="auto" label="عليك" value={<Money value={1472000} />} valueVariant="amount-row" valueTone="problem" onPress={() => {}} />
        </div>
      </div>
    </div>
  );
}

/* البند 154 — السطح القابل للضغط (ج.1 «رصيدك»): onPress يجعل جسد
 * السطح كله يفتح وجهته — بلا زر يلفه (لا اسم يبتلع القراءتين)،
 * والضغطة الناشئة داخل زر المصدر المدمج تقف عنده (تفاصيل أدق
 * تبقى لمستخدمها). عدّاد التجربة يبين الفرق: جسد السطح يفتح،
 * والزر المدمج وحده لا يشعل ضغط السطح.
 */
function PressableSurfaceGarden() {
  const [opened, setOpened] = useState(0);
  return (
    <div className="lab-row lab-row--full">
      <span className="lab-label">البند 154 — السطح كله يضغط (ج.1) — جسد السطح يفتح والزر المدمج يقف عنده</span>
      <Surface
        onPress={() => setOpened((n) => n + 1)}
        aria-label="افتح المالية"
      >
        <div className="lab-p3-cells">
          <MetricSmall
            size="sm"
            label="في الصناديق"
            value="12.450"
            trailing="د"
            debt="صندوقان"
            onDismiss={() => setOpened((n) => n + 100)}
          />
          <MetricSmall
            size="sm"
            label="المستحقات والالتزامات"
            value="3.200"
            trailing="د"
            debt="2 متأخرة"
            onDismiss={() => {}}
          />
        </div>
      </Surface>
      <p className="lab-label">فتح المالية من جسد السطح: {opened % 100} مرة — ومن زر المصدر المدمج: {Math.floor(opened / 100)} مرة</p>
    </div>
  );
}

export const manageSections: DomainSection[] = [
  { id: 'order-row', name: 'صف الطلب (مانج)', content: <OrderRowGarden /> },
  { id: 'needs-you', name: 'يتطلب إجراءً (MICRO-R7)', content: <NeedsYouGarden /> },
  { id: 'ledger-row', name: 'صف الحركة (مانج)', content: <LedgerRowGarden /> },
  { id: 'balance-row', name: 'صف المستحق (مانج)', content: <BalanceRowGarden /> },
  { id: 'decision-75-divider', name: 'القرار 75 — الخط الداخلي بين الصفوف', content: <Decision75DividerGarden /> },
  { id: 'insight-card', name: 'بطاقة المؤشر (مانج)', content: <InsightCardGarden /> },
  { id: 'statement', name: 'قائمة الدخل (مانج)', content: <StatementGarden /> },
  { id: 'manage-options', name: 'خيارات مانج (3.9)', content: <ManageOptionsGarden /> },
  { id: 'tiles-boxes-152', name: 'بلطات الصناديق — عقد البند 152 (الفعل بلا «—»، الزوايا الأربع، ووصل هنا)', content: <BoxesGridGarden /> },
  { id: 'surface-press-154', name: 'السطح القابل للضغط — عقد البند 154 (ج.1 «رصيدك»)', content: <PressableSurfaceGarden /> },
  { id: 'manage-compose', name: 'تركيب مالية مانج', content: <ManageFinanceCompose /> },
];
