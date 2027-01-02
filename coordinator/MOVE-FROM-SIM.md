# نسخة واحدة: النقل من المحاكي إلى المكتبة (أمر المالك 02/01/2027)

**القاعدة:** الشكل الموجود في المحاكي وحده يُنقل كوده إلى مكوّن في المكتبة كما هو، والمحاكي يستدعيه، والأصل يُحذف من المحاكي. لا رسم جديد، ولا عيّنة مكتوبة من الذاكرة.
**الاستثناء:** ما اعتمد المالك له شكلاً أحدث والمحاكي لم يأخذه (صور أقسام السوق ونحوها): المكتبة هي الأصل، والمحاكي يلحقها.
**الإثبات:** صور المحاكي قبل النقل وبعده متطابقة (360 و320، خط 100 و200)، والمختبر يعرض المكوّن نفسه ببيانات المحاكي.

## المثال: OrdersCalendar
commit محلي `cffe43d96` فوق main `5c93b1242`، ورقعته `preview/orders-calendar.patch`، والمعاينة `preview/library.html`. لم يُرفع على main، ينتظر المالك.
خرج من المحاكي نحو 460 سطراً. 15 صورة: متطابقة، عدا زر واحد بعد الضغط يتغير عشوائياً بين صورتين من النسخة القديمة نفسها.
وُجد معه: هامش h2 في AgendaList كان يُصفّره المحاكي وحده. أُصلح في المكتبة.
معروف من قبل: RecordTable بلا معرّف `record-table` في فهرس المختبر (ds-registry)، للخامس.

## الجرد الأول: شكل يعيش في المحاكي وحده (أسطر التصميم تقريباً)
| المنطقة | أصناف المحاكي | أسطر |
|---|---|---|
| البداية وأول يوم | sim-start، sim-startshow، sim-first، sim-role، sim-login | 650 |
| الحساب والإعدادات | sim-apanel، sim-ppage، sim-panel، sim-account، sim-settings، sim-wipe | 530 |
| السوق والإعلان | sim-market، sim-next، sim-editor، kit-*، sim-location | 450 |
| لوحة المؤشرات والرسوم | sim-dash، sim-chart | 300 |
| الحركات والصناديق | sim-edit، sim-mov، sim-funds، sim-saved، sim-form، sim-recon | 270 |
| البحث | sim-searchnext، sim-barsearch | 155 |
| المساعدة والتثبيت والجديد | sim-help، sim-install، sim-whatsnew | 200 |
| اسأل والصوت | sim-ask، sim-voice | 125 |
| الأدوات | sim-pricing، sim-tool | 85 |
| التوصيل والسائق | sim-driver*، sim-delivery، sim-track، sim-apply | داخل (قرار المالك: المؤجل هو التطوير وحده) |
العدد من أسماء الأصناف، ولم يُفتح كل سطر. بعضه ترتيب صفحة لا شكل مكوّن.

## الجرد بالقياس (2027-01-02، 84 شاشة وورقة ثم 33 والمفاتيح مفتوحة)
**السبب:** المحاكي المنشور الذي يراه المالك مبني و«trial flags on» (رسالة نشر gh-pages). وعلى `main` ثمانية مفاتيح مطفأة في `featureFlags.ts`، وشاشاتها الأحدث مكتوبة بتنسيق المحاكي نفسه لا بمكوّنات المكتبة. فمن يبني المحاكي من `main` بلا المفاتيح يرى الشكل القديم. كل مقارنة بعد اليوم تُبنى والمفاتيح مفتوحة (عدا PROJECT_SWITCH).

### أ. مرسوم في المحاكي وحده (ينتقل كما هو)
| الجزء | الأصناف | المصدر |
|---|---|---|
| التقويم | (نُقل، ينتظر الرفع) | OrdersCalendar |
| لوحة الحساب وصفحاتها | sim-apanel، sim-ppage | screens/panel |
| لوحة المؤشرات | sim-dash | DashboardNext |
| البداية وأول يوم | sim-start | screens/start |
| المساعدة والتثبيت | sim-help، sim-install | screens/panel |
| رئيسية السوق وتفاصيل الإعلان | sim-next، kit- | MarketNext*، MarketDetailKit |
| البحث | sim-searchnext | SearchNext |
| رأس يوم الحركات | sim-mov-head | movements |
| بطاقة الزائر وزر Google | sim-guest-hero، sim-start-gbutton | RoleScreen/market |

### ب. مكوّن مكتبة يستعمله المحاكي بشكل لا تعرضه المكتبة (المفاتيح مطفأة)
Button text على الخلفية، DurationPicker natural-width، FilterChips links، ListingCard unavailable، Money shrunk وtitle، ObjectRow neutral وcurrent، OrderRow cover، Sheet full وsize-full وchoice، StartArt band، Tile late.

### ج. لم يُفحص
الأشكال داخل الأوراق والتفاصيل والضغطات كلها، وشاشات: محرر الإعلان، قص الصورة، إعلان حي، البحث مفتوحاً، والتوصيل (مؤجل). القياس يكشف الشكل لا الكلمات ولا الحركة.

### د. التوصيل (27 شاشة، أضيف 2027-01-02)
المالك: «مؤجل للتطوير مش على الوضع الحالي فيما يتعلق بالمكونات». أي مكوّناته الحالية داخل العمل، والميزات الجديدة مؤجلة.
- مرسوم في المحاكي وحده: شريط خطوات التقديم (`sim-steps`).
- أشكال لا تعرضها المكتبة: Button danger sm، ObjectRow disabled وshare، Money title، Tile late.
- لم تُرَ ببيانات: طلب التوصيل، تفاصيل الحجز، ملف السائق، مراجعة السائق وسجله، حجز الإدارة، المشروع.
