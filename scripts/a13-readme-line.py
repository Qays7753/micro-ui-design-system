#!/usr/bin/env python3
"""أ13 — add the د2 line «لا يستعمله التوصيل 3.1» to the seven old
components' READMEs (decision د2 of PLAN-DELIVERY: the seven stay in the
library as-is; the line is the marker)."""
from pathlib import Path

COMPONENTS = ["QuoteCard", "DeliveryRequestCard", "DriverJobCard", "JobTrack",
              "IssueProposalCard", "LocationSlot", "EvidenceSlot"]
MARKER = "> **لا يستعمله التوصيل 3.1** — مكوّن قديم بُقي عمدًا في المكتبة (قرار د2)."
ROOT = Path("/home/z/my-project/mb7/ds/src/components")

for name in COMPONENTS:
    p = ROOT / name / "README.md"
    text = p.read_text(encoding="utf-8")
    if "لا يستعمله التوصيل 3.1" in text:
        print(f"{name}: already marked")
        continue
    lines = text.split("\n")
    # Insert right after the intro paragraph (the first blank line after the
    # title's description), so it rides the top of every README uniformly.
    title_end = next(i for i, l in enumerate(lines) if l.startswith("# "))
    # find the end of the description paragraph that follows the title
    j = title_end + 1
    while j < len(lines) and (lines[j].strip() == "" or not lines[j].startswith("#")):
        if lines[j].strip() == "" and j > title_end + 1:
            break
        j += 1
    lines.insert(j, MARKER)
    p.write_text("\n".join(lines), encoding="utf-8")
    print(f"{name}: marked (line {j + 1})")
