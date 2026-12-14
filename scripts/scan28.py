#!/usr/bin/env python3
"""Replicate design-standard-check's static scan 28 (z-index + box-shadow) for the FULL inventory."""
import re
from pathlib import Path

root = Path('/home/z/my-project/micro-ui-design-system')
ring_re = re.compile(r"box-shadow\s*:\s*(inset\s+)?0\s+0\s+0\s+")
css_files = sorted((root / 'ds/src').rglob('*.css'))
z_v, shadow_v = [], []
for path in css_files:
    rel = str(path.relative_to(root))
    for i, line in enumerate(path.read_text(encoding='utf-8').splitlines(), 1):
        stripped = line.strip()
        if 'box-shadow' in stripped:
            value = stripped.split(':', 1)[1].strip().rstrip(';').strip() if ':' in stripped else ''
            is_ring = bool(ring_re.match(stripped)) or value.startswith('inset')
            is_none_or_float = value in ('none',) or 'var(--mds-elevation-float)' in value
            if not (is_ring or is_none_or_float):
                shadow_v.append(f"{rel}:{i} ({value[:40]})")
        m = re.match(r"^\s*z-index\s*:\s*(.+?)\s*;?\s*$", stripped)
        if m:
            value = m.group(1).rstrip(';').strip()
            if 'var(--mds-layer-' not in value:
                z_v.append(f"{rel}:{i} ({value})")
print("=== z-index outside layer.* (FULL) ===")
for z in z_v:
    print(' ', z)
print(f"total z-index: {len(z_v)}")
print("=== box-shadow outside elevation.float (FULL) ===")
for s in shadow_v:
    print(' ', s)
print(f"total shadow: {len(shadow_v)}")
