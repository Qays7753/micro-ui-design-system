# Library Fix Round (coordinator, 2026-12-31)

Binding for all five agents. Supersedes `ROUND-LIB.md`, `ROUND-COMPONENTS.md`, `LIBRARY-WORK.md` and every earlier ownership table. Text in «» is literal Arabic: never translate, shorten or re-word it.

## 1. Goal
Micro is an Arabic, RTL-first phone app for small-business owners in Jordan, many of them older and reading at large font sizes. `ds/` is its component library. `ds/sim` is a simulator of the app.

The owner's order of work:
1. **Now: every component correct and complete.**
2. Next: page composition, back in the simulator.
3. Then: install the library in the real app.

An independent review found the library not ready to install. This round closes every finding.

**Two sources of truth, never mixed:**
- The **library** defines what a component looks like.
- The **simulator** defines where it sits: section order, spacing, the top bar. The owner tuned this by hand many times. When a component replaces a hand-drawn part, the page's order and spacing stay the same. Measure each section's position and height before and after, at 360 and 100% font. Fix any difference this file did not ask for.

## 2. Owner decisions
| # | Decision |
|---|---|
| D1 | Contact buttons: «اتصل» always right, «واتساب» always left, both filled, no underline. When the supplier has a preference, one line above them: «يفضّل المورد واتساب» or «يفضّل المورد الاتصال». Positions never swap |
| D2 | Amends decision 85. Arrow = money that actually moved. Hand = money still owed or due: `hand-arrow-down` for «لك», `hand-arrow-up` for «عليك» (`docs/design-system/money/MICRO-MONEY-3.0.md`). In NeedsYou, debt collection uses `hand-arrow-down` instead of `hand-coins`. Colours unchanged |
| D3 | Irreversible action: solid red button below «رجوع», everywhere |
| D4 | A loss is the word «خسارة» plus the number without a minus. Minus is only for a balance below zero. Precisely (MICRO-MONEY-3.0, rule 6): the minus drops only when the word sits right beside the number and names it («خسارتك 42.000»). When the name stays fixed (a wallet, «رصيدك») or a list or export mixes profits and losses under one title, keep the minus. Never both, never neither. A loss is always red |
| D5 | `SlideName` under reduced motion stays as it is |
| D6 | «أوقف الحساب» (admin) is solid red |
| D7 | Nothing is deleted. 15 components wait for the owner (section 5) |
| D8 | Decision pairs (save, approve, send): primary on the left. Starter row («أضف طلباً», «المنتجات»): primary on the right. When stacked: primary on top, except D3 |
| D9 | Bell: a count on a white square, 1 to 9 then «9+». The count is what arrived since the user last opened Notifications, and opening clears it (`micro-r4/1-notifications/MICRO-NOTIFICATIONS-1.0.md`, section 2); it is not the unread count. Back arrow has a tail. Save is a bookmark. The back-out word is «رجوع» |
| D10 | Every amount and every section name is fully readable at 360 and 200% font |
| D11 | Texts come from `docs/design-system/ui-texts/MICRO-UI-TEXTS-2026-12-31.md`, verbatim. If a text does not fit, change the component, not the text |

## 3. References
- **Findings:** `docs/design-system/lib-review/1` to `5`, with pictures. «R2/7» below = batch 2, detail 7. Every table row for your components whose verdict is «عدّله» is in scope, even if section 7 does not name it. `COORDINATOR-NOTES.md` in batches 2 and 5 overrides the report. Section 2 above overrides both.
- **Approved shape of each component:** `coordinator/REVIEW-SCOPE.md`, sections 0, 3, 4, 5. Missing from the library: `coordinator/AUDIT-APPROVED.md`, section 1. Where approved code exists, copy it verbatim; do not redraw.
- **Admin components:** `docs/design-system/micro-admin/A/components`.
- **Hard-coded values:** `lib-review/1/VALUES.csv`. Bind the ones that have a token. Leave the rest and list them.
- **Requests between agents:** `docs/plans/design-system-batch2/DIAGNOSIS-PHONE.md`, items 269 to 285. «276/7» = item 276, line 7. Owners named there are outdated; section 4 decides.

Read only the parts you need for the component in hand. Do not load whole reference folders.

## 4. Component owners (all 146)
| Agent | Components |
|---|---|
| 1 | `lib/isolate.tsx`, ContactBar, ActionBar, QuantityStepper, InlineBanner, StepList, Tile, SlotPicker, Gallery, FilterChips, SearchFilters, PageSearch, ListingCard, SupplierHeader, LockedDetails, ListingStatusBadge, PriceTierBuilder, PriceTierTable, ReviewQueueItem, ReviewCard, ReportItem, ReportSheet, DecisionCard, StartArt, StartCard, GuestShell |
| 2 | Money, Metric, MetricSmall, HeroSurface, AmountField, AmountKeypad, TextArea, BeforeAfter, InsightCard, Chart*, `chart-kit`, MoneyQuad, FundCard, FundPicker, DebtCard, DebtSummary, LedgerRow, MovementRow, TransferRow, BalanceRow, PaymentProgress, NeedsYou, Statement, MovementTypeControl, AmountVisibilityToggle |
| 3 | ObjectRow, OrderRow, OrderCard, AgendaList, MonthGrid, WeekStrip, DayTimeline, DatePicker, DateLine, TimePicker, DurationPicker, DateQuickChips, PeriodSwitcher, ToolRow, Notification*, `notification-kit`, ContextBar, PageHeader, SidePanel, ErrorState, EmptyState, Toast, PhotoCrop, ProjectSwitcher, SlideName, LineItemRow |
| 4 | Button, IconButton, Surface, Well, Section, Sheet, ConfirmSheet, AdminFrame, SplitView, SearchField, TextField, NameField, TabBar, StatusBadge, SaveState, ObjectSheet, PermissionNotice, LinkedObjects, `base.css`, `card-shell.css`, `tokens.json`, the package, the shared lab, the gates |
| 5 | Ask*, VoiceInput, MicroLogo, MicroLogoFirst, ObjectCard, NextActionCard, QuickActions, Toggle, Switch, Checkbox, Radio, ChoiceGrid, SegmentedControl, Skeleton, GoogleSignInSlot, KeyValueList, ActivityLog, Disclosure, DataTable, EntityMark, PartyPicker, PhotoUploader, and all UI texts |

**Deferred, nobody touches:** DriverCard, DriverApprovalCard, DriverApprovalStatus, RouteLine, StatusTrack, RatingStars, SlideToConfirm.

- You own your component's code, tests, README, lab sample, and every screen CSS rule that restyles it from outside.
- New DIAGNOSIS items: agent 1 uses 300–319, 2 uses 320–339, 3 uses 340–359, 4 uses 360–379, 5 uses 380–399.
- `config.json`, `ar.ts`, `ar-domains.ts`, `index.ts` are shared: add only your lines. A gate count may go down, never up.
- A new option is optional, named from glossary 23.18 of `docs/design-system/BRIEF.md`, and ships with a test, a lab sample and a README line.

## 5. Out of bounds
Waiting for the owner's archive decision: ChartCard, ChartCompare, ChartLine, DebtSummary, LedgerRow, ListingStatusBadge, InsightCard, DayTimeline, DecisionCard, DebtCard, FundCard, OrderCard, NotificationCenter, SupplierHeader, LockedDetails.
Do not fix, delete, or use them in a new place. The only allowed change: the owner in section 4 adds «قديم، بديله …» or «غير مستعمل» above the lab sample and at the top of the README.

Same rule for these old variants: `FilterChips` `cells` and `links`, `ContactBar pair="links"`, `AgendaList headerFormat="legacy"`. Never install `micro-r8/3/8-quick-filters`.

## 6. How to work

### Per component
1. **Understand.** Approved picture, finding picture, code, then every place it is used.
2. **Reproduce.** Show the defect in the browser and measure it. If it does not reproduce, record that and change nothing.
3. **Fix the cause inside the component,** not the symptom and not the screen.
4. **Sweep.** Look for the same defect in all your components. In someone else's: file it for them.
5. **Cover the states that apply:** default, pressed, disabled, loading, error, empty, long text, a 7-digit amount, width 320, 200% font.
6. **Test** that fails before the fix and passes after it.
7. **Compare** with the approved design by measurement, and confirm the pages using it kept their order and spacing.
8. **Review your own diff** as a strict reviewer: anything unrelated, duplicated, hard-coded or weakened goes out.
9. Update the lab sample and README, push, update your log. Only then start the next one.

### Saving and pushing
- **Save branch:** the background loop in your order saves every 10 minutes. Also save by hand before a long check or a merge. After each component read `/tmp/save.log`; restart the loop if it stopped. If your machine cannot run background jobs, save by hand every 15 minutes.
- **`main`:** push each finished component on its own, immediately. Never batch several. Never push unfinished or failing work: it belongs on the save branch.
- **Before a push:** decision-82 checks for the changed component, typecheck, lint, the full `ds` and `ds/sim` suites, then fetch and merge `origin/main`.
- **If `main` moved while you were testing:** merge again. If the incoming commits touch none of your changed files and none of the files they import, re-run typecheck and your component's tests, then push. Otherwise re-run the full suites. Do not loop forever behind other agents.
- **Generated files** (`standalone.html`, `dist`, `MANIFEST.json`) will conflict often. Never merge them by hand: take `origin/main`'s copy, regenerate, commit.
- **Your log:** `docs/plans/design-system-batch2/progress/agent-<N>.md`. One table: item, status (todo, doing, on main, blocked), commit, one line on what changed. Write every task into it before you start. Push it with each component.
- **If the machine is wiped:** clone `main`, read your log, recover unfinished files from your save branch, continue. Never restart from zero.

### When you find something not in your order
| Case | Do |
|---|---|
| A clear defect in your component, and the right answer is known (approved design, section 2, or the standard) | Fix it now, in its own push. Report it under «أصلحته زيادة» |
| A defect in someone else's component | Do not touch it. File a DIAGNOSIS item for the owner and continue |
| An item another agent filed for you | Do it after your own tasks. Check DIAGNOSIS before finishing |
| Shape, taste or wording, or more than one right answer | Change nothing. Report under «ينتظر المالك»: the problem, two options, your recommendation |
| Two instructions conflict, or an approved shape hurts the user | Follow the higher priority as written, and report the conflict under «ينتظر المالك» |
| Deleting, a new component, or a different page order | Forbidden. Report under «ينتظر المالك» |
| A check fails for a reason unrelated to you | Confirm it on a clean clone of `main`, file it, continue |
| Three attempts failed | Stop this component only. Write what you tried and move on |

A question never stops the round: finish everything that does not depend on it. Stop completely only if saving or pushing fails.

**Honesty.** Write «تم» only for what is on `main` per `git ls-remote`, with a measurement. Otherwise write «لم أفحصه».

## 7. Tasks
Finish stage A before B, and B before C. If you run short of budget, the most important work is already on `main`. Do not stop between stages.

### Agent 1
**A. Blocks installation**
1. `isolate.tsx`: reversed phone number (R1/1, R2/1). Support every common way to write the number, including 3-3-4, one test each. Then find every phone, date or plate shown without isolation.
2. ContactBar: D1, and R5/6.
3. PriceTierTable: cards stack when they do not fit (R5/1).
4. Red test `quickProject` for the supplier (item 271): fix the cause in the screen; do not weaken the test.

**B. Important**
5. Gallery: icon above its background (R3/3); then its admin patch, keeping `tone` and `indent`.
6. QuantityStepper (R2/10, 276/7). ReviewCard: a real value in the container condition, no broken words (R2/7). PriceTierBuilder (R2/13).
7. StepList: states (R1/16), trailing icon and divider (R3/8), 276/2.
8. ActionBar: 276/8 and its admin patch. ReviewQueueItem: its admin patch.
9. Missing approved shapes (AUDIT section 1, rows 4, 5, 7): listing detail, location and seller lines, StartCard for first-day tiles. Result count with sort, and «لا نتائج», from `micro-r7/3/10-search`.

**C. Finish**
10. Tile (R3/10, 276/9, 272). SlotPicker (R1/15). InlineBanner (276/3). ListingCard (R5/7).
11. Common finish, below.

### Agent 2
**A. Blocks installation**
1. Amounts never clip at 200%: one shared solution for Metric (R1/2), HeroSurface (R3/1) and AmountField (R2/2), then every component of yours that shows an amount. Add a test or gate that stops it coming back.
2. ChartBars: covered loss amount (R4/1).
3. FundPicker: full rows, full names (R2/3).

**B. Important**
4. Money: amounts under one dinar keep their colour (R3/2); size `title` (272); smaller «د» (276/6).
5. D2 across your components, from one source. Then file a request for every other owner whose component shows a debt or a due date.
6. D4 across your components.
7. HeroSurface: two lines, in and out. ChartBars: previous week and axis (R4/3). From `design-kit/4-dashboard`. Then the dashboard's needs-you rows (281). Use them in the screen instead of the hand-drawn parts.
8. Chart titles never clip (R4/2). The clipping lives in `ChartCard.css`: move the title into the approved place around the chart; do not edit ChartCard.
9. BeforeAfter as a card (R3/6), then its admin patch and TextArea's. The «ألغِ الحركة» sheet uses ConfirmSheet per D3.
10. «كيف حُسبت» in the money screen (AUDIT section 1, row 9).

**C. Finish**
11. MoneyQuad loading (R4/5). AmountField on a dark surface (272).
12. Common finish, below, including `chart-kit` and the ChartQuad sample.

### Agent 3
**A. Blocks installation**
1. ObjectRow: the amount never disappears (R1/12).

**B. Important**
2. ObjectRow: current row (284), 64 mark (280), tinted circle in three tones (R3/4), 276/5, 276/10, calendar density shared with OrderRow (269). Then its admin patch.
3. SidePanel: approved content built from ObjectRow and Surface, no new component; then the account page rows (AUDIT section 1, rows 1 and 2).
4. WeekStrip: arrows (R1/5) and day height (R4/6). PeriodSwitcher (R2/5). MonthGrid: day names (R4/4).
5. DateQuickChips: icon and year (R2/11). ToolRow (R2/15). ProjectSwitcher (R2/14).
6. NotificationRow: time on one line, buttons from Button, primary left (R1/6, R3/9). NotificationsPage (R1/7).
7. Bell: `NotificationsButton` takes the D9 shape and the top bar uses it instead of the hand-made one, at the same position and size. The count must not cover the logo at 200%. `NotificationsBell` stays, unused.

**C. Finish**
8. ErrorState (R1/14). Disabled DateLine and LineItemRow (R2/18). TimePicker error icon (R2/19). ContextBar (R2/20). DatePicker: its admin patch, and the error icon.
9. Quiet-day line from `micro-r7/2/07-today-tomorrow`.
10. Common finish, below, including `notification-kit`, PhotoCrop, and the old samples of SidePanel, AgendaList and the top bar.

### Agent 4
**A. Blocks installation**
1. **First and fast, others wait for it:** the admin `0-common.patch`, pushed alone. Then Surface radius `xl` (R3/4), pushed alone.
2. Installation (R1/3): correct the guides. A test packs `ds` alone, installs it in an empty React app and builds a component. No tag, no npm publish.
3. `base.css` (R1/4): scoped to Micro components. Mind sheets rendered outside the container. Proof: a foreign button and paragraph do not change.
4. TabBar: `micro-r8/3/7-tab-bar`, verbatim.

**B. Important**
5. Button: secondary visible on the canvas by itself (R1/13), 276/1, 272. ConfirmSheet per D3.
6. Admin: AdminFrame, SplitView, Sheet, ConfirmSheet, SearchField. Add the two new ones to the closed list in the brief and to the lab. Never apply `all.patch`.
7. Two new gates: `var()` inside an `@container` or `@media` condition; an icon painted under its button's background.

**C. Finish**
8. One disabled look: SearchField (R2/18). NameField border (R2/19). Long Sheet title (272).
9. Lab: old samples listed in reviews 1 to 3; the five `-compose` pages with the approved top bar and the simulator's order; images offline; items 278, 279, 283.
10. Common finish, below.

### Agent 5
**A. First and fast**
1. The 177 texts in `ar.ts` and `ar-domains.ts`, with tests and samples, pushed alone before anything else. The copy gate rejects 11 keys: exempt them by key only, never raise a general limit or remove a banned phrase. Keys: debt.oneOverdue, market.tierMinOrder, l.kind_customer_refund, hero.stateStopped, sheet.allTitle, askDraft.offlineLine, chart.empty, manage.emptyPeriod, photo.moveEarlier, photo.moveLater, f.refund_now.
2. About 170 places in the simulator hard-code the same old words: read them from the dictionary. Review each place by hand.
3. Measure every text that grew at 320, 360 and 390. File the ones that do not fit for the component's owner.

**B. Important**
4. AskPanel and VoiceInput: the microphone message is a line above the input (R5/2). AskDraftCard: date and status (R5/3), 274, D3. AskAnswer: `micro-r8/3/3-open-question`, verbatim (R5/4). AskConsent: D8. AskTrial (275, the money gate is red).
5. D2 and D4 in your components.
6. QuickActions (R2/8). SegmentedControl (R2/9, 272). ChoiceGrid: a real value in the container condition.
7. KeyValueList on one line, ActivityLog with cards (R3/5, from `design-kit/8-edit-movement`). Disclosure as a question card (R3/7). DataTable (R3/12). Use them in the screens instead of the hand-drawn parts.
8. Ask's sales answer contradicts the today card: remove `daySalesOf` from `ask/answers.ts` and use the function in `indicators/figures`.

**C. Finish**
9. Checkbox and Radio error icon (R2/19). EntityMark (R3/11).
10. Common finish, below, including the Ask samples with the approved header.

### Common finish (every agent, for your own components)
- Remove every screen CSS rule that restyles your component from outside, once an option replaces it. The page must not change.
- Lab sample shows the approved shape, with every state that applies.
- «قديم» or «غير مستعمل» labels (section 5).
- `VALUES.csv`.
- Requests filed for you in DIAGNOSIS.

## 8. Final report
First: every log row is «on main» or «blocked» with a reason, and no DIAGNOSIS item is left open for you.
Then report in Arabic, short, in this order:
1. ما تم: component, commit, measurement before and after.
2. أصلحته زيادة.
3. لم يتم، وسببه.
4. سجّلته لغيري.
5. ينتظر المالك: problem, two options, recommendation.
6. Last commit on `main` per `git ls-remote`, and the last save.

## 9. Second pass: all five agents (2026-12-31)
Their first pass is on `main`. Sections 1 to 6 and 8 still bind. This section replaces their lists in section 7. 
**This pass is about components (owner, 2026-12-31).** The work is in `ds/src` and its lab samples. The simulator (`ds/sim`) is touched in three cases only: a component's API changed and the simulator must still build and look the same; a screen rule or a hand-drawn part is replaced by the component that now covers it, with no visible change; or an item below names a simulator file. Everything else about the simulator is in section 10 and is not started now.

