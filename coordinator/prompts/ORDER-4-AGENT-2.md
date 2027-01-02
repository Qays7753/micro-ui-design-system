You are Agent 2. Repo: Qays7753/micro-ui-design-system. This is one complete order: move five parts, and add options that other agents need. Do the parts in order, work to the end, and do not stop to ask. Write questions in the report and continue with the rest. Write the report in Arabic. It replaces any earlier order.

THE GOAL
The library ds/src is the only place where a shape is drawn. The simulator ds/sim keeps data, state, events and the order of pieces on a page, and imports every shape from the library. The gallery ds/lab shows the library component itself, never its own drawing of it. You move approved code AS IT IS. Do not redraw it, improve it, round it or change its words.

START
1. Fresh clone. git checkout main. Confirm that AGENTS.md starts with «القواعد الأولى» and that tools/ds-gates/ds-sim-shape.py and ds/src/components/HelpPage/ exist. If one is missing, stop and report.
2. Read only: AGENTS.md, coordinator/AGENT-RULES.md, and in coordinator/ONE-COPY.md: the rules, the approved changes, the rows of your parts (P05, OPTIONS, P07, P06, P08, P28), and appendixes 1, 3, 4, 10, 12 and 13. Then the files named below.
3. Install: npm ci at the root, uv sync, then ds/ and ds/sim, each with its own package manager and lockfile.
4. Look at how HelpPage and OrdersCalendar were moved. Do yours the same way.

YOUR BRANCH AND SAVING
- You push to save/agent-2 only. Never push to main. The supervisor checks every part and merges it.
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
You may edit only the files of these existing components: Button, IconButton, ActionBar, StepList, StartArt, StartCard, SlideName, GoogleSignInSlot, MicroLogo, MicroLogoFirst, HeroSurface, TabBar, QuickActions, ChoiceGrid, Metric, AmountVisibilityToggle, ChartBalance, ChartBars, ChartCard, ChartLine, ChartQuad, ChartRanked, ChartRing, ChartStacked, ChartTanks, InsightCard, Statement, SaveState.
Any other library component has another owner (appendix 12). Use it as it is. If it lacks something, write in the report: the component, the missing option, and the exact values from the simulator. Do not copy it and do not imitate it. Leave that one rule in the simulator, finish the rest of the part, and mark the part as waiting.
Shared files (ds/src/index.ts, ds/src/domains.ts, tools/ds-gates/config.json, the gallery lists, sim.css): touch only your own lines. Do not reorder or reformat.
When you merge origin/main and there is a conflict:
- config.json, index.ts, domains.ts and the gallery lists: all agents add at the end of the same lists, so keep the additions of both sides. Then check that no name of yours and no name from origin/main is missing, and that the file still parses.
- sim-shape-baseline.txt: take the origin/main version, then run ds-sim-shape.py --prune. Never merge it by hand.
- sim.css: a rule that one side deleted stays deleted.

PART 1: P05, the dashboard
FROM: ds/sim/src/screens/indicators/DashboardNext.tsx, dashboardNext.css, IndicatorPages.tsx and the three P05 rules in sim.css
CLASSES: sim-dash, sim-dash-bar-now, sim-dash-bar-prev, sim-dash-bars-axis, sim-dash-bubble, sim-dash-card, sim-dash-day, sim-dash-day-name--today, sim-dash-days, sim-dash-delta, sim-dash-empty, sim-dash-eye, sim-dash-gridline, sim-dash-hero, sim-dash-hero-area, sim-dash-hero-axis, sim-dash-hero-big, sim-dash-hero-legend, sim-dash-hero-line-draw, sim-dash-hero-now, sim-dash-hero-two, sim-dash-hero-value, sim-dash-legend, sim-dash-legend-i--prev, sim-dash-legend-i--this, sim-dash-links, sim-dash-needs-dot, sim-dash-needs-dot--problem, sim-dash-needs-row, sim-dash-sales-total, sim-dash-sub, sim-dash-title, sim-position-caption°, sim-sheet-note°, sim-sheet-period°
TO: HeroSurface and the Chart* components for what they already have; new component AttentionRows for the «يتطلب إجراءً» rows with their dot
- HeroSurface already has the two-line profit card and the loss card. ChartBars already has the two-week bars. First compare them with the simulator. Call them where they are equal; where they differ, the simulator look wins as an option.
- The empty state uses EmptyState.
- Also from appendix 3: .sim-dash-hero .mds-amount-visibility-toggle disappears when HeroSurface is used.
- DashboardScreen.tsx is the old dashboard, removed later. Do not change it; leave a rule it still needs and say so.
- Gallery: domains/dashboard.tsx calls the components.

PART 2: OPTIONS, options for other agents
- One commit, right after P05. Each is additive and the default look does not change:
- HeroSurface: the comparison line (from .sim-hero-delta) and the link on the dark card (from .sim-hero-link and its ::before touch area). For agent 3. Do not delete the simulator rules.
- Button: a quiet danger look, surface background with a hairline surface-edge border (from .sim-edit-act:not(.sim-edit-act--confirm) .mds-button--danger). For agent 4. Do not delete the simulator rule.
- If an option already exists under another name, do not add a second one. Write its name.

PART 3: P07, the start and sign-in screens
FROM: ds/sim/src/screens/start/StartFlow.tsx, StartShell.tsx, StartProjectName.tsx and StartFlow.css
CLASSES: sim-start, sim-start-account-avatar, sim-start-account-card, sim-start-account-email, sim-start-account-name, sim-start-back, sim-start-backflow, sim-start-body, sim-start-fixed, sim-start-gear-icon, sim-start-gear-row, sim-start-j11-backdrop, sim-start-j11-backrow, sim-start-j11-backtitle, sim-start-j11-dim, sim-start-j11-handle, sim-start-j11-sheet, sim-start-j12, sim-start-j12-danger, sim-start-j12-group, sim-start-j12-icon, sim-start-j12-row, sim-start-j12-shell, sim-start-linkrow, sim-start-section, sim-start-skip, sim-start-sub, sim-start-terms, sim-start-time, sim-start-title, sim-start-title-welcome, sim-start-waiting-pill°
TO: new component StartShell (frame, back button, title, fixed buttons, waiting pill), StartAccountCard, and SharedDeviceMenu
- The order of the screens, moving between them and the words stay in the simulator.
- EXPECTED CHANGE: the role pictures. They come from the library (StartArt), because the simulator ones are broken. Nothing else changes.
- Also from appendix 3: .sim-start-fixed .mds-button--primary, the icon size 22 in .sim-start-fixed .mds-button-icon svg, the step-list gaps, and the banner gap above the Google slot. StepList is yours.
- SidePanel with a body of padding 0: agent 1 adds the option. Use it if it is on main.
- StartShow.tsx and StartShow.css are a simulator tool and stay.
- Gallery: domains/start.tsx, screens/ask/start-j01 to start-j16 and start-parts.tsx call the components.

PART 4: P06, the Google button, for show only
FROM: ds/sim/src/screens/start/GoogleSlotSim.tsx and StartFlow.css
CLASSES: sim-start-gbutton, sim-start-gbutton--here°, sim-start-gspinner°
TO: GoogleSignInSlot, as a clearly named demo content with its waiting state and frame
- Owner decision: for show only. The README and the type comment must say that the real app puts the real Google button in the slot and never uses this one.

PART 5: P08, the first day and the empty project
FROM: ds/sim/src/screens/start/StartHome.tsx, screens/owner/firstProject.tsx, StartFlow.css and the two P08 rules in sim.css
CLASSES: sim-first-later, sim-first-money, sim-start-j07, sim-start-j07--embedded, sim-start-j07-amount, sim-start-j07-amount-line, sim-start-j07-amount-title, sim-start-j07-bar, sim-start-j07-bar-title, sim-start-j07-icon
TO: new component OpeningMoneyCard for «كم معك الآن؟», light and dark; StartCard and StartArt for the rest
- Also from appendix 3: .sim-start-j07-amount becomes part of the card, and .sim-start-j07 .mds-tab-bar height 84 becomes an option of TabBar. Its place at the bottom of the page stays.

PART 6: P28, «أدواتي»
FROM: ds/sim/src/screens/tools/PricingSheets.tsx, PricingScreen.tsx, PricingSaved.tsx, IdeaScreen.tsx, QuantityScreen.tsx, ToolShared.tsx, pricing.css and tools.css
CLASSES: sim-pricing__components-sum°, sim-pricing__danger°, sim-pricing__field-label°, sim-pricing__line°, sim-pricing__live-caption, sim-pricing__old°, sim-pricing__toast°, sim-tool__hint-line, sim-tool__result°, sim-tool__sr-only°, sim-tool__step
TO: new component ToolResult (result, component lines and their sum, step)
- EXPECTED CHANGE: the «فُرّغت الحقول» message. The owner chose the library Toast, the dark one. Nothing else changes.
- The calculation and the drafts stay in the simulator.

DO NOT TOUCH
- ds/sim/src/motion/** (P35, a later order).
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
1. A table, one row per part: the commit on save/agent-2, the component, done or waiting, pixel difference.
2. For every part, the output of grep for its classes in ds/sim/src and ds/lab/src. It must be empty, or the reason for each line.
3. Numbers added to raw_values_allowlist, with the reason.
4. The gate totals before and after.
5. Unseen states (°) you could not open, by name.
6. Waiting: a table with the part, what is left in the simulator (class or rule), what it waits for (component and option, with the exact values), and who owns it. The supervisor copies it into ONE-COPY.md, and it is closed before P34.
7. Every EXPECTED CHANGE: part number, name, commit, its two pictures.
8. What you did not do or could not check, and your questions.
9. git ls-remote of save/agent-2.
Then stop.

REPO LINK AND TOKEN:
