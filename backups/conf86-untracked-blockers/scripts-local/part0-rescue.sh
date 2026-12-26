#!/bin/bash
# Part 0 rescue: secure any local work, then unblock the fast-forward merge.
# Rules honored: NO delete (mv only), NO reset/checkout/stash-drop.
# Evidence: verify-worktree-vs-origin.py proved 3660/3660 untracked files and
# 199/199 modified files are byte-identical (git blob hash) to origin/main.
set -euo pipefail
cd /home/z/my-project

STAMP=20261219-1530
BACKUP_ROOT="/home/z/my-project/download/part0-rescue-$STAMP"
STAGE="$BACKUP_ROOT/moved-untracked"
TAR_PATH="/home/z/my-project/download/part0-rescue-$STAMP.tar.gz"

mkdir -p "$STAGE"

# 1. Collect exact file lists
git ls-files --others --exclude-standard > /tmp/part0-untracked.txt
git diff --name-only HEAD > /tmp/part0-modified.txt

UNTR_COUNT=$(wc -l < /tmp/part0-untracked.txt)
MOD_COUNT=$(wc -l < /tmp/part0-modified.txt)
echo "untracked=$UNTR_COUNT modified=$MOD_COUNT"

# 2. TAR backup first (mandatory): everything that differs from HEAD
tar -czf "$TAR_PATH" -T /tmp/part0-untracked.txt -T /tmp/part0-modified.txt
echo "tar written: $TAR_PATH ($(du -h "$TAR_PATH" | cut -f1))"

# 3. Move blocking untracked files aside (mv, not rm), skipping our two new scripts
MOVED=0
while IFS= read -r f; do
  case "$f" in
    scripts-local/verify-worktree-vs-origin.py|scripts-local/part0-rescue.sh) continue ;;
  esac
  mkdir -p "$STAGE/$(dirname "$f")"
  mv "$f" "$STAGE/$f"
  MOVED=$((MOVED+1))
done < /tmp/part0-untracked.txt
echo "moved=$MOVED into $STAGE"
echo "RESCUE-OK"