**Decisions**
- `ErrorState` over earlier data: the connection icon in the neutral pair, through `InlineBanner leading` (already on `main`).
- Accepted option names. Agent 3 registers all of them in `unified_props`, with a note each: `leadingTone`, `trailingBeside`, `typed`, `axis`, `split`, `trend`, `in`, `out`. `StepList size="lg"`, `InlineBanner size="sm"`, `QuantityStepper size="lg"` and `ObjectRow density="tight"` stay as they are.
- New option names: `KeyValueList layout="inline"`, `ActivityLog layout="cards"`.
- Item 383: `radius.segment-rounded` = 9 and `size.segmented-compact` = 44 are accepted. Agent 4 adds them first.
- ConfirmSheet: D3 everywhere, the desktop admin window included.
- StatusBadge keeps wrapping to two lines; update the lab sample to a longer name.
- `type.notification-name` weight: 600.
- ActionBar: buttons in one row have equal height at 200%.
- ContactBar: `channel` becomes the default. `links` stays, marked «قديم».
- Phone numbers with dots (079.123.4567) are isolated too.
- Four approved shapes exist only as drawings inside simulator screens. They enter the library as new components in the closed list, built by agent 1: `ListingHeader`, `PlaceLine`, `SellerLine`, `ResultLine`.
- «خسارة هذا الشهر», «الخسارة», «خسارتك» in Ask: accepted.
- `state.decided` duplicated in both dictionaries: keep it in `ar.ts`, remove the other.

**Agent 1**
1. ActionBar equal height, ContactBar default, dots in `isolate.tsx`.
2. The missing approved shapes, one push each, with README, test, lab sample and a row in the closed list (`docs/plans/design-system-batch2/REPORT.md`):
   a. `ListingHeader`: title, price in all its forms (fixed, by quantity, starts at, on request), and the condition, place and date line. Reference: S12 in `docs/design-system/micro-r3-2/3-market`. Today: `kit-pd` in `MarketDetailKit.tsx`.
   b. `PlaceLine`: the location line that opens the city choice. Reference: S01, same folder. Today: `sim-next-toolrow__city` in `MarketNextHome.tsx`.
   c. `SellerLine`: the seller line in the market. Reference: S01. Today: `sim-next-sellerline`.
   d. `ResultLine`: the result count with the sort choice, and the «لا نتائج» state. Reference: `docs/design-system/micro-r7/3/10-search`. Today: `mds-result-*` in `sim.css`.
   The rest of S12 (supplier row, guest buttons, «كيف تشتري»): draw each from existing components in one lab sample. If an existing component cannot draw it exactly, add the missing option to a component you own, or file it for its owner.
   Copy the approved shape by measurement. Then the simulator uses the component and the hand-drawn part goes, with no visible change.
3. Silent presses on «احفظ الإعلان» and the gallery arrows (382). Tile debt icons (328). The market filters crash the check on the guest role (345, part 2): find whether the fault is in the component or the probe.
4. Re-check every component you own at 320 and 200%, with long text and a 7-digit amount. Fix what fails.

**Agent 2**
The reference for tasks 1 to 4 is `docs/design-system/micro-final/4-dashboard/MICRO-DASHBOARD-2.0.md` (it decides), with the pictures in its `screens` folder. Texts come from the approved texts file, which is newer.
1. Time direction (its section 3): oldest on the left, newest on the right, in every chart that shows time: ChartBars, ChartLine, ChartCompare, ChartBalance and the HeroSurface line. The ban on flipping ended when 0.20.0 was published. Do the small line in `Tile.css` too: agent 1's ownership is waived for that rule only. Calendars and progress bars do not flip. The simulator's existing charts flip with it: that is the one visible change allowed there.
2. HeroSurface draws the approved profit card (4.1, D01 to D03, D06): the 44 number, one comparison line, the large area line with the previous period behind it, the start date, «اليوم» and the key under it, then in and out at the bottom with each change beside its number. Today's sample has a small line and a different order. The previous line is barely visible: match the approved strength. You may add the one missing colour token yourself.
3. ChartBars (4.4, D05): the grid line crosses out the axis numbers; bar widths and colours; the day badge on press.
4. One lab sample that draws the whole approved dashboard, D01 to D06, from library components alone, compared with the pictures by measurement. The needs-you rows with a dot are an option on `NeedsYou` (281), not on ObjectRow. Check ChartQuad, ChartRing and ChartTanks against 4.3, 4.5 and 4.6 in the same sample.
5. The «ألغِ الحركة» sheet: ConfirmSheet shows the movement row and the «بعد الإلغاء» table, as in V05 of `docs/design-system/micro-r3-2/4-edit-movement`, with the solid red button below «رجوع» (D3). If ConfirmSheet cannot hold them, file it for agent 4.
6. Re-check every component you own at 320 and 200%, with long text and a 7-digit amount. Fix what fails.

**Agent 3**
1. Gates red because of your components: `ds-props` (303, 366), `ds-measure` (305), `ds-layout` on webkit (367).
2. ObjectRow with a SlideName title is 31 high instead of 24 (309). Re-check 284, 362 and 363.
3. `ErrorState` (349, R1/14).
4. Hard-coded values: bind the tokens agent 4 added (351).
5. Account panel and pages K04 to K10 (AUDIT section 1, rows 1 and 2): one lab sample that draws every kind of row and card they contain from `SidePanel`, `ObjectRow` and `Surface` alone, compared with the approved pictures by measurement. Add the missing options to your components. Do not change the simulator's pages.
6. Your remaining lab samples: AgendaList, ToolRow, SidePanel frame, PeriodSwitcher and WeekStrip dates, `notification-kit`, PhotoCrop.
7. Re-check every component you own at 320 and 200%, with long text and a 7-digit amount. Fix what fails.

