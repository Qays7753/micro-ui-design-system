# المكوّنات الستة: MICRO-R5

كود React 19 وTypeScript بالشكل المعتمد. **هذا الكود يُنسخ كما هو.**

| | |
|---|---|
| `src/components/` | مجلد لكل مكوّن، ومعه ملفات رسمه واختباره |
| `src/lib/chart-kit/` | المشترك بين الرسوم الأربعة. **يُنسخ معها** |
| `MICRO-R5-demo.html` | كل مكوّن بكل حالاته. يُفتح على الهاتف مباشرة |
| `screens/` | صورة لكل مكوّن على عرض 360 |

---

# 1. النسخ
1. انسخ `src/components/*` إلى `ds/src/components/`، و`src/lib/chart-kit` إلى `ds/src/lib/`.
2. **`StartArt` و`PhotoCrop` يستبدلان الموجودَين.** احذف من المجلدين القديمين ما ليس هنا (`.states.ts` و`README.md` القديمان). خصائصهما تغيّرت، فيتغيّر من يستعملهما: `ds/lab/src/domains/start.tsx` و`ds/sim/src/screens/start/StartFlow.tsx`.
3. أضف الرموز في القسم 5 إلى مصدر الرموز. الكود يعمل قبلها، لأن كل رمز معه قيمته، لكن `tools/mds-vars-check.py` يفشل حتى تُضاف.
4. أضف الستة إلى `ds/src/index.ts`.

الرسوم تُستورد بـ`?raw`، وهو معرّف عندكم في `env.d.ts`.

---

# 2. الخصائص

## 2.1 StartArt
| الخاصية | النوع | |
|---|---|---|
| `scene` | `welcome` `account` `browser` `project` `driver` `review` | أي رسم |
| `label` | نص | وصف واحد لقارئ الشاشة |
| `space` | `default` `banner` `three-cards` | ما تحت اللوحة. يغيّر الارتفاع على الشاشة القصيرة وحدها |
| `paused` | منطقي | يوقف كل جزء فوراً في مكانه |

```tsx
<StartArt scene="welcome" label="…" paused={googleOpen || inBackground} />
```

| الشاشة | `scene` | `space` | `label` | الارتفاع | أقصر من 700 |
|---|---|---|---|---|---|
| J01، J02، J10 | `welcome` | | مساعد ذكي، وموعد طلب، وصندوق فيه منتجات مشاريع متنوعة، وطرد في طريقه إلى الزبون، ومواد خام على رفوف، وتطريز، ونقود | 500 | 316 |
| J13، J14، J15 | `welcome` | `banner` | نفسه | 500 | 304 |
| J03 | `account` | `three-cards` | هاتف عليه حساب، وبجانبه مفتاح | 236 | 116 |
| J04 | `account` | | نفسه | 236 | 160 |
| J16 | `browser` | | الانتقال من تطبيق آخر إلى المتصفح | 236 | 160 |
| J06 | `project` | | **صندوق فيه منتجات متنوعة** | 262 | 148 |
| J08 | `driver` | | سيارة توصيل وبطاقة سائق | 236 | 160 |
| J09 | `review` | | لوح مراجعة وساعة | 236 | 160 |

- لا تضع حوله حاشية ولا استدارة ولا `max-width`. هو يصل إلى الحافتين وحده.
- كل جزء متحرك له اسم داخل ملفه: `mds-start-art-key`، `-arrow`، `-car`، `-wheel`، `-road`، `-hand`، `-parcel`، `-pin`، `-day`، `-tick`، `-drop`، `-box`، `-bar`، `-star`، `-product--1` إلى `--6`، `-item--1` إلى `--6`.

## 2.2 PhotoCrop
يملأ الحاوية التي يوضع فيها. أعطها ارتفاع الشاشة.

| الخاصية | |
|---|---|
| `src` | رابط الصورة أو `blob:` |
| `shape` | `square` (22%) أو `circle` |
| `title` `hint` `stageLabel` `zoomLabel` `closeLabel` `changeText` `confirmText` | النصوص، كلها مطلوبة |
| `initialValue` | موضع محفوظ من قبل. اختيارية |
| `initialZoom` | التكبير عند الفتح. الافتراضي 1، وفي H03 ‏1.25 |
| `onChange(value)` | عند التحميل، ومع كل حركة |
| `onConfirm(value)` `onChangePhoto()` `onClose()` | الأزرار |
| `onImageError()` | الصورة لم تُفتح |

```tsx
<PhotoCrop
  src={url} shape="square" initialZoom={1.25}
  title="صورة المشروع" hint="حرّك الصورة بإصبعك"
  stageLabel="موضع الصورة" zoomLabel="تكبير الصورة" closeLabel="إغلاق"
  changeText="صورة أخرى" confirmText="استعملها"
  onConfirm={({ x, y, size }) => ctx.drawImage(img, x, y, size, size, 0, 0, 512, 512)}
  onChangePhoto={pick} onClose={close}
/>
```

`value` = `{ x, y, size, zoom }`. المربع **ببكسل الصورة الأصلية**، فلا يعتمد على مقاس الهاتف. القص في التطبيق كما في المثال.

لوحة المفاتيح: الأسهم 8 بكسل، و`+` و`-` للتكبير، والشريط بأسهمه.

## 2.3 المشترك في الرسوم
| الخاصية | |
|---|---|
| `title` | عنوان البطاقة |
| `value` | الرقم الخام، **للشكل وحده.** `null` = ناقص، يظهر «—» |
| `text` | النص الجاهز: «1,240». **المكوّن لا ينسّق ولا يجمع** |
| `unit` | «د». تُترك للأعداد |
| `color` | أي لون CSS. الأفضل رمز: `var(--mds-color-brand-logo)` |
| `hidden` | إخفاء المبالغ |
| `hiddenLabel` `missingLabel` | لقارئ الشاشة. الافتراضي «المبلغ مخفي» و«غير معروف» |

## 2.4 ChartQuad
`center: { label, value, text, unit }`، و`items`: أربعة بالضبط `{ id, name, value, text, unit, color }`. الترتيب: أعلى اليمين، أعلى اليسار، أسفل اليمين، أسفل اليسار.

```tsx
<ChartQuad
  title="مالك" hidden={amountsHidden}
  center={{ label: 'معك الآن', value: 1240, text: '1,240', unit: 'د' }}
  items={[
    { id: 'in', name: 'لك', value: 210, text: '210', unit: 'د', color: 'var(--mds-color-brand-logo)' },
    { id: 'out', name: 'عليك', value: 160, text: '160', unit: 'د', color: 'var(--mds-color-brand-signal)' },
    { id: 'day', name: 'مصروف يومي', value: 43, text: '43', unit: 'د', color: 'var(--mds-color-on-anchor-secondary)' },
    { id: 'order', name: 'الطلب الواحد', value: 45, text: '45', unit: 'د', color: 'var(--mds-color-brand-data)' },
  ]}
/>
```

ألوان «طلباتك» بالترتيب: `brand-logo`، `brand-signal`، `brand-data`، `on-anchor-secondary`. **لا تمرّر `hidden` لبطاقة الطلبات:** أعداد، لا مبالغ.

**شكل جديد، اعتمده المالك في 25/12.** يحل محل الدائرة والأرباع في القسم 4.3 من `MICRO-DASHBOARD-2.0`:
- مربع 94 في الوسط باستدارة 20، بدل الدائرة 74. وعلى هاتف 320: ‏80.
- كل لون عمود بارتفاع المربع كله، يخرج من الوسط: اليمين يمتد يميناً، واليسار يساراً. الأكبر يصل إلى الطرف، والباقي بنسبته. أقل عمود ظاهر 10%.
- **اللون يلتف حول الكلام** على شكل الكلمة. لون النص لا يتغير أبداً.
- ارتفاع المربعات 124 بدل 110. الأسماء والألوان والأماكن كما هي.

