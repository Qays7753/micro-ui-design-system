/**
 * PanelScreens.tsx — شاشات القائمة الجانبية (conf98 الجزء 3،
 * نماذج design-kit/3-panel) خلف PANEL_NEXT_READY = false.
 *
 * K01 «اللسان مفتوح»: شاشة اليوم (بنية J07 نفسها) خلفها، وفوقها
 * المعتم والقشرة الموحدة AccountPanel بمحتواها من النموذج:
 * رأس «حسابي» 22 والإغلاق عند 44، بطاقة الحساب (أفاتار 64 ورسم
 * المشروع وشارّة كاميرا 14 واسم 18/600 وسطر 13/400)، ثم بطاقات
 * بيضاء 24 بينها عناوين أقسام 14/600 رمادية، وصفوف 64 (أيقونة
 * 20 يمينًا ووصف 13 ونهاية الصف مفتاحًا أو «تعمل»)، وصفوف 56
 * بأيقونة 24 (بدّل الحساب وسجّل الخروج بالأحمر)، وسطر الإصدار
 * آخر المحتوى. المفتاح في نهاية الصف بديل محاكاة بصري (لا مكوّن
 * مكتبة — Switch في القائمة المغلقة عند الوكيل الأول، كالباب:
 * GoogleSlotSim).
 * الإدخال للقياس: ‎?panel=k01 (لا مدخل مستخدم).
 */
import {
  AboutFillIcon,
  AccountUserIcon,
  AmountsFillIcon,
  ArrowBackIcon,
  CameraIcon,
  ChevronDownIcon,
  CloseIcon,
  HelpFillIcon,
  IconButton,
  InstallFillIcon,
  NavMarketIcon,
  NotifyFillIcon,
  ProjectsBadgeIcon,
  SafetyShieldIcon,
  SignOutIcon,
  Switch,
  ToolsCalcIcon,
  UserSwitchIcon,
  ar,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { PROJECTS } from '../../data/workspace';
import { PERSON_OF_ROLE, ROLE_CAPTIONS } from '../AccountPanel';
import { StartFlow } from '../start/StartFlow';
import { useEffect, useState } from 'react';
import { AccountPanel } from './AccountPanel';
import optionProject from '../start/art/option-project.svg?raw';
import './PanelScreens.css';

/** زر رجوع صفحات القائمة الفرعية (K05..K10): دائرة 48 وأيقونة
 *  السهم 24 عند أعلى 48 — النموذج: الأيقونة عند 60 واليمين 20. */
function SubPageBack({ onBack }: { onBack: () => void }) {
  return (
    <div className="sim-ppage-back">
      <IconButton label={ar['button.back'].text} onPress={onBack}>
        <ArrowBackIcon />
      </IconButton>
    </div>
  );
}

/** صفحة فرعية: خلفية canvas وعنوان 28 عند 104 وبطاقات بيضاء 24
 *  عند 16 من الحافتين وصفوف 16 داخلها. */
function SubPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="sim-ppage">
      <h1 className="sim-ppage-title">{title}</h1>
      {children}
    </div>
  );
}

/** بطاقة الصفحة الفرعية (بيضاء 24 عند 16). */
function SubCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`sim-apanel-card sim-ppage-card ${className}`}>{children}</div>;
}

/** صف الصفحة الفرعية: عنوان 16/500 وسطر 13 وقيمة نهاية. */
function SubRow({
  title,
  line,
  end,
  icon,
  className = '',
  onPress,
}: {
  title: string;
  line?: string;
  end?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  onPress?: () => void;
}) {
  return (
    <button
      type="button"
      className={'sim-apanel-row sim-ppage-row ' + className}
      onClick={onPress}
    >
      {icon ? <span className="sim-apanel-row-icon" aria-hidden="true">{icon}</span> : null}
      <span className="sim-apanel-row-text">
        <span className="sim-apanel-row-title">{title}</span>
        {line ? <span className="sim-apanel-row-line">{line}</span> : null}
      </span>
      {end ? <span className="sim-apanel-row-end">{end}</span> : null}
    </button>
  );
}

