# نطاق مراجعة المكتبة: الدفعات 3 و4 و5 (31/12/2026)

للمراجع المستقل. هذا الملف يحدد ما يُراجع، وما لا يُراجع، وأين الشكل المعتمد لكل مكوّن. **إن اختلف المختبر عن المعتمد، فالمعتمد هو الصحيح:** اكتب الفرق كنقص في المكوّن أو عيب في المختبر، ولا تقترح شكلاً ثالثاً.
المسارات داخل `docs/design-system/`. «—» = لا تصميم خاص به: احكم عليه بالمعيار `DESIGN-STANDARD-4.0.md`.

## 0. كيف تعرف الشكل الصحيح
لا تحكم من المختبر وحده: كثير من عيناته أقدم من المعتمد. لكل مكوّن في الأقسام 3 إلى 5:
1. افتح صور المعتمد في مجلده (`images/` أو `screens/`). هي الشكل الصحيح.
2. اقرأ كود المكوّن في `ds/src/components`، ثم عينته في المختبر.
3. اكتب حالته: **مطابق**، أو **المكوّن ناقص**، أو **المكوّن صحيح والعينة قديمة**، أو **لم يُركَّب بعد**. ثم راجع المعتمد نفسه.

**معتمد ولم يُركَّب بعد. راجعه من ملفات حزمته، لا من `ds/src`:**
| ماذا | أين |
|---|---|
| `AskAnswer`: مصدر النصيحة فوق النص | `micro-r8/3/3-open-question` |
| `TabBar` على الخط الكبير | `micro-r8/3/7-tab-bar`. يغلق ملاحظتك 4 في الدفعة 2 إن كان كافياً |
| `AdminFrame`، `SplitView` (جديدان) | `micro-admin/A/components`. راجعهما في الدفعة 5 |
| تعديلات `ActionBar`، `BeforeAfter`، `ConfirmSheet`، `DatePicker`، `Gallery`، `ObjectRow`، `ReviewQueueItem`، `SearchField`، `Sheet`، `TextArea` | `micro-admin/A/components` |
| تسعة أشكال في المحاكاة وليست في المكتبة (القائمة الجانبية، وأرقام مشروعك، وتفاصيل الإعلان…) | `coordinator/AUDIT-APPROVED.md`، القسم 1 |
| `HeroSurface`: خطان ودخل وخرج (`trend` و`split`) | `design-kit/4-dashboard`، والشرح `micro-final/4-dashboard/MICRO-DASHBOARD-2.0.md` |
| `ChartBars`: الأسبوع السابق والمحور (`previous` و`axis`) | نفسه |
| `Surface`: استدارة `xl`، و`ObjectRow`: أيقونة في دائرة ملونة بثلاث نغمات | `design-kit/3-panel`، والشرح `micro-final/3-panel/MICRO-PANEL-2.0.md`، قسم «المكوّنات» |
| سطر عدد النتائج مع الترتيب، وحالة «لا نتائج» | `micro-r7/3/10-search` |
| سطر اليوم الهادئ («لا طلبات اليوم») | `micro-r7/2/07-today-tomorrow` |
| 177 نصاً | `ui-texts/MICRO-UI-TEXTS-2026-12-31.md` |

`micro-r8/3/8-quick-filters` ملغى: لا يُراجع ولا يُركَّب.

هذه القائمة من مقارنة ملفات كل حزم التصميم المعتمدة (`design-kit`، و`micro-final`، و`micro-r3` إلى `micro-r8`، و`micro-admin/A`) بكود المكتبة: الخيارات والأنماط والرموز. **لم تُقارَن الحركة ولا السلوك آلياً.** إن وجدت معتمداً آخر لم يُركَّب، في أي مكوّن، فحالته «لم يُركَّب بعد»: راجعه من صوره وأضفه إلى قائمة في آخر تقريرك.

**مثال على عينة قديمة، «اسأل مايكرو»:** مكوّنات `micro-r8/1` و`micro-r8/2` مركّبة في المكتبة. لكن عينات `ask-panel` و`ask-panel-options` في المختبر برأس قديم («المالية · ورشة الياسمين · مالك»). الصحيح: اسم المشروع، وتحته «من: …»، والشعار بجانب الجملة لا فوقها. انظر `micro-r8/1/1-answers/images/201.png`.

## 1. لا تراجعها إطلاقاً (13)
| المكوّن | السبب |
|---|---|
| `DebtCard` | قديم، بديله `BalanceRow` |
| `FundCard` | قديم، بديله `MoneyQuad`، و`Tile` في «الصناديق» |
| `OrderCard` | قديم، بديله `OrderRow` |
| `NotificationCenter` | قديم، بديله `NotificationsPage` |
| `SupplierHeader` | قديم، بديله صف المورد في `micro-r3-2/3-market/screens/S13.webp` |
| `LockedDetails` | ملغى: الزائر يرى السعر |
| `DriverCard`، `DriverApprovalCard`، `DriverApprovalStatus`، `RouteLine`، `StatusTrack`، `RatingStars`، `SlideToConfirm` | التوصيل والسائق مؤجلان |

ولا تراجع أيضاً: `FilterChips` بنمط `cells` أو `links`، و`ListingCard` بصف المورد، و`ContactBar pair="links"`، و`AgendaList headerFormat="legacy"`، و`ContextBar` بلا مربع بحث، ولا حالات السائق في أي مكوّن مشترك.

