#!/usr/bin/env bash
# Rescue: move untracked files outside the repo, restore modified tracked files to HEAD.
# Nothing is deleted: untracked files are MOVED to /home/z/micro-rescue-untracked/
# (and everything already has a full copy in /home/z/micro-rescue-20261223.tar.gz).
set -u
cd /home/z/my-project
DEST=/home/z/micro-rescue-untracked
mkdir -p "$DEST"

echo "== moving untracked (non-ignored) files =="
git ls-files --others --exclude-standard -z | while IFS= read -r -d '' f; do
  mkdir -p "$DEST/$(dirname "$f")"
  mv "$f" "$DEST/$f"
done
echo "moved: $(find "$DEST" -type f | wc -l) files"

echo "== restoring modified tracked files to HEAD content =="
n=0
git diff --name-only HEAD -z | while IFS= read -r -d '' f; do
  git show "HEAD:$f" > "$f"
done
git diff --name-only HEAD | wc -l | xargs echo "restored tracked files:"

echo "== git status after =="
git status --porcelain | head -10
git status --porcelain | wc -l | xargs echo "status lines:"
