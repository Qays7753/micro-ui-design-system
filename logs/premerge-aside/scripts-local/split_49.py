#!/usr/bin/env python3
"""split_49.py — يفصل كتلة الفحص 49 مؤقتًا عن الأداة والشاهد السيئ
لكل commit مستقل (أمر المالك: كل فحص في commit مستقل). النسخة الكاملة
محفوظة في /tmp/conf75-final/ ثم تُستعاد بـ cp."""
import re, shutil, sys
from pathlib import Path

TOOL = Path('ds/tools/design-standard-check.py')
FIX = Path('tools/ds-gates/fixtures/design-standard-check/bad/page.html')
FINAL = Path('/tmp/conf75-final')
FINAL.mkdir(parents=True, exist_ok=True)
shutil.copy(TOOL, FINAL / 'design-standard-check.py')
shutil.copy(FIX, FINAL / 'page.html')

if sys.argv[1] != 'strip':
    shutil.copy(FINAL / 'design-standard-check.py', TOOL)
    shutil.copy(FINAL / 'page.html', FIX)
    print('restored full 48+49 state')
    sys.exit(0)

s = TOOL.read_text(encoding='utf-8')
a0 = s.index('  // ── الفحص 49 (C1 — القرار 75)')
a1 = s.index('  // ── الفحص 7: مسافة بين متتاليين')
s = s[:a0] + s[a1:]
b0 = s.index('    # الفحص 49 (C1/القرار 75)')
b1 = s.index('"لا عدد ولا مبلغ معروض مرتين (C1)")') + len('"لا عدد ولا مبلغ معروض مرتين (C1)")')
s = s[:b0] + s[b1:]
s = re.sub(r'\n    \(49, "عدد أو مبلغ[^\n]*', '', s)
TOOL.write_text(s, encoding='utf-8')

f = FIX.read_text(encoding='utf-8')
c0 = f.index('  <!-- 49 (C1/القرار 75)')
c1 = f.index('  <script>')
f = f[:c0] + f[c1:]
FIX.write_text(f, encoding='utf-8')
print('stripped check 49 blocks (kept 48)')
