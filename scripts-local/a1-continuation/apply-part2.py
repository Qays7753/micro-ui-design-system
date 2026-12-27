#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Apply the remaining Part-2 edits to DashboardScreen.tsx with exact strings."""
from pathlib import Path

p = Path('/home/z/my-project/ds/sim/src/screens/indicators/DashboardScreen.tsx')
s = p.read_text(encoding='utf-8')
orig = s

edits = []

# 1) prevName block after the input memo
edits.append((
    "    [state.movements, state.debts, state.orders],\n  );\n  const first = input.movements[0]?.date ?? SIM_TODAY;",
    "    [state.movements, state.debts, state.orders],\n  );\n"
    "  // \u0641\u062d\u0635 \u0627\u0644\u0645\u0646\u0633\u0642 (\u0627\u0644\u0628\u0646\u062f 1): \u0644\u0627 \u0632\u0631 \u0631\u062c\u0648\u0639 \u2014 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0627\u0644\u0631\u062c\u0648\u0639 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u062a\u064a\n"
    "  // \u0641\u064f\u062a\u062d\u062a \u0645\u0646\u0647\u0627 (\u0645\u0646 \u00ab\u0645\u0634\u0631\u0648\u0639\u064a \u0627\u0644\u0622\u0646\u00bb \u0623\u0648 \u0645\u0646 \u00ab\u0627\u0644\u0645\u0627\u0644\u064a\u0629\u00bb) \u0648\u0628\u0645\u0648\u0636\u0639 \u0627\u0644\u062a\u0645\u0631\u064a\u0631 \u0646\u0641\u0633\u0647\n"
    "  // (\u062a9 \u064a\u0633\u062a\u0639\u0627\u062f\u0647 \u0639\u0644\u0649 ui/back \u0645\u0646 \u0648\u062d\u062f\u0629 \u0627\u0644\u062c\u0644\u0633\u0629). \u0627\u0633\u0645 \u0627\u0644\u0648\u062c\u0647\u0629 \u0645\u0646 \u062e\u0631\u064a\u0637\u0629 \u0627\u0644\u0623\u0633\u0645\u0627\u0621.\n"
    "  const prevName =\n"
    "    SCREEN_NAMES[(state.ui.prevScreen ?? 'today') as keyof typeof SCREEN_NAMES] ?? '\u0645\u0634\u0631\u0648\u0639\u064a \u0627\u0644\u0622\u0646';\n"
    "  const first = input.movements[0]?.date ?? SIM_TODAY;",
))

# 2) stackedParts largest remainder
edits.append((
    "    // \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u0627\u0644\u0635\u062d\u064a\u062d\u0629: \u0627\u0644\u0646\u0633\u0628\u0629 \u0645\u0642\u0631\u0628\u0629 \u0648\u0627\u0644\u0628\u0627\u0642\u064a \u0627\u0644\u0623\u0643\u0628\u0631 \u064a\u0623\u062e\u0630 \u0627\u0644\u0641\u0631\u0642.\n"
    "    const floors = rows.map((r) => Math.floor((r.fils * 100) / total));\n"
    "    const leftover = 100 - floors.reduce((s, p) => s + p, 0);\n"
    "    if (leftover > 0 && rows.length > 0) {\n"
    "      let maxI = 0;\n"
    "      rows.forEach((r, i) => {\n"
    "        if (r.fils > rows[maxI]!.fils) maxI = i;\n"
    "      });\n"
    "      floors[maxI] += leftover;\n"
    "    }\n"
    "    return rows.map((r, i) => ({ label: r.label, value: r.fils / 1000, percent: floors[i] }));",
    "    // \u0627\u0644\u0623\u0639\u062f\u0627\u062f \u0627\u0644\u0635\u062d\u064a\u062d\u0629 \u0628\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u0628\u0627\u0642\u064a \u0627\u0644\u0623\u0643\u0628\u0631 (\u0641\u062d\u0635 \u0627\u0644\u0645\u0646\u0633\u0642: \u00ab\u0627\u0644\u0623\u0643\u0628\u0631 \u064a\u0623\u062e\u0630\n"
    "    // \u0627\u0644\u0641\u0631\u0642\u00bb \u0623\u0639\u0637\u0649 83/9/5/3 \u0645\u0646 \u0623\u0635\u0644 460.000 \u2014 \u0627\u0644\u0635\u062d\u064a\u062d 81/10/6/3):\n"
    "    // \u0627\u0644\u0648\u0627\u062d\u062f\u0627\u062a \u0627\u0644\u0645\u062a\u0633\u0627\u0642\u0637\u0629 \u0644\u0644\u0643\u0633\u0648\u0631 \u0627\u0644\u0623\u0639\u0644\u0649 \u0623\u0648\u0644\u0627\u064b\u060c \u0644\u0627 \u0644\u0644\u0635\u0641 \u0627\u0644\u0623\u0643\u0628\u0631 \u0642\u064a\u0645\u0629\u064b.\n"
    "    const floors = largestRemainderPercents(\n"
    "      rows.map((r) => r.fils),\n"
    "      total,\n"
    "    );\n"
    "    return rows.map((r, i) => ({ label: r.label, value: r.fils / 1000, percent: floors[i] }));",
))

