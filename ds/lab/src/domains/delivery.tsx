/**
 * delivery.tsx — the B3 delivery wing of the domains lab (plan B). Every
 * interactive example owns real state (owner note §1). Sections: the
 * nine delivery components + the delivery compose page (§4.10).
 *
 * The compose page builds only what exists on this branch; the request
 * sheet's stage-4 pieces (DateQuickChips, TimePicker, PartyPicker) and
 * SlideToConfirm/PhotoUploader do NOT exist yet — their places are left
 * and listed in REPORT-B under «يُكمَّل بعد الدمج».
 */
import { useState } from 'react';
import { MarketFiltersGarden } from './market';
import {
  DriverCard,
  NextActionCard,
  PageHeader, FilterChips, ObjectRow, AgendaList, KeyValueList, EntityMark, OrderRow, StatusBadge,
  Surface,
  SuggestionWell,
  Money,
  RatingStars,
  RouteLine,
  AskButton, Button, ContactBar, ContextBar, DriverApprovalStatus,
  NotificationsButton,
  ProjectSwitcher, Section, StatusTrack,
  HeroSurface, QuickActions,
  FilterBar, FilterGroup, FilterRow, Sheet,
  Toggle, TextField, ActionBar,
  DriverIcon, NavDeliveryIcon, DebtIcon, FavoriteIcon,
  ar, t, IsolatedText,
} from '@micro/ds';
import type { DomainSection } from './index';
import { usePressLog, PressLog } from '../press-log';
import { GOVERNORATE_OPTIONS as GOVERNORATES, DAY_OPTIONS as DAYS, CAR_OPTIONS as CARS } from '../filter-options';

const PHONE = '079 123 4567';
const STAGES = [{ label: 'أُنشئ' }, { label: 'عُيّن السائق' }, { label: 'قيد التنفيذ' }, { label: 'تمّ' }];
/* B3 (السوق 2.1.9): the listing cover's offline data-URI SVG — the
   EntityMark src specimen (أ4's own pattern, a flour-sack stand-in). */
const FLOUR_COVER = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 96 96%27%3E%3Crect width=%2796%27 height=%2796%27 fill=%27%23e8d5b5%27/%3E%3Crect x=%2720%27 y=%2726%27 width=%2756%27 height=%2744%27 rx=%276%27 fill=%27%23c9a978%27/%3E%3Ctext x=%2748%27 y=%2752%27 font-size=%2712%27 text-anchor=%27middle%27 fill=%27%236b4a2a%27%3E50%3C/text%3E%3C/svg%3E';



function StatusTrackGarden() {
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <StatusTrack items={STAGES} value={2} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['orders.active'].text}</span>
        <StatusTrack items={STAGES} value={1} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['issue.title'].text}</span>
        <StatusTrack items={[{ label: 'أُنشئ' }, { label: 'تعذّر', tone: 'problem' }]} value={1} />
      </div>
    </div>
  );
}



function ContactBarGarden() {
  return (
    <div>
      {/* ROUND-FIX §9 (قرار المالك 31/12/2026): `pair="channel"` هو الزوج
          الافتراضي — كل عينات هذا القسم به بلا تمرير `pair`. الزوج القديم
          `links` في كتلة «قديم» آخر القسم. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')}</span>
        <ContactBar value={PHONE} label="عمر الزعبي" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('nav.market')}</span>
        <ContactBar value={PHONE} label="مخبز الأصيل للجملة" market />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.driver')}</span>
        <ContactBar value={PHONE} label="ورشة الياسمين للخياطة" density="large" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['visitor.locked'].text}</span>
        <ContactBar value={PHONE} label="زائر" locked market />
      </div>
      {/* أ5 (DELIVERY 3.1 §2.3.1): the new options, every state. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a5Number'].text}</span>
        <ContactBar value={PHONE} label="عمر الزعبي" showNumber />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a5NumberDriver'].text}</span>
        <ContactBar value={PHONE} label="ورشة الياسمين" showNumber density="large" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a5Message'].text}</span>
        <ContactBar value={PHONE} label="عمر الزعبي" message="مرحباً عمر، سؤال عن طلب اليوم" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a5WaLabel'].text}</span>
        <ContactBar value={PHONE} label="عمر الزعبي" whatsAppLabel={ar['contact.a5WaLabelValue'].text} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a5CallOnly'].text}</span>
        <ContactBar value={PHONE} label="عمر الزعبي" channels="call" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a5NoCall'].text}</span>
        <ContactBar value={PHONE} label="عمر الزعبي" canCall={false} showNumber />
      </div>
      {/* A9 (MARKET 2.1.7, B3): the new options, every state. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.m09Sticky'].text}</span>
        <div className="lab-contact-sticky-stage">
          <ContactBar value={PHONE} label="مخبز الأصيل للجملة" placement="sticky" />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a9Primary'].text}</span>
        <ContactBar value={PHONE} label="مخبز الأصيل" primaryChannel="whatsapp" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a9Status'].text}</span>
        <ContactBar
          value={PHONE}
          label="مخبز الأصيل"
          status={{ text: t('contact.outOfHours', { hours: '9ص–6م' }) }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a9Disabled'].text}</span>
        <ContactBar
          value={PHONE}
          label="مخبز الأصيل"
          status={{ text: t('contact.dailyLimit') }}
          disabled
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a9NumberBottom'].text}</span>
        <ContactBar value={PHONE} label="مخبز الأصيل" showNumber numberLine="bottom" />
      </div>
      {/* القسم 5 من ROUND-FIX: الزوج القديم `links` — عيناته بلا إصلاح. */}
      <div className="lab-row lab-row--full"><span className="lab-label">قديم — الزوج links (زران ثانويان)، بديله الزوج الافتراضي channel</span></div>
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.normal')} — قديم</span>
        <ContactBar value={PHONE} label="عمر الزعبي" pair="links" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a9Primary'].text} — قديم (التفضيل يبدّل المكانين)</span>
        <ContactBar value={PHONE} label="مخبز الأصيل" pair="links" primaryChannel="whatsapp" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['contact.a5WaLabel'].text} — قديم (التسمية تقدّم زرها)</span>
        <ContactBar value={PHONE} label="عمر الزعبي" pair="links" whatsAppLabel={ar['contact.a5WaLabelValue'].text} />
      </div>
    </div>
  );
}

