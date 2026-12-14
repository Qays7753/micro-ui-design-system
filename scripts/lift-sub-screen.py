#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Lift the O-01 sub screen into its own compose scope — string-anchored,
no line arithmetic."""
import re

P = '/home/z/my-project/micro-ui-design-system/ds/lab/src/domains/delivery.tsx'
src = open(P, encoding='utf-8').read()

START = '      {/* O-01 «دليل السائقين» — شاشة فرعية (ب2): ContextBar sub بلا بحث،'
DIV_OPEN = '<div className="lab-sub-screen" data-ds-check="delivery-drivers-sub">'
CLOSE = '\n      </div>\n'
TAIL = '</Button></span>'

s = src.index(START)
d = src.index(DIV_OPEN, s)
assert s < d < s + 400, 'comment/div adjacency'
# the block's close: the first 6-space </div> after the div open
c = src.index(CLOSE, d) + 1  # skip the \n
# the close must come after the block's last content (قدّم كسائق span)
assert TAIL in src[d:c], 'content sanity'
block = src[s:c - 1 + len(CLOSE)]  # c-1: start of the \n-anchored close

# remove the block (plus the blank line that follows it) from the compose
removed = src[:s] + src[c + len(CLOSE):]
removed = removed.replace('\n\n\n      {/* O-09', '\n\n      {/* O-09', 1)

# the new screen: dedent the CONTENT by 4 (it rode inside two divs; now one)
content = block[len(START):]
content = content[:content.index(DIV_OPEN)] + content[content.index(DIV_OPEN) + len(DIV_OPEN):]
content = content[:content.rindex(CLOSE)]
content = re.sub(r'^(    )', '', content.strip('\n'), flags=re.M)
content = content.replace("label={t('sr.back')}", "label={ar['delivery.drivers'].text}", 1)

screen = (
    '\n'
    '    {/* O-01 «دليل السائقين» (ب2) — its OWN compose scope (#93/check 2:\n'
    '        one screen = one h1 — as a nested div the tool counted both bars\n'
    "        h1s in one scope). The sub bar carries the SCREEN NAME (Decision\n"
    "        39/L7: the box is the screen's only h1), not «رجوع». */}\n"
    '    <div className="lab-compose-screen lab-sub-screen" data-ds-check="delivery-drivers-compose">\n'
    + content
    + '\n    </div>\n'
)

# fragment open
removed = removed.replace(
    '  return (\n    <div className="lab-compose-screen" data-ds-check="delivery-compose">',
    '  return (\n    <>\n    <div className="lab-compose-screen" data-ds-check="delivery-compose">',
    1,
)

# insert the screen + fragment close before the final );
tail_anchor = "      {fires.length ? <div className=\"lab-row lab-row--full\"><span className=\"lab-label\">{fires.join('\xa0، ')}</span></div> : null}\n    </div>\n  );"
assert tail_anchor in removed, 'tail anchor missing'
removed = removed.replace(
    tail_anchor,
    "      {fires.length ? <div className=\"lab-row lab-row--full\"><span className=\"lab-label\">{fires.join('\xa0، ')}</span></div> : null}\n    </div>\n"
    + screen
    + '    </>\n  );',
    1,
)

open(P, 'w', encoding='utf-8').write(removed)

# verify
opens = len(re.findall(r'<div', removed))
closes = len(re.findall(r'</div>', removed))
print('div balance:', opens, '/', closes)
assert opens == closes
assert removed.count('delivery-compose') == 1
assert removed.count('delivery-drivers-compose') == 1
assert removed.count('delivery-drivers-sub') == 0
assert "label={ar['delivery.drivers'].text}" in removed
print('OK — lifted')