**Agent 4**
1. First and fast, agent 5 waits for it: the two tokens of item 383, and the 600 weight, pushed alone.
2. The lab's component gallery: one page, opened from the lab's home, that shows every current component once, grouped by type (buttons, fields, rows, cards, money, charts, calendar, market, Ask, admin, messages, navigation), each with its name, its approved look, and its main states behind one press. No «قديم», «غير مستعمل» or delivery components in it. It is for the owner to judge by eye on a 360 phone, so names and labels are in simple Arabic and nothing technical shows. It reuses the existing samples; it adds no component to the library.
3. The full `ds-states` and `ds-lab-live` sweep that nobody has finished: split it into slices, both engines, and log the finished slices so that a restart continues. Confirm each failure by hand before you file it for its owner. Delivery components are out.
4. DIAGNOSIS cleanup: many items are fixed but their last status line still says open. Verify each on `main`, then write the final status last in the item. Change status only for what you verified.
5. Open items of yours: 269, 276, 281, 284, 328 and 345 (part 1), if anything in them is still missing. Item 268: find the component that causes the React warning and file it.

**Agent 5**
1. A code comment shows to users as text: `AskDraftCard.tsx` («D3 + D8 …», in every recording card), `ds/sim/src/screens/owner/DriverFileScreen.tsx` line 104, and five places in `ds/lab/src/App.tsx` («D9: سهم الرجوع بذيل»). Fix all, pushed alone. Then make lint reject comment text inside JSX in `ds/src`, `ds/sim/src` and `ds/lab/src`.
2. AskDraftCard at 200%: an amount of 1,250.000 runs off the screen (left edge at −109 on a 360 screen). Use the shared solution agent 2 built for amounts, with a test. Then try every Ask component that shows an amount with 7 digits.
3. Install the batches of `docs/design-system/micro-ask-2` that `APPROVAL.md` marks approved, verbatim and in its order. Add `AskPoints` and `AskSection` to the closed list. The lab shows every answer kind, special case and failure from the library components.
4. What `ASK-2.md` section 4 asks of the components themselves: 4 (the shapes that live only in the simulator enter the library), 6, and the component side of 6ب, 8 and 12. The conversation logic in the simulator is section 10.
5. `KeyValueList layout="inline"` and `ActivityLog layout="cards"` (R3/5). `SegmentedControl shape="rounded"` (272).
6. Open items filed for you: 300, 304 (m23), 323, 350, 365, 368, and `ds-dup` between Radio and FundPicker (308; change Radio only). Remaining Ask samples in the lab.
7. Re-check every component you own at 320 and 200%, with long text. Fix what fails.
8. Before the report, read `APPROVAL.md` again from `origin/main`. If a newer batch is approved there, install it.

## 9b. Third pass: what is left of the components (2027-01-01)
Checked on `main` at `25f6e12c8`. Sections 1 to 6, 8 and the scope rule of section 9 still bind. All five work on it at the same time.

**Decisions**
- AskPoints: the touch area of the action stays at −4. The option name `keep` stays. The permission line under the microphone stays as it is.
- Voice service not ready: the app passes `supported={false}` and the microphone is hidden.
- An amount never touches or leaves the card edge (D10), at 360 and 200% too. Use the shared amount solution.
- «زبون جديد؟» is not an approved text. Do not add it; the owner decides it.
- Gallery names stay in the lab, not in the library dictionaries.
- Item 316: the approved image wins (radius 20 on the four tiles). The check changes, not the component.
- In every sample, «لك» is green and «عليك» is blue (decision 85, amended by D2). Older colours in a sample are a mistake in the sample.

**Agent 4**
1. The gallery hides the look of many components: the owner sees a name with nothing under it. Every component shows its approved look without a press; only the extra states stay behind the press. Seen empty: لوحة كتابة المبالغ، التسجيل الصوتي، إضافة الصور، قص الصورة، اختيار الشخص، اختيار الصندوق، شرائح السعر، رقائق التصفية، تصفية النتائج، التواريخ السريعة، اختيار الوقت، اختيار المدة، نوع الحركة، صف إشعار، قائمة معلومات، الجدول، سجل الأحداث، روابط مرتبطة، السؤال الموسّع، قبل وبعد، الاسم المتحرك، رسالة الفشل، إشعار الصلاحيات، رسمة البداية، الخطوات المرقّمة، الدخول بحساب Google، تقويم الشهر، اختيار التاريخ، تبديل الفترة، انتظار الجواب، نافذة الإدارة، بطاقة الإشعار، صفحة الإشعارات، بحث الصفحة، ورقة التفاصيل، شعار مايكرو، شعار أول دخول، شاشة الزائر، صفحات الحساب والإعدادات. A component that opens over the page is drawn inside a phone-sized frame. Add a check that fails when a gallery entry has no visible component.
2. Gallery content: remove «السحب للتأكيد» (delivery). Captions are plain Arabic with no technical words: today they include «"" — عدّاد تفاصيل الإعلان», «MICRO-R8», «(paused)», «layout=list», «640×360», «أ10: تسمية ت8». The quantity sample shows «3 د», a currency where a unit belongs. In «الصندوق الغائر» the name and the amount touch. The test buttons of a sample do not show in the closed entry.
3. The lab catalog opens at its top, not in the middle.
4. Gates: items 390, 314 and 316. Improve how they measure; never loosen what they require.