/** عنوان قسم بين البطاقات (14/600 رمادي). */
function PageSection({ title }: { title: string }) {
  return <h2 className="sim-ppage-section">{title}</h2>;
}

/** صف اللوحة: عنوان وسطر وأيقونة وعنصر نهاية اختياري. */
function PanelRow({
  title,
  line,
  icon,
  circleBg,
  danger = false,
  end,
  small = false,
  onPress,
}: {
  title: string;
  line?: string;
  icon: React.ReactNode;
  /** لون دائرة الأيقونة بلون المجموعة من الرموز (K01). */
  circleBg: string;
  danger?: boolean;
  end?: React.ReactNode;
  small?: boolean;
  onPress?: () => void;
}) {
  /* صف المفاتيح بلا onPress = div حتى لا يتداخل زر داخل زر —
     مفتاح Switch يحمل ضغطه بنفسه على الصف كله (mds-control-row). */
  const Tag: 'button' | 'div' = onPress ? 'button' : 'div';
  return (
    <Tag
      {...(onPress
        ? { type: 'button' as const, onClick: onPress }
        : {})}
      className={
        'sim-apanel-row' +
        (small ? ' sim-apanel-row--f24' : '') +
        (danger ? ' sim-apanel-row-danger' : '')
      }
    >
      {/* النموذج K01: الأيقونة 20 أبيض داخل دائرة 36 بلون المجموعة
          (مرجاني للمشروع، داكن للحساب، أزرق رمادي للتطبيق). */}
      <span className="sim-apanel-row-circle" style={{ background: circleBg }} aria-hidden="true">
        {icon}
      </span>
      <span className="sim-apanel-row-text">
        <span className="sim-apanel-row-title">{title}</span>
        {line ? <span className="sim-apanel-row-line">{line}</span> : null}
      </span>
      {end ? <span className="sim-apanel-row-end">{end}</span> : null}
    </Tag>
  );
}

/** عنوان قسم بين البطاقات (14/600 رمادي). */
function PanelSection({ title }: { title: string }) {
  return <h2 className="sim-apanel-section">{title}</h2>;
}

/** جسم القائمة الحي والقياسي واحد: الأسماء من بيانات المحاكاة
 *  (workspace.PROJECTS وأشخاص الدور من القائمة الحية) — عند تبديل
 *  الدور أو المشروع تتغير القائمة معه. الإغلاق يعيد الأصل عبر
 *  ui/accountPanel (نفس إجراء زر القائمة فجسر رجوع الهاتف يبقى). */
function K01Body({
  onClose,
  onNavigate,
}: {
  onClose?: () => void;
  /** فتح صف شاشته (القياس: setPage؛ الحي: الربط في الجزء 3). */
  onNavigate?: (id: string) => void;
}) {
  const dispatch = useSimDispatch();
  const { amountsHidden, project, role } = useSim();
  const current = PROJECTS.find((pr) => pr.id === project) ?? PROJECTS[0]!;
  const person = PERSON_OF_ROLE[role ?? 'owner']?.name ?? 'مها الفايز';
  const caption = ROLE_CAPTIONS[role ?? 'owner'] ?? 'مالك';
  /* ألوان دوائر المجموعات من الرموز (النموذج K01): مرجاني للمشروع،
     داكن للحساب، أزرق رمادي للتطبيق. */
  const CIRCLE = {
    project: 'var(--mds-color-brand-signal)',
    account: 'var(--mds-color-brand-anchor)',
    app: 'var(--mds-color-brand-data)',
  };
  return (
    <>
      <AccountPanel label="حسابي">
        <div className="sim-apanel-pad">
          {/* الرأس: «حسابي» 22 بداية الاتجاه والإغلاق نهايته. */}
          <div className="sim-apanel-head">
            <h1 className="sim-apanel-title">حسابي</h1>
            <IconButton
              label={ar['button.back'].text}
              onPress={onClose ?? (() => dispatch({ type: 'ui/accountPanel', open: false }))}
            >
              <CloseIcon size={24} />
            </IconButton>
          </div>

          {/* بطاقة الحساب وإعدادات المشروع (100..317). */}
          <div className="sim-apanel-card sim-apanel-card--first">
            <button type="button" className="sim-apanel-account">
              <span className="sim-apanel-avatar" aria-hidden="true">
                <span
                  className="sim-apanel-avatar-art"
                  dangerouslySetInnerHTML={{ __html: optionProject }}
                />
                <span className="sim-apanel-avatar-badge">
                  <CameraIcon size={14} />
                </span>
              </span>
              <span className="sim-apanel-account-text">
                {/* الأسماء من بيانات المحاكاة: المشروع الحالي ومالكه
                    حسب الدور — لا أسماء نموذج ثابتة. */}
                <span className="sim-apanel-account-name">{current.name}</span>
                <span className="sim-apanel-account-sub">{person}، {caption}</span>
              </span>
              <span className="sim-apanel-account-arrow" aria-hidden="true">
                <ChevronDownIcon size={16} />
              </span>
            </button>
            <PanelRow
              title="إعدادات المشروع"
              line="الاسم والصورة"
              circleBg={CIRCLE.project}
              icon={<NavMarketIcon size={20} weight="fill" />}
              onPress={onNavigate ? () => onNavigate('k08') : undefined}
            />
            <PanelRow
              title="أدواتي"
              circleBg={CIRCLE.project}
              icon={<ToolsCalcIcon size={20} />}
            />
          </div>

          <PanelSection title="إعدادات الحساب" />
          <div className="sim-apanel-card">
            <PanelRow
              title="معلوماتي"
              line="الاسم، ورقم الهاتف، وصورتك"
              circleBg={CIRCLE.account}
              icon={<AccountUserIcon size={20} />}
              onPress={onNavigate ? () => onNavigate('k05') : undefined}
            />
            <PanelRow
              title="مشاريعي وأعمالي"
              line="مشروع جديد، ومورّد، وسائق"
              circleBg={CIRCLE.account}
              icon={<ProjectsBadgeIcon size={20} />}
              onPress={onNavigate ? () => onNavigate('k07') : undefined}
            />
            <PanelRow
              title="الدخول والأمان"
              line="حساب Google، وحذف الحساب"
              circleBg={CIRCLE.account}
              icon={<SafetyShieldIcon size={20} />}
              onPress={onNavigate ? () => onNavigate('k06') : undefined}
            />
          </div>

          <PanelSection title="إعدادات التطبيق" />
          <div className="sim-apanel-card">
            <PanelRow
              title="إخفاء المبالغ"
              line={amountsHidden ? 'المبالغ مخفية الآن' : 'المبالغ ظاهرة الآن'}
              circleBg={CIRCLE.app}
              icon={<AmountsFillIcon size={20} />}
              end={
                <Switch
                  selected={amountsHidden}
                  onChange={(v) => dispatch({ type: 'amountsHidden/set', hidden: v })}
                  switchLabel="إخفاء المبالغ"
                />
              }
            />
            <PanelRow
              title="الإشعارات"
              line="الطلبات، والمالية، والتوصيل"
              circleBg={CIRCLE.app}
              icon={<NotifyFillIcon size={20} />}
              end={<span className="sim-apanel-caption">تعمل</span>}
              onPress={onNavigate ? () => onNavigate('k09') : undefined}
            />
            <PanelRow
              title="نزّل مايكرو على هاتفك"
              line="ليفتح مثل أي تطبيق"
              circleBg={CIRCLE.app}
              icon={<InstallFillIcon size={20} />}
            />
            <PanelRow
              title="المساعدة"
              line="أسئلة شائعة، وتواصل معنا"
              circleBg={CIRCLE.app}
              icon={<HelpFillIcon size={20} />}
            />
            <PanelRow
              title="عن مايكرو"
              line="الإصدار، والشروط، والخصوصية"
              circleBg={CIRCLE.app}
              icon={<AboutFillIcon size={20} />}
              onPress={onNavigate ? () => onNavigate('k10') : undefined}
            />
          </div>

          <div className="sim-apanel-card sim-apanel-card--last">
            <PanelRow title="بدّل الحساب" circleBg={CIRCLE.account} icon={<UserSwitchIcon size={20} />} small />
            <PanelRow title="سجّل الخروج" circleBg={CIRCLE.account} icon={<SignOutIcon size={20} />} small danger />
          </div>

          <p className="sim-apanel-version">مايكرو، الإصدار 1.0</p>
        </div>
      </AccountPanel>
    </>
  );
}

/** K01 الحي: اللوحة نفسها فوق الشاشة الحية — بلا خلفية قياس. */
export function SidePanelLive() {
  const { ui } = useSim();
  if (!ui.accountPanel) return null;
  return <K01Body />;
}

/** K01/K02 للقياس: اللسان مفتوح على شاشة اليوم، وK02 حالته
 *  بالمفتاح مشغّلاً (؟panel=k02 يعرضه مشغّلاً). كل صف يفتح
 *  شاشته (k05..k10) والرجوع يعيد إلى اللوحة في المكان نفسه —
 *  اللوحة تبقى محملة مخفية فلا يفقد التمرير مكانه. */
function K01Measure({ variant }: { variant?: 'k02' }) {
  const [page, setPage] = useState<string | null>(null);
  const dispatch = useSimDispatch();
  useEffect(() => {
    if (variant === 'k02') dispatch({ type: 'amountsHidden/set', hidden: true });
  }, [variant, dispatch]);
  return (
    <div className="sim-pscreen">
      {/* الخلفية: شاشة اليوم (النموذج: بنية J07 نفسها). */}
      <StartFlow startScreen="firstOpen" />
      <div className={page ? 'sim-apanel-hidden' : ''}>
        <K01Body onNavigate={setPage} />
      </div>
      {page === 'k05' ? <K05 onBack={() => setPage(null)} /> : null}
      {page === 'k06' ? <K06 onBack={() => setPage(null)} /> : null}
      {page === 'k07' ? <K07 onBack={() => setPage(null)} /> : null}
      {page === 'k08' ? <K08 onBack={() => setPage(null)} /> : null}
      {page === 'k09' ? <K09 onBack={() => setPage(null)} /> : null}
      {page === 'k10' ? <K10 onBack={() => setPage(null)} /> : null}
    </div>
  );
}

/* ── الصفحات الفرعية (K05..K10) — كل صف في اللوحة يفتح شاشته
   والرجوع يعيد إلى اللوحة في المكان نفسه (الصفحة تُركَّب فوقها) ── */

/** K05 معلوماتي: أفاتار 56 وصورتك والاسم ورقم الهاتف (النموذج:
 *  بطاقتان عند 160 h88 و260 h192، والصفوف بحشو 16). */
function K05({ onBack }: { onBack: () => void }) {
  return (
    <SubPage title="معلوماتي">
      <SubPageBack onBack={onBack} />
      <SubCard className="sim-ppage-card--photo">
        <span className="sim-ppage-avatar" aria-hidden="true">س</span>
        <span className="sim-apanel-row-text">
          <span className="sim-apanel-row-title">صورتك</span>
          <span className="sim-apanel-row-line">اختيارية</span>
        </span>
      </SubCard>
      <SubCard>
        <SubRow title="الاسم" line="مها الفايز" />
        <SubRow title="رقم الهاتف" line="079 123 4567" />
        <SubRow title="البريد" line="sa•••@gmail.com" />
      </SubCard>
      <p className="sim-ppage-note sim-ppage-note--flush">
        البريد من حساب Google، ولا يتغير من مايكرو.
      </p>
    </SubPage>
  );
}

/** K06 الدخول والأمان: حساب Google مرتبط وبدّل وسجّل واحذف
 *  (النموذج: بطاقات عند 160 h64 و272 h112 و404 h64، وملاحظة
 *  13 بينها). */
function K06({ onBack }: { onBack: () => void }) {
  return (
    <SubPage title="الدخول والأمان">
      <SubPageBack onBack={onBack} />
      <SubCard>
        <SubRow title="حساب Google" line="sa•••@gmail.com" end={<span className="sim-apanel-badge">مرتبط</span>} />
      </SubCard>
      <p className="sim-ppage-note">كلمة السر عند Google. لا يديرها مايكرو.</p>
      <SubCard>
        <SubRow title="بدّل الحساب" />
        <SubRow title="سجّل الخروج" className="sim-apanel-row-danger" />
      </SubCard>
      <SubCard>
        <SubRow title="احذف الحساب" className="sim-apanel-row-danger" />
      </SubCard>
    </SubPage>
  );
}

/** K07 مشاريعي وأعمالي: مشروعك ثم أعمالك وأنشئ مشروعاً جديداً
 *  (النموذج: بطاقتان عند 188 h184 و420 h128). */
function K07({ onBack }: { onBack: () => void }) {
  return (
    <SubPage title="مشاريعي وأعمالي">
      <SubPageBack onBack={onBack} />
      <PageSection title="مشاريعك" />
      <SubCard>
        <SubRow title="ورشة الياسمين" line="مالك" icon={<span className="sim-ppage-avatar sim-ppage-avatar--sm" aria-hidden="true">و</span>} />
        <SubRow title="مخبز الأصيل" line="مالك" icon={<span className="sim-ppage-avatar sim-ppage-avatar--sm" aria-hidden="true">أ</span>} />
      </SubCard>
      <PageSection title="أعمال أخرى" />
      <SubCard>
        <SubRow title="أبيع للمشاريع" line="اعرض موادك وخدماتك في السوق." />
        <SubRow title="أوصّل الطلبات" line="أوراقك، ثم نراجعها." />
      </SubCard>
      <SubCard>
        <SubRow title="أنشئ مشروعاً جديداً" />
      </SubCard>
    </SubPage>
  );
}

/** K09 الإشعارات: بطاقة «تعمل» بمفتاحها لونها على الصف (النموذج)،
 *  ومجموعات «ماذا يصلك؟» بمفاتيح Switch من المكتبة تعمل باللمس
 *  وتحفظ حالتها، وصف «جرّب إشعاراً». */
function K09({ onBack }: { onBack: () => void }) {
  const [enabled, setEnabled] = useState(true);
  const [groups, setGroups] = useState({
    orders: true,
    finance: true,
    delivery: true,
    market: true,
  });
  return (
    <SubPage title="الإشعارات">
      <SubPageBack onBack={onBack} />
      <SubCard className="sim-ppage-card--lede">
        <span className="sim-apanel-row-text">
          <span className="sim-apanel-row-title">الإشعارات تعمل</span>
          <span className="sim-apanel-row-line">تُعرض بهدوء في أعلى الشاشة.</span>
        </span>
        <Switch
          selected={enabled}
          onChange={setEnabled}
          switchLabel="الإشعارات تعمل"
        />
      </SubCard>
      <PageSection title="ماذا يصلك؟" />
      <SubCard>
        <SubRow
          title="الطلبات"
          line="موعد تسليم قريب، أو متأخر."
          end={
            <Switch
              selected={groups.orders}
              onChange={(v) => setGroups((g) => ({ ...g, orders: v }))}
              switchLabel="إشعارات الطلبات"
            />
          }
        />
        <SubRow
          title="المالية"
          line="دفعة لك أو عليك اقترب موعدها."
          end={
            <Switch
              selected={groups.finance}
              onChange={(v) => setGroups((g) => ({ ...g, finance: v }))}
              switchLabel="إشعارات المالية"
            />
          }
        />
        <SubRow
          title="التوصيل"
          line="حجز قريب، أو تغيّر موعد."
          end={
            <Switch
              selected={groups.delivery}
              onChange={(v) => setGroups((g) => ({ ...g, delivery: v }))}
              switchLabel="إشعارات التوصيل"
            />
          }
        />
        <SubRow
          title="السوق"
          line="ردود على إعلاناتك وأسئلتك."
          end={
            <Switch
              selected={groups.market}
              onChange={(v) => setGroups((g) => ({ ...g, market: v }))}
              switchLabel="إشعارات السوق"
            />
          }
        />
      </SubCard>
      <SubCard>
        <SubRow title="جرّب إشعاراً" />
      </SubCard>
    </SubPage>
  );
}

