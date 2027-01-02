You are Agent 3. Repo: Qays7753/micro-ui-design-system. This is one complete order: move eleven parts of the market, search and delivery. Do the parts in order, work to the end, and do not stop to ask. Write questions in the report and continue with the rest. Write the report in Arabic. It replaces any earlier order.

THE GOAL
The library ds/src is the only place where a shape is drawn. The simulator ds/sim keeps data, state, events and the order of pieces on a page, and imports every shape from the library. The gallery ds/lab shows the library component itself, never its own drawing of it. You move approved code AS IT IS. Do not redraw it, improve it, round it or change its words.

START
1. Fresh clone. git checkout main. Confirm that AGENTS.md starts with «القواعد الأولى» and that tools/ds-gates/ds-sim-shape.py and ds/src/components/HelpPage/ exist. If one is missing, stop and report.
2. Read only: AGENTS.md, coordinator/AGENT-RULES.md, and in coordinator/ONE-COPY.md: the rules, the approved changes, the rows of your parts (P09, P13, P15, P16, P17, P18, P19, P31, P32, P33, P27), and appendixes 1, 3, 4, 10, 12 and 13. Then the files named below.
3. Install: npm ci at the root, uv sync, then ds/ and ds/sim, each with its own package manager and lockfile.
4. Look at how HelpPage and OrdersCalendar were moved. Do yours the same way.

YOUR BRANCH AND SAVING
- You push to save/agent-3 only. Never push to main. The supervisor checks every part and merges it.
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
You may edit only the files of these existing components: ContextBar, PageHeader, PageSearch, SearchField, SearchFilters, ResultLine, FilterChips, ListingCard, ListingStatusBadge, SellerLine, PlaceLine, PriceTierBuilder, PhotoUploader, GuestShell, ReportItem, ReportSheet, DecisionCard, DriverCard, DriverApprovalCard, DriverApprovalStatus, RatingStars, RouteLine, StatusTrack, SlideToConfirm, NeedsYou, NextActionCard, StatusBadge, OrderRow, OrderCard, Disclosure.
Any other library component has another owner (appendix 12). Use it as it is. If it lacks something, write in the report: the component, the missing option, and the exact values from the simulator. Do not copy it and do not imitate it. Leave that one rule in the simulator, finish the rest of the part, and mark the part as waiting.
Shared files (ds/src/index.ts, ds/src/domains.ts, tools/ds-gates/config.json, the gallery lists, sim.css): touch only your own lines. Do not reorder or reformat.
When you merge origin/main and there is a conflict:
- config.json, index.ts, domains.ts and the gallery lists: all agents add at the end of the same lists, so keep the additions of both sides. Then check that no name of yours and no name from origin/main is missing, and that the file still parses.
- sim-shape-baseline.txt: take the origin/main version, then run ds-sim-shape.py --prune. Never merge it by hand.
- sim.css: a rule that one side deleted stays deleted.

PART 1: P09, the visitor card and sign-in sheets
FROM: ds/sim/src/screens/market/MarketNextHome.tsx, MarketSheets.tsx, GuestDelivery.tsx, market.css and one rule in sim.css
CLASSES: sim-delivery-cta°, sim-guest-h2, sim-guest-hero, sim-login-sheet, sim-login-sheet__body, sim-login-sheet__title
TO: GuestShell, as new pieces of it
- Owner choice: the simulator look for the visitor card.
- Also from appendix 3: .sim-guest-tiles .mds-tile-action-text. Agent 4 adds the Tile option; use it if it is on main.
- Gallery: screens/ask/guest-entry.tsx calls it.

PART 2: P13, market home and all sections
FROM: ds/sim/src/screens/market/MarketNextHome.tsx, MarketNextAllSections.tsx, MarketNextSection.tsx, MarketNextFlow.tsx, MarketScreens.tsx and market.css
CLASSES: sim-market-empty, sim-market-search-line°, sim-next-allfilters, sim-next-catalog__group°, sim-next-categories, sim-next-toolrow, sim-next-toolrow__count, sim-next-topbar°, sim-next-topbar__back°, sim-next-topbar__title°, sim-usage-exit°
TO: new component MarketHead («كل الأردن» row with its counter, section head, all-filters button) and CatalogList (the list of sections)
- Section pictures come from the library. EXPECTED CHANGE: only those pictures, if they differ today.
- The listings, the filters and the page order stay in the simulator.
- MarketScreen.tsx and ListingDetailScreen.tsx are old and removed later. Leave a class they still need and say so.