# 3) backTo on the shell
edits.append((
    '      <ContextBarShell variant="sub" title="\u0644\u0648\u062d\u0629 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062a" />',
    '      <ContextBarShell variant="sub" title="\u0644\u0648\u062d\u0629 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062a" backTo={prevName} />',
))

# 4) newUser sentence (212)
edits.append((
    "                    : ['\u0625\u0630\u0627 \u062d\u0635\u0651\u0644\u062a \u0645\u0633\u062a\u062d\u0642\u0627\u062a\u0643 \u0648\u0633\u062f\u062f\u062a \u0627\u0644\u062a\u0632\u0627\u0645\u0627\u062a\u0643\u060c \u064a\u062a\u0628\u0642\u0649 \u0644\u0643 ', { money: moneyText(nw.netWorth), label: '\u062f' }]",
    "                    : ['\u0625\u0630\u0627 \u062d\u0635\u0651\u0644\u062a \u0645\u0633\u062a\u062d\u0642\u0627\u062a\u0643 \u0648\u0633\u062f\u062f\u062a \u0627\u0644\u062a\u0632\u0627\u0645\u0627\u062a\u0643\u060c \u064a\u062a\u0628\u0642\u0649 \u0644\u0643 ', { money: moneyText(nw.netWorth) }]",
))

# 5) materials nbsp line
edits.append((
    "                        \u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0627\u0644\u0645\u0648\u0627\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629{'\\u00a0'}\n"
    "                        {/* \u00a73.4: \u0627\u0644\u0645\u0628\u0644\u063a \u0648\u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0628\u0639\u062f\u0647 \u0648\u062d\u062f\u0629 \u0644\u0627 \u062a\u0646\u0643\u0633\u0631 \u2014 \u0641\u0644\u0627 \u064a\u0628\u062f\u0623\n"
    "                            \u0633\u0637\u0631 \u0628\u0640\u00ab\u060c\u00bb (C4). */}",
    "                        \u0645\u0634\u062a\u0631\u064a\u0627\u062a \u0627\u0644\u0645\u0648\u0627\u062f \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0641\u062a\u0631\u0629{' '}\n"
    "                        {/* \u00a73.4 + \u0641\u062d\u0635 \u0627\u0644\u0645\u0646\u0633\u0642 (\u0627\u0644\u0628\u0646\u062f 4): \u062c\u0645\u0644\u0629 \u0648\u0627\u062d\u062f\u0629 \u062a\u0644\u062a\u0641\n"
    "                            \u0637\u0628\u064a\u0639\u064a\u0627\u064b \u2014 \u0627\u0644\u0645\u0628\u0644\u063a \u0648\u0627\u0644\u0641\u0627\u0635\u0644\u0629 \u0628\u0639\u062f\u0647 \u0648\u062d\u062f\u0629 \u0644\u0627 \u062a\u0646\u0643\u0633\u0631\n"
    "                            (C4: \u0644\u0627 \u064a\u0628\u062f\u0623 \u0633\u0637\u0631 \u0628\u0640\u00ab\u060c\u00bb) \u0648\u062d\u062f\u0647\u0627 \u062f\u0627\u062e\u0644 span\u060c \u0648\u0628\u0642\u064a\u0629\n"
    "                            \u0627\u0644\u062c\u0645\u0644\u0629 \u0646\u0635 \u0639\u0627\u062f\u064a \u064a\u0644\u062a\u0641 \u0639\u0646\u062f \u0627\u0644\u0643\u0644\u0645\u0627\u062a. */}",
))

# 6) regular sentence (386)
edits.append((
    "                        { money: moneyText(nw.netWorth), label: '\u062f' },",
    "                        { money: moneyText(nw.netWorth) },",
))

# 7) topProfit label sentence
edits.append((
    "                      { money: moneyText(topProfit[0]!.profit!), label: '\u062f \u0631\u0628\u062d \u0645\u062a\u0648\u0642\u0639' },",
    "                      { money: moneyText(topProfit[0]!.profit!) },\n"
    "                      ' \u0631\u0628\u062d \u0645\u062a\u0648\u0642\u0639',",
))

# 8) comment above topProfit (annotate the fix)
edits.append((
    "                {/* \u00a73.3-8: \u00ab\u0627\u0644\u0623\u0639\u0644\u0649 \u0631\u0628\u062d\u0627\u064b\u00bb \u2014 \u0627\u0644\u0645\u0639\u0631\u0648\u0641\u0629 \u0627\u0644\u062a\u0643\u0644\u0641\u0629 \u0648\u062d\u062f\u0647\u0627 (\u0645\u0639\u064a\u0627\u0631 15). */}",
    "                {/* \u00a73.3-8: \u00ab\u0627\u0644\u0623\u0639\u0644\u0649 \u0631\u0628\u062d\u0627\u064b\u00bb \u2014 \u0627\u0644\u0645\u0639\u0631\u0648\u0641\u0629 \u0627\u0644\u062a\u0643\u0644\u0641\u0629 \u0648\u062d\u062f\u0647\u0627 (\u0645\u0639\u064a\u0627\u0631 15).\n"
    "                    \u0641\u062d\u0635 \u0627\u0644\u0645\u0646\u0633\u0642 (\u0627\u0644\u0628\u0646\u062f 3): label \u062c\u0645\u0644\u0629 InsightCard \u064a\u064f\u0631\u0633\u0645 \u0642\u0628\u0644\n"
    "                    \u0627\u0644\u0645\u0628\u0644\u063a \u2014 \u0641\u00ab\u062f \u0631\u0628\u062d \u0645\u062a\u0648\u0642\u0639\u00bb \u0643\u0627\u0646\u062a \u062a\u0633\u0628\u0642 \u0627\u0644\u0631\u0642\u0645 \u0648\u062a\u0643\u0631\u0631 \u0627\u0644\u0648\u062d\u062f\u0629 \u2014\n"
    "                    \u0627\u0644\u0645\u0628\u0644\u063a \u0623\u0648\u0644\u0627\u064b \u0648\u0648\u062d\u062f\u062a\u0647 \u0645\u0646 Money \u0646\u0641\u0633\u0647\u0627\u060c \u062b\u0645 \u00ab \u0631\u0628\u062d \u0645\u062a\u0648\u0642\u0639\u00bb \u0646\u0635\u0627\u064b. */}",
))

for i, (old, new) in enumerate(edits, 1):
    n = s.count(old)
    if n != 1:
        print(f"EDIT {i}: FAILED (count={n})")
        print("  old prefix:", old[:80].replace('\n', '\\n'))
        raise SystemExit(1)
    s = s.replace(old, new)
    print(f"EDIT {i}: ok")

p.write_text(s, encoding='utf-8')
print("all applied; length", len(orig), "->", len(s))
