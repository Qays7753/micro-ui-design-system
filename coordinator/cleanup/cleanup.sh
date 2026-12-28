#!/bin/bash
# حذف الأفرع والوسوم القديمة بموافقة المالك 28/12/2026. الاستعمال: bash cleanup.sh <قائمة المراجع> <رابط الدفع وفيه الرمز>
# لا يحذف مرجعاً إلا إذا كان رقمه كما في القائمة، وكان عمله داخل commit الأرشيف. تشغيله مرتين آمن.
BOX=9b615b26ea1e63966b0eebad2a9d94559768fa83; TAG=refs/tags/archive/all-2026-12-28; L="$1"; U="$2"
git fetch -q "$U" ccr-1bbe1186-fys05f && git merge-base --is-ancestor $BOX FETCH_HEAD || { echo "توقف: الأرشيف غير موجود"; exit 1; }
[ "$(git ls-remote "$U" $TAG | cut -f1)" = $BOX ] || git push -q "$U" $BOX:$TAG
[ "$(git ls-remote "$U" $TAG | cut -f1)" = $BOX ] || { echo "توقف: وسم الأرشيف لم يُرفع. لم يُحذف شيء"; exit 1; }
NOW=$(git ls-remote "$U"); A=(); R=(); skip=0
while read -r o r; do
  case "$r" in refs/heads/rescue/*|refs/tags/archive/*) ;; *) echo "تُرك (خارج النطاق): $r"; skip=$((skip+1)); continue;; esac
  [ "$r" = $TAG ] && continue
  c=$(awk -v r="$r" '$2==r{print $1}' <<<"$NOW"); [ -z "$c" ] && continue
  p=$(awk -v r="$r^{}" '$2==r{print $1}' <<<"$NOW"); p=${p:-$c}
  if [ "$c" = "$o" ] && git merge-base --is-ancestor "$p" $BOX 2>/dev/null; then A+=("--force-with-lease=$r:$o"); R+=(":$r")
  else echo "تُرك (تغيّر أو ليس في الأرشيف): $r"; skip=$((skip+1)); fi
done < "$L"
[ ${#R[@]} -gt 0 ] && git push -q "${A[@]}" "$U" "${R[@]}"
NOW=$(git ls-remote "$U"); left=0; while read -r o r; do grep -q "	$r\$" <<<"$NOW" && left=$((left+1)); done < "$L"
echo "حُذف ${#R[@]}، وتُرك $skip، وبقي من القائمة $left"; echo "الأفرع الآن:"; git ls-remote --heads "$U" | cut -f2