PART 3: P15, add and edit a listing
FROM: ds/sim/src/screens/market/ListingEditorScreen.tsx, MarketSheets.tsx and market.css
CLASSES: sim-editor-bar, sim-editor-bar__title, sim-editor-body, sim-editor-error°, sim-editor-exit, sim-editor-exit__title, sim-editor-help°, sim-editor-note, sim-editor-preview__label, sim-editor-preview__line, sim-editor-progress, sim-editor-progress__part, sim-editor-summary__group, sim-editor-summary__value, sim-market-option°, sim-market-option__name°
TO: new component ListingEditor pieces: head with steps bar, notes and summary, preview, options
- EXPECTED CHANGE: the exit window. Owner choice: the library Sheet from the bottom, with the same three buttons and the same words. Not ConfirmSheet. Nothing else changes.
- The draft, the checks and the steps stay in the simulator.

PART 4: P16, my listings
FROM: ds/sim/src/screens/market/SupplierListings.tsx and market.css
CLASSES: sim-market-group__count, sim-market-group__title, sim-market-mine__empty°, sim-market-start__title°, sim-market-stats
TO: new component ListingGroupHead for the group title and its count; EmptyState for the empty list; the seller start card beside it
- Owner choice: the group title is the simulator look.
- EXPECTED CHANGE: the empty list. Owner choice: the library EmptyState. Nothing else changes.
- The two only-child button rules in appendix 3 stay.

PART 5: P17, market sheets and the results line
FROM: ds/sim/src/screens/market/MarketSheets.tsx, MarketNextSection.tsx, delivery/parts.tsx, market.css
CLASSES: sim-allfilters__group-label°, sim-filter-check, sim-location-letter°, sim-market-count-line, sim-market-detail__fixed, sim-market-detail__note, sim-market-reported°, sim-result-line__count
TO: ResultLine, SearchFilters and ListingGroupHead; the chosen mark, the location letter and «أُبلغ عنه» as options of the component they sit in
- EXPECTED CHANGE: the results line and the filters use the library look, which is newer. The group title stays the simulator look.
- Gallery: lab-result-line in domains/delivery.tsx calls ResultLine.

PART 6: P18, search
FROM: ds/sim/src/screens/search/SearchNext.tsx, screens/barSearch.tsx, MarketNextFlow.tsx, the P18 rules in sim.css and one in motion.css
CLASSES: sim-barsearch-cat°, sim-barsearch-cats°, sim-barsearch-hit°, sim-searchnext-applied__chip°, sim-searchnext-applied__count°, sim-searchnext-cat, sim-searchnext-group, sim-searchnext-group__count, sim-searchnext-group__title, sim-searchnext-hit, sim-searchnext-recent__press°, sim-searchnext-recent__remove°, sim-searchnext-recents-head°, sim-searchnext-scope, sim-searchnext-state, sim-searchnext-state--hint, sim-searchnext-thumb, sim-sr-only
TO: new component SearchResults (groups, rows, pictures, «بحثت عنه», no results, word chip, market sections). The search field is PageSearch.
- The search itself and the results stay in the simulator.
- EXPECTED CHANGE: only the search field, if it differs today. The library one is the newer.
- Also from appendix 3: the .sim-searchnext-group rules on ObjectRow. Agent 1 adds the option; use it if it is on main.
- .sim-barsearch-cat, .sim-barsearch-cats and .sim-market-search-line are dead: do not move them.

PART 7: P19, the bar logo and the menu dot
FROM: ds/sim/src/shell/BarLogo.tsx, screens/parts.tsx and two rules in sim.css
CLASSES: sim-bar-logo, sim-bell-dot
TO: options of ContextBar
- AskButton belongs to agent 5 and MicroLogo to agent 2. Use them as they are.
- Do not change any logo drawing.
- motion/logoRefs.ts reads the logo element. Keep it working.

PART 8: P31, the steps bar of forms
FROM: ds/sim/src/screens/driver/DriverApplyScreens.tsx, owner/BookingFormScreen.tsx and sim.css
CLASSES: sim-steps__count, sim-steps__fill, sim-steps__track
TO: new component FormSteps (the count and the bar)
- StepList and StatusTrack are different pieces. Do not use them.

PART 9: P32, the driver file
FROM: ds/sim/src/screens/owner/DriverFileScreen.tsx, driver/DriverScreens.tsx, reviewer/AdminScreens.tsx and sim.css
CLASSES: sim-driverfile-doc, sim-driverfile-fact, sim-driverfile-fact-label, sim-driverfile-fact-value, sim-driverfile-meta, sim-driverfile-name, sim-driverfile-photo, sim-driverfile-photo__initial, sim-driverfile-prices-note, sim-driverfile-rating, sim-driverfile-star, sim-entity-header__name, sim-entity-header__ratingcount, sim-entity-header__ratingnum
TO: new component DriverFile (head, facts, documents); the rating becomes the look of RatingStars
- Owner choice: the simulator look for the rating. Put it in RatingStars itself, so there is one rating in the library. DriverCard uses it too.
- This is the one allowed change to a default. EXPECTED CHANGE in the gallery: RatingStars and DriverCard. In the simulator: none.
- Gallery: lab-driver-grid in domains/delivery.tsx calls the components.

