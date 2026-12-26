#!/usr/bin/env python3
"""تحويل CSS النسخة: حذف القيم الاحتياطية بعد وجود رمزها فقط (القرار 91
المسموح: «حذف القيمة الاحتياطية بعد إضافة رمزها») — لا تغيير آخر."""
import re
import sys

css_path, tokens_path = sys.argv[1], sys.argv[2]
tokens = open(tokens_path, encoding='utf-8').read()
css = open(css_path, encoding='utf-8').read()

def repl(m):
    name, fallback = m.group(1), m.group(2)
    if name in tokens:
        return f"var({name})"
    print(f"KEEP FALLBACK (token missing): {name} = {fallback}")
    return m.group(0)

# var(--x, fallback) — القيمة الاحتياطية حتى أول قوس غلق متوازن بسيط
new_css, count = re.subn(r"var\((--[\w-]+),\s*([^()]*(?:\([^()]*\)[^()]*)*)\)", repl, css)
open(css_path, 'w', encoding='utf-8').write(new_css)
total = len(re.findall(r"var\(--[\w-]+,", css))
print(f"var() باحتياطي: {total}، حُذف الاحتياطي من المعرف منها")
