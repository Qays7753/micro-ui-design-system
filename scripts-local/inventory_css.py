# tools-local/inventory_css.py — جدول 2: تجاوزات .mds- والقيم الخام في CSS المحاكاة
# قراءة فقط: يستخرج (أ) القواعد التي تستهدف صنفاً يبدأ بـ.mds- (ب) القيم الخام px/hex/ms خارج التعليقات
import re, json
from pathlib import Path

ROOT = Path('/home/z/my-project/micro-ui-design-system/ds/sim/src')
FILES = [
    'sim.css', 'tailwind-bridge.css', 'splash/Splash.css',
    'motion/motion.css', 'screens/tools/pricing.css',
    'screens/tools/tools.css', 'screens/market/market.css',
]

def strip_comments(css: str) -> str:
    out, i, n = [], 0, len(css)
    while i < n:
        if css.startswith('/*', i):
            j = css.find('*/', i + 2)
            j = n if j == -1 else j + 2
            # حافظ على الأسطر الجديدة داخل التعليقة كي لا تتزحزح أرقام الأسطر
            out.append(''.join('\n' if ch == '\n' else ' ' for ch in css[i:j]))
            i = j
        elif css[i] in '"\'':
            q = css[i]; j = i + 1
            while j < n and css[j] != q:
                j += 2 if css[j] == '\\' else 1
            out.append(css[i:j+1]); i = j + 1
        else:
            out.append(css[i]); i += 1
    return ''.join(out)

RAW_VAL = re.compile(r'#[0-9a-fA-F]{3,8}\b|(?<![\w.])-?\d+(?:\.\d+)?(?:px|ms)\b')

report = {}
for rel in FILES:
    p = ROOT / rel
    raw = p.read_text(encoding='utf-8')
    clean = strip_comments(raw)
    lines = clean.split('\n')
    # (أ) قواعد تستهدف .mds- : نجمع أسطر الانتقاء حتى "{" ثم نفحص
    mds_rules = []
    buf, buf_start = [], None
    for ln, line in enumerate(lines, 1):
        s = line.strip()
        if buf_start is not None:
            buf.append(line)
            if '{' in s:
                sel = ' '.join(x.strip() for x in buf if x.strip())
                if '.mds-' in sel:
                    mds_rules.append((buf_start, sel[:220]))
                buf, buf_start = [], None
            elif '}' in s or ';' in s:
                buf, buf_start = [], None
            continue
        if '{' in s:
            sel = s.split('{', 1)[0].strip()
            if not sel:
                continue
            if '.mds-' in sel:
                mds_rules.append((ln, sel[:220]))
        elif s.endswith(',') and ':' not in s and not s.endswith(';'):
            buf.append(line); buf_start = ln
    # (ب) قيم خام خارج التعليقات
    raw_vals = []
    for ln, line in enumerate(lines, 1):
        for m in RAW_VAL.finditer(line):
            raw_vals.append((ln, m.group(0)))
    report[rel] = {'mds_rules': mds_rules, 'mds_count': len(mds_rules),
                   'raw_count': len(raw_vals), 'raw_values': raw_vals}

total_mds = sum(v['mds_count'] for v in report.values())
total_raw = sum(v['raw_count'] for v in report.values())
for rel, v in report.items():
    print(f"== {rel}: mds_rules={v['mds_count']} raw_values={v['raw_count']}")
    for ln, sel in v['mds_rules']:
        print(f"   L{ln}: {sel}")
print('TOTAL mds rules:', total_mds, '| TOTAL raw values:', total_raw)