## 2.5 ChartRing
`center: { label, value, text, unit }`، و`items`: حتى خمسة، وكل واحد معه `shareText` («45%»، تظهر عند الضغط)، و`change` لمن زاد 20% أو أكثر. و`defaultSelectedId`، و`onSelectItem(id | null)`.

```tsx
<ChartRing
  title="أين يذهب مالك" hidden={amountsHidden}
  center={{ label: 'مصاريف الشهر', value: 640, text: '640', unit: 'د' }}
  items={[
    { id: 'a', name: 'مواد', value: 288, text: '288', unit: 'د', shareText: '45%', color: 'var(--mds-color-brand-anchor)' },
    { id: 'b', name: 'توصيل', value: 128, text: '128', unit: 'د', shareText: '20%', color: 'var(--mds-color-brand-signal)',
      change: { text: '45%', direction: 'up', label: 'زاد 45%' } },
  ]}
/>
```

## 2.6 ChartTanks
`items`: أربعة `{ id, name, value, text, detail, color, edgeColor, hidden }`. `value` من 0 إلى 100. و`defaultSelectedId`، و`onSelectItem`.

```tsx
<ChartTanks
  title="إنجازك هذا الشهر"
  items={[
    { id: 'done', name: 'سلّمت', value: 80, text: '80%', detail: '20 من 25 طلباً' },
    { id: 'paid', name: 'حصّلت', value: 65, text: '65%', detail: '390 من 600 د', hidden: amountsHidden,
      color: 'var(--mds-color-brand-signal)', edgeColor: 'var(--mds-color-brand-signal-text)' },
  ]}
/>
```

`hidden` على المكوّن يخفي الأربعة. وعلى البند يخفيه وحده. **استعملها على «سدّدت» و«حصّلت» فقط:** «سلّمت» و«بالموعد» أعداد طلبات.

## 2.7 ChartBalance
`income` و`expense`: `{ name, value, text, unit, color }`. و`center: { label, text, unit, color }`. و`caption`، و`emptyText`، و`hiddenCenterLabel`، و`previous` و`next`: `{ label, onPress, disabled }`.

```tsx
<ChartBalance
  title="هذا الأسبوع" caption="22 إلى 28/11" hidden={amountsHidden}
  income={{ name: 'دخل', value: 294.75, text: '294.750', unit: 'د' }}
  expense={{ name: 'خرج', value: 136.75, text: '136.750', unit: 'د' }}
  center={{ label: 'زاد معك', text: '158.000', unit: 'د', color: 'var(--mds-role-money-in)' }}
  emptyText="لا شيء مسجّل في هذا الأسبوع" hiddenCenterLabel="زاد أو نقص"
  previous={{ label: 'الأسبوع السابق', onPress: back }}
  next={{ label: 'الأسبوع التالي', onPress: forward, disabled: true }}
/>
```

«زاد معك» بلون `role-money-in`، و«نقص معك» بلون `role-money-out`، و«لا زاد ولا نقص» بلا لون. **عند تغيير الأسبوع غيّر الخصائص، لا تعِد تركيب المكوّن (`key`):** وإلا قفز الميزان ولم يَمِل.

---

# 3. الحالات
| | صفر | ناقص | سالب | كبير جداً | مخفي |
|---|---|---|---|---|---|
| **Quad** | بلا عمود | «—»، بلا عمود | بلا عمود، والرقم كما وصل | الخط يصغر، حتى 9,999,999 | الأعمدة بطول واحد |
| **Ring** | صف بلا جزء. الكل صفر: حلقة رمادية | «—»، بلا جزء | صف بلا جزء | الخط يصغر | حلقة رمادية كاملة |
| **Tanks** | فارغ | فارغ و«—» | فارغ، والنص كما وصل | ممتلئ، والنص كما وصل | فارغ و«••» |
| **Balance** | بلا لون. صفران: الجملة | رمادي كله و«—» | يُعامل كصفر | الخط يصغر | رمادي كله، و«زاد أو نقص» |

