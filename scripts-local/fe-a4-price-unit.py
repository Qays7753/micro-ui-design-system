#!/usr/bin/env python3
"""R4-49 — تحويل قيم أسعار بذرة السوق من الفلس إلى الدينار العشري.

الوحدة الصحيحة في البيانات هي ما يفهمه نظام المال (Money/formatMoney):
دينار عشري بثلاث خانات عشرية. المحرر (AmountField «د») كان يكتب الدينار
العشري أصلاً عبر draftToListing بلا تحويل، فتوحيد البذرة على الدينار
يجعل كل المسارات (بطاقة/تفاصيل/محفوظة/إعلاناتي/محرر/تحديث سريع) متسقة.
"""
import re
import sys

PATH = 'ds/sim/src/data/marketData.ts'
src = open(PATH, encoding='utf-8').read()

PRICE_RE = re.compile(r'(\bprice: )(\d+)(\b)')


def to_dinar(fils: int) -> str:
    d = fils / 1000
    if d == int(d):
        return str(int(d))
    s = f'{d:.3f}'.rstrip('0').rstrip('.')
    return s


count = 0


def repl(m: re.Match) -> str:
    global count
    count += 1
    return f'{m.group(1)}{to_dinar(int(m.group(2)))}{m.group(3)}'


out = PRICE_RE.sub(repl, src)

# ترويسة الملف: «الأسعار بالفلس» → «الأسعار بالدينار العشري».
out = out.replace('والأسعار بالفلس،', 'والأسعار بالدينار العشري (وحدة نظام المال Money)،')

open(PATH, 'w', encoding='utf-8').write(out)
print(f'R4-49: {count} قيمة سعر حُوّلت من الفلس إلى الدينار العشري')
