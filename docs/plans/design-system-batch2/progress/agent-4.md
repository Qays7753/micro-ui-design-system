# سجلّ الوكيل الرابع — جولة إصلاح المكتبة (31/12/2026)

الملكية: `coordinator/ROUND-FIX.md` القسم 4. المهام: القسم 7 «الوكيل الرابع» وكل صفّ «عدّله» لمكوّناتي في `lib-review/1` إلى `5`.
الحالات: todo · doing · on main · blocked. «تم» فقط لما هو على `main` حسب `git ls-remote` وبقياس.

| # | البند | الحالة | commit | ما تغيّر |
|---|---|---|---|---|
| أ1 | `0-common.patch` للأدمون، وحده | on main | `5db998638` | الرموز الستة و`decision-guard-ms` و`laptop-min` في `tokens.json` ومولّداتها، ونصوص الأدمون في `ar.ts`، و`lib/key-place.ts`. سطرا `domains.ts` (تصدير AdminFrame وSplitView) يؤجلان إلى ب6 حين يوجد المكوّنان، وإلا يكسر فحص الأنواع |
| أ1ب | Surface استدارة `xl` (R3/4)، وحدها | on main | `51a255048` + دمج `3a7aed141` | خاصية `radius="xl"`: استدارة `radius.xl` وبلا حد، والمحركان و320/360 وخط 100%/200%: 24px/بلا حد، والافتراضي 16px/1px كما كان. عيّنة في المختبر واختبار وسطر README |
| أ2 | التثبيت (R1/3): تصحيح الأدلة، واختبار يعبي `ds` وحدها ويركّبها في تطبيق React فارغ ويبني مكوّناً | on main | `e98ba83ea` + دمج `f4ea8fa1d` | دليل `USAGE.md` و`README.md`: تحذير من تثبيت جذر المستودع (المكتبة القديمة)، وطريقة تعبئة `ds` وحدها وتثبيت ملف tar. بوابة جديدة `ds-install` (مسجّلة في check-all): تعبئة → تطبيق فارغ → `npm install` → `vite build` → الزر يُرسم من node_modules على المحركين؛ خضراء 5/5 وprove ناجح. حُذف `vaul` من peerDependencies (غير مستعمل في `ds/src`) وحدّثت بوابة ds-consumer |
| أ3 | `base.css` (R1/4): محصور في مكوّنات Micro، والورق خارج الحاوية، ودليل أن زراً وفقرة أجنبيين لا يتغيّران | on main | `14f827600` + دمج `5bce9f137` | قواعد html/body/button/:focus-visible صارت تحت الصنف `mds-root` بـ`:where()` (خصوصية صفر). جذر الورقة يحمل الصنف. المختبر والمحاكي يضعانه على `#root`. الدليل في بوابة `ds-install`: قبل الإصلاح 19/15 اختلافاً في أنماط المضيف (chromium/webkit)، بعده 0؛ والصفحات: 3531 عنصراً في المختبر و20 في المحاكي بلا أي فرق، وشاشة «اليوم» 283 عنصراً كلها بخط المكتبة |
| أ4 | TabBar (R1/11، R2/4): `micro-r8/3/7-tab-bar` حرفياً | on main | `35d35d675` + دمج `1d6f335ea` | الرقعة المعتمدة حرفياً: `container-type: inline-size` على التبويب، ومقاس الكلمة `min(الرمز، 26.5cqi)` وارتفاع سطره `min(الرمز، 36cqi)`. القياس محركين على 320/360/390 وخط 100%/200%: 29 تسمية، صفر كلمة مكسورة وصفر فيض؛ على 100% المقاس 12 كما كان، وعلى 200% يتوقف عند 19.08 (320) و21.73 (360) و23.72 (390) |
| ب5 | Button: الثانوي مرئي على أرضية الشاشة بلا خيار (R1/13، R2/16) | on main | `c74a11082` + دمج `b8d1c20bb` | `mode` الافتراضي صار `auto`: الزر الثانوي يقرأ مكانه من حاويات المكتبة البيضاء (يبقى ممتلئاً داخلها) وخارجها يأخذ `surface` وحد `hairline`. قياس المختبر قبل/بعد: 122 زراً ثانوياً، 71 على الأرضية صاروا مرئيين (أبيض + حد 1px)، والباقون كما كانوا. شاشات المحاكي المتاحة: 7 أزرار داخل `mds-surface` بلا تغيير |
| ب5ب | Button: 276/1 (عرض كامل، مقاس الأيقونة 22) | on main | `c74a11082` + دمج `b8d1c20bb` | خاصية `stretch` (عرض الحاوية: قياس 328px على 360)، وخانة الأيقونة لا تفرض 20 على أيقونة تحمل مقاسها (‏22×22 بقيت 22). عيّنة في المختبر واختبار |
| ب5ج | Button: 272 (خطر محدَّد، نصّي فوق الإرساء) | on main | `c74a11082` + دمج `b8d1c20bb` | `mode="canvas"` على `danger` = خطر محدَّد (أبيض + حد، حبر problem — قياس)، و`tone="anchor"` على `text` = حبر on-anchor فوق الإرساء (قياس). عيّنتان في المختبر واختباران |
| ب5د | ConfirmSheet حسب D3 | on main | `4c8d8ec76` | مُحقق بقراءة الكود والمراجعة 2 (سليم: «رجوع» فوق والزر الأحمر ممتلئ تحته)؛ رقعة الأدمون حافظت عليه. لم أضف اختباراً جديداً |
| ب6 | AdminFrame (جديد، معتمد) | on main | `4c8d8ec76` + دمج `05b2a6109` | `AdminFrame.patch` حرفياً. القياس في المختبر: على 360 القائمة الجانبية مخفية والشريط 56 وزر القائمة 48؛ على 1024 الشبكة 240px (‏`size.frame-nav`) وبجانبها الصفحة، والشريط العلوي ثابت. المكوّن في القائمة المغلقة (الموجز 9.1 وجدول الدفعة الثانية 124) وفي `domains.ts` |
| ب6ب | SplitView (جديد، معتمد) | on main | `4c8d8ec76` + دمج `05b2a6109` | `SplitView.patch` حرفياً. القياس: على 1024 `360px 1fr` (‏`size.split-list`)، وعلى 360 جزء واحد. في القائمة المغلقة (125) وفي `domains.ts` |
| ب6ج | Sheet: رقعة الأدمون | on main | `4c8d8ec76` + دمج `05b2a6109` | رقعة Sheet.patch حرفياً: `placement` ‏`center`/`side` — نافذة بعرض `size.window-width` (480) من 1024. عيّنة «نافذة» في المختبر (مساحة المختبر 320 فتُقص فيها إلى 320؛ في التطبيق 480). صنف النطاق `mds-root` انتقل من جذر الورقة إلى لوحها ليبقى اختبار الرقعة المعتمد حرفياً |
| ب6د | ConfirmSheet: رقعة الأدمون | on main | `4c8d8ec76` + دمج `05b2a6109` | رقعة ConfirmSheet.patch حرفياً (‏`placement="center"`). حسب D3: الزر الأحمر ممتلئ تحت «رجوع» كما كان (المراجعة 2 حكمته سليماً) |
| ب6ه | SearchField: رقعة الأدمون | on main | `4c8d8ec76` + دمج `05b2a6109` | رقعة SearchField.patch حرفياً: `results` (مجموعات أو رسالة «لا نتائج») و`shortcut`. عيّنتان في المختبر (نتائج، ورسالة). `all.patch` لم يُطبَّق |
| ب6و | المكوّنان الجديدان في القائمة المغلقة (الموجز) وفي المختبر | on main | `4c8d8ec76` + دمج `05b2a6109` | صفّان في الموجز 9.1، وصفّان في جدول الدفعة الثانية (124 و125) فصارت ds-structure خضراء، وقسمان في المختبر (`admin-frame` و`split-view`) فصارت ds-registry خضراء (148 مجلداً). 13 خاصية جديدة في معجم ds-props |
| أ1ج | البند 343: رموز الدائرة 36 والصف المدمج 64 وحشوته 10 في `tokens.json` (طلب الثالث) | on main | `8423ad865` + دمج `8c1b548eb` | `size.row-circle-category` 36، و`size.row-compact` 64، و`layout.row-compact-padding-block` 10، والمولّدات خضراء |
| ب7 | بوابة: `var()` داخل شرط `@container` أو `@media` | on main | `00b581093` + دمج `05b2a6109` | `tools/ds-gates/ds-condition-var.py` في check-all: ثابتة على كل css المكتبة؛ المخرّنان المعروفان (ReviewCard وChoiceGrid) مثبّتان بالعدد فلا يزيدان، وينزل المثبّت حين يصلح صاحبهما. prove: bad يفشل وclean يجتاز |
| ب7ب | بوابة: أيقونة مرسومة تحت خلفية زرها | on main | `00b581093` + دمج `05b2a6109` | `tools/ds-gates/ds-icon-layer.py` في check-all: محركان وعرضا المختبر — كل زر فيه svg/img تُفحص عناصره الشبحية المتموضعة الملوّنة التي تغطي الأيقونة بلا رفع. المختبر اليوم 0 مخالفة. prove: bad يفشل وclean يجتاز |
| ج8 | SearchField: شكل معطّل واحد (R2/18) | on main | `a5c16f24f` + دمج `70293b64a` | المعطّل بالزوج الرمادي الواحد (‏`disabled-bg` خلفيةً وحداً، نص `disabled-fg`). قياس: الخلفية والحد rgb(221,226,230) = TextField المعطّل (كان أبيض بحدّ خافت). اختبار وREADME |
| ج8ب | NameField: الحدّ (R2/19) | on main | `38e055ad3` + دمج `70293b64a` | الحدّ زوج الحقول الواحد (‏`border.field`/`border-field`). قياس: 1px rgb(138,149,155) = TextField (كان surface-edge). اختبار وREADME |
| ج8ج | Sheet: عنوان طويل (272) | on main | `4c760ad78` + دمج `70293b64a` | عنوان `size="full"` يلتفّ (white-space: normal، overflow: visible) — قياس المختبر. قاعدة sim.css التي فعلتها من الخارج تبقى لصاحب الشاشة (الثاني) ليحذفها. اختبار وREADME |
| ج9 | المختبر: العيّنات القديمة في الدفعات 1–3 (R1/18، عيّنة Sheet في R3) | on main | `3df041df3` + دمج `fc780bea8` | من R1/18: قسم VoiceInput المكرر حُذف من الفهرس، و«بلا نقطة» صارت بلا نقطة. لم يُفعل: عيّنة ورقة الاختيار (‏✓ تحت المبلغ — تحتاج خياراً في ObjectRow، البند 362 للثالث)؛ ألوان ChartQuad من مكوّن الثاني؛ و«يُكمَّل بعد الدمج» في تركيب مانج مواضع تركيب للمرحلة التالية |
| ج9ب | المختبر: صفحات `-compose` الخمس بالشريط العلوي المعتمد وترتيب المحاكي | blocked | | لم أبدأها: تركيب صفحات كاملة (شريط علوي بجرس D9 وترتيب الأقسام) عمل المرحلة التالية بامتياز، ونفدت ميزانية الجولة قبلها |
| ج9ج | المختبر: الصور بلا إنترنت | on main | `3df041df3` + دمج `fc780bea8` | كل صور picsum (‏App.tsx وmarket.tsx وreview.tsx) صورت SVG مضمّنة. مع حجب الشبكة: صفر طلب خارجي، و60 صورة كلها data: URI |
| ج9د | البند 278: عيّنة PageSearch في «تركيب تجريبي» | on main | `5b484c1c2` + دمج `70293b64a` | حالتا الضغط والتعطيل لأزرار العيّنة؛ ds-states شريحة 844:849: 5/5 |
| ج9ه | البند 279: ضغطة «ارجع لليوم» في عيّنة PeriodBar | on main | بلا تعديل (قياس) | العيّنة تردّ على الضغطة؛ ds-lab-live شريحة 339:344: 5/5. أُغلق في DIAGNOSIS |
| ج9و | البند 283: ds-states وأيام MonthGrid المطويّة | on main | `5b484c1c2` + دمج `70293b64a` | البوابة تستبعد ما يخفيه مكوّنه بـvisibility: hidden؛ مخالفات الأيام المطوية الأربع زالت. بقي مخالفتان ليستا من ملفي (البند 363 للثالث) |
| ج10 | الخاتمة: VALUES.csv لمكوّناتي | on main | (هذه الرفعة) | رُبط رمزان: تصغير الضغط 0.98 في `Surface.css` و`card-shell.css` صار `motion.press-scale-surface`. الباقي بلا رمز فبقي كما هو ومُدرج: 92% في Sheet (رمز مصفوفة لا يُصدر متغيراً)، و250ms في Sheet.tsx، و100vw في TabBar، و46.5rem شرط Surface، ومضاعف 10 في TextField |
| ج10ب | الخاتمة: لافتات «قديم»/«غير مستعمل» لمكوّناتي | on main | — | لا ينطبق: لا مكوّن من مكوناتي في قائمة الانتظار (القسم 5) |
| ج10ج | الخاتمة: قواعد الشاشات التي تعيد تنسيق مكوّناتي من خارجها بعد وصول الخيار | on main | — | الخيارات وصلت (عنوان الورقة الكاملة، الخطر المحدَّد، النصي فوق الإرساء، عرض الحاوية) ومكتوبة في البند 272؛ حذف القواعد من الشاشات عمل أصحابها (الثاني) |
| ج10د | الخاتمة: بنود DIAGNOSIS المفتوحة لي | on main | — | مغلقة: 278 و279 و283 و340 و342 و343. بقي 341 (ds-measure: ارتفاع MovementTypeControl 40 وصف FundPicker 108) ينتظر رقم الثاني المعتمد |

## أمر الإغلاق (1/1/2027) — ما تبقّى من الجولة

| # | البند | الحالة | commit | ما تغيّر |
|---|---|---|---|---|
| د1 | رموز ينتظرها الآخرون: البنود 301 و302 و347 (‏`tokens.json` و`npm run tokens`) | on main | `b0ed4f38e` + دمج `17c7098b8` | خمسة رموز ومتغيراتها، و`tokens:check` أخضر: ‏`size.tier-cards-stack-max` = 15rem (وثّق حرفيّي 301 وReviewCard في 302 بقيمة واحدة)، و`type.number-md` = ‏20/24/500 بخط display، و`size.stepper-value` = 44، و`size.step-key` = 44 (بالبكسل لا 1.5rem)، و`size.project-camera-badge` = 26. أُبلِغ الأول والثالث في بنودهم. المجموعتان قبل الرفعة خضراوان: ds ‏2280/2280 والمحاكاة ‏1686/1686 |
| د1ب | البند 327: رمز ‏`type.money-unit-small-size` = ‏0.6em (‏«د» أصغر في السعر الكبير، ينتظره الثاني) | on main | (هذه الرفعة) | الرمز ومتغيره `--mds-type-money-unit-small-size`، و`tokens:check` أخضر، وأُبلغ الثاني في بنده |
| د2 | بوابتان حمراوان: ‏`ds-condition-var` (مثبّت ReviewCard من 1 إلى 0، البند 344) و`ds-sim-raw` (‏outsideOverrides لـsim.css من 25 إلى 24، البندان 306 و340) | on main | (هذه الرفعة) | المثبّتان نُزلا إلى الرقم المقاس فقط (بلا زيادة في أي ملف). قبل: ‏`ds-condition-var` ‏0 ok و1 فاشلة، و`ds-sim-raw` ‏7 ok و1 فاشلة؛ بعد: ‏1 ok و0، و8 ok و0. ‏prove ناجح لكلتيهما |
| د2ب | البند 329: ‏`ds-token-flow` حمراء — توثيق ‏`--mds-object-row-tight-padding-block` في `config.json.token_flow_runtime` | on main | (هذه الرفعة) | قبل: ‏3 ok و1 فاشلة؛ بعد: ‏4 ok و0. الخاصية يضبطها المضيف على الصف وبديلها في ‏var()، فلا تُعرَّف في `tokens.json` |
| د3 | StatusBadge: «غير مكتمل» و«مبلغ متأخر واحد» مقروءان كاملين على خط 200% (البند 380) | on main | `565ef600a` + دمج `882a1b194` | النص يُكسر بين كلماته حتى سطرين ثم «…» (كان سطراً واحداً بـ«…»)، والصفّ لا يضيّق الشارة دون أطول كلمة فيها. القياس في المختبر بخط 200% على 320 و360 و390: قبل ‏22 و17 و7 شارات مقصوصة («غير مكتمل» ‏97px في 62px و«مبلغ متأخر واحد» ‏153px في 142px)؛ بعد ‏0 على المحركين. خط 100%: ‏0 قبل وبعد. اختبار يفشل قبل ويجتاز بعد |
| د4 | LinkedObjects: الرقاقة لا تقصّ مبلغاً أبداً (البند 325) | on main | `3b4ba2929` + دمج `882a1b194` | الرقاقة تنمو حتى عرض الصفّ الظاهر (بلا سقف ثابت) وتسميتها تُكسر بين كلماتها بلا «…»، والمبلغ عقدة Money سطر واحد. القياس على 320 و360 بالمحركين: قبل «حركة · تحصيل 35.000 د» مقصوصة ‏6px على خط 100% و86px على 200%؛ بعد ‏0. اختبار يفشل قبل ويجتاز بعد |
| د5 | SearchField: سطر النتائج لا يغطّي تسمية القسم (البند 304، ‏m21) | on main | `855e425ef` + دمج `882a1b194` | عيّنتا النتائج والرسالة في المختبر صارتا `placement="inline"` (شكل صفحة الهاتف)، واللوحة المنسدلة (شكل نافذة الأدمون) صارت في عيّنة ثالثة داخل مساحة تحجز ارتفاعها. `ds-layout`: قبل ‏m21 بتداخل ‏77×21 (chromium) و78×21 (webkit)؛ بعد: ‏m21 نظيفة على المحركين. بقي ‏m23 على webkit للخامس |
| د6 | ds-measure: تحديث المواصفة القديمة من جواب الثاني (البندان 341 و320)؛ والصنف المحذوف في `probe-200-mds-vars.py` (البند 322) | on main | `e1b3a6ac1` + دمج | `movement-type-control` يقيس الجذر وحده (خاصية `selector` اختيارية جديدة في البوابة) و`fund-picker` قبلت الارتفاعات المعتمدة ‏[56، 76، 84، 196، 218، 220]. قبل: ‏4 مخالفات لكل محرك من هذين المكوّنين؛ بعد: صفر منهما على المحركين. بقيت في البوابة ‏month-grid (البند 305 للثالث) وCheckbox (البند 365 للخامس). المسبار موجَّه إلى `.mds-fund-rows-label` |
| د10أ | البند 384: زر «أوقف التسمية» في لوح المختبر بلا تغيير ضغط (‏onClick لا onPress) | on main | `16482256f` + دمج | العيّنة صارت `onPress`: القياس المباشر بخطوة الفحص نفسها يظهر `mds-button--pressed` وخلفية ‏rgb(238,241,243) بدل شفافة، وشريحة القسم وحده ‏3 ok. في الشريحة الطويلة ‏0:300 يغطّيه فتح لوحة «اسأل» من عيّنة سابقة (أثر ترتيب المسح) |
| د10ب | البند 348: نطاق إعفاء لحدائق الحركة المجمّدة في `ds-states` | on main | `aba03016e` + دمج | قسم `states_press_exempt_scopes` في `config.json` يسجّل البابين ‏`month-grid-collapse-progress` و`month-grid-collapse-sweep` بسببهما، والبوابة تستثني عناصر الأبواب المسجّلة من فحص الضغط وحده؛ الإعفاء المجرّد يبقى مفحوصاً (‏prove ناجح). شريحة ‏month-grid ‏355:647 على chromium: قبل ‏1 ok و3 فاشلة (ومرة انهارت البوابة بخطأ في الإعداد الأول)؛ بعد ‏3 ok و0 |
| د2ج | البند 308: مثبّت ‏ds-sim-raw لـsim.css بعد حذف قواعد جديدة (‏21 لا 24) | on main | (هذه الرفعة) | المثبّت أُنزل إلى ‏21 (الرقم المقاس، بلا زيادة). قبل: ‏7 ok و1 فاشلة؛ بعد: ‏8 ok و0. ‏ds-dup في البند نفسه للخامس والثاني |
| د9 | شحن `tailwind-theme.css` في dist بتصدير خاص، وتصحيح الدليل، وتوسيع بوابة ds-install لتثبت عمله في التطبيق الفارغ | on main | `a82219faf` + دمج `ab8f10d1d` | الملف يُخرَج من البناء إلى `dist/tailwind-theme.css` (مطابق بايتاً للمولَّد) مع تصدير `./tailwind-theme.css`؛ بوابة ds-consumer تشترطه (‏6 ok وprove ناجح)؛ ds-install تعبّئ تطبيق Tailwind 4 فارغ بالحزمة المثبّتة وتقيس: ‏`bg-canvas` = ‏rgb(232,236,239) و`text-brand-text` = ‏rgb(11,106,117) على المحركين (‏11 ok، وكانت ‏5 قبل التوسيع). الدليلان README وUSAGE يشرحان `@import "@micro/ds/tailwind-theme.css"` بعد Tailwind |
| د7 | البند 300: الجزءان المسندان إليّ (4 و5) | on main | `b430c9634` + دمج `882a1b194` | قيمة التسمية «‏max=15/11/2026» ولوحة السيارة «اللوحة 23-4567» في تركيب التوصيل صارتا عبر `IsolatedText`، وتسمية «الأسبوع المطوي» كذلك (زيادة). مسح الكتالوج بتعابير العزل: العقدتان معزولتان. الباقي ‏22 عقدة للثاني (‏NeedsYou) والخامس (‏AskDraftCard وAskReplies) وتسمية في `domains/mb5.tsx` |
| د8 | ConfirmSheet حسب D3: اختبار يثبت أن الزر الأحمر الممتلئ تحت «رجوع» في كل استعمال غير قابل للرجوع، وقياس في المتصفح على 100% و200% | on main | `eb9b4e668` + دمج `882a1b194` | عيب موجود: في نافذة الأدمون الوسطى (‏1024) كانت الورقة تصفّ الزرين جنباً إلى جنب، فكان الأحمر بجانب «رجوع» (قياس main على 1024: صفّ، الزران في السطر 16312). بعد: التأكيد الهدام يبقى عمودَه في كل موضع — المحركان، ‏360 و1024، خط 100% و200%: «رجوع» فوق (‏16082–16134) والأحمر الممتلئ تحته (‏16142–16194) rgb(179,38,30). أربعة اختبارات؛ أحدها يفشل قبل القاعدة ويجتاز بعدها. التأكيد غير الهدام يبقى جنباً إلى جنب في النافذة |
| د9 | شحن `tailwind-theme.css` في dist بتصدير خاص، وتصحيح الدليل، وتوسيع بوابة ds-install لتثبت عمله في التطبيق الفارغ | on main | `a82219faf` + دمج `ab8f10d1d` | الملف يُخرَج من البناء إلى `dist/tailwind-theme.css` (مطابق بايتاً للمولَّد) مع تصدير `./tailwind-theme.css`؛ بوابة ds-consumer تشترطه (‏6 ok وprove ناجح)؛ ds-install تعبّئ تطبيق Tailwind 4 فارغ بالحزمة المثبّتة وتقيس: ‏`bg-canvas` = ‏rgb(232,236,239) و`text-brand-text` = ‏rgb(11,106,117) على المحركين (‏11 ok، وكانت ‏5 قبل التوسيع). الدليلان README وUSAGE يشرحان `@import "@micro/ds/tailwind-theme.css"` بعد Tailwind |
| د10ج | البند 351: رموز للقيم بلا رمز في مكوّنات الثالث (جرد VALUES.csv) | on main | (هذه الرفعة) | ثمانية رموز بأسمائها: ‏`quality.notification-row-gone-opacity` ‏0.55، و`layout.notification-skeleton-line-gap` ‏5، و`layout.notifications-near-top` ‏40، و`quality.photo-crop-control-disabled-opacity` ‏0.5، و`size.photo-crop-scrim-spread` ‏999، و`size.context-bar-loading-row-max` ‏240 و`…-share` ‏60%، و`motion.press-scale-collapse-bar` ‏0.6؛ وحكم بلا رمز لـ‏100vh/100vw/50vw (إعلانات إطار عرض) ومهلات SidePanel (تُقرأ من الرمز) ووزن ‏700 (رمز قائم `type.notification-name`). `tokens:check` واختبارات الرموز والحركة خضراء |
| د10د | البند 330: رموز لخيارَي `previous` و`axis` في ChartBars وخط الفترة الماضية في HeroSurface (للثاني) | on main | (هذه الرفعة) | خمسة رموز: ‏`size.chart-bar` ‏14، و`size.chart-bar-previous` ‏26، و`size.chart-axis-width` ‏30، و`size.hero-trend-stroke` ‏2.5، و`size.hero-trend-previous-stroke` ‏1.5؛ `tokens:check` واختبار الرموز وtypecheck خضراء. أُبلغ الثاني في بنده |
| د10 | قبل الانتهاء: إعادة قراءة DIAGNOSIS للبنود الجديدة لي، ثم تشغيل كل بوابات ds مرة وذكر كل حمراء بصاحبها | on main | (هذه الرفعة) | البنود الجديدة التي وصلتني (‏327 و329 و330 و348 و351 و384 و306/308) كلها مغلقة أعلاه. البوابات على main ‏8409023b3: الخضراء ‏26 — ds-raw-values وds-sim-raw وds-condition-var وds-banned وds-structure وds-imports وds-copy وds-browsers وds-consumer وds-lowend وds-standalone-mode وds-lab-fresh وds-a11y وds-hidden-amounts وds-font-shift وds-tabular وds-money وds-compose وds-registry وds-bidi وds-small-screen وds-signal وds-token-flow وds-icon-layer وds-lab-open وds-install (‏11 ok). الحمراء ‏5: ds-props (الثالث: البندان 303 و366)، ds-dup (الخامس Radio والثاني FundPicker: البند 308)، ds-measure (الثالث month-grid: 305؛ والخامس Checkbox: 365)، ds-layout webkit (الخامس ‏m23: 304؛ والثالث: 367)، ds-motion (الخامس Disclosure: 368). وds-states وds-lab-live بشرائح فقط (الفحص الكامل لم يكتمل في الميزانية): شرائح sections التي عدّلتها خضراء محركين، وشريحة ‏0:300 على chromium فيها أثرا ترتيب مسح في المختبر (البند 384 وزر «امسح البحث» يزول بضغطته نفسها) |

## التمريرة الثانية — المكوّنات (1/1/2027): القسم 9 «الوكيل الرابع»

| # | البند | الحالة | commit | ما تغيّر |
|---|---|---|---|---|
| ه1 | رمزا البند 383 (‏`radius.segment-rounded` = 9 و`size.segmented-compact` = 44) ووزن `type.notification-name` = 600، وحدها | on main | (هذه الرفعة) | الرمزان في `tokens.json` ومتغيراهما `--mds-radius-segment-rounded` و`--mds-size-segmented-compact` في المولّدات الثلاثة (tokens.css وtokens.ts وtailwind-theme.css)، والوزن 700 صار 600 (‏`--mds-type-notification-name-weight`)؛ `tokens:check` أخضر. أُبلغ الخامس في البند 383 والثالث في البند 351 (ربط `NotificationRow.css:86` بالرمز). قبل الرفع: typecheck وlint في ds وds/sim والجذر خضراء، وds ‏2358/2358، والمحاكاة ‏1686/1687 — الفاشل الوحيد `pricing.test.ts` «اسم الحساب» هو البند 381 المعروف (منطقة الوقت، للمنسق، القسم 10) ولا علاقة له بالرموز. أُعيد توليد standalone وdist وMANIFEST |
| ه2 | معرض مكوّنات المختبر: صفحة واحدة من الرئيسية تعرض كل مكوّن حالي مرّة، مجموعًا بالنوع، أسماء عربية بسيطة وبلا كلمة تقنية، تعيد استعمال العيّنات القائمة، بلا «قديم» ولا «غير مستعمل» ولا توصيل، على ملف مستقل | on main | (هذه الرفعة) | `ds/lab/src/component-gallery.tsx` و`.css` (ملفان مستقلان) و11 سطرًا في `App.tsx` (استيراد، حالتا العرض، زر الدخول في شريط الأدوات، ولفّ الفهرس). المعرض يعيد استعمال شجرة الفهرس نفسها (`main.lab-main`) بلا نسخ: الترتيب بقيم `order`، واسم كل مكوّن وعنوان كل مجموعة عنصرا هيكل خارج العيّنات، والطيّ بـ`hidden` على كتل العيّنة (كتلة واحدة ظاهرة، والباقي خلف ضغطة على الاسم). 131 مكوّنًا في 12 مجموعة، و43 قسمًا مستبعدًا بسببه (أدوات المختبر، صفحات التركيب، الحدائق، «قديم»/«غير مستعمل»، التوصيل). الفحص على 360 بخط 100% و200% محركين: لا تمرير جانبي (scrollWidth = 360)، ولا كلمة تقنية ظاهرة (باستثناء «Google» اسم علامة)، ولا «قديم»/«غير مستعمل» ظاهرة. مفتاح الدخول: زر «معرض المكوّنات» في شريط أدوات الرئيسية، والعنوان المباشر `standalone.html?view=gallery`. بعد دمج main الثانية (وصول `PlaceLine` و`AskPoints` و`AskSection`) أُضيف الأخيران إلى مجموعة «اسأل مايكرو» («نقاط السبب والرأي» و«جزء من الجواب») وصار المعرض ‏135 مكوّنًا، وأُضيف اسم عربي احتياطي لكل قسم يصل جديدًا من فهرس المختبر (لا يظهر معرّف تقني). أُخرج من المعرض ‏43 قسمًا: أدوات المختبر (‏`text-override`)، وصفحات التركيب العشر (‏`*-compose` و`m09-detail` و`manage-operations`)، والحدائق (‏`manage-options` و`tiles-boxes-152` و`surface-press-154` و`action-row` و`ask-panel-options` و`ask-decision-74/75` و`decision-75-divider` و`market-card` و`market-tier-builder`)، و«قديم/غير مستعمل» الـ16 (القسم 5 من ROUND-FIX)، والتوصيل الستة. لا مكوّن حالي أُخرج |
| ه8 | زيادة من جولة البوابات: الفهرس يتمرّر جانبيًا 2px على 360 (ds-small-screen حمراء بعد رفعة الثالث `c3021975d`) | on main | (هذه الرفعة) | `.lab-account-screen` (إطار الحساب بعرض الهاتف) كان 362px: عرض 360 + حدّان 1px خارج العرض (content-box). أُضيف `box-sizing: border-box` في `app.css`. القياس: `ds-small-screen` قبل ‏0 ok و4 failed (scrollWidth ‏362 على المحركين)؛ بعد ‏2 ok و0 |
| ه3 | المسح الكامل لـ`ds-states` و`ds-lab-live` بشرائح على المحركين، مع تسجيل كل شريحة تكتمل هنا، وتأكيد كل فشل باليد قبل تسجيله لصاحبه | on main | (هذا السجل والبنود 386–391) | **اكتمل على المحركين:** ‏`ds-states` ‏17 شريحة لكل محرك (‏1649 عنصرًا على chromium و1651 على webkit)، و`ds-lab-live` ‏21 شريحة لكل محرك (‏2088 عنصرًا في الفهرس و26 في الرئيسية). شرائح نظيفة: ‏ds-states chromium ‏14/17 وwebkit ‏12/17؛ ds-lab-live chromium ‏15/21 وwebkit ‏14/21. كل شريحة فيها فشل أُعيدت باليد على العنصر وحده. **فشل حقيقي (يتكرر وحده):** (1) زر «امسح البحث» في SearchField بلا شكل معطّل — للرابع، أُصلح (ه7). (2) بلاطات StartCard الثلاث بلا شكل معطّل — البند 386 للأول. (3) PeriodSwitcher «العودة إلى اليوم» خاملة على الشهر الحالي بعد «الشهر التالي» — البند 389 للثالث. **لا يتكرر وحده (أثر ترتيب المسح أو حدود البوابة، البند 390):** «القائمة» في #side-panel على webkit (ضرب الاختبار يقع على الجار)، «امسح البحث» vanished (يزيل نفسه بضعته)، صف الإشعار المفتوح على webkit (المركز على زر «توجد مشكلة»)، «مواد غذائية» و«البناء» في #categories-grid على webkit، «الانتقال إلى آخر المحادثة» (يزيل نفسه)، زر «انتقل إلى المحتوى» في AdminFrame (فعل بالتركيز، والشريط اللاصق يغطيه)، «الشهر السابق» في period-bar، «كل الأردن» في tool-row، مدخل الكمية، أيام WeekStrip بالتتابع، «الأسبوع التالي» على webkit. **مؤكد لصاحبه في بنده:** «احفظ الإعلان» وسهمّا المعرض (البند 382 للأول). وخارج البوابتين: معرض المكوّنات بخط 200% كشف أسماء أيام WeekStrip المتراكبة (‏387) وتسميات محور ChartBars المقصوصة (‏388)، وصورة PhotoUploader البارزة (‏323) |
| ه6 | البند 310 (طلب الأول): رمزا `ListingHeader` — ‏`type.title-detail` = 20/28/600 و`type.number-price` = 24/34/600، وحدهما | on main | (هذه الرفعة) | الرمزان ومتغيراتهما في `tokens.json` والمولّدات الثلاثة، و`tokens:check` أخضر؛ أُبلغ الأول في البند 310 |
| ه7 | زيادة من المسح: زر «امسح البحث» في SearchField بلا شكل معطّل (ds-states، العنصران 266 و267 في `#search-field`) | on main | (هذه الرفعة) | قاعدة `:disabled` لزر المسح: الأيقونة بلون `disabled-fg` وبلا أثر ضغط (قاعدة IconButton نفسها)، مع اختبار يقرأ القاعدة وسطر README. القياس بالبوابة على الشريحة 266:268: قبل ‏2 ok و3 فاشلة (chromium) و1 ok و2 فاشلة (webkit)؛ بعد ‏5 ok و0 على المحركين. نصف «vanished» يبقى أثر ضغطة (الزر يمسح النص فيزيل نفسه) — مسجّل في البند 390(ب) |

| ه4 | تنظيف DIAGNOSIS: البنود المُصلحة التي ما زال آخر سطر حالة فيها «مفتوحة» — التحقق من كل واحد على main ثم كتابة الحالة النهائية آخر البند | on main | (هذه الرفعة) | كُتبت حالة نهائية مؤكدة بالقياس أو بالبوابة على main ‏`2183ae8b4` للبنود: 276 (جرد البنود الفرعية)، و280 و281 (الملكية بعد القسم 4)، و284 (خلفية الصف الحالي = brand-selected-bg)، و305 (ds-measure خضراء لmonth-grid)، و304 (ds-layout خضراء)، و320 و321 (ds-measure وds-layout)، و328 (لا دين في مكوّناتي)، و344 (ds-condition-var)، و345 (بنية البند أُصلحت، والجزء 1 مؤكد بdesign-standard-check)، و268 (لا يتكرر)، وتأكيدات 323 و382. البنود الأخرى التي آخرها «مفتوحة» ما زالت مفتوحة فعلًا لأصحابها (‏303 أُغلقت عند الثالث بجلوس الأسماء في ds-props: ‏2 ok) |
| ه5 | البنود المفتوحة لي: 269 و276 و281 و284 و328 و345 (الجزء 1) إن بقي فيها شيء؛ والبند 268: المكوّن الذي يسبّب تحذير React | on main | (هذه الرفعة) | 269 (خيارات تغيّر المكوّن من الخارج): ObjectRow للثالث بعد القسم 4 وخياراته على main (‏346)؛ 276 و281 و284 و328 و345 كما في ه4. 268: لا يتكرر على main (خادم dev، console مأسور بمعاملاته، شاشة البداية و40 ضغطة) — لا تغيير، وأُعيد فتحه بشرط ظهور اسم الخاصية |


### ه3 — جدول الشرائح (البناء `0e4fdce10`؛ شرائح 100 عنصر، والهدف `?view=catalog&tools=1`)

| البوابة | المحرك | الشريحة | النتيجة | الفشل المؤكد باليد |
|---|---|---|---|---|
<!-- SWEEP-ROWS -->
| `ds-states` | chromium | 0:100 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 100:200 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 200:300 | 2 ok, 3 failed | «<button> «امسح البحث» shows no :disabled style change (23.2)»<br>«<button> «امسح البحث» vanished from the page before the :disabled probe (23.2)» |
| `ds-states` | chromium | 300:400 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 400:500 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 500:600 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 600:700 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 700:800 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 800:900 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 900:1000 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 1000:1100 | 2 ok, 2 failed | «<button> «سجّل أول طلبيظهر في التقويم بموع» shows no :disabled style change (23.2)» |
| `ds-states` | chromium | 1100:1200 | 2 ok, 3 failed | «<button> «ابحث عن مورّدمواد وخدمات لمشروعك» shows no :disabled style change (23.2)»<br>«<button> «احجز توصيلاًتختار السائق وتحجز م» shows no :disabled style change (23.2)» |
| `ds-states` | chromium | 1200:1300 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 1300:1400 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 1400:1500 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 1500:1600 | 3 ok, 0 failed |  |
| `ds-states` | chromium | 1600:1700 | 3 ok, 0 failed |  |
| `ds-states` | webkit | 0:100 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 100:200 | 1 ok, 2 failed | «<button> «القائمة» shows no :active style change (23.2: الضغط يغيّر الخلفية/الشكل)» |
| `ds-states` | webkit | 200:300 | 1 ok, 3 failed | «<button> «امسح البحث» shows no :disabled style change (23.2)»<br>«<button> «امسح البحث» vanished from the page before the :disabled probe (23.2)» |
| `ds-states` | webkit | 300:400 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 400:500 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 500:600 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 600:700 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 700:800 | 1 ok, 2 failed | «<button> «جديد. سلّم خالد الشوابكة الغرض إ» shows no :active style change (23.2: الضغط يغيّر الخلفية/الشكل)» |
| `ds-states` | webkit | 800:900 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 900:1000 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 1000:1100 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 1100:1200 | 1 ok, 4 failed | «<button> «مواد غذائية» shows no :active style change (23.2: الضغط يغيّر الخلفية/الشكل)»<br>«<button> «مواد غذائية» shows no :active style change (23.2: الضغط يغيّر الخلفية/الشكل)»<br>«<button> «البناء» shows no :active style change (23.2: الضغط يغيّر الخلفية/الشكل)» |
| `ds-states` | webkit | 1200:1300 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 1300:1400 | 1 ok, 3 failed | «<button> «الانتقال إلى آخر المحادثة» vanished from the page mid-scan»<br>«<button> «الانتقال إلى آخر المحادثة» vanished from the page mid-scan» |
| `ds-states` | webkit | 1400:1500 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 1500:1600 | 2 ok, 0 failed |  |
| `ds-states` | webkit | 1600:1700 | 2 ok, 0 failed |  |
| `ds-lab-live` | chromium | 0:100 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 100:200 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 200:300 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 300:400 | 3 ok, 2 failed | «inert press: button.mds-admin-frame-skip.mds-type-button «انتقل إلى المحتوى»» |
| `ds-lab-live` | chromium | 400:500 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 500:600 | 3 ok, 2 failed | «inert press: button.mds-period-bar-step «الشهر السابق»» |
| `ds-lab-live` | chromium | 600:700 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 700:800 | 3 ok, 2 failed | «inert press: button.mds-period-bar-now «10/2026العودة إلى اليوم»» |
| `ds-lab-live` | chromium | 800:900 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 900:1000 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 1000:1100 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 1100:1200 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 1200:1300 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 1300:1400 | 3 ok, 7 failed | «inert press: button.mds-week-strip-day «اثنين23»»<br>«inert press: button.mds-week-strip-day «ثلاثاء24»»<br>«inert press: button.mds-week-strip-day «أربعاء25»» |
| `ds-lab-live` | chromium | 1400:1500 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 1500:1600 | 3 ok, 6 failed | «inert press: button «احفظ الإعلان»»<br>«inert press: button.mds-gallery-nav «السابق»»<br>«inert press: button.mds-gallery-nav «التالي»» |
| `ds-lab-live` | chromium | 1600:1700 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 1700:1800 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 1800:1900 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 1900:2000 | 4 ok, 0 failed |  |
| `ds-lab-live` | chromium | 2000:2100 | 3 ok, 2 failed | «inert press: button.lab-tool-row-location «كل الأردن»» |
| `ds-lab-live` | webkit | 0:100 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 100:200 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 200:300 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 300:400 | 3 ok, 2 failed | «inert press: button.mds-admin-frame-skip.mds-type-button «انتقل إلى المحتوى»» |
| `ds-lab-live` | webkit | 400:500 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 500:600 | 3 ok, 2 failed | «inert press: input.mds-quantity-stepper-input.mds-type-amount-row «الكمية»» |
| `ds-lab-live` | webkit | 600:700 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 700:800 | 3 ok, 2 failed | «inert press: button.mds-period-bar-now «10/2026العودة إلى اليوم»» |
| `ds-lab-live` | webkit | 800:900 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 900:1000 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 1000:1100 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 1100:1200 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 1200:1300 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 1300:1400 | 3 ok, 6 failed | «inert press: button.mds-week-strip-day «اثنين23»»<br>«inert press: button.mds-week-strip-day «أربعاء25»»<br>«inert press: button.mds-week-strip-day «خميس265»» |
| `ds-lab-live` | webkit | 1400:1500 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 1500:1600 | 3 ok, 6 failed | «inert press: button «احفظ الإعلان»»<br>«inert press: button.mds-gallery-nav «السابق»»<br>«inert press: button.mds-gallery-nav «التالي»» |
| `ds-lab-live` | webkit | 1600:1700 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 1700:1800 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 1800:1900 | 4 ok, 0 failed |  |
| `ds-lab-live` | webkit | 1900:2000 | 3 ok, 2 failed | «inert press: button.mds-icon-button.mds-week-strip-header-next «الأسبوع التالي»» |
| `ds-lab-live` | webkit | 2000:2100 | 3 ok, 2 failed | «inert press: button.lab-tool-row-location «كل الأردن»» |

## التمريرة الثالثة — ما تبقّى من المكوّنات (1/1/2027): القسم 9ب «الوكيل الرابع»

| # | البند | الحالة | commit | ما تغيّر |
|---|---|---|---|---|
| و1 | المعرض يخفي شكل مكوّنات كثيرة: كل مكوّن يُظهر شكله المعتمد بلا ضغطة، والحالات الزائدة وحدها خلف الضغطة؛ والمكوّن الذي يُفتح فوق الصفحة يُرسم داخل إطار بحجم الهاتف؛ وفحص يفشل حين يكون لمدخل في المعرض لا مكوّن ظاهرًا فيه | on main | `6eceba881` | السبب: `blocksOf` كان يعدّ شرح العيّنة (‏`p.lab-note`) أول كتلة، فتُطوى كل الكتل الحقيقية ويظهر الاسم وحده — 37 مدخلًا فارغًا من 141 (‏100% و200%). بعد: كتلة الشكل تُسمّى لكل مكوّن يحتاج غير أول كتلة (جدول `LOOK`: لوحة المفاتيح تحت الحقل، واللوحة الجانبية وورقة التفاصيل وصفحة الإشعارات وبطاقة الإشعار داخل مسارحها، وبطاقة السؤال للسؤال الموسّع، وعيّنة «افتراضي» للروابط وبطاقة العنصر، وجرس الإشعارات بالعدد)، وأزرار الاختبار تُخفى في المدخل المطوي وحده، وحدائق الشهر الحرّة وأحاديث «اسأل 2» و«السحب للتأكيد» وصفحا الحساب لكلحة الدخل خرجت من المعرض (أسبابها في `LEFT_OUT`). عيّنة ObjectSheet الساكنة أُضيفت داخل `lab-sheet-stage` (المحتوى والبيانات نفسها)، والبطاقة النازلة تنزل عند فتح المعرض وتبقى. الفحص: بوابة `ds-gallery` جديدة في check-all (المحركان، 360، خط 100% و200%): كل مدخل يُظهر عقدة مكتبة ظاهرة، واللافتات والأسماء بلا كلمة تقنية، وبلا توصيل ولا «قديم»، وبلا تمرير جانبي — قبل: ‏37 فارغًا؛ بعد: ‏1 (‏«انتظار الجواب»: عيّنة الخامس بلا علامة، البند 395، مثبّت على البند). ‏prove: bad يفشل وclean يجتاز |
| و2 | محتوى المعرض: حذف «السحب للتأكيد»؛ لافتات بعربية بسيطة بلا كلمة تقنية؛ عيّنة الكمية تُظهر «3 د»؛ في «الصندوق الغائر» الاسم والمبلغ يتلامسان؛ أزرار اختبار العيّنة لا تظهر في المدخل المطوي | on main | `6eceba881` | «السحب للتأكيد» خرج (سبب: توصيل). اللافتات تُنظّف من الإشارات التقنية (‏MICRO-R8 و§4.1 وف12 وD01 وlayout=list و640×360 والأقواس التي فيها لاتيني أو رقم)، وما لا يبقى فيه عربي يُخفى — فحص الكلمات في البوابة أخضر محركين على 100% و200%. عيّنة الكمية: `unit="د"` صار `unit={t('lab.kgUnit')}` («كغ» من المعجم). «الصندوق الغائر»: الصفّ داخل `lab-row-entity` بمسافة الصف (كان الاسم والمبلغ متلاصقين). أزرار الاختبار (‏«احفظ الحركة»، «خطأ»، مفتاحا التبديل) مخفية مطويًا في لوحة المفاتيح والوقت والتاريخ والقائمة والتفاصيل والدخول بحساب Google وجرس الإشعارات |
| و1أ | زيادة: AdminFrame بخط 200% — شارة العدد «100+» تغطّي اسم الصفحة (D10) | on main | `6eceba881` | الرقعة المعتمدة تُثبّت الشارة على زاوية زرّ القائمة؛ على 200% عرضها 64 والزرّ 48 فتمتدّ 16px فوق الاسم (تغطيه 12px). الاسم يبدأ الآن بعد الجزء الزائد (يعيّنه المكوّن بالقياس في متغير `--mds-admin-frame-badge-over`). القياس على 360: خط 100% الزرّ ‏48 والشارة ‏36 داخلَه، المتغير 0 والاسم كما كان (‏75–283)؛ خط 200% الشارة ‏64 (‏271–335) والاسم صار ‏75–267 (كان ‏75–283 تحت الشارة). اختباران وREADME |
| و3 | فهرس المختبر يُفتح من أعلاه لا من وسطه | on main | (هذه الرفعة) | السبب: عيّنات المسرح الساكنة تركّز لوحها عند التركيب (‏Sheet يركّز لوحه عند الفتح بلا خيار لتركه — 23.17)، فيركّز آخرها ويقفز المتصفح إليه: كان الفهرس يُفتح عند 18193px (لوح أول عيّنة Sheet) على المحركين. في الثانية الأولى بعد الفتح يُلغى تركيز ما داخل مسرح ويُعاد التمرير إلى الأعلى، ثم يتوقف التدخّل (أو بعد أول لمس أو تمرير أو مفتاح من المالك)، ورابط القسم (‏`#sheet`) يُترك حيث حملَه. القياس: الفهرس والمعرض والرئيسية تُفتح عند 0 على المحركين؛ `?view=catalog#sheet` يُفتح عند 18193 كما قُصد. بوابات الفهرس بعد التغيير: ds-lab-open وds-a11y وds-gallery وشرائح ds-states وds-lab-live الأولى (‏0:30) خضراء محركين |

## أسئلة للمالك (لا توقف العمل)

(تُجمع هنا وتُذكر في التقرير)
