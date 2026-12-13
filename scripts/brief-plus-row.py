"""#52: add the `plus` row to BRIEF §23.23 (Regular / Fill, 20)."""
from pathlib import Path

p = Path("/home/z/my-project/micro-ui-design-system/docs/design-system/BRIEF.md")
s = p.read_text(encoding="utf-8")
anchor = "| `add`\u2020 | Plus | Fill\u060c 24 | \u0644\u0627 | \u00ab\u0623\u0636\u0641 \u0625\u0639\u0644\u0627\u0646\u0627\u064b\u00bb \u0627\u0644\u0645\u0645\u064a\u0632\u0629 \u0641\u064a \u0627\u0644\u0633\u0648\u0642 |"
row = ("| `plus` | Plus | Regular / Fill\u060c 20 | \u0644\u0627 | "
       "\u0635\u0641 \u0627\u0644\u0623\u0641\u0639\u0627\u0644 \u0627\u0644\u0623\u0648\u0644 (P6.1 \u2014 "
       "Fill \u0645\u0639 `tone=\"anchor\"`\u060c #52) \u0648`QuantityStepper` \u0648`AmountKeypad` |")
assert s.count(anchor) == 1, f"anchor count = {s.count(anchor)}"
p.write_text(s.replace(anchor, anchor + "\n" + row), encoding="utf-8")
print("BRIEF 23.23 updated")
