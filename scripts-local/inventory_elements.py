# tools-local/inventory_elements.py — جدول 1: سياق كل <button>/<input>/role="dialog" في المحاكاة (عدا الاختبارات)
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/micro-ui-design-system/ds/sim/src')
PAT = re.compile(r'<button|<input|role="dialog"')

skip_parts = [('.test.', ''), ]
out = []
for p in sorted(ROOT.rglob('*')):
    if not p.is_file() or p.suffix not in ('.tsx', '.ts'):
        continue
    if '.test.' in p.name:
        continue
    text = p.read_text(encoding='utf-8')
    lines = text.split('\n')
    rel = str(p.relative_to(ROOT))
    for i, line in enumerate(lines):
        if PAT.search(line):
            # اجمع السياق حتى إغلاق الوسم (حتى 12 سطراً)
            ctx_lines = [lines[i].strip()]
            depth = 1
            j = i + 1
            while j < len(lines) and depth <= 12:
                ctx_lines.append(lines[j].strip())
                depth += 1
                seg = ' '.join(ctx_lines)
                if re.search(r'</button>\s*$|/>', lines[j]) and '<button' in lines[j]:
                    break
                if '</button>' in lines[j] and '<button' not in lines[j]:
                    break
                if 'role="dialog"' in lines[i] and '>' in lines[j] and '</div>' not in lines[j] and depth > 2:
                    # للحوار يكفي 3 أسطر من الخصائص
                    if depth >= 4: break
                j += 1
            ctx = ' '.join(x for x in ctx_lines if x)[:420]
            out.append(f"{rel}:{i+1}\n    {ctx}\n")

print(f"TOTAL: {len(out)}")
print('\n'.join(out))
