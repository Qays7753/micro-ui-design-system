#!/usr/bin/env python3
"""Measure the right-edge cut across webkit shots: for each shot, find the
background boundary columns and how many non-background pixels touch the
right edge (content touching the capture edge = evidence of a cut)."""
from PIL import Image
import os

D = '/home/z/my-project/fix-shots/webkit-iphone13'
names = ['button.png', 'money.png', 'save-state.png', 'period-switcher.png',
         'quantity-stepper.png', 'text-field.png', 'tab-bar.png', 'week-strip.png',
         'month-grid.png', 'data-table.png']
for n in names:
    p = os.path.join(D, n)
    im = Image.open(p).convert('RGB')
    w, h = im.size
    px = im.load()
    # column profile: count non-background pixels in the last 12 columns
    bg = px[w - 1, h // 2]  # edge color as background reference
    def col_ink(x):
        c = 0
        for y in range(0, h, 6):
            r, g, b = px[x, y]
            if abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2]) > 60:
                c += 1
        return c
    right_cols = [col_ink(w - 1 - i) for i in range(12)]
    left_cols = [col_ink(i) for i in range(12)]
    print(f"{n:24s} {w}x{h}  right-edge ink {right_cols}  left-edge ink {left_cols}")
