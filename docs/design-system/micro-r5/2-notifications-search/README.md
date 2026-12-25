# الإشعارات والبحث: MICRO-R5-2

كود React 19 وTypeScript، منقول من `MICRO-R4-notifications-search`. **هذا الكود يُنسخ كما هو.**

| | |
|---|---|
| `src/components/` | خمسة مجلدات، ومع كل واحد اختباره |
| `src/lib/notification-kit/` | المشترك بين الصف والبطاقة النازلة. **يُنسخ معها** |
| `MICRO-R5-2-demo.html` | صفحة التجربة. تُفتح على الهاتف مباشرة |
| `screens/` | صورة لكل مكوّن على عرض 360، والحركة عند 0 و40 و80 و140 و200 |

---

# 1. النسخ
1. انسخ `src/components/*` إلى `ds/src/components/`، و`src/lib/notification-kit` إلى `ds/src/lib/`.
2. **الأسماء جديدة، فلا شيء ينكسر.** ثم انقل الشاشات إليها، واحذف القديم:

| الجديد | يحل محل |
|---|---|
| `NotificationsPage`، و`NotificationRow` | `NotificationCenter` بخيار `page` |
| `NotificationsBell` | `NotificationsButton` بخيار `count` |
| `NotificationBanner` | `Toast` بخيار `placement="top"` |
| `PageSearch` | مربع البحث في الشريط العلوي |

3. أضف الرموز في القسم 5، وأضف الخمسة إلى `ds/src/index.ts`.

---

# 2. الخصائص

## 2.1 الجملة
الاسم عريض، والمبلغ يُخفى. لذلك الجملة قطع، لا نص واحد:
```ts
['وافق ', { name: 'عمر الزعبي' }, ' بسعر ', { amount: '4 د' }]
```

## 2.2 NotificationRow
`item`:

| الخاصية | |
|---|---|
| `id` `time` `context` | نصوص جاهزة |
| `media` | `{ kind: 'photo', src }`، أو `{ kind: 'stack', src: [a, b] }`، أو `{ kind: 'icon', icon }` |
| `stamp` | `truck` `check` `x` `tag` `clock` |
| `text` | الجملة |
| `unread` | النقطة، والخط الأعرض |
| `due` | المهلة |
| `actions` | حتى اثنين: `{ id, text, tone: 'main' أو 'quiet' }` |
| `actionsWhenHidden` | بديلها حين تُخفى المبالغ: «افتح العرض» |
| `result` | بعد القرار. تحل محل الأزرار والمهلة |
| `gone` | ما كان يفتحه حُذف |

ومعها: `hidden`، و`offline`، و`returned`، و`onOpen(id)`، و`onAction(id, actionId)`. الجذر `<li>`، فيوضع داخل `<ul>`.

## 2.3 NotificationsPage
```tsx
<NotificationsPage
  title="الإشعارات" backLabel="رجوع" end={<AskButton />}
  state="ready" hidden={amountsHidden} offline={!online} returnedId={lastOpened}
  groups={[
    { id: 'today', title: 'اليوم', items: today },
    { id: 'yesterday', title: 'أمس', items: yesterday },
    { id: 'earlier', title: 'سابقاً', items: earlier },
  ]}
  notices={online ? [] : [{ id: 'net', icon: 'wifi-slash', title: 'لا يوجد إنترنت',
    text: 'هذه آخر نسخة، 3:20 م. الأزرار تعمل حين يعود.' }]}
  loadingTitle="اليوم" emptyTitle="لا إشعارات بعد" emptyText="هنا تصلك ردود السائقين، وأخبار التوصيل."
  markAllText="اجعل الكل مقروءاً" newItemText="إشعار جديد" footer="تبقى الإشعارات 30 يوماً"
  onBack={back} onOpen={open} onAction={decide} onMarkAllRead={markAll} onNoticeAction={fix}
/>
```
- `state`: ‏`ready` أو `loading` أو `empty`. التحميل يظهر بعد `motion.skeleton-show-after`، والتطبيق يعدّها.
- `emptyText` للسائق: «هنا تصلك الطلبات الجديدة.» وللمورّد: «هنا تصلك أخبار إعلاناتك.» وللمراجع: «هنا تصلك البلاغات.»
- **دخول الصفحة من اليسار** بحركة الشاشات في مكتبتكم (`motion.screen-forward` و`-back`). ليست داخل المكوّن.
- أبقِ الصفحة موجودة حين يُفتح إشعار، فيبقى موضع التمرير. وإن أزلتها، فاحفظه من `scrollRef`.
- «تراجع» بعد القرار: `Toast` الموجود عندكم.