function NextActionCardGarden() {
  const [fired, setFired] = useState<string[]>([]);
  const fire = (n: string) => setFired((f) => [...f, n]);
  return (
    <div>
      {/* إصلاح 16 (02/01/2027): مثال من «يتطلب إجراءً» — رزقة المالك لا
          السائق والتوصيل — بكلمات النموذج المعتمد نفسه (micro-r7/2
          05-needs-you/states/N01: «حصّل 45.000 د من سلمى الحوراني —
          تأخرت 5 أيام، طلب 1172» وزر «سجّل التحصيل»). يُعرض أولًا؛
          عينات التوصيل بعده تبقى كما هي (البطاقة نفسها تُستعمل هناك). */}
      <div className="lab-row lab-row--full" data-ds-check="next-action-owner">
        <span className="lab-label">من «يتطلب إجراءً» — مالك</span>
        <NextActionCard
          status={{ label: 'مبلغ متأخر', tone: 'waiting' }}
          label="بانتظار قرارك"
          sentence="حصّل 45.000 د من سلمى الحوراني"
          explanation="تأخرت 5 أيام، طلب 1172."
          primary={{ label: 'سجّل التحصيل', onPress: () => fire('تحصيل') }}
          deadline="ينتهي غداً 8:00 م"
        />
      </div>
      {/* ت8 (B3): the card's label line — its own name in
          brand-signal-text caption-strong above the badge. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['nextAction.a10Label'].text}</span>
        <NextActionCard
          status={{ label: 'مؤكد', tone: 'waiting' }}
          label="بانتظار قرارك"
          sentence="ركّب الحجز للتوصيل غداً"
          explanation="يبدأ الرد خلال ساعتين من إرسال الطلب."
          primary={{ label: 'أكّد الجلب', onPress: () => fire('أكّد') }}
          secondary={{ label: 'أرسل لسائق آخر', variant: 'text', onPress: () => fire('آخر') }}
          deadline="ينتهي الرد بعد ساعتين"
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['nextAction.a10Confirm'].text}</span>
        <NextActionCard
          status={{ label: 'مؤكد', tone: 'waiting' }}
          sentence="ركّب الحجز للتوصيل غداً"
          explanation="يبدأ الرد خلال ساعتين من إرسال الطلب."
          primary={{ label: 'أكّد الجلب', onPress: () => fire('أكّد') }}
          secondary={{ label: 'أرسل لسائق آخر', variant: 'text', onPress: () => fire('آخر') }}
          deadline="ينتهي الرد بعد ساعتين"
        />
      </div>
      {/* R3 (DIAGNOSIS #106): the step sentence carrying a date and a
          time — the digits ride the shared LTR isolation (the driver's
          booking card shape: «الجلب 27/11/2026 الساعة 7:30 ص»). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.driver')}</span>
        <NextActionCard
          status={{ label: 'مؤكد', tone: 'waiting' }}
          sentence="الجلب 27/11/2026 الساعة 7:30 ص"
          explanation="من متجر المالك إلى المشتري."
          primary={{ label: 'أكّد الجلب', onPress: () => fire('أكّد-موعد') }}
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['nextAction.a10Suggest'].text}</span>
        <NextActionCard
          status={{ label: 'اقتراح', tone: 'info' }}
          sentence="اقترح السائق تغيير السعر."
          explanation="يرد المالك خلال المهلة."
        >
          <SuggestionWell
            section={{
              sentence: 'قارن الجدول المرفق.',
              rows: [
                { label: 'الحالي', value: <Money value={4} /> },
                { label: 'المقترح', value: <Money value={5} /> },
              ],
              approve: { label: 'وافق', variant: 'secondary', onPress: () => fire('وافق') },
            }}
          />
        </NextActionCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['nextAction.a10Own'].text}</span>
        <NextActionCard
          status={{ label: 'اقتراحك', tone: 'info' }}
          sentence="اقتراحك بانتظار رد المالك."
          explanation="الفرق يظهر في الجدول المرفق."
        >
          <SuggestionWell
            section={{
              sentence: 'قارن الجدول المرفق.',
              rows: [
                { label: 'الحالي', value: <Money value={4} /> },
                { label: 'المقترح', value: <Money value={5} /> },
              ],
            }}
          />
        </NextActionCard>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['nextAction.a10Saving'].text}</span>
        <NextActionCard
          status={{ label: 'مؤكد', tone: 'waiting' }}
          sentence="ركّب الحجز للتوصيل غداً"
          primary={{ label: 'أكّد الجلب', onPress: () => fire('حفظ') }}
          saving
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['nextAction.a10Skeleton'].text}</span>
        <NextActionCard status={{ label: 'مؤكد', tone: 'waiting' }} sentence="…" loading />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['nextAction.a10NoAsk'].text}</span>
        <NextActionCard
          status={{ label: 'بانتظار', tone: 'waiting' }}
          sentence="لا مطلوب من هذا الطرف الآن."
          explanation="البطاقة تتحدث عند تحدّث الحجز."
        />
      </div>
      {fired.length ? <div className="lab-row lab-row--full"><span className="lab-label">{fired.join(' ، ')}</span></div> : null}
    </div>
  );
}

function DriverCardGarden() {
  const [favs, setFavs] = useState<string[]>([]);
  const toggle = (n: string) => setFavs((f) => (f.includes(n) ? f.filter((x) => x !== n) : [...f, n]));
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.a9Normal'].text}</span>
        <div className="lab-driver-grid">
          <DriverCard
            name="عمر الزعبي"
            rating={{ value: '4.8', count: 23 }}
            meta="بكب · ماركا · 200 طلب"
            favorite={favs.includes('عمر')}
            onFavorite={() => toggle('عمر')}
            onPress={() => {}}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.a9New'].text}</span>
        <div className="lab-driver-grid">
          <DriverCard
            name="خالد سعيد"
            rating={{ isNew: true }}
            meta="فان · عمّان · 12 طلباً"
            favorite={favs.includes('خالد')}
            onFavorite={() => toggle('خالد')}
            onPress={() => {}}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.a9Self'].text}</span>
        <div className="lab-driver-grid">
          <DriverCard name="أنت" rating={{ value: '4.9', count: 40 }} meta="بكب · عمّان" isSelf onPress={() => {}} />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.a9Route'].text}</span>
        <div className="lab-driver-grid">
          <DriverCard
            name="سامي حماد"
            rating={{ value: '4.7', count: 31 }}
            meta="بكب · ماركا"
            routeHint={{ day: 'الثلاثاء', time: '10:00 ص' }}
            favorite={favs.includes('سامي')}
            onFavorite={() => toggle('سامي')}
            onPress={() => {}}
          />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.a9Preview'].text}</span>
        <div className="lab-driver-grid">
          <DriverCard name="معاينة" rating={{ value: '4.8', count: 8 }} preview />
        </div>
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.a9Fallback'].text}</span>
        <div className="lab-driver-grid">
          <DriverCard
            name="عمر الزعبي"
            initial="ع"
            rating={{ value: '4.8', count: 23 }}
            favorite={favs.includes('عمر-أولي')}
            onFavorite={() => toggle('عمر-أولي')}
            onPress={() => {}}
          />
        </div>
      </div>
      {/* The repair round, item 9: the FAILED-src photo — the URL 404s by
          design, the card drops the img and the initial rides (أ9's own
          onError path, the EntityMark letter rule's sibling). */}
      <div className="lab-row lab-row--full" data-ds-check="driver-photo-fallback">
        <span className="lab-label">{ar['driver.a9PhotoFailed'].text}</span>
        <div className="lab-driver-grid">
          <DriverCard
            name="خالد سعيد"
            photo="/no-such-driver.jpg"
            initial="خ"
            rating={{ isNew: true }}
            meta="فان · عمّان · 12 طلباً"
            onPress={() => {}}
          />
        </div>
      </div>
      {/* The repair round, #39 (DIAGNOSIS-PHONE): the GUEST card — no
          onFavorite, no favorite — carries NO heart at all (DELIVERY 3.3
          part 7: «ولا نجمة مفضلين») while staying fully pressable (the
          press opens the file). Before the fix this card drew a dead
          focusable heart over every guest driver. */}
      <div className="lab-row lab-row--full" data-ds-check="driver-guest">
        <span className="lab-label">{ar['driver.a9Guest'].text}</span>
        <div className="lab-driver-grid">
          <DriverCard
            name="رامي خطيب"
            rating={{ value: '4.6', count: 17 }}
            meta="بكب · عمّان · 90 طلباً"
            onPress={() => {}}
          />
        </div>
      </div>
      {favs.length ? <div className="lab-row lab-row--full"><span className="lab-label">{favs.join(' ، ')}</span></div> : null}
    </div>
  );
}

function RouteLineGarden() {
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['route.a8Before'].text}</span>
        <RouteLine
          from={{ title: 'عمّان، ماركا', address: 'شارع المدارس 4', contactLabel: 'اسأل عن: ماركا' }}
          to={{ title: 'الزرقاء، الرصيفة', address: 'بناية 12' }}
          progress="before"
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['route.a8Carrying'].text}</span>
        <RouteLine
          from={{ title: 'عمّان، ماركا', address: 'شارع المدارس 4' }}
          to={{ title: 'الزرقاء، الرصيفة', address: 'بناية 12' }}
          progress="carrying"
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['route.a8Problem'].text}</span>
        <RouteLine
          from={{ title: 'عمّان، ماركا' }}
          to={{ title: 'الزرقاء، الرصيفة' }}
          progress="carrying"
          tone="problem"
        />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['route.a8Delivered'].text}</span>
        <RouteLine from={{ title: 'عمّان، ماركا' }} to={{ title: 'الزرقاء، الرصيفة' }} progress="delivered" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['route.a8Compact'].text}</span>
        <RouteLine variant="compact" from="ماركا" to="الرصيفة" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['route.a8Provinces'].text}</span>
        <RouteLine variant="provinces" from="عمّان" to="الزرقاء، المفرق" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['route.a8FullDay'].text}</span>
        <RouteLine variant="fullDay" from="عمّان" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['route.a8MapsQuery'].text}</span>
        <RouteLine
          from={{ title: 'عمّان، ماركا', address: 'شارع المدارس 4', mapQuery: 'عمّان، ماركا، شارع المدارس' }}
          to={{ title: 'الرصيفة', mapLocation: { lat: 31.95, lng: 35.9 } }}
          driver
          progress="carrying"
        />
      </div>
    </div>
  );
}

function RatingStarsGarden() {
  const [val, setVal] = useState(0);
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['rating.a7Input'].text}</span>
        <RatingStars mode="input" value={val} onChange={(v) => setVal(v)} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['rating.a7Input2'].text}</span>
        <RatingStars mode="input" value={4} onChange={() => {}} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['rating.a7Display'].text}</span>
        <RatingStars mode="display" value={4} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['rating.a7DisplayZero'].text}</span>
        <RatingStars mode="display" value={0} />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{val ? `${val}` : '—'}</span></div>
    </div>
  );
}




function DriverApprovalStatusGarden() {
  return (
    <div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.pending'].text}</span>
        <DriverApprovalStatus tone="waiting" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.approved'].text}</span>
        <DriverApprovalStatus tone="approved" />
      </div>
      <div className="lab-row lab-row--full"><span className="lab-label">{ar['driver.rejected'].text}</span>
        <DriverApprovalStatus tone="rejected" caption="الرخصة منتهية" />
      </div>
    </div>
  );
}

