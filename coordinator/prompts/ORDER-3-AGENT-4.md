You are Agent 4. Repo: Qays7753/micro-ui-design-system. This is one complete order: move five parts and fix one old problem. Do the parts in order, work to the end, and do not stop to ask. Write questions in the report and continue with the rest. Write the report in Arabic. It replaces any earlier order.

THE GOAL
The library ds/src is the only place where a shape is drawn. The simulator ds/sim keeps data, state, events and the order of pieces on a page, and imports every shape from the library. The gallery ds/lab shows the library component itself, never its own drawing of it. You move approved code AS IT IS. Do not redraw it, improve it, round it or change its words.

START
1. Fresh clone. git checkout main. Confirm that AGENTS.md starts with «القواعد الأولى» and that tools/ds-gates/ds-sim-shape.py and ds/src/components/HelpPage/ exist. If one is missing, stop and report.
2. Read only: AGENTS.md, coordinator/AGENT-RULES.md, and in coordinator/ONE-COPY.md: the rules, the approved changes, the rows of your parts (P14, OPTIONS, P22, P23, P25, P26, PROBLEM-93), and appendixes 1, 3, 4, 10, 12 and 13. Then the files named below.
3. Install: npm ci at the root, uv sync, then ds/ and ds/sim, each with its own package manager and lockfile.
4. Look at how HelpPage and OrdersCalendar were moved. Do yours the same way.

YOUR BRANCH AND SAVING
- You push to save/agent-4 only. Never push to main. The supervisor checks every part and merges it.
- One clear commit per part, with the part number in its title. Do not wait for a merge; continue with the next part.
- Copy coordinator/save.sh to /tmp/save.sh. Save by hand after every finished step, and automatically in the background every 10 minutes. No checks before a save. At the start of each part, make sure the loop is alive, then fetch and merge origin/main.
- The token is used only in the save command. Never write it into a file, a git remote, a log or the report.
- No force-push. No git add -A outside save.sh. If a save fails three times, stop and say so.

HOW TO MOVE A PART
1. CLASSES is the list of shapes counted for the part. A class marked ° was never seen in the browser: open its state and take its picture before you move it. If you cannot open it, write its name in the report. Move also the inner classes of the same piece, even if they are not in the list.
2. Same elements, same order, same CSS values. Only the class prefix changes to mds-. Copy the media queries, 200% font rules, pressed, focus and reduced-motion rules with it.
3. Sizes: use a token only when its value is exactly equal and its meaning fits. Otherwise keep the number and add it to raw_values_allowlist in tools/ds-gates/config.json with the reason.
4. All words, numbers and pictures come in through props. The component has no store, no navigation, no network and no storage.
5. What places pieces on a page (order, gaps between pieces, sticky position, scrolling) stays in the simulator.
6. In the same commit: the simulator calls the component, and the old markup and its CSS are deleted. Then run ds-sim-shape.py --prune. Before you delete a class, grep that no other file uses it. If another file uses it, that file calls the component too. If that file is not in your parts, leave the class and write it in the report.
7. In the same commit: the gallery calls the component with its real states. If ds/lab has a hand-drawn copy of the same piece (appendix 13), replace it.
8. A new component has the same files as HelpPage: tsx, types, css, states, one short behaviour test, README, index. Add its row to the component table in docs/plans/design-system-batch2/REPORT.md, as HelpPage did, and its new prop names to config.json, or ds-structure and ds-props fail. A piece that fits inside an existing component you own becomes an option of it, not a new component. The default look of an existing component never changes.
9. Dead code is not moved and not deleted. Write its name.

COMPONENTS
You may edit only the files of these existing components: Money, MoneyQuad, AmountField, AmountKeypad, BalanceRow, BeforeAfter, MovementRow, MovementTypeControl, TransferRow, LineItemRow, FundCard, FundPicker, Tile, DebtCard, PaymentProgress, PeriodSwitcher, ReviewCard, SegmentedControl, DateLine, DatePicker, DateQuickChips, TimePicker, DurationPicker, SlotPicker, WeekStrip, MonthGrid, DayTimeline, OrdersCalendar, AgendaList, PartyPicker, NameField, KeyValueList, QuantityStepper, MetricSmall, InlineBanner, ListingHeader, Gallery, PriceTierTable, ContactBar, SupplierHeader, DataTable, ActivityLog.
Any other library component has another owner (appendix 12). Use it as it is. If it lacks something, write in the report: the component, the missing option, and the exact values from the simulator. Do not copy it and do not imitate it. Leave that one rule in the simulator, finish the rest of the part, and mark the part as waiting.
Shared files (ds/src/index.ts, ds/src/domains.ts, tools/ds-gates/config.json, the gallery lists, sim.css): touch only your own lines. Do not reorder or reformat.
When you merge origin/main and there is a conflict:
- config.json, index.ts, domains.ts and the gallery lists: all agents add at the end of the same lists, so keep the additions of both sides. Then check that no name of yours and no name from origin/main is missing, and that the file still parses.
- sim-shape-baseline.txt: take the origin/main version, then run ds-sim-shape.py --prune. Never merge it by hand.
- sim.css: a rule that one side deleted stays deleted.

PART 1: P14, listing details
FROM: ds/sim/src/screens/market/MarketDetailKit.tsx and MarketDetailKit.css
CLASSES: kit-act, kit-av, kit-b, kit-b--ask, kit-banner, kit-body, kit-bt, kit-bt--primary, kit-bt--secondary, kit-bt--whatsapp, kit-cap, kit-desc, kit-h, kit-ib, kit-kv-m, kit-kv-row, kit-missing°, kit-pc, kit-pressed°, kit-rw, kit-rw-e, kit-rw-m, kit-sf, kit-stats, kit-tb, kit-title, kit-verified
TO: new component ListingDetail with its pieces (top bar and its buttons, surfaces, «كيف تشتري» card, stats, description). Gallery, PriceTierTable, ListingHeader, ContactBar and SupplierHeader are already in the library.
- The owner approved the simulator look, and the library look for the supplier card: call SupplierHeader. EXPECTED CHANGE: only that card, if it differs today.
- Any piece that already equals the library component calls that component. Where it differs, the simulator look wins as an option.
- Also from appendix 3: .kit-banner .mds-inline-banner becomes an option of InlineBanner, and .kit-pc .mds-quantity-stepper an option of QuantityStepper.
- Keep the pressed feedback (KitPress) exactly.
- Gallery: domains/marketKit.tsx, and the lab-m09-* samples in domains/market.tsx, call it.

PART 2: OPTIONS, an option for agent 3
- One commit, right after P14: Tile gets an option for its action text with display: grid (from .sim-guest-tiles .mds-tile-action-text). The default look does not change. Do not delete the simulator rule.

PART 3: P22, the day header in movements
FROM: ds/sim/src/screens/owner/MovementsScreen.tsx and the .sim-mov-head rules in sim.css
CLASSES: sim-mov-head, sim-mov-head__date, sim-mov-head__word
TO: new component MovementDayHead
- Owner choice: the simulator look. AgendaList is close but not the same; do not use it.
- The sums are calculated in the simulator. Keep numbers honest: unknown is «—», never 0.

PART 4: P23, the money boxes
FROM: ds/sim/src/screens/owner/FundsScreen.tsx and the .sim-funds rules in sim.css
CLASSES: sim-funds-add-hint°, sim-funds-box, sim-funds-hint, sim-funds-merge, sim-funds-total, sim-funds-unknown, sim-funds-unknown--tile°
TO: new component FundsMerge for the merge and split drawing, the total, «غير معروف» and the hints
- The rule that makes a tile span the row (#finance-funds) stays.
- This file also uses .sim-install-act--white. It belongs to P11, a later order. Leave it.

PART 5: P25, balance check and money review
FROM: ds/sim/src/screens/owner/MoneyReviewScreen.tsx, ReconSheet.tsx and the .sim-recon and .sim-review rules in sim.css
CLASSES: sim-recon-diff-fund°, sim-recon-diff-line°, sim-review-absence°, sim-review-footer, sim-review-last, sim-review-result°
TO: options of ReviewCard, and new component ReconDifference for the difference line
- The calculation and the steps stay in the simulator.
- .sim-review-step .mds-review-card + .mds-review-card stays: it is a gap between pieces.
- .sim-form-help belongs to P34, a later order. Leave it.

PART 6: P26, the order page and products
FROM: ds/sim/src/screens/owner/forms/OrderPage.tsx, products/ProductsScreen.tsx and their rules in sim.css
CLASSES: sim-order-customer-line, sim-order-number, sim-products-empty
TO: options of ObjectSheet or KeyValueList for the order number and the customer line. EmptyState for the empty list.
- EXPECTED CHANGE: only the empty products list, if its look differs from EmptyState. The owner chose the library EmptyState.
- ObjectSheet belongs to agent 1. If the option must be inside it, write the request. KeyValueList is yours.
- The three .sim-product-component rules stay: they place fields side by side.

PART 7: PROBLEM-93, the month does not fold into a week when the page is scrolled
- In the orders calendar the page scrolls inside .mds-page-search-page, but the fold listens to the window. OrdersCalendar already has the option "scroller". Pass the right scroller from ds/sim/src/screens/owner/OrdersScreen.tsx. If the library should find the nearest scrolling parent by itself, do that instead, and keep "scroller" as an override.
- The rule [data-sim-font='200'] .mds-ordcal writes the height of the tools row as 138px in the simulator only. The component must measure its own tools row, and the simulator rule is deleted. The rules that tell the calendar the height of the page bars stay.
- EXPECTED CHANGE: only that scrolling now folds the month. At rest, every picture is identical.
- Test the fold on Chromium and WebKit, at 100% and 200% font.

DO NOT TOUCH
- ds/sim/src/screens/owner/EditMovementSheets.tsx, screens/Sheets.tsx and screens/help/InstallSheet.tsx (P24 and P11, your next order), and every other market screen (agent 3).
- docs/design-system/tokens.json, logo files, components/ and shared/ (old library), gh-pages, feature flags, the gate script and its exempt list.
- ds/dist, previews/ds-lab/standalone.html and MANIFEST.json. The supervisor regenerates them. A check that fails only because they are old is expected: write its name.
- No test is deleted, skipped or weakened. A test that looks for an old class name may look for the new one; what it checks stays the same.
- No publishing, no pull request, no force-push, no branch deletion. Do not open the Micro app repository.
- A problem outside this order is one line in the report. Do not fix it.

CHECKS, ONCE PER PART
typecheck, lint, the tests of what you changed, and ds-sim-shape.py.

PICTURES
- Once, before any change: the "before" pictures of all your parts, from a build of origin/main. Every state you can open, at 360x780, and the main state also at 320x780 and at 360x780 with 200% font.
- Right after parts 1 and 2 (P14 and OPTIONS): the "after" pictures of both together, and the gallery pictures of every option, because the supervisor checks and merges these two first. The other parts: "after" once, at the end.
- Compare pixel by pixel. The expected difference is 0, except where the part says "EXPECTED CHANGE". Any other difference is a mistake: fix the move, not the picture.
- Every EXPECTED CHANGE is its own commit, after the commit that moves the rest of the part, titled "<part> EXPECTED CHANGE: <name>". The owner approves each one by picture before it is merged, so the part must work without it. Put its two pictures, same state and same size, in docs/plans/design-system-batch2/one-copy/<part number>/expected/ as <name>-before.png and <name>-after.png.
- Put them in docs/plans/design-system-batch2/one-copy/<part number>/.

CHECKS, ONCE AT THE END
Library tests, both simulator test projects, typecheck, lint and build in ds and ds/sim, and the quick check-all. Merge origin/main, save, and wait for the sim-shape run on your last commit. It must be green. One test fails on main already: src/screens/market/detail.test.tsx "M-09". Do not investigate it. Three static gates also fail on main already: ds-props, ds-copy and ds-dup. Compare your result with origin/main: you may not add a new failure line.

REPORT, SHORT, IN ARABIC
1. A table, one row per part: the commit on save/agent-4, the component, done or waiting, pixel difference.
2. For every part, the output of grep for its classes in ds/sim/src and ds/lab/src. It must be empty, or the reason for each line.
3. Numbers added to raw_values_allowlist, with the reason.
4. The gate totals before and after.
5. Unseen states (°) you could not open, by name.
6. Waiting: a table with the part, what is left in the simulator (class or rule), what it waits for (component and option, with the exact values), and who owns it. The supervisor copies it into ONE-COPY.md, and it is closed before P34.
7. Every EXPECTED CHANGE: part number, name, commit, its two pictures.
8. What you did not do or could not check, and your questions.
9. git ls-remote of save/agent-4.
Then stop.

REPO LINK AND TOKEN:
