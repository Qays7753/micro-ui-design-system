#!/usr/bin/env python3
"""Pack review shots into contact sheets for vision reading.
pair mode: 2 shots side-by-side (full detail). grid mode: 6 fit-boxed shots.
Usage: sheets.py <tag> <pair|grid> <out_prefix> <id1,id2,...|ALL>"""
import pathlib
import sys
from PIL import Image, ImageDraw, ImageFont

SHOTS = pathlib.Path('/home/z/my-project/review-shots')
OUT = pathlib.Path('/home/z/my-project/review-sheets')
OUT.mkdir(exist_ok=True)
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 22)


def load(tag: str, sid: str) -> Image.Image | None:
    p = SHOTS / tag / f'{sid}.png'
    if not p.exists():
        return None
    return Image.open(p).convert('RGB')


def label_bar(text: str, w: int) -> Image.Image:
    bar = Image.new('RGB', (w, 30), (18, 18, 18))
    d = ImageDraw.Draw(bar)
    d.text((8, 4), text, fill=(240, 240, 240), font=FONT)
    return bar


def fit(img: Image.Image, box_w: int, box_h: int) -> Image.Image:
    r = min(box_w / img.width, box_h / img.height, 1.0)
    return img.resize((max(1, int(img.width * r)), max(1, int(img.height * r))), Image.LANCZOS)


def main() -> None:
    tag, mode, prefix, ids = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    if ids == 'ALL':
        ids = ','.join(sorted(p.stem for p in (SHOTS / tag).glob('*.png')))
    ids = ids.split(',')

    if mode == 'pair':
        W, H, GAP = 365, 1520, 6
        chunks = [ids[i:i + 4] for i in range(0, len(ids), 4)]
        for n, chunk in enumerate(chunks, 1):
            cols = []
            for sid in chunk:
                img = load(tag, sid)
                if img is None:
                    continue
                img = fit(img, W, H - 30)
                col = Image.new('RGB', (W, 30 + img.height + 4), 'white')
                col.paste(label_bar(f'{sid}', W), (0, 0))
                col.paste(img, (0, 32))
                cols.append(col)
            if not cols:
                continue
            sheet = Image.new('RGB', (sum(c.width for c in cols) + GAP * (len(cols) - 1),
                                      max(c.height for c in cols)), 'white')
            x = 0
            for c in cols:
                sheet.paste(c, (x, 0)); x += c.width + GAP
            sheet.save(OUT / f'{prefix}-{n:02d}.png')
            print('sheet', f'{prefix}-{n:02d}', [c for c in chunk])
    else:
        CW, CH, COLS = 560, 500, 2
        per = COLS * 3
        chunks = [ids[i:i + per] for i in range(0, len(ids), per)]
        for n, chunk in enumerate(chunks, 1):
            cells = []
            for sid in chunk:
                img = load(tag, sid)
                if img is None:
                    continue
                cells.append((sid, fit(img, CW - 8, CH - 34)))
            if not cells:
                continue
            rows = (len(cells) + COLS - 1) // COLS
            sheet = Image.new('RGB', (COLS * CW, rows * CH), 'white')
            d = ImageDraw.Draw(sheet)
            for i, (sid, img) in enumerate(cells):
                x, y = (i % COLS) * CW, (i // COLS) * CH
                sheet.paste(label_bar(sid, CW), (x, y))
                sheet.paste(img, (x + 4, y + 32))
            sheet.save(OUT / f'{prefix}-{n:02d}.png')
            print('sheet', f'{prefix}-{n:02d}', [s for s, _ in cells])


if __name__ == '__main__':
    main()
