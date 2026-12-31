/**
 * AccountPanel — لوحة الحساب الحقيقية (MAIN-SCREENS-1.1 §5، المجموعة 3):
 * `SidePanel` من بداية السطر (اليمين في RTL) يفتح من مربع الحساب وحده
 * (5.1: لا مدخل آخر للحساب ولا للإعدادات في التطبيق)، والتركيب كله عند
 * التطبيق كما في صفحة المختبر — اللوحة قِشرة والمحتوى تركيب المكوّنات
 * الموجودة:
 *
 * - **الرأس (5.4):** صف أول: العلامة 64 (EntityMark lg بصورتك — صورة
 *   الشخص للأدوار الشخصية، أو حرف الاسم) والضغط عليها يفتح ورقة الصورة
 *   («صوّر الآن»/«اختر من الهاتف»/«احذف الصورة» — للسائق والمراجع
 *   «عدّل معلوماتي» D-16 الذي لم يُبنَ في المحاكاة، فعلامة صادقة)، وشارة
 *   الكاميرا في زاويتها السفلى عند النهاية، وفي نهاية الصف `IconButton`
 *   «أغلق». ثم اسمك `title-card`، ثم الواجهة الحالية `body`، ثم الدور
 *   `caption`.
 * - **أ. مشاريعي (5.5):** مع أكثر من واجهة (المالك مشروعان) — `ObjectRow`
 *   لكل مشروع بعلامته و«إعدادات المشروع» للمالك والمورد وحدهما (5.7)،
 *   و«قدّم كسائق» بلون الحبر (D-01 علامة صادقة — لم يُبنَ في المحاكاة).
 *   التبديل يغلق اللوحة (ح06) ثم يتبدل مربع الحساب والبطل والإجراءات معًا
 *   (project/switch حالة حية).
 * - **ب. السريعة:** إخفاء المبالغ (`Toggle` يقرأ ويكتب الحالة نفسها التي
 *   يقرؤها AmountVisibilityToggle — الحالة المحفوظة amountsHidden)،
 *   والإشعارات («تعمل» — الوجهة G-05 في إعدادات التطبيق).
 * - **ج. الإعدادات:** المشروع، والتطبيق، والحساب — اللوحة تُغلق (ح06)
 *   والصفحة تدخل (ح08) معًا.
 * - **د. الأسفل:** المساعدة (صفحة المساعدة علامة صادقة)، وسجّل الخروج
 *   (شاشة الأدوار — البيانات تبقى في المحاكاة)، ثم «Micro، الإصدار …».
 * - **رجوع أندرويد:** مدخل في history عند الفتح وpopstate يغلقه (ت6 —
 *   جسر التاريخ يضع اللوحة بعد الأوراق: الورقة المفتوحة فوقها تُغلق أولًا).
 * - الزائر بلا لوحة (5.1) — لا يُركَّب المكوّن في GuestShell أصلًا.
 */
import {
  CameraIcon,
  CloseIcon,
  ConfirmSheet,
  EntityMark,
  ForwardIcon,
  HelpIcon,
  IconButton,
  NavDeliveryIcon,
  NotificationsIcon,
  ObjectRow,
  Section,
  SettingsAccountIcon,
  SettingsAppIcon,
  SettingsProjectIcon,
  SelectedIcon,
  Sheet,
  SidePanel,
  SignOutIcon,
  StatusBadge,
  Surface,
  Toggle,
  ToolsIcon, t } from '@micro/ds';
import { useState, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { PROJECTS } from '../data';
import { driverNumber } from '../data/bookings';
import { SIM_DRIVER_ID } from '../delivery/reducer';
import type { ProjectId } from '../data/types';
import { SIM_VERSION } from '../version';
import { LaterMark, simPhotoDataUrl } from './parts';

/** أسماء أصحاب الأدوار (الرأس — 1.2 و5.7). عيب جولة التصليح 10:
 *  المالك شخص أيضًا لا «ورشة» — اسمه اسم شخص حتى لا يتكرر اسم
 *  المشروع في رأس اللوحة وفي «مشاريعي» و«الواجهة الحالية» تحته.
 *  القرار 56 (الملحق أ): المورد بلا مشروع — رأس اللوحة اسم عمله
 *  «مخبز الأصيل للجملة» لا مشروع المالك. */
export const PERSON_OF_ROLE: Record<string, { name: string }> = {
  owner: { name: 'مها الفايز' },
  driver: { name: 'عمر الزعبي' },
  reviewer: { name: 'يزن القضاة' },
  supplier: { name: 'مخبز الأصيل للجملة' },
};

/** سطر الدور في الرأس (5.4 بند 5). 21.1: رأس لوحة السائق اسمه
 *  و«السائق 1042» (رقمه الحقيقي من البيانات، لا كلمة «سائق» وحدها). */
export const ROLE_CAPTIONS: Record<string, string> = {
  owner: 'مالك',
  driver: `السائق ${driverNumber(SIM_DRIVER_ID)}`,
  supplier: 'مورد',
  reviewer: 'مراجعة المنصة',
};

/** معرّف عنوان اللوحة — labelledBy للقارئ وهبوط التركيز بعد الدخول (ب3). */
const PANEL_TITLE_ID = 'sim-account-panel-title';

export function AccountPanel() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const role = state.role ?? 'owner';
  const isPersonal = role === 'driver' || role === 'reviewer';
  const isOwner = role === 'owner';
  // الخطة 1.7 و21.1: «إعدادات المشروع» لصاحب المشروع وحده — المورد
  // بلا مشروع لا يراها (كانت تعرض له باسم مشروع المالك).
  const hasProjectSettings = isOwner;
  const current = PROJECTS.find((p) => p.id === state.project) ?? PROJECTS[0]!;
  const currentName = state.ui.settingsEdits.nameOverrides[current.id] ?? current.name;
  // الاسم: الشخص للأدوار المسمّاة (مع تعديل الجلسة personName)، واسم
  // الورشة/المخبز لغيرها — المرجع نفسه الذي تعرضه صفحة إعدادات الحساب.
  // عيب جولة التصليح 10: المالك صار من الأدوار المسمّاة (مها الفايز)
  // لا اسم المشروع المتكرر.
  const accountName = state.ui.settingsEdits.personName
    ?? PERSON_OF_ROLE[role]?.name
    ?? currentName;
  // الواجهة الحالية (5.4 بند 4): اسم المشروع، أو الدور الشخصي — والقرار 56:
  // واجهة المورد دورُه («كمورد») لا مشروع المالك. R2-C3: المراجع لا يكرر
  //  «مراجعة المنصة» في سطرين — سطر الواجهة يسقط له وحده ويبقى سطر الدور.
  const interfaceLine = role === 'driver'
    ? 'كسائق'
    : role === 'supplier'
      ? 'كمورد'
      : role === 'reviewer'
        ? null
        : currentName;
  const roleCaption = ROLE_CAPTIONS[role] ?? current.role;
  // صورة الشخص للأدوار الشخصية (5.4: صورتك، أو حرف اسمك).
  const personPhoto = state.ui.settingsEdits.personPhoto ?? simPhotoDataUrl(2);

  const open = state.ui.accountPanel;
  const close = () => dispatch({ type: 'ui/accountPanel', open: false });

  // 5.5: الانتقال إلى صفحة إعدادات — اللوحة تُغلق (ح06) والصفحة تدخل
  // (ح08) معًا (نمط go() نفسه من الورقة المؤقتة سابقًا).
  const go = (screen: 'settingsProject' | 'settingsApp' | 'settingsAccount' | 'notificationsSetup') => {
    dispatch({ type: 'ui/accountPanel', open: false });
    dispatch({ type: 'ui/navigate', screen, kind: 'forward' });
  };

  const switchProject = (id: ProjectId) => {
    if (id === state.project) {
      // الحالي: إغلاق فقط — لا إعادة تبديل بلا أثر.
      close();
      return;
    }
    // 5.5أ: تُغلق اللوحة (ح06) ثم يتبدل مربع الحساب والبطل والإجراءات معًا.
    dispatch({ type: 'project/switch', project: id });
    close();
  };

  return (
    <SidePanel
      open={open}
      labelledBy={PANEL_TITLE_ID}
      onDismiss={close}
      data-sim-account-panel=""
    >
      <div className="sim-account-body">
        {/* 5.4 الرأس */}
        <div className="sim-account-head">
          <div className="sim-account-head-row">
            <button
              type="button"
              className="sim-account-mark"
              aria-label={isPersonal ? 'غيّر الصورة' : 'أضف صورة'}
              onClick={() => {
                if (isPersonal) {
                  // للسائق والمراجع: صورته جزء من ملفه (D-16) — لم يُبنَ
                  // في المحاكاة، فعلامة صادقة لا وجهة مبتدعة.
                  dispatch({ type: 'ui/openSheet', id: 'driverInfo' });
                } else {
                  dispatch({ type: 'ui/openSheet', id: 'panelPhoto' });
                }
              }}
            >
              <EntityMark
                size="lg"
                value={accountName}
                src={isPersonal ? personPhoto : undefined}
              />
              <span className="sim-account-camera" aria-hidden="true">
                <CameraIcon />
              </span>
            </button>
            <IconButton label="أغلق" onPress={close}>
              <CloseIcon />
            </IconButton>
          </div>
          {/* R2-C4 (حكم المنسّق: هبوط التركيز باقٍ والرسم مكتوم): الحلقة
              الزرقاء حول الاسم كانت تبدو حقل إدخال — outline مكتوم على
              العنوان والهبوط للقارئ كما هو (هدف الهبوط نفسه شأن المكتبة).
              R2-C3: سطر الواجهة لا يُرسم للمراجع (كان يكرر «مراجعة المنصة»
              مع سطر الدور تحته). */}
          <h2
            id={PANEL_TITLE_ID}
            className="mds-type-title-card sim-account-name"
            tabIndex={-1}
            style={{ outline: 'none' }}
          >
            {accountName}
          </h2>
          {interfaceLine ? <div className="mds-type-body sim-account-line">{interfaceLine}</div> : null}
          <div className="mds-type-caption sim-account-role">{roleCaption}</div>
        </div>

        {/* 5.5أ مشاريعي — مع أكثر من واجهة (المالك). القرار 75 (ح):
            سطح القائمة — الفاصل الرفيع بين الصفوف من المكتبة (75أ). */}
        {isOwner ? (
          <Section label="مشاريعي" data-section-kind="nav">
            <Surface density="list">
              {PROJECTS.map((p) => {
                const name = state.ui.settingsEdits.nameOverrides[p.id] ?? p.name;
                return (
                  <ObjectRow
                    key={p.id}
                    label={name}
                    caption={p.role}
                    leading={<EntityMark value={name} />}
                    trailing={state.project === p.id ? <SelectedIcon size={16} /> : undefined}
                    onPress={() => switchProject(p.id)}
                  />
                );
              })}
              {/* «قدّم كسائق» (لمن ليس سائقًا) بلون الحبر — يفتح D-01
                  (S-سائق، خطة 1.3): صفحة تشرح ما يلزم ثم التقديم
                  بثماني خطوات. */}
              <ObjectRow
                label="قدّم كسائق"
                className="sim-account-driver-apply"
                leading={<NavDeliveryIcon size={24} />}
                trailing={<ForwardIcon size={16} />}
                onPress={() => {
                  dispatch({ type: 'ui/accountPanel', open: false });
                  dispatch({ type: 'ui/navigate', screen: 'driverApply', kind: 'forward' });
                }}
              />
            </Surface>
          </Section>
        ) : null}

        {/* 5.5ب السريعة — إخفاء المبالغ: Toggle هو الصف نفسه (كل الصف
            يُضغط — عقد المكوّن)، يقرأ ويكتب الحالة المحفوظة نفسها التي
            يقرؤها AmountVisibilityToggle (ر2.4). القرار 75 (ح): سطح
            القائمة بفاصله الرفيع. */}
        <Surface density="list">
          <Toggle
            label="إخفاء المبالغ"
            caption="لا تظهر الأرقام المالية في التطبيق."
            selected={state.amountsHidden}
            onChange={(v) => dispatch({ type: 'amountsHidden/set', hidden: v })}
          />
          <ObjectRow
            label="الإشعارات"
            leading={<NotificationsIcon size={20} />}
            trailing={
              <>
                <span className="mds-type-caption sim-account-notif">
                  {state.admin.notificationsEnabled ? t('account.notificationsOn') : t('account.notificationsClosed')}
                </span>
                <ForwardIcon size={16} />
              </>
            }
            /* S-مراجع (خطة 1.4 — G-05): صفحة الإشعارات نفسها بكل أدوارها
               (MAIN-SCREENS 1.1: الحالة، و«جرّب الإشعار»). */
            onPress={() => go('notificationsSetup')}
          />
        </Surface>

        {/* القرار 50: المورد بلا مشروع — «ابدأ مشروعاً في مايكرو»
            بالعربية (لا «Micro») يفتح إنشاء المشروع السريع V-04. */}
        {role === 'supplier' ? (
          <Surface>
            <ObjectRow
              label="ابدأ مشروعاً في مايكرو"
              className="sim-account-driver-apply"
              leading={<NavDeliveryIcon size={24} />}
              trailing={<ForwardIcon size={16} />}
              onPress={() => {
                dispatch({ type: 'ui/accountPanel', open: false });
                dispatch({ type: 'ui/navigate', screen: 'quickProject', kind: 'forward' });
              }}
            />
          </Surface>
        ) : null}

        {/* أدواتي (MICRO-TOOLS-1.0 §2.1 باسمه المعتمد): صف المالك وحده —
            سطح قائمة واحد بين «إخفاء المبالغ والإشعارات» والإعدادات، بأيقونة
            الآلة الحاسبة (tools) 24 بلا سطر ثانٍ. الضغط يغلق اللوحة ويدخل
            الشاشة معاً، والرجوع من الشاشة يعيد إلى الشاشة التي فُتحت منها
            اللوحة لا إلى اللوحة (ACCOUNT-PANEL §5 — ui/navigate يخرج
            سلسلة الدخول نفسها). لا يظهر للسائق ولا المورد ولا المراجع. */}
        {isOwner ? (
          <Surface density="list" data-sim-account-tools="">
            <ObjectRow
              label="أدواتي"
              leading={<ToolsIcon size={24} />}
              trailing={<ForwardIcon size={16} />}
              onPress={() => {
                dispatch({ type: 'ui/accountPanel', open: false });
                dispatch({ type: 'ui/navigate', screen: 'tools', kind: 'forward' });
              }}
            />
          </Surface>
        ) : null}

        {/* 5.5ج الإعدادات — سطح قائمة (75ح): الفاصل الرفيع بين
            صفوفها. */}
        <Surface density="list">
          {hasProjectSettings ? (
            <ObjectRow
              label="إعدادات المشروع"
              caption={currentName}
              leading={<SettingsProjectIcon />}
              onPress={() => go('settingsProject')}
            />
          ) : null}
          <ObjectRow
            label="إعدادات التطبيق"
            leading={<SettingsAppIcon />}
            onPress={() => go('settingsApp')}
          />
          <ObjectRow
            label="إعدادات الحساب"
            leading={<SettingsAccountIcon />}
            onPress={() => go('settingsAccount')}
          />
        </Surface>

        {/* القرار 75 (ح): الخروج مجموعة وحدها في الآخر بنص لون
            المشكلة (status-problem-fg) — لا يجتمع مع المساعدة في سطح
            واحد. غلاف المساعدة مجموعة مستقلة بلا عنوان (الكلمة نفسها
            في الصف — C5)؛ الغلاف يفصل المجموعتين بنيوياً فيقرأهما
            الفحص 48 مجموعتين لا سطحين متتاليين لصف واحد. */}
        <div>
          <Surface density="list">
            <ObjectRow
              label="المساعدة"
              leading={<HelpIcon />}
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'help' })}
            />
          </Surface>
        </div>
        <Surface density="list">
          <ObjectRow
            label="سجّل الخروج"
            danger
            leading={<SignOutIcon />}
            onPress={() => {
              close();
              dispatch({ type: 'role/exit' });
            }}
          />
        </Surface>

        <p className="mds-type-caption sim-account-version">
          {`مايكرو، الإصدار ${SIM_VERSION.split('·')[0]?.trim()}`}
        </p>
      </div>
    </SidePanel>
  );
}

