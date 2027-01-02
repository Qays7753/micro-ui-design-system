You are Agent 1. Repo: Qays7753/micro-ui-design-system. This is one complete order with four parts, 0 to 3. Do them in order, work to the end, and do not stop to ask. Write any question in the report and continue with the rest. Write the report in Arabic.

THE GOAL
The library ds/src is the only place where a shape is drawn. The simulator ds/sim keeps data, state, events and the order of pieces on a page, and imports every shape from the library. You move approved code AS IT IS. Do not redraw it, improve it or rename its words.

START
1. Fresh clone. git checkout main. Confirm coordinator/ONE-COPY.md and ds/src/components/OrdersCalendar/ exist on main. If either is missing, stop and report: the calendar merge has not happened yet.
2. Read only: AGENTS.md, coordinator/ONE-COPY.md (rules, the P10 row, appendixes 4 and 9), and the files named below.
3. Install: npm ci at the root, uv sync, then the dependencies inside ds/ and ds/sim with each folder's own package manager and lockfile.

SAVING
- Save to branch save/agent-1 by hand after every finished step, and automatically in the background every 10 minutes. No checks before a save. Restart the loop at the start of each part if it died.
- To save, build a commit from a temporary index (GIT_INDEX_FILE) whose parents are the last save and HEAD, then push it to save/agent-1. Never force-push. Outside that temporary index, never use git add -A.
- The token is used only in the push command. Never write it into a file, a git remote, a log or the report.
- If a save fails three times, stop and say so.

PART 0: TWO SMALL FAILURES THAT ARE ALREADY ON MAIN
In ds/, typecheck and lint fail today. Fix only these two, with no visual change, in one commit:
- Typecheck: ds/lab/src/screens/ask/start-j05-roles.tsx line 43 (TS7053). Fix the type. No "any", no ts-ignore.
- Lint: ds/src/components/ChartLine/ChartLine.tsx line 129, a hook that runs after a conditional return. Move the hook above the return. No lint-disable.
Run the ChartLine tests, typecheck and lint in ds. This commit goes to main together with part 1.

PART 1: THE GATE
Create:
- tools/ds-gates/ds-sim-shape.py (Python standard library only, under 30 seconds)
- tools/ds-gates/sim-shape-baseline.json
- .github/workflows/sim-shape.yml, with one job named exactly: sim-shape
What it scans: every .css, .ts and .tsx file under ds/sim/src, except *.test.ts(x).
What it records, as a list of entries per file (not only a count):
- CSS: every declaration of color, fill, stroke, background*, border*, outline*, box-shadow, text-shadow, filter, backdrop-filter, opacity, font*, line-height, letter-spacing, text-decoration*, padding*, animation*, transition*. Entry = at-rule + selector + property + value. Also every rule whose selector contains a library class (.mds-).
- TSX: every inline style with any of those properties, including style objects kept in a constant, and every <svg>, <path>, <circle>, <rect>, <line>, <polyline>, <polygon>.
Rules:
- An entry that is not in the baseline fails, even when the total did not change. Changing a value is a new entry, so it fails.
- A new file with any entry fails.
- An entry that disappeared fails until it is removed from the baseline, so the number only goes down.
- In CI, compare with the baseline and the exempt list stored on origin/main, not only the ones in the commit. The commit's baseline must be a subset of main's, and its exempt list must not be longer than main's. Only when main has no baseline yet, accept the first one.
- Print the total, and for every failure: file, line, entry.
Exempt files, by exact name, with no wildcard (simulator tools, they stay in the simulator):
shell/SimPanel.tsx, shell/SimBar.tsx, shell/TasksSheet.tsx, shell/WhatsNewSheet.tsx, shell/RoleScreen.tsx, shell/VersionBadge.tsx, screens/start/StartShow.tsx, screens/start/StartShow.css, motion/lab/MotionLab.tsx, tasks/tasks.ts.
Their CSS inside sim.css is not exempt. It is recorded like the rest.
Workflow: runs on push to every branch and on pull_request, full git history, permissions contents: read, runs only this gate.
Also add the gate to tools/check-all.py beside ds-sim-raw.
The old gate ds-sim-raw fails on main today: sim.css outsideOverrides is 23, pinned 21. Set that one pin to 23 once. Do not change any other pin upward.
Proof that it rejects:
- Add --prove to the gate with four bad examples: a new CSS colour, an inline style, an <svg>, and a swap (one entry removed, another added, same total). Each must be rejected, and one clean example must pass.
- Create branch proof/sim-shape from your gate commit. Add one commit with three violations: a CSS declaration in ds/sim/src/sim.css, an inline style in ds/sim/src/screens/owner/TodayScreen.tsx, and an <svg> in any screen. Push it. The GitHub run must be red and must name all three. Keep that branch. Never merge it.
If the push is refused because the token may not change workflows, keep the file in the commit you save locally, continue with parts 2 and 3 without the workflow file in the pushed commits, and put the refusal text at the top of the report.

PART 2: FLAGS ON MAIN = PUBLISHED VERSION
File: ds/sim/src/state/featureFlags.ts. I checked that only ds/sim imports it and that ds/src reads no flag.
1. PAYMENTS_REVIEW_READY stays true. PROJECT_SWITCH_READY stays false.
2. These seven become true in the normal build: START_FLOW_READY, MARKET_NEXT_READY, MONEY_NEXT_READY, NOTIFY_ORDERS_NEXT_READY, SEARCH_NEXT_READY, PANEL_NEXT_READY, DASHBOARD_NEXT_READY.
3. This breaks old tests that check the old screens. Do not delete, skip or weaken any of them. This way was tried and works:
   const LEGACY_SCREENS = import.meta.env.VITE_SIM_LEGACY_SCREENS === '1';
   export const START_FLOW_READY = LEGACY_SCREENS ? <its current expression> : true;   (same for the other six)
   Then run the 71 files listed in coordinator/ORDER-1-legacy-tests.txt in a second vitest project that sets VITE_SIM_LEGACY_SCREENS=1, and every other test file in the normal project. `npm test` in ds/sim runs both.
4. Expected: everything passes except one test that already fails on main today: src/screens/market/detail.test.tsx, the "M-09" test. Do not investigate it. A test that only times out under load is run again alone.
5. Delete no old screen. That is a separate order later.
6. If you use ds/tools/design-standard-check.py or a probe that reads these flags, adapt nothing in it. Write its name in the report.

PART 3: MOVE P10, THE HELP PAGE, AND NOTHING ELSE
Take the "before" pictures from the build that has part 2 and not part 3.
FROM:
- ds/sim/src/screens/help/HelpScreen.tsx: the «اسأل مايكرو» card, the two section headings, the questions card with its arrow and open/close, and the «تواصل معنا» card.
- ds/sim/src/sim.css: every rule starting with .sim-help- (two places in the file), and .sim-screen__body--flow, which only this screen uses.
TO: ds/src/components/HelpPage/ with HelpPage.tsx, HelpPage.types.ts, HelpPage.css, HelpPage.states.ts, HelpPage.test.tsx, README.md, index.ts. Export it the way OrdersCalendar is exported. Use ds/src/components/OrdersCalendar/ as the example for structure.
How:
- Same elements, same order, same CSS values. Only the class prefix changes from sim-help to mds-help. The gap 0 of --flow moves into the component.
- Keep ObjectRow, MicroLogo and BackIcon as they are used now.
- Keep the two drawings (the arrow and the chat bubble) with the exact path data. The library ChevronDownIcon is slightly different, so do not swap it in. If a gate refuses a raw <svg> in a component, put the exact path in ds/src/icons as its own icon.
- One question open at a time. The third one is open at first. Opening one closes the other. A second press closes it.
- All words, questions and answers come in through props. The component has no WhatsApp link, no store and no navigation.
STAYS IN THE SIMULATOR (HelpScreen.tsx): HELP_FAQ and the words, the WhatsApp number and window.open, opening «اسأل», SimEdgeBack, ContextBarShell, the sim-screen wrapper, and the data-sim-screen-body="help" attribute.
DELETE from the simulator, in the same commit: the old markup and the CSS rules listed above. Remove their entries from the gate baseline. Delete nothing else.
Show HelpPage in the library gallery with real states: as it opens, another question open, all closed.
The tests in HelpAndInstall.test.tsx must pass without changing what they check. Add one short library test for open/close only.

DO NOT TOUCH
- PhotoCropScreen.tsx and InstallSheet.tsx (other parts, same folder), OrdersCalendar, any other simulator screen or CSS block, docs/design-system/tokens.json, logo files, components/ and shared/ (old library), gh-pages.
- No publishing, no pull request, no force-push, no branch deletion. Do not open the Micro app repository.
- A problem you notice outside this order is one line in the report. Do not fix it.

CHECKS, ONCE PER PART
typecheck, lint, and the tests of what you changed.

CHECKS, ONCE AT THE END
1. Library tests, both simulator test projects, typecheck, lint and build in ds and ds/sim, and the quick check-all.
2. Regenerate once: ds/dist, previews/ds-lab/standalone.html, MANIFEST.json.
3. Pictures of the help page before and after, same build flags: 360x780, 320x780, and 360x780 with 200% font. In each: as it opens, first question open, scrolled to the bottom. Compare pixel by pixel. The expected difference is 0. Put them in docs/plans/design-system-batch2/one-copy/P10/.
4. Open the help page both ways: from the side menu, and directly with ?extra=help. Press «اسأل مايكرو», a question, «تواصل معنا» and back.

PUSHING TO MAIN
git fetch origin main and merge it. Push the commit to save/agent-1 first and wait for the sim-shape run on that commit to be green. Then push the same commit to main. Three pushes at most: after part 1, after part 2, at the end. Update only the P10 row in coordinator/ONE-COPY.md to «على main، ينتظر فحص المشرف».

REPORT, SHORT, IN ARABIC
1. Commit of each part on main, confirmed with git ls-remote.
2. The gate: total number now, number after P10, link to the green run, link to the red run on proof/sim-shape, and the three lines it printed.
3. Flags: the final values, and test numbers of the two projects.
4. P10: the files created, the lines deleted from the simulator, and the result of
   grep -rn "sim-help\|sim-screen__body--flow" ds/sim/src
   which must print nothing.
5. The pixel difference of each picture.
6. What you did not do or could not check, and your questions.
Then stop.

REPO LINK AND TOKEN:
