# Library fix: the one order for all five agents

Approved by the owner 2027-01-02. Base: `main` at `72eab39bf` or later.
You are one agent. Read sections 1 to 6, then **only your own part of section 7**.

## 1. Goal
The owner opens the library gallery, on a computer or a phone, and sees every component exactly as approved: shape, size, order of content, motion and **function**. Then he sees the approved screens, built from those same components. Nothing old, empty or technical is visible.
He reviews once, at the end. He should not find what we could have found.

**Which source wins**, highest first:
1. The owner's latest statement: `PROBLEMS-CONFIRMED-2027-01-02.md`, then `AUDIT-2-CHECK.md`, then `OWNER-NOTES-LIBRARY-2027-01-01.md`.
2. The newest approved package under `docs/design-system/` (newer round beats older).
3. The simulator on `main`, where the owner has approved what he saw there.
4. The audit cards in `library-audit/agent-N-round2.md`. They describe; they do not decide. Known errors in them are listed in `AUDIT-2-CHECK.md`.
Texts: column 3 (approved) of `docs/design-system/ui-texts/MICRO-UI-TEXTS-2026-12-31.md`. Column 2 is the OLD text. Two agents read it backwards.

## 2. Who owns what
Each component has one owner. Nobody edits a component owned by someone else, even for one line.

| Agent | Components in `ds/src/components` |
|---|---|
| 1 | Ask* (all), VoiceInput, MicroLogo, MicroLogoFirst, `lib/micro-logo`, StartCard, StartArt, StepList, GoogleSignInSlot, Disclosure |
| 2 | ListingCard, ListingHeader, ListingStatusBadge, PlaceLine, SellerLine, ResultLine, Gallery, ContactBar, SearchFilters, FilterChips, ChoiceGrid, PriceTierBuilder, PriceTierTable, QuantityStepper, PhotoUploader, PhotoCrop, GuestShell, SupplierHeader, LockedDetails |
| 3 | Money, MoneyQuad, AmountField, AmountKeypad, AmountVisibilityToggle, Tile, HeroSurface, Metric, MovementRow, MovementTypeControl, TransferRow, BalanceRow, LineItemRow, Statement, PaymentProgress, NeedsYou, BeforeAfter, FundPicker, FundCard, DebtCard, DebtSummary, LedgerRow, InsightCard, Chart* (all) |
| 4 | ContextBar, PageHeader, PageSearch, SearchField, TabBar, SidePanel, ProjectSwitcher, Notification* (all), OrderRow, OrderCard, AgendaList, MonthGrid, WeekStrip, DayTimeline, DateLine, DateQuickChips, DatePicker, PeriodSwitcher, SlotPicker, TimePicker, DurationPicker, Sheet, ConfirmSheet, ObjectSheet |
| 5 | Button, IconButton, ActionBar, QuickActions, TextField, TextArea, NameField, PartyPicker, Checkbox, Radio, Toggle, Switch, SegmentedControl, ObjectRow, ObjectCard, KeyValueList, DataTable, ActivityLog, LinkedObjects, EntityMark, SlideName, StatusBadge, Surface, Well, Section, Skeleton, EmptyState, ErrorState, InlineBanner, Toast, SaveState, PermissionNotice, NextActionCard, ToolRow, DecisionCard, MetricSmall, AdminFrame, SplitView, RecordTable (new), ReviewCard, ReviewQueueItem, ReportItem, ReportSheet |

- Ownership includes the component's code, styles, tests, README, lab samples and its file in the gallery (section 3).
- **Deferred, nobody touches:** DriverCard, DriverApprovalCard, DriverApprovalStatus, RouteLine, StatusTrack, RatingStars, SlideToConfirm.
- **Shared files** (`ar.ts`, `ar-domains.ts`, `tokens.json`, `config.json`, `index.ts`, `ds/lab/src/App.tsx`, shared lab domain files): change only the lines that belong to your components, never reformat, push at once.
- **The simulator (`ds/sim`) is not part of this order.** Touch it only when your library change stops it from compiling or breaks its test, with the smallest edit, and name that edit in your report.
- Defect in someone else's component: write it in your log under «لغيري» with the owner's number, file and line. Do not fix it.

