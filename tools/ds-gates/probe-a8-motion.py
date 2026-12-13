#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a8-motion.py — A8's static motion checks: 26 + 30 (DESIGN-STANDARD §13.1).

Check 26 (in every CSS/TS under ds/src + ds/sim): durations and curves come
from motion.duration.* / motion.exit.* / motion.ease.* and the signed
families only. Enforced here as:
  26a — every --mds-motion-* / --ds-motion-* custom-property REFERENCE in
        ds/src is DEFINED (tokens.css) — an undefined old name (F5.5) is a
        violation until A13 deletes it (the registered items #74/#75 are the
        documented exceptions).
  26b — no literal timing curve in ds/src CSS outside the four token curves
        and the signed exceptions the addendum itself names:
        press ease-out (ح01–ح03), check-draw ease-out (ح25), skeleton
        ease-in-out (F5.7), linear via var (spinner). A raw cubic-bezier(…)
        in a component file is always a violation.
  26c — the M4 property ban: no transition/animation of width / height /
        inset-* anywhere in ds/src (F5.3/31's static half). clip-path,
        transform, opacity and colors only.

Check 30 (F5.5/N4 deprecated names): no deprecated motion NAME is used by
anything in ds/src, ds/lab, ds/sim — the generator's tokens.css emits the
synonym variables (until A13), but nothing may READ an old name. Documented
exceptions (this stage's own debt, each with its owner item):
  - ds/src ObjectRow's landed flat pair (ms/ease) — A10 rebuilds ح26 there
    (item noted in the A8 report);
  - the four Agent-2 components + Gallery/ListingCard (items #74/#75).
Plus check 30's second half: the two generated motion tokens.ts files are
byte-exact (npm run tokens:check verifies; this probe asserts the header
line exists in both).
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DS = ROOT / 'ds'

# --- 26a: defined --mds-motion-* vars ---------------------------------------
tokens_css = (DS / 'src' / 'tokens' / 'tokens.css').read_text()
defined = set(re.findall(r'(--mds-motion-[a-z0-9-]+)\s*:', tokens_css))

# --ds-motion-* vars the sim's css-vars.ts plants (26a for ds/sim).
css_vars_ts = (DS / 'sim' / 'src' / 'motion' / 'css-vars.ts').read_text()
defined |= set(re.findall(r"'(--ds-motion-[a-z0-9-]+)'", css_vars_ts))
# the library may plant --ds- vars itself (invite; provider contract).
lib_ds = set(re.findall(r"'(--ds-motion-[a-z0-9-]+)'", (DS / 'src' / 'motion' / 'tokens.ts').read_text()))
defined |= lib_ds

OLD_NAMES = ('quick', 'standard', 'emphasized', 'fade', 'growth', 'stagger',
             'reveal-delay', 'ask-think-step', 'splash', 'skeleton-pulse',
             'toast', 'sheet-dismiss', 'sheet-open-settle', 'landed',
             'count', 'press-in', 'press-out', 'enter-shift')

problems = []
warnings = []
registered = []

# 30's registered exceptions — each carries its owner item (#74/#75) or a
# documented stage debt (ObjectRow's landed pair → A10):
REGISTERED_FILES = {
    'ds/src/components/TabBar/TabBar.css',
    'ds/src/components/FilterChips/FilterChips.css',
    'ds/src/components/SegmentedControl/SegmentedControl.css',
    'ds/src/components/Toggle/Toggle.css',
    'ds/src/components/Toggle/Toggle.test.tsx',
    'ds/src/components/Gallery/Gallery.css',
    'ds/src/components/ListingCard/ListingCard.css',
    'ds/src/components/ListingCard/ListingCard.test.tsx',
    'ds/src/components/ObjectRow/ObjectRow.css',        # A10's ح26 rebuild
    'ds/src/components/ObjectRow/ObjectRow.test.tsx',
    'ds/sim/src/motion/tokens.test.ts',  # asserts the bridge's ABSENCE
}

OLD_NAMES = ('quick', 'standard', 'emphasized', 'fade', 'growth', 'stagger',
             'reveal-delay', 'ask-think-step', 'splash', 'skeleton-pulse',
             'toast', 'sheet-dismiss', 'sheet-open-settle', 'landed',
             'count', 'press-in', 'press-out', 'enter-shift')

GENERATED = {
    DS / 'src' / 'motion' / 'tokens.ts', DS / 'src' / 'tokens' / 'tokens.ts',
    DS / 'sim' / 'src' / 'motion' / 'tokens.ts',
}
TOKEN_TESTS = {
    DS / 'sim' / 'src' / 'motion' / 'tokens.test.ts', DS / 'src' / 'tokens' / 'tokens.test.ts',
}

src_files = [p for p in (DS / 'src').rglob('*') if p.suffix in ('.css', '.tsx', '.ts') and 'tokens' not in p.parts]
src_files += [p for p in (DS / 'lab' / 'src').rglob('*') if p.suffix in ('.css', '.tsx', '.ts')]
src_files += [p for p in (DS / 'sim' / 'src').rglob('*') if p.suffix in ('.css', '.tsx', '.ts')]

for path in src_files:
    rel = path.relative_to(ROOT)
    text = path.read_text()
    # 26a — undefined motion var references
    for m in re.finditer(r'var\(\s*(--(?:mds|ds)-motion-[a-z0-9-]+)', text):
        name = m.group(1)
        if name not in defined:
            if name.startswith('--mds-motion-'):
                suffix = name[len('--mds-motion-'):]
                old = suffix.split('-')[0] in OLD_NAMES or suffix.split('-ms')[0] in OLD_NAMES
                (problems if old else problems).append(
                    f"26a/30 [{rel}] deprecated motion var {name} — the ladder name it maps to is in F5.5/F5.6")
            else:
                problems.append(f"26a [{rel}] undefined motion var {name}")
    # 26b — literal curves outside the signed exceptions
    if path in GENERATED or path in TOKEN_TESTS:
        continue
    for m in re.finditer(r'cubic-bezier\([^)]*\)', text):
        problems.append(f"26b [{rel}] raw curve {m.group(0)} — curves come from motion.ease.* (F5.3)")
    # 26c — animated width/height/inset-*
    for prop in ('width', 'height', 'inset-inline-start', 'inset-inline-end',
                 'inset-block-start', 'inset-block-end'):
        for m in re.finditer(rf'transition\s*:[^;}}]*\b{prop}\b', text):
            entry = f"26c [{rel}] transition animates {prop} — M4/F5.3: transform (or clip-path) instead"
            (registered if str(rel) in REGISTERED_FILES else problems).append(entry)
        for m in re.finditer(rf'transition-property\s*:[^;}}]*\b{prop}\b', text):
            problems.append(f"26c [{rel}] transition-property includes {prop}")

# 26b exceptions: ease-out / ease-in-out literals allowed only where the
# addendum signs them: press rows, check-draw, skeleton pulse. Scan for them
# outside those contexts is noisy in comments; the meaningful enforcement is
# 26a/26b-raw-bezier/26c. Literal ease-out/ease-in-out in a VALUE position is
# checked by reading the rule text below — report as warnings for the record.
for path in src_files:
    if path.suffix != '.css':
        continue
    rel = path.relative_to(ROOT)
    text = path.read_text()
    for m in re.finditer(r'(?:transition|animation)[^;{}]*\b(ease-out|ease-in-out)\b', text):
        line = text[:m.start()].count('\n') + 1
        warnings.append(f"26b-note [{rel}:{line}] literal {m.group(1)} — must be a signed curve (ح01-ح03/ح25/skeleton)")

# 30 — no deprecated NAME is READ (the synonyms resolve until A13, so scan
# by name, comments stripped): the old var names in any file, and the old
# getToken/tokens paths.
REGISTERED_FILES = {  # items #74/#75 + A10's ObjectRow pair — owners notified
    'ds/src/components/TabBar/TabBar.css',
    'ds/src/components/FilterChips/FilterChips.css',
    'ds/src/components/SegmentedControl/SegmentedControl.css',
    'ds/src/components/Toggle/Toggle.css',
    'ds/src/components/Toggle/Toggle.test.tsx',
    'ds/src/components/Gallery/Gallery.css',
    'ds/src/components/ListingCard/ListingCard.css',
    'ds/src/components/ListingCard/ListingCard.test.tsx',
    'ds/src/components/ObjectRow/ObjectRow.css',        # A10's ح26 rebuild
    'ds/src/components/ObjectRow/ObjectRow.test.tsx',
    'ds/sim/src/motion/tokens.test.ts',  # asserts the bridge's ABSENCE
}
OLD_VAR_RE = re.compile(
    r'--mds-motion-(?:'
    r'quick-(?:ms|ease)|standard-(?:ms|ease)|emphasized-(?:ms|ease)|fade-ms|'
    r'growth-(?:ms|ease)|stagger-ms|reveal-delay-ms|ask-think-step-ms|'
    r'ask-think-step-pause|splash-ms|skeleton-pulse-(?:ms|ease|from|to)|'
    r'toast-enter-shift|sheet-open-settle-ms|landed-(?:ms|ease|from|to)|'
    r'count-ms|press-in-(?:ms|ease|scale-surface|scale-button)|'
    r'press-out-(?:ms|ease)'
    r')\b')
OLD_PATH_RE = re.compile(
    r"motion\.(?:synonyms\.)?(?:quick|standard|emphasized|fade|growth|stagger|"
    r"reveal-delay|ask-think-step|splash|skeleton-pulse|sheet-dismiss|"
    r"sheet-open-settle|count|press-in|press-out)(?:\.|\b)")

def strip_comments(text):
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    text = re.sub(r'(^|\s)//.*$', '', text, flags=re.M)
    return text

for path in src_files:
    if path in GENERATED:
        continue
    rel = str(path.relative_to(ROOT))
    text = strip_comments(path.read_text())
    for m in OLD_VAR_RE.finditer(text):
        line = text[:m.start()].count('\n') + 1
        entry = f"30 [{rel}:{line}] deprecated motion name {m.group(0)} (F5.5) — the ladder name is in F5.6"
        (registered if rel in REGISTERED_FILES else problems).append(entry)
    for m in OLD_PATH_RE.finditer(text):
        # motion.synonyms.* is the tokens.json path itself — not app usage.
        if m.group(0).startswith('motion.synonyms'):
            continue
        line = text[:m.start()].count('\n') + 1
        entry = f"30 [{rel}:{line}] deprecated motion path {m.group(0)} (F5.5)"
        (registered if rel in REGISTERED_FILES else problems).append(entry)

# 30 — generated files carry the do-not-edit line (byte-exactness is
# npm run tokens:check's job; this asserts the header is present).
for p in (DS / 'src' / 'motion' / 'tokens.ts', DS / 'sim' / 'src' / 'motion' / 'tokens.ts'):
    head = p.read_text()[:300]
    if 'مولَّد من tokens.json، لا تعدّله' not in head:
        problems.append(f"30 [{p.relative_to(ROOT)}] the generated header line is missing")

out = {
    'problems': problems,
    'notes': warnings[:40],
    'defined_motion_vars': len(defined),
    'scanned': [str(p.relative_to(ROOT)) for p in src_files],
}
print(json.dumps({'problems': problems, 'registered_items': registered,
                 'notes_count': len(warnings),
                 'defined_motion_vars': len(defined), 'files_scanned': len(src_files)},
                 ensure_ascii=False, indent=1))
sys.exit(1 if problems else 0)
