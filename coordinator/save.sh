#!/bin/bash
# الاستعمال من جذر المستودع: bash /tmp/save.sh <فرع الحفظ> <رابط الدفع وفيه الرمز>
export GIT_INDEX_FILE=/tmp/save.idx
git read-tree HEAD && git add -u && git add ds docs tools previews
T=$(git write-tree); H=$(git rev-parse HEAD)
L=$(git rev-parse -q --verify "refs/save/$1" || echo "$H")
[ "$L" = "$H" ] && P="-p $H" || P="-p $L -p $H"
C=$(git commit-tree "$T" $P -m "حفظ $(date +%F_%T)")
git push -q "$2" "$C:refs/heads/$1" && git update-ref "refs/save/$1" "$C" && echo "حُفظ $C" || echo "لم يُحفظ"
