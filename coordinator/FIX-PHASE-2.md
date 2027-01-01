# Phase 2: the gallery shell (agent 4, alone)

Registry numbers: 1, 2, 3, 5, 6 in `PROBLEMS-CONFIRMED-2027-01-02.md`. Rules: `AGENT-RULES.md` (this order wins on conflict).
Owner's goal: he opens the gallery and sees every component in its approved look, at phone size, without digging.

Your files: `ds/lab/src/component-gallery.tsx`, `component-gallery.css`, new files under `ds/lab/src/gallery/`, `tools/ds-gates/ds-gallery.py`, and samples in `ds/lab/src` only where a task below needs it. Do not touch `ds/src` or `ds/sim`.

## Tasks, in this order. Each one is pushed to main alone.

**T1. Split the shared table.** Phase 3 has five agents working at once, and today they would all edit one file. Move `GROUPS`, `LEFT_OUT` and `LOOK` out of `component-gallery.tsx` into one file per area under `ds/lab/src/gallery/`: `basics.ts`, `navigation.ts`, `money.ts`, `market.ts`, `ask.ts`, plus an `index.ts` that merges them. Behaviour stays identical. Areas are those in `LIBRARY-AUDIT-TASK.md`. An id listed twice, or in two areas, must fail a test.

**T2. Phone frame (number 1).** On a window wider than a phone, every entry renders its samples inside a phone frame 360 wide, centred, with the library's own tokens for radius and border. The frame is the containing block, so bars that stick to the bottom, sheets, the side panel and overlays stay inside it. On a phone, no frame: full screen width. No sample overflows its frame: today `month-grid` and `notifications-page` do. Exception: the admin console is a laptop screen (`admin-frame`, `split-view`, `RecordTable`): no phone frame, its own width.

Width must come from the container, not the window. Where a component uses a window media query or `100vw`, do not edit it: list it in your report with file and line, and the agent who owns it fixes it in phase 3.

**T3. Approved look first, all types visible (numbers 2 and 3).** For every entry, decide the approved block from the transfer cards in the five `agent-N-round2.md` reports, then `AUDIT-2-CHECK.md`, which wins over the reports. Folded, the entry shows the approved look and every approved type of it (Button: primary, secondary, text, danger, small, loading, disabled). States open on tap. Old blocks are marked `قديم` in the lab, so the existing rule hides them from the gallery, folded and open. Old blocks are not deleted.
Where the approved look does not exist in the lab yet, do not draw it: leave the entry as it is and write its id and registry number in your report. That is phase 3.

**T4. Cancelled composition pages (number 5).** `manage-operations`, `manage-compose`, `manage-options`, `finance-compose`, `orders-compose`, `market-compose`, `review-compose`: mark them `قديم` and keep them out of the gallery. Do not delete code. Prepare the group «الشاشات» in `gallery/screens.ts`: agents will add one file per screen in phase 4. The group does not appear while it is empty.

**T5. Clean view (number 6).** No empty card, no headings stuck together, no technical word, no heading that wraps because of the frame. Deferred or unused components leave the gallery: `activity-log`, `linked-objects`, `slot-picker`, `notification-center`, `data-table`. `notifications-button` leaves too, because the approved bell is `notifications-bell`.

**T6. Gate.** Extend `ds-gallery.py`: at 1280, every entry except the admin ones is at most 360 wide and nothing overflows its frame; at 360, no horizontal overflow per entry, not only per page; no block marked `قديم` is visible. Prove that the gate fails on today's main before your fix.

## Evidence
For each task: the commit, and a screenshot of the gallery at 1280 and at 360 in `docs/plans/design-system-batch2/library-fix/phase-2/`. Before and after, same place, same size. At the end, one contact sheet of every entry at 1280, so the coordinator can compare them with the approved pictures.

Set the state of numbers 1, 2, 3, 5 and 6 only in your report. The coordinator closes them after checking main.

## If something is unclear
- Approved look unclear: search the approved packages, then the two check files. Still unclear: leave the entry, write it in the report, continue.
- A defect inside a component or the simulator: write it with file and line, do not fix it.
- A red gate that was red before you started: write its name, continue. A gate that turned red because of you: fix it before pushing.
