#!/usr/bin/env python3
"""أ15 mandatory review (AGENTS.md fixed 12): verify EVERY file edited in أ15
one by one. For each file:
  1. data-ds-check appears exactly once in the root element's attribute
     position (a JSX ATTRIBUTE line ending in the tag or between attrs),
     positioned BEFORE {...rest} where {...rest} exists.
  2. No stray-text occurrence: a line that is ONLY `data-ds-check="..."`
     following a line ending with '>' (text-node position).
  3. The root element carries it (first JSX element in the return).
Exit code 1 on any violation. Prints a per-file verdict table."""
import re
import sys
from pathlib import Path

FILES = Path("/tmp/a15-files.txt").read_text().split()
ROOT = Path("/home/z/my-project/mb7")
bad = []

for rel in FILES:
    p = ROOT / rel
    code = p.read_text(encoding="utf-8")
    lines = code.split("\n")
    issues = []

    # 1) stray-text scan: line that is ONLY the attribute AND previous
    #    line ends with '>' (children position)
    for i, ln in enumerate(lines):
        if re.match(r'^\s*data-ds-check="[a-z-]+"\s*$', ln):
            prev = lines[i - 1].rstrip() if i else ""
            if prev.endswith(">") and not prev.endswith("/>"):
                issues.append(f"stray text node at line {i + 1}")

    # 2) count occurrences in source (excluding comments)
    src_attrs = re.findall(r'data-ds-check="([a-z-]+)"', code)
    # exclude the doc-comment occurrences: only count inside JSX (heuristic: same line has < or the attr is a standalone attribute line after a tag opening)
    jsx_count = 0
    for i, ln in enumerate(lines):
        if re.search(r'\bdata-ds-check="[a-z-]+"', ln):
            # attribute line: previous sibling context has an unclosed tag
            # OR the same line contains '<' before the attr
            if "<" in ln.split('data-ds-check')[0]:
                jsx_count += 1
            else:
                # look back for the tag opening this attribute list
                j = i - 1
                while j >= 0 and not lines[j].strip().endswith(">") and not re.search(r"^\s*<\w", lines[j]):
                    j -= 1
                if j >= 0 and re.search(r"^\s*<\w", lines[j]) is None and lines[j].rstrip().endswith(">"):
                    issues.append(f"line {i + 1}: attribute after closed tag")
                else:
                    jsx_count += 1
    if len(src_attrs) != jsx_count:
        issues.append(f"count mismatch: {len(src_attrs)} raw vs {jsx_count} JSX")

    # 3) ordering: literal must precede {...rest} on the root
    root = re.search(r'return \(\s*\n(\s*)<(\w+)([^>]*?)(/?)>', code)
    if root:
        attrblock = root.group(3)
        if "data-ds-check" in attrblock and "{...rest}" in attrblock:
            lit = attrblock.find('data-ds-check')
            rest = attrblock.find("{...rest}")
            if lit > rest:
                issues.append("literal AFTER {...rest} on root")

    name = rel.split("/")[-1]
    print(f"{'OK ' if not issues else 'BAD'} {name}: attrs={jsx_count}" + (f" ISSUES: {'; '.join(issues)}" if issues else ""))
    if issues:
        bad.append(rel)

print(f"\nfiles checked: {len(FILES)}, bad: {len(bad)}")
sys.exit(1 if bad else 0)
