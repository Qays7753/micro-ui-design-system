/**
 * PanelScreens.tsx — شاشات القائمة الجانبية (conf98 الجزء 3،
 * نماذج design-kit/3-panel) خلف PANEL_NEXT_READY = false.
 *
 * K01 «اللسان مفتوح»: شاشة اليوم (بنية J07 نفسها) خلفها، وفوقها
 * لوحة المكتبة SidePanel (MICRO-R7 1/13 القسم 2: الرأس الثابت
 * «حسابي» و✕ من المكوّن بـtitle، والتمرير في mds-side-panel-body
 * وحده، وخط الرأس عند أول تمرير — لا قشرة .sim-apanel ولا رأس
 * يدوي: لا نسختان) بمحتواها من النموذج:
 * بطاقة الحساب (أفاتار 64 ورسم
 * المشروع وشارّة كاميرا 14 واسم 18/600 وسطر 13/400)، ثم بطاقات
 * بيضاء 24 بينها عناوين أقسام 14/600 رمادية، وصفوف 64 (أيقونة
 * 20 يمينًا ووصف 13 ونهاية الصف مفتاحًا أو «تعمل»)، وصفوف 56
 * بأيقونة 24 (بدّل الحساب وسجّل الخروج بالأحمر)، وسطر الإصدار
 * آخر المحتوى. المفتاح في نهاية الصف بديل محاكاة بصري (لا مكوّن
 * مكتبة — Switch في القائمة المغلقة عند الوكيل الأول، كالباب:
 * GoogleSlotSim).
 * تأكيدات الحساب بورقة ConfirmSheet من المكتبة (MICRO-R7 12 §2):
 * السؤال عنوان الورقة وحده، والجملة في .mds-sheet-message،
 * والزران زران حقيقيان آمنان أولاً.
 * الإدخال للقياس: ‎?panel=k01 (لا مدخل مستخدم).
 */
