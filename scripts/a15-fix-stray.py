#!/usr/bin/env python3
"""Fix the 20 stray `data-ds-check="..."` lines that landed as TEXT inside
JSX children (after a line ending with '>'). Move each onto the previous
tag line as a real attribute (inserted before its closing '>')."""
import re

FILES = """AmountField AmountField
Checkbox Checkbox
DatePicker DatePicker
DurationPicker DurationPicker
EntityMark EntityMark
FundPicker FundPicker
HeroSurface HeroSurface
Money Money
MonthGrid MonthGrid
ObjectCard ObjectCard
PageHeader PageHeader
Radio Radio
Section Section
SlideToConfirm SlideToConfirm
StatusBadge StatusBadge
Surface Surface
TextArea TextArea
TextField TextField
Toggle Toggle
VoiceInput VoiceInput""".split()

ROOT = "/home/z/my-project/mb7/ds/src/components"
for name in FILES:
    p = f"{ROOT}/{name}/{name}.tsx"
    lines = open(p, encoding="utf-8").read().split("\n")
    fixed = 0
    out = []
    i = 0
    while i < len(lines):
        ln = lines[i]
        m = re.match(r'^(\s*)data-ds-check="([a-z-]+)"\s*$', ln)
        if m and out and out[-1].rstrip().endswith(">"):
            # previous line is a complete opening tag ending with '>'
            prev = out[-1].rstrip()
            attr = f'data-ds-check="{m.group(2)}"'
            assert attr not in prev, f"{p}: dup"
            out[-1] = prev[:-1] + f" {attr}>"
            fixed += 1
            i += 1
            continue
        out.append(ln)
        i += 1
    if fixed:
        open(p, "w", encoding="utf-8").write("\n".join(out))
    print(f"{name}: fixed {fixed}")
