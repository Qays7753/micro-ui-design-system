#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""css_rules.py — محلل قواعد CSS بسيط يتعامل مع التداخل (@media).

يُستخدم داخل tools/host-check.py ويعيد قائمة قواعد:
    {file, line, selector, decls, media}
التعليقات تُحذف قبل التحليل. القواعد داخل @media تحمل شرطها في media.
"""

import re


def strip_comments(text: str) -> str:
    return re.sub(r"/\*.*?\*/", "", text, flags=re.S)


def parse_rules(text: str, file: str = "") -> list[dict]:
    rules: list[dict] = []
    depth = 0
    buf = []
    media_stack: list[str] = []
    i = 0
    n = len(text)
    line = 1
    sel_start_line = 1

    while i < n:
        ch = text[i]
        if ch == "\n":
            line += 1
            i += 1
            continue
        if ch == "{":
            selector = "".join(buf).strip()
            buf = []
            if selector.startswith("@media") or selector.startswith("@supports"):
                media_stack.append(selector)
                depth += 1
                # موضع بداية القاعدة الداخلية بعد فتح القوس
                i += 1
                sel_start_line = line
                continue
            if selector.startswith("@"):
                # @keyframes/@font-face وغيرها — نقفز إلى نهاية الكتلة
                depth += 1
                buf = []
                i += 1
                continue
            rules.append({
                "file": file,
                "line": sel_start_line,
                "selector": re.sub(r"\s+", " ", selector),
                "media": " and ".join(media_stack),
            })
            depth += 1
            # القراءة حتى إغلاق القاعدة (بلا تداخل معلن داخل القاعدة)
            j = text.find("}", i)
            decls = text[i + 1: j]
            rules[-1]["decls"] = re.sub(r"\s+", " ", decls.strip())
            line += text.count("\n", i, j + 1)
            i = j + 1
            depth -= 1
            buf = []
            sel_start_line = line
            continue
        if ch == "}":
            if media_stack and depth > 0:
                media_stack.pop()
            depth = max(0, depth - 1)
            buf = []
            i += 1
            sel_start_line = line
            continue
        if not buf:
            sel_start_line = line
        buf.append(ch)
        i += 1
    return rules


def find_mds_rules(css_dir) -> list[dict]:
    """كل قاعدة فيها صنف .mds- من كل ملفات CSS في دليل."""
    out = []
    for f in sorted(css_dir.rglob("*.css")):
        text = strip_comments(f.read_text(encoding="utf-8"))
        for r in parse_rules(text, str(f)):
            if ".mds-" in r["selector"]:
                out.append(r)
    return out


if __name__ == "__main__":
    import pathlib
    import sys
    root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "ds/sim/src")
    rules = find_mds_rules(root)
    print(f"{len(rules)} rules with .mds-")
    for r in rules:
        print(f"{r['file']}:{r['line']} [{'@' + r['media'] if r['media'] else '-'}] {r['selector'][:80]} | {r['decls'][:90]}")
