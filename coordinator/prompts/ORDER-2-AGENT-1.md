You are Agent 1. Repo: Qays7753/micro-ui-design-system. This is one complete order: move five parts, and add options that other agents need. Do the parts in order, work to the end, and do not stop to ask. Write questions in the report and continue with the rest. Write the report in Arabic. It replaces any earlier order.

THE GOAL
The library ds/src is the only place where a shape is drawn. The simulator ds/sim keeps data, state, events and the order of pieces on a page, and imports every shape from the library. The gallery ds/lab shows the library component itself, never its own drawing of it. You move approved code AS IT IS. Do not redraw it, improve it, round it or change its words.

START
1. Fresh clone. git checkout main. Confirm that AGENTS.md starts with «القواعد الأولى» and that tools/ds-gates/ds-sim-shape.py and ds/src/components/HelpPage/ exist. If one is missing, stop and report.
2. Read only: AGENTS.md, coordinator/AGENT-RULES.md, and in coordinator/ONE-COPY.md: the rules, the approved changes, the rows of your parts (P02, OPTIONS, P03, P12, P29, P30), and appendixes 1, 3, 4, 10, 12 and 13. Then the files named below.
3. Install: npm ci at the root, uv sync, then ds/ and ds/sim, each with its own package manager and lockfile.
4. Look at how HelpPage and OrdersCalendar were moved. Do yours the same way.

YOUR BRANCH AND SAVING
- You push to save/agent-1 only. Never push to main. The supervisor checks every part and merges it.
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
You may edit only the files of these existing components: ObjectRow, EntityMark, Toast, Surface, Section, TextField, Sheet, ConfirmSheet, ObjectSheet, SidePanel, ProjectSwitcher, EmptyState, ErrorState, Skeleton, Switch, Toggle, Checkbox, Radio, Well, PhotoCrop, NotificationsPage, NotificationBanner, NotificationCenter, NotificationRow, NotificationsBell, NotificationsButton, PermissionNotice.
Any other library component has another owner (appendix 12). Use it as it is. If it lacks something, write in the report: the component, the missing option, and the exact values from the simulator. Do not copy it and do not imitate it. Leave that one rule in the simulator, finish the rest of the part, and mark the part as waiting.
Shared files (ds/src/index.ts, ds/src/domains.ts, tools/ds-gates/config.json, the gallery lists, sim.css): touch only your own lines. Do not reorder or reformat.
When you merge origin/main and there is a conflict:
- config.json, index.ts, domains.ts and the gallery lists: all agents add at the end of the same lists, so keep the additions of both sides. Then check that no name of yours and no name from origin/main is missing, and that the file still parses.
- sim-shape-baseline.txt: take the origin/main version, then run ds-sim-shape.py --prune. Never merge it by hand.
- sim.css: a rule that one side deleted stays deleted.

PART 1: P02, the side menu «حسابي»
FROM: ds/sim/src/screens/panel/PanelScreens.tsx (K01Body, PanelRow, PanelSection) and PanelScreens.css
CLASSES: sim-apanel-account, sim-apanel-avatar-badge, sim-apanel-avatar-letter, sim-apanel-caption, sim-apanel-card, sim-apanel-layer, sim-apanel-pad, sim-apanel-photo, sim-apanel-photo-head, sim-apanel-photo-ic, sim-apanel-photo-img, sim-apanel-photo-note, sim-apanel-photo-title, sim-apanel-picked, sim-apanel-row, sim-apanel-row--f24, sim-apanel-row-circle, sim-apanel-row-danger, sim-apanel-row-icon, sim-apanel-row-line, sim-apanel-row-square, sim-apanel-row-square-letter, sim-apanel-row-title, sim-apanel-section, sim-apanel-version
TO: new component AccountMenu. The frame stays SidePanel, the project switcher stays ProjectSwitcher.
- Includes the account card, the row with its coloured circle, the section titles, the photo sheet content and the version line.
- The list of rows, their order and their events stay in the simulator.
- Gallery: panel-pages.tsx and the lab-account-*, lab-side-panel-* and lab-panel-* samples in App.tsx call it.

PART 2: OPTIONS, options for other agents
- One commit, right after P02. Each is additive, the default look does not change, and each gets a gallery state. Use these exact values from the simulator:
- SidePanel: an option for a body with padding 0 (from .sim-start-j12-shell .mds-side-panel-body). For agent 2. Do not delete the simulator rule.
- ObjectRow: an option for padding-block 8px with the text at flex 1 1 0 and min-inline-size 0 (from .sim-searchnext-group). For agent 3.
- ObjectRow: an option for padding-inline 0 (from .sim-ask-first .mds-object-row). For agent 5.
- ObjectRow: an option for plain text at the row end in caption size and secondary colour (from .sim-driverpick-route). For agent 3.
- ObjectRow: padding 8px 0 for a document row (from .sim-apply-doc). If one of the options above already gives it, do not add another.
- Sheet: every full sheet wraps a long title, white-space: normal (from .mds-sheet--size-full .mds-sheet-title-full). The simulator applies it to every full sheet, so put it in Sheet.css itself and delete the simulator rule. This is the one allowed change to a default.
- EntityMark: the driver picture shown when there is no photo. Read it in DriverFileScreen.tsx and sim.css (P32 classes). If EntityMark already has the same picture, write that and add nothing. For agent 3.
- If one of these options already exists under another name, do not add a second one. Write its name in the report.

