/**
 * StartFlowScreens.tsx — الشاشات السبع الباقية من رحلة الدخول
 * (design-kit/2-start: J03، J04، J07، J08، J09، J12، J13).
 * تبقى خلف START_FLOW_READY = false في featureFlags.ts — لا
 * مدخل من main يصل إليها. الكلمات حرفياً من
 * micro-r3-1/1-words/models/MICRO-START-journey.html.
 * لا دخول حقيقي ولا شبكة ولا تخزين — المحاكاة تُكمل محليًا.
 *
 * J03 «ليس عندي حساب» — ثلاثة صفوف خيارات + تصفّح بلا حساب.
 * J04 «أنشئ حساب Google» — ثلاث خطوات مرقّمة وزران.
 * J07 «أول شاشة: صاحب مشروع» — لوحة حساب وشريط المبلغ
 *      وبطاقتا «سجّل أول طلب»/«اسأل مايكرو» + صفّا مورّد وتوصيل.
 * J08 «السائق قبل أن يبدأ» — تجهيزات وزران.
 * J09 «السائق ينتظر القبول» — خطوات المراجعة وزران.
 * J12 «هاتف مشترك» — SidePanel بحساب وإعدادات وخروج.
 * J13 «بعد الخروج» — لوحة خروج مع banner وإعادة دخول.
 */
import { useState } from 'react';
import {
  Button,
  IconButton,
  InlineBanner,
  ObjectRow,
  SidePanel,
  StartArt,
  StartCard,
  StatusBadge,
  StepList,
  Surface,
  TabBar,
  TabBarTab,
  ar,
} from '@micro/ds';
import {
  NavDeliveryIcon,
  NavFinanceIcon,
  NavMarketIcon,
  NavOrdersIcon,
  NavTodayIcon,
} from '@micro/ds';

/* ── عناصر مشتركة ────────────────────────────────────── */

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <div className="sim-start-back">
      <IconButton label={ar['button.back'].text} onPress={onBack} />
    </div>
  );
}

/** شاشة من عمود واحد بحد أقصى للعرض — نمط 2-start (8.1/8.4). */
function ScreenColumn({ children }: { children: React.ReactNode }) {
  return (
    <div className="sim-start-j07 sim-start-scroll">
      <div className="sim-start-col">{children}</div>
    </div>
  );
}

/* ── J03: ليس عندي حساب ──────────────────────────────── */

export function J03Screen({
  onBack,
  onBrowse,
}: {
  onBack: () => void;
  onBrowse: () => void;
}) {
  const rows: ReadonlyArray<{
    key: string;
    title: string;
    line: string;
    onPress: () => void;
  }> = [
    {
      key: 'maybe',
      title: 'ربما عندك حساب ولا تعرف',
      line: 'إن كنت تنزّل التطبيقات من متجر Play، فعندك حساب. جرّب الدخول به.',
      onPress: onBack,
    },
    {
      key: 'create',
      title: 'أنشئ حساباً جديداً',
      line: 'مجاني، ويكفيك رقم هاتفك أو بريدك.',
      onPress: () => undefined,
    },
    {
      key: 'forgot',
      title: 'نسيت كلمة السر',
      line: 'تسترجع حسابك من صفحة Google.',
      onPress: () => undefined,
    },
  ];
  return (
    <ScreenColumn>
      <BackButton onBack={onBack} />
      <StartArt scene="account" space="three-cards" label="هاتف عليه حساب، وبجانبه مفتاح" />
      <h1 className="mds-type-title-screen">ليس عندك حساب Google؟</h1>
      <p className="sim-start-line">اختر ما يناسبك، ونساعدك خطوة بخطوة.</p>
      <Surface>
        {rows.map((r) => (
          <ObjectRow
            key={r.key}
            label={r.title}
            caption={r.line}
            leading={false}
            onPress={r.onPress}
          />
        ))}
      </Surface>
      <Button variant="text" onPress={onBrowse}>تصفّح بلا حساب</Button>
    </ScreenColumn>
  );
}

/* ── J04: أنشئ حساب Google ────────────────────────────── */

export function J04Screen({ onBack }: { onBack: () => void }) {
  return (
    <ScreenColumn>
      <BackButton onBack={onBack} />
      <StartArt scene="account" label="هاتف عليه حساب، وبجانبه مفتاح" />
      <h1 className="mds-type-title-screen">أنشئ حساب Google</h1>
      <p className="sim-start-line">تفتح صفحة Google، ثم ترجع إلى هنا.</p>
      <StepList
        label="خطوات إنشاء الحساب"
        items={[
          { label: 'اكتب اسمك وتاريخ ميلادك' },
          { label: 'اختر بريداً جديداً — أو استعمل بريدك الحالي أو رقم هاتفك.' },
          { label: 'ضع كلمة سر، واحفظها عندك — لا يراها مايكرو أبداً.' },
        ]}
      />
      <Button variant="primary" onPress={() => undefined}>افتح صفحة Google</Button>
      <Button variant="secondary" onPress={() => undefined}>أرسل الخطوات لمن يساعدك</Button>
    </ScreenColumn>
  );
}

/* ── J07: أول شاشة — صاحب مشروع ───────────────────────── */

export function J07Screen({
  onFirstOrder,
  onAsk,
}: {
  onFirstOrder: () => void;
  onAsk: () => void;
}) {
  return (
    <div className="sim-start-j07 sim-start-screen" data-sim-role-screen="start-j07">
      <ScreenColumn>
        <p className="sim-start-line sim-start-line--start">مشروعي الآن</p>
        <h1 className="mds-type-welcome-title">ورشة الياسمين</h1>
        <p className="sim-start-line">من أين تحب أن تبدأ؟</p>
        <div className="sim-start-tiles">
          <StartCard
            label="سجّل أول طلب"
            line="يظهر في التقويم بموعده."
            art={<span aria-hidden="true" className="sim-start-tile-art">1</span>}
            selected
            onPress={onFirstOrder}
          />
          <StartCard
            label="اسأل مايكرو"
            line="اكتب أو تكلّم."
            art={<span aria-hidden="true" className="sim-start-tile-art">2</span>}
            onPress={onAsk}
          />
        </div>
        <div className="sim-start-amount-row">
          <span>
            <span className="sim-start-amount-title">كم معك الآن؟</span>
            <span className="sim-start-amount-line">اكتب المبلغ متى شئت.</span>
          </span>
          <Button variant="text" onPress={() => undefined}>اكتبه</Button>
        </div>
      </ScreenColumn>
      <TabBar value={1} onChange={() => undefined}>
        <TabBarTab label="المالية" icon={NavFinanceIcon} onPress={() => undefined} />
        <TabBarTab label="الطلبات" icon={NavOrdersIcon} selected onPress={() => undefined} />
        <TabBarTab label="مشروعي الآن" icon={NavTodayIcon} onPress={() => undefined} />
        <TabBarTab label="التوصيل" icon={NavDeliveryIcon} onPress={() => undefined} />
        <TabBarTab label="السوق" icon={NavMarketIcon} onPress={() => undefined} />
      </TabBar>
    </div>
  );
}

/* ── J08: السائق قبل أن يبدأ ──────────────────────────── */

export function J08Screen({ onBack }: { onBack: () => void }) {
  const gear: ReadonlyArray<{ key: string; title: string; line: string }> = [
    { key: 'photo', title: 'صورة شخصية واضحة لوجهك', line: '' },
    { key: 'id', title: 'هويتك ورقمك الوطني', line: '' },
    { key: 'license', title: 'رخصة القيادة', line: '' },
    { key: 'car', title: 'رخصة السيارة، ورقم اللوحة', line: '' },
  ];
  return (
    <ScreenColumn>
      <BackButton onBack={onBack} />
      <StartArt scene="driver" label="سيارة توصيل وبطاقة سائق" />
      <h1 className="mds-type-title-screen">وصّل لأصحاب المشاريع</h1>
      <p className="sim-start-line">تحدد أسعارك وأيامك، والأجرة لك كاملة.</p>
      <h2 className="mds-type-title-section">جهّز هذه قبل أن تبدأ</h2>
      <Surface>
        {gear.map((g) => (
          <ObjectRow key={g.key} label={g.title} leading={false} />
        ))}
      </Surface>
      <p className="sim-start-line">
        نحو 10 دقائق. ثم تراجع الإدارة طلبك وتتصل بك.
      </p>
      <Button variant="primary" onPress={() => undefined}>ابدأ التقديم</Button>
      <Button variant="text" onPress={onBack}>ليست معي الآن، أكمل لاحقاً</Button>
    </ScreenColumn>
  );
}

/* ── J09: السائق ينتظر القبول ─────────────────────────── */

export function J09Screen({ onBack }: { onBack: () => void }) {
  const steps: ReadonlyArray<{ label: string; line: string; done: boolean }> = [
    { label: 'أرسلت طلبك', line: 'اليوم، 10:42 ص', done: true },
    { label: 'نراجع أوراقك', line: 'نتصل بك على رقم حسابك.', done: false },
    { label: 'تستقبل أول حجز', line: 'يصلك إشعار حين تُقبل.', done: false },
  ];
  return (
    <ScreenColumn>
      <BackButton onBack={onBack} />
      <StartArt scene="review" label="لوح مراجعة وساعة" />
      <h1 className="mds-type-title-screen">نراجع طلبك الآن</h1>
      <p className="sim-start-line">رقمك كسائق 1042. اذكره إن اتصلت بنا.</p>
      <StepList
        label="خطوات المراجعة"
        items={steps.map((st) => ({
          label: st.line ? `${st.label} — ${st.line}` : st.label,
          state: st.done ? ('done' as const) : ('now' as const),
        }))}
      />
      <Button variant="primary" onPress={() => undefined}>فعّل الإشعارات</Button>
      <Button variant="text" onPress={onBack}>تصفّح السوق</Button>
    </ScreenColumn>
  );
}

/* ── J12: هاتف مشترك — SidePanel ──────────────────────── */

export function J12Screen({
  onBack,
  onSignedOut,
}: {
  onBack: () => void;
  onSignedOut: () => void;
}) {
  const [hideAmounts, setHideAmounts] = useState(false);
  return (
    <div className="sim-start-j12">
      {/* رأس الحساب أول المحتوى — نمط لوحة الحساب:
          الاسم والبريد صفًا قراءة داخل اللوحة. */}
      <SidePanel open onDismiss={onBack}>
        <div className="sim-start-panel-note">
          <ObjectRow label="سلمى الحوراني" caption="sa•••@gmail.com" leading="س" />
          <ObjectRow
            label="ورشة الياسمين"
            caption="مشروعك الحالي"
            leading={false}
            selected
          />
          <ObjectRow
            label="أخفِ المبالغ"
            leading={false}
            trailing={
              <StatusBadge
                tone={hideAmounts ? 'done' : 'neutral'}
                label={hideAmounts ? 'مخفية' : 'ظاهرة'}
              />
            }
            onPress={() => setHideAmounts(!hideAmounts)}
          />
          <ObjectRow label="إعدادات الحساب" leading={false} onPress={onBack} />
          <ObjectRow label="المساعدة" leading={false} onPress={onBack} />
          <ObjectRow label="بدّل الحساب" leading={false} onPress={onBack} />
          <ObjectRow label="سجّل الخروج" leading={false} onPress={onSignedOut} />
        </div>
        <p className="sim-start-terms">هاتف مشترك؟ سجّل الخروج حين تنتهي.</p>
      </SidePanel>
    </div>
  );
}

/* ── J13: بعد الخروج ──────────────────────────────────── */

export function J13Screen({
  onSignedIn,
  onBrowse,
  onNoAccount,
}: {
  onSignedIn: () => void;
  onBrowse: () => void;
  onNoAccount: () => void;
}) {
  return (
    <div className="sim-start-j01">
      <StartArt
        scene="welcome"
        space="banner"
        label="مساعد ذكي، وموعد طلب، وصندوق فيه منتجات مشاريع متنوعة، وطرد في طريقه إلى الزبون، ومواد خام على رفوف، وتطريز، ونقود"
      />
      <h1 className="mds-type-welcome-title">
        شغلك كله،<br />
        في مكان واحد
      </h1>
      <InlineBanner tone="info" label="خرجت. لا يظهر شيء من حسابك هنا." />
      <Button variant="primary" onPress={onSignedIn}>المتابعة باستخدام Google</Button>
      <div className="sim-start-links">
        <Button variant="text" onPress={onBrowse}>تصفّح بلا حساب</Button>
        <Button variant="text" onPress={onNoAccount}>ليس عندي حساب</Button>
      </div>
      <p className="sim-start-terms">بالمتابعة توافق على الشروط وسياسة الخصوصية</p>
    </div>
  );
}
