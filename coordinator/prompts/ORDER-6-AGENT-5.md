You are Agent 5. Repo: Qays7753/micro-ui-design-system. This is one complete order: move the Ask answers, and show what the gallery hides. Do the parts in order, work to the end, and do not stop to ask. Write questions in the report and continue with the rest. Write the report in Arabic. It replaces any earlier order.

THE GOAL
The library ds/src is the only place where a shape is drawn. The simulator ds/sim keeps data, state, events and the order of pieces on a page, and imports every shape from the library. The gallery ds/lab shows the library component itself, never its own drawing of it. You move approved code AS IT IS. Do not redraw it, improve it, round it or change its words.

START
1. Fresh clone. git checkout main. Confirm that AGENTS.md starts with «القواعد الأولى» and that tools/ds-gates/ds-sim-shape.py and ds/src/components/HelpPage/ exist. If one is missing, stop and report.
2. Read only: AGENTS.md, coordinator/AGENT-RULES.md, and in coordinator/ONE-COPY.md: the rules, the approved changes, the rows of your parts (P21, P39, P36, P40), and appendixes 1, 3, 4, 10, 12 and 13. Then the files named below.
3. Install: npm ci at the root, uv sync, then ds/ and ds/sim, each with its own package manager and lockfile.
4. Look at how HelpPage and OrdersCalendar were moved. Do yours the same way.

YOUR BRANCH AND SAVING
- You push to save/agent-5 only. Never push to main. The supervisor checks every part and merges it.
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
You may edit only the files of these existing components: AskAboutThis, AskAnswer, AskButton, AskComputedResult, AskConsent, AskContextChip, AskDraftCard, AskLimit, AskNavResult, AskPanel, AskPoints, AskReplies, AskSection, AskThinking, AskTrial, AskUserMessage, VoiceInput, TextArea, RecordTable, AdminFrame, SplitView, ReviewQueueItem, LinkedObjects, ObjectCard, ToolRow.
Any other library component has another owner (appendix 12). Use it as it is. If it lacks something, write in the report: the component, the missing option, and the exact values from the simulator. Do not copy it and do not imitate it. Leave that one rule in the simulator, finish the rest of the part, and mark the part as waiting.
Shared files (ds/src/index.ts, ds/src/domains.ts, tools/ds-gates/config.json, the gallery lists, sim.css): touch only your own lines. Do not reorder or reformat.
When you merge origin/main and there is a conflict:
- config.json, index.ts, domains.ts and the gallery lists: all agents add at the end of the same lists, so keep the additions of both sides. Then check that no name of yours and no name from origin/main is missing, and that the file still parses.
- sim-shape-baseline.txt: take the origin/main version, then run ds-sim-shape.py --prune. Never merge it by hand.
- sim.css: a rule that one side deleted stays deleted.

PART 1: P21, the answers of «اسأل» and the list of questions
FROM: ds/sim/src/ask/AskScreen.tsx, ask/Answer84View.tsx and the P21 rules in sim.css
CLASSES: sim-a84-new, sim-a84-note°, sim-a84-q-caption°, sim-a84-q-row°, sim-a84-q-slot°, sim-a84-tile, sim-ask-first, sim-ask-hint°, sim-ask-late°, sim-ask-pair°, sim-ask-pair-now°, sim-ask-sentence, sim-ask-table-age°, sim-ask-table-head°, sim-ask-table-label°, sim-ask-table-row°, sim-ask-table-value°, sim-ask-topic°
TO: AskAnswer, AskPoints, AskSection, AskReplies and AskComputedResult for what they have; new component AskQuestionList for the question rows and «محادثة جديدة»
- The library look is the newer one for the "اسأل 2" answers. Owner choice for two pieces: the answer table and the question row are the simulator look (coloured name, arrow at the end of the row).
- EXPECTED CHANGE: only an answer where the library already has the newer "اسأل 2" look. One commit for each answer. In the report name every answer that changes: the question that opens it, the component, and what changes in one line. An answer you did not name must not change.
- Also from appendix 3: the three .mds-type-caption colours (.sim-a84-new, .sim-a84-tile, .sim-ask-pair); .sim-ask-first .mds-button, try the existing Button option "stretch" and keep it only if the picture is equal; and .sim-ask-first .mds-object-row, whose option agent 1 adds.
- The voice permission card (.sim-voice-ask*, P20) stays in the simulator. Do not move it.
- The two rules that spin the logo while thinking belong to P35. Leave them.
- 14 of these 18 shapes were never seen in the browser. Open the history, the late answer, the questions sheet, the table answer and the then-and-now answer first.
- Gallery: screens/ask/ask-all-questions.tsx and ask-previous-chats.tsx call the component.

PART 2: P39, the letter counter in the text field
FROM: docs/design-system/micro-admin/A/components/TextArea (read TextArea.patch first)
TO: TextArea
- This is approved design that was never installed: maxLength with its counter, and rows. Apply that code as it is on top of the current TextArea. Keep fixes that were added to TextArea later.
- EXPECTED CHANGE: only in the gallery, the new states.

PART 3: P36, looks that exist in the library and the gallery never shows
- The list is appendix 2 of ONE-COPY.md: 16 components. Add each look as a state of its component in the gallery. Use the props that exist. Change nothing in ds/src.
- A look in the list that cannot be reached with the existing props: write its name.

PART 4: P40, components that the gallery hides
FROM: ds/lab/src/gallery/navigation.ts
- Remove the «توصيل» reason and show RouteLine, StatusTrack, DriverApprovalCard, DriverApprovalStatus and SlideToConfirm in the list, with the samples that already exist in domains/delivery.tsx and App.tsx. Give RecordTable an entry. It has a sample and no way to reach it.
- RatingStars and DriverCard: show them only if the P32 commit of agent 3 is on main. If it is not, leave them hidden and write them as waiting.
- No new drawing. If a sample is broken or wider than the phone, write it.
- Check every entry opens at 360 and on desktop.

DO NOT TOUCH
- Every other simulator screen.
- The samples in domains/delivery.tsx: only list them. Agent 3 edits that file.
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
1. A table, one row per part: the commit on save/agent-5, the component, done or waiting, pixel difference.
2. For every part, the output of grep for its classes in ds/sim/src and ds/lab/src. It must be empty, or the reason for each line.
3. Numbers added to raw_values_allowlist, with the reason.
4. The gate totals before and after.
5. Unseen states (°) you could not open, by name.
6. Waiting: a table with the part, what is left in the simulator (class or rule), what it waits for (component and option, with the exact values), and who owns it. The supervisor copies it into ONE-COPY.md, and it is closed before P34.
7. Every EXPECTED CHANGE: part number, name, commit, its two pictures.
8. What you did not do or could not check, and your questions.
9. git ls-remote of save/agent-5.
Then stop.

REPO LINK AND TOKEN:
