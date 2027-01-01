# Library audit, round 2 (2027-01-02, approved by the owner)

Read-only. Areas are the same as in `LIBRARY-AUDIT-TASK.md`. Already decided answers, and errors found in the round 1 reports: `AUDIT-MERGED-2027-01-02.md`. Do not ask the owner anything answered there.

Owner decisions, 2027-01-02:
- The toggle stays as approved: the ball moves right to left when it turns on.
- Amounts are typed with the phone's own number keyboard, as in the simulator. `AmountKeypad` is not shown as the way to enter an amount.

## What each agent covers now

| Agent | Not opened in round 1 | Also check |
|---|---|---|
| 1 | Help, install, all 13 logo motions while they play (length against micro-r6), history, all questions, not understood, open question, cancelling a recording, long press, every remaining Ask answer | Which onboarding screens, role images and tile art need a library component and which only need a library screen |
| 2 | Listing editor step 3 and its refusals, listing detail as a guest, full search results, photo crop, supplier header, press and sheet motions | `DataTable` inside price tiers and charts: where is it really seen on screen |
| 3 | Cancel movement, count your cash, form errors (more than the balance, fund below zero), motion lengths against tokens.json, hero metric alone, `LineItemRow` | `PaymentProgress` and `AmountKeypad`: where the simulator opens them |
| 4 | First day of a new project, guest search, notification settings, the dropping notification, dragging sheets closed, project switcher, the remaining blocks of month-grid, panel-pages, sheet, order-row, agenda-list | Calendar folding on main, by real touch scrolling. The bell count on main. What the sub-page top bar holds |
| 5 | Empty notifications, products page, loading skeleton, banner, error row, permission row, TextArea, SlideName, ObjectCard, supplier and reviewer roles | Usage count, below |

Agent 5, usage count: for every component exported from `ds/src/index.ts`, search the source of `ds/sim/src` on main (not the built bundle: names are minified there). Write: used and reachable by a user (which screen), used but never reached, used only in delivery, used only inside another library component, not used. Exclude tests.

## Transfer card, one per component in the area

- الاسم ورقم القسم في المكتبة
- المرجع: the approved file and picture, and the simulator screen
- القياسات: width, height, radius, padding, text size and weight, colour tokens. Measured in the browser
- ترتيب المحتوى من اليمين
- الحالات
- الحركة: what moves, how long, which curve, and with reduced motion
- الوظيفة: what each tap, typing, scroll and drag does, step by step
- المكتبة اليوم: مطابق / معروض غلط / قديم / ناقص
- المطلوب: one or two lines, with the files
- يُقبل حين: what can be seen or measured
