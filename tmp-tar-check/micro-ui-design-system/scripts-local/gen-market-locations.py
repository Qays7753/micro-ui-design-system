#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يولّد ds/sim/src/data/marketLocations.ts من فهرس السوق المفتوح حرفياً."""
import re, json

SRC = '/home/z/my-project/micro-ui-design-system/docs/references/micro-market/locations-index-opensooq.md'
OUT = '/home/z/my-project/micro-ui-design-system/ds/sim/src/data/marketLocations.ts'

CITY_LATIN = {
    'عمان': 'Amman', 'إربد': 'Irbid', 'الزرقاء': 'Zarqa', 'السلط': 'Salt',
    'مادبا': 'Madaba', 'العقبة': 'Aqaba', 'المفرق': 'Mafraq', 'جرش': 'Jerash',
    'الكرك': 'Karak', 'عجلون': 'Ajloun', 'معان': "Ma'an", 'الرمثا': 'Ramtha',
    'الطفيلة': 'Tafilah', 'الغور': 'Ghor',
}
# مناطق الإعلانات في بيانات السوق — أسماء لاتينية للبحث (الكونسبت §7.2).
AREA_LATIN = {
    'خلدا': 'khalda', 'الجبيهة': 'jubaiha', 'صويلح': 'sweifieh', 'تلاع العلي': 'tlaa al ali',
    'عبدون': 'abdoun', 'الصويفية': 'sweifieh', 'وسط البلد': 'downtown', 'سحاب': 'sahab',
    'ماركا': 'marka', 'شفا بدران': 'shafa badran', 'البقعه': 'baqaa',
    'اربد مول': 'irbid mall', 'الشجرة': 'shajara', 'بيت راس': 'beit ras', 'الصريح': 'sarih',
    'حي النزهة': 'nuzha', 'الرصيفة': 'russeifa', 'الهاشمية': 'hashimiya',
    'الزرقاء الجديدة': 'zarqa jadida', 'عيرا': 'aira', 'عين الباشا': 'ain basha',
    'وادي شعيب': 'wadi shuaib', 'وسط مادبا': 'madaba center', 'الجبيل': 'jubeil',
    'وادي رم': 'wadi rum', 'سكن الأسمدة': 'skon', 'حي الزهور': 'zohour',
}

text = open(SRC, encoding='utf-8').read()
cities = []
for m in re.finditer(r'^## ([^\n(]+?) \((\d+)\)\n\n(.+)$', text, re.M):
    name, count, body = m.group(1).strip(), int(m.group(2)), m.group(3).strip()
    first_line = body.split('\n')[0].strip()
    areas = [a.strip() for a in first_line.split('·') if a.strip()]
    cities.append({'name': name, 'count': count, 'areas': areas})

assert len(cities) == 14, f'expected 14 cities got {len(cities)}'
total = sum(c['count'] for c in cities)
assert total == 708, f'expected 708 areas got {total}'

def ts_str(s):
    return json.dumps(s, ensure_ascii=False)

lines = []
lines.append('/**')
lines.append(' * S-سوق — المدن الأربع عشرة ومناطقهن (3.8): المناطق منقولة حرفياً')
lines.append(' * من فهرس السوق المفتوح (locations-index-opensooq.md — 708 مناطق في')
lines.append(' * 14 مدينة، وكل مدينة ينتهي منطقتها بـ«أخرى»). الاسم اللاتيني للمدن')
lines.append(' * كلها وللمناطق التي تحمل إعلانات في المحاكاة (الكونسبت §7.2: البحث')
lines.append(' * بالعربي واللاتيني معاً). المراجعة الإملائية للإدارة كما في المواصفة.')
lines.append(' */')
lines.append('')
lines.append("/** مدينة سوق واحدة ومناطقها (الاسم العربي واللاتيني). */")
lines.append('export interface MarketCity {')
lines.append('  /** «عمان» — كما في الفهرس. */')
lines.append('  name: string;')
lines.append('  /** Amman — للبحث اللاتيني (الكونسبت §7.2). */')
lines.append('  latin: string;')
lines.append('  /** المناطق بالترتيب الحرفي؛ آخرها «أخرى» دائماً. */')
lines.append('  areas: readonly string[];')
lines.append('  /** أسماء لاتينية للمناطق التي تحمل إعلانات في المحاكاة. */')
lines.append('  areaLatin: Readonly<Record<string, string>>;')
lines.append('}')
lines.append('')
lines.append('/** المدن الأربع عشرة بترتيب المواصفة (3.8). */')
lines.append('export const MARKET_CITIES: readonly MarketCity[] = [')
for c in cities:
    lines.append('  {')
    lines.append(f'    name: {ts_str(c["name"])},')
    lines.append(f'    latin: {ts_str(CITY_LATIN[c["name"]])},')
    lines.append(f'    areas: [{", ".join(ts_str(a) for a in c["areas"])}],')
    latin_entries = {a: AREA_LATIN[a] for a in c['areas'] if a in AREA_LATIN}
    if latin_entries:
        lines.append('    areaLatin: {' + ', '.join(f'{ts_str(k)}: {ts_str(v)}' for k, v in latin_entries.items()) + '},')
    else:
        lines.append('    areaLatin: {},')
    lines.append('  },')
lines.append('];')
lines.append('')
lines.append('/** أسماء المدن وحدها بالترتيب. */')
lines.append('export const MARKET_CITY_NAMES: readonly string[] = MARKET_CITIES.map((c) => c.name);')
lines.append('')
lines.append("/** منطقة «أخرى» الختامية لكل مدينة (3.8). */")
lines.append("export const OTHER_AREA = 'أخرى';")

open(OUT, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
print(f'OK: {len(cities)} cities, {total} areas -> {OUT}')
