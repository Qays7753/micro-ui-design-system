"""compare_before_after.py — فروق البكسل بين مرحلتي القبل والبعد."""
import json
from pathlib import Path
from PIL import Image, ImageChops

ROOT = Path('/home/z/my-project/micro-ui-design-system/logs/probe-transfer')
before = ROOT / 'before'
after = ROOT / 'after'


def diff_stats(a: Path, b: Path):
    ia = Image.open(a).convert('RGB')
    ib = Image.open(b).convert('RGB')
    if ia.size != ib.size:
        return {'sizeChanged': True, 'before': ia.size, 'after': ib.size}
    diff = ImageChops.difference(ia, ib)
    bbox = diff.getbbox()
    hist = diff.convert('L').histogram()
    total = ia.size[0] * ia.size[1]
    changed = sum(hist[16:])  # بكسلات تغيرت ملموساً (فرق > 16/255)
    return {
        'sizeChanged': False,
        'bbox': bbox,
        'changedPct': round(100 * changed / total, 2),
    }


out = {}
for fb in sorted(before.glob('*.png')):
    fa = after / fb.name
    if not fa.exists():
        out[fb.name] = {'missing': True}
        continue
    out[fb.name] = diff_stats(fb, fa)

(ROOT / 'compare.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
for name, d in sorted(out.items()):
    if d.get('missing'):
        print(f'{name}: MISSING in after')
    else:
        print(f"{name}: {d['changedPct']}% changed bbox={d['bbox']}")