/** ورقة صورة الحساب من اللوحة (5.4): «صوّر الآن» و«اختر من الهاتف»
 *  و«احذف الصورة» (مع صورة فقط، وتؤكد بخطوة). ورقة sheet-2 فوق اللوحة
 *  (المكتبة ترفع مستواها من سجل اللوحة الحية). */
export function PanelPhotoSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const hasPhoto = state.ui.settingsEdits.personPhoto !== null;
  const [confirmRemove, setConfirmRemove] = useState(false);

  if (confirmRemove) {
    return (
      <ConfirmSheet
        label="احذف الصورة؟"
        caption="ستُحذف الصورة من هذا الجهاز."
        value="احذف الصورة"
        onPress={() => {
          dispatch({ type: 'settings/apply', patch: { personPhoto: null } });
          setConfirmRemove(false);
          onDismiss();
        }}
        onDismiss={() => setConfirmRemove(false)}
      />
    );
  }
  return (
    <Sheet label="صورة الحساب" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <Surface>
          <ObjectRow
            label={t('photo.shootNow')}
            caption="بالكاميرا مباشرة"
            leading={<CameraIcon size={24} />}
            onPress={() => {
              dispatch({ type: 'settings/apply', patch: { personPhoto: simPhotoDataUrl(3) } });
              onDismiss();
            }}
          />
          <ObjectRow
            label="اختر من الصور"
            caption="صورة من معرض الجهاز"
            onPress={() => {
              dispatch({ type: 'settings/apply', patch: { personPhoto: simPhotoDataUrl(3) } });
              onDismiss();
            }}
          />
          {hasPhoto ? (
            <ObjectRow
              label="احذف الصورة"
              caption="إزالة الصورة الحالية"
              trailing={<StatusBadge tone="problem" label="حذف" />}
              onPress={() => setConfirmRemove(true)}
            />
          ) : null}
        </Surface>
        <p className="sim-form-help">المحاكاة بلا كاميرا — الصورة توضع كمثال.</p>
      </div>
    </Sheet>
  );
}

/** علامة «يُركَّب لاحقًا» لوجهات اللوحة غير المبنية (D-01 وD-16 والمساعدة):
 *  الوجهة الصادقة، لا بديل مبتدع. */
export function PanelLaterSheet({ name, note, onDismiss }: { name: string; note?: ReactNode; onDismiss: () => void }) {
  return (
    <Sheet label={name} onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <LaterMark name={name} note={note} />
      </div>
    </Sheet>
  );
}