import {
  AboutFillIcon,
  Button,
  CheckSelectIcon,
  EntityMark,
  ConfirmSheet,
  ErrorState,
  ImagePickerIcon,
  InlineBanner,
  ObjectRow,
  OfflineIcon,
  Section,
  Surface,
  AccountUserIcon,
  AmountsFillIcon,
  ArrowBackIcon,
  CameraIcon,
  HelpFillIcon,
  IconButton,
  InstallFillIcon,
  DeviceIcon,
  NavMarketIcon,
  NotifyFillIcon,
  PickerSteeringIcon,
  PlusIcon,
  ProjectsBadgeIcon,
  SafetyShieldIcon,
  SidePanel,
  Skeleton,
  ProjectSwitcher,
  Sheet,
  TrashIcon,
  RowCaretIcon,
  SignOutIcon,
  Switch,
  ToolsCalcIcon,
  UserSwitchIcon,
  ar,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { PROJECT_SWITCH_READY } from '../../state/featureFlags';
import { PROJECTS } from '../../data/workspace';
import { PERSON_OF_ROLE, ROLE_CAPTIONS } from '../AccountPanel';
import { StartFlow } from '../start/StartFlow';
import { HelpScreen } from '../help/HelpScreen';
import { InstallSheet } from '../help/InstallSheet';
import { useEffect, useRef, useState } from 'react';
import { arabicCount } from '../../lib/arabicCount';
import { NameField } from '@micro/ds';
import { LaterMark, simPhotoDataUrl } from '../parts';
import optionProject from '../start/art/option-project.svg?raw';
/* الجولة 4 (الأول): بيانات المشروع المفتوح — تنزيل نسخته و«ابدأ من
   جديد» (البندان 2 و3) في ملف جديد. */
import { DownloadDataRow, WipeProjectSheet } from './ProjectDataSheets';
/* رسمتا StartArt الأصليتان (tile-market وtile-delivery) كاملتان
   داخل المربع — النسختان في assets هنا كانتا ملوّثتين بقتصة HTML
   ألصقت بالملف فأظهرت أجزاء حروف داخل المربع (عيب المنسق 1-1). */
import artSell from '../start/art/tile-market.svg?raw';
import artDeliver from '../start/art/tile-delivery.svg?raw';
import microLogo from './assets/micro-logo.svg?raw';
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
function SubPage({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  /** صنف إضافي على جذر الصفحة (K06: قواعد نموذج R8 §5). */
  className?: string;
}) {
  return (
    <div className={`sim-ppage${className ? ` ${className}` : ''}`}>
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
  lineClass,
  end,
  icon,
  className = '',
  onPress,
}: {
  title: string;
  /** القيمة نصاً أو عقدة (bdi للهاتف والبريد بالاتجاه الصريح). */
  line?: string | React.ReactNode;
  /** صف القيمة (sim-ppage-value-editable بلون brand-text، وfixed ثانوي). */
  lineClass?: string;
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
      {icon ? (
        <span className={className.includes('sim-apanel-row-danger') ? 'sim-apanel-row-icon' : 'sim-apanel-row-icon sim-ppage-row-ic-wrap'} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="sim-apanel-row-text">
        <span className="sim-apanel-row-title">{title}</span>
        {line ? (
          <span className={'sim-apanel-row-line' + (lineClass ? ' ' + lineClass : '')}>
            {line}
          </span>
        ) : null}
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
  /** بلا دائرة (K01: بدّل الحساب وسجّل الخروج) — الأيقونة 24 عارية بلون الصف. */
  bare = false,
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
  bare?: boolean;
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
          (مرجاني للمشروع، داكن للحساب، أزرق رمادي للتطبيق) — وبطاقة
          «بدّل الحساب» الأيقونتان عاريتان 24 بلا دائرة (K01 وM03). */}
      {bare ? (
        <span className="sim-apanel-row-icon" aria-hidden="true">
          {icon}
        </span>
      ) : (
        <span className="sim-apanel-row-circle" style={{ background: circleBg }} aria-hidden="true">
          {icon}
        </span>
      )}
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
 *  الدور أو المشروع تتغير القائمة معه. اللوحة SidePanel من المكتبة
 *  (MICRO-R7 1/13 §2): الرأس الثابت من المكوّن بـtitle وحده،
 *  والإغلاق من مسارها الموحّد (requestDismiss). open من الحالة في
 *  الحي، وثابت في القياس. الإغلاق يعيد الأصل عبر ui/accountPanel
 *  (نفس إجراء زر القائمة فجسر رجوع الهاتف يبقى). */
function K01Body({
  onClose,
  initial,
  open,
}: {
  onClose?: () => void;
  /** الحالة الابتدائية للقياس (‎?panel=k03/k04). */
  initial?: 'k03' | 'k04';
  /** حالة اللوحة في الحي (ui.accountPanel) — القياس يفتحها دائمًا. */
  open?: boolean;
}) {
  const dispatch = useSimDispatch();
  const { amountsHidden, project, role, photos, ui } = useSim();
  const current = PROJECTS.find((pr) => pr.id === project) ?? PROJECTS[0]!;
  /* الاسم المعتمد (تحرير K08 المحفوظ) يظهر في كل مكان — بطاقة
     الحساب وصف المختار في K03 مثل K08، لا الاسم الأساس وحده. */
  const savedName = ui.settingsEdits.nameOverrides[current.id] ?? current.name;
  const person = PERSON_OF_ROLE[role ?? 'owner']?.name ?? 'مها الفايز';
  const caption = ROLE_CAPTIONS[role ?? 'owner'] ?? 'مالك';
  /* MICRO-PANEL-2.0 §6 (الأدوار) — أمر المالك (جولة المكوّنات، البند 1):
   * صاحب المشروع عنوانه مشروعه وسطره «اسمك، ومالك»؛ والمورّد بلا مشروع
   * عنوانه عملُه، والسائق والمراجع عنوانهما اسمهما، وسطر كلٍّ دوره وحده.
   * كان العنوان اسم المشروع الحالي لكل دور، فيرى المورد «Zman Greens»
   * عنواناً له وليس مشروعه. بلا نص جديد: كل كلمة موجودة. */
  const ownsProject = (role ?? 'owner') === 'owner';
  const accountTitle = ownsProject ? savedName : person;
  const accountSub = ownsProject ? `${person}، ${caption}` : caption;
  /** K03: قسم «مشاريعي وأعمالي» مفتوح — قائمة تبديل المشروع في مكانه.
   *  K04: ورقة «صورة المشروع» مفتوحة فوق القائمة. الصفحات الفرعية
   *  (k05..k10) في الحالة (ui.panelPage) للحي والقياس سويًا — الجسر
   *  يغلق الطبقة بالرجوع قبل اللوحة، والعودة تعيد القائمة في موضعها. */
  /* البند 5 (جولة المكوّنات): قائمة المشاريع تفتح تحت رأس البطاقة في
   * مكانها (K03) — حالتها حية الآن لا مقاساً فقط؛ المفتاح يبقى false. */
  const [projectsOpen, setProjectsOpen] = useState(initial === 'k03');
  const [photoOpen, setPhotoOpen] = useState(initial === 'k04');
  /** حذف الصورة بتأكيد (MICRO-PANEL-2.0 §2): الورقة تتبدل بورقة التأكيد. */
  const [photoDelete, setPhotoDelete] = useState(false);
  const hasProjectPhoto = Boolean(ui.settingsEdits.projectLogo ?? photos?.project);
  /** صورة نموذجية للمحاكاة (بلا كاميرا ولا معرض): تُحفظ وتظهر في كل مكان
   *  وتُغلق الورقة — كما كان زر «اختر صورة من جهازك» يفعل. */
  const pickSamplePhoto = (seed: number) => {
    dispatch({ type: 'settings/apply', patch: { projectLogo: simPhotoDataUrl(seed) } });
    setPhotoOpen(false);
  };
  /* البند 3 (أمر الجولة 4) ثم MICRO-R8 §5: ورقة «امسح بيانات المشروع» —
     تفتح من K08 وتحملها K01Body فوق الطبقات (نمط ورقة الصورة). */
  const [freshOpen, setFreshOpen] = useState(false);
  /* علامة «أدواتي» للواجهات التي ليست أدواتها (المورد والمراجع):
     الوجهة الصادقة لا بديل مبتدع — أدواتي شاشة المالك وحده
     (MICRO-TOOLS-1.0 §2.2). */
  const [toolsMark, setToolsMark] = useState(false);
  /* تأكيدات الحساب (الجزء 2 بند 4): لا خروج ولا تبديل ولا حذف بلا
     ورقة تأكيد — ConfirmSheet من المكتبة (12 §2). الدخول شكلي فلا
     ربط حقيقي. */
  const [confirm, setConfirm] = useState<null | 'signout' | 'switch' | 'delete'>(null);
  const closePanel = onClose ?? (() => dispatch({ type: 'ui/accountPanel', open: false }));
  const exitToRoles = () => {
    setConfirm(null);
    dispatch({ type: 'ui/accountPanel', open: false });
    dispatch({ type: 'role/exit' });
  };
  const resetAndExit = () => {
    /* حذف شكلي: تصفير تحريرات القائمة والصور ثم العودة لشاشة الأدوار. */
    dispatch({ type: 'settings/reset' });
    exitToRoles();
  };
  const page = ui.panelPage;
  const openPage = (id: string) => dispatch({ type: 'ui/panelPage', id });
  const closePage = () => dispatch({ type: 'ui/panelPage', id: null });
  /** موضع التمرير: يحفظ عند الإخفاء أو الإغلاق ويستعاد عند الفتح —
      رجوع الهاتف من شاشة فُتحت من القائمة يعيدها في الموضع نفسه. */
  const scrollRef = useRef(0);
  const shellRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ui.accountPanel && !page) {
      const el = shellRef.current?.querySelector('.mds-side-panel-body');
      if (el) el.scrollTop = scrollRef.current;
    }
  }, [ui.accountPanel, page]);
  /* ألوان دوائر المجموعات من الرموز (النموذج K01): مرجاني للمشروع،
     داكن للحساب، أزرق رمادي للتطبيق. */
  const CIRCLE = {
    project: 'var(--mds-color-brand-signal)',
    account: 'var(--mds-color-brand-anchor)',
    app: 'var(--mds-color-brand-data)',
  };
  return (
    <>
      <div
        ref={shellRef}
        onScrollCapture={(e) => {
          const t = e.target as HTMLElement;
          if (t.classList.contains('mds-side-panel-body')) scrollRef.current = t.scrollTop;
        }}
      >
      <SidePanel open={open ?? true} title="حسابي" onDismiss={closePanel} layout="list" className="sim-kpanel">
        <div className="sim-apanel-pad">

          {/* بطاقة الحساب — ثم K03: قائمة التبديل بدل إعدادات المشروع. */}
          <div className="sim-apanel-card sim-apanel-card--first">
            {/* البند 5 (جولة المكوّنات — أمر المالك): رأس البطاقة بشكل K01/K03
                المعتمد (micro-final 3-panel) من مكوّنات المكتبة: صورة 64
                بشارة كاميرا (زر يفتح ورقة الصورة K04 للمالك)، ثم
                ProjectSwitcher — الاسم بtitle-card والشرح والسهم؛ الضغط
                يفتح قائمة المشاريع تحت الرأس في مكانها (K03) خلف
                PROJECT_SWITCH_READY، ودون المفتاح لا سهم (دور واحد).
                الرسم اليدوي للبطاقة حُذف. */}
            <div className="sim-apanel-account">
              <button
                type="button"
                className="sim-apanel-photo"
                aria-label={role === 'owner' ? (ui.settingsEdits.projectLogo ?? photos?.project ? 'غيّر الصورة' : 'أضف صورة') : undefined}
                disabled={role !== 'owner'}
                onClick={() => setPhotoOpen(true)}
              >
                <span className="sim-apanel-avatar" aria-hidden="true">
                  {role === 'owner' ? (
                    <>
                      {ui.settingsEdits.projectLogo ?? photos?.project ? (
                        <img src={ui.settingsEdits.projectLogo ?? photos.project ?? undefined} alt="" />
                      ) : (
                        <span
                          className="sim-apanel-avatar-art"
                          dangerouslySetInnerHTML={{ __html: optionProject }}
                        />
                      )}
                      <span className="sim-apanel-avatar-badge">
                        <CameraIcon size={14} />
                      </span>
                    </>
                  ) : (
                    <span className="sim-apanel-avatar-letter">{person.slice(0, 1)}</span>
                  )}
                </span>
              </button>
              <ProjectSwitcher
                appearance="panel"
                leading={false}
                className="sim-apanel-switcher"
                label={accountTitle}
                caption={accountSub}
                locked={!(PROJECT_SWITCH_READY && ownsProject)}
                expanded={PROJECT_SWITCH_READY && ownsProject ? projectsOpen : undefined}
                /* المفتاح مطفأ على main: المقفول لا يفتح قائمة (القائمة
                   تُقاس وحدها بـ‎?panel=k03). */
                onPress={PROJECT_SWITCH_READY && ownsProject ? () => setProjectsOpen((v) => !v) : () => {}}
              />
            </div>

            {role === 'driver' ? (
              <PanelRow
                title="ملفي كسائق"
                line="الوثائق، والسيارة، والأسعار"
                circleBg={CIRCLE.account}
                icon={<UserSwitchIcon size={20} />}
                onPress={() => {
                  closePanel();
                  dispatch({ type: 'ui/navigate', screen: 'driverFile', kind: 'forward' });
                }}
              />
            ) : role === 'supplier' ? (
              /* §6: صفوف بطاقة المورّد بلا مشروع «إعلاناتي» وحدها — لا
                 «إعدادات المشروع» ولا «أدواتي» (مشروع ليس له). */
              <PanelRow
                title="إعلاناتي"
                circleBg={CIRCLE.project}
                icon={<NavMarketIcon size={20} weight="fill" />}
                onPress={() => {
                  closePanel();
                  dispatch({ type: 'ui/navigate', screen: 'myListings', kind: 'forward' });
                }}
              />
            ) : role === 'reviewer' ? null : projectsOpen ? (
              <div className="sim-apanel-picker">
                {/* البند 5 (جولة المكوّنات): قائمة K03 صفوف ObjectRow من
                    المكتبة — المختار بخلفية الاختيار وعلامة ✓، وكل مشروع
                    آخر صف يبدّل إليه (كان المشروع الآخر ثابتاً بالفهرس
                    فلا عودة إلى الأول). */}
                {PROJECTS.filter((pr) => pr.id === current.id).map((pr) => (
                  <ObjectRow
                    key={pr.id}
                    className="sim-apanel-picked"
                    selected
                    leading={<EntityMark size="md" variant="canvas" value={savedName} src={ui.settingsEdits.projectLogo ?? photos?.project ?? undefined} />}
                    label={savedName}
                    caption={caption}
                    trailing={<CheckSelectIcon size={20} />}
                    data-ds-check="project-switcher-current"
                  />
                ))}
                {PROJECTS.filter((pr) => pr.id !== current.id).map((pr) => (
                  <ObjectRow
                    key={pr.id}
                    leading={<EntityMark size="md" variant="canvas" value={pr.name} />}
                    label={pr.name}
                    caption={pr.id === 'reef' ? 'مالك، حركاته مثال ثابت' : pr.role}
                    onPress={() => {
                      dispatch({ type: 'project/switch', project: pr.id });
                      /* تُغلق القائمة بعد نقر الضغطة نفسه: إغلاقها في
                         pointerup يُسقط الصف من تحت الإصبع فيصيب النقر
                         المُعاد توجيهه صفّ «أدواتي» تحته (البند 264 —
                         نفس عيب ورقة الوقت). */
                      window.setTimeout(() => setProjectsOpen(false), 0);
                    }}
                    data-ds-check="project-switcher-other"
                  />
                ))}
                <ObjectRow
                  leading={<PickerSteeringIcon size={20} />}
                  label="كسائق"
                  caption="نراجع طلبك"
                />
                {PROJECT_SWITCH_READY ? (
                <div className="sim-apanel-row sim-apanel-row--f56">
                  <span className="sim-apanel-row-end" aria-hidden="true">
                    <PlusIcon size={24} />
                  </span>
                  <span className="sim-apanel-row-text">
                    <span className="sim-apanel-row-title">أنشئ مشروعاً جديداً</span>
                  </span>
                </div>
                ) : null}
              </div>
            ) : ownsProject ? (
              <>
                <PanelRow
                  title="إعدادات المشروع"
                  line="الاسم والصورة"
                  circleBg={CIRCLE.project}
                  icon={<NavMarketIcon size={20} weight="fill" />}
                  onPress={() => openPage('k08')}
                />
                <PanelRow
                  title="أدواتي"
                  circleBg={CIRCLE.project}
                  icon={<ToolsCalcIcon size={20} />}
                  /* المنع 1 (27/12): لمسة بلا أثر — أدواتي شاشة المالك
                     وحده (MICRO-TOOLS-1.0 §2.2): المالك يغلق اللوحة
                     ويدخل الشاشة معاً (عقد القائمة الحية نفسه)،
                     والمورد والمراجع علامة صادقة لا زر ميت. */
                  onPress={() => {
                    if (role === 'owner') {
                      closePanel();
                      dispatch({ type: 'ui/navigate', screen: 'tools', kind: 'forward' });
                    }
                  }}
                />
              </>
            ) : null}
          </div>

          <PanelSection title="إعدادات الحساب" />
          <div className="sim-apanel-card">
            <PanelRow
              title="معلوماتي"
              line="الاسم، ورقم الهاتف، وصورتك"
              circleBg={CIRCLE.account}
              icon={<AccountUserIcon size={20} />}
              onPress={() => openPage('k05')}
            />
            <PanelRow
              title="مشاريعي وأعمالي"
              line="مشروع جديد، ومورّد، وسائق"
              circleBg={CIRCLE.account}
              icon={<ProjectsBadgeIcon size={20} />}
              onPress={() => openPage('k07')}
            />
            <PanelRow
              title="الدخول والأمان"
              line="حساب Google، وحذف الحساب"
              circleBg={CIRCLE.account}
              icon={<SafetyShieldIcon size={20} />}
              onPress={() => openPage('k06')}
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
              end={
                <span className="sim-apanel-caption">
                  {role === 'supplier' ? 'متوقفة' : 'مفعّلة'}
                </span>
              }
              onPress={() => openPage('k09')}
            />
            {/* مداخل الثالث (أمر المالك): «نزّل مايكرو» ورقة install
                والصف يخفى في التطبيق المثبّت (standalone)، و«المساعدة»
                انتقال شاشة حقيقي forward بلا openSheet — والجسر يسلّم
                مدخل اللوحة لمدخل الشاشة (replacedPanel). */}
            {typeof window !== 'undefined' &&
            window.matchMedia('(display-mode: standalone)').matches ? null : (
              <PanelRow
                title="نزّل مايكرو على هاتفك"
                line="ليفتح مثل أي تطبيق"
                circleBg={CIRCLE.app}
                icon={<InstallFillIcon size={20} />}
                onPress={() => openPage('install')}
              />
            )}
            <PanelRow
              title="المساعدة"
              line="أسئلة شائعة، وتواصل معنا"
              circleBg={CIRCLE.app}
              icon={<HelpFillIcon size={20} />}
              onPress={() => openPage('help')}
            />
            <PanelRow
              title="عن مايكرو"
              line="الإصدار، والشروط، والخصوصية"
              circleBg={CIRCLE.app}
              icon={<AboutFillIcon size={20} />}
              onPress={() => openPage('k10')}
            />
          </div>

          <div className="sim-apanel-card sim-apanel-card--last">
            {/* بطاقة الخروج (K01 وM03): أيقونتان عاريتان 24 بلا دائرة،
                وسجّل الخروج بلون الخطر — ولا دائرة داكنة تظلّلها. */}
            <PanelRow title="بدّل الحساب" circleBg={CIRCLE.account} icon={<UserSwitchIcon size={24} />} small bare onPress={() => setConfirm('switch')} />
            <PanelRow title="سجّل الخروج" circleBg={CIRCLE.account} icon={<SignOutIcon size={24} />} small bare danger onPress={() => setConfirm('signout')} />
          </div>

          <p className="sim-apanel-version">مايكرو، الإصدار 1.0</p>
        </div>
      </SidePanel>
      {/* تأكيدات الحساب (الجزء 2 بند 4): ConfirmSheet من المكتبة —
          السؤال عنوان الورقة وحده (#41 مرة واحدة: لا عنوان مكرر
          داخل الجسم)، والجملة .mds-sheet-message، والزران زران
          حقيقيان آمنان أولاً (12 §2) — لا نصّان بلا شكل زر. */}
      {confirm ? (
        <ConfirmSheet
          label={confirm === 'delete' ? 'احذف الحساب؟' : confirm === 'switch' ? 'بدّل الحساب؟' : 'سجّل الخروج؟'}
          caption={
            confirm === 'delete'
              ? 'يُحذف حسابك ومشاريعك نهائياً ولا رجوع. تحريرات القائمة تُصفَّر.'
              : confirm === 'switch'
                ? 'سيعيدك إلى شاشة الأدوار لتدخل بحساب آخر.'
                : 'سيعيدك إلى شاشة الأدوار. دخول مايكرو شكلي فلا ربط حقيقي.'
          }
          dismissLabel="إبقاء"
          value={confirm === 'delete' ? 'احذف نهائياً' : confirm === 'switch' ? 'بدّل الآن' : 'سجّل الخروج'}
          destructive
          onPress={confirm === 'delete' ? resetAndExit : exitToRoles}
          onDismiss={() => setConfirm(null)}
        />
      ) : null}
      {/* علامة «أدواتي» للمورد والمراجع — الوجهة الصادقة لا زر ميت
          (أدواتي شاشة المالك وحده: MICRO-TOOLS-1.0 §2.2). */}
      {toolsMark ? (
        <Sheet label="أدواتي" onDismiss={() => setToolsMark(false)}>
          <LaterMark
            name="أدواتي"
            note="أدوات المشروع لواجهة المالك — تُركَّب لواجهتك لاحقاً."
          />
        </Sheet>
      ) : null}
      {/* الطبقات داخل الغلاف مع اللوحة (أشقاؤها لا أولادها) — الممشى
          القاهري للوحة يُعطّل ما عداه فتظل الطبقات تُلمس؛ اللوحة تبقى
          محملة تحتها فموضع التمرير باقٍ، والرجوع زر الشاشة يعيد إلى
          المكان نفسه، ورجوع الهاتف يغلق الطبقة ثم اللوحة (سطر الجسر). */}
      {page ? (
        <>
          {page === 'k05' ? <K05 onBack={closePage} /> : null}
          {page === 'k06' ? (
            <K06
              onBack={closePage}
              onSwitch={() => { closePage(); setConfirm('switch'); }}
              onSignout={() => { closePage(); setConfirm('signout'); }}
              onDelete={() => { closePage(); setConfirm('delete'); }}
            />
          ) : null}
          {page === 'k07' ? <K07 onBack={closePage} /> : null}
          {page === 'k08' ? (
            <K08
              onBack={closePage}
              onOpenPhoto={() => setPhotoOpen(true)}
              onOpenFresh={() => setFreshOpen(true)}
            />
          ) : null}
          {page === 'k09' ? <K09 onBack={closePage} /> : null}
          {page === 'k10' ? <K10 onBack={closePage} /> : null}
          {/* الثالث: المساعدة ونزّل مايكرو كطبقتين داخل القائمة —
              رجوع الهاتف يعيد القائمة (فرع panelPage في الجسر) بلا
              مساس بتوازن الجسر الداخلي. */}
          {page === 'help' ? (
            <div className="sim-apanel-layer" role="region" aria-label="المساعدة">
              <HelpScreen />
            </div>
          ) : null}
          {page === 'install' ? (
            <div className="sim-apanel-layer" role="region" aria-label="نزّل مايكرو على هاتفك">
              <InstallSheet onDismiss={closePage} />
            </div>
          ) : null}
        </>
      ) : null}
      {/* K04: ورقة «صورة المشروع» فوق القائمة — من المكتبة (Sheet).
          خارج الصفحات الفرعية: تفتح وحدها في القياس (‎?panel=k04)
          وفوق K08 في الحي، وتُغلق بلمس الستارة فتعمل القائمة بعدها.
          جولة المكوّنات (أمر المالك، البند 3): الصفوف الثلاثة تعمل —
          «صوّر الآن» و«اختر من الصور» تضعان صورة نموذجية (المحاكاة بلا
          كاميرا ولا معرض) وتغلقان الورقة، و«احذف الصورة» مع صورة فقط
          وبتأكيد (MICRO-PANEL-2.0 §2)، فيعود الرسم. الكلمات نفسها
          التي في ورقة الصورة القديمة (SettingsScreens). */}
      {photoDelete ? (
        <ConfirmSheet
          label="احذف الصورة؟"
          caption="ستُحذف الصورة من هذا الجهاز."
          value="احذف الصورة"
          destructive
          onPress={() => {
            dispatch({ type: 'settings/apply', patch: { projectLogo: null } });
            setPhotoDelete(false);
            setPhotoOpen(false);
          }}
          onDismiss={() => setPhotoDelete(false)}
        />
      ) : photoOpen ? (
      <Sheet label="صورة المشروع" onDismiss={() => setPhotoOpen(false)}>
        <div className="sim-apanel-photo-head">
          <span className="sim-apanel-photo-img" aria-hidden="true">
            <span dangerouslySetInnerHTML={{ __html: optionProject }} />
          </span>
          <div>
            <h1 className="sim-apanel-photo-title">صورة المشروع</h1>
            <p className="sim-apanel-photo-note">
              شعارك، أو منتجك، أو مكانك،
              <br />
              أو صورتك أنت.
            </p>
          </div>
        </div>
        <div className="sim-apanel-photo-card">
          <button
            type="button"
            className="sim-apanel-row sim-apanel-row--f56"
            onClick={() => pickSamplePhoto(3)}
          >
            <span className="sim-apanel-photo-ic" aria-hidden="true">
              <CameraIcon size={24} />
            </span>
            <span className="sim-apanel-row-text">
              <span className="sim-apanel-row-title">التقط صورة</span>
            </span>
          </button>
          <button
            type="button"
            className="sim-apanel-row sim-apanel-row--f56"
            onClick={() => pickSamplePhoto(7)}
          >
            <span className="sim-apanel-photo-ic" aria-hidden="true">
              <ImagePickerIcon size={24} />
            </span>
            <span className="sim-apanel-row-text">
              <span className="sim-apanel-row-title">اختر من الصور</span>
            </span>
          </button>
          {hasProjectPhoto ? (
            <button
              type="button"
              className="sim-apanel-row sim-apanel-row--f56 sim-apanel-row-danger"
              onClick={() => setPhotoDelete(true)}
            >
              <span className="sim-apanel-photo-ic" aria-hidden="true">
                <TrashIcon size={24} />
              </span>
              <span className="sim-apanel-row-text">
                <span className="sim-apanel-row-title">احذف الصورة</span>
              </span>
            </button>
          ) : null}
        </div>
      </Sheet>
      ) : null}
      {/* البند 3 (أمر الجولة 4) ثم MICRO-R8 §5: ورقة «امسح بيانات المشروع» —
          شاشة كتابة size=full فوق القائمة كأشقائها (ورقة الصورة): فشل أي
          خطوة فيها يوقف المسح ولا يمسح شيئاً. */}
      {freshOpen ? (
        <WipeProjectSheet
          variant={ui.phoneCleanupPending ? 'cleanup' : undefined}
          onDismiss={() => setFreshOpen(false)}
          /* بعد نجاح المسح (MICRO-R8 §5): يُغلق اللوح والصفحة والقائمة،
           * وتُفتح «مشروعي الآن» — بشاشة البداية التي يبنيها الثاني للمشروع
           * الفارغ (projectStage). */
          onWiped={() => {
            setFreshOpen(false);
            closePage();
            closePanel();
            dispatch({ type: 'ui/navigate', screen: 'today' });
          }}
        />
      ) : null}
      </div>
    </>
  );
}

/** K01 الحي: اللوحة نفسها فوق الشاشة الحية — بلا خلفية قياس.
    الحضور من خاصية open في SidePanel نفسها (الخروج بحركته ثم
    تُحذف من الشجرة) — لا غلاف يُخفي بالـdisplay فيمسك الخروج. */
export function SidePanelLive() {
  const { ui } = useSim();
  return <K01Body open={ui.accountPanel} />;
}

/** K01/K02 للقياس: اللسان مفتوح على شاشة اليوم، وK02 حالته
 *  بالمفتاح مشغّلاً (؟panel=k02 يعرضه مشغّلاً). كل صف يفتح
 *  شاشته (k05..k10) والرجوع يعيد إلى اللوحة في المكان نفسه —
 *  اللوحة تبقى محملة مخفية فلا يفقد التمرير مكانه. */
function K01Measure({ variant }: { variant?: 'k02' | 'k03' | 'k04' }) {
  const dispatch = useSimDispatch();
  useEffect(() => {
    if (variant === 'k02') dispatch({ type: 'amountsHidden/set', hidden: true });
  }, [variant, dispatch]);
  return (
    <div className="sim-pscreen">
      {/* الخلفية: شاشة اليوم (النموذج: بنية J07 نفسها). */}
      <StartFlow startScreen="firstOpen" />
      {/* الطبقات داخل K01Body من الحالة — القياس والحي نفس الطريق. */}
      <K01Body initial={variant === 'k03' || variant === 'k04' ? variant : undefined} />
    </div>
  );
}

/* ── الصفحات الفرعية (K05..K10) — كل صف في اللوحة يفتح شاشته
   والرجوع يعيد إلى اللوحة في المكان نفسه (الصفحة تُركَّب فوقها) ── */

/** K05 معلوماتي: أفاتار 56 وصورتك والاسم ورقم الهاتف (النموذج:
 *  بطاقتان عند 160 h88 و260 h192، والصفوف بحشو 16). */
function K05({ onBack }: { onBack: () => void }) {
  const dispatch = useSimDispatch();
  const { photos, role } = useSim();
  return (
    <SubPage title="معلوماتي">
      <SubPageBack onBack={onBack} />
      {/* صورة الحساب: أفاتار 56 برسم الشخص وشارّة كاميرا 26 (النموذج) —
          والصورة المحفوظة من state.photos.person إن قُصّت (الثالث). */}
      <SubCard className="sim-ppage-card--photo">
        <button
          type="button"
          className="sim-apanel-row sim-ppage-row"
          onClick={() => {
            dispatch({ type: 'ui/navigate', screen: 'cropPerson', kind: 'forward' });
            dispatch({ type: 'ui/accountPanel', open: false });
          }}
        >
          <span className="sim-apanel-row-icon" aria-hidden="true">
            <span className="sim-ppage-avatar sim-ppage-avatar--photo">
              {photos?.person ? (
                <img src={photos.person} alt="" width={56} height={56} />
              ) : (
                <span className="sim-apanel-avatar-letter">{PERSON_OF_ROLE[role ?? 'owner']?.name?.slice(0, 1) ?? 'م'}</span>
              )}
              <span className="sim-apanel-avatar-badge">
                <CameraIcon size={14} />
              </span>
            </span>
          </span>
          <span className="sim-apanel-row-text">
            <span className="sim-apanel-row-title">صورة الحساب</span>
            <span className="sim-apanel-row-line">اختيارية</span>
          </span>
        </button>
      </SubCard>
      <SubCard>
        {/* القيم القابلة للتعديل بلون brand-text (#0B6A75) — النموذج؛
            والهاتف والبريد في bdi بالاتجاه الصريح (079 123 4567). */}
        <SubRow title="الاسم" line="مها الفايز" lineClass="sim-ppage-value-editable" />
        <SubRow
          title="رقم الهاتف"
          line={
            <bdi dir="ltr" className="sim-ppage-value-editable">
              079 123 4567
            </bdi>
          }
        />
        <SubRow
          title="البريد"
          line={
            <bdi dir="ltr" className="sim-ppage-value-fixed">
              sa•••@gmail.com
            </bdi>
          }
        />
      </SubCard>
      <p className="sim-ppage-note sim-ppage-note--flush">
        البريد من حساب Google، ولا يتغير من مايكرو.
      </p>
    </SubPage>
  );
}

/** K06 الدخول والأمان (MICRO-R8 §5 — النموذج 5-settings D01–D12): بطاقة
 *  حساب Google وفيها «بدّل الحساب» (خروج هذا الهاتف انتقل إلى قسمه فلا
 *  يتكرر)، ثم «أنت هنا الآن» — هذا الهاتف وحده ومعه خروجه — ثم «أجهزة
 *  أخرى»، ثم «احذف الحساب» كما كان. إشعار الإخراج فوق الصفحة تحت
 *  العنوان (D08 وD09). */
function K06({
  onBack,
  onSwitch,
  onSignout,
  onDelete,
  devices = 'default',
}: {
  onBack: () => void;
  onSwitch: () => void;
  /** خروج هذا الهاتف — تأكيده واحد في K01Body كما كان. */
  onSignout: () => void;
  onDelete: () => void;
  /** مجموعة الأجهزة التجريبية: الافتراضية (اسمان معروفان)، أو
   *  `unknown` (لا اسم معروف — D02)، أو `long` (أسماء طويلة — D10)،
   *  أو `alone` (هذا الهاتف وحده — D03). للقياس وحده؛ الحي على
   *  الافتراضية. */
  devices?: DeviceSet;
}) {
  /* إشعار الإخراج (D08 نجح، D09 فشل): يظهر تحت العنوان ويبقى حتى
   *  فعل آخر في الأجهزة أو إغلاق الصفحة. */
  const [banner, setBanner] = useState<DeviceBanner | null>(null);
  return (
    <SubPage title="الدخول والأمان" className="sim-ppage-security">
      {/* الإشعار أول أبناء الصفحة: تحت العنوان مباشرة كما في النموذج
          (D08 وD09) — وزر الرجوع مطلق الموضع فلا يؤثر ترتيبه. */}
      {banner ? <InlineBanner tone={banner.tone} label={banner.text} /> : null}
      <SubPageBack onBack={onBack} />
      <Surface density="list">
        {/* بطاقة حساب Google كما يرسمها النموذج D01 (ما لا يُلمس): الصف
            بلا شعار و«مرتبط» نهايته — الشعار القديم يزاحم العنوان عند
            خط 200% (D12) والنموذج بلا شعار. */}
        <ObjectRow label="حساب Google" caption="sa•••@gmail.com" value="مرتبط" />
        <ObjectRow
          label="بدّل الحساب"
          leading={<UserSwitchIcon size={24} className="sim-ppage-row-ic" />}
          onPress={onSwitch}
        />
      </Surface>
      <p className="sim-ppage-note">كلمة السر عند Google. لا يراها مايكرو.</p>
      <DevicesSection devices={devices} onSignout={onSignout} onBanner={setBanner} />
      <Surface density="list">
        <ObjectRow label="احذف الحساب" danger leading={<TrashIcon size={24} />} onPress={onDelete} />
      </Surface>
      <p className="sim-ppage-note">يُحذف حسابك ومشاريعك نهائياً.</p>
    </SubPage>
  );
}

/* ── MICRO-R8 §5: أجهزة الدخول في «الدخول والأمان» (D01–D12) ─────────── */

/** جهاز دخول — بيانات تجريبية (لا جلسات حقيقية في المحاكاة). الاسم قد
 *  لا يُعرف (null) فيظهر «هاتف آخر» مع تاريخ دخوله؛ والمدينة لا تُعرف
 *  أبداً ولا تُذكر. */
interface DeviceRow {
  id: string;
  /** اسم الجهاز إن عُرف، وإلا null. */
  name: string | null;
  /** «آخر استعمال» بكلام قريب: الآن، أمس، قبل أسبوعين. */
  last: string;
  /** تاريخ الدخول — يظهر حين لا يُعرف الاسم فقط. */
  loggedIn?: string;
}

type DeviceSet = 'default' | 'unknown' | 'long' | 'alone';

const DEVICE_SETS: Record<DeviceSet, { thisPhone: string | null; others: DeviceRow[] }> = {
  default: {
    thisPhone: 'Samsung S25',
    others: [
      { id: 'maha', name: 'آيفون مها', last: 'أمس' },
      { id: 'store', name: 'هاتف المتجر القديم', last: 'قبل أسبوعين' },
    ],
  },
  /* D02: لا نعرف الاسم ولا المدينة — «هاتف آخر» وتاريخ الدخول يفرّق
   *  بينهما، و«هذا الهاتف» بلا سطر ثانٍ. */
  unknown: {
    thisPhone: null,
    others: [
      { id: 'a', name: null, last: 'أمس', loggedIn: '03/11/2026' },
      { id: 'b', name: null, last: 'قبل أسبوعين', loggedIn: '20/06/2026' },
    ],
  },
  /* D10: أسماء طويلة — سطر هذا الهاتف يبقى سطراً واحداً، واسم الآخر
   *  يُخفَّف طرفه، ومع جهاز واحد تكفي «أخرجه» فلا صف للكل. */
  long: {
    thisPhone: 'Samsung Galaxy S25 Ultra 5G Dual SIM',
    others: [
      { id: 'store', name: 'هاتف المتجر القديم عند باب المستودع', last: 'قبل أسبوعين' },
    ],
  },
  /* D03: هذا الهاتف وحده — لا جهاز آخر داخل الحساب. */
  alone: {
    thisPhone: 'Samsung S25',
    others: [],
  },
};

/** عنوان الجهاز: الاسم إن عُرف، وإلا «هاتف آخر». */
const deviceTitle = (d: DeviceRow) => d.name ?? 'هاتف آخر';

/** سطر الجهاز: «آخر استعمال أمس»، وتاريخ الدخول حين لا يُعرف الاسم
 *  فقط: «آخر استعمال أمس، ودخل في 03/11/2026». */
const deviceCaption = (d: DeviceRow) =>
  d.name === null && d.loggedIn !== undefined
    ? `آخر استعمال ${d.last}، ودخل في ${d.loggedIn}`
    : `آخر استعمال ${d.last}`;

/** أيقونة الجهاز من المكتبة (DeviceIcon — هاتف، بدل PhoneIcon سماعة:
 *  README §5 «تبديل»؛ رسمها رسم النموذج D01). */
const DEVICE_ICON = <DeviceIcon size={24} />;

/** اسم العدد في تأكيد الكل: «جهازين» مثنى، و«3 أجهزة» جمع القلة. */
const DEVICE_NOUN = { one: 'جهاز', two: 'جهازين', few: 'أجهزة', many: 'جهازاً' } as const;

type DeviceBanner = { tone: 'done' | 'problem'; text: string };

/** «أجهزة أخرى»: تحميل هيكل (D04)، وفشل الجلب بمفتاح «بلا اتصال»
 *  مع «أعد المحاولة» (D05)، والقائمة وفيها «أخرجه» لكل جهاز (بتأكيد
 *  واحد D06)، وصف «أخرج الأجهزة الأخرى كلها» حين يوجد جهازان أو أكثر
 *  (بتأكيد D07) — وهذا الهاتف يبقى داخلاً دائماً، فلا عودة إلى شاشة
 *  الأدوار. الفشل بمفتاح «خطأ في الحفظ»: الجهاز يبقى في القائمة
 *  والإشعار يقول «لم يخرج…» (D09). */
function DevicesSection({
  devices = 'default',
  onSignout,
  onBanner,
}: {
  devices?: DeviceSet;
  onSignout: () => void;
  onBanner: (banner: DeviceBanner | null) => void;
}) {
  const state = useSim();
  const set = DEVICE_SETS[devices];
  /* الفتح يبدأ هيكلاً (الحالة الابتدائية نفسها) والمحاولة تعيد الهيكل
   *  من معالج الحدث — والمؤقت وحده يقرر النتيجة عند إطلاقه. */
  const [phase, setPhase] = useState<'loading' | 'loaded' | 'failed'>('loading');
  const [removed, setRemoved] = useState<string[]>([]);
  /* التأكيد المفتوح: معرّف الجهاز، أو «all» للباقي كلها. */
  const [ask, setAsk] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const offline = state.toggles.offline;
  const slow = state.toggles.slow;
  const saveError = state.toggles.saveError;
  useEffect(() => {
    const t = window.setTimeout(
      () => setPhase(offline ? 'failed' : 'loaded'),
      slow ? 2500 : 600,
    );
    return () => window.clearTimeout(t);
  }, [attempt, offline, slow]);
  const retry = () => {
    onBanner(null);
    setPhase('loading');
    setAttempt((a) => a + 1);
  };
  const others = set.others.filter((d) => !removed.includes(d.id));
  /* الصف «أخرج الأجهزة الأخرى كلها» حين يوجد جهازان أو أكثر؛ مع جهاز
   *  واحد يكفي «أخرجه». وتحتهما جملة «أنت تبقى داخلاً» (D01 وD10). */
  const showAll = others.length >= 2;
  const confirming = ask === null || ask === 'all' ? null : (set.others.find((d) => d.id === ask) ?? null);
  const confirm = () => {
    /* الفشل بمفتاح «خطأ في الحفظ»: لا يُخرج شيء، والقائمة كما هي. */
    if (saveError) {
      onBanner(
        ask === 'all' || confirming === null
          ? { tone: 'problem', text: 'لم تخرج الأجهزة الأخرى. أعد المحاولة.' }
          : { tone: 'problem', text: `لم يخرج «${deviceTitle(confirming)}». أعد المحاولة.` },
      );
    } else if (ask === 'all' || confirming === null) {
      setRemoved(set.others.map((d) => d.id));
      onBanner({ tone: 'done', text: 'خرجت الأجهزة الأخرى.' });
    } else {
      const next = [...removed, confirming.id];
      setRemoved(next);
      /* الإشعار حين تخرج كلها (آخر جهاز يخرج): «خرجت الأجهزة الأخرى.»
       * وما بقيت غيرها يختفي الجهاز من القائمة بلا إشعار. */
      onBanner(
        set.others.every((d) => next.includes(d.id))
          ? { tone: 'done', text: 'خرجت الأجهزة الأخرى.' }
          : null,
      );
    }
    setAsk(null);
  };
  return (
    <>
      <Section label="أنت هنا الآن">
        <Surface density="list">
          <ObjectRow leading={DEVICE_ICON} label="هذا الهاتف" caption={set.thisPhone ?? undefined} />
          <ObjectRow leading={<SignOutIcon size={24} />} label="سجّل الخروج من هذا الهاتف" onPress={onSignout} />
        </Surface>
      </Section>
      <Section label="أجهزة أخرى">
        {phase === 'loading' ? (
          /* التحميل هيكل لا صفر (الثابت 6) — Skeleton من المكتبة (D04). */
          <div className="mds-surface" aria-busy="true">
            <Skeleton variant="body" />
            <Skeleton variant="caption" />
          </div>
        ) : phase === 'failed' ? (
          /* D05: تعذّر الجلب مع «أعد المحاولة» — ErrorState من المكتبة. */
          <ErrorState label="تعذّر جلب الأجهزة." leading={<OfflineIcon size={24} />} onRetry={retry} />
        ) : others.length === 0 ? (
          /* D03 وD08: هذا الهاتف وحده. */
          <p className="mds-day-quiet">لا يوجد جهاز آخر داخل بحسابك.</p>
        ) : (
          <Surface density="list">
            {others.map((d) => (
              <ObjectRow
                key={d.id}
                leading={DEVICE_ICON}
                label={deviceTitle(d)}
                caption={deviceCaption(d)}
                trailing={
                  <Button variant="text" size="sm" onPress={() => setAsk(d.id)}>
                    أخرجه
                  </Button>
                }
              />
            ))}
            {showAll ? (
              <ObjectRow
                leading={<SignOutIcon size={24} />}
                label={<span className="sim-danger">أخرج الأجهزة الأخرى كلها</span>}
                onPress={() => setAsk('all')}
              />
            ) : null}
          </Surface>
        )}
        {/* الجملة تحت القائمة داخل القسم (D01 وD10): مع صف الكل ومع
            جهاز واحد سواء — وتبقى بلا جملة حين لا جهاز آخر (D03). */}
        {phase === 'loaded' && others.length > 0 ? (
          <p className="mds-type-caption sim-ppage-note">أنت تبقى داخلاً على هذا الهاتف.</p>
        ) : null}
      </Section>
      {ask === 'all' ? (
        /* D07: تأكيد إخراج الباقي كلها — وهذا الهاتف يبقى. */
        <ConfirmSheet
          label={others.length === 2 ? 'تُخرج جهازين؟' : `تُخرج ${arabicCount(others.length, DEVICE_NOUN)}؟`}
          caption="أنت تبقى داخلاً على هذا الهاتف."
          value={others.length === 2 ? 'أخرج الجهازين' : 'أخرج الأجهزة الأخرى كلها'}
          dismissLabel="رجوع"
          destructive
          onPress={confirm}
          onDismiss={() => setAsk(null)}
        />
      ) : confirming ? (
        /* D06: تأكيد واحد — بعده يختفي الجهاز. */
        <ConfirmSheet
          label={`تُخرج «${deviceTitle(confirming)}»؟`}
          caption="من يستعمله يحتاج إلى الدخول بحساب Google من جديد."
          value="أخرجه"
          dismissLabel="رجوع"
          destructive
          onPress={confirm}
          onDismiss={() => setAsk(null)}
        />
      ) : null}
    </>
  );
}

/** K07 مشاريعي وأعمالي: مشروعك ثم أعمالك وأنشئ مشروعاً جديداً
 *  (النموذج: بطاقتان عند 188 h184 و420 h128). */
function K07({ onBack }: { onBack: () => void }) {
  const dispatch = useSimDispatch();
  const { project, role } = useSim();
  /* أمر المالك (جولة المكوّنات، البند 1): لا يظهر له مشروع ليس له —
     «مشاريعك» لصاحب المشروع وحده (PROJECTS كلها له)؛ والمورّد والسائق
     والمراجع يرون «أعمال أخرى» وحدها. */
  const ownsProject = (role ?? 'owner') === 'owner';
  return (
    <SubPage title="مشاريعي وأعمالي">
      <SubPageBack onBack={onBack} />
      {ownsProject ? (
      <>
      <PageSection title="مشاريعك" />
      <SubCard>
        {/* كل مشروع بصورته 44 برسمه، والمختار علامة التحقق نهاية
            الصف (النموذج K07)، و«أنشئ مشروعاً جديداً» داخل البطاقة
            نفسها ومعه plus. الضغط يبدّل المشروع فعلياً. */}
        {PROJECTS.map((pr) => (
          <SubRow
            key={pr.id}
            title={pr.name}
            line="مالك"
            icon={
              pr.id === project ? (
                <span className="sim-apanel-row-square" aria-hidden="true">
                  <span className="sim-apanel-row-square-art" dangerouslySetInnerHTML={{ __html: optionProject }} />
                </span>
              ) : (
                <span className="sim-apanel-row-square" aria-hidden="true">
                  <span className="sim-apanel-row-square-letter">{pr.name.slice(0, 1)}</span>
                </span>
              )
            }
            end={
              pr.id === project ? (
                <span className="sim-apanel-row-end" aria-hidden="true">
                  <CheckSelectIcon size={20} />
                </span>
              ) : null
            }
            onPress={pr.id === project ? undefined : () => dispatch({ type: 'project/switch', project: pr.id })}
          />
        ))}
        {PROJECT_SWITCH_READY ? (
        <SubRow
          title="أنشئ مشروعاً جديداً"
          end={
            <span className="sim-apanel-row-end sim-ppage-plus" aria-hidden="true">
              <PlusIcon size={24} />
            </span>
          }
        />
        ) : null}
      </SubCard>
      </>
      ) : null}
      <PageSection title="أعمال أخرى" />
      <SubCard>
        <SubRow
          title="أبيع للمشاريع"
          line="اعرض موادك وخدماتك في السوق."
          icon={
            <span className="sim-apanel-row-square" aria-hidden="true">
              <span dangerouslySetInnerHTML={{ __html: artSell }} />
            </span>
          }
          end={<span className="sim-apanel-row-end sim-ppage-caret" aria-hidden="true"><RowCaretIcon size={20} /></span>}
        />
        <SubRow
          title="أوصّل الطلبات"
          line="أوراقك، ثم نراجعها."
          icon={
            <span className="sim-apanel-row-square" aria-hidden="true">
              <span dangerouslySetInnerHTML={{ __html: artDeliver }} />
            </span>
          }
          end={<span className="sim-apanel-row-end sim-ppage-caret" aria-hidden="true"><RowCaretIcon size={20} /></span>}
        />
      </SubCard>
    </SubPage>
  );
}

/** K09 الإشعارات: بطاقة «تعمل» بمفتاحها لونها على الصف (النموذج)،
 *  ومجموعات «ماذا يصلك؟» بمفاتيح Switch من المكتبة تعمل باللمس
 *  وتحفظ حالتها، وصف «جرّب إشعاراً». */
function K09({ onBack }: { onBack: () => void }) {
  /* مفاتيح الإشعارات في الحالة (ui.notifyPrefs): تُحفظ على الجهاز
     وتظهر في كل مكان — سطر صف «الإشعارات» في القائمة يعكس المفتاح
     الرئيسي (الجزء 2، الأثر المحفوظ). */
  const dispatch = useSimDispatch();
  const { ui } = useSim();
  const set = (patch: Partial<typeof ui.notifyPrefs>) =>
    dispatch({ type: 'ui/notifyPrefs', patch });
  const enabled = ui.notifyPrefs.enabled;
  const groups = {
    orders: ui.notifyPrefs.orders,
    finance: ui.notifyPrefs.finance,
    delivery: ui.notifyPrefs.delivery,
    market: ui.notifyPrefs.market,
  };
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
          onChange={(v) => set({ enabled: v })}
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
              onChange={(v) => set({ orders: v })}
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
              onChange={(v) => set({ finance: v })}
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
              onChange={(v) => set({ delivery: v })}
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
              onChange={(v) => set({ market: v })}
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
      {/* شعار مايكرو الكامل (lockup) داخل بطاقة بيضاء ومعه سطر
          الإصدار — لا رسمة الصندوق (النموذج K10: لوغو 120×28). */}
      <SubCard className="sim-ppage-card--logo">
        <span
          className="sim-ppage-logo"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: microLogo }}
        />
        <p className="sim-ppage-version">الإصدار 1.0، وهو الأحدث.</p>
      </SubCard>
      <SubCard>
        <SubRow title="ما الجديد" end={<span className="sim-apanel-row-end sim-ppage-caret" aria-hidden="true"><RowCaretIcon size={20} /></span>} />
        <SubRow title="شروط الاستخدام" end={<span className="sim-apanel-row-end sim-ppage-caret" aria-hidden="true"><RowCaretIcon size={20} /></span>} />
        <SubRow title="سياسة الخصوصية" end={<span className="sim-apanel-row-end sim-ppage-caret" aria-hidden="true"><RowCaretIcon size={20} /></span>} />
      </SubCard>
    </SubPage>
  );
}

/** K08 إعدادات المشروع: الصورة والاسم و«هكذا يراه غيرك»
 *  (النموذج: بطاقات عند 160 h204 و376 h64 و488 h68، وزر
 *  «غيّر الصورة» نصي 48). */
function K08({
  onBack,
  onOpenPhoto,
  onOpenFresh,
}: {
  onBack: () => void;
  /** ورقة «صورة المشروع» في الجسم (النموذج K04) — زر K08 يفتحها. */
  onOpenPhoto: () => void;
  /** البند 3 ثم MICRO-R8 §5: ورقة «امسح بيانات المشروع» — الصف الأحمر يفتحها. */
  onOpenFresh: () => void;
}) {
  const dispatch = useSimDispatch();
  const { project, photos, ui } = useSim();
  const current = PROJECTS.find((pr) => pr.id === project) ?? PROJECTS[0]!;
  /** الاسم المعتمد (التحرير المحفوظ) — يظهر في كل مكان. */
  const savedName = ui.settingsEdits.nameOverrides[current.id] ?? current.name;
  /* تحرير الاسم: فارغ أو أطول من 40 يُبلّغ برسالة واضحة ولا يُحفظ،
     ولا قص يخفي المعنى (الجزء 2 بند 3). */
  /** صورة المشروع المعتمدة: الشعار المحفوظ أولًا ثم الصورة المقصوصة. */
  const logo = ui.settingsEdits.projectLogo ?? photos?.project ?? null;
  const [nameEditing, setNameEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(savedName);
  const [nameError, setNameError] = useState<string | null>(null);
  /* المنع 2 (27/12، بند المالك): على 360×640 كان أسفل الحقل عند 492
     أي تحت لوحة مفاتيح افتراضية 280 — يغطيه. عند فتح التحرير: الحقل
     يُمرّ إلى أعلى الصفحة فلا يغطيه أي لوح سفلي، وحين تتقلص الرؤية
     (visualViewport — لوح حقيقي) تحفظ الصفحة scroll-padding بقاعٍ
     بارتفاع اللوحة فيُوسّط الحقل داخل الجزء الظاهر وحده، وفجوة
     قاعٍ تُلحق آخر المحتوى (عقد شاشة البحث نفسه). */
  const nameEditRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!nameEditing) return undefined;
    const bring = (center: boolean) => {
      const el = nameEditRef.current;
      if (!el) return;
      if (center) {
        /* لوح حقيقي: scroll-padding على الصفحة يحمي اللوحة،
           والمركز داخل الجزء المرئي وحده. */
        el.scrollIntoView({ block: 'center' });
      } else {
        /* الفتح: الحقل إلى أعلى الصفحة بتمرير يدوي — scrollIntoView
           لا يحرك ما هو مرئياً أصلاً (الحقل داخل الصفحة كلها)،
           ولوح سفلي افتراضي 280 يغطي ما دون 360 على 360×640. */
        const pg = el.closest('.sim-ppage') as HTMLElement | null;
        if (pg) {
          const top = el.getBoundingClientRect().top - pg.getBoundingClientRect().top + pg.scrollTop;
          pg.scrollTo({ top: Math.max(0, top - 8) });
        }
      }
      const input = el.querySelector('input');
      if (input && document.activeElement !== input) input.focus();
    };
    /* الفتح: إلى أعلى الصفحة — موضع يفوق أي لوح سفلي افتراضي. */
    const raf = requestAnimationFrame(() => bring(false));
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    if (!vv) return () => cancelAnimationFrame(raf);
    /* فجوة القاع تكتب مباشرة على حاوي الصفحة (بلا state في الأثر):
       حشوة قاعٍ بارتفاع اللوحة تطول المحتوى فيصبح ما تحت الحقل
       قابلًا للمرور فوقه (عقد شاشة البحث نفسه). */
    let pgRef: HTMLElement | null = null;
    const update = () => {
      pgRef = (nameEditRef.current?.closest('.sim-ppage') as HTMLElement | null) ?? pgRef;
      const kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      if (pgRef) {
        pgRef.style.scrollPaddingBlockEnd = kb + 'px';
        pgRef.style.paddingBlockEnd = kb + 'px';
      }
      requestAnimationFrame(() => bring(true));
    };
    /* لا مركز عند الفتح — اللوح الحقيقي يتكشف من تقلص الرؤية
       (resize) لا من لحظة الفتح، والتمرير اليدوي أعلاه كافٍ له. */
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    return () => {
      cancelAnimationFrame(raf);
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
      if (pgRef) {
        pgRef.style.scrollPaddingBlockEnd = '';
        pgRef.style.paddingBlockEnd = '';
      }
    };
  }, [nameEditing]);
  const saveName = () => {
    const v = nameDraft.trim();
    if (v === '') {
      setNameError('اكتب اسم المشروع — لا يُحفظ فارغًا.');
      return;
    }
    if (v.length > 40) {
      setNameError('الاسم أطول من 40 حرفًا — قصّره كي يظهر كاملًا.');
      return;
    }
    setNameError(null);
    dispatch({ type: 'settings/apply', patch: { nameOverrides: { ...ui.settingsEdits.nameOverrides, [current.id]: v } } });
    setNameEditing(false);
  };
  return (
    <SubPage title="إعدادات المشروع">
      <SubPageBack onBack={onBack} />
      {/* الصورة كبيرة 112 radius-xl في وسط البطاقة وتحتها «غيّر الصورة»
          نصي 48 (النموذج K08)، والكاميرا شارة على الصورة. */}
      <SubCard className="sim-ppage-card--photo sim-ppage-card--center">
        <span className="sim-ppage-photo-lg" aria-hidden="true">
          {logo ? (
            <img src={logo} alt="" />
          ) : (
            <span className="sim-apanel-row-square-art" dangerouslySetInnerHTML={{ __html: optionProject }} />
          )}
          <span className="sim-apanel-avatar-badge">
            <CameraIcon size={14} />
          </span>
        </span>
        <button
          type="button"
          className="sim-ppage-textbtn"
          onClick={onOpenPhoto}
        >
          غيّر الصورة
        </button>
      </SubCard>
      <SubCard>
        {nameEditing ? (
          <div ref={nameEditRef} className="sim-ppage-name-edit">
            <NameField
              label="اسم المشروع"
              value={nameDraft}
              onChange={setNameDraft}
              error={nameError ?? undefined}
            />
            <div className="sim-ppage-name-actions">
              <button type="button" className="sim-ppage-textbtn sim-ppage-textbtn--primary" onClick={saveName}>
                حفظ
              </button>
              <button type="button" className="sim-ppage-textbtn" onClick={() => { setNameEditing(false); setNameError(null); }}>
                إلغاء
              </button>
            </div>
          </div>
        ) : (
          <SubRow
            title="اسم المشروع"
            line={savedName}
            lineClass="sim-ppage-value-editable"
            onPress={() => { setNameDraft(savedName); setNameError(null); setNameEditing(true); }}
          />
        )}
      </SubCard>
      <PageSection title="هكذا يراه غيرك" />
      <SubCard>
        {/* صف الحساب كما يراه غيرك: صورة المشروع 44 برسمه واسمه. */}
        <div className="sim-apanel-row sim-ppage-row" role="group">
          <span className="sim-apanel-row-square" aria-hidden="true">
            {ui.settingsEdits.projectLogo ?? photos?.project ? (
              <img src={ui.settingsEdits.projectLogo ?? photos.project ?? undefined} alt="" />
            ) : (
              <span className="sim-apanel-row-square-art" dangerouslySetInnerHTML={{ __html: optionProject }} />
            )}
          </span>
          <span className="sim-apanel-row-text">
            <span className="sim-apanel-row-title">{savedName}</span>
            <span className="sim-apanel-row-line">في السوق، وعند السائق الذي يحجز معك.</span>
          </span>
        </div>
      </SubCard>
      {/* البند 2 (أمر الجولة 4): تنزيل نسخة بيانات المشروع — آخر بنود
          «إعدادات المشروع»، وتحتها «للاحتفاظ فقط. لا يمكن استعادتها
          داخل مايكرو حالياً.» — ولا زر استيراد البتة. */}
      <SubCard>
        <DownloadDataRow />
      </SubCard>
      {/* MICRO-R8 §5 (W01): «امسح بيانات المشروع» قسماً منفصلاً بعده —
          بالأحمر، يفتح ورقة المسح الكاملة (size=full). */}
      <div className="sim-ppage-gap" />
      <Surface density="list">
        {ui.phoneCleanupPending ? (
          /* MICRO-R8/3 ‏W20: أُغلق اللوح قبل تنظيف الهاتف — صف «نظّف هذا
             الهاتف» يحل محل صف المسح، ويفتح الورقة على الخطوة 4. */
          <ObjectRow
            leading={<TrashIcon size={24} />}
            label="نظّف هذا الهاتف"
            caption="مُسحت بيانات المشروع، وبقيت نسخة قديمة هنا."
            onPress={onOpenFresh}
            data-ds-check="wipe-cleanup-row"
          />
        ) : (
          <ObjectRow
            leading={<TrashIcon size={24} />}
            label={<span className="sim-danger">امسح بيانات المشروع</span>}
            caption="المشروع واسمه يبقيان."
            onPress={onOpenFresh}
          />
        )}
      </Surface>
    </SubPage>
  );
}