/** K10 عن مايكرو: الإصدار وما الجديد والشروط والخصوصية
 *  (النموذج: بطاقتان عند 160 h112 و284 h168). */
function K10({ onBack }: { onBack: () => void }) {
  return (
    <SubPage title="عن مايكرو">
      <SubPageBack onBack={onBack} />
      <div className="sim-ppage-lede">
        <span className="sim-apanel-avatar-art" aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: optionProject }} />
      </div>
      <SubCard>
        <p className="sim-ppage-version">الإصدار 1.0، وهو الأحدث.</p>
      </SubCard>
      <SubCard>
        <SubRow title="ما الجديد" />
        <SubRow title="شروط الاستخدام" />
        <SubRow title="سياسة الخصوصية" />
      </SubCard>
    </SubPage>
  );
}

/** K08 إعدادات المشروع: الصورة والاسم و«هكذا يراه غيرك»
 *  (النموذج: بطاقات عند 160 h204 و376 h64 و488 h68، وزر
 *  «غيّر الصورة» نصي 48). */
function K08({ onBack }: { onBack: () => void }) {
  return (
    <SubPage title="إعدادات المشروع">
      <SubPageBack onBack={onBack} />
      <SubCard className="sim-ppage-card--photo">
        <span className="sim-ppage-avatar" aria-hidden="true">
          <span className="sim-apanel-avatar-art"
            dangerouslySetInnerHTML={{ __html: optionProject }} />
        </span>
        <button type="button" className="sim-ppage-textbtn">غيّر الصورة</button>
      </SubCard>
      <SubCard>
        <SubRow title="اسم المشروع" line="ورشة الياسمين" />
      </SubCard>
      <PageSection title="هكذا يراه غيرك" />
      <SubCard>
        <p className="sim-ppage-note sim-ppage-note--card">
          <span className="sim-apanel-row-title">ورشة الياسمين</span>
          <span className="sim-apanel-row-line">في السوق، وعند السائق الذي يحجز معك.</span>
        </p>
      </SubCard>
    </SubPage>
  );
}

/* مداخل القياس: ‎?panel=k01 وكذلك صفحات الفرع وحدها
   (‎?panel=k05 ...) كأن النموذج يُفتح مباشرة. */
const SCREENS: Record<string, () => React.ReactElement> = {
  k01: () => <K01Measure />,
  k02: () => <K01Measure variant="k02" />,
  k05: () => <K05 onBack={() => undefined} />,
  k06: () => <K06 onBack={() => undefined} />,
  k07: () => <K07 onBack={() => undefined} />,
  k08: () => <K08 onBack={() => undefined} />,
  k09: () => <K09 onBack={() => undefined} />,
  k10: () => <K10 onBack={() => undefined} />,
};

export function PanelScreen({ id }: { id: string }) {
  const Screen = SCREENS[id];
  if (!Screen) return null;
  return <Screen />;
}