## 3. The gallery file: how five agents avoid one file
Today everything is in `ds/lab/src/component-gallery.tsx`. Agent 4 splits it first (task 4.1). After that, each agent edits only:

| Agent | Gallery file | Screens file |
|---|---|---|
| 1 | `ds/lab/src/gallery/ask.ts` | `ds/lab/src/screens/ask/*.tsx` |
| 2 | `ds/lab/src/gallery/market.ts` | `ds/lab/src/screens/market/*.tsx` |
| 3 | `ds/lab/src/gallery/money.ts` | `ds/lab/src/screens/money/*.tsx` |
| 4 | `ds/lab/src/gallery/navigation.ts` | `ds/lab/src/screens/navigation/*.tsx` |
| 5 | `ds/lab/src/gallery/basics.ts` | `ds/lab/src/screens/basics/*.tsx` |

Agents 1, 2, 3 and 5: until the commit `lab(gallery): split per area` is on `main`, do not open `component-gallery.tsx`. Work on your components and samples. Check for that commit whenever you push.

## 4. Order of work
**A. Components.** Your numbers in section 7, in the order written. One number, or one component, per push.
**B. Your area in the gallery.** For every component you own: the approved look is first, and every approved type is visible without opening anything (Button: primary, secondary, text, danger, small, loading, disabled). States and long cases open on tap. Mark old samples `قديم` so the existing rule hides them; do not delete them. No sample says anything technical to the reader. Sample names, products and amounts follow one believable story; never a driver or delivery.
**C. Screens.** Only after your A and B are on `main`. Each screen is one file, built **only** from library components, at 360×780, with its real behaviour in local state: what opens, opens; what filters, filters; what moves, moves. No hand-drawn copy of a component. If a screen needs a component that another agent owns, use it as it is on `main`. If it is not ready yet, leave that screen for last. If a screen needs something that does not exist in the library at all, do not draw it: report it under «ينتظر المالك».
**D. Second look.** When you finish, open your whole area at 360 and on a computer, compare each entry with its approved picture as if someone else built it, and fix what you see.

## 5. When a number is finished
All five, or it stays open:
1. The approved reference is named (file, and picture or state).
2. Measured in the built lab, not read from code: size, position, font, colour, order. Same width and same data as the reference.
3. It works by touch, where it has a function.
4. A test fails before the fix and passes after it, where the thing can be tested.
5. Pictures: `docs/plans/design-system-batch2/library-fix/agent-N/<number>-{reference,before,after}.png`, all 360 wide. **Leave this folder untracked: never commit it to `main`.** The save script uploads it to your save branch, and the coordinator reads it there.

You write «رُفع» with the commit. Only the coordinator closes a number, after opening `main` himself. He may return it to you with a reason.

## 6. If you find a problem
| Case | Do |
|---|---|
| Clear defect in your own component, the right answer is approved | Fix it in its own push. Report under «أصلحته زيادة» |
| The problem no longer exists on `main` | Show it with a measurement, change nothing, report it |
| Two approved sources disagree | Follow the order in section 1, and say so |
| Shape, taste or wording with no approved answer | Change nothing. Report under «ينتظر المالك»: the problem, two options, your recommendation |
| A check was already red before you | Confirm on a clean `main`, write its name, continue |
| Three attempts failed | Stop that number only, write what you tried, continue |
A question never stops the work. Only a failed save or push does.

Checks before every push: `AGENT-RULES.md`. Both engines, 320 and 360, 100% and 200% font, for a changed component. Push each finished piece alone, right away.

## 7. Tasks
The full description of each number, with who found it, is in `PROBLEMS-CONFIRMED-2027-01-02.md`. Here is what must be true at the end.

### Agent 1: Ask Micro, logo, voice, start
Cards: `agent-1-round2.md`. Packages: `micro-r6`, `micro-ask-2`, `micro-r8/1/1-answers`, `micro-r8/2/2-questions`, `micro-r8/2/3-not-understood`, `micro-r8/3/3-open-question`, `micro-final/2-start`, `micro-r7/4`.

| # | True at the end |
|---|---|
| 52, 53 | While recording, the Micro logo itself becomes the waves, as in micro-r6. Every stage is shown and can be played: idle, holding, listening, slide to cancel, locked, sending, permission refused, error. Long press is 420 |
| 51 | All 13 logo motions are shown, each with its plain Arabic name, and each plays when pressed. Durations measured against micro-r6. Reduced motion shows the still logo |
| 75 (Ask button) | AskButton plays its approved motion on press |
| 54 | The empty chat is shown as in the simulator: logo and «كيف أساعدك اليوم؟», with its header |
| 55 | Every answer type approved in `micro-ask-2` (1, 2 and 3) is visible |
| 58, 59 | Questions in simple فصحى, from the approved text. «كيف حُسب؟» everywhere, including `ar.ts:64` |
| 81 (AskPanel) | No custom number pad inside Ask (`AskPanel.tsx:945`): the phone's own number keyboard |
| 82 | Start and role drawings exist once, in StartArt, exported from the library. The lab uses that copy |
| 50 | Screens: all approved start screens (J01 to J16, without Google, guest entry), then Ask: empty, a conversation, recording, not understood, limit reached, previous chats, all questions |

### Agent 2: market and photos
Cards: `agent-2-round2.md`. Packages: `micro-r3-2/3-market`, `design-kit/13-market`, `micro-r7/3/11-ads`, `design-kit/10-help-photo-install`, and `docs/references/micro-market/`.

