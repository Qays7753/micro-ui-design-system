# أدوات Micro UI — جرد وتصنيف

> **بعد أي تدوير للبيئة:** `bash tools/sandbox-setup.sh` — أمر واحد من جذر المستودع يجهز كل شيء (uv sync، وnpm ci في الجذر و`ds/` و`ds/sim`، وChromium وWebKit المطابقين لنسخة Playwright المكتشفة من `.venv`، وتجهيز WebKit المقيد كاملًا بوصلات SONAME وmesa EGL). السكربت idempotent (يتخطى الجاهز، والإعادة ثوانٍ)، والتخزين في `~/.cache`، وينتهي بفحص دخان يفتح المحركين عبر `browser_session` ويطبع سطرًا واحدًا `SETUP OK: chromium <نسخة> webkit <نسخة> node <نسخة>` أو سبب الفشل بالضبط. الطريقة اليدوية الكاملة أدناه تبقى المرجع.

هذا الملف هو المرجع الوحيد لتصنيف كل ملف في `tools/` بعد المرحلة 4 من خطة التجهيز للربط. التصنيف:

- **(أ) بوابة حالية:** تفحص الشجرة الحالية وتدخل في القبول عبر `tools/check-all.py`.
- **(ب) أداة بناء/تشغيل:** تولّد مخرجات أو تخدم المعاينة؛ أدوات البناء لها وضع `--check`.
- **(ج) محذوفة:** أدوات تاريخية أُزيلت في المرحلة 4 (انظر جدول الحذف والتغطية أدناه).

كل الأوامر تعمل من جذر المستودع عبر `uv run python tools/<name>.py` ولا تحتاج شبكة أو أسرارًا — إلا أداة معيار التصميم (أدناه) فهي في `ds/tools/` لأن المعيار نفسه (13.1) يضعها هناك.

## (أ) البوابات الحالية — كلها داخل `check-all`

| الأداة | الدور |
|---|---|
| `light-static-check.py` | بوابات ثابتة Light-only؛ قيم الهوية من `tools/baselines/identity.json` والمقارنة مقابل `origin/main` (تُغيَّر بـ`--base`) ومنع حذف المصدر القابل للتعديل. |
| `component-audit-check.py` | تدقيق بصري/تفاعلي يقوده الكتالوج لكل العائلات الـ14 ومتغيراتها على 360×780 RTL. |
| `product-context-check.py` | عقود واجهة C07–C12 على هاتف Light RTL. |
| `light-release-check.py` | مصفوفة الإصدار الخفيف للمعرض وعقود الحقول على 320/360/390/430؛ `--review-scope` يضيّقها إلى 360×780 RTL (وهو ما يشغّله `check-all`). |
| `mobile-experience-check.py` | فحوص تجربة الهاتف بما فيها شاشات الدخول الأربع (`--phase login`). |
| `link-check.py` | كل الروابط النسبية في `*.md` و`*.html` المتتبعة؛ يفشل عند رابط مكسور. |
| `light-calendar-check.py` | سلوك التقويم الحالي (ملخص ومهام) على الشجرة الحالية. |
| `light-data-check.py` | سلوك عائلة البيانات والرسوم الحالي (حالات مفقودة/سالبة، إفصاح الوحدة والفترة). |
| `component-consumption-contract-check.py` | عقود استهلاك كل عائلة (API الاستخدام من المضيف). |
| `integration-boundaries-check.py` | صفحات `previews/integration-boundaries/` (الطبقات/الحاويات/دورة الحياة). |
| `clone-lifecycle-check.py` | ضمانات استنساخ/إزالة العناصر دون تسريب مستمعات (تمهيد لعقود المرحلة 6). |
| `api-lifecycle-check.py` | بوابة العقد الموحد (المرحلة 6): init مرتين لا يضاعف المستمعات، و`update` (أو غيابه الموثق) يعمل بلا ازدواج، و`disconnect`/`destroy` يزيلان المستمعات — بلا أخطاء صفحة/كونسول، على ترميز أدنى منسوخ من example-usage لكل عائلة. |
| `numeric-geometry-check.py` | هندسة القراءات الرقمية وعلامات الحالة وأمان overflow عند 390px LTR. |
| `ui-system-showcase-check.py` | أسطح المعرض الثلاثة (`#app`/`#component-review`/`#state-lab`) وحالاتها الـ15. |
| `text-scale-check.py` | بوابة تكبير الخط (T4/N-D6): إعادة تدفق بلا قص ولا overflow عند 100/150/200% وأهداف لمس ≥ 48px على صفحات المختبر والعرض. |
| `screen-check.py` | بوابة عائلة screen (T3/N-D5): التمرير الداخلي فقط، لا overflow أفقي، آخر عنصر غير مغطى، محاكاة لوحة مفاتيح عبر visualViewport وهمي، حواف آمنة بمتغيرات قابلة للمحاكاة، update/destroy/init — عند 360 و320. |
| `lint` (عبر `npm run lint`) | بوابة ESLint (قاعدة `no-undef` على `components/` و`shared/`؛ الإعداد `eslint.config.mjs`): كل متغير مستخدم معرف أو عام للمتصفح — صفر أخطاء شرطًا (N-D16/الجولة الثالثة T1). |
| `preview-runtime-check.py` | صفر أخطاء JavaScript وموارد مفقودة عبر كل صفحات `previews/` و`components/*` (يتطلب `--base http://127.0.0.1:5000`؛ `check-all` يبدأ الخادم تلقائيًا). |
| `visual-regression-check.py` | بوابة D12/R-D12: التقاط 360×780 RTL Light لكل صفحة (بإعادة استخدام `visual-baseline-capture.py`) ومقارنة بكسل-بكسل مع مرجع يُولَّد من git ref (الافتراضي `v0.2.0`) داخل worktree مؤقت؛ نجاح الصفحة عند اختلاف ≤ 0.1% من البكسلات، والاستثناءات المسموحة في `baselines/visual-allowlist.json` (≤ 15% مع سبب وقرار). |

