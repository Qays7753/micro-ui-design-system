/**
 * CommonScreens.tsx — S-مراجع (خطة 1.4، جدول 1.4): الشاشات المشتركة
 * والزائر التي لم تكن في المحاكاة:
 *
 * - **G-01 كيف تريد استعمال Micro؟ (مواصفة 3.3 G-01):** بعد أول تسجيل
 *   دخول قبل أي شيء — الرمز، وPageHeader، وسطر «يمكنك تغيير هذا
 *   الاختيار لاحقاً»، وRadio بثلاثة صفوف بعنوان وشرح («لدي مشروع»،
 *   «سائق»، «الاثنان»)، وActionBar «متابعة» معطّل حتى يُختار: المشروع
 *   ← V-04، والسائق ← D-01، والاثنان ← V-04 ثم D-01.
 * - **G-02 مسؤولية Micro:** ورقة auto «قبل أول حجز» — نص المسؤولية
 *   (13.1) وActionBar «أوافق وأتابع» ورابط «ليس الآن». تفتح عند أول
 *   «راجع الطلب» (O-07) لصاحب المشروع، وللسائق نصها Checkbox داخل
 *   D-02.8 (موجود).
 * - **G-05 فعّل الإشعارات وجرّبها (خطوتاها):** «فعّل الإشعارات»
 *   (مفتاح الجهاز في المحاكاة) ثم «جرّب الإشعار» بإشعار حقيقي يصل
 *   مركز الإشعارات، و«نعم، وصل» و«لا، لم يصل» بخطوات هاتفه.
 * - **V-04 مشروع جديد بسرعة:** حقل واحد — اسم المشروع من 2 إلى 40
 *   حرفاً، وActionBar «أنشئ المشروع»، والنجاح إلى واجهة المالك.
 */
import {
  ActionBar,
  BackIcon,
  Button,
  ContextBar,
  IconButton,
  InlineBanner,
  ObjectRow,
  PageHeader,
  Radio,
  Section,
  Sheet,
  StatusBadge,
  Surface,
  TextField,
  Toast,
  Well,
} from '@micro/ds';
import type { RadioOption } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { SCREEN_NAMES } from '../../texts';
import { MicroLogo } from '@micro/ds';

/* ── G-01: كيف تريد استعمال Micro؟ ──────────────────────────────────── */

const USAGE_OPTIONS: RadioOption[] = [
  { value: 'project', label: 'لدي مشروع', caption: 'أدير مشروعي، وأحجز توصيلاً لطلباتي.' },
  { value: 'driver', label: 'سائق', caption: 'أوصّل طلبات لأصحاب المشاريع.' },
  { value: 'both', label: 'الاثنان', caption: 'لدي مشروع، وأعمل سائقاً أيضاً.' },
];

export function UsageChoiceScreen() {
  const dispatch = useSimDispatch();
  const [choice, setChoice] = useState<string | undefined>(undefined);

  const proceed = () => {
    if (!choice) return;
    if (choice === 'driver') {
      // «سائق»: D-01 مباشرة (مواصفة G-01).
      dispatch({ type: 'role/change', role: 'driver' });
      dispatch({ type: 'ui/navigate', screen: 'driverApply', kind: 'forward' });
    } else {
      // «لدي مشروع» و«الاثنان»: V-04 مشروع سريع أولاً.
      dispatch({ type: 'ui/navigate', screen: 'quickProject', kind: 'forward' });
    }
  };

  return (
    <div className="sim-screen" data-sim-screen-body="usageChoice">
      {/* G-01: بلا شريط رئيسي — الرمز ثم العنوان. L7/Y3 (الفحص 2): شاشة
          بلا مربع شريط يحمل الاسم، فالعنوان نفسه h1 الشاشة الوحيد —
          بطباعة title-screen نفسها التي كان يحملها PageHeader (لا تغيير
          بصري). */}
      <div className="sim-screen__body">
        <p className="sim-usage-symbol">
          {/* MICRO-R6: المكان الساكن — MicroLogo بلا حركة. */}
          <MicroLogo size={28} />
        </p>
        <h1 className="sim-entity-title">كيف تريد استعمال مايكرو؟</h1>
        <p className="sim-delivery-empty__line">يمكنك تغيير هذا الاختيار لاحقاً من الإعدادات.</p>
        <Radio label="استعمال مايكرو" items={USAGE_OPTIONS} value={choice} onChange={setChoice} />
        <ActionBar label="متابعة" disabled={choice === undefined} onPress={proceed} />
      </div>
    </div>
  );
}

/* ── G-02: مسؤولية Micro ────────────────────────────────────────────── */

/** نص المسؤولية (13.1) — كما يظهر للمالك قبل أول حجز. (قرار 73و: مايكرو
 *  بالعربية في كل نص ظاهر — الشعار وحده رمز.) */
export const RESPONSIBILITY_TEXT =
  'مايكرو وسيط يوصل أصحاب المشاريع بالسائقين والموردين. التوصيل والجودة والأسعار اتفاق مباشر بينك وبين الطرف الآخر، ومايكرو لا يضمنها ولا طرفاً في النزاع. أبلغنا عن أي مشكلة ونتابعها معك.';

export function ResponsibilitySheet({ onAgree, onDismiss }: { onAgree: () => void; onDismiss: () => void }) {
  return (
    <Sheet label="قبل أول حجز" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">{RESPONSIBILITY_TEXT}</p>
        <ActionBar label="أوافق وأتابع" onPress={onAgree} />
        <Button variant="text" onPress={onDismiss}>
          ليس الآن
        </Button>
      </div>
    </Sheet>
  );
}

/** نسخة الشرح داخل O-07 عند أول «راجع الطلب» (بلا تراكب أوراق) — نفس
 *  النص والقرار، والضغط يقرأه ويخفيه. */
export function ResponsibilityNote({ onAgree }: { onAgree: () => void }) {
  return (
    <Well>
      <p className="sim-form-section__caption">{RESPONSIBILITY_TEXT}</p>
      <Button variant="text" onPress={onAgree}>
        أوافق وأتابع
      </Button>
    </Well>
  );
}

/* ── G-05: فعّل الإشعارات وجرّبها ───────────────────────────────────── */

export function NotificationsSetupScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const enabled = state.admin.notificationsEnabled;
  const prevName = SCREEN_NAMES[state.ui.prevScreen ?? 'today'] ?? 'الرئيسية';
  const [asked, setAsked] = useState(false);
  // R4-34: الإجابة المختارة — راديو لا مربعات اختيار، والسلبية تبقي
  //  الإرشاد وتوسّعه (كانت تمحو القسم كله لحظة الحاجة إليه).
  const [answered, setAnswered] = useState<string | undefined>(undefined);
  // حالة الجهاز الحقيقية (كما في إعدادات التطبيق — R4-8: تُعرض هنا أيضاً).
  const permission =
    typeof Notification !== 'undefined' && typeof Notification.permission === 'string'
      ? Notification.permission
      : 'default';

  return (
    <div className="sim-screen" data-sim-screen-body="notificationsSetup">
      <ContextBar
        label="الإشعارات"
        leading={
          <IconButton label={`رجوع إلى ${prevName}`} onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        {!enabled ? (
          <>
            {/* الخطوة 1: التفعيل (نافذة إذن المتصفح في التطبيق — مفتاح
                الجهاز في المحاكاة). */}
            <PageHeader label="فعّل الإشعارات" />
            <p className="sim-delivery-empty__line">
              تصلك الطلبات إشعارات. إن لم تصلك، لن تعرف بالطلب، والطلب الذي لا ترد عليه ينتهي.
            </p>
            <InlineBanner tone="waiting" label="الإشعارات مغلقة. قد تفوتك طلبات." />
            <ActionBar label="فعّل الإشعارات" onPress={() => dispatch({ type: 'admin/notificationsToggle', enabled: true })} />
            <Button variant="text" onPress={() => dispatch({ type: 'ui/back' })}>
              لاحقاً
            </Button>
          </>
        ) : (
          <>
            {/* الخطوة 2: تجربة الإشعار — R4-8/R2-B9: المحتوى من الأعلى —
                حالة الجهاز الحقيقية ثم الشرح ثم الفعل، والفراغ إلى نهاية
                الشاشة لا وسطها (كان ثلثاها صمتاً بين العنوان والزر). */}
            <PageHeader label="جرّب الإشعار" />
            <Surface>
              <ObjectRow
                label="الإشعارات"
                caption={permission === 'granted' ? 'تعمل على هذا الجهاز' : 'الحالة من إعدادات الهاتف'}
                trailing={
                  permission === 'granted' ? (
                    <span className="sim-settings-value">تعمل</span>
                  ) : (
                    <StatusBadge tone="waiting" label="مغلقة" />
                  )
                }
              />
            </Surface>
            <p className="sim-delivery-empty__line">
              أرسل إشعار تجربة فيصلك في مركز إشعارات هذا الجهاز — إن وصلك فالإعداد سليم وعملك يوصل إليك.
            </p>
            <ActionBar
              label="أرسل إشعار تجربة"
              onPress={() => {
                dispatch({ type: 'admin/testNotification' });
                setAsked(true);
                setAnswered(undefined);
              }}
            />
            {asked ? (
              <Section label="هل وصلك الإشعار؟">
                <Radio
                  label="اختر إجابتك"
                  items={[
                    {
                      value: 'yes',
                      label: 'نعم، وصل',
                      reveal: (
                        <p className="sim-form-help">تمام — إشعاراتك تعمل، وسنعيدك إلى عملك.</p>
                      ),
                    },
                    {
                      value: 'no',
                      label: 'لا، لم يصل',
                      reveal: (
                        <>
                          {/* R4-34: خطوات الإصلاح تبقى ظاهرة مع الإجابة
                              السلبية وتتوسع — كانت تُمحى بالضبط وقت
                              الحاجة إليها. */}
                          <p className="sim-form-help">
                            افتح إعدادات الهاتف ← التطبيقات ← هذا التطبيق، وتأكد أن الإشعارات مفعّلة.
                          </p>
                          <p className="sim-form-help">
                            إن كانت مفعّلة ولم يصل الإشعار، فالمتصفح قد يؤخرها — حاول مرة أخرى الآن.
                          </p>
                          <Button
                            variant="secondary"
                            size="sm"
                            onPress={() => {
                              dispatch({ type: 'admin/testNotification' });
                              setAnswered(undefined);
                            }}
                          >
                            حاول مرة أخرى
                          </Button>
                        </>
                      ),
                    },
                  ]}
                  value={answered}
                  onChange={(v) => {
                    setAnswered(v);
                    // الإيجابية: Toast نجاح ثم العودة إلى العمل (R4-34).
                    if (v === 'yes') {
                      window.setTimeout(() => dispatch({ type: 'ui/back' }), 2200);
                    }
                  }}
                />
              </Section>
            ) : null}
            {answered === 'yes' ? (
              <Toast label="وصلتك التجربة — إشعاراتك تعمل" onDismiss={() => dispatch({ type: 'ui/back' })} />
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

/* ── V-04: مشروع جديد بسرعة ─────────────────────────────────────────── */

export function QuickProjectScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const prevName = SCREEN_NAMES[state.ui.prevScreen ?? 'usageChoice'] ?? 'اختيار الاستعمال';
  const [name, setName] = useState('');
  const valid = name.trim().length >= 2 && name.trim().length <= 40;
  const [error, setError] = useState(false);

  return (
    <div className="sim-screen" data-sim-screen-body="quickProject">
      <ContextBar
        label="مشروع جديد بسرعة"
        leading={
          <IconButton label={`رجوع إلى ${prevName}`} onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        <PageHeader label="مشروعك" />
        <p className="sim-delivery-empty__line">يكون الحجز باسم مشروع. اكتب اسمه الآن، والباقي لاحقاً.</p>
        <TextField
          label="اسم المشروع"
          value={name}
          onChange={(v) => {
            setName(v);
            setError(false);
          }}
          caption={error ? 'اكتب اسم المشروع.' : 'من 2 إلى 40 حرفاً.'}
          state={error ? 'error' : 'idle'}
        />
        <ActionBar
          label="أنشئ المشروع"
          onPress={() => {
            if (!valid) {
              setError(true);
              return;
            }
            dispatch({ type: 'project/quickCreate', name: name.trim(), field: 'عام' });
            dispatch({ type: 'ui/navigate', screen: 'today', kind: 'tab' });
          }}
        />
      </div>
    </div>
  );
}