## 2.4 NotificationBanner
```tsx
<NotificationBanner item={arrived} hidden={amountsHidden} onOpen={open} onDismiss={() => setArrived(null)} />
```
`item` فارغ = لا بطاقة. تبقى 5 ثوانٍ (`duration`)، وسحبها لأعلى يخفيها. **متى لا تنزل** (لوحة المفاتيح، أو ورقة، أو نموذج مال): قرار التطبيق. ضعها مرة واحدة في أعلى التطبيق.

## 2.5 NotificationsBell
```tsx
<NotificationsBell count={3} arrivalKey={lastId} label="الإشعارات، 3 جديدة" onPress={openNotifications} />
```
يهتز مرة كلما تغيّر `arrivalKey`. وعند الضغط يجعل التطبيق `count` صفراً.

## 2.6 PageSearch
```tsx
<PageSearch
  title="السوق" prefix="ابحث في" openLabel="السوق. اضغط للبحث في السوق" inputLabel="ابحث في السوق"
  cancelText="إلغاء" clearLabel="امسح"
  open={open} value={value} applied={filtered}
  start={<MenuButton />} end={<><NotificationsBell … /><AskButton /></>}
  results={<Results />} navigation={<TabBar />}
  onOpen={() => setOpen(true)} onCancel={cancel} onValueChange={setValue} onSubmit={search}
>
  <MarketPage />
</PageSearch>
```
- **`open` هو كل شيء.** غيّره في أي لحظة، ولو في منتصف الحركة: كل قطعة تكمل من مكانها.
- يملأ الشاشة، والصفحة داخله. يبقى موضع تمريرها.
- الزائر: `placement="below"`، و`guestBar` بدل `start` و`end`. واترك أعلى الصفحة 64 للمربع.
- زر الرجوع في الهاتف: التطبيق يضيف خطوة في التاريخ عند `onOpen`، ويجعل `open` خطأ عند الرجوع.
- `results` من التطبيق: السابقة، والنتائج، والحالات. وكذلك شارة الكلمة بعد البحث، داخل الصفحة.
- `applied`: الحد والعدسة بلون `brand-text`.
- **لا تُنشئه عند الضغط.** الحقل يجب أن يكون موجوداً، وإلا لا تُفتح لوحة المفاتيح في iPhone.

---

# 3. المدد والمنحنيات

| الحركة | المدة | المنحنى |
|---|---|---|
| المربع يفتح / يغلق | 280 / 200 | `ease.micro` |
| الأزرار والصفحة تختفي | 80 | خطي |
| الأزرار ترجع | 80، بعد 140 | خطي |
| شاشة البحث تظهر | 200، بعد 80 | خطي، والصعود 8 بـ`ease.micro` |
| «إلغاء» تظهر | 200، بعد 60 | خطي |
| «ابحث في» تظهر | 120، بعد 120 | خطي |
| الجرس يهتز | 480 | ease-out |
| عدد الجرس يختفي | 80 | `ease.micro` |
| البطاقة تنزل / تصعد | 200 / 120 | `ease.micro` / `ease.exit` |
| الإشعار الذي رجعت إليه | يضيء 470، ثم يتلاشى 600 | ease |

---

# 4. الفرق عن المعتمد
قارنت مع نموذج R4 بكسلاً بكسلاً، على عرض 360 للإشعارات، و320 و360 و390 للبحث.

- **الإشعارات: مطابقة** (أقل من 0.05%) في كل الحالات والأدوار. اختلاف واحد في بيانات التجربة: غيّرت اسم مشروع في صف السائق.
- **البحث: مطابق** في الفتح عند 40 و80 و140 و200 و279، والإغلاق عند 80 و140. الاختلاف الوحيد أثناء أول 120 جزءاً من الألف: لون اسم الصفحة يتبدل بشفافية بدل تبديل اللون، لأنكم طلبتم `transform` و`opacity` فقط. لا يُلاحظ بالعين.
- حد المربع بعد البحث يتلوّن فوراً، لا في 120، للسبب نفسه.
- **زدت ما لا يغيّر الشكل:** بعد الإغلاق يرجع التركيز إلى المربع، ولمس «✕» صار 48.
- خط 200%: الوقت تحت السياق، والأزرار تحت بعضها، كما في المواصفة. لم يكن مرسوماً في النموذج.

---

# 5. الرموز الجديدة (31)
كل قيمة لها رمز في مكتبتكم بالمعنى نفسه تستعمله. وهذه ما لا رمز له. **لا قيمة قُرّبت.** وقد يكون رقمها موجوداً باسم معناه آخر، فلم أستعر اسمه.

ليست رموزاً: زوايا اهتزاز الجرس، والإزاحات داخل الحركة، وأطراف مربع البحث (20 و21)، وحدود 1 و2.

| الرمز | القيمة | أين |
|---|---|---|
| `--mds-color-art-bell-spark` | `#E9B55F` | NotificationsPage |
| `--mds-color-notification-pressed` | `rgb(16 23 25 / 5%)` | NotificationRow |
| `--mds-elevation-notification-banner` | `0 8px 24px rgb(16 23 25 / 18%)` | NotificationBanner |
| `--mds-layer-notification-banner` | `60` | NotificationBanner |
| `--mds-layout-notification-actions-gap` | `10px` | NotificationRow، NotificationsPage |
| `--mds-layout-notification-banner-padding` | `10px` | NotificationBanner |
| `--mds-layout-notification-divider-start` | `74px` | NotificationRow، NotificationsPage |
| `--mds-layout-notification-icon-gap` | `6px` | NotificationRow |
| `--mds-layout-notification-row-padding` | `14px` | NotificationRow، NotificationsPage |
| `--mds-layout-notification-stack-shift` | `10px` | notification-kit.css |
| `--mds-layout-notifications-empty-top` | `96px` | NotificationsPage |
| `--mds-layout-page-search-clear` | `58px` | PageSearch |
| `--mds-layout-page-search-padding` | `14px` | PageSearch |
| `--mds-motion-notification-returned` | `1070ms` | NotificationRow |
| `--mds-motion-page-search-guest-return` | `100ms` | PageSearch |
| `--mds-motion-page-search-return` | `140ms` | PageSearch |
| `--mds-size-notification-arrow` | `18px` | NotificationBanner |
| `--mds-size-notification-banner-max` | `544px` | NotificationBanner |
| `--mds-size-notification-count-text` | `11px` | NotificationsBell |
| `--mds-size-notification-day` | `44px` | NotificationsPage |
| `--mds-size-notification-due` | `24px` | NotificationRow |
| `--mds-size-notification-media-box` | `48px` | NotificationRow، NotificationsPage، notification-kit.css |
| `--mds-size-notification-result-icon` | `18px` | NotificationRow |
| `--mds-size-notification-skeleton-line` | `14px` | NotificationsPage |
| `--mds-size-notification-stack` | `36px` | notification-kit.css |
| `--mds-size-notifications-art` | `120px` | NotificationsPage |
| `--mds-size-page-search-end` | `104px` | PageSearch |
| `--mds-type-notification-notice-line` | `1.3125rem` | NotificationsPage |
| `--mds-type-notification-row-line` | `1.375rem` | NotificationBanner، NotificationRow، NotificationsPage |
| `--mds-type-notifications-empty-line` | `1.75rem` | NotificationsPage |
| `--mds-type-number-17-size` (في الدفعة الأولى) | `1.0625rem` | NotificationsPage |

---

# 6. ما فُحص وما لم يُفحص

**فُحص في Chrome:**
- عرض 320 و360 و390، وخط 200% على 320 و360: لا شيء يخرج من مكانه.
- **المقاطعة:** إلغاء بعد 90 من الفتح، والحافة رجعت من مكانها إلى 104 بلا قفزة. وفتح وإلغاء عشر مرات بسرعة: لم يعلق.
- ما يتحرك في البحث: `transform` و`opacity` فقط، ولم يتغير مقاس ولا مكان أي عنصر أثناء الحركة.
- الكتابة فور الضغط، و`Escape`، وموضع التمرير بعد الإغلاق.
- إشعار يصل وأنت نازل في القائمة: لا قفزة، ويظهر «إشعار جديد».
- البطاقة: 5 ثوانٍ، والسحب، والضغط، ولا تأخذ التركيز.
- مبالغ مخفية: لا مبلغ في الشاشة ولا لقارئ الشاشة. وكل ما يُضغط لمسه 48.
- «تقليل الحركة»: الانتقال فوري، وإضاءة الإشعار تبقى ثم تختفي.
- داخل نسخة من مكتبتكم: `tsc` و`eslint` و`stylelint` نظيفة لهذه الملفات، و`vite build` ينجح، و10 اختبارات تنجح.

**لم يُفحص:**
- **Safari 16.4، وChrome 116 نفسه، وأي هاتف حقيقي.** أهم ما يُجرَّب على iPhone: لوحة المفاتيح تُفتح من أول ضغطة، ولا تدفع الشاشة.
- سرعة الإطارات على هاتف أندرويد متوسط.
- VoiceOver وTalkBack بالصوت. قرأت شجرة قارئ الشاشة فقط.
- بوابات المستودع كلها.

استثناء واحد لـ`stylelint`: إخفاء شريط التمرير، بالسطر نفسه المستعمل في `AskPanel` و`FilterChips` (القرار 79).
