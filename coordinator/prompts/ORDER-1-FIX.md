Agent 1: ORDER-1 was checked. Parts 0, 2 and 3 stay as they are. Fix only the gate, before it is merged. Write the report in Arabic.

1. THE MAIN MISTAKE. With --trusted, a correct move always fails. Try it: in a clean copy, delete the rule .kit-desc from ds/sim/src/screens/market/MarketDetailKit.css, run --prune, then run the gate with --trusted pointing to a folder that holds the old baseline and exempt list. Today it prints three "gone" failures and exits 1. So every transfer would be red on GitHub after this gate reaches main.
   The right rule with --trusted:
   - the commit's baseline must be a subset of the trusted baseline (as today);
   - the entries in the code must be exactly equal to the commit's own baseline: an entry in the code and not in it is "new", an entry in it and not in the code is "gone" and needs --prune;
   - an entry missing from the trusted baseline is always "new".
   Without --trusted nothing changes.

2. SHAPES IT DOES NOT SEE TODAY. I tried most of these and the gate stayed green; the code shows the same for the rest. Make each one fail:
   - a .css file under ds/sim or ds/lab but outside src (not node_modules, dist or public build output);
   - .js, .jsx, .scss and .html files in ds/sim and ds/lab that carry a shape. Config and tool files in tools/ and *.config.* are not scanned;
   - a Tailwind class kept in a string constant that is used in a className;
   - createElement('svg') and the other drawing tags, also through an alias of createElement;
   - a <style> element with CSS text inside it;
   - a style object inside a props object that is spread: {...{ style: s }};
   - the drawing tags ellipse, g, text, use, image, mask, clipPath, linearGradient, radialGradient, stop and defs;
   - the properties -webkit-text-fill-color, accent-color, caret-color, mask*, clip-path and aspect-ratio.

3. Because the gate is not on main yet, make the baseline again once with --init after this fix. If the two totals are now larger than 2186 and 789, list every added entry in the report with its file, so we know it is old and not new.

4. Add to --prove: one example for each line of point 2 that is rejected, and two examples with --trusted: a correct move with --prune passes, a move without --prune is rejected.

5. Move proof/sim-shape: add one commit on top of it with your fixed gate and the same five violations. No force-push. The run must be red and must name all five.

6. Two rows are missing from the component table in docs/plans/design-system-batch2/REPORT.md, so ds-structure fails on main: OrdersCalendar (ONE-COPY P01) and RecordTable. Add them the way you added HelpPage. ds-structure must pass.

7. Run: the gate, --prove, and the quick check-all. Push to save/agent-1 only, and wait for the green sim-shape run on your last commit.

Report: the commit, the two new totals and the added entries, the result of the test in point 1, the links to the green and the red run, and anything you could not do. If your ORDER-1 report was not sent yet, send it too, in the same answer. Then stop.

REPO LINK AND TOKEN:
