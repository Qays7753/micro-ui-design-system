#!/usr/bin/env python3
"""One-shot: m24 measures the untransformed layout height (offsetHeight)."""
import pathlib

p = pathlib.Path('tools/ds-gates/ds-layout.py')
s = p.read_text(encoding='utf-8')

old = """    for (const [key, members] of groups) {
      if (members.length < 2) continue;
      const hs = members.map((m) => m.getBoundingClientRect().height);"""

new = """    for (const [key, members] of groups) {
      if (members.length < 2) continue;
      // m24 measures the LAYOUT height (offsetHeight — untransformed):
      // a data drawing (ChartCompare's bars) carries its DATA on scaleY,
      // so the boxes are equal and only the transform differs — the
      // rendered rect would measure the data, not the row's geometry.
      const hs = members.map((m) => m.offsetHeight || m.getBoundingClientRect().height);"""

assert old in s, 'anchor not found'
s = s.replace(old, new)
p.write_text(s, encoding='utf-8')
print('m24 now measures offsetHeight (untransformed layout height)')
