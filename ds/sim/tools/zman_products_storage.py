#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""zman_products_storage.py — كتابة منتجات Zman ورفع نسخة البيانات إلى 5."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
P_PRODUCTS = os.path.join(HERE, '..', 'src', 'data', 'products.ts')
P_STORAGE = os.path.join(HERE, '..', 'src', 'state', 'storage.ts')

NEW_SEED = '''/**
 * بذرة المنتجات — من عالم Zman Greens (القرار 92: توزيعات عصاريات
 * وصبريات وشموع في عبوات كونكريت، 1.500–3.000 د للقطعة، وحسب الطلب
 * أشكال تغليف وطباعة UV DTF واستيكرات): توزيعة عصارية بمكوناتها
 * (تكلفة معروفة)، وطقم شموع بمكوناته، وطباعة UV DTF بلا مكونات
 * (تكلفة غير معروفة)، وصبار صغير مؤرشف (يظهر في القسم المطوي فقط).
 */
export const PRODUCTS: readonly Product[] = [
  {
    id: 'م1',
    name: 'توزيعة عصارية — عبوة كونكريت',
    unit: 'قطعة',
    unitPrice: 2250,
    components: [
      { name: 'عصارية (زريعة)', cost: 400 },
      { name: 'تربة وصحن تصريف', cost: 150 },
      { name: 'سمنت وبودرة حجر تركي', cost: 350 },
      { name: 'تغليف وشريط', cost: 200 },
    ],
    archived: false,
  },
  {
    id: 'م2',
    name: 'طقم شموع معطرة — 3 عطور',
    unit: 'طقم',
    unitPrice: 7500,
    components: [
      { name: 'شمع خام', cost: 1800 },
      { name: 'فتائل وعطر', cost: 750 },
      { name: 'ألوان وزينة للشمع', cost: 450 },
      { name: 'قوارير كونكريت وتغليف', cost: 1050 },
    ],
    archived: false,
  },
  {
    id: 'م3',
    name: 'طباعة UV DTF — شعار الزبون',
    unit: 'طبعة',
    unitPrice: 2500,
    // بلا مكونات: تكلفة الوحدة «غير معروفة» (§9) — لا ربح متوقع لها.
    components: [],
    archived: false,
  },
  {
    id: 'م4',
    name: 'صبار صغير — عبوة كونكريت',
    unit: 'قطعة',
    unitPrice: 1500,
    components: [{ name: 'صبار وتربة وسمنت', cost: 700 }],
    archived: true,
  },
];
'''

s = open(P_PRODUCTS, encoding='utf-8').read()
start = s.index('/**\n * بذرة المنتجات')
end = s.rindex('];') + 3
s = s[:start] + NEW_SEED + s[end:]
open(P_PRODUCTS, 'w', encoding='utf-8').write(s)
print('products.ts written')

s = open(P_STORAGE, encoding='utf-8').read()
assert 'export const DATA_VERSION = 4;' in s
s = s.replace('export const DATA_VERSION = 4;', 'export const DATA_VERSION = 5;')

OLD_DOC_TAIL = ''' *  (عابرة قابلة للإعادة لا بيانات مالك). */'''
NEW_DOC_TAIL = ''' *  (عابرة قابلة للإعادة لا بيانات مالك).
 *  v5 (القرار 92، 26/12/2026): بيانات Zman Greens تحل محل ورشة
 *  الياسمين — لا ترحيل من v4 (نمط v2 نفسه): عالم البيانات تغيّر كله
 *  (مشروع ومنتجات وموردون وأرقام) فأي لقطة قديمة تبدأ من البذرة
 *  الجديدة، وتفتح النسخة المحفوظة القديمة على الهاتف بلا كسر وتُظهر
 *  البيانات الجديدة. */'''
assert OLD_DOC_TAIL in s
s = s.replace(OLD_DOC_TAIL, NEW_DOC_TAIL)
open(P_STORAGE, 'w', encoding='utf-8').write(s)
print('storage.ts version bumped to 5')