function DeliveryCompose() {
  // البند 256: أزرار الشريط كانت بلا فعل — كل ضغطة تُكتب في سطر النتيجة تحت الشريط.
  const [barLog, barPress] = usePressLog('الشريط');
  // أ11 (PLAN-DELIVERY): the delivery lab page built FROM COMPONENTS ALONE —
  // the three screens (O-01 directory, O-09 my bookings, O-10 booking detail)
  // with every state. The states gate presses every control — a REAL view
  // swap would remount the whole compose screen mid-scan and the other
  // views' buttons vanish under the probe. So ALL THREE screens render
  // stacked (the frozen-compose lesson every compose page here follows);
  // the segmented control stays interactive-looking but inert, and the
  // three view blocks each carry their screen's heading so the catalog
  // reads top-to-bottom as the three screens.
  const [view] = useState<'drivers' | 'bookings' | 'detail'>('drivers');
  const [favs, setFavs] = useState<string[]>([]);
  const [fires, setFires] = useState<string[]>([]);
  const fire = (n: string) => setFires((f) => [...f, n]);
  const toggleFav = (n: string) => setFavs((f) => (f.includes(n) ? f.filter((x) => x !== n) : [...f, n]));

  return (
    <>
    <div className="lab-compose-screen" data-ds-check="delivery-compose">
      {/* #84 (الملحق ب، ب2): O-09 «حجوزاتي» هي الشاشة الأولى لتبويب
          «التوصيل» — ContextBar + HeroSurface + QuickActions grid من 3
          (المميز «احجز توصيلاً» أولاً، ثم «دليل السائقين» بأيقونة driver†
          بلا شارة، ثم «مبالغ لدى السائقين»)، وأسفلها أقسام O-09. المبدّل
          «السائقون / حجوزاتي» حُذف (ب2) — التبديل بين عملين ليس
          SegmentedControl (P4). */}
      <ContextBar
        label={t('sr.switchProject')}
        leading={<ProjectSwitcher label="ورشة الياسمين للخياطة" caption="متصل" onPress={() => barPress('تغيير المشروع')} />}
        trailing={<><NotificationsButton value={3} onPress={() => barPress('الإشعارات')} /><AskButton onPress={() => barPress('اسأل')} /></>}
      />
        <PressLog text={barLog} />
      <PageHeader label={ar['delivery.myBookings'].text} />
      {/* ب2 wireframe: «بانتظار قرارك 6 / 11 حجوزات قادمة» — the hero
          carries the decision count (variant=status words at
          title-screen); the upcoming count rides the section caption
          below, exactly the O-09 spec's own two numbers. */}
      <HeroSurface
        label={t('title.needsYou')}
        variant="status"
        value={'6 ' + ar['delivery.priceChange'].text}
      />
      <QuickActions
        layout="grid"
        label={ar['delivery.myBookings'].text}
        items={[
          { value: 'book', label: 'احجز توصيلاً', fullLabel: 'احجز توصيلاً', featured: true, icon: <NavDeliveryIcon weight="fill" /> },
          { value: 'drivers', label: ar['delivery.drivers'].text, fullLabel: 'دليل السائقين', icon: <DriverIcon /> },
          { value: 'driver-amounts', label: 'مبالغ لدى السائقين', fullLabel: 'مبالغ لدى السائقين', icon: <DebtIcon /> },
        ]}
        onPress={(v) => fire(v)}
      />

      {/* O-09's own sections (ب2: «حجوزاتي» هي الشاشة الأولى) — stacked
          per the lab's frozen-compose pattern. */}
      {(true || view === 'bookings') && (
        <>
          {/* O-09 item 2: «بانتظار قرارك» — ObjectRow decision rows. */}
          {/* The trailing sm buttons ride the interactive ObjectRow itself
              (the whole row is the touch zone, 23.3's «the 48 zone comes
              from the container row») — the documented lab exemption
              (Button.css's own note; ds-small-screen's floor stays 48
              everywhere else). */}
          <Section label={t('title.needsYou')} caption={2}>
            {/* P1 (#67-3): the rows ride a Surface — a row never sits
                outside its surface host (check 6). */}
            <Surface density="list">
            <ObjectRow
              label={<>عمر الزعبي يطلب <Money value="5" /></>}
              caption={<>بدل <Money value="4" /> في الحجز 20931</>}
              leading={<StatusBadge tone="waiting" label={ar['delivery.priceChange'].text} />}
              trailing={<Button variant="secondary" size="sm" onPress={() => fire('وافق')}>{ar['delivery.approve'].text}</Button>}
              onPress={() => fire('O-10')}
            />
            <ObjectRow
              label="سلّم عمر الزعبي الغرض إلى رنا"
              caption="الحجز 20931"
              leading={<StatusBadge tone="done" label={ar['delivery.arrived'].text} />}
              trailing={<Button variant="secondary" size="sm" onPress={() => fire('لا توجد مشكلة')}>{ar['delivery.allFine'].text}</Button>}
              onPress={() => {}}
            />
            </Surface>
          </Section>
          {/* item 4: «القادمة» — AgendaList days with BookingRow (OrderRow route). */}
          <Section label={ar['delivery.upcoming'].text}>
            <AgendaList
              headerFormat="numeric"
              /* #93/check 10 (C5 + Decision 33 + #86): O-09's upcoming
                 rows are OPERATIONAL booking rows — no entity mark. The
                 component's default letter mark (A7) stays for the
                 calendar-agenda context; the wing opts out here, the same
                 opt-out A7's own gardens use (دين، أجندة). */
              mark={false}
              items={[
                {
                  label: 'اليوم · 06/12/2026',
                  rows: [
                    { label: 'عمر الزعبي', caption: 'ماركا ← الرصيفة', time: '11:30 ص', tone: 'waiting' as const, badge: <StatusBadge tone="waiting" label={ar['delivery.stConfirmed'].text} /> },
                  ],
                },
                {
                  label: 'غداً · 07/12/2026',
                  rows: [
                    { label: 'سامي حماد', caption: 'عمّان ← الزرقاء', time: '10:00 ص', tone: 'neutral' as const, badge: <StatusBadge tone="info" label={ar['delivery.stAwaiting'].text} /> },
                  ],
                },
              ]}
            />
            {/* the BookingRow itself (2.2.12): OrderRow + route + attention.
                #93/check 6: the rows ride a Surface — a row never sits
                outside its surface host (the #67-3 lesson, same as the
                decision rows above).
                البند 168 (جولة متابعة 79): أجندة «القادمة» وسطح صفوف
                الحجز هذا مجموعتان لا مجموعة واحدة — أيامٌ مجمّعة ثم
                عرض الصف نفسه — فالفجوة المقيسة بين السطحين ترتقي إلى
                layout.surface-to-surface: الهامش يساوي الفرق بين
                الرمزين فتكون المسافة المقيسة الرمز نفسه بالضبط
                (فجوة العمود title-to-surface + الهامش = 12). */}
            <Surface className="lab-surface-after-agenda">
            <OrderRow
              label="عمر الزعبي"
              caption={['الجلب 11:30 ص', { label: '', money: 25 }, '20931']}
              route={{ from: 'ماركا', to: 'الرصيفة' }}
              attention
              status={{ label: 'مؤكد', tone: 'waiting' }}
              action={{ label: 'استلمت', onPress: () => fire('استلمت') }}
            />
            <OrderRow
              label="سامي حماد"
              caption={['الجلب غداً 10:00 ص']}
              route={{ from: 'عمّان', to: 'الزرقاء، المفرق' }}
            />
            {/* S-01 (MARKET 2.1.9, B3): the supplier's listing rows —
                the cover mark leads, meta lines under, extra badge,
                «⋯» at the action line's end. */}
            <OrderRow
              label="طحين 50 كغ"
              caption={[{ label: '', money: 5 }, 'الإعلان 20931']}
              leading={<EntityMark size="lg" src={FLOUR_COVER} />}
              status={{ label: 'منشور', tone: 'done' }}
              extraStatus={{ label: 'بانتظار المراجعة', tone: 'waiting' }}
              meta={['السبورة،\u00A0خلدا', 'الجملة', 'المشتري لم يظهر لاستلام الشحنة رغم تكرار الاتصال به على الرقم المسجل في الطلب']}
              action={{ label: 'تم التسليم', onPress: () => fire('استلم السوق') }}
              more={{ label: 'خيارات أخرى', onPress: () => fire('خيارات') }}
            />
            </Surface>
          </Section>
        </>
      )}

      {(true || view === 'detail') && (
        <>
          {/* O-10 item 3: the next action per the state table. */}
          <NextActionCard
            status={{ label: 'مؤكد', tone: 'waiting' }}
            sentence="ركّب الحجز للتوصيل غداً"
            explanation="الجلب 11:30 ص من ماركا."
            primary={{ label: 'أكّد الجلب', onPress: () => fire('أكّد') }}
            secondary={{ label: 'أرسل لسائق آخر', variant: 'text', onPress: () => fire('O-01') }}
            deadline={ar['delivery.deadlineLine'].text}
          />
          {/* item 4: the driver section — EntityMark row + ContactBar showNumber.
              #93/check 6: the row (and its plate block) ride a Surface —
              the row never sits outside its surface host. */}
          <Section label={t('lab.h.driverApprovalStatus')}>
            <Surface>
              <ObjectRow
                label="عمر الزعبي"
                caption="السائق 1042"
                leading={false}
                trailing={<ContactBar value={PHONE} label="عمر الزعبي" showNumber message={ar['delivery.waMessage'].text} />}
              />
              {/* the driver's plate block (post-confirm states). DIAGNOSIS
                  300 (5): the plate's digits ride the shared LTR isolation. */}
              <span className="mds-type-body-strong">{IsolatedText({ text: ar['delivery.plateLabel'].text })}</span>
              <span className="mds-type-caption">{ar['delivery.plateHint'].text}</span>
            </Surface>
          </Section>
          {/* item 5: the order type badge + RouteLine full with the progress paint. */}
          <StatusBadge tone="neutral" label={ar['delivery.orderType'].text} />
          <RouteLine
            from={{ title: 'عمّان، ماركا', address: 'شارع المدارس 4', contactLabel: 'اسأل عن: ماركا' }}
            to={{ title: 'الرصيفة', address: 'بناية 12', contactLabel: 'المستلم: رنا' }}
            progress="carrying"
            driver
          />
          {/* item 6: the dates block (2.2.1) — the compact pair. */}
          <KeyValueList
            items={[
              { label: ar['delivery.pickupAt'].text, value: 'اليوم 11:30 ص' },
              { label: ar['delivery.arriveBy'].text, value: 'قبل 1:00 م' },
              { label: ar['delivery.loadLabel'].text, value: 'كرتونتا حلويات' },
            ]}
          />
        </>
      )}

      {fires.length ? <div className="lab-row lab-row--full"><span className="lab-label">{fires.join(' ، ')}</span></div> : null}
    </div>

    {/* O-01 «دليل السائقين» (ب2) — its OWN compose scope (#93/check 2:
        one screen = one h1 — as a nested div the tool counted both bars
        h1s in one scope). The sub bar carries the SCREEN NAME (Decision
        39/L7: the box is the screen's only h1), not «رجوع». */}
    <div className="lab-compose-screen lab-sub-screen" data-ds-check="delivery-drivers-compose">
    <ContextBar
      label={ar['delivery.drivers'].text}
      leading={<Button variant="text" size="sm" onPress={() => fire('رجوع')}>{'→ ' + ar['delivery.drivers'].text}</Button>}
      trailing={<AskButton onPress={() => fire('اسأل')} />}
    />
    <FilterChips
      layout="cells"
      label={ar['delivery.drivers'].text}
      leading={[]}
      cells={[
        { value: 'from', label: ar['delivery.fFrom'].text, menu: { clearLabel: 'أي محافظة', options: GOVERNORATES.slice(0, 13) } },
        { value: 'to', label: ar['delivery.fTo'].text, menu: { clearLabel: 'أي محافظة', options: GOVERNORATES.slice(0, 13) } },
        { value: 'today', label: ar['delivery.fToday'].text, menu: { clearLabel: 'أي يوم', options: DAYS } },
        { value: 'car', label: ar['delivery.fCar'].text, menu: { clearLabel: 'أي نوع', options: CARS } },
      ]}
      value={favs.includes('favs') ? ['favs'] : []}
      onChange={(vals) => { if (vals.includes('favs')) toggleFav('favs'); }}
      allLabel={t('button.all')}
    />
    {/* سطر النتيجة (O-01): العدد + المسح (فلتران+) + تبديل المفضلين.
        رقاقة المفضلين في نهاية السطر بقرار الملحق ب (أ): «التشغيل والإطفاء
        (المفضلون) ليس خلية — رقاقة واحدة في نهاية سطر النتيجة». الرقاقة
        بنمط المكتبة نفسه (mds-filter-chip): صندوق الزر أرضية اللمس 48 (م3)
        والحبة المرسومة 40 داخله عبر ::after، والقلب Phosphor 2.1.5 —
        لا مدخل خام بعد اليوم (بند 102). */}
    <div className="lab-result-line">
      <span className="mds-type-caption">{'12 ' + (ar['delivery.resultCount'].text)}</span>
      <span className="lab-caption mds-type-caption">امسح الكل</span>
      <button
        type="button"
        className={['lab-fav-toggle', favs.includes('favs') ? 'lab-fav-toggle--selected' : '']
          .filter(Boolean)
          .join(' ')}
        aria-pressed={favs.includes('favs')}
        onClick={() => toggleFav('favs')}
      >
        <FavoriteIcon size={20} weight={favs.includes('favs') ? 'fill' : 'regular'} />
        <span className="lab-fav-toggle-label">{ar['delivery.fFavorites'].text}</span>
      </button>
    </div>
      {/* item 6: the two-column directory grid (2.1.1 item 6). */}
      <div className="lab-driver-grid">
        <DriverCard
          name="عمر الزعبي"
          rating={{ value: '4.8', count: 23 }}
          meta="بكب · ماركا · 200 طلب"
          favorite={favs.includes('عمر')}
          onFavorite={() => toggleFav('عمر')}
          onPress={() => fire('O-10')}
        />
        <DriverCard
          name="خالد سعيد"
          rating={{ isNew: true }}
          meta="فان · عمّان · 12 طلباً"
          favorite={favs.includes('خالد')}
          onFavorite={() => toggleFav('خالد')}
          onPress={() => {}}
        />
        <DriverCard
          name="سامي حماد"
          rating={{ value: '4.7', count: 31 }}
          meta="بكب · ماركا"
          routeHint={{ day: 'الثلاثاء', time: '10:00 ص' }}
          favorite={favs.includes('سامي')}
          onFavorite={() => toggleFav('سامي')}
          onPress={() => {}}
        />
        <DriverCard name="أنت" rating={{ value: '4.9', count: 40 }} meta="بكب · عمّان" isSelf onPress={() => {}} />
        <DriverCard name="معاينة" rating={{ value: '4.8', count: 8 }} preview />
        <DriverCard
          name="عمر الزعبي"
          initial="ع"
          rating={{ value: '4.8', count: 23 }}
          favorite={favs.includes('عمر-أولي')}
          onFavorite={() => toggleFav('عمر-أولي')}
          onPress={() => {}}
        />
      </div>
      {/* O-01's bottom row (ب2 wireframe): «هل تعمل سائقاً؟ قدّم
          كسائق» — the directory's own foot card. */}
      {/* #90's ds-states lesson: a raw <button> without the press
          contract is a silent 23.2 violation — the library's own
          Button carries the pressed surface. */}
      <span className="lab-caption mds-type-caption">هل تعمل سائقاً؟ <Button variant="text" size="sm" onPress={() => fire('قدّم كسائق')}>قدّم كسائق</Button></span>
    </div>
    </>
  );
}