## تثبيت المتصفحات على جهاز جديد

الطريقة الرسمية المعتمدة (أي جهاز جديد):

```bash
uv sync
sh tools/setup-browsers.sh        # uv run playwright install --with-deps chromium webkit
```

- بوابة `static` وكل بوابات المتصفح (القديمة وds) تعمل بعدها مباشرة بلا أي إعداد يدوي: لا `source` لأي ملف، ولا متغيرات بيئة.
- إصدار Playwright مثبّت في `pyproject.tom` للمستودع، والتنزيلات في `~/.cache/ms-playwright/` (الافتراضي لكل نظام تشغيل).

### بيئة مقيدة (ساندبوكس بلا GPU أو بلا sudo) — حل بديل فقط

هذا القسم **حل بديل لبيئات خاصة** وليس متطلبًا؛ على جهاز عادي مثبّت بالطريقة الرسمية أعلاه لا يُستخدم إطلاقًا.

- مشكلة الساندبوكس: لا صلاحيات sudo، فلا تستطيع `--with-deps` تثبيت مكتبات النظام التي يحتاجها WebKit (libgtk-4 وlibgraphene و… إلخ)، ولا وحدة GPU.
- الحل (سكربت إعداد خارج المستودع على جهاز الساندبوكس): تنزيل الحزم عبر `apt-get download` بلا صلاحيات، استخراجها بـ`dpkg -x`، ونسخها إلى `sys/lib` داخل تثبيت WebKit نفسه (`~/.cache/ms-playwright/webkit-*/minibrowser-wpe/sys/lib/`) — الـwrapper الخاص بالتثبيت يضيف هذا المجلد إلى `LD_LIBRARY_PATH` من تلقاء نفسه. وملفات mesa (EGL vendor JSON ومشغّلات DRI) تُنسخ إلى `sys/egl_vendor` و`sys/lib/dri`.
- تشغيل WebKit بعدها **تلقائي في الأدوات**: جلسة المتصفح المشتركة (`tools/ds-gates/common.py` → `browser_session`) تجرّب الإطلاق العادي أولًا؛ إن فشل وفقط إن وُجدت مجلدات التراجع داخل تثبيت WebKit، تعيد المحاولة مرة واحدة بمتغيرات EGL البرمجية (`EGL_PLATFORM=surfaceless`، `LIBGL_ALWAYS_SOFTWARE=1`، …). لا تدخل يدوي في البيئة إطلاقًا، والأجهزة العادية لا تُلمس لأن الإطلاق العادي ينجح عندها من المحاولة الأولى.
- بوابة `ds-banned` تحظر أي مسار مطلق لجهاز (جذر `home`/`Users`/`tmp`) في الملفات المتتبعة تحت `ds/` و`tools/ds-gates/` و`.githooks/`، فتبقى الأدوات قابلة للتشغيل على أي جهاز.

**قائمة الحزم الحرفية التي احتاجها تثبيت WebKit في ساندبوكس Debian trixie (اكتملت بيئة 2026-11-25 — تنزّل بهذه الأسماء بأمر `apt-get download` واحد ثم `dpkg -x` إلى مجلد واحد ثم النسخ كما أعلاه):**

```
libgtk-4-1 libgraphene-1.0-0 libgstreamer-gl1.0-0 libgstreamer-plugins-base1.0-0
libgstreamer-plugins-bad1.0-0 libsoup-3.0-0 libmanette-0.2-0 libenchant-2-2
libsecret-1-0 libegl1 libegl-mesa0 libgles2 libgl1 libgl1-mesa-dri libglx-mesa0
libgudev-1.0-0 libhidapi-hidraw0 libevdev2 libnice10 libxkbcommon-x11-0 libxcb-xkb1
libgupnp-1.6-0 libgssdp-1.6-0 libgupnp-igd-1.6-0 libx264-164
```

- `libgstcodecparsers-1.0.so.0` يأتي من `libgstreamer-plugins-bad1.0-0` (لا حزمة باسمه)، وملفات mesa (EGL vendor JSON `50_mesa.json` ومشغّلات DRI بينها `swrast_dri.so` و`kms_swrast_dri.so`) من `libegl-mesa0` و`libgl1-mesa-dri`.
- إن أظهر Playwright فحص المكيفات «Missing libGLESv2.so.2» رغم نسخها إلى `sys/lib`: هذا فحص `ldconfig -p` النظامي لا يرى مكتبات داخل حزمة المتصفح — يتخطاه إعداد `apply_webkit_env` (يضبط `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`) والإطلاق الفعلي هو الحكم.

### مصادر الخطوط (أداة `ds/tools/generate-fonts.mjs`)

- تعمل بالشبكة عند أول تشغيل: تنزّل ملفات TTF/OFL من مستودع google/fonts الرسمي على commit مثبّت، وتتحقق من sha256 لكل ملف قبل استخدامه، في مجلد مؤقت (`npm run fonts` داخل `ds/`).
- بلا شبكة: وجّه `MDS_FONT_SOURCE_DIR` إلى مجلد يحوي الملفات نفسها (تُفحص بنفس البصمات).
- الخط المرجعي لاحتياطي المقاييس يُحل عبر `fc-match` (Arial → Liberation Sans على لينكس); على نظام بلا fontconfig وجّه `MDS_REFERENCE_FONT` إلى خط متوافق مقاييس مع Arial.

## (ب) أدوات البناء والتشغيل

| الأداة | الدور |
|---|---|
| `build-ui-system-showcase-standalone.py` | توليد `previews/ui-system-showcase/standalone.html`؛ وضع `--check` يتحقق أن الملف المولّد مطابق حرفيًا (بوابة داخل `check-all`). |
| `component-catalog-build.py` | اشتقاق جرد المكونات من الكتالوج؛ `--check` (بوابة داخل `check-all`). |
| `manifest-build.py` | بصمات sha256 لملفات التسليم في `MANIFEST.json`؛ `--check` (بوابة داخل `check-all`). |
| `build-package.mjs` | أداة بناء حزمة `@micro/ui` (Node): بلا وسائط تبني `dist/` من المصدر ESM حتميًا (esm/iife/css/assets/types) مع `dist/MANIFEST.json`؛ `--check` بوابة: بناء نظيف + كل مدخل موجود + صادرات ESM متحققة + استيراد Node بلا أثر جانبي + أنواع لكل مدخل. الأنواع في `tools/package/types/` (ملف لكل مدخل + `iife.d.ts`). |
| `package-install-check.mjs` | بوابة package-install (R3): `npm pack` + تثبيت في مشروع مؤقت + استيراد كل مدخل تحت Node بلا DOM + أهداف exports و`import.meta.resolve` + `tsc --noEmit` ضد الحزمة المثبتة + فحص متصفح Chromium (importmap وinit يدوي) + تثبيت من git يبني `dist/` عبر `prepare`. |
| `preview-server.py` | خادم المعاينة على المنفذ 5000؛ `check-all` يشغّله تلقائيًا للبوابات التي تحتاجه. |
| `visual-baseline-capture.py` | التقاط لقطات 360×780 RTL Light لكل صفحة؛ `--root` لتصوير شجرة أخرى (مثل worktree المرجع) و`--base-url` لخادم قائم — تُستخدمها بوابة D12 لتصوير المرجع والحالي بالأداة نفسها. |
| `browser_support.py` | وحدة مساعدة لخيارات إطلاق Chromium (تستوردها البوابات). |
| `extract-identity-baselines.py` | أداة لمرة واحدة موثقة: استخراج قيم الهوية المرجعية إلى `tools/baselines/identity.json`. |

## المشغّل الموحد

```bash
uv run python tools/check-all.py               # كل البوابات بما فيها البصري D12
uv run python tools/check-all.py --quick       # البوابات الثابتة وأدوات البناء فقط
uv run python tools/check-all.py --skip-visual # كل البوابات عدا البصري (تشخيص يدوي فقط)
```

- يبدأ خادم المعاينة تلقائيًا على المنفذ 5000 للبوابات التي تحتاجه ثم يوقفه.
- بوابة `package` تحتاج Node 20+ مع `npm install` مرة واحدة (esbuild أداة بناء وحيدة؛ بلا اعتماديات تشغيل).
- **البصري (D12/R-D12) يعمل في أي مكان:** المرجع يُولَّد آليًا من git ref (الافتراضي `v0.1.0`) داخل worktree مؤقت يُحذف دائمًا — لا صور مرجعية في المستودع ولا مسارات آلة (إصلاح F6). الاستثناءات المسموحة (concepts وصفحات C08 المتأثرة فقط) في `tools/baselines/visual-allowlist.json` مع السبب والقرار (R-D13).
- `tools/baselines/identity.json` بيانات مرجعية للبوابات الثابتة، وليس أداة.

## (ج) الأدوات المحذوفة في المرحلة 4 — السبب والتغطية البديلة

### مغطاة ببوابات (أ) (كانت تنجح لكن سلوكها مغطى)

| الأداة المحذوفة | التغطية البديلة |
|---|---|
| `calendar-contract-check.py`، `calendar-task-check.py` | `light-calendar-check.py` (سلوك التقويم الحالي) + `visual-regression-check.py` لصفحاته. |
| `chart-mobile-check.py`، `data-scale-state-check.py`، `unit-context-check.py` | `light-data-check.py` (سلوك البيانات/الرسوم/الوحدات) + D12. |
| `component-mobile-check.py` | `mobile-experience-check.py` + `component-audit-check.py`. |
| `composition-recipes-check.py` | `product-context-check.py` (عقود التراكيب) + D12 لصفحات `previews/compositions/`. |
| `mobile-capabilities-check.py` | `light-calendar/light-data` + `mobile-experience` + D12 لصفحات `previews/mobile-capabilities/`. |
| `numeric-chart-geometry-check.py`، `numeric-micro-consistency-check.py` | `numeric-geometry-check.py` + `light-release-check.py` (مصفوفة 320–430) + `component-audit-check.py`. |
| `product-content-check.py` | `product-context-check.py`. |
| `standalone-checkout-check.py` | `build-ui-system-showcase-standalone.py --check` (تطابق حرفي) + D12 الذي يلتقط `standalone.html` فعليًا. |

### متقادمة (فشلت على الشجرة الحالية لسبب في الأداة لا في المصدر) — أُزيلت مع تسجيل الملاحظة في `docs/DECISIONS.md`

| الأداة المحذوفة | السبب |
|---|---|
| `concepts-check.py` | تتطلب `--chromium` مسارًا صريحًا (نمط استدعاء قديم قبل إدارة Playwright عبر uv). صفحات `previews/concepts/` مغطاة بـD12. |
| `clean-mobile-preview-check.py` | 70/72 تنجح؛ حالتا فشل تعتمدان بنية DOM قديمة للمعرض (`data-view`/`.sc-section`/`#sc-ocal-root`). التغطية الحالية: `component-audit-check` (كل العائلات في `#component-review`) و`mobile-experience-check`. أُرجئت الحالتان في `docs/DECISIONS.md`. |
| `numeric-field-controls-check.py` | محدد قديم (`.m-field__control`/ترتيب Tab لعناصر الخطوة) لم يعد يطابق DOM الحقول الحالي. عقود الحقول مغطاة بـ`light-release-check.py` و`component-audit-check.py`. أُرجئت ملاحظة التركيز في `docs/DECISIONS.md`. |
| `readable-acceptance-check.py`، `readable-source-check.py`، `shared-actions-check.py` | محددات لم تعد موجودة في الصفحات الحالية (`#acceptance-case`، `#reading-options > summary`). صفحات القراءة مغطاة بـD12 و`light-data-check.py`. |

### تاريخية بحتة (مراجع محذوفة أو جولات منتهية)

`assistant-actions-check.py`، `build-chart-proposal-review.py`، `build-components-package.py`، `split-components-package.py`، `assemble-components-package.py`، `chart-proposal-check.py`، `complete-repair-chart-check.py`، `complete-repair-lifecycle-check.py`، `complete-repair-mobile-check.py`، `evidence-repair-check.py`، `light-evidence-capture.py`، `owner-remaining-check.py`، `owner-stage2-check.py`، `professional-remediation-check.py`، `professional-ui-repair-check.py`، `product-refinement-check.py`، `ui-release-check.py`، `ui-system-showcase-repair-check.py`، `ux-continuation-phase3-check.py`، `visual-closure-check.py` — كلها تفحص مسارات محذوفة (`docs/audits`، `docs/proposals`، `reviews/`، `handoff/`، `deliverables/`، `docs/replit`، `_audit-resources`، `previews/chart-proposal`) أو جولات إصلاح تاريخية بمرجع `--source-ref`، وحزمة النقل القديمة حل محلها `manifest-build.py`.

## حدود الأدلة

كل البوابات تستخدم Chromium/Playwright على سطح المكتب. لا تعني نجاحها اختبار Android أو iOS أو WebKit/Safari أو اللمس الحقيقي أو قارئات الشاشة أو native zoom (انظر «ما لا يُختبر آليًا» في `docs/TESTING.md`).

## (د) أداة معيار التصميم — `ds/tools/design-standard-check.py`

أداة الجزء 13 من `DESIGN-STANDARD-4.0.md` (خطة التطبيق A12). مكانها `ds/tools/` لأن المعيار (13.1) يضعها هناك، وهي **مبنية على نمط بوابات `tools/ds-gates/` نفسه** (عقد `common.py`: سطر PASS/FAIL لكل فحص، والمحركان Chromium وWebKit، و`--target`، و`--prove` على شواهد bad/clean في `tools/ds-gates/fixtures/design-standard-check/`) — لكنها **فوق البوابات لا داخلها**: لا تدخل في `check-all` بعد، بل تُشغَّل وحدها حتى تخضرّ (تُربط حينها في مصفوفة القبول).

- **خريطة الجزء 13 كاملة (الفحوص 1 إلى 43):** `--list` يطبعها. كل فحص إما منفَّذ في الأداة، أو مرتبط ببوابة قائمة تغطيه (تتحقق الأداة من وجودها)، أو ملك مرحلة أخرى في الخطة (A4/A10/A13/A14 — موثق)، أو غير منطبق بسبب مكتوب.
- **وضعان:** المختبر (الافتراضي: `previews/ds-lab/standalone.html` بعرضيه، 360/320 بخط 100% و200%، والتابلت 744/1024) والمحاكاة بالدور (`--mode sim`: تدخل كل دور من شاشة الأدوار وتمشي شاشاته — دوران 13.1 — لتشغّلها الوكيل الثالث على `ds/sim/dist`).
- **الأوامر:** `uv run python ds/tools/design-standard-check.py` (المختبر، المحركان) · `--mode sim --roles owner,driver` · `--engine webkit` · `--widths 744,1024` · `--screens orders,movements` · `--out report.json` · `--prove`.
- **لا تكرر بوابة قائمة:** ما تغطيه بوابة (المبالغ، المدد، الأسماء، التركيز…) ترتبط الأداة به ولا تعيد فحصه؛ الجديد فيها الفحوص 33 إلى 40 وكل فحص بلا غطاء (h1 واحد، الرجوع الواحد، تلاصق الأسطح، المحاذاة، العزل، القوائم الأفقية، سطر الحالة، خصائص left/right، الظلال والطبقات…).