PART 10: P33, delivery and driver pieces
FROM: the files of P33 in appendix 5, delivery/parts.tsx, owner/BalancesScreen.tsx and sim.css
CLASSES: sim-apply-doc°, sim-apply-line, sim-bookingdetail-note, sim-delivery-cells°, sim-driver-acceptall°, sim-driver-pinned°, sim-driverpick-caption°, sim-driverpick-route°, sim-fav-toggle°, sim-fav-toggle--on°
TO: as written in appendix 5: FilterChips, IconButton, RouteLine, InlineBanner, ObjectRow
- EXPECTED CHANGE: the «توقف الاستقبال» notice. Owner choice: the library InlineBanner. Nothing else changes.
- Leave three classes for P34: .sim-apply-line, .sim-bookingdetail-note, .sim-driverpick-caption. They are part of P34 itself and become the one shared help text there. They are not "waiting".
- Also from appendix 3: .mds-balance-facts and .mds-balance-head («مبالغ عند السائقين»).
- ObjectRow options come from agent 1. Use them if they are on main.
- Save button for a driver: IconButton belongs to agent 2. Use it as it is, and write a request if it differs.

PART 11: P27, details of the main screens
FROM: the files of P27 in appendix 5
CLASSES: sim-expiry__badge°, sim-expiry__state°, sim-hero-delta, sim-hero-link, sim-object-row-caption-inline, sim-situation-line°
TO: HeroSurface, ObjectRow and NextActionCard, as in appendix 5
- The comparison line and the link are options that agent 2 adds to HeroSurface. Use them if they are on main.
- The quiet day line .mds-day-quiet in TodayScreen.tsx and PanelScreens.tsx becomes one library piece. In PanelScreens.tsx change only that line.
- .sim-expiry__badge and .sim-expiry__state are dead: do not move them.
- If P27 is still waiting for an option at the end, write it as waiting.

DO NOT TOUCH
- MarketDetailKit (agent 4), the ask screens (agent 5), the start screens (agent 2).
- .sim-form-help, .sim-form-section*, .sim-delivery-empty* and .sim-entity-title: they belong to P34, a later order.
- docs/design-system/tokens.json, logo files, components/ and shared/ (old library), gh-pages, feature flags, the gate script and its exempt list.
- ds/dist, previews/ds-lab/standalone.html and MANIFEST.json. The supervisor regenerates them. A check that fails only because they are old is expected: write its name.
- No test is deleted, skipped or weakened. A test that looks for an old class name may look for the new one; what it checks stays the same.
- No publishing, no pull request, no force-push, no branch deletion. Do not open the Micro app repository.
- A problem outside this order is one line in the report. Do not fix it.

CHECKS, ONCE PER PART
typecheck, lint, the tests of what you changed, and ds-sim-shape.py.

PICTURES
- Once, before any change: the "before" pictures of all your parts, from a build of origin/main. Every state you can open, at 360x780, and the main state also at 320x780 and at 360x780 with 200% font.
- Right after part 1: its "after" pictures, because the supervisor merges it first. The other parts: "after" once, at the end.
- Compare pixel by pixel. The expected difference is 0, except where the part says "EXPECTED CHANGE". Any other difference is a mistake: fix the move, not the picture.
- Every EXPECTED CHANGE is its own commit, after the commit that moves the rest of the part, titled "<part> EXPECTED CHANGE: <name>". The owner approves each one by picture before it is merged, so the part must work without it. Put its two pictures, same state and same size, in docs/plans/design-system-batch2/one-copy/<part number>/expected/ as <name>-before.png and <name>-after.png.
- Put them in docs/plans/design-system-batch2/one-copy/<part number>/.

CHECKS, ONCE AT THE END
Library tests, both simulator test projects, typecheck, lint and build in ds and ds/sim, and the quick check-all. Merge origin/main, save, and wait for the sim-shape run on your last commit. It must be green. One test fails on main already: src/screens/market/detail.test.tsx "M-09". Do not investigate it. Three static gates also fail on main already: ds-props, ds-copy and ds-dup. Compare your result with origin/main: you may not add a new failure line.

REPORT, SHORT, IN ARABIC
1. A table, one row per part: the commit on save/agent-3, the component, done or waiting, pixel difference.
2. For every part, the output of grep for its classes in ds/sim/src and ds/lab/src. It must be empty, or the reason for each line.
3. Numbers added to raw_values_allowlist, with the reason.
4. The gate totals before and after.
5. Unseen states (°) you could not open, by name.
6. Waiting: a table with the part, what is left in the simulator (class or rule), what it waits for (component and option, with the exact values), and who owns it. The supervisor copies it into ONE-COPY.md, and it is closed before P34.
7. Every EXPECTED CHANGE: part number, name, commit, its two pictures.
8. What you did not do or could not check, and your questions.
9. git ls-remote of save/agent-3.
Then stop.

REPO LINK AND TOKEN:
