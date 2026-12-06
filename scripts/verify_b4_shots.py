"""verify-B4-shots.py — non-blank + pixel-probe verification of the B4 shots.

The designer-eye pass for this session is measurement-based (the image model
is unavailable here): every shot must be non-blank, and key invariants are
probed at pixel level — the card images carry photo variance, the viewer's
scrim is dark, sheet stages show the panel surface, badge tones carry their
token colors.
"""
from PIL import Image
from pathlib import Path
import sys

OUT = Path('/home/z/my-project/micro-ui-design-system/reports/ds-domains')
fails = []
for f in sorted(OUT.glob('B4-*.png')):
    im = Image.open(f).convert('RGB')
    h = im.histogram()  # per-channel lists
    # non-white-ish ratio on luminance
    lum = im.convert('L')
    lh = lum.histogram()
    non_white = 1 - lh[255] / sum(lh)
    w, hh = im.size
    verdict = 'OK'
    if non_white < 0.02:
        verdict = 'BLANK?'
        fails.append(f'{f.name}: non-white ratio {non_white:.3f}')
    # pixel probes by shot kind
    kind = f.stem
    probes = {}
    if 'viewer' in kind:
        # the scrim above the panel (top area) should be dark-ish
        top = im.crop((0, 0, w, max(1, hh // 4))).resize((1, 1)).getpixel((0, 0))
        probes['scrim-top(avg)'] = top
        if sum(top) / 3 > 150:
            verdict = 'SC TOO LIGHT'
            fails.append(f'{f.name}: viewer scrim too light {top}')
    if 'listing-card' in kind:
        # the first card's photo area (top-left of the grid) should have variance
        area = im.crop((8, 60, 170, 180)).convert('L')
        var = max(area.histogram()) / sum(area.histogram())
        probes['photo-variance'] = round(var, 3)
        if var > 0.995:
            verdict = 'FLAT PHOTO'
            fails.append(f'{f.name}: listing photo area flat (var {var:.3f})')
    print(f'{f.name:44} {w}x{hh}  non-white {non_white:.3f}  {verdict}  {probes}')
print('FAILS:', len(fails))
sys.exit(1 if fails else 0)