**أقسام المختبر التي تتجاوزها:** كل قسم ينتهي اسمه بـ`-compose`، و`m09-detail`، و`filter-cells`، و`fund-card`، و`debt-card`، و`order-card`، و`notification-center`، و`supplier-header`، و`locked-details`، و`listing-card` (المعتمد في `market-card`)، وأقسام السائق.

## 2. سطر واحد فقط لكل منها (10)
مبنية ولا تستعملها شاشة معتمدة. السؤال الوحيد: هل يحتاجها التطبيق، ولماذا؟ لا تفصيل ولا صور.
`ChartCard`، `ChartCompare`، `ChartLine`، `DebtSummary`، `LedgerRow`، `LinkedObjects`، `ListingStatusBadge`، `PermissionNotice`، `InsightCard`، `DayTimeline`

## 3. الدفعة 3 (36)
| المكوّن | المعتمد |
|---|---|
| `Surface`، `Well`، `Section` | — |
| `HeroSurface` | `design-kit/5-money-tiles`، وبطاقة `design-kit/4-dashboard` |
| `Disclosure` | بطاقة الأسئلة في `design-kit/10-help-photo-install` |
| `Sheet` | `micro-r7/1/12-sheet-or-page` |
| `Tile` | `micro-r3-2/5-funds`، و`micro-r7/3/14-delivery` لشكل المربعين فقط |
| `StartCard`، `StartArt` | `design-kit/2-start`، و`micro-r8/1/4-new-project` |
| `StepList` | `design-kit/2-start`، و`micro-r8/3/5-wipe`، وخطوات `design-kit/10-help-photo-install` |
| `MicroLogo`، `MicroLogoFirst` | `micro-r6`، و`micro-r7/4/01-logo-first` |
| `Money`، `Metric`، `MetricSmall`، `KeyValueList`، `StatusBadge`، `EntityMark`، `ActivityLog`، `ObjectCard`، `ObjectSheet` | — |
| `DataTable` | —، ومعه سؤال: هل يغني عن `RecordTable` القادم للوحة الإدارة؟ |
| `SlideName`، `ObjectRow` | `micro-r7/1/06-rows` |
| `BeforeAfter` | `design-kit/8-edit-movement` |
| `Gallery` | `design-kit/13-market`، تفاصيل الإعلان |
| `Toast`، `InlineBanner`، `ErrorState`، `Skeleton`، `SaveState` | — |
| `EmptyState` | `micro-r8/1/4-new-project` |
| `NotificationBanner`، `NotificationRow`، `NotificationsPage` | `design-kit/11-notifications`، و`micro-r5/2-notifications-search` |
| `NeedsYou` | `micro-r7/2/05-needs-you` |

ومعها `SidePanel`: راجعته في الدفعة 2 إطاراً. المحتوى المعتمد في `design-kit/3-panel` و`micro-r7/1/13-side-menu`، وليس في المكتبة. اكتب ما يلزم ليدخلها: خيار في مكوّن موجود، أم مكوّن جديد.

## 4. الدفعة 4 (18)
| المكوّن | المعتمد |
|---|---|
| `MoneyQuad` | `micro-r7/2/08-your-money` |
| `BalanceRow`، `MovementRow`، `TransferRow` | `micro-r7/1/06-rows` |
| `PaymentProgress`، `Statement`، `NextActionCard` | — |
| `ChartBalance` | `micro-r7/2/09-week-and-month` |
| `ChartQuad` | `micro-r5/1-components`، وألوانه من `micro-r7/2/chart-quad-colors` |
| `ChartRing`، `ChartTanks` | `micro-r5/1-components` |
| `ChartBars`، `ChartStacked`، `ChartRanked` | `micro-r8/1/1-answers`، و`design-kit/4-dashboard` |
| `OrderRow` | `micro-r7/2/07-today-tomorrow` |
| `AgendaList`، `MonthGrid`، `WeekStrip` | `design-kit/6-orders`، و`micro-r7/2/09-week-and-month` |

`design-kit/4-dashboard-quad` شكل ملغى، لا ترجع إليه.

## 5. الدفعة 5 (19)
| المكوّن | المعتمد |
|---|---|
| `ListingCard` | `micro-r7/3/11-ads` |
| `PriceTierTable` | `design-kit/13-market`، تفاصيل الإعلان |
| `ReviewQueueItem` | `micro-admin/A` |
| `ReportItem`، `ReportSheet`، `DecisionCard` | — |
| `AskAnswer`، `AskComputedResult`، `AskReplies`، `AskTrial` | `micro-r8/1/1-answers`، و`micro-r8/3/3-open-question` |
| `AskConsent`، `AskLimit` | `micro-r8/2/3-not-understood` |
| `AskPanel`، `AskContextChip` | `ask-chat`، و`micro-r8/2/2-questions` |
| `AskDraftCard`، `AskNavResult`، `AskThinking`، `AskUserMessage`، `AskAboutThis` | `ask-chat` |

ومعها `VoiceInput` المؤجل من الدفعة 2. ثم النواقص والحكم النهائي.

## 6. قواعد لكل الدفعات
- الأشكال المعتمدة الناقصة من المكتبة معروفة: `coordinator/AUDIT-APPROVED.md`، القسم 1. لا تكتشفها من جديد. أكمل عليها فقط إن وجدت غيرها.
- الكلمات محسومة: `ui-texts/MICRO-UI-TEXTS-2026-12-31.md`. راجع الاتساع لا الكلمة.
- الشكل المعتمد يُنتقد إن كان يضر المستخدم: اكتبه تحت عنوان «اقتراح يخالف المعتمد»، بسببه وبديله، ولا تخلطه بالأخطاء.
- لا تُعد أخطاء الدفعتين 1 و2.