/* MICRO-R7/3-10-search — «حدّد بحثك» (النقطة 10): الشريط فوق النتائج
   وصفحة الخيارات. قطع المكتبة الثلاث (FilterBar وFilterGroup وFilterRow)
   تركّبها الشاشة مع الباقي الموجود: الرقائق FilterChips تلفّ أسطراً داخل
   البطاقة (لا تتمرر)، والمفاتيح Toggle بلا عنوان، وحقول السعر زوجاً
   (mds-filter-pair)، والزر الثابت ActionBar. قواعد القسم 4 كلها مثبتة
   باختبار في SearchFilters.test.tsx؛ هذا المسرح يعرضها حية: السريع يعمل
   فوراً والعدد معه، والصفحة لا تُطبق إلا بزره الثابت (الرجوع بلا تغيير)،
   وسطر «لا نتيجة» وسببُه في الشريط وزر إزالته. */
function SearchFiltersGarden() {
  const [fired, setFired] = useState<string[]>([]);
  const fire = (n: string) => setFired((f) => [...f, n]);
  /* ق1/ق6: الاختيار السريع ينعكس فوراً، والمضيف يعيد ترتيب الصف —
     المختار أولاً. ق5: كل قسم فيه اختيار يُحسب واحداً.
     البنية: ثلاثيات [المفتاح، الكلمة، القسم] ثم .map — حرفية { id: '…' }
     هنا تلتقطها بوابة ds-registry كقسم فهرس (نمط القسم نفسه regex)،
     والاختصار { id } بلا نقطتين لا يُلتقط. */
  const QUICK = ([
    ['amman', 'من عمّان', 0],
    ['zarqa', 'إلى الزرقاء', 0],
    ['works', 'يعمل اليوم', 1],
    ['pickup', 'بكب', 2],
    ['r45', '4.5 وأعلى', 3],
  ] as const).map(([id, label, section]) => ({ id, label, section }));
  const [filters, setFilters] = useState<string[]>([]);
  const toggleFilter = (id: string) =>
    setFilters((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  /* ق5: كل قسم فيه اختيار يُحسب واحداً — أقسام الشريط السريع، ويوم
     السيارة من الصفحة (كل رقائقها قسم واحد)، والمفتاحان قسمان.
     ق6: المختار أولاً بترتيب الصفحة، ثم ما اختير في الصفحة وليس من
     السريعة في أوله (مثل «يوم السبت»)، ثم السريعة غير المختارة. */
  const PAGE_PICKS = [
    ...DAYS.map((d) => ({ id: d.value, label: d.label, section: 10 })),
    ...CARS.map((c) => ({ id: c.value, label: c.label, section: 11 })),
  ];
  const count = new Set(
    [...QUICK, ...PAGE_PICKS].filter((q) => filters.includes(q.id)).map((q) => q.section),
  ).size;
  const toChip = (q: { id: string; label: string }) => ({
    id: q.id,
    label: q.label,
    selected: filters.includes(q.id),
    onPress: () => toggleFilter(q.id),
  });
  const quickRow = [
    ...QUICK.filter((q) => filters.includes(q.id)).map(toChip),
    ...PAGE_PICKS.filter((p) => filters.includes(p.id)).map(toChip),
    ...QUICK.filter((q) => !filters.includes(q.id)).map(toChip),
  ];
  /* L02 عينة ساكنة للعدد الثلاثة لكن كل حبة فيها حية (قانون المختبر:
     لا onPress فارغ أبداً) — الضغط يقلب الحبة ويعيد ترتيب الصف. */
  const [threeSel, setThreeSel] = useState<string[]>(['amman', 'saturday', 'r45']);
  const quickThree = ([
    ['amman', 'من عمّان'],
    ['saturday', 'يوم السبت'],
    ['r45', '4.5 وأعلى'],
    ['zarqa', 'إلى الزرقاء'],
    ['works', 'يعمل اليوم'],
    ['pickup', 'بكب'],
  ] as const).map(([id, label]) => ({
    id,
    label,
    selected: threeSel.includes(id),
    onPress: () => setThreeSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
  })).sort((a, b) => Number(b.selected) - Number(a.selected));
  /* L06 شرائح الزائر نفسها (السائقون بلا زر الإشارة) — الحية كلها. */
  const [guestSel, setGuestSel] = useState<string[]>([]);
  const quickGuest = QUICK.map(({ id, label }) => ({
    id,
    label,
    selected: guestSel.includes(id),
    onPress: () => setGuestSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
  })).sort((a, b) => Number(b.selected) - Number(a.selected));
  /* ق2/ق3: الصفحة الكاملة — المسودة داخلها وحدها؛ الرجوع يخرج بلا
     تغيير، والزر الثابت يطبق ويغلق. */
  const [pageOpen, setPageOpen] = useState(false);
  const [draft, setDraft] = useState<string[]>([]);
  const openPage = () => {
    setDraft(filters);
    setPageOpen(true);
  };
  /* ق8: «لا نتيجة» — إزالة السبب وحده تعيد أكثر النتائج. */
  const [cause, setCause] = useState(true);
  /* عناصر الصفحة: المفتاحان وحقلتا السعر ومسودة الرقائق. */
  const [fixedRoute, setFixedRoute] = useState(false);
  const [savedOnlyPage, setSavedOnlyPage] = useState(false);
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('10');
  const [rowWhere, setRowWhere] = useState(false);
  const [dayChips, setDayChips] = useState<string[]>([]);
  const [carChips, setCarChips] = useState<string[]>([]);
  return (
    <div>
      <div className="lab-note">{t('lab.searchFiltersHint')}</div>
      {/* L01: بلا اختيار — الزر الغامق وبجانبه الإشارة، والسريع يعمل فوراً. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.stNone')}</span>
        <FilterBar
          label={t('searchFilters.open')}
          count={count}
          onOpen={openPage}
          quick={quickRow}
          quickLabel={t('searchFilters.quick')}
          saved={{ label: t('searchFilters.savedOnly'), selected: false, onPress: () => fire(t('searchFilters.savedOnly')) }}
        />
      </div>
      {/* L02: ثلاثة اختيارات — العدد على الزر، والمختار أولاً في الصف. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.stThree')}</span>
        <FilterBar
          label={t('searchFilters.open')}
          count={3}
          onOpen={() => fire(t('searchFilters.open'))}
          quick={quickThree}
          quickLabel={t('searchFilters.quick')}
        />
      </div>
      {/* L06: الزائر — بلا زر الإشارة، وشرائحه شرائح السائقين نفسها
          (المرجع L06: من عمّان، إلى الزرقاء، يعمل اليوم، بكب، 4.5 وأعلى
          — شرائح السوق «أقل من 10 د» ليست هنا، والمبلغ داخل حبة يمر
          عبر Money عند المضيف فلا نصاً خاماً في المختبر). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.stGuest')}</span>
        <FilterBar
          label={t('searchFilters.open')}
          count={0}
          onOpen={() => fire(t('searchFilters.open'))}
          quick={quickGuest}
          quickLabel={t('searchFilters.quick')}
        />
      </div>
      {/* البند 256: نتيجة ضغط شرائح الزائر ظاهرة نصاً أيضاً (عدد المختار)،
          فلا تعتمد قراءة الحياة على صفّ الحبات الذي يعيد ترتيب نفسه. */}
      {guestSel.length ? <div className="lab-row lab-row--full"><span className="lab-label">شرائح الزائر المختارة: {guestSel.length}</span></div> : null}
      {/* داخل الصفحة (P01/P02): البطاقات — صفوف القيم والرقائق اللافّة. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.stChosen')}</span>
        <FilterGroup title={t('searchFilters.route')}>
          <FilterRow
            label={t('searchFilters.fromWhere')}
            value={rowWhere ? 'عمّان' : t('searchFilters.anywhere')}
            chosen={rowWhere}
            onPress={() => setRowWhere((v) => !v)}
          />
          <FilterRow
            label={t('searchFilters.toWhere')}
            value={t('searchFilters.anywhere')}
            chosen={false}
            onPress={() => fire(t('searchFilters.toWhere'))}
          />
        </FilterGroup>
        <FilterGroup title={t('filter.todayWord')}>
          <FilterChips
            label={t('filter.day')}
            leading={DAYS.map((d) => ({ value: d.value, label: d.label }))}
            value={dayChips}
            onChange={setDayChips}
          />
        </FilterGroup>
        <FilterGroup title={t('filter.car')}>
          <FilterChips
            label={t('filter.car')}
            leading={CARS.map((c) => ({ value: c.value, label: c.label }))}
            value={carChips}
            onChange={setCarChips}
          />
        </FilterGroup>
      </div>
      {/* مجموعة المفاتيح بلا عنوان (P01)، وزوج السعر (P05). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('state.default')}</span>
        <FilterGroup>
          <Toggle label="له خط ثابت على الطريق" selected={fixedRoute} onChange={setFixedRoute} />
          <Toggle label="المحفوظون فقط" selected={savedOnlyPage} onChange={setSavedOnlyPage} />
        </FilterGroup>
        <FilterGroup title="السعر بالدينار">
          <div className="mds-filter-pair">
            <TextField label={t('filter.from')} value={priceFrom} onChange={setPriceFrom} />
            <TextField label={t('filter.to')} value={priceTo} onChange={setPriceTo} />
          </div>
        </FilterGroup>
      </div>
      {/* P03: «لا نتيجة» داخل الصفحة — السبب في الشريط وزره يزيله.
          العقد المستقر (.lab-bar-stage كما قسم action-bar): الشريط
          الثابت خارج الورقة يبتلع نقرات البوابات في الصفحة الطويلة،
          فيُعرض ساكناً داخل إطاره — الثابت الحقيقي داخل الورقة أدناه. */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.stNoResult')}</span>
        <div className="lab-bar-stage">
          {cause ? (
            <ActionBar
              label={t('searchFilters.removeCause')}
              emphasis="secondary"
              leadingContent={<p className="mds-filter-none">{t('searchFilters.noResult')}</p>}
              onPress={() => setCause(false)}
            />
          ) : (
            <ActionBar label={t('searchFilters.showDrivers')} onPress={() => setCause(true)} />
          )}
        </div>
      </div>
      {/* ق2/ق3: الصفحة الكاملة نفسها — الرجوع يخرج بلا تغيير، والزر
          الثابت يطبق ويغلق (P01/P02). */}
      <div className="lab-row lab-row--full"><span className="lab-label">{t('searchFilters.pageDemo')}</span>
        <span className="lab-caption mds-type-caption">
          {pageOpen ? 'مفتوحة' : 'مغلقة'} — المطبَّق: {filters.length ? [...QUICK, ...PAGE_PICKS].filter((q) => filters.includes(q.id)).map((q) => q.label).join('، ') : 'لا شيء'}
        </span>
      </div>
      {pageOpen ? (
        <Sheet size="full" label={t('searchFilters.open')} onDismiss={() => setPageOpen(false)}>
          <FilterGroup title={t('searchFilters.route')}>
            <FilterRow
              label={t('searchFilters.fromWhere')}
              value={draft.includes('amman') ? 'عمّان' : t('searchFilters.anywhere')}
              chosen={draft.includes('amman')}
              onPress={() => setDraft((d) => (d.includes('amman') ? d.filter((x) => x !== 'amman') : [...d, 'amman']))}
            />
            <FilterRow
              label={t('searchFilters.toWhere')}
              value={t('searchFilters.anywhere')}
              chosen={false}
              onPress={() => fire(t('searchFilters.toWhere'))}
            />
          </FilterGroup>
          <FilterGroup title={t('filter.todayWord')}>
            <FilterChips
              label={t('filter.day')}
              leading={DAYS.map((d) => ({ value: d.value, label: d.label }))}
              value={draft}
              onChange={setDraft}
            />
          </FilterGroup>
          <FilterGroup title={t('filter.car')}>
            <FilterChips
              label={t('filter.car')}
              leading={CARS.map((c) => ({ value: c.value, label: c.label }))}
              value={draft}
              onChange={setDraft}
            />
          </FilterGroup>
          <FilterGroup title="التقييم">
            <FilterChips
              label="التقييم"
              leading={[
                { value: 'r45', label: '4.5 وأعلى' },
                { value: 'r40', label: '4 وأعلى' },
              ]}
              value={draft}
              onChange={setDraft}
            />
          </FilterGroup>
          {/* ق4: «امسح الكل» تمسح داخل الصفحة فقط (موضعها عند المضيف —
              رأس الصفحة الكاملة ينتظر خيار headerActions في نمط 12). */}
          <Button variant="text" onPress={() => setDraft([])}>{t('searchFilters.clearAll')}</Button>
          {/* ق3: الزر الثابت يطبق ويغلق. */}
          <ActionBar
            label={t('searchFilters.showDrivers')}
            onPress={() => {
              setFilters(draft);
              setPageOpen(false);
            }}
          />
        </Sheet>
      ) : null}
      {fired.length ? <div className="lab-row lab-row--full"><span className="lab-label">{fired.join(' ، ')}</span></div> : null}
    </div>
  );
}

export const deliverySections: DomainSection[] = [
  { id: 'status-track', name: t('lab.h.statusTrack'), content: <StatusTrackGarden /> },
  { id: 'contact-bar', name: t('lab.h.contactBar'), content: <ContactBarGarden /> },
  { id: 'next-action-card', name: ar['nextAction.a10Title'].text, content: <NextActionCardGarden /> },
  /* FIX-LIBRARY 43 (الوكيل الثاني): صفحة تصفية السوق بأمثلة السوق أولًا؛ عيّنات
     السائقين خلفها موسومة (التوصيل مؤجل). */
  { id: 'search-filters', name: t('title.searchFilters'), content: <><MarketFiltersGarden /><div className="lab-row lab-row--full"><span className="lab-label">قديم — أمثلة السائقين (التوصيل مؤجل)</span><SearchFiltersGarden /></div></> },
  { id: 'driver-card', name: ar['driver.a9Title'].text, content: <DriverCardGarden /> },
  { id: 'route-line', name: ar['route.a8Title'].text, content: <RouteLineGarden /> },
  { id: 'rating-stars', name: ar['rating.a7Title'].text, content: <RatingStarsGarden /> },
  { id: 'driver-approval-status', name: t('lab.h.driverApprovalStatus'), content: <DriverApprovalStatusGarden /> },
  { id: 'delivery-compose', name: t('lab.h.deliveryCompose'), content: <DeliveryCompose /> },
];
