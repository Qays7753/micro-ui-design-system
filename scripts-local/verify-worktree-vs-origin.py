#!/usr/bin/env python3
"""Compare every untracked & modified working-tree file against origin/main blobs.

Purpose (Part 0 rescue): decide whether the local working tree holds ANY unique
unpushed work, or whether it is a partial fast-forward toward origin/main whose
content is already fully pushed.

Output: counts of MATCH / DIFFER / ABSENT-IN-ORIGIN per category, and a list of
every path that differs from origin/main (unique local work -> must be backed
up in tar and re-applied after merge).
"""
import subprocess
import sys

REPO = "/home/z/my-project"


def sh(args):
    return subprocess.run(args, cwd=REPO, capture_output=True, text=True)


def origin_blob_hash(path):
    r = sh(["git", "rev-parse", f"origin/main:{path}"])
    if r.returncode != 0:
        return None
    return r.stdout.strip()


def local_blob_hash(path):
    r = sh(["git", "hash-object", path])
    if r.returncode != 0:
        return None
    return r.stdout.strip()


def main():
    # All untracked files (non-ignored), expanded to individual paths
    r = sh(["git", "ls-files", "--others", "--exclude-standard"])
    untracked = [p for p in r.stdout.splitlines() if p.strip()]
    # All working-tree-modified files vs HEAD
    r = sh(["git", "diff", "--name-only", "HEAD"])
    modified = [p for p in r.stdout.splitlines() if p.strip()]

    results = {"untracked": {"match": 0, "differ": [], "absent": []},
               "modified": {"match": 0, "differ": [], "absent": []}}

    for category, paths in (("untracked", untracked), ("modified", modified)):
        for p in paths:
            ob = origin_blob_hash(p)
            if ob is None:
                results[category]["absent"].append(p)
                continue
            lb = local_blob_hash(p)
            if lb == ob:
                results[category]["match"] += 1
            else:
                results[category]["differ"].append(p)

    for cat in ("untracked", "modified"):
        r = results[cat]
        print(f"[{cat}] files={len(untracked if cat=='untracked' else modified)} "
              f"match={r['match']} differ={len(r['differ'])} absent_in_origin={len(r['absent'])}")
        for p in r["differ"]:
            print(f"  DIFFER  {p}")
        for p in r["absent"]:
            print(f"  ABSENT  {p}")

    total_unique = (len(results["untracked"]["differ"])
                    + len(results["untracked"]["absent"])
                    + len(results["modified"]["differ"])
                    + len(results["modified"]["absent"]))
    print(f"\nUNIQUE_LOCAL_PATHS={total_unique}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