خط 200%: `ChartQuad` يصير قائمة، و`ChartTanks` اثنين في الصف، والميزان كلمته تحته.

---

# 4. الفرق عن المعتمد
قارنت المكوّنات بالنماذج بكسلاً بكسلاً. **المطابق (الفرق أقل من 0.1%):** الترحيب ومعه 12 لحظة من حركته، والمفتاح والسهم والسيارة والساعة ومع كل منها 5 لحظات، والشاشات القصيرة، و`ChartTanks` على 320 و360 و390، و`PhotoCrop`.

| | المعتمد | هنا | السبب |
|---|---|---|---|
| صندوق J06 | لافتة بيضاء عليها اسم مشروع | **بلا أي اسم.** الملصق الصغير بخطوط، نفسه في الترحيب | طلب المالك، 25/12 |
| صفوف `ChartRing` | 44 | **48** | طلبكم مساحة لمس 48. البطاقة أطول بـ20 |
| `ChartQuad` كله | دائرة وأرباع | مربع وأعمدة (2.4) | قرار المالك، 25/12 |
| حافة البقعة حول الكلمة | ناعمة تماماً في الصورة التي اعتُمدت | أقل نعومة قليلاً | رُسمت بظل CSS بدل فلتر SVG، لأنه أضمن على iPhone |
| الحلقة والأعمدة والمكعبات وهي مخفية | بأشكالها الحقيقية | رمادية، أو متساوية، أو فارغة | طلبكم: الشكل لا يكشف المقدار |
| التكبير بالشريط | الصورة تنزاح قليلاً عن وسطها | **ما في وسط الإطار يبقى في وسطه** | لازم للتكبير بإصبعين |
| لون «158.000» في الميزان | أخضر في الصورة والمواصفة، وأسود في ملف HTML | أخضر | خطأ في ملف HTML عندي |

زدت مقاسات أصغر لأرقام المليون، لأن النموذج لم يغطّها.

---

# 5. الرموز الجديدة (86)
كل لون ومقاس ومدة له رمز في مكتبتكم بالقيمة نفسها والمعنى نفسه يستعمله الكود. وهذه ما لا رمز له. **لا قيمة قُرّبت.** بعضها رقمه موجود باسم معناه آخر (900ms لترحيب الشعار مثلاً)، فلم أستعر اسمه.

ليست رموزاً: إحداثيات الرسم داخل SVG و`@keyframes`، وحدود 1 و2، وحافة المكعب، وأرقام شروط `@media` و`@container` (لا تقبل رمزاً). والأبيض في قناع `ChartRing` ليس لوناً يظهر.

### ألوان الرسوم (29)

| الرمز | القيمة | أين |
|---|---|---|
| `--mds-color-art-anchor-deep` | `#0A3038` | StartArt |
| `--mds-color-art-box` | `#DDAE82` | StartArt |
| `--mds-color-art-box-fold` | `#D3A071` | StartArt |
| `--mds-color-art-box-inside` | `#8F5F33` | StartArt |
| `--mds-color-art-box-light` | `#EBC7A3` | StartArt |
| `--mds-color-art-box-mark` | `#A9743F` | StartArt |
| `--mds-color-art-box-side` | `#C48F60` | StartArt |
| `--mds-color-art-city` | `#CFDEE1` | StartArt |
| `--mds-color-art-cream` | `#F6E4D3` | StartArt |
| `--mds-color-art-data-deep` | `#3F6B76` | StartArt |
| `--mds-color-art-data-halo` | `#5D8B97` | StartArt |
| `--mds-color-art-gold` | `#EDBE78` | StartArt |
| `--mds-color-art-gold-deep` | `#D29C4F` | StartArt |
| `--mds-color-art-gold-light` | `#F5D3A0` | StartArt |
| `--mds-color-art-leaf` | `#7E9A46` | StartArt |
| `--mds-color-art-leaf-dark` | `#6C883A` | StartArt |
| `--mds-color-art-leaf-deep` | `#5F7C33` | StartArt |
| `--mds-color-art-leaf-light` | `#8DAA54` | StartArt |
| `--mds-color-art-leaf-pale` | `#9DB765` | StartArt |
| `--mds-color-art-mist` | `#DCE8EA` | StartArt |
| `--mds-color-art-mist-deep` | `#9DBCC2` | StartArt |
| `--mds-color-art-mist-line` | `#CFDDE0` | StartArt |
| `--mds-color-art-olive-shine` | `#AFC476` | StartArt |
| `--mds-color-art-paper` | `#F1F5F6` | StartArt |
| `--mds-color-art-sack` | `#EFE6DA` | StartArt |
| `--mds-color-art-sack-side` | `#D8CBB9` | StartArt |
| `--mds-color-art-signal-deep` | `#BF5F40` | StartArt |
| `--mds-color-art-signal-halo` | `#E38C6E` | StartArt |
| `--mds-color-art-sky` | `#E6EEF0` | StartArt |

### لون (1)

| الرمز | القيمة | أين |
|---|---|---|
| `--mds-color-photo-crop-scrim` | `rgb(14 62 70 / 78%)` | PhotoCrop |

### خط (8)

| الرمز | القيمة | أين |
|---|---|---|
| `--mds-type-chart-balance-amount-size` | `1.25rem` | ChartBalance |
| `--mds-type-chart-balance-line` | `1.75rem` | ChartBalance |
| `--mds-type-chart-detail-line` | `1.125rem` | ChartTanks |
| `--mds-type-chart-quad-number-medium-2-size` | `1.25rem` | ChartQuad |
| `--mds-type-chart-ring-total-2-size` | `1.25rem` | ChartRing |
| `--mds-type-chart-ring-total-line` | `2rem` | ChartRing |
| `--mds-type-chart-ring-total-size` | `1.5rem` | ChartQuad، ChartRing |
| `--mds-type-number-17-size` | `1.0625rem` | ChartBalance، ChartQuad، PhotoCrop |

### مقاس (15)

| الرمز | القيمة | أين |
|---|---|---|
| `--mds-size-chart-balance` | `220px` | ChartBalance |
| `--mds-size-chart-balance-empty` | `5.25rem` | ChartBalance |
| `--mds-size-chart-balance-swatch` | `10px` | ChartBalance |
| `--mds-size-chart-quad-cell` | `124px` | ChartQuad |
| `--mds-size-chart-quad-center` | `47px` | ChartQuad |
| `--mds-size-chart-quad-center-small` | `40px` | ChartQuad |
| `--mds-size-chart-quad-name` | `38px` | ChartQuad |
| `--mds-size-chart-ring` | `10rem` | ChartRing |
| `--mds-size-chart-ring-amount` | `4.375rem` | ChartRing |
| `--mds-size-chart-tank-height` | `50px` | ChartTanks |
| `--mds-size-chart-tank-height-small` | `46px` | ChartTanks |
| `--mds-size-chart-tank-wave` | `6px` | ChartTanks |
| `--mds-size-chart-tank-width-small` | `50px` | ChartTanks |
| `--mds-size-photo-crop-icon-small` | `18px` | PhotoCrop |
| `--mds-size-start-art-project-h` | `262px` | StartArt |

### مسافة (10)

| الرمز | القيمة | أين |
|---|---|---|
| `--mds-layout-chart-balance-empty-gap` | `14px` | ChartBalance |
| `--mds-layout-chart-card-padding-block` | `18px` | ChartRing، chart-kit.css |
| `--mds-layout-chart-change-gap` | `3px` | ChartRing |
| `--mds-layout-chart-detail-padding-block` | `5px` | ChartTanks |
| `--mds-layout-chart-detail-padding-inline` | `9px` | ChartTanks |
| `--mds-layout-chart-legend-gap` | `6px` | ChartBalance، ChartTanks |
| `--mds-layout-chart-quad-gap-top` | `10px` | ChartQuad |
| `--mds-layout-chart-quad-padding-top` | `14px` | ChartQuad |
| `--mds-layout-chart-tanks-gap` | `10px` | ChartTanks |
| `--mds-layout-chart-title-gap` | `14px` | ChartRing، ChartTanks |

### استدارة (2)

| الرمز | القيمة | أين |
|---|---|---|
| `--mds-radius-chart-detail` | `9px` | ChartTanks |
| `--mds-radius-chart-swatch` | `3px` | ChartBalance |

### حركة (21)

| الرمز | القيمة | أين |
|---|---|---|
| `--mds-motion-chart-balance` | `480ms` | ChartBalance |
| `--mds-motion-chart-change` | `600ms` | ChartQuad |
| `--mds-motion-chart-detail` | `150ms` | ChartTanks |
| `--mds-motion-chart-grow` | `900ms` | ChartQuad، ChartTanks |
| `--mds-motion-chart-ring` | `1000ms` | ChartRing |
| `--mds-motion-chart-step` | `80ms` | ChartQuad، ChartTanks |
| `--mds-motion-chart-wave` | `6000ms` | ChartTanks |
| `--mds-motion-ease-chart-balance` | `cubic-bezier(.2, 0, 0, 1)` | ChartBalance |
| `--mds-motion-ease-chart-draw` | `cubic-bezier(.5, 0, .2, 1)` | ChartRing |
| `--mds-motion-ease-chart-grow` | `cubic-bezier(.3, .9, .4, 1)` | ChartQuad، ChartTanks |
| `--mds-motion-start-art-arrow` | `2400ms` | StartArt |
| `--mds-motion-start-art-box-delay` | `1500ms` | StartArt |
| `--mds-motion-start-art-bump` | `500ms` | StartArt |
| `--mds-motion-start-art-clock` | `8000ms` | StartArt |
| `--mds-motion-start-art-items` | `7000ms` | StartArt |
| `--mds-motion-start-art-key` | `4000ms` | StartArt |
| `--mds-motion-start-art-star` | `5000ms` | StartArt |
| `--mds-motion-start-art-star-offset` | `2000ms` | StartArt |
| `--mds-motion-start-art-voice` | `1500ms` | StartArt |
| `--mds-motion-start-art-voice-step` | `300ms` | StartArt |
| `--mds-motion-start-art-wheel` | `900ms` | StartArt |

---

# 6. ما فُحص وما لم يُفحص

**فُحص في Chrome:**
- عرض 320 و360 و390، بخط 100% و200%: لا شيء يخرج من مكانه.
- `paused` يجمّد كل الأجزاء، ثم تكمل من مكانها. «تقليل الحركة»: لا حركة واحدة تعمل.
- 360×640: الارتفاعات الصحيحة، والرسم من الحافة إلى الحافة.
- `PhotoCrop` بلمس مُحاكى: سحب، وإصبعان، والزوايا كلها عند 1 و3، وصورة عريضة، ولوحة المفاتيح. لا فراغ.
- كل ما يُضغط 48 فأكثر.
- الميزان يتحرك بين أسبوعين، وارتفاع البطاقة ثابت. وهي مخفية: لا رقم في الشاشة ولا لقارئ الشاشة.
- داخل نسخة من مكتبتكم: `tsc` و`eslint` و`stylelint` نظيفة لملفات الستة، و`vite build` ينجح، و17 اختباراً تنجح.

**لم يُفحص:**
- **Safari 16.4، وChrome 116 نفسه.** لم أستطع تشغيل Safari هنا، وفحصت على Chrome أحدث. فحص الدعم (`stylelint`) نظيف للاثنين.
- هاتف حقيقي، وVoiceOver وTalkBack بالصوت. قرأت شجرة قارئ الشاشة فقط.
- شكل شريط التكبير على iPhone: هو شريط النظام، فيختلف قليلاً عن Android.
- بوابات المستودع كلها. و`ds-signal` (قاعدة m18) يفشل على رسم الدخول منذ النسخة السابقة: تراكوتا داخل رسم على خلفية فاتحة. الرسم معتمد فلم أغيّر لونه، والقرار لصاحب البوابة.
