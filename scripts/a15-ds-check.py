#!/usr/bin/env python3
"""أ15 — data-ds-check on the ROOT of every component that does not carry it
yet (VISUAL-REVIEW 1.0, section أ «قبل الفحص» item 1 / PLAN-DELIVERY أ15).

Pattern (the library's own convention, e.g. ActivityLog.tsx:94,
AskPanel.tsx:92): the component's root element carries a literal
data-ds-check="<kebab-name>" — a stable selector for the visual review and
the live gates. Every root here ALREADY spreads {...rest} (HTMLAttributes),
so a caller-passed data-ds-check would duplicate the attribute — the literal
lands BEFORE {...rest} so the caller's own value wins, exactly like
ActivityLog does.

The value is the component's kebab-case name (Button → button, DateQuickChips
→ date-quick-chips)."""
import re
from pathlib import Path

ROOT = Path("/home/z/my-project/mb7/ds/src/components")

# (component, root tag regexp) — the root element's opening line, to anchor
# the insertion. Each is the first JSX element the component returns.
targets = """ActionBar AmountField AmountKeypad AmountVisibilityToggle AskButton Button
Checkbox ChoiceGrid ContextBar DateLine DatePicker DateQuickChips DurationPicker
EmptyState EntityMark FilterChips FundPicker HeroSurface IconButton InlineBanner
LineItemRow MetricSmall Money MonthGrid MovementTypeControl NameField
NotificationsButton ObjectCard ObjectRow PageHeader PartyPicker PaymentProgress
PeriodSwitcher ProjectSwitcher QuickActions Radio ReviewCard SaveState SearchField
Section SegmentedControl Sheet Skeleton SlideToConfirm StatusBadge Surface TabBar
TextArea TextField Tile TimePicker Toast Toggle VoiceInput Well""".split()


def kebab(name: str) -> str:
    return re.sub(r"(?<!^)(?=[A-Z])", "-", name).lower()


def find_root_return(code: str):
    """Yield (line_index) of the opening line of the FIRST JSX element in the
    return expression — the root. Heuristic: first line after `return (` that
    starts a JSX tag; falls back to scanning from any `return (` in the last
    half of the file (after hooks/effects)."""
    lines = code.split("\n")
    # all return ( positions, take the LAST one preceded only by hooks
    starts = [m.end() for m in re.finditer(r"return\s*\(\s*\n", code)]
    for start in reversed(starts):
        idx = code.count("\n", 0, start)
        for i in range(idx, min(idx + 8, len(lines))):
            if lines[i].strip().startswith("<"):
                return i
    return None


for name in targets:
    p = ROOT / name / f"{name}.tsx"
    code = p.read_text(encoding="utf-8")
    if "data-ds-check" in code:
        print(f"{name}: already carries")
        continue
    lines = code.split("\n")
    ri = find_root_return(code)
    if ri is None:
        print(f"{name}: ROOT NOT FOUND — manual")
        continue
    root_line = lines[ri]
    indent = len(root_line) - len(root_line.lstrip())
    tag = re.match(r"<(\w+)", root_line.strip())
    ins = f"{' ' * (indent + 2)}data-ds-check={kebab(name)!r}".replace("'", '"')
    lines.insert(ri + 1, ins)
    p.write_text("\n".join(lines), encoding="utf-8")
    print(f"{name}: inserted after root <{tag.group(1) if tag else '?'}>")
