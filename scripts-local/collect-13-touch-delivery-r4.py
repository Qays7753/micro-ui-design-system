#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""جامع نتائج أداة 13 وtouch_audit لجولة DELIVERY-PHOTOS-R4."""
import json
import sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent / "reports" / "delivery-photos-r4"

def main():
    rounds = 0
    failed_rounds = []
    failed_checks = {}
    for f in sorted(R.glob("13-*.json")):
        try:
            d = json.loads(f.read_text(encoding="utf-8"))
        except Exception as e:  # noqa: BLE001
            failed_rounds.append((f.name, f"قراءة: {e}"))
            continue
        rounds += 1
        bad = [c for c in d.get("checks", []) if isinstance(c, dict) and not c.get("ok")]
        if d.get("exit") != 0 or d.get("failed") or bad:
            names = [c.get("id", "?") for c in bad]
            failed_rounds.append((f.name, names or d.get("failed")))
            for c in bad:
                failed_checks[c.get("id", "?")] = failed_checks.get(c.get("id", "?"), 0) + 1
    print(f"أداة 13: {rounds} جولة، فاشلة: {len(failed_rounds)}")
    for name, why in failed_rounds:
        print(f"  FAIL {name}: {why}")
    if failed_checks:
        print("  بنود فاشلة (بعدد مراتها):")
        for k, v in sorted(failed_checks.items()):
            print(f"    {k}: {v}")
    # touch_audit
    print("\ntouch_audit:")
    for f in sorted(R.glob("touch-*.log")):
        text = f.read_text(encoding="utf-8", errors="replace")
        tail = text.strip().splitlines()[-3:]
        verdict = " | ".join(t.strip() for t in tail if t.strip())
        print(f"  {f.name}: {verdict[:200]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
