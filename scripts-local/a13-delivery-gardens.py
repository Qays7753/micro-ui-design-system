#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a13-delivery-gardens.py — استئصال حدائق السبعة المهجورة من مختبر التوصيل.
يحذف دوال الحدائق (من سطر الدالة حتى قوس الإغلاق في العمود 0)،
وأسطر تسجيلها في deliverySections، وأسماء الاستيراد — ولا يلمس شيئاً آخر."""
import re
import sys
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "ds/lab/src/domains/delivery.tsx"

GARDENS = {
    "DeliveryRequestCardGarden": "delivery-request-card",
    "QuoteCardGarden": "quote-card",
    "JobTrackGarden": "job-track",
    "IssueProposalCardGarden": "issue-proposal-card",
    "EvidenceSlotGarden": "evidence-slot",
    "LocationSlotGarden": "location-slot",
    "DriverJobCardGarden": "driver-job-card",
}
IMPORTS = ["DeliveryRequestCard", "DriverJobCard", "EvidenceSlot", "IssueProposalCard",
           "JobTrack", "LocationSlot", "QuoteCard"]

lines = P.read_text(encoding="utf-8").splitlines(keepends=True)
out = []
i = 0
n = len(lines)
removed = []

while i < n:
    ln = lines[i]
    m = re.match(r"function (\w+)\(", ln)
    hit = None
    if m and m.group(1) in GARDENS:
        hit = m.group(1)
    if hit:
        # تقدّم حتى قوس الإغلاق في العمود 0 (سطر '}' وحده)
        j = i + 1
        while j < n and lines[j].rstrip("\n") != "}":
            j += 1
        # القفز يتخطى فقرة تعليق قبل الدالة؟ لا — التعليق فوق الدالة يبقى إن كان
        # يخص الدالة: احذف سطر التعليق السابق إن كان كتلة تخص الحديقة
        start = i
        # اسحب معها كتلة تعليق جسر JSDoc/** ... */ ملاصقة من فوق إن وجدت
        k = start - 1
        while k >= 0 and lines[k].lstrip().startswith(("*", "/*", "*/", "//")):
            start = k
            k -= 1
        removed.append(hit)
        i = j + 1
        continue
    out.append(ln)
    i += 1

text = "".join(out)

# أسطر التسجيل
for fn, sec in GARDENS.items():
    text = re.sub(r"^\s*\{ id: '%s', name: [^\n]*\n" % re.escape(sec), "", text, flags=re.M)

# الاستيراد: أسماء مفردة داخل قائمة الاستيراد الكبيرة
for name in IMPORTS:
    text = re.sub(r"\b%s,\s*" % re.escape(name), "", text, count=0)
    text = re.sub(r",\s*%s\b" % re.escape(name), "", text, count=0)
    # اسم وحده في سطر: احذف السطر
    text = re.sub(r"^\s*%s,\s*$\n" % re.escape(name), "", text, flags=re.M)

P.write_text(text, encoding="utf-8")
print("removed gardens:", removed)
print("registrations left for them:",
      [s for s in GARDENS.values() if f"'{s}'" in text])
print("names left:", [nm for nm in IMPORTS if re.search(r"\b%s\b" % nm, text)])
