#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""run-ds-gates — the S2 ds gate runner used by tools/check-all.py (task S2 #22).

Runs every ds gate as a subprocess (each keeps its own exit code), prints one
summary line per gate, and exits non-zero if any gate failed.

  uv run python tools/ds-gates/run-ds-gates.py            # current state
  uv run python tools/ds-gates/run-ds-gates.py --prove    # acceptance for S2:
      every gate must pass its current state AND fail on its violation
      fixture and pass its clean fixture; writes
      reports/ds-batch1/s2-gate-proof.json with both exit codes per gate.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path

GATES_DIR = Path(__file__).resolve().parent
ROOT = GATES_DIR.parent.parent

# Static gates first (fast), then browser gates (Chromium + WebKit).
GATES = [
    "ds-raw-values",
    "ds-sim-raw",
    "ds-banned",
    "ds-structure",
    "ds-props",
    "ds-imports",
    "ds-dup",
    "ds-copy",
    "ds-browsers",
    "ds-consumer",
    "ds-lowend",
    "ds-standalone-mode",
    "ds-lab-fresh",
    "ds-measure",
    "ds-a11y",
    "ds-states",
    "ds-motion",
    "ds-hidden-amounts",
    "ds-lab-live",
    "ds-font-shift",
    "ds-tabular",
    "ds-money",
    "ds-compose",
    "ds-registry",
    "ds-bidi",
    "ds-small-screen",
    "ds-signal",
    "ds-layout",
    "ds-token-flow",
]

BROWSER_GATES = {
    "ds-standalone-mode", "ds-measure", "ds-a11y", "ds-states", "ds-motion",
    "ds-hidden-amounts", "ds-lab-live", "ds-font-shift", "ds-tabular", "ds-bidi",
    "ds-small-screen", "ds-signal", "ds-layout", "ds-compose", "ds-registry",
    "ds-money", "ds-token-flow",
}

# البند: فحص المختبر الكامل لا يكتمل — ds-states وds-lab-live يتجاوزان
# مهلة البوابة الواحدة (600 ثانية) وWebKit ينهار بعد نحو 600 ضغطة في
# جلسة واحدة. الحل: العنصران الطويلان يشغّلان شرائح متتابعة تغطي كل
# العناصر — شريحة واحدة لكل subprocess (جلسة متصفح جديدة وصفحة جديدة
# لكل شريحة، على المحركين كما تشغّلها البوابة نفسها) — والمجموع النهائي
# يثبت أن كل عنصر ضُغط مرة بالضبط: مجموع المحلات = عدد العناصر كله،
# بلا فجوة ولا تكرار ولا حذف عنصر ولا شرط أضعف (سكربت البوابة نفسه لا
# يتغير — العدّاء هو الذي يوزّع نافذة --slice ويجمع الأحكام).
SLICED_GATES = ("ds-states", "ds-lab-live")
# حجم الشريحة: 120 عنصراً — قياساً: العنصر الواحد بـ~1.1 ثانية للمحرك
# الواحد على الصفحة الحالية (شريحة 358 عنصراً أتمتها البوابة في ~813 ثانية)،
# فالشريحة 120 ≈ 260-300 ثانية للمحركين معاً — هامش مريح تحت مهلة 900
# ثانية حتى تحت حمل الجهاز (تضاعف الزمن تحت الحمل قيس في الجولة الأولى).
SLICE_CHUNK = int(os.environ.get("DS_GATES_SLICE_CHUNK", "120"))


def run_gate(name, extra=()):
    cmd = [sys.executable, str(GATES_DIR / f"{name}.py")] + list(extra)
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, timeout=900)


def last_line(text):
    lines = [ln for ln in (text or "").strip().splitlines() if ln.strip()]
    return lines[-1].strip() if lines else ""


def _count_collected(stdout):
    """The element counts from a gate's own 0:0 slice lines.

    ds-states prints one count (per engine, identical lists); ds-lab-live
    prints two — the CATALOG view first (the list the slice numbering
    refers to) then the compose view. Returns (catalog_total, other_total).
    """
    counts = [int(m.group(1)) for m in
              re.finditer(r"(\d+) collected elements", stdout or "")]
    if not counts:
        return None, None
    return counts[0], (counts[1] if len(counts) > 1 else None)


def run_sliced_gate(name):
    """Run a long per-element gate as sequential slices covering EVERY element.

    Each slice is its own subprocess (its own browser session — a NEW page
    per slice on both engines, exactly how the gate runs them), and the
    final total proves the coverage: the slices partition [0, total) with
    no gap and no overlap, every slice must exit 0, and every element lands
    in exactly one slice (pressed exactly once — ds-states probes every
    element in range; ds-lab-live offers every element in range and its own
    unchanged contract decides pressed vs. its documented skips)."""
    notes = []
    probe = run_gate(name, ["--slice", "0:0"])
    total, other_total = _count_collected(probe.stdout)
    if total is None:
        return False, "slice probe could not count the elements", notes
    if probe.returncode != 0:
        return False, f"slice probe exit {probe.returncode}", notes

    covered = 0
    per_slice_ok = True
    for start in range(0, total, SLICE_CHUNK):
        end = min(start + SLICE_CHUNK, total)
        covered += end - start
        spec = f"{start}:{end}"
        try:
            r = run_gate(name, ["--slice", spec])
        except subprocess.TimeoutExpired:
            per_slice_ok = False
            notes.append(f"slice {spec}: TIMEOUT (>900s) — the gate failed its slice")
            print(f"    slice {spec}: TIMEOUT", flush=True)
            continue
        # the per-slice coverage counts: how many elements the slice actually
        # pressed per engine. ds-states reports "[slice s:e: K probed]" per
        # engine; ds-lab-live reports "pressing K of N collected elements"
        # per view/engine — only the CATALOG view's lines count (the slice
        # numbering belongs to the catalog's list; the compose view is its
        # own short list the gate always scans alongside, and the FIRST
        # slice carries all of it).
        counts, compose_counts = [], []
        for line in (r.stdout or "").splitlines():
            if " collected elements" in line and "pressing " in line:
                m = re.search(r"pressing (\d+) of", line)
                if not m:
                    continue
                if "/compose/" in line:
                    compose_counts.append(int(m.group(1)))
                elif "/catalog/" in line:
                    counts.append(int(m.group(1)))
            elif " probed]" in line:
                m = re.search(r"\[slice .*?: (\d+) probed\]", line)
                if m:
                    counts.append(int(m.group(1)))
        expect = end - start
        per_engine_ok = bool(counts) and all(c == expect for c in counts)
        if other_total is not None and start == 0 and compose_counts:
            # the first slice carries the whole (short) compose list too
            per_engine_ok = per_engine_ok and all(c == min(other_total, end) for c in compose_counts)
        ok = r.returncode == 0 and per_engine_ok
        if not ok:
            per_slice_ok = False
            reason = f"exit {r.returncode}" if r.returncode != 0 else f"coverage counts {counts} != {expect}"
            notes.append(f"slice {spec}: {reason}")
            print(f"    slice {spec}: FAIL ({reason})", flush=True)
            print((r.stdout or "")[-1500:], flush=True)
            print((r.stderr or "")[-600:], flush=True)
        else:
            print(f"    slice {spec}: OK ({counts[0]} elements per engine pass"
                  f"{', ' + str(len(counts)) + ' engine/view lines' if len(counts) > 1 else ''})",
                  flush=True)
    if not per_slice_ok:
        return False, f"{total} elements, a slice failed — see the notes", notes
    if covered != total:
        return False, f"coverage {covered} != {total} elements", notes
    extra = f" + {other_total} compose elements in slice 1" if other_total else ""
    return True, (f"{total} elements in {(total + SLICE_CHUNK - 1) // SLICE_CHUNK} slices{extra} — "
                  f"every element pressed exactly once per engine (total {total}{extra})"), notes


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--prove", action="store_true",
                        help="also prove every gate on its fixtures (bad must fail, clean must pass)")
    parser.add_argument("--out", default="reports/ds-batch1/s2-gate-proof.json",
                        help="proof JSON destination (prove mode only)")
    args = parser.parse_args()

    results = []
    for name in GATES:
        kind = "browser" if name in BROWSER_GATES else "static"
        started = time.time()
        if name in SLICED_GATES:
            ok, tail, notes = run_sliced_gate(name)
            prove = run_gate(name, ["--prove"]) if args.prove else None
            prove_tail = last_line(prove.stdout) if prove else ""
            ok = ok and (prove is None or prove.returncode == 0)
            print(f"=== ds gate: {name} ({kind}, sliced) -> {'OK' if ok else 'FAIL'} | {tail}"
                  + (f" | prove exit {prove.returncode} ({prove_tail})" if prove else ""), flush=True)
            for n in notes:
                print(f"    note: {n}", flush=True)
            results.append({
                "gate": name, "kind": kind, "sliced": True,
                "current_exit": 0 if ok else 1, "current_tail": tail,
                "prove_exit": prove.returncode if prove else None,
                "prove_tail": prove_tail,
                "seconds": round(time.time() - started, 1),
            })
            continue
        current = run_gate(name)
        prove = run_gate(name, ["--prove"]) if args.prove else None

        ok = current.returncode == 0 and (prove is None or prove.returncode == 0)
        tail = last_line(current.stdout)
        prove_tail = last_line(prove.stdout) if prove else ""
        print(f"=== ds gate: {name} ({kind}) -> {'OK' if ok else 'FAIL'} | current exit {current.returncode}"
              + (f" | prove exit {prove.returncode} ({prove_tail})" if prove else "")
              + (f" | {tail}" if tail else ""), flush=True)
        if not ok:
            print((current.stdout or "")[-2500:], flush=True)
            print((current.stderr or "")[-1200:], flush=True)
            if prove is not None:
                print((prove.stdout or "")[-2500:], flush=True)
                print((prove.stderr or "")[-1200:], flush=True)
        results.append({
            "gate": name, "kind": kind,
            "current_exit": current.returncode, "current_tail": tail,
            "prove_exit": prove.returncode if prove else None,
            "prove_tail": prove_tail,
            "seconds": round(time.time() - started, 1),
        })

    failed = [r for r in results if (r["current_exit"] != 0) or (r["prove_exit"] not in (None, 0))]
    print("\n===== ds gates summary =====", flush=True)
    for r in results:
        line = f"  {'OK  ' if r not in failed else 'FAIL'} {r['gate']}"
        if r["current_tail"]:
            line += f" | {r['current_tail']}"
        print(line, flush=True)
    print(f"total: {len(results)} gates, {len(results) - len(failed)} ok, {len(failed)} failed", flush=True)
    if failed:
        print("failed gates:", ", ".join(r["gate"] for r in failed), flush=True)

    if args.prove:
        proof = {
            "stage": "S2 — أدوات الفحص (وكيل الفحوص)",
            "date": time.strftime("%Y-%m-%d"),
            "mode": "prove + current-state",
            "definition": "لكل بوابة: الشاهد المخالف يجب أن يفشل (بوابة --prove تتوقع exit 1 من الشاهد المخالف وexit 0 من النظيف؛ تخرج 0 فقط إذا حدث ذلك)، والحالة الحالية تنجح (exit 0). بوابة لم تثبت فشلها على مخالفتها مرفوضة.",
            "gates": [],
        }
        for r in results:
            proof["gates"].append({
                "gate": r["gate"],
                "engine": r["kind"] + (" (chromium+webkit)" if r["kind"] == "browser" else ""),
                "violation_fixture": f"tools/ds-gates/fixtures/{r['gate']}/bad",
                "clean_fixture": f"tools/ds-gates/fixtures/{r['gate']}/clean",
                "expected_failure_exit": 1,
                "expected_success_exit": 0,
                "failure_detected_on_violation": r["prove_exit"] == 0,  # prove exit 0 == bad failed + clean passed
                "current_state_exit": r["current_exit"],
                "current_state_tail": r["current_tail"],
                "prove_exit": r["prove_exit"],
            })
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(proof, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"proof evidence written: {out}", flush=True)

    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
