# 13: القائمة الجانبية

افتح `index.html`، واضغط زر القائمة في أول شاشة. `component.css` يحل محل `SidePanel.css` كاملاً.

## 1. القرار المعتمد

- حافة القائمة خط مستقيم من فوق إلى تحت، بلا زوايا مدوّرة.
- العنوان «حسابي» و✕ ثابتان في الأعلى، والمحتوى يمر تحتهما.
- يظهر خط رفيع تحت الرأس حين يبدأ التمرير.

## 2. المكوّن: `SidePanel`. لا مكوّن جديد

خاصيتان جديدتان، لأن الرأس اليوم يأتي داخل `children` فيتحرك معها:

| الخاصية | النوع | ماذا تفعل |
|---|---|---|
| `title` | نص | يرسم `mds-side-panel-head` مع `h2` وزر ✕، ويصير اسم اللوحة للقارئ |
| `closeLabel` | نص، وافتراضيه `أغلق` | اسم زر ✕ |

```html
<div class="mds-side-panel mds-side-panel--open">
  <div class="mds-side-panel-scrim"></div>
  <div class="mds-side-panel-panel" role="dialog" aria-modal="true" aria-labelledby="…">
    <header class="mds-side-panel-head"> <h2 class="mds-side-panel-title mds-type-title-section">حسابي</h2> <!-- IconButton: CloseIcon --> </header>
    <div class="mds-side-panel-body"> <!-- children --> </div>
  </div>
</div>
```

- التمرير انتقل من `mds-side-panel-panel` إلى `mds-side-panel-body`. كل كود يقرأ `scrollTop` من اللوحة ينتقل معه.
- `mds-side-panel-head--scrolled` يُضاف حين `scrollTop > 0`، مثل `barScrolled` في `Sheet.tsx`.
- زر ✕ ينادي مسار الإغلاق الموجود نفسه (`requestDismiss`).

**تنبيه:** في المحاكاة قشرة ثانية غير المكتبة: `ds/sim/src/screens/panel/AccountPanel.tsx` ومعها `.sim-apanel` في `PanelScreens.css`. إما أن تستعمل `SidePanel`، أو تأخذ التعديل نفسه. الأفضل الأول، حتى لا تبقى نسختان. و`.sim-apanel-head` يُحذف من المحتوى لأن الرأس صار في المكوّن.

## 3. ما لا يُلمس

- المحتوى: البطاقات والصفوف والأيقونات والكلمات كما في `design-kit/3-panel/K01`. `shared/content.css` للعرض فقط.
- العرض: `100% − size.side-panel-gap`، وأقصاه `size.side-panel-max-width`.
- السحب للإغلاق، والستارة، وEscape، وحبس التركيز، وواجهة السائق ×0.75.
- اسم المشروع الطويل يستعمل `SlideName` من النقطة 06 (`M04`). إن لم تُركّب بعد، فسطر واحد بنقاط مؤقتاً.

## 4. أين يظهر

`ds/sim/src/screens/AccountPanel.tsx` (الحالية)، و`screens/panel/PanelScreens.tsx` (خلف `PANEL_NEXT_READY`)، والشاشة J12 في بداية التطبيق. كل الأدوار تستعمل القائمة نفسها: المالك، والسائق، والمورّد، والمراجع.

## 5. الحركة: كما هي عندكم

| الحركة | الزمن | المنحنى | تقليل الحركة |
|---|---|---|---|
| الفتح | `motion.duration.lg` 360 | `motion.ease.micro` | تظهر في مكانها بتلاشٍ `motion.duration.xs` 120 |
| الإغلاق | `motion.exit.lg` 250 | `motion.ease.exit` | تلاشٍ 120 |
| خط الرأس | `motion.duration.xs` 120 | `motion.ease.micro` | كما هو |

**Safari على iPhone، يُفحص على جهاز حقيقي لأني لم أجرّبه هناك:** الرأس تحت الساعة، وآخر صف فوق شريط الجهاز، والصفحة خلفها لا تتحرك عند آخر القائمة.

## 6. الحالات والصور

| الصورة | الحالة | العرض |
|---|---|---|
| `M01` | مفتوحة | 360 |
| `M02` | المحتوى يمر تحت الرأس | 360 |
| `M03` | آخر القائمة | 360 |
| `M04` | اسم مشروع طويل | 360 |
| `M05` | تحميل | 360 |
| `M06` | المبالغ مخفية | 360 |
| `M07` | عرض 320 | 320 |
| `M08` | خط 200% | 360، خط 200% |

حالات لا تنطبق: لا توجد مبالغ في القائمة، فلا سبع خانات ولا سالب ولا «—». والقائمة لا تكون فارغة أبداً.
