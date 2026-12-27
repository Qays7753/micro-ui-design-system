#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""check30-audit.py — الفحص 30 (أدلة ما قبل A13 وبعده): لا اسم مهجور يستعمله شيء.
يشمل الثمانية (القرار 42)، وخيارات N4 (pair وtrimZeros وpresentation=sheet
وappearance=bar)، ومرادفات tokens.json (F5.5 والش4 والش7 وradius.inset
وbutton-compact*)، بكل الأشكال: استيراد، JSX، قيمة خاصية، ومتغير CSS.
التصنيف: استعمال فعلي (سطر كود) مقابل ذكر توثيقي (تعليق أو سلسلة نصية
في تعليق)."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS = ROOT / "docs" / "design-system" / "tokens.json"

EIGHT = ["QuoteCard", "IssueProposalCard", "EvidenceSlot", "LocationSlot",
         "ListingEditor", "DriverJobCard", "DeliveryRequest", "JobTrack"]

TREES = {
    "ds/src (خارج مكوناتها)": (ROOT / "ds" / "src", ["components", "i18n", "lib"]),
    "ds/lab": (ROOT / "ds" / "lab" / "src", []),
    "ds/sim": (ROOT / "ds" / "sim" / "src", []),
}

CODE_EXT = {".ts", ".tsx", ".css", ".js", ".mjs"}


def files_under(base: Path, skip_dirs):
    for p in base.rglob("*"):
        if not p.is_file() or p.suffix not in CODE_EXT:
            continue
        rel = p.relative_to(base)
        if any(part in skip_dirs for part in rel.parts):
            continue
        yield p


def classify_line(line: str):
    """استعمال فعلي إن لم يكن السطر كله تعليقاً أو داخل تعليق."""
    s = line.strip()
    if s.startswith(("//", "*", "/*", "#")) or s.startswith("<!--"):
        return "توثيقي"
    # تعليق داخل السطر بعد كود؟
    for m in re.finditer(r"//|\*", s):
        pass
    return "فعلي"


def scan(name_pat, trees=TREES, exclude_names=None):
    hits = []
    for label, (base, skip) in trees.items():
        for p in files_under(base, skip):
            try:
                lines = p.read_text(encoding="utf-8").splitlines()
            except Exception:
                continue
            for i, ln in enumerate(lines, 1):
                if re.search(name_pat, ln):
                    hits.append((label, str(p.relative_to(ROOT)), i, ln.strip()[:160],
                                 classify_line(ln)))
    return hits


def section(title):
    print(f"\n== {title} ==")


def main():
    tokens = json.loads(TOKENS.read_text(encoding="utf-8"))

    section("الثمانية (القرار 42) — استيراد/JSX/نص")
    pat = r"\b(QuoteCard|IssueProposalCard|EvidenceSlot|LocationSlot|ListingEditor|DriverJobCard|DeliveryRequestCard|JobTrack)\b"
    eight_own = {n.lower() for n in ["QuoteCard", "IssueProposalCard", "EvidenceSlot",
                                     "LocationSlot", "ListingEditor", "DriverJobCard",
                                     "DeliveryRequestCard", "JobTrack"]}
    for label, path, i, ln, cls in scan(pat):
        # استبعاد ملفات المكوّنات نفسها واختباراتها داخل ds/src/components/<Name>
        rel = Path(path)
        if "ds/src/components" in path:
            comp = rel.parts[rel.parts.index("components") + 1]
            if comp.lower() in eight_own:
                continue
        print(f"  [{cls}] {path}:{i}: {ln}")

    section('QuickActions layout="pair" — استعمال فعلي')
    for label, path, i, ln, cls in scan(r'layout="pair"|layout={\s*[\'"]pair'):
        if "QuickActions" in path:
            continue
        print(f"  [{cls}] {path}:{i}: {ln}")

    section('Money trimZeros — استعمال فعلي (خارج Money نفسها)')
    for label, path, i, ln, cls in scan(r"\btrimZeros\b"):
        if "/Money/" in path or "format-money" in path:
            print(f"  [فعلي-داخل-المكوّن] {path}:{i}: {ln}")
        else:
            print(f"  [{cls}] {path}:{i}: {ln}")

    section('AskPanel presentation="sheet" — استعمال فعلي (خارج AskPanel نفسها)')
    for label, path, i, ln, cls in scan(r'presentation={?[\'"]sheet'):
        if "/AskPanel/" in path:
            print(f"  [فعلي-داخل-المكوّن] {path}:{i}: {ln}")
        else:
            print(f"  [{cls}] {path}:{i}: {ln}")

    section('ProjectSwitcher appearance="bar" — استعمال فعلي (خارج ProjectSwitcher نفسها)')
    for label, path, i, ln, cls in scan(r'appearance={?[\'"]bar'):
        if "/ProjectSwitcher/" in path:
            print(f"  [فعلي-داخل-المكوّن] {path}:{i}: {ln}")
        else:
            print(f"  [{cls}] {path}:{i}: {ln}")

    # مرادفات tokens.json — متغيرات CSS القديمة بالاسم المضبوط
    section("مرادفات tokens.json — متغيرات CSS القديمة (المولدة من synonyms والش4 والش7 وinset وbutton-compact)")
    syn = tokens.get("motion", {}).get("synonyms", {})
    legacy_vars = set()
    for s, sub in syn.items():
        for k in (sub.keys() if isinstance(sub, dict) else []):
            legacy_vars.add(f"--mds-motion-{s}-{k}".lower())
    ch4 = ["row-trailing-max-ratio", "title-max-lines", "toast-max-lines", "max-segments",
           "max-wells-per-surface", "textarea-max-lines", "ask-input-max-lines",
           "amount-hidden-glyphs", "sheet-height", "spinner-arc", "skeleton-widths",
           "chart-area-opacity", "bar-width-ratio"]
    for n in ch4:
        legacy_vars.add(f"--mds-size-{n}".lower())
    legacy_vars.add("--mds-size-button-compact")
    legacy_vars.add("--mds-size-button-compact-large")
    # الش7: القديم layout.empty-state-content-max — والجديد size.empty-state-content-max (لا يحسب)
    legacy_vars.add("--mds-layout-empty-state-content-max")
    legacy_vars.add("--mds-layout-photo-columns")
    legacy_vars.add("--mds-layout-timeline-hours")
    legacy_vars.add("--mds-radius-inset")
    var_pat = "|".join(re.escape(v) for v in sorted(legacy_vars))
    count = 0
    for label, path, i, ln, cls in scan(var_pat, trees={
        "ds/src": (ROOT / "ds" / "src", []),
        "ds/lab": (ROOT / "ds" / "lab" / "src", []),
        "ds/sim": (ROOT / "ds" / "sim" / "src", []),
    }):
        # tokens.css المولّد لا يحسب استعمالاً (سيُعاد توليده)
        if path.endswith("ds/src/tokens/tokens.css"):
            continue
        count += 1
        print(f"  [{cls}] {path}:{i}: {ln}")
    if count == 0:
        print("  صفر استعمال خارج المولّد")

    # أسماء TS القديمة: مفاتيح موجودة في synonyms فقط (exit.lg سلمية — synonyms.exit فيها ms/ease وحدهما)
    section("أسماء الحركة القديمة على مستوى TS (مفاتيح synonyms فقط)")
    ts_pat = r"MOTION\.(pressIn|pressOut|quick|standard|emphasized|fade|count|growth|splash|sheetDismiss|sheetOpenSettle|revealDelay|askThinkStep|skeletonPulse)\b"
    for label, path, i, ln, cls in scan(ts_pat, trees={
        "ds/lab": (ROOT / "ds" / "lab" / "src", []),
        "ds/sim": (ROOT / "ds" / "sim" / "src", []),
    }):
        print(f"  [{cls}] {path}:{i}: {ln}")
    # المتغيّرات القديمة في CSS السلّميّة نفسها: exit.ms/exit.ease (synonyms) مقابل exit.xs..lg (سلّم)
    for label, path, i, ln, cls in scan(r"--mds-motion-(exit-ms|exit-ease|landed-ms|toast-enter-shift|stagger-max-items)\b", trees={
        "ds/lab": (ROOT / "ds" / "lab" / "src", []),
        "ds/sim": (ROOT / "ds" / "sim" / "src", []),
    }):
        print(f"  [{cls}] {path}:{i}: {ln}")

    print("\n== انتهى الفحص 30 ==")


if __name__ == "__main__":
    main()
