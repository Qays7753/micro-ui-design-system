/**
 * DriverApplyScreens — S-سائق (خطة التطبيق 1.3، مرجع التوصيل 3.3 ر-س1):
 * شاشات التقديم كسائق بأسرها — بنيت في هذه المرحلة بالمكوّنات القائمة:
 *
 * - **D-01 قدّم كسائق (`driverApply`):** صفحة فرعية تشرح ما يلزم (الوثائق،
 *   والصورة، والسيارة) ثم «ابدأ التقديم» — ومع مسودة تتحول إلى «أكمل
 *   تقديمك» مع الخطوة التي وصلها.
 * - **D-02 التقديم بثماني خطوات (`driverApplyForm`):** شاشة عمق كنموذج
 *   الحجز O-05 (L1.1 قاعدة 4): رأس «الخطوة {N} من 8» وشريط تقدم رفيع،
 *   وPageHeader لاسم الخطوة وحده (القرار 28)، وActionBar «التالي»
 *   (و«أرسل التقديم» في الأخيرة)، و«✕» بورقة تأكيد «تقديمك محفوظ،
 *   وتكمله متى شئت»، وكل «التالي» يحفظ المسودة (ح40). الخطوات:
 *   عنك، وسيارتك، ووثائقك، وأين تعمل، وأسعارك، وخطوطك الثابتة،
 *   ويوم كامل، وراجع وأرسل.
 * - **D-03 حالة التقديم (`driverApplyStatus`):** قيد المراجعة (ورقمك
 *   كسائق ظاهر — يُعطى من أول ما يبدأ التقديم) أو مرفوض بسببه الحرفي
 *   و«صحّح وأعد التقديم».
 * - **D-04 مرحباً بك (`driverWelcome`):** رقمك Metric وقائمة مهام أول
 *   يوم (فعّل الإشعارات ← G-05 يُركّب في مرحلة الشاشات المشتركة،
 *   وشارك ملفك، وأضف خطاً ثابتاً ← D-15) و«اذهب إلى الطلبات».
 *
 * قرار الإدارة (مقبول/مرفوض) يصل من الإدارة في التطبيق الحقيقي —
 * في المحاكاة مفتاحان صادقان في لوحة المحاكاة (كما O-16).
 */
import {
  ActionBar,
  BackIcon,
  Checkbox,
  ChoiceGrid,
  CloseIcon,
  ContextBar,
  FilterChips,
  IconButton,
  KeyValueList,
  Metric,
  PageHeader,
  Radio,
  Section,
  Sheet,
  StatusBadge,
  Surface,
  TextField,
  Well,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { moneyText } from '../parts';
import { SimActionBar } from '../../shell/SimActionBar';
import { GOVERNORATES } from '../../delivery/types';
import type { DriverApplyState } from '../../delivery/types';

/* ── أصناف السيارات (D-02.2): قائمة المحاكاة نفسها في O-02 — «ما تحمله»
   موثق لثلاثة منها في بيانات المحاكاة فقط، فلا يُخترع لباقيها وصف. ── */
export const APPLY_VEHICLES: readonly { value: string; label: string; caption?: string }[] = [
  { value: 'بكب', label: 'بكب', caption: 'أغراض متوسطة حتى نحو 300 كغ' },
  { value: 'فان صغير', label: 'فان صغير', caption: 'أثاث خفيف وأغراض كبيرة حتى نحو 500 كغ' },
  { value: 'سيارة صغيرة', label: 'سيارة صغيرة', caption: 'طرود صغيرة حتى نحو 80 كغ' },
  { value: 'فان كبير', label: 'فان كبير' },
  { value: 'شاحنة صغيرة', label: 'شاحنة صغيرة' },
];

/** أسماء الخطوات الثماني (PageHeader لكل خطوة — القرار 28). */
export const APPLY_STEPS: readonly string[] = [
  'عنك',
  'سيارتك',
  'وثائقك',
  'أين تعمل؟',
  'أسعارك',
  'خطوطك الثابتة',
  'يوم كامل',
  'راجع وأرسل',
];

/** رقم المتقدم في المحاكاة — سائقها الحي نفسه (يُعطى عند حفظ الخطوة 1). */
const APPLY_NUMBER = '1042';

/* ── D-01: قدّم كسائق ──────────────────────────────────────────────── */

export function DriverApplyIntroScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const apply = state.driverApply;
  /* S-مراجع (إصلاح أسلاك D-01/D-03/D-04): بعد الإرسال لا تعود صفحة
     البدء — القيد/الرفض حالته (D-03)، والقبول ترحيبه (D-04). كانت
     الحالات لا طريق إليها من المقدمة، وD-04 يتيمًا لا يفتحه شيء. */
  if (apply.status === 'review' || apply.status === 'rejected') {
    return <DriverApplyStatusScreen />;
  }
  if (apply.status === 'accepted') {
    return <DriverWelcomeScreen />;
  }
  const draft = apply.status === 'draft';

  return (
    <>
      <ContextBar
        label="شريط السياق"
        leading={
          <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        {draft ? (
          /* مع مسودة: الجمل تُزال والعنوان «أكمل تقديمك» (ر-س1 البند 3). */
          <>
            <PageHeader label="أكمل تقديمك" />
            <p className="sim-form-section__caption">
              وصلت إلى الخطوة {Math.max(1, apply.step)} من 8: {APPLY_STEPS[Math.max(1, apply.step) - 1]}
            </p>
          </>
        ) : (
          <>
            <PageHeader label="وصّل لأصحاب المشاريع" />
            <p className="sim-apply-line">يختارك أصحاب المشاريع من ملفك، ويحجزون معك مباشرة.</p>
            <p className="sim-apply-line">تحدد أسعارك وخطوطك والأيام التي تعمل فيها.</p>
            <p className="sim-apply-line">لا تأخذ Micro عمولة. الأجرة لك كاملة.</p>
          </>
        )}
        <Section label="جهّز هذه قبل أن تبدأ">
          <div className="sim-rows">
            <p className="sim-apply-line">صورة شخصية واضحة لوجهك</p>
            <p className="sim-apply-line">هويتك ورقمك الوطني</p>
            <p className="sim-apply-line">رخصة القيادة</p>
            <p className="sim-apply-line">رخصة السيارة</p>
            <p className="sim-apply-line">رقم اللوحة</p>
          </div>
        </Section>
        <p className="sim-form-section__caption">يستغرق نحو 10 دقائق. يمكنك التوقف والإكمال لاحقاً.</p>
      </div>
      <SimActionBar>
        <ActionBar
          label={draft ? 'أكمل' : 'ابدأ التقديم'}
          onPress={() =>
            dispatch({ type: 'ui/navigate', screen: 'driverApplyForm', kind: 'forward' })
          }
        />
      </SimActionBar>
    </>
  );
}

/* ── D-03: حالة التقديم ─────────────────────────────────────────────── */

export function DriverApplyStatusScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const apply = state.driverApply;
  const [showSent, setShowSent] = useState(false);
  /* S-مراجع (إصلاح أسلاك D-03/D-04): القبول يقلب الشاشة إلى الترحيب —
     كان يعرض «قيد المراجعة» حتى بعد قبول الإدارة. */
  if (apply.status === 'accepted') {
    return <DriverWelcomeScreen />;
  }
  const rejected = apply.status === 'rejected';

  return (
    <>
      <ContextBar
        label="شريط السياق"
        leading={
          <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        <div className="sim-apply-status">
          <StatusBadge label={rejected ? 'مرفوض' : 'قيد المراجعة'} tone={rejected ? 'problem' : 'info'} />
        </div>
        {rejected ? (
          <>
            <PageHeader label="لم يُقبل طلبك" />
            <Well>{apply.reason ?? 'معلومات ناقصة في تقديمك.'}</Well>
          </>
        ) : (
          <>
            <PageHeader label="طلبك لدى الإدارة" />
            <p className="sim-apply-line">
              نراجع معلوماتك ووثائقك، ونتصل بك على هاتفك. يصلك إشعار بالنتيجة.
            </p>
            <Surface>
              <KeyValueList items={[{ label: 'رقمك كسائق', value: APPLY_NUMBER }]} />
            </Surface>
            <Section label="ما أرسلت">
              <button
                type="button"
                className="sim-apply-link"
                onClick={() => setShowSent(true)}
              >
                اعرض ما أرسلت
              </button>
            </Section>
          </>
        )}
      </div>
      {rejected ? (
        <SimActionBar>
          <ActionBar
            label="صحّح وأعد التقديم"
            onPress={() => {
              /* المرفوض يعود مسودة (المخفّض)، وD-02 يفتح على أولها. */
              dispatch({ type: 'driver/applyEdit' });
              dispatch({ type: 'ui/navigate', screen: 'driverApplyForm', kind: 'forward' });
            }}
          />
        </SimActionBar>
      ) : null}
      {showSent ? (
        <ApplySummarySheet apply={apply} onDismiss={() => setShowSent(false)} />
      ) : null}
    </>
  );
}

/** «اعرض ما أرسلت» — ملخص D-02.8 للقراءة فقط (قيد المراجعة). */
function ApplySummarySheet({ apply, onDismiss }: { apply: DriverApplyState; onDismiss: () => void }) {
  return (
    <Sheet label="ما أرسلت" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <Surface>
          <KeyValueList
            items={[
              { label: 'الاسم', value: apply.name || '—' },
              { label: 'نوع السيارة', value: apply.vehicleKind || '—' },
              { label: 'رقم اللوحة', value: apply.plate || '—' },
              { label: 'محافظتك', value: apply.governorate || '—' },
              { label: 'يوصّل إلى', value: [...apply.provinces].join('، ') || '—' },
              {
                label: `داخل ${apply.governorate || 'محافظتك'}`,
                value: apply.insidePrice != null ? moneyText(apply.insidePrice) : '—',
              },
              { label: 'يوم كامل', value: apply.fullDay.enabled ? moneyText(apply.fullDay.price ?? 0) : 'لا' },
            ]}
          />
        </Surface>
      </div>
    </Sheet>
  );
}

/* ── D-04: مرحباً بك ────────────────────────────────────────────────── */

export function DriverWelcomeScreen() {
  const dispatch = useSimDispatch();
  /* قائمة مهام أول يوم: تحدد وحدها عند الإنجاز (ر-س2). */
  const [done, setDone] = useState<Record<string, boolean>>({});
  const tasks = [
    { key: 'notify', label: 'فعّل الإشعارات وجرّبها', later: null },
    { key: 'share', label: 'شارك ملفي', later: null },
    { key: 'route', label: 'أضف خطاً ثابتاً', later: null },
  ];
  return (
    <>
      <ContextBar label="شريط السياق" />
      <div className="sim-screen__body">
        <PageHeader label="أنت سائق في Micro" />
        <Surface>
          <Metric label="رقمك" value={APPLY_NUMBER} />
        </Surface>
        <Section label="مهام يومك الأول">
          <div className="sim-rows">
            {tasks.map((task) => (
              <Checkbox
                key={task.key}
                label={task.label}
                caption={task.later ?? undefined}
                selected={!!done[task.key]}
                onChange={(sel) => {
                  if (task.later) return; /* العلامة الصادقة: ما لم يُبن بعد لا يُنجز */
                  setDone((d) => ({ ...d, [task.key]: sel }));
                  /* S-مراجع (خطة 1.4 — G-05): أول مهمة في يوم السائق
                     تفتح صفحة الإشعارات بخطوتيها (ر-س2). */
                  if (task.key === 'notify' && sel) {
                    dispatch({ type: 'ui/navigate', screen: 'notificationsSetup', kind: 'forward' });
                  }
                  if (task.key === 'route' && sel) {
                    dispatch({ type: 'ui/openSheet', id: 'driverRoute' });
                  }
                }}
              />
            ))}
          </div>
        </Section>
        <p className="sim-apply-line">أضف خطوطك الثابتة لتظهر أولاً في البحث.</p>
      </div>
      <SimActionBar>
        <ActionBar
          label="اذهب إلى الطلبات"
          onPress={() => {
            /* المقبول يصير سائق المحاكاة (تبديل الواجهة يحفظ البيانات). */
            dispatch({ type: 'role/change', role: 'driver' });
            dispatch({ type: 'ui/navigate', screen: 'driverOrders', kind: 'tab' });
          }}
        />
      </SimActionBar>
    </>
  );
}

/* ── D-02: التقديم بثماني خطوات ─────────────────────────────────────── */

/** تحقق كل خطوة — نص الخطأ تحت الحقل الذي ينقصه (مواصفة D-02). */
function applyErrors(step: number, a: DriverApplyState): string[] {
  switch (step) {
    case 1: {
      const out: string[] = [];
      if (!a.name.trim().includes(' ')) out.push('اكتب اسمك الكامل بالعربية.');
      if (!/^07\d{8}$/.test(a.phone)) out.push('اكتب رقم هاتف أردنياً يبدأ بـ07.');
      if (!/^\d{10}$/.test(a.nationalId)) out.push('الرقم الوطني 10 أرقام.');
      if (!a.photo) out.push('ارفع صورتك الشخصية.');
      return out;
    }
    case 2:
      if (!a.vehicleKind) return ['اختر نوع سيارتك.'];
      if (!/\d{2}-\d{4,5}/.test(a.plate)) return ['اكتب رقم اللوحة كما هو على السيارة.'];
      return [];
    case 3: {
      const missing = !a.docs.id ? 'الهوية' : !a.docs.license ? 'رخصة القيادة' : !a.docs.vehicle ? 'إثبات المركبة' : null;
      return missing ? [`ارفع ${missing}.`] : [];
    }
    case 4:
      if (!a.governorate) return ['اختر محافظتك.'];
      if (a.district.trim().length < 2) return ['اكتب منطقتك (من حرفين إلى 40).'];
      if (!a.provinces.length) return ['اختر محافظة واحدة على الأقل توصّل إليها.'];
      return [];
    case 5:
      if (a.insidePrice == null || a.insidePrice <= 0) return [`حدد سعرك داخل ${a.governorate}.`];
      return [];
    case 6:
      return []; /* الخطوة اختيارية («تخطَّ، وأضيفها لاحقاً»). */
    case 7:
      if (a.fullDay.enabled && (a.fullDay.price == null || a.fullDay.price <= 0)) return ['حدد سعر اليوم.'];
      return [];
    case 8:
      if (!a.acceptMicro || !a.pledge) return ['يجب الموافقة على الاثنين.'];
      return [];
    default:
      return [];
  }
}

export function DriverApplyFormScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const saved = state.driverApply;
  const [step, setStep] = useState(() => Math.min(8, Math.max(1, saved.status === 'none' ? 1 : saved.step || 1)));
  const [draft, setDraft] = useState<DriverApplyState>(saved);
  const [errors, setErrors] = useState<string[]>([]);
  const [confirmExit, setConfirmExit] = useState(false);
  const errs = applyErrors(step, draft);

  const patch = (p: Partial<DriverApplyState>) => {
    setDraft((d) => ({ ...d, ...p }));
    setErrors([]);
  };

  const saveStep = (next: number) => {
    /* كل «التالي» يحفظ المسودة (ح40) — والرقم يعطى من أول حفظ. */
    dispatch({
      type: 'driver/applyDraft',
      patch: { ...draft, step: next > step ? next : step },
    });
    setStep(next);
    setErrors([]);
  };

  const onStepAction = () => {
    if (errs.length) {
      setErrors(errs);
      return;
    }
    if (step < 8) {
      saveStep(step + 1);
      return;
    }
    /* الخطوة الأخيرة: أرسل التقديم → D-03 قيد المراجعة. */
    dispatch({ type: 'driver/applyDraft', patch: { ...draft, step: 8 } });
    dispatch({ type: 'driver/applySubmit' });
    dispatch({ type: 'ui/navigate', screen: 'driverApplyStatus', kind: 'forward' });
  };

  const barLabel = step < 8 ? 'التالي' : 'أرسل التقديم';

  return (
    <>
      {/* الشريط الفرعي: رجوع (للخطوة السابقة) و«✕» بتأكيده — المسودة تبقى. */}
      <ContextBar
        label="شريط السياق"
        leading={
          <IconButton
            label="رجوع"
            onPress={() => {
              if (step > 1) {
                setStep(step - 1);
                setErrors([]);
              } else {
                dispatch({ type: 'ui/back' });
              }
            }}
          >
            <BackIcon size={20} />
          </IconButton>
        }
        trailing={
          <IconButton label="أغلق" onPress={() => setConfirmExit(true)}>
            <CloseIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        {/* رأس الخطوة (P9.1): «الخطوة N من 8» وشريط تقدم رفيع تحته — كما O-05. */}
        <div className="sim-steps" data-form-step="current">
          <p className="sim-steps__count">{`الخطوة ${step} من 8`}</p>
          <div
            className="sim-steps__track"
            role="progressbar"
            aria-label="تقدم التقديم"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={8}
          >
            <div className="sim-steps__fill" style={{ width: `${(step / 8) * 100}%` }} />
          </div>
        </div>
        <PageHeader label={APPLY_STEPS[step - 1]!} />
        {step >= 2 ? <p className="sim-form-section__caption">رقمك {APPLY_NUMBER}</p> : null}
        {errors.length ? (
          <ul className="sim-form-errors">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        ) : null}
        <ApplyStepFields step={step} draft={draft} patch={patch} dispatch={dispatch} />
      </div>
      {step === 6 ? (
        /* الخطوة اختيارية: رابط تخطٍّ فوق الشريط (مواصفة D-02.6). */
        <button type="button" className="sim-apply-link" onClick={() => saveStep(7)}>
          تخطَّ، وأضيفها لاحقاً
        </button>
      ) : null}
      <SimActionBar>
        <ActionBar label={barLabel} onPress={onStepAction} />
      </SimActionBar>
      {confirmExit ? (
        <Sheet label="تقديمك محفوظ، وتكمله متى شئت." onDismiss={() => setConfirmExit(false)}>
          <div className="sim-sheet__actions">
            <ActionBar
              label="اخرج"
              onPress={() => {
                dispatch({ type: 'driver/applyDraft', patch: { ...draft, step } });
                setConfirmExit(false);
                dispatch({ type: 'ui/back' });
              }}
            />
            <ActionBar label="أكمل التقديم" onPress={() => setConfirmExit(false)} />
          </div>
        </Sheet>
      ) : null}
    </>
  );
}

/* ── حقول كل خطوة (D-02.1..D-02.8) ──────────────────────────────────── */

function ApplyStepFields({
  step,
  draft,
  patch,
  dispatch,
}: {
  step: number;
  draft: DriverApplyState;
  patch: (p: Partial<DriverApplyState>) => void;
  dispatch: ReturnType<typeof useSimDispatch>;
}) {
  switch (step) {
    case 1:
      return (
        <>
          <p className="sim-apply-line">يرى أصحاب المشاريع اسمك وصورتك.</p>
          <TextField label="الاسم بالعربية" value={draft.name} onChange={(v) => patch({ name: v })} caption="اكتب اسمك الكامل بالعربية." />
          <TextField label="الهاتف" value={draft.phone} onChange={(v) => patch({ phone: v })} caption="رقم حسابك، ويتصل عليه أصحاب المشاريع." />
          <TextField label="الرقم الوطني" value={draft.nationalId} onChange={(v) => patch({ nationalId: v })} caption="لا يراه إلا الإدارة." />
          <Section label="الصورة الشخصية">
            <div className="sim-rows">
              <p className="sim-apply-line">وجهك واضح ومن الأمام.</p>
              <p className="sim-apply-line">بلا نظارة شمسية.</p>
              <p className="sim-apply-line">إضاءة جيدة.</p>
              {/* رفع محاكى (بلا ملف فعلي في المحاكاة) — زران كما في المواصفة. */}
              <div className="sim-sheet__actions">
                <button type="button" className="sim-apply-link" onClick={() => patch({ photo: true })}>
                  {draft.photo ? 'غيّر الصورة' : 'صوّر الآن'}
                </button>
                <button type="button" className="sim-apply-link" onClick={() => patch({ photo: true })}>
                  {draft.photo ? 'الصورة مرفوعة' : 'اختر من الهاتف'}
                </button>
              </div>
            </div>
          </Section>
        </>
      );
    case 2:
      return (
        <>
          <p className="sim-apply-line">يختار أصحاب المشاريع بحسب نوع السيارة.</p>
          <Radio
            label="نوع السيارة"
            items={APPLY_VEHICLES.map((v) => ({ value: v.value, label: v.label, caption: v.caption }))}
            value={draft.vehicleKind || undefined}
            onChange={(v) => patch({ vehicleKind: v })}
          />
          <TextField label="رقم اللوحة" value={draft.plate} onChange={(v) => patch({ plate: v })} caption="مثلاً 12-34567. لا يراه صاحب المشروع إلا بعد تأكيد الحجز." />
        </>
      );
    case 3: {
      const docs: [keyof DriverApplyState['docs'], string][] = [
        ['id', 'الهوية'],
        ['license', 'رخصة القيادة'],
        ['vehicle', 'إثبات المركبة'],
      ];
      return (
        <>
          <p className="sim-apply-line">تراجعها الإدارة قبل قبولك.</p>
          <Surface>
            <div className="sim-rows">
              {docs.map(([key, name]) => (
                <div key={key} className="sim-apply-doc">
                  <span>{name}</span>
                  <StatusBadge label={draft.docs[key] ? 'رُفعت' : 'لم تُرفع بعد'} tone={draft.docs[key] ? 'done' : 'neutral'} />
                  <button type="button" className="sim-apply-link" onClick={() => patch({ docs: { ...draft.docs, [key]: true } })}>
                    {draft.docs[key] ? 'غيّر' : 'صوّر'}
                  </button>
                </div>
              ))}
            </div>
          </Surface>
        </>
      );
    }
    case 4:
      return (
        <>
          <ChoiceGrid label="محافظتك" items={GOVERNORATES.map((g) => ({ value: g, label: g }))} value={draft.governorate || null} onChange={(v) => patch({ governorate: v })} />
          <TextField label="منطقتك" value={draft.district} onChange={(v) => patch({ district: v })} caption="من 2 إلى 40 حرفاً." />
          <FilterChips
            label="المحافظات التي توصّل إليها"
            leading={GOVERNORATES.filter((g) => g !== draft.governorate).map((g) => ({ value: g, label: g }))}
            value={draft.provinces}
            onChange={(v) => patch({ provinces: v })}
          />
          <p className="sim-form-section__caption">تظهر في البحث لأي طريق بين هذه المحافظات.</p>
        </>
      );
    case 5:
      return (
        <>
          <p className="sim-apply-line">كل سعر للاتجاهين، فسعر عمّان ← الزرقاء هو نفسه سعر الزرقاء ← عمّان.</p>
          <Surface>
            <div className="sim-rows">
              <div className="sim-apply-doc">
                <span>داخل {draft.governorate || 'محافظتك'}</span>
                <input
                  className="sim-apply-price"
                  inputMode="numeric"
                  aria-label={`سعر داخل ${draft.governorate || 'محافظتك'}`}
                  placeholder="0.000"
                  value={draft.insidePrice != null ? moneyText(draft.insidePrice) : ''}
                  onChange={(e) => patch({ insidePrice: Number(e.target.value.replace(/[^\d]/g, '')) || null })}
                />
                <span>د</span>
              </div>
            </div>
          </Surface>
          <p className="sim-form-section__caption">الطريق الذي لا سعر له، تحدد سعره حين يصلك الطلب.</p>
        </>
      );
    case 6:
      return (
        <>
          <p className="sim-apply-line">إن كان لديك طريق تخرج عليه في أيام معينة، أضفه. السائقون الذين لهم خطوط يظهرون أولاً في البحث.</p>
          {/* قائمة الخطوط تُدار في D-13/D-15 — من هنا زر الفتح. */}
          <button type="button" className="sim-apply-link" onClick={() => dispatch({ type: 'ui/openSheet', id: 'driverRoute' })}>
            أضف خطاً
          </button>
        </>
      );
    case 7:
      return (
        <>
          <p className="sim-apply-line">يحجزك صاحب المشروع ليوم أو جزء منه، وتكون له وحده في هذا الوقت، بسعر ثابت.</p>
          <Checkbox label="أقبل حجز يوم كامل" selected={draft.fullDay.enabled} onChange={(v) => patch({ fullDay: { ...draft.fullDay, enabled: v } })} />
          {draft.fullDay.enabled ? (
            <div className="sim-apply-doc">
              <span>سعر اليوم</span>
              <input
                className="sim-apply-price"
                inputMode="numeric"
                aria-label="سعر اليوم"
                placeholder="0.000"
                value={draft.fullDay.price != null ? moneyText(draft.fullDay.price) : ''}
                onChange={(e) => patch({ fullDay: { ...draft.fullDay, price: Number(e.target.value.replace(/[^\d]/g, '')) || null } })}
              />
              <span>د</span>
            </div>
          ) : null}
        </>
      );
    default:
      return (
        <>
          {/* D-02.8: ملخص بأقسام — KeyValueList مختصر لكل قسم. */}
          <Surface>
            <KeyValueList
              items={[
                { label: 'عنك', value: `${draft.name || '—'} · ${draft.vehicleKind || '—'}` },
                { label: 'وثائقك', value: draft.docs.id && draft.docs.license && draft.docs.vehicle ? 'الثلاث مرفوعة' : 'ناقصة' },
                { label: 'أين تعمل', value: `${draft.governorate || '—'} · ${draft.provinces.join('، ') || '—'}` },
                { label: 'أسعارك', value: draft.insidePrice != null ? `${moneyText(draft.insidePrice)} د داخل ${draft.governorate}` : '—' },
                { label: 'يوم كامل', value: draft.fullDay.enabled ? moneyText(draft.fullDay.price ?? 0) : 'لا' },
              ]}
            />
          </Surface>
          <Well>
            <p className="sim-apply-line">مسؤولية Micro: التوصيل بينك وبين صاحب المشروع، وMicro تدير الحجز والسجل والمبالغ ولا تضمن الأغراض ولا تقاضي أجورها.</p>
          </Well>
          <Checkbox label="أوافق على مسؤولية Micro." selected={draft.acceptMicro} onChange={(v) => patch({ acceptMicro: v })} />
          <Checkbox label="أتعهد بأن أوصّل بنفسي، وبسيارتي المعتمدة." selected={draft.pledge} onChange={(v) => patch({ pledge: v })} />
        </>
      );
  }
}

/** ChoiceGrid بجعل المحافظات صفوفاً قابلة للاختيار (واحدة). */
