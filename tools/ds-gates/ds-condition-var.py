#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-condition-var — no var() inside an @media or @container CONDITION.

A CSS custom property is unresolved when a condition is evaluated, so
`@media (max-width: var(--mds-size-x))` never matches the way it reads: the
query is false (or invalid) on every engine. The round's independent review
found it twice (lib-review COORDINATOR-NOTES batches 2 and 5: ChoiceGrid.css
and ReviewCard.css). Breakpoints in conditions are written as the token's
value (rem, as Surface.css and Sheet.css do — gate-clean and zoom-correct).

Static: every .css under ds/src (comments stripped). Known offenders are
pinned in config.json `condition_var_pins` ({path: count}); the gate fails on
any file above its pin and on any file not pinned, and asks to lower a pin
that is above the measured count (a pin only ever goes down).
"""
import re

from pathlib import Path

from common import CONFIG, Gate, gate_main

PINS = {k: v for k, v in (CONFIG.get("condition_var_pins") or {}).items() if not k.startswith("_")}
COND = re.compile(r"@(media|container)\b([^{]*)\{")


def run(gate: Gate, target, args):
    root = Path(target).resolve()
    # the pins belong to the live tree; a --prove fixture carries none of the
    # pinned files, so only the rule itself is proved there.
    pins = PINS if (root / "tools" / "ds-gates" / "config.json").is_file() else {}
    files = sorted((root / "ds" / "src").rglob("*.css"))
    if not files:
        gate.na("ds-condition-var/conditions", "no ds/src css under target")
        return
    measured = {}
    for path in files:
        text = path.read_text(encoding="utf-8")
        text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)  # strip comments
        hits = [m for m in COND.finditer(text) if "var(" in m.group(2)]
        if hits:
            rel = str(path.relative_to(root))
            measured[rel] = len(hits)
    problems = []
    for rel, count in measured.items():
        pin = pins.get(rel, 0)
        if count > pin:
            problems.append(f"{rel}: {count} condition(s) with var() — pin {pin}")
    for rel, pin in pins.items():
        if pin > 0 and measured.get(rel, 0) < pin:
            problems.append(f"{rel}: pin {pin} is above the measured {measured.get(rel, 0)} — lower the pin")
    if problems:
        for p in problems:
            gate.fail("ds-condition-var/conditions", p)
    else:
        gate.ok("ds-condition-var/conditions",
                f"{len(files)} css files, no var() inside an @media/@container condition"
                + (f" (pinned: {sum(pins.values())})" if pins else ""))


if __name__ == "__main__":
    raise SystemExit(gate_main("ds-condition-var", run))
