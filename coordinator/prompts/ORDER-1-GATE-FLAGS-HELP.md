You are Agent 1. Repo: Qays7753/micro-ui-design-system. This is one complete order with four parts, 0 to 3. Do them in order, work to the end, and do not stop to ask. Write any question in the report and continue with the rest. Write the report in Arabic. It replaces any earlier order.

THE GOAL
The library ds/src is the only place where a shape is drawn. The simulator ds/sim keeps data, state, events and the order of pieces on a page, and imports every shape from the library. The gallery ds/lab shows the library component itself, never its own drawing of it. You move approved code AS IT IS. Do not redraw it, improve it or rename its words.

START
1. Fresh clone. git checkout main. Confirm that AGENTS.md starts with «القواعد الأولى» and that coordinator/ONE-COPY.md and ds/src/components/OrdersCalendar/ exist. If any is missing, stop and report.
2. Read only: AGENTS.md, coordinator/AGENT-RULES.md, and in coordinator/ONE-COPY.md: the rules, the approved changes, the P10 row, appendixes 4 and 9. Then the files named below.
3. Install: npm ci at the root, uv sync, then the dependencies inside ds/ and ds/sim with each folder's own package manager and lockfile.

YOUR BRANCH AND SAVING
- You push to save/agent-1 only. Never push to main. The supervisor checks every part and merges it.
- One clear commit per part. Put its number in the report. Do not wait for a merge; continue with the next part.
- Copy coordinator/save.sh to /tmp/save.sh and use it. Save by hand after every finished step, and automatically in the background every 10 minutes. No checks before a save. At the start of each part, make sure the loop is alive.
- The token is used only in the save command. Never write it into a file, a git remote, a log or the report.
- No force-push. No git add -A outside save.sh. If a save fails three times, stop and say so.
- If GitHub refuses the save because the token may not change workflows: move the workflow file to tools/ds-gates/sim-shape.workflow.yml, save again, continue, and put the refusal text at the top of the report.

PART 0: TWO SMALL FAILURES THAT ARE ALREADY ON MAIN
In ds/, typecheck and lint fail today. Fix only these two, with no visual change, in one commit:
- Typecheck: ds/lab/src/screens/ask/start-j05-roles.tsx line 43 (TS7053). Fix the type. No "any", no ts-ignore.
- Lint: ds/src/components/ChartLine/ChartLine.tsx line 129, a hook that runs after a conditional return. Move the hook above the return. No lint-disable.
Run the ChartLine tests, typecheck and lint in ds.

PART 1: THE GATE
Create:
- tools/ds-gates/ds-sim-shape.py (Python standard library only, under 30 seconds)
- tools/ds-gates/sim-shape-baseline.txt
- .github/workflows/sim-shape.yml, with one job named exactly: sim-shape

What it scans: every .css, .ts and .tsx file under ds/sim/src and ds/lab/src, except *.test.ts(x).

What it records:
- CSS, every declaration of:
  - color, fill, stroke, background*, border*, outline*, box-shadow, text-shadow, filter, backdrop-filter, opacity
  - font*, line-height, letter-spacing, text-decoration*
  - padding*
  - width, height, inline-size, block-size, and their min- and max- forms
  - animation*, transition*
  - every custom property (--*)
- CSS: every rule whose selector contains a library class (.mds-), and every @theme and @apply.
- TS and TSX: every inline style with any of the properties above, including style objects kept in a constant, style.setProperty and cssText.
- TSX: every <svg>, <path>, <circle>, <rect>, <line>, <polyline>, <polygon>.
- TSX: every Tailwind utility class in a className, including arbitrary values such as w-[120px]. Classes that start with mds-, sim-, kit-, lab-, ds-, r6-, first- or ask- are not Tailwind.

The baseline:
- One line per entry, sorted: file | at-rule | selector or element | property | value. The same entry twice in one file gets #2, #3. No line numbers inside it.
- What exists today is recorded. It may never grow.
- The tool has --prune. It only deletes lines whose entry no longer exists. It can never add a line, and there is no option that adds.
- The first baseline is made once in this order. --init refuses to run when the base commit already has a baseline.

The rules:
- An entry that is not in the baseline fails, even when the total did not change. A changed value is a new entry, so it fails.
- A new file with any entry fails.
- An entry that disappeared fails until --prune is run.
- In CI, take the baseline, the exempt list and the gate script itself from the merge-base with origin/main, not from the commit. The commit's baseline must be a subset of that baseline, and its exempt list must not be longer. Only when the merge-base has no baseline yet, use the commit's own files.
- Print the total for ds/sim/src, the total for ds/lab/src, and for every failure: file, line, entry.

Exempt files, by exact name, with no wildcard. They are simulator tools and stay in the simulator (P38):
ds/sim/src/shell/SimPanel.tsx, shell/SimBar.tsx, shell/TasksSheet.tsx, shell/WhatsNewSheet.tsx, shell/RoleScreen.tsx, shell/VersionBadge.tsx, screens/start/StartShow.tsx, screens/start/StartShow.css, motion/lab/MotionLab.tsx, tasks/tasks.ts.
Their CSS inside sim.css is not exempt. It is recorded like the rest. Nothing in ds/lab is exempt. The voice permission card in ask/AskScreen.tsx (P20) also stays in the simulator; it is recorded, not exempt.

The workflow: runs on push to every branch and on pull_request, full git history, permissions contents: read, runs only this gate, including --prove.
Also add the gate to tools/check-all.py beside ds-sim-raw.
The old gate ds-sim-raw fails on main today: sim.css outsideOverrides is 23, pinned 21. Set that one pin to 23 once. Do not change any other pin upward.

Proof that it rejects:
- --prove has eight bad examples, each must be rejected: a new CSS colour, a custom property, a width, an inline style, an <svg>, a Tailwind class, any one of these inside ds/lab/src, and a swap (one entry removed, another added, same total). One clean example must pass.
- Create the branch proof/sim-shape from your gate commit. This is the only other branch you may create. Add one commit with five violations: a CSS colour and a custom property in ds/sim/src/sim.css, an inline style in ds/sim/src/screens/owner/TodayScreen.tsx, a Tailwind class in any simulator screen, and an <svg> in any file of ds/lab/src. Push it. The GitHub run must be red and must name all five. Keep that branch. It is never merged.

PART 2: FLAGS ON MAIN = PUBLISHED VERSION
File: ds/sim/src/state/featureFlags.ts. Only ds/sim imports it, and ds/src reads no flag.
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
- Sizes: use a token only when its value is exactly equal and its meaning fits. Otherwise keep the number and add it to raw_values_allowlist in tools/ds-gates/config.json with the reason. Never round a value.
- Keep ObjectRow, MicroLogo and BackIcon as they are used now, and do not edit them. If one of them lacks something, write the request in the report.
- Keep the two drawings (the arrow and the chat bubble) with the exact path data. The library ChevronDownIcon is slightly different, so do not swap it in. If a gate refuses a raw <svg> in a component, put the exact path in ds/src/icons as its own icon.
- One question open at a time. The third one is open at first. Opening one closes the other. A second press closes it.
- All words, questions and answers come in through props. The component has no WhatsApp link, no store and no navigation.
STAYS IN THE SIMULATOR (HelpScreen.tsx): HELP_FAQ and the words, the WhatsApp number and window.open, opening «اسأل», SimEdgeBack, ContextBarShell, the sim-screen wrapper, and the data-sim-screen-body="help" attribute.
DELETE from the simulator, in the same commit: the old markup and the CSS rules listed above. Then run --prune. Delete nothing else.
GALLERY: show HelpPage with real states: as it opens, another question open, all closed. The sample calls the component and adds no style of its own. If ds/lab already draws a help page by hand, replace that drawing with the component.
The tests in HelpAndInstall.test.tsx must pass without changing what they check. Add one short library test for open/close only.

DO NOT TOUCH
- PhotoCropScreen.tsx and InstallSheet.tsx (other parts, same folder), OrdersCalendar, any other simulator screen or CSS block, docs/design-system/tokens.json, logo files, components/ and shared/ (old library), gh-pages.
- ds/dist, previews/ds-lab/standalone.html and MANIFEST.json. The supervisor regenerates them after the merge. Build them locally to look, and do not commit them. A check that fails only because they are old is expected: write its name.
- No publishing, no pull request, no force-push, no branch deletion. Do not open the Micro app repository.
- A problem you notice outside this order is one line in the report. Do not fix it.

CHECKS, ONCE PER PART
typecheck, lint, and the tests of what you changed.

CHECKS, ONCE AT THE END
1. Library tests, both simulator test projects, typecheck, lint and build in ds and ds/sim, and the quick check-all.
2. Pictures of the help page before and after, same build flags: 360x780, 320x780, and 360x780 with 200% font. In each: as it opens, first question open, scrolled to the bottom. Compare pixel by pixel. The expected difference is 0. Put them in docs/plans/design-system-batch2/one-copy/P10/.
3. Open the help page both ways: from the side menu, and directly with ?extra=help. Press «اسأل مايكرو», a question, «تواصل معنا» and back.
4. Merge origin/main into your branch, save, and wait for the sim-shape run on your last commit. It must be green.

REPORT, SHORT, IN ARABIC
1. The commit of each part on save/agent-1, confirmed with git ls-remote.
2. The gate: the two totals now, the totals after P10, link to the green run, link to the red run on proof/sim-shape, and the five lines it printed.
3. Flags: the final values, and the test numbers of the two projects.
4. P10: the files created, the lines deleted from the simulator, the numbers added to raw_values_allowlist with their reasons, and the result of
   grep -rn "sim-help\|sim-screen__body--flow" ds/sim/src
   which must print nothing.
5. The pixel difference of each picture.
6. Requests for components that are not yours, what you did not do or could not check, and your questions.
Then stop.

REPO LINK AND TOKEN:
