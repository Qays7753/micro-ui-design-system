#!/bin/bash
# الاستعمال من جذر المستودع: bash /tmp/save.sh <رقم الوكيل 1-5> <رابط الدفع وفيه الرمز>
# فرع ثابت لكل وكيل: save/agent-N. كل حفظ يُبنى فوق السابق، فلا يضيع شيء ولو مُسح الجهاز، ولا force-push.
case "$1" in [1-5]) B="save/agent-$1";; *) echo "لم يُحفظ: اكتب رقم الوكيل"; exit 1;; esac
export GIT_INDEX_FILE=$(mktemp -u)
git read-tree HEAD && git add -u && git add ds docs tools previews || { echo "لم يُحفظ"; exit 1; }
T=$(git write-tree); H=$(git rev-parse HEAD); rm -f "$GIT_INDEX_FILE"
P="-p $H"; O=$(git ls-remote "$2" "refs/heads/$B" | cut -f1)
if [ -n "$O" ]; then git cat-file -e "$O" 2>/dev/null || git fetch -q "$2" "$B" || { echo "لم يُحفظ"; exit 1; }
  [ "$O" = "$H" ] || P="-p $O -p $H"; fi
C=$(git commit-tree "$T" $P -m "حفظ $(date -u +%F_%T)")
git push -q "$2" "$C:refs/heads/$B" && [ "$(git ls-remote "$2" "refs/heads/$B" | cut -f1)" = "$C" ] && echo "حُفظ $C على $B" || echo "لم يُحفظ"
