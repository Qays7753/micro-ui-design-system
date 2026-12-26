/**
 * StartFlowScreens.tsx — الشاشات السبع الباقية من رحلة الدخول
 * (design-kit/2-start: J03، J04، J07، J08، J09، J12، J13).
 * تبقى خلف START_FLOW_READY = false في featureFlags.ts — لا
 * مدخل من main يصل إليها. الكلمات حرفياً من
 * micro-r3-1/1-words/models/MICRO-START-journey.html
 * (START_SCREENS_TEXTS في startTexts.ts).
 * لا دخول حقيقي ولا شبكة ولا تخزين — المحاكاة تُكمل محليًا.
 *
 * J03 «ليس عندي حساب» — ثلاثة صفوف خيارات + تصفّح بلا حساب.
 * J04 «أنشئ حساب Google» — ثلاث خطوات مرقّمة وزران.
 * J07 «أول شاشة: صاحب مشروع» — لوحة أول فتح وبطاقتا بداية
 *      وشريط المبلغ وTabBar.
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
import { START_SCREENS_TEXTS as T } from './startTexts';

/* ── عناصر مشتركة ────────────────────────────────────── */

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <div className="sim-start-back">
      <IconButton label={ar['button.back'].text} onPress={onBack} />
    </div>
  );
}

/** عمود شاشة قابل للتمرير — عمود 2-start (8.1/8.4) بحد أقصى. */
function ScreenColumn({ children }: { children: React.ReactNode }) {
  return (
    <div className="sim-start-scroll">
      <div className="sim-start-col">{children}</div>
    </div>
  );
}

/* ── J03: ليس عندي حساب ──────────────────────────────── */

export function J03Screen({
  onBack,
  onBrowse,
  onCreate,
}: {
  onBack: () => void;
  onBrowse: () => void;
  onCreate: () => void;
}) {
  const rows = T.noAccount.rows;
  return (
    <ScreenColumn>
      <BackButton onBack={onBack} />
      <StartArt scene="account" space="three-cards" label="هاتف عليه حساب، وبجانبه مفتاح" />
      <h1 className="mds-type-title-screen">{T.noAccount.title}</h1>
      <p className="sim-start-line">{T.noAccount.line}</p>
      <Surface>
        <ObjectRow
          label={rows[0].title}
          caption={rows[0].line}
          leading={false}
          onPress={onBack}
        />
        <ObjectRow
          label={rows[1].title}
          caption={rows[1].line}
          leading={false}
          onPress={onCreate}
        />
        <ObjectRow
          label={rows[2].title}
          caption={rows[2].line}
          leading={false}
          onPress={() => undefined}
        />
      </Surface>
      <Button variant="text" onPress={onBrowse}>{T.noAccount.browse}</Button>
    </ScreenColumn>
  );
}

/* ── J04: أنشئ حساب Google ────────────────────────────── */

export function J04Screen({ onBack }: { onBack: () => void }) {
  return (
    <ScreenColumn>
      <BackButton onBack={onBack} />
      <StartArt scene="account" label="هاتف عليه حساب، وبجانبه مفتاح" />
      <h1 className="mds-type-title-screen">{T.createAccount.title}</h1>
      <p className="sim-start-line">{T.createAccount.line}</p>
      <StepList
        label={T.createAccount.title}
        items={T.createAccount.steps.map((label) => ({ label }))}
      />
      <Button variant="primary" onPress={() => undefined}>{T.createAccount.open}</Button>
      <Button variant="secondary" onPress={() => undefined}>{T.createAccount.send}</Button>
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
    <div className="sim-start-j07" data-sim-role-screen="start-j07">
      <ScreenColumn>
        <p className="sim-start-line sim-start-line--start">{T.firstOpen.screenLabel}</p>
        <h1 className="mds-type-welcome-title">{T.firstOpen.project}</h1>
        <p className="sim-start-line">{T.firstOpen.line}</p>
        <div className="sim-start-tiles">
          <StartCard
            label={T.firstOpen.tiles[0].label}
            line={T.firstOpen.tiles[0].line}
            art={<span aria-hidden="true" className="sim-start-tile-art">١</span>}
            selected
            onPress={onFirstOrder}
          />
          <StartCard
            label={T.firstOpen.tiles[1].label}
            line={T.firstOpen.tiles[1].line}
            art={<span aria-hidden="true" className="sim-start-tile-art">٢</span>}
            onPress={onAsk}
          />
        </div>
        <div className="sim-start-amount-row">
          <span>
            <span className="sim-start-amount-title">{T.firstOpen.amountTitle}</span>
            <span className="sim-start-amount-line">{T.firstOpen.amountLine}</span>
          </span>
          <Button variant="text" onPress={() => undefined}>{T.firstOpen.amountAction}</Button>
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

export function J08Screen({
  onBack,
  onApply,
}: {
  onBack: () => void;
  onApply: () => void;
}) {
  return (
    <ScreenColumn>
      <BackButton onBack={onBack} />
      <StartArt scene="driver" label="سيارة توصيل وبطاقة سائق" />
      <h1 className="mds-type-title-screen">{T.driverStart.title}</h1>
      <p className="sim-start-line">{T.driverStart.line}</p>
      <h2 className="mds-type-title-section">{T.driverStart.gearTitle}</h2>
      <Surface>
        {T.driverStart.gear.map((g) => (
          <ObjectRow key={g} label={g} leading={false} />
        ))}
      </Surface>
      <p className="sim-start-line">{T.driverStart.time}</p>
      <Button variant="primary" onPress={onApply}>{T.driverStart.apply}</Button>
      <Button variant="text" onPress={onBack}>{T.driverStart.later}</Button>
    </ScreenColumn>
  );
}

/* ── J09: السائق ينتظر القبول ─────────────────────────── */

export function J09Screen({ onBack }: { onBack: () => void }) {
  return (
    <ScreenColumn>
      <BackButton onBack={onBack} />
      <StartArt scene="review" label="لوح مراجعة وساعة" />
      <h1 className="mds-type-title-screen">{T.driverWait.title}</h1>
      <p className="sim-start-line">{T.driverWait.line}</p>
      <StepList
        label={T.driverWait.title}
        items={T.driverWait.steps.map((st) => ({
          label: `${st.label} — ${st.line}`,
          state: st.done ? ('done' as const) : ('now' as const),
        }))}
      />
      <Button variant="primary" onPress={() => undefined}>{T.driverWait.notify}</Button>
      <Button variant="text" onPress={onBack}>{T.driverWait.browse}</Button>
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
  const [hidden, setHidden] = useState(false);
  return (
    <SidePanel open onDismiss={onBack}>
      <div className="sim-start-panel-note">
        <ObjectRow label={T.sharedPhone.name} caption={T.sharedPhone.email} leading="س" />
        <ObjectRow
          label={T.sharedPhone.project}
          caption="مشروعك الحالي"
          leading={false}
          selected
        />
        <ObjectRow
          label={T.sharedPhone.hideAmounts}
          leading={false}
          trailing={
            <StatusBadge
              tone={hidden ? 'done' : 'neutral'}
              label={hidden ? 'مخفية' : 'ظاهرة'}
            />
          }
          onPress={() => setHidden(!hidden)}
        />
        <ObjectRow label={T.sharedPhone.settings} leading={false} onPress={onBack} />
        <ObjectRow label={T.sharedPhone.help} leading={false} onPress={onBack} />
        <ObjectRow label={T.sharedPhone.switchAccount} leading={false} onPress={onBack} />
        <ObjectRow label={T.sharedPhone.signOut} leading={false} onPress={onSignedOut} />
      </div>
      <p className="sim-start-terms">{T.sharedPhone.note}</p>
    </SidePanel>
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
        {T.signedOut.title}
        <br />
        {T.signedOut.title2}
      </h1>
      <InlineBanner tone="info" label={T.signedOut.banner} />
      {/* المحاكاة: زر Google يعمل محليًا (لا شبكة ولا دخول حقيقي). */}
      <Button variant="primary" onPress={onSignedIn}>{T.signedOut.continue}</Button>
      <div className="sim-start-links">
        <Button variant="text" onPress={onBrowse}>{T.signedOut.browse}</Button>
        <Button variant="text" onPress={onNoAccount}>{T.signedOut.noAccount}</Button>
      </div>
      <p className="sim-start-terms">{T.signedOut.terms}</p>
    </div>
  );
}