| # | True at the end |
|---|---|
| 39 | The approved market card is first: price first. Large and small forms |
| 40 | Market sections use the market drawings, in the approved order and size, like the quick actions. Expense icons are a separate entry with its own name |
| 41, 83 | Price tiers are the approved quantity and price cards. The unit in the heading is the real unit, never a fixed «للعبوة» (`ar.ts:553`) |
| 42 | Crop uses a real-looking photo (no person's face, no brand), a fixed frame, the whole photo reachable, and only the approved buttons |
| 44 | Listing photos: dots and save on the photo, shown first |
| 43, 45, 46 | Filter page titled «تصفية النتائج» with market examples. Result line with count, sort and «امسح الكل». The market row («كل الأردن» and its buttons) is its own entry, built with ToolRow as it is |
| 84, 48 | Supplier block in listing detail: name, then «موثّق · 6 إعلانات أخرى». ListingStatusBadge stays and loses the word «قديم» |
| 47 | Wrong sample amounts fixed: 8.500 and 17.000, not 8,500.000 and 17,000.000 |
| 49 | Call and WhatsApp label size, filter chip motion, and the price on one line in the small card, as approved |
| 75, 81 (QuantityStepper) | Shown in place, inside its sheet. Typing a quantity uses the phone's number keyboard (`QuantityStepper.tsx:268`) |
| 57 | Guest screen in its latest approved form. Prices are visible to the guest (decision 41) |
| 4 | Screens: market home, all sections, one section with results, filters, no results, listing detail, my listings, add listing with photos, crop and tiers, guest market |

### Agent 3: money and charts
Cards: `agent-3-round2.md`. Packages: `micro-r7/2`, `micro-r3-1/2-money-tiles`, `micro-r3-2/2-finance-week`, `micro-r3-2/4-edit-movement`, `micro-r3-2/5-funds`, `micro-final/4-dashboard`, `money/MICRO-MONEY-3.0.md`. Money colours: decision 85. Oldest on the left in every chart.

| # | True at the end |
|---|---|
| 30 | The approved dashboard is visible, with its colours and «قادمة ومتأخرة وبانتظار الدفع ومكتملة» |
| 31 | Choosing the fund in a transfer: two buttons side by side, «نقد» and «حساب», each with its balance. Two funds only, in every sample |
| 32 | The custom amount keypad leaves the gallery. Typing an amount is shown with AmountField. Do not delete AmountKeypad: the simulator still uses it |
| 33 | No «المحفظة», no «درج النقد» |
| 34 | ChartRanked shows best-selling products, not customers |
| 35, 36 | Income statement and sale line as in the simulator: statement rows without a table; a line you press, edited in a sheet |
| 37 | MoneyQuad with a negative fund. The edit-movement and cancel-movement sheets are visible |
| 38 | Button «سجّل التحصيل» (`micro-r7/2/05-needs-you/states/N01.html`) |
| 86 (AmountField) | The line that shows the typed number under the field has a sample |
| 92 | Apply the ChartLine part of `docs/design-system/micro-admin/C/components/rebased-734ea7234.patch` (`git apply --include='ds/src/components/ChartLine/*'`). Then, in ChartLine **and** ChartBars: a count is written without «د», through an optional prop named from glossary 23.18; the touch badge stays inside the screen at both ends. Remove «قديم» from ChartLine |
| 79 | Archive without deleting: move ChartCompare, DebtSummary, LedgerRow and LockedDetails to `ds/archive/components/`, out of the build, the exports, the tests and the lab, with a README naming each replacement. LockedDetails belongs to agent 2: this move is the one exception. InsightCard, DecisionCard, DebtCard, FundCard, OrderCard, NotificationCenter and SupplierHeader are still used by the simulator: hide them from the gallery, do not move them. ChartCard and ChartLine stay |
| 70 (gate) | A gate `ds-words` that fails on an old word in `ds/src` and `ds/lab/src`. The list comes from columns 2 and 3 of the text file, matched as whole phrases; a word that is also approved somewhere is not in the list. Push it last, when everyone's words are clean; before that, give each agent's leftovers in your log |
| 4 | Screens: finance, week and month, money review, transfer, sale, collection, expense, movement detail with edit and cancel, dashboard, income statement, balance match |

### Agent 4: gallery frame, navigation, time
Cards: `agent-4-round2.md`. Packages: `micro-r7/3/10-search`, `design-kit/12-search`, `micro-r4`, `micro-r5/2-notifications-search`, `micro-r7/1`, `micro-final/3-panel`, `micro-r3-2/1-orders`, `design-kit/6-orders`, `micro-r8/3/5-wipe`, `micro-r8/3/7-tab-bar`, `micro-r8/1/4-new-project`, `micro-r8/2/5-settings`, `micro-r8/2/6-time`, `MAIN-SCREENS-1.1.md`.

**Do 4.1 and 4.2 before anything else: four agents are waiting for them.**

| # | True at the end |
|---|---|
| 4.1 | `GROUPS`, `LEFT_OUT` and `LOOK` move out of `component-gallery.tsx` into the five files of section 3, plus `index.ts` that merges them. Ids follow the owner table in section 2; compose and shared entries go to the area they show. An id in two files fails a test. What is visible does not change. Commit name exactly: `lab(gallery): split per area` |
| 4.2, 1 | On a computer: the list of components at the side, and one phone beside it showing the chosen entry. The phone is an iframe 360×780 of the same file (`?view=gallery` with the entry), so width conditions, `100vw`, fixed bars, sheets and `matchMedia` behave as on a real phone. Do not imitate a phone with a 360 wide box: about 20 styles in `ds/src` read the window. On a phone: no frame, full width. Admin entries (admin-frame, split-view, record-table) get a laptop frame instead. It must work from `file://` and from the raw.githack link |
| 4.3, 4 | A group «الشاشات» that collects the files in `ds/lab/src/screens/`. Hidden while empty. Opening a screen fills the phone. Adding a screen needs no edit in a shared file |
| 5 | `manage-operations`, `manage-compose`, `manage-options`, `finance-compose`, `orders-compose`, `market-compose`, `review-compose` are out of the gallery. Code stays |
| 6 | No empty card, no headings stuck together, no technical words |
| 4.4 | `ds-gallery.py` fails when: an entry overflows the phone at 360, a block marked `قديم` is visible, an entry is empty. Prove it fails on the old gallery |
| 19, 20, 26 | The top bar shows the page-name box that grows in its place and becomes the search of that same page, with real results, no results, and «بحثت عنه». No wrong side menu. The page does not shift sideways after typing |
| 21, 85 | Page header: arrow and title. No «عملية جديدة». Section header 56 |
| 22, 74 | Calendar: the approved squares first. Week strip in the approved colour. Folding to a week works by touch |
| 23 | One bell: NotificationsBell |
| 24 | Side panel alone as its own entry: radius 24, no border, words from `micro-r3-1/1-words/MICRO-WORDS-1.0.md:55-59`. The simulator is right; `ar.ts:1194`, `1202`, `1205` are old |
| 25 | Account pages include «الأجهزة» and «مسح البيانات» |
| 27, 72, 73 | Choice sheets are always white, also above a form (`Sheet.css:499-501`). «تاريخ آخر» white, circles stay, no overflow. Duration, date and day list: approved first |
| 28 | Tab «مشروعي الآن» |
| 29 | Order detail is a full page with a back arrow |
| 86 (ProjectSwitcher) | Has an approved sample |
| 4 | Screens: «مشروعي الآن», orders as calendar and as list, order detail, page search, side panel, account pages, notifications, new project, wipe data |

### Agent 5: basics and admin
Cards: `agent-5-round2.md`. Packages: `micro-final/1-toggle`, `micro-r7/1/06-rows`, `MAIN-SCREENS-1.1.md`, `micro-admin`.

| # | True at the end |
|---|---|
| 7, 8 | Quick actions are equal tiles again. Cause: `QuickActions.css:280` has an invalid `max(…, max-content)`; use `width: calc(…)` with `min-width: max-content`. The eight approved actions of the simulator, in a row that scrolls. No «المزيد» |
| 75 (IconButton) | Every approved icon button is shown, with the approved back arrow |
| 11 | Name on the right, value on the left, first |
| 12 | EntityMark: all approved sizes, photo, verified mark, camera mark |
| 13 | Toast as in the simulator: 72 high, 5 seconds, «تراجع», and the form with two buttons «تراجع» and «عرض» |
| 14 | NameField with suggestions. Correct Arabic plural: no «1 اقتراحات» |
| 9, 15 | DataTable, ActivityLog, LinkedObjects leave the gallery. Code stays. SlotPicker is agent 4's: he hides it |
| 16, 17, 18 | NextActionCard example from «يتطلب إجراءً». Old and wrong texts fixed, including `mb5.tsx:59` and `:64` |
| 86 (InlineBanner) | The waiting colour has a sample |
| 80 | Install `micro-admin/B` following its notes in `APPROVAL.md` (RecordTable and the MetricSmall options; `variant`, not `kind`). Then the SegmentedControl part of `C/components/rebased-734ea7234.patch` (`git apply --include='ds/src/components/SegmentedControl/*'`). Agent 3 does not edit MetricSmall |
| 10 | AdminFrame example is listing review, with the approved search field from `micro-admin/A`. No delivery bookings |
| 56, 4 | Screens: help, install the app, first day, settings, my products. Admin: one example of the frame with the review queue and one with RecordTable. The full admin pages are not built here |

### Everyone
| # | True at the end |
|---|---|
| 2, 3 | Step B of section 4, for your area |
| 70 | No old word in your components or samples. Check against column 2 of the text file |