/* مداخل القياس: ‎?panel=k01 وكذلك صفحات الفرع وحدها
   (‎?panel=k05 ...) كأن النموذج يُفتح مباشرة. */
const SCREENS: Record<string, () => React.ReactElement> = {
  k01: () => <K01Measure />,
  k02: () => <K01Measure variant="k02" />,
  k03: () => <K01Measure variant="k03" />,
  k04: () => <K01Measure variant="k04" />,
  k05: () => <K05 onBack={() => undefined} />,
  k06: () => <K06 onBack={() => undefined} onSwitch={() => undefined} onSignout={() => undefined} onDelete={() => undefined} />,
  /* قياس حالتَي الأسماء: بلا اسم معروف (D02) وأسماء طويلة (D10). */
  'k06-unknown': () => <K06 devices="unknown" onBack={() => undefined} onSwitch={() => undefined} onSignout={() => undefined} onDelete={() => undefined} />,
  'k06-long': () => <K06 devices="long" onBack={() => undefined} onSwitch={() => undefined} onSignout={() => undefined} onDelete={() => undefined} />,
  'k06-alone': () => <K06 devices="alone" onBack={() => undefined} onSwitch={() => undefined} onSignout={() => undefined} onDelete={() => undefined} />,
  k07: () => <K07 onBack={() => undefined} />,
  k08: () => <K08 onBack={() => undefined} onOpenPhoto={() => undefined} onOpenFresh={() => undefined} />,
  /* قياس ورقة «امسح بيانات المشروع» وحدها (W02–W10). */
  wipe: () => <WipeProjectSheet onDismiss={() => undefined} onWiped={() => undefined} />,
  /* MICRO-R8/3 ‏5-wipe: حالات القياس الجديدة — W15 (نسخة قديمة)، W17
     (بقي تنظيف هذا الهاتف)، W21 (انقطع الاتصال)، W10 (رفض السيرفر). */
  'wipe-old': () => <WipeProjectSheet variant="versionOld" onDismiss={() => undefined} onWiped={() => undefined} />,
  'wipe-cleanup': () => <WipeProjectSheet variant="cleanup" onDismiss={() => undefined} onWiped={() => undefined} />,
  'wipe-interrupted': () => <WipeProjectSheet variant="interrupted" onDismiss={() => undefined} onWiped={() => undefined} />,
  'wipe-refused': () => <WipeProjectSheet variant="refused" onDismiss={() => undefined} onWiped={() => undefined} />,
  'wipe-long': () => <WipeProjectSheet onDismiss={() => undefined} onWiped={() => undefined} measureName="مشغل أم محمد للتوزيعات والهدايا والتغليف" />,
  k09: () => <K09 onBack={() => undefined} />,
  k10: () => <K10 onBack={() => undefined} />,
};

export function PanelScreen({ id }: { id: string }) {
  const Screen = SCREENS[id];
  if (!Screen) return null;
  return <Screen />;
}
