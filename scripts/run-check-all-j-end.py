#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""run-check-all-j-end — عدّاء جولة الإغلاق: نفس بوابات tools/check-all.py،
لكل بوابة سجلها في reports/ds-j-end/logs/<gate>.log ونتيجتها تُلحق
بـreports/ds-j-end/results.jsonl (آخر تسجيل لكل بوابة هو المعتمد —
نمط الدمج الكبير الثاني)، والبوابة الناجحة لا تُعاد.

إصلاح البند #32 (جولة التصليح): الكاتب السابق — وهو سكربت محلي لم
يُلتزم قط — كتب النواتج الخام، فحملت سجلات ج.end الملتزمة 2841 سطرًا
بمسافة نهاية أسقطت بوابة `git diff --check` في light-static على كل
شجرة تدمج ds-v0.7.0 (DIAGNOSIS-PHONE #32، حتى على الوسم نفسه). هذا
الكاتب ملتزم في الشجرة، وكل سطر يُكتب في أي سجل يُنظّف من الفراغات
البيضاء قبل الكتابة — فلا يعود العيب مع أي جولة قادمة.

الاستعمال:
    uv run python scripts/run-check-all-j-end.py [--quick] [--skip-visual]
                                     [--only gate1,gate2] [--force]
"""
import argparse
import importlib.util
import json
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOGS = ROOT / "reports" / "ds-j-end" / "logs"
RESULTS = ROOT / "reports" / "ds-j-end" / "results.jsonl"

# tools/check-all.py is a script, not a package module — load it by path
# so the gate matrix is NEVER duplicated here (one source of truth).
_spec = importlib.util.spec_from_file_location("check_all", ROOT / "tools" / "check-all.py")
check_all = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(check_all)


def write_log(name: str, output: str) -> Path:
    """Write one gate's log with EVERY line rstripped (#32's own fix).

    The raw captured output keeps whatever whitespace a gate printed —
    a single trailing space on a committed line fails git diff --check.
    """
    LOGS.mkdir(parents=True, exist_ok=True)
    path = LOGS / f"{name}.log"
    lines = [line.rstrip() for line in output.splitlines()]
    # a blank line at EOF is its own git diff --check error ("new blank
    # line at EOF") — the trailing empties drop too (#32's full shape).
    while lines and not lines[-1]:
        lines.pop()
    path.write_text("\n".join(lines) + "\n" if lines else "", encoding="utf-8")
    return path


def append_result(name: str, code: int, tail: str, seconds: float, log_rel: str) -> None:
    RESULTS.parent.mkdir(parents=True, exist_ok=True)
    entry = {
        "gate": name,
        "status": "OK" if code == 0 else "FAIL",
        "rc": code,
        "tail": tail,
        "seconds": round(seconds, 1),
        "log": log_rel,
    }
    with RESULTS.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(entry, ensure_ascii=False) + "\n")


def last_statuses() -> dict[str, int]:
    """The LAST recorded status per gate (the merge-round pattern:
    re-running a passing gate is wasted hours — results.jsonl decides)."""
    statuses: dict[str, int] = {}
    if not RESULTS.is_file():
        return statuses
    for line in RESULTS.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            entry = json.loads(line)
        except json.JSONDecodeError:
            continue
        statuses[str(entry.get("gate"))] = int(entry.get("rc", 1))
    return statuses


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--quick", action="store_true", help="static + build gates only (check-all's own --quick)")
    parser.add_argument("--skip-visual", action="store_true", help="skip the visual regression gate")
    parser.add_argument("--only", default="", help="run ONLY these gates (comma-separated names)")
    parser.add_argument("--force", action="store_true", help="re-run gates whose last status is already OK")
    args = parser.parse_args()

    # R2.3: the real package build first — every in-repo consumer serves
    # from the built dist (check-all's own first step).
    build = subprocess.run(["node", "tools/build-package.mjs"], cwd=ROOT, capture_output=True, text=True)
    print(f"=== build: {'OK' if build.returncode == 0 else 'FAIL'}", flush=True)
    write_log("build", (build.stdout or "") + (build.stderr or ""))
    if build.returncode != 0:
        print(build.stdout[-3000:])
        print(build.stderr[-2000:])
        return 1

    out = Path(tempfile.mkdtemp(prefix="micro-j-end-"))
    matrix = check_all.build_gates(args.quick, out, args.skip_visual)
    only = {name.strip() for name in args.only.split(",") if name.strip()}

    done = last_statuses()
    skipped = []
    todo = []
    for name, command in matrix:
        if only and name not in only:
            continue
        if not args.force and not only and done.get(name) == 0:
            skipped.append(name)
            continue
        todo.append((name, command))

    needs_server = any(not name.startswith(("ds-", "standalone", "catalog", "manifest", "package",
                                            "static", "lint", "link-check", "hardcoded-text",
                                            "labels-doc", "build")) for name, _ in todo)
    server = check_all.start_server() if needs_server else None
    if needs_server and not check_all.port_open(check_all.SERVER_PORT):
        print("run-check-all-j-end: failed to start the preview server on port 5000")
        if server:
            server.terminate()
        return 1

    failed = []
    try:
        for name, command in todo:
            print(f"=== gate: {name} ({' '.join(command[1:])})", flush=True)
            t0 = time.monotonic()
            proc = subprocess.run(command, cwd=ROOT, capture_output=True, text=True)
            seconds = time.monotonic() - t0
            tail = ""
            for line in reversed((proc.stdout or "").strip().splitlines()):
                if line.strip():
                    tail = line.strip()
                    break
            log_path = write_log(name, (proc.stdout or "") + (proc.stderr or ""))
            append_result(name, proc.returncode, tail, seconds, str(log_path.relative_to(ROOT)))
            if proc.returncode != 0:
                failed.append(name)
                print((proc.stdout or "")[-4000:])
                print((proc.stderr or "")[-2000:])
            print(f"=== gate: {name} -> {'OK' if proc.returncode == 0 else 'FAIL'}"
                  f"{f' | {tail}' if tail else ''}", flush=True)
    finally:
        if server:
            server.terminate()

    # git diff --check rides LAST (its verdict includes the logs this
    # very runner just wrote — #32's own regression guard).
    whitespace = subprocess.run(["git", "diff", "--check"], cwd=ROOT, capture_output=True, text=True)
    ws_tail = (whitespace.stdout or "").strip().splitlines()[-1] if (whitespace.stdout or "").strip() else ""
    if not (args.quick and False):
        append_result("git-diff-check", whitespace.returncode, ws_tail or
                      ("clean (no whitespace errors on tracked files vs the index)" if whitespace.returncode == 0 else ""),
                      0.0, "")
        if whitespace.returncode != 0:
            failed.append("git-diff-check")

    if skipped:
        print(f"skipped (already OK in results.jsonl): {', '.join(skipped)}")
    print(f"total: {len(todo)} gates run, {len(todo) - len(failed)} ok, {len(failed)} failed")
    if failed:
        print("failed gates:", ", ".join(failed))
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
