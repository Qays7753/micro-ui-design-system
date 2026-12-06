# SidePanel

اللوحة الجانبية لحساب المستخدم (ACCOUNT-PANEL-1.0 §ج + ب2 وب3 — وحدة أ16 في PLAN-DELIVERY، معتمدة من المالك 2026-12-06).

## متى تُستخدم

- لوحة الحساب والإعدادات التي يفتحها `ProjectSwitcher` من جهته (بداية `ContextBar`): صورة الشخص واسمه ومشروعه، ومشاريعه وأدواره، والمفاتيح السريعة، وإعدادات المشروع والتطبيق والحساب، والمساعدة والخروج.
- حاوية فقط، كما أن `Sheet` حاوية: الرأس والأقسام تركيب من مكوّنات موجودة عند التطبيق (`EntityMark lg` + النصوص + `IconButton close`، و`Section`، و`Surface`، و`ObjectRow`، و`Toggle`…). المكتبة لا تعرف الحفظ ولا تغيير الصورة ولا تسجيل الخروج.

## الشكل (ب2)

- **الجهة:** بداية السطر (`inset-inline-start: 0`) — اليمين في RTL، جهة المدخل نفسه. تفتح بالضغط فقط، لا سحبًا من الحافة (إيماءة رجوع iOS تبقى للتطبيق).
- **العرض:** `calc(100% − size.side-panel-gap)` بحد أقصى `size.side-panel-max-width`. الفجوة الثابتة تضمن شريط ستار ظاهرًا أعرض من `size.touch-min` في كل جهاز — يُغلق بالضغط عليه.
- **الارتفاع:** ملء الشاشة من أعلاها إلى أسفلها؛ **الزاويتان المواجهتان للمحتوى** (عند النهاية) `radius.xl`، والزاويتان عند الحافة مسطحتان. ظل `elevation.float`، وخلفية `canvas` والمجموعات سطوح بيضاء داخلها — تشريح الورقة نفسه.
- **الطبقات:** الستار `layer.scrim` واللوحة `layer.sheet`؛ **أي ورقة تُفتح من داخلها تأخذ `layer.sheet-2` و`layer.scrim-2`** (ضمن `layer.max-stacked-sheets`) — `Sheet` يقرأ سجلّ اللوحات المشترك لحظة تركيبه فيقرّر مستواه.
- **الحواف الآمنة:** `env(safe-area-inset-top/bottom)` فوق `layout.sheet-padding` عموديًا، و`layout.sheet-padding` جانبيًا. التمرير: اللوحة كلها منطقة تمرير واحدة (الرأس يمرّر معها) بـ`overscroll-behavior: contain`.
- **الخلفية خلفها `inert`** والتمرير خلفها مقفل، **والتركيز محبوس داخلها** (Tab يدور فيها).

## الحركة (h05/h06/h07 على المحور الأفقي — «لا رموز جديدة»)

| الحدث | الحركة | المدة والمنحنى | تقليل الحركة |
|---|---|---|---|
| فتح | اللوحة `translateX(100%) → 0` والستار `opacity 0 → 1` معًا | `motion.emphasized` (360) | اللوحة في مكانها و`opacity` برمز التلاشي |
| إغلاق | `translateX(0 → 100%)` والستار `1 → 0` | `motion.exit` | تلاشٍ |
| سحب | نحو الحافة: 1:1 مع الإصبع والستار `1 − المسافة ÷ العرض`؛ نحو الشاشة: `× 0.25` بحد أقصى 24 (overdrag) | — | السحب يتبع الإصبع والإكمال تلاشٍ |
| إفلات | إغلاق إن بلغ `0.3` من العرض أو السرعة `0.6px/ms`؛ وإلا رجوع | الرجوع `motion.standard` | — |

(العتبات أرقام ح05–ح07 نفسها التي تعمل بها عائلة الورقة في المكتبة؛ الرموز المقابلة موجودة في `tokens.json`: `motion.sheet-dismiss-drag-ratio/velocity` و`motion.press-cancel-px` و`motion.emphasized/exit/standard`. أسماء overdrag الرمزية لم تدخل `tokens.json` بعد، فقيمها موثقة هنا.)

## الإغلاق بالطرق الخمس (ب3)

1. **الضغط على الستار** — بزوج المؤشر نفسه، مع نافذة تهدئة `motion.sheet-open-settle` بعد الفتح وحراسة النقرة الشبحية (عقد الورقة نفسه).
2. **زر الإغلاق في الرأس** — زر التطبيق: يستعمل `close()` على المرجع أو يقلب `open` بنفسه.
3. **السحب** من أي مكان في اللوحة، أفقيًا بعد 8px بلا نية رأسية (`motion.press-cancel-px`).
4. **Escape** — تجيبها اللوحة العليا وحدها (ورقة فوقها تملك المفتاح).
5. **رجوع أندرويد** — انظر أدناه.

كل مسار داخلي (ستار/سحب/Escape/`close()`) يحرّك الخروج أولًا ثم يطلق `onDismiss` عند اكتماله، و`onClosed` بعده — عقد الورقة نفسه (و-2 البند 30). `open=false` من التطبيق يشغّل الخروج نفسه بلا `onDismiss`.

## رجوع أندرويد (مسار التطبيق — موثّق هنا بالتنفيذ)

المكتبة لا تدخل مدخلًا في سجل التاريخ. التطبيق الذي يريد رجوع أندرويد يغلق اللوحة يفعل هذا عند فتحها، ويرجع في توقيت `popstate` إلى أحد مساريه:

```tsx
useEffect(() => {
  if (!panelOpen) return;
  history.pushState({ sidePanel: true }, '');
  const onPop = () => setPanelOpen(false);      // المسار (أ): قلب الحالة
  window.addEventListener('popstate', onPop);
  return () => { window.removeEventListener('popstate', onPop); };
}, [panelOpen]);
// أو المسار (ب): في onPop تستدعي panelRef.current?.close() — نفس حركة الخروج
// بقرار التطبيق، مع onDismiss وonClosed كما في كل مسارات الإغلاق.
```

الإزالة النظيفة عند الإغلاق البرمجي (زر الرأس): إن لم يمر التطبيق بـ`popstate` فليستدعي `history.back()` في `onClosed` ليعيد سجل التاريخ إلى حالته. وiOS المثبّت: إيماءة حافة الرجوع (`gesture.back-edge`) تبقى مخصصة لنظام التطبيق — اللوحة لا تدّعيها.

## الخصائص (23.18 + ACCOUNT-PANEL §ج)

`open` (من التطبيق)، `onDismiss` (طلب الإغلاق: ستار، أو سحب، أو Escape)، `onClosed` (اكتمال حركة الخروج — ب3: يعود التركيز إلى المدخل)، `labelledBy` (معرّف عنوان اللوحة: `aria-labelledby` عليه والتركيز الأول إليه)، `children` (المحتوى كله). والمرجع يحمل `close()` البرمجي — نفس حركة الخروج.

## حالات القائمة (9.0)

`SidePanel.states.ts`: default، opening، open، dragging، pastThreshold، closing، reducedMotion.

## مثال

```tsx
import { SidePanel, IconButton, CloseIcon, t } from '@micro/ds';

const [open, setOpen] = useState(false);
const panelRef = useRef<SidePanelHandle>(null);

<ProjectSwitcher label={name} caption={role} target="panel" onPress={() => setOpen(true)} />
<SidePanel
  ref={panelRef}
  open={open}
  labelledBy="account-panel-title"
  onDismiss={() => setOpen(false)}
  onClosed={() => { setPanelGone(true); }}
>
  {/* رأس التطبيق: EntityMark lg + الاسم + IconButton close ثم الأقسام */}
</SidePanel>
```

> **التركيب كاملًا** (ب1–ب7): رأس الحساب من `EntityMark lg` + النصوص + `IconButton close`، ومشاريعه بـ`ObjectRow` و`EntityMark md` مع ✓ للحالي، والمفاتيح السريعة (`Toggle` لإخفاء المبالغ)، والإعدادات والأسفل بصفوف `ObjectRow` بأيقوناتها — كلها عند التطبيق كما في صفحة المختبر.
