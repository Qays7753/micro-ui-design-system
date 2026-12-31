/**
 * SettingsScreens — صفحات الإعدادات الثلاث (ACCOUNT-PANEL-1.0 §6 بند 6،
 * أمر المالك 2026-12-06): كلها صفحات كاملة (ح08) بـContextBar بزر رجوع
 * وPageHeader، من مكوّنات المكتبة الموجودة، والتعديل على حقل واحد في
 * ورقة (قاعدة القسم د 5: صفحة إعدادات = صفحة كاملة، وحقل واحد = ورقة).
 *
 * - إعدادات المشروع (P-11): الاسم (NameField إلزامي — الخطأ «أدخل الاسم»)
 *   + الشعار (EntityMark lg بورقة الإضافة نفسها) + ActionBar «حفظ» بدورة
 *   ح40 الحقيقية (SaveButton).
 * - إعدادات التطبيق: الإشعارات (الحالة + «جرّب الإشعار» بToast المكتبة)،
 *   «ثبّت Micro على هاتفك» (بلا تثبيت فقط — ورقة الخطوات)، «ابدأ والمبالغ
 *   مخفية» (Toggle يقرأ ويكتب الحالة المحفوظة نفسها)، وحول Micro.
 * - إعدادات الحساب: الصورة (ورقة الإضافة نفسها)، الاسم (NameField في
 *   ورقة)، الهاتف وطريقة الدخول للقراءة، و«احذف الحساب» بخطوتين
 *   (ConfirmSheet) — معطَّل للسائق عنده تسليم معلّق مع السبب.
 *
 * الفتح من لوحة الحساب الجانبية (أ16 وصلت): مدخلها زر القائمة في
 * الشاشات الرئيسية وحده (القرار 72ب — لا مبدّل في الشريط الفرعي)،
 * والصفحات نفسها مستقلة عنها فتبقى صحيحة في كل حال. الحفظ وتغيير الصورة يُتظاهر بهما في المحاكاة فقط
 * («المكتبة واجهة فقط») — التعديلات تعيش في شريط ui العابر.
 */
import {
  ActionBar,
  Button,
  ConfirmSheet,
  EntityMark,
  NameField,
  ObjectRow,
  Section,
  Sheet,
  StatusBadge,
  Surface,
  Toast,
  Toggle,
  useAmountVisibility,
} from '@micro/ds';
import { useEffect, useState, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, simPhotoDataUrl } from '../parts';
import { PROJECTS } from '../../data';
import { OWNER_CONTACT_PHONE } from '../../data/contact';
import { SIM_VERSION } from '../../version';
import { SCREEN_NAMES } from '../../texts';
import { SaveButton } from '../../motion/saveButton';

/** رقم هاتف المحاكاة للحساب (للقراءة — «غيّر الرقم» إلى مسار التحقق) —
 *  رقم المالك المشترك للتواصل (قرار المالك)، منسقاً بفارغات العرض
 *  نفسها (0.5.8). */
const ACCOUNT_PHONE = OWNER_CONTACT_PHONE.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');

/** اسم الحساب للدور الحالي (الشخص حيث يُسمّى، والمشروع لدور المشروع).
 *  عيب جولة التصليح 10: المالك شخص (مها الفايز) لا اسم ورشته — يطابق
 *  رأس لوحة الحساب، واسم المشروع يبقى في «إعدادات المشروع» وحدها. */
const ACCOUNT_NAME_BY_ROLE: Record<string, string> = {
  owner: 'مها الفايز',
  driver: 'عمر الزعبي',
  supplier: 'مخبز الأصيل للجملة',
  reviewer: 'مراجعة المنصة',
};

/** ورقة خطوات التثبيت — خطوات المتصفحين (التطبيق الحقيقي يقرأ الحالي). */
const INSTALL_STEPS: readonly string[] = [
  'افتح مايكرو في متصفح الهاتف (كروم على أندرويد، أو سفاري على iOS).',
  'من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية» — على iOS: «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».',
  'ثبّت من النافذة التي تظهر — يظهر رمز مايكرو على شاشتك الرئيسية.',
  'افتح مايكرو من الرمز: الإشعارات تعمل للتطبيق المثبّت فقط.',
];

/** هيكل صفحة الإعدادات: ContextBar بباب رجوع + جسم — اسم الصفحة في
 * مربع الشريط (القرار 39) وهو h1 الوحيد؛ لا PageHeader يكرره. */
function SettingsPage({ title, children }: { title: string; children: ReactNode }) {
  const { ui } = useSim();
  const prevName = SCREEN_NAMES[ui.prevScreen ?? 'today'] ?? 'مشروعي الآن';
  return (
    <div className="sim-screen" data-sim-settings-page={title}>
      <ContextBarShell backTo={prevName} />
      <div className="sim-screen__body">{children}</div>
    </div>
  );
}

/** ورقة تغيير الصورة نفسها (الرأس وإعدادات الحساب وإعدادات المشروع —
 *  ACCOUNT-PANEL §4: «صوّر الآن» و«اختر من الهاتف» و«احذف الصورة» آخرًا
 *  بنغمة المشكلة ومع صورة فقط. المحاكاة بلا كاميرا: «اختر من الهاتف»
 *  يطبّق صورة المحاكاة — و«صوّر الآن» خارجها فلا يُبتدع له بدل هنا). */
function PhotoSheet({ label, hasPhoto, onPick, onRemove, onDismiss }: {
  label: string;
  hasPhoto: boolean;
  onPick: () => void;
  onRemove: () => void;
  onDismiss: () => void;
}) {
  const [confirmRemove, setConfirmRemove] = useState(false);
  if (confirmRemove) {
    return (
      <ConfirmSheet
        label="احذف الصورة؟"
        caption="ستُحذف الصورة من هذا الجهاز."
        value="احذف الصورة"
        onPress={() => {
          onRemove();
          setConfirmRemove(false);
          onDismiss();
        }}
        onDismiss={() => setConfirmRemove(false)}
      />
    );
  }
  return (
    <Sheet label={label} onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <Surface>
          <ObjectRow
            label="اختر من الصور"
            caption="صورة من معرض الجهاز"
            onPress={() => {
              onPick();
              onDismiss();
            }}
          />
          {hasPhoto ? (
            <ObjectRow label="احذف الصورة" caption="إزالة الصورة الحالية" onPress={() => setConfirmRemove(true)} />
          ) : null}
        </Surface>
        <p className="sim-form-help">المحاكاة بلا كاميرا — «التقط صورة» في التطبيق الحقيقي.</p>
      </div>
    </Sheet>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// إعدادات المشروع (P-11)
// ─────────────────────────────────────────────────────────────────────────
export function ProjectSettingsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const current = PROJECTS.find((p) => p.id === state.project) ?? PROJECTS[0]!;
  const savedName = state.ui.settingsEdits.nameOverrides[current.id] ?? current.name;
  const logo = state.ui.settingsEdits.projectLogo;
  const [name, setName] = useState(savedName);
  const [photoSheet, setPhotoSheet] = useState(false);
  const dirty = name !== savedName || logo !== state.ui.settingsEdits.projectLogo;

  // «حفظ» يظهر عند وجود تغيير (P-11 بند 3) بدورة ح40 — والحفظ يُتظاهر به
  // (التعديل يعيش في شريط الجلسة ويقرأه شريط السياق وورقة التبديل).
  return (
    <SettingsPage title="إعدادات المشروع">
      <Section label="اسم المشروع" data-section-kind="data">
        <Surface>
          <div className="sim-settings-field">
            <NameField
              label="اسم المشروع"
              value={name}
              onChange={setName}
              error={name.trim() === '' ? 'أدخل الاسم' : undefined}
            />
          </div>
        </Surface>
      </Section>
      <Section label="شعار المشروع" data-section-kind="data">
        <Surface>
          <button
            type="button"
            className="sim-settings-logo"
            onClick={() => setPhotoSheet(true)}
            aria-label="غيّر شعار المشروع"
          >
            <EntityMark value={current.name} src={logo ?? undefined} size="lg" />
            <span className="sim-settings-logo__text">
              {logo ? 'غيّر الشعار' : 'أضف شعارًا'}
            </span>
          </button>
        </Surface>
      </Section>
      {dirty ? (
        <div className="sim-settings-save">
          <SaveButton
            label="حفظ"
            disabled={name.trim() === ''}
            save={() => {
              dispatch({ type: 'settings/apply', patch: { nameOverrides: { ...state.ui.settingsEdits.nameOverrides, [current.id]: name } } });
            }}
          />
        </div>
      ) : null}
      {photoSheet ? (
        <PhotoSheet
          label="شعار المشروع"
          hasPhoto={!!logo}
          onPick={() => dispatch({ type: 'settings/apply', patch: { projectLogo: simPhotoDataUrl(7) } })}
          onRemove={() => dispatch({ type: 'settings/apply', patch: { projectLogo: null } })}
          onDismiss={() => setPhotoSheet(false)}
        />
      ) : null}
    </SettingsPage>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// إعدادات التطبيق
// ─────────────────────────────────────────────────────────────────────────
export function AppSettingsScreen() {
  const dispatch = useSimDispatch();
  const { hidden } = useAmountVisibility();
  const assistant = useSim().ui.settingsEdits.assistant;
  const [installSheet, setInstallSheet] = useState(false);
  const [tryToast, setTryToast] = useState(false);
  const [aboutSheet, setAboutSheet] = useState<string | null>(null);

  // PWA: التثبيت يُفحص من وضع العرض — الورقة لغير المثبّت فقط (§6 بند 2).
  const installed = typeof window.matchMedia === 'function'
    && window.matchMedia('(display-mode: standalone)').matches;
  // إذن الإشعارات يملكه النظام فلا Toggle له (قاعدة القسم د 4) — الحالة
  // والطريق إلى تصحيحها (G-05): «جرّب الإشعار».
  const permission = typeof Notification !== 'undefined' && typeof Notification.permission === 'string'
    ? Notification.permission
    : 'default';

  useEffect(() => {
    if (!tryToast) return undefined;
    const t = window.setTimeout(() => setTryToast(false), 3200);
    return () => window.clearTimeout(t);
  }, [tryToast]);

  return (
    <SettingsPage title="إعدادات التطبيق">
      <Section label="الإشعارات" data-section-kind="data">
        {/* القرار 75 (ح): سطح القائمة — الفاصل الرفيع بين الصفوف (75أ).
            الToast طبقة عابرة لا صف. */}
        <Surface density="list">
          <ObjectRow
            label="الإشعارات"
            caption={permission === 'granted' ? 'مفعّلة على هذا الجهاز' : 'الحالة من إعدادات الهاتف'}
            trailing={permission === 'granted'
              ? <span className="sim-settings-value">مفعّلة</span>
              : <StatusBadge tone="waiting" label="متوقفة" />}
            onPress={() => setTryToast(true)}
          />
          {tryToast ? <Toast label="هذا شكل إشعار مايكرو" onDismiss={() => setTryToast(false)} /> : null}
        </Surface>
      </Section>
      {installed ? null : (
        <Section label="التثبيت" data-section-kind="data">
          <Surface>
            <ObjectRow
              label="نزّل مايكرو على هاتفك"
              caption="الإشعارات تعمل للتطبيق المثبّت فقط"
              onPress={() => setInstallSheet(true)}
            />
          </Surface>
        </Section>
      )}
      <Section label="الخصوصية" data-section-kind="data">
        <Surface>
          <Toggle
            label="ابدأ والمبالغ مخفية"
            caption="لا تظهر الأرقام المالية في التطبيق"
            selected={hidden}
            onChange={(v) => dispatch({ type: 'amountsHidden/set', hidden: v })}
          />
          {/* MICRO-R8 (البند 4، C16–C17): المساعد الذكي — إذن مرة واحدة للحساب،
              وإيقافه هنا يسري فوراً (الدور يقرأ الحالة عند كل إرسال). */}
          <Toggle
            label="المساعد الذكي"
            caption={assistant === 'granted' ? 'يُرسل نص السؤال الذي لا يفهمه مايكرو، وحده.' : 'متوقف. لا يُرسل شيء.'}
            selected={assistant === 'granted'}
            onChange={(v) => dispatch({ type: 'settings/apply', patch: { assistant: v ? 'granted' : 'stopped' } })}
            data-sim-assistant-toggle=""
          />
        </Surface>
        <p className="sim-settings-reason">أسئلة مشروعك تعمل في الحالتين.</p>
      </Section>
      <Section label="عن مايكرو" data-section-kind="data">
        <Surface density="list">
          <ObjectRow label="الإصدار" trailing={<span className="sim-settings-value">{SIM_VERSION.split(' · ')[0]}</span>} />
          <ObjectRow label="شروط الاستخدام" onPress={() => setAboutSheet('شروط الاستخدام')} />
          <ObjectRow label="سياسة الخصوصية" onPress={() => setAboutSheet('سياسة الخصوصية')} />
        </Surface>
      </Section>
      {installSheet ? (
        <Sheet label="نزّل مايكرو على هاتفك" onDismiss={() => setInstallSheet(false)}>
          <div className="sim-sheet__body">
            <Surface>
              {INSTALL_STEPS.map((step, i) => (
                <ObjectRow key={i} label={step} />
              ))}
            </Surface>
          </div>
        </Sheet>
      ) : null}
      {aboutSheet ? (
        <Sheet label={aboutSheet} onDismiss={() => setAboutSheet(null)}>
          <div className="sim-sheet__body">
            <Surface>
              <p className="sim-settings-doc">
                {aboutSheet === 'شروط الاستخدام'
                  ? 'شروط استخدام مايكرو: تُدار أعمالك على مسؤوليتك، وبياناتك على جهازك.'
                  : 'سياسة خصوصية مايكرو: بياناتك تعيش على جهازك، ولا تُنقل خادمًا إلا ما تشترك به بنفسك.'}
              </p>
            </Surface>
          </div>
        </Sheet>
      ) : null}
    </SettingsPage>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// إعدادات الحساب
// ─────────────────────────────────────────────────────────────────────────
export function AccountSettingsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const savedName = state.ui.settingsEdits.personName
    ?? ACCOUNT_NAME_BY_ROLE[state.role ?? 'owner']
    ?? ACCOUNT_NAME_BY_ROLE.owner!;
  const photo = state.ui.settingsEdits.personPhoto;
  const [photoSheet, setPhotoSheet] = useState(false);
  const [nameSheet, setNameSheet] = useState(false);
  const [name, setName] = useState(savedName);
  const [phoneSheet, setPhoneSheet] = useState(false);
  const [deleteStep, setDeleteStep] = useState(0);
  // السائق عنده غرض أو مبلغ لم يسلّمه: الزر معطّل والسبب مكتوب (§6 بند 5).
  const driver = state.role === 'driver';
  const undelivered = driver
    && state.deliveries.some((d) => d.status === 'inProgress' || d.status === 'accepted');

  return (
    <SettingsPage title="إعدادات الحساب">
      <Section label="الصورة" data-section-kind="data">
        <Surface>
          <button
            type="button"
            className="sim-settings-logo"
            onClick={() => setPhotoSheet(true)}
            aria-label={photo ? 'غيّر الصورة' : 'أضف صورة'}
          >
            <EntityMark value={savedName} src={photo ?? undefined} size="lg" />
            <span className="sim-settings-logo__text">{photo ? 'غيّر الصورة' : 'أضف صورة'}</span>
          </button>
        </Surface>
      </Section>
      <Section label="الاسم" data-section-kind="data">
        <Surface>
          <ObjectRow
            label={savedName}
            caption="اسمك كما يظهر في التطبيق"
            onPress={() => {
              setName(savedName);
              setNameSheet(true);
            }}
          />
        </Surface>
      </Section>
      <Section label="رقم الهاتف" data-section-kind="data">
        <Surface>
          {/* الجرد (الوكيل الخامس): زر «غيّر الرقم» الخام صار Button
              نصياً sm — نص المواصفة M-08/3.3 حرفياً («وفي نهايته Button
              variant="text" size="sm"»)، والسابقة ResultsLine نفسها. */}
          <ObjectRow
            label={<bdi className="mds-isolated-value" dir="ltr">{ACCOUNT_PHONE}</bdi>}
            caption="للتواصل — للقراءة"
            trailing={<Button variant="text" size="sm" onPress={() => setPhoneSheet(true)}>غيّر الرقم</Button>}
          />
        </Surface>
      </Section>
      <Section label="طريقة الدخول" data-section-kind="data">
        <Surface>
          <ObjectRow label="Google" caption="الحساب المرتبط — للقراءة" />
        </Surface>
      </Section>
      <div className="sim-settings-danger">
        {driver && undelivered ? (
          <>
            <Button variant="text" disabled>احذف الحساب</Button>
            <p className="sim-settings-reason">أكمل حجوزاتك وسلّم المبالغ أولاً.</p>
          </>
        ) : (
          <Button variant="text" onPress={() => setDeleteStep(1)}>احذف الحساب</Button>
        )}
      </div>
      {photoSheet ? (
        <PhotoSheet
          label="صورة الحساب"
          hasPhoto={!!photo}
          onPick={() => dispatch({ type: 'settings/apply', patch: { personPhoto: simPhotoDataUrl(3) } })}
          onRemove={() => dispatch({ type: 'settings/apply', patch: { personPhoto: null } })}
          onDismiss={() => setPhotoSheet(false)}
        />
      ) : null}
      {nameSheet ? (
        <Sheet label="اسمك" onDismiss={() => setNameSheet(false)}>
          <div className="sim-sheet__body">
            <div className="sim-settings-field">
              <NameField label="الاسم" value={name} onChange={setName} error={name.trim() === '' ? 'أدخل الاسم' : undefined} />
            </div>
            <ActionBar
              label="حفظ"
              onPress={() => {
                if (name.trim() === '') return;
                dispatch({ type: 'settings/apply', patch: { personName: name } });
                setNameSheet(false);
              }}
            />
          </div>
        </Sheet>
      ) : null}
      {phoneSheet ? (
        <Sheet label="غيّر الرقم" onDismiss={() => setPhoneSheet(false)}>
          <div className="sim-sheet__body">
            <Surface>
              <ObjectRow label="سيُرسل رمز تحقق إلى رقمك الجديد" caption="مسار التحقق — من التطبيق الحقيقي" />
            </Surface>
          </div>
        </Sheet>
      ) : null}
      {deleteStep === 1 ? (
        <ConfirmSheet
          label="احذف الحساب؟"
          caption="سيُحذف حسابك وبيانات هذا الجهاز — لا يمكن التراجع بعدها."
          value="احذف الحساب"
          onPress={() => setDeleteStep(2)}
          onDismiss={() => setDeleteStep(0)}
        />
      ) : null}
      {deleteStep === 2 ? (
        <ConfirmSheet
          label="متأكد تمامًا؟"
          caption="آخر فرصة: سيُحذف كل شيء من هذا الجهاز نهائيًا."
          value="احذف نهائيًا"
          onPress={() => {
            setDeleteStep(0);
            // المحاكاة تتظاهر: العودة إلى شاشة الأدوار (كما «أعد البيانات»).
            dispatch({ type: 'role/exit' });
          }}
          onDismiss={() => setDeleteStep(0)}
        />
      ) : null}
    </SettingsPage>
  );
}