**Agent 5**
1. `KeyValueList layout="inline"` and `ActivityLog layout="cards"` (R3/5). `SegmentedControl shape="rounded"` (272).
2. Open items: 300 (your part), 304 (m23), 312, 323, 350, 368. The remaining Ask samples of batches 2 and 3.
3. Re-check every component you own at 320 and 200%, both engines, with long text and 7-digit amounts. Log one row per component. Fix what fails.
4. Read `APPROVAL.md` again before the report.

**Decisions on items 280 and 313, 331 to 334**
- One row height and one bar height in the whole library: `ObjectRow` 56, `ContextBar` 56 and `SegmentedControl` 48 stay, on the dashboard too (332, 333). The same for the row in 313 (ب) and the card padding in 313 (ج). Close them with this decision.
- 313 (أ): an option on `Section` for the small heading of the listing page. No new component.
- 331: an option on `EmptyState` for the centred card of D04.
- 334: `ConfirmSheet` takes content between the title and the sentence.
- 280: `EntityMark` gets the two sizes of the approved account pages, 56 (K05) and 112 (K08).
- Each of these exceptions to ownership is for that item only; the owner of the file does not touch that part in this pass.

**Agent 2**
1. `npm run lint` in `ds/` is red: `ChartBars.tsx:142`, `settle` must be `const` (356, 393). First, pushed alone.
2. 334: add the content place to `ConfirmSheet` (agent 4's file, allowed for this item). Then finish your row د5: the «ألغِ الحركة» sheet in the lab, measured against V05.
3. 388 (chart labels cut at 200%, 17 of them measured), 394 (ChartTanks title over the open detail line).
4. 360: `--mds-size-control-sm-touch`, `--mds-fit-line` and `--mds-fit-size` are used and not defined. In `sim.css` change only the variable; the page looks the same.
5. The dashboard sample colours «لك» and «عليك» navy and orange. Use green and blue.
6. 281: the two parts are in the library now. Confirm by measurement and close, or finish what is missing.
7. Filed later: 402 (ChartQuad leaves the screen by 23 at 320 and 200%), 408 (Money's unknown text and the FundCard amount leave the screen; FundCard is old, fix Money only), 335 and 400 (the approved dashboard card has three terracotta dots: the approved picture wins, and agent 4 gives `ds-signal` an exception for that card only. Your part is the status-problem colour in the same surface).

**Agent 1**
1. 315: `PriceTierTable` leaves its container by 40 at 320 and 200%.
2. 313 (أ): the option on `Section` (agent 4's file, allowed for this item), then use it in your S12 sample in place of the hand-set heading, measured against `design-kit/13-market`.
3. Your old rows ب12, ب13 and ب15 still say blocked though ListingHeader, PlaceLine, SellerLine and ResultLine are on `main`. Items 136 to 139 end with an open status after their fix. Verify each on `main` and write the final status last.
4. Look at every component you own in the lab at 360, then at 320 and 200%, against its approved picture. One log row each. Fix what fails.
5. Filed later, all at 200%: 396 (the ListingCard price leaves the card by 40), 398 (StepList text touches the step mark), 405 (a ten-digit amount leaves the Tile action at 320). 403: `prices.test.tsx` fails now and then in the full suite; remove the dependence on real time.

**Agent 3** (its second pass is checked, 2027-01-01; answers to its five questions are in tasks 2 and 3, the approved picture wins in each)
1. 331: the option on `EmptyState`, measured against D04, then used in the `dashboard-2` sample.
2. 280: sizes 56 and 112 on `EntityMark` (agent 5's file, allowed for this item) with their two values in `tokens.json`, then K05 and K08 in `panel-pages.tsx` use the component and the lab's own rules are deleted.
3. `ObjectRow`, as in the approved account panel: an option for an action row's icon in `text-primary`, and an option for the title in `brand-text` («أنشئ مشروعاً جديداً»). Today's look stays the default. One option for both if the glossary allows it.
4. The bold part inside a notification sentence: `NotificationRow.css:88` writes 700 by hand. Use the title weight, 600, by its token.
5. 389: the middle button in the current month stays as it is. Close the item. 346 (ج) waits for section 10.
6. 311: `SidePanel.test.tsx` fails under load. Remove the dependence on real time; do not lengthen a timeout.
7. You measured your components at 320 and 200%. What is left is the look: open each component you own beside its approved picture at 360. One log row each. Fix what differs.

## 9c. Last pass on the components (2027-01-01)
Checked on `main` at `1a38c81c7`: library 2536 of 2536. All five reports are in and their commits are on `main`. Sections 1 to 6, 8 and the scope rule of section 9 still bind. **The tasks here are the whole list.** Agents 1 and 2 had not started 9b when they reported, so their 9b lists count too, with the changes below. The 9b lists of agents 3, 4 and 5 are done.

Two items carry the number 408. «408 Money» means the Money and FundCard one, «408 ContextBar» the other. Agent 5's report calls the first one 404.

**Decisions on the questions in the five reports**
- 335 and 400: the approved dashboard picture wins. The dots stay. The gate exempts the dots of `NeedsYou` only.
- D03: the lowest point of the loss line stays as the component draws it. Close it.
- ChartCard: it waits for the owner's archive decision with the other old components. Do not delete it.
- MonthGrid: the grid stays as it is (`micro-r7/2/09-week-and-month`, section «ما لا يُلمس»).
- AgendaList heading: the approved picture O01 wins, the count in words: «اليوم طلبان». One correct Arabic plural for each count, from the dictionary, not written in the component.
- Button padding stays 20 everywhere. The bold part in a notification stays 600. The names `md-lg` and `xl` on `EntityMark` are accepted.
- Camera badge: an option on `EntityMark`, built by agent 3 (agent 5's file, allowed for this item).
- «جرس الإشعارات» leaves the gallery, marked «غير مستعمل» in the lab. The Ask gardens and the two composed pages stay out of the gallery.
- «UV DTF» in samples becomes an Arabic product name.
- `KeyValueList layout="inline"`: the 16 padding of `Surface` stays. `ActivityLog`: 6 between the heading and its card, as in the picture, by a new token `space-6`. The text size in the rounded `SegmentedControl` stays, and its part stays 44.

**Agent 1**: its 9b list, all five tasks. The last one (396, 398, 405, 403) comes first, because the owner looks at the gallery on a large font too.

**Agent 2**: its 9b list, tasks 2 to 7. Task 1 is done. Task 7 loses the gate part (335, 400), which is agent 4's. Plus: in the ChartBars loss sample, the label «35.000 د» covers the bar next to it.

**Agent 3**
1. 399: the button in `PageHeader` is squeezed to three lines at 200% (101 wide, 122 high). Its plus sign also sits above the line of its text at 100%: fix both.
2. 408 ContextBar: «الطلبات» is cut by 7 on webkit at 200%.
3. The camera badge option on `EntityMark`, then the lab's own rule is deleted.
4. The AgendaList heading, as decided above.

**Agent 4**
1. First and fast, agent 5 waits for it: the token `space-6`, pushed alone.
2. 335 and 400: the exemption in `ds-signal`, for the dots of `NeedsYou` only, with a test that a third dot anywhere else still fails.
3. 406: the StatusBadge label cut by 2 at 200%, the three measure entries, the two-line toggle, and the gallery's own previous and next buttons that `ds-lab-live` reads as dead.
4. Gallery: «جرس الإشعارات» out, «UV DTF» replaced, «الدخول بحساب Google» shows an empty space under its name. «اختياري» in the text area loses its last letter on chromium: measure it, and if it is cut, file it for agent 2.
5. Install batch B of the admin console: `docs/design-system/micro-admin/B`, with the four installation notes in `docs/design-system/micro-admin/APPROVAL.md`. `MetricSmall` is agent 2's file: allowed for this item, agent 2 does not touch it in this pass. Components only, no page, no delivery.

**Agent 5**
1. The remaining Ask samples in the lab. Batch 2: m08 to m13, t06, e12. Batch 3: p01 to p05, v01 to v12, and its updates k01 to k03, l04, l05, m14 to m16, s05, s08, s09. Push each group alone.
2. `ActivityLog`: the 6, once agent 4's token is on `main`.

## 10. Next phase: the simulator (not now, nobody starts it)
- «اسأل مايكرو»: the simulator answers with the new library components, for all 17 kinds, special cases and failures, then items 1, 6ب, 7, 8, 12 and 18 of `ASK-2.md` section 4. This comes first.
- The dashboard page uses the library parts instead of `sim-dash-*`. «ما عليك» shows two numbers (273): follow the Micro app's money rule, then one number everywhere, with advance payments on their own line.
- Account panel and pages K04 to K10 use the library rows (`sim-apanel-*`, `sim-ppage-*`, `PanelRow`, `SubRow`).
- Bell count per D9. A supplier who opens the panel sees «Zman Greens» instead of «مخبز الأصيل للجملة».
- A guest with no account sees a saved listing. «إعلانك» on another supplier's listings (`isMine` in `MarketDetailKit.tsx`). «إعلاناتي» 12 in the bar and 4 above the button. «مكنسة قهوة» instead of «ماكينة قهوة».
- 346 (ج): the two-line rows of the account panel become 64 high through `ObjectRow density="tight"`.
- The product name loses half its width when an order has a time and a duration. Market section names break inside a word at 200%.
- `StartHome` inside «مشروعي الآن» (259). W19, H12 and H13 (285, 326).
- Tests that depend on the clock (255, 257) or the time zone (361, 381).
- Top bar, order and spacing of every page.
