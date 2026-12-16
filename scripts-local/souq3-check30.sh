#!/usr/bin/env bash
# الفحص 30 — grep الاستعمال المهجور على شاشات السوق والمورد (الوكيل الرابع)
# والمهجورات الثمانية + خيارات N4، بكل الصيغ. السجل يُرفع مع الأدلة.
cd /home/z/my-project/micro-ui-design-system
{
echo "# الفحص 30 — ds/sim (شاشات الوكيل الرابع وds/sim كاملة) — $(date +%F)"
echo "# المهجورات الثمانية (القرار 42) + خيارات N4، بكل الصيغ:"
echo
for name in QuoteCard IssueProposalCard EvidenceSlot LocationSlot ListingEditor DriverJobCard DeliveryRequestCard JobTrack; do
  echo "== $name =="
  rg -n "$name" ds/sim/src --glob '!*.test.*' | rg -v "ListingEditorScreen|الرابع|S-05|بند 114|المحرر" || echo "صفر استعمال"
  echo
done
echo "== QuickActions layout=\"pair\" =="
rg -n 'layout="pair"|layout: .pair.' ds/sim/src --glob '!*.test.*' || echo "صفر استعمال"
echo
echo "== Money trimZeros =="
rg -n "trimZeros" ds/sim/src --glob '!*.test.*' || echo "صفر استعمال"
echo
echo "== AskPanel presentation=\"sheet\" =="
rg -n 'presentation="sheet"' ds/sim/src --glob '!*.test.*' || echo "صفر استعمال"
echo
echo "== ProjectSwitcher appearance=\"bar\" =="
rg -n 'appearance="bar"' ds/sim/src --glob '!*.test.*' || echo "صفر استعمال"
} 2>&1 | tee logs/souq3-check30.log