PART 3: P03, the account pages and data wipe
FROM: ds/sim/src/screens/panel/PanelScreens.tsx (K05 to K10, SubPage, SubCard, SubRow, PageSection, DevicesSection), ProjectDataSheets.tsx, PanelScreens.css
CLASSES: sim-ppage, sim-ppage-avatar, sim-ppage-avatar--photo, sim-ppage-card--center, sim-ppage-card--lede, sim-ppage-card--logo, sim-ppage-card--photo, sim-ppage-caret, sim-ppage-dl-done, sim-ppage-name-edit°, sim-ppage-note, sim-ppage-photo-lg, sim-ppage-row, sim-ppage-row-ic, sim-ppage-section, sim-ppage-textbtn, sim-ppage-textbtn--primary°, sim-ppage-title, sim-ppage-value-editable, sim-ppage-value-fixed, sim-ppage-version, sim-wipe-count, sim-wipe-keep, sim-wipe-what
TO: new component AccountPage (page, card, row, section, note), and WipeSummary for the counts and warning
- The account data, the wipe steps and the download stay in the simulator.
- .sim-danger is used only here and moves with this part.
- Also from appendix 3: the rule "body .mds-sheet" (the sheet above the account page) goes into the library, and the note rule inside .sim-ppage-security.
- The rules .sim-ppage-security > .mds-inline-banner and > .mds-section stay: they are gaps between pieces.

PART 4: P12, choose a photo before cropping
FROM: ds/sim/src/screens/help/PhotoCropScreen.tsx and the .sim-photocrop rules in sim.css
CLASSES: sim-photocrop, sim-photocrop__input, sim-photocrop__pick, sim-photocrop__pick-btn, sim-photocrop__pick-cancel, sim-photocrop__pick-error°, sim-photocrop__pick-title, sim-photocrop__source°
TO: new component PhotoPick. The cropping itself is already PhotoCrop in the library and stays as it is.
- Reading the file stays in the simulator.

PART 5: P29, the «تم الحفظ» message
FROM: ds/sim/src/screens/SavedNotice.tsx and the .sim-saved-notice rules in sim.css
CLASSES: sim-saved-notice°, sim-saved-notice--closing°, sim-saved-notice__text°
TO: Toast
- Toast was already adjusted to match this message. Compare size, colour, text and movement. If they are equal, call Toast and delete the drawing. If something differs, add it to Toast as an option with the simulator values, because the simulator is the approved one here.
- When it shows, «تراجع» and «عرض» stay in the simulator.

PART 6: P30, the morning message in notifications
FROM: ds/sim/src/screens/NotificationsScreen.tsx and the .sim-morning-message rules in sim.css
CLASSES: sim-morning-message-button, sim-morning-message-line, sim-morning-message-title
TO: new component MorningMessage
- Also from appendix 3: .sim-notifications-undo .mds-toast becomes an option of Toast.
- The rule that makes the notifications list fill the page height stays in the simulator.

DO NOT TOUCH
- HelpPage, OrdersCalendar, ds/sim/src/screens/settings/SettingsScreens.tsx and AccountPanel.tsx (old, removed later), InstallSheet.tsx (agent 4).
- The "later" label (.sim-later*), it is a simulator tool.
- docs/design-system/tokens.json, logo files, components/ and shared/ (old library), gh-pages, feature flags, the gate script and its exempt list.
- ds/dist, previews/ds-lab/standalone.html and MANIFEST.json. The supervisor regenerates them. A check that fails only because they are old is expected: write its name.
- No test is deleted, skipped or weakened. A test that looks for an old class name may look for the new one; what it checks stays the same.
- No publishing, no pull request, no force-push, no branch deletion. Do not open the Micro app repository.
- A problem outside this order is one line in the report. Do not fix it.

CHECKS, ONCE PER PART
typecheck, lint, the tests of what you changed, and ds-sim-shape.py.

PICTURES
- Once, before any change: the "before" pictures of all your parts, from a build of origin/main. Every state you can open, at 360x780, and the main state also at 320x780 and at 360x780 with 200% font.
- Right after parts 1 and 2 (P02 and OPTIONS): the "after" pictures of both together, and the gallery pictures of every option, because the supervisor checks and merges these two first. The other parts: "after" once, at the end.
- Compare pixel by pixel. The expected difference is 0, except where the part says "EXPECTED CHANGE". Any other difference is a mistake: fix the move, not the picture.
- Every EXPECTED CHANGE is its own commit, after the commit that moves the rest of the part, titled "<part> EXPECTED CHANGE: <name>". The owner approves each one by picture before it is merged, so the part must work without it. Put its two pictures, same state and same size, in docs/plans/design-system-batch2/one-copy/<part number>/expected/ as <name>-before.png and <name>-after.png.
- Put them in docs/plans/design-system-batch2/one-copy/<part number>/.

CHECKS, ONCE AT THE END
Library tests, both simulator test projects, typecheck, lint and build in ds and ds/sim, and the quick check-all. Merge origin/main, save, and wait for the sim-shape run on your last commit. It must be green. One test fails on main already: src/screens/market/detail.test.tsx "M-09". Do not investigate it. Three static gates also fail on main already: ds-props, ds-copy and ds-dup. Compare your result with origin/main: you may not add a new failure line.

REPORT, SHORT, IN ARABIC
1. A table, one row per part: the commit on save/agent-1, the component, done or waiting, pixel difference.
2. For every part, the output of grep for its classes in ds/sim/src and ds/lab/src. It must be empty, or the reason for each line.
3. Numbers added to raw_values_allowlist, with the reason.
4. The gate totals before and after.
5. Unseen states (°) you could not open, by name.
6. Waiting: a table with the part, what is left in the simulator (class or rule), what it waits for (component and option, with the exact values), and who owns it. The supervisor copies it into ONE-COPY.md, and it is closed before P34.
7. Every EXPECTED CHANGE: part number, name, commit, its two pictures.
8. What you did not do or could not check, and your questions.
9. git ls-remote of save/agent-1.
Then stop.

REPO LINK AND TOKEN:
