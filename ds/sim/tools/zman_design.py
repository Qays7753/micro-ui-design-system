#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""zman_design.py — تصميم بيانات Zman Greens (القرار 92) بقيود محسوبة:
- لا رصيد سالب في أي يوم في أي صندوق.
- كل دين متسق مع حركاته المرتبطة (paid/remaining/paidByMovement).
- كل طلب متسق مع بنوده (qty × price = price) وحركاته.
- الأرقام التي تحتاجها الاختبارات تُطبع جاهزة.
المخرجات: تُكتب zman-data.json بجانب السكربت ليستخدمها zman_gen_workspace.py.
تشغَّل من جذر المستودع أو من أي مكان: المسارات نسبية إلى هذا الملف.
"""
import json
import os
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))

F = 1000  # دينار = 1000 فلس

# ── الأطراف ──────────────────────────────────────────────────────────────
SUPPLIERS = {
    'nursery': 'مشتل الزيتونة للزرايع',       # زريعة وتربة وأحجار زينة
    'wax': 'معمل النور للشمع الخام والفتائل والعطور',       # شمع خام وفتائل وعطور وألوان
    'pack': 'مؤسسة الغلاف — علب وأكياس وشرائط', # تغليف وعلب وأكياس ورولات
}

# ── الحركات: (id, date, time, op, type, fund, amount, party, note, links)
# type: in/out/transfer. links: dict من linkedOrderId/linkedDebtId/linkedDeliveryId/from/to/category
M = []
def mv(id_, date, time, op, type_, fund, amount, party, note, **links):
    M.append(dict(id=id_, date=date, time=time, op=op, type=type_, fund=fund,
                  amount=amount, party=party, note=note, **links))

# ── السدّادتان الافتتاحيتان: تضبطان الأرصدة النهائية ──
# (تُحسب آخر شيء بعد تصميم كل شيء: نبدأ بصفر ونقيس العجز)
mv('ح22', '2025-12-01', '09:00', 'opening', 'in', 'cash', 0, None, 'الرصيد الافتتاحي — درج الكاش قبل استخدام النظام')
mv('ح23', '2025-12-01', '09:05', 'opening', 'in', 'account', 0, None, 'الرصيد الافتتاحي — الحساب قبل استخدام النظام')

# ── التاريخ: أشهر كثيفة 12/2025 → 10/2026 ──
# إيراد كل شهر حركة «تسليم» بلا صندوق (قيود Q5 القديمة)، ومصاريفه وسحوباته صندوقية.
HIST = [
    # (شهر، إيراد تسليم، [(op, category, fund, amount, party, note)], ربح معلن)
    ('2025-12', 570000, [
        ('expense', 'materials_packaging', 'cash', 225000, SUPPLIERS['nursery'], 'زريعة وتربة وأحجار زينة — دفعة الشتاء'),
        ('expense', 'rent', 'account', 60000, None, 'إيجار المخزن — كانون الأول'),
    ], 285000),
    ('2026-01', 742500, [
        ('expense', 'materials_packaging', 'account', 270000, SUPPLIERS['wax'], 'شمع خام وفتائل وعطور — فواتير كانون الثاني'),
        ('expense', 'gas', 'cash', 25000, None, 'اسطوانة غاز لصهر الشمع'),
        ('expense', 'utilities', 'cash', 12500, None, 'فاتورة كهرباء ومياه — كانون الثاني'),
    ], 435000),
    ('2026-02', 390000, [
        ('expense', 'materials_packaging', 'cash', 300000, SUPPLIERS['pack'], 'علب وأكياس وشرائط ورولات طباعة — دفعة الشتاء'),
        ('expense', 'ads', 'cash', 15000, None, 'إعلان المشروع على صفحة الحي'),
        ('expense', 'rent', 'account', 60000, None, 'إيجار المخزن — شباط'),
    ], 15000),
    ('2026-03', 442500, [
        ('expense', 'materials_packaging', 'account', 285000, SUPPLIERS['nursery'], 'زريعة وصباريات — دفعة الربيع'),
        ('expense', 'tools', 'cash', 48000, None, 'قوالب كونكريت جديدة ومجرفة تعبئة'),
        ('expense', 'utilities', 'cash', 12500, None, 'فاتورة كهرباء ومياه — آذار'),
    ], 97000),
    ('2026-04', 622500, [
        ('expense', 'materials_packaging', 'cash', 330000, SUPPLIERS['wax'], 'شمع وخلاله — موسم الأعراس'),
        ('expense', 'gas', 'cash', 30000, None, 'غاز — تشغيل كثيف لصهر الشمع'),
        ('expense', 'materials_packaging', 'cash', 180000, SUPPLIERS['pack'], 'علب تغليف فاخرة — طلبات الأعراس'),
    ], 82500),
    ('2026-05', 510000, [
        ('expense', 'materials_packaging', 'account', 360000, SUPPLIERS['nursery'], 'زريعة وتربة — ذروة الربيع'),
        ('expense', 'equipment', 'cash', 90000, None, 'خلاطة كونكريت جديدة — القسط الأول'),
    ], 60000),
    ('2026-06', 292500, [
        ('expense', 'materials_packaging', 'cash', 315000, SUPPLIERS['wax'], 'شمع خام — دفعة حزيران'),
        ('expense', 'rent', 'account', 60000, None, 'إيجار المخزن — حزيران'),
        ('expense', 'utilities', 'cash', 12500, None, 'فاتورة كهرباء ومياه — حزيران'),
    ], -95000),
    ('2026-07', 930000, [
        ('expense', 'materials_packaging', 'cash', 390000, SUPPLIERS['pack'], 'تغليف ورولات — ذروة الموسم'),
        ('expense', 'ads', 'account', 20000, None, 'إعلانات تموز — لوحات الطريق'),
        ('expense', 'materials_packaging', 'account', 250000, SUPPLIERS['nursery'], 'عصاريات — دفعة تموز'),
    ], 270000),
    ('2026-08', 1080000, [
        ('expense', 'materials_packaging', 'cash', 465000, SUPPLIERS['wax'], 'شمع خام وعطور — دفعة آب'),
        ('expense', 'withdraw', 'cash', 150000, None, 'سحب شخصي — مساعدة أهل البيت'),
    ], 465000),
    ('2026-09', 682500, [
        ('expense', 'materials_packaging', 'account', 375000, SUPPLIERS['nursery'], 'زريعة خريفية وبودرة حجر تركي'),
        ('expense', 'utilities', 'cash', 12500, None, 'فاتورة كهرباء ومياه — أيلول'),
        ('expense', 'withdraw', 'account', 120000, None, 'سحب شخصي — مصاريف المدارس'),
    ], 175000),
    ('2026-10', 495000, [
        ('expense', 'materials_packaging', 'cash', 255000, SUPPLIERS['pack'], 'علب وأكياس — دفعة تشرين'),
        ('expense', 'gas', 'cash', 25000, None, 'اسطوانة غاز'),
        ('expense', 'withdraw', 'account', 100000, None, 'سحب شخصي'),
    ], 115000),
]

_hn = 24
# أسماء الأشهر بالعربية (13.21 — لا تاريخ بصيغة رقم/رقم في نص عربي
# غير معزول: «شهر 12/2025» كانت تُرسم معكوسة في RTL ويقبضها الفحص 13.21)
MONTHS_AR = {
    '01': 'كانون الثاني', '02': 'شباط', '03': 'آذار', '04': 'نيسان',
    '05': 'أيار', '06': 'حزيران', '07': 'تموز', '08': 'آب',
    '09': 'أيلول', '10': 'تشرين الأول', '11': 'تشرين الثاني', '12': 'كانون الأول',
}
for month, revenue, expenses, _profit in HIST:
    # حركة التسليم: أول يوم عمل معقول في الشهر
    day = {'2025-12': '08', '2026-02': '05'}.get(month, '04')
    if month == '2026-01':
        day = '09'
    note = f"تسليم — إيراد · توزيعات وشموع {MONTHS_AR[month[5:]]} {month[:4]}"
    mv(f'ح{_hn}', f'{month}-{day}', '15:40', 'deliver', 'in', None, revenue, None, note)
    _hn += 1
    for (op, cat, fund, amount, party, enote) in expenses:
        last = 28 if month == '2026-02' else ('30' if month in ('2026-04', '2026-06', '2026-09') else '31')
        if cat == 'withdraw':
            mv(f'ح{_hn}', f'{month}-20', '18:00', 'withdraw', 'out', fund, amount, party, enote)
        elif cat == 'ads':
            mv(f'ح{_hn}', f'{month}-14', '16:30', 'expense', 'out', fund, amount, party, enote, category=cat)
        elif cat == 'equipment':
            mv(f'ح{_hn}', f'{month}-18', '13:05', 'expense', 'out', fund, amount, party, enote, category=cat)
        else:
            mv(f'ح{_hn}', f'{month}-{last}', '11:15', 'expense', 'out', fund, amount, party, enote, category=cat)
        _hn += 1

# ── نافذة تشرين الثاني (14–27/11/2026) ──
mv('ح1',  '2026-11-14', '11:20', 'deliver', 'in', 'account', 450000, 'رنا العبادي', 'تسليم توزيعات عرس — عصاريات وشموع · طلب 1180', linkedOrderId='1180')
mv('ح1ب', '2026-10-16', '10:00', 'collect', 'in', 'cash', 450000, 'رنا العبادي', 'تحصيل كامل · طلب 1180', linkedOrderId='1180')
mv('ح15ب','2026-10-28', '09:30', 'collect', 'in', 'cash', 85000, 'خالد الزعبي', 'تحصيل كامل · طلب 1186', linkedOrderId='1186')
mv('ح2',  '2026-11-15', '13:05', 'expense', 'out', 'account', 320000, SUPPLIERS['wax'], 'شمع خام وفتائل وعطور — 8 صناديق لطلبات الأعراس', category='materials_packaging')
mv('ح3',  '2026-11-17', '17:40', 'sale', 'in', 'cash', 85000, 'خالد الزعبي', 'صباريات — هدايا موظفين · تسليم يد')
mv('ح4',  '2026-11-18', '10:15', 'expense', 'out', 'cash', 12500, None, 'فاتورة كهرباء تشرين الثاني', category='utilities')
mv('ح5',  '2026-11-19', '12:30', 'prepayment', 'in', 'account', 145750, 'سلمى الحوراني', 'توزيعات شموع — زفاف · الدفعة الثانية')
mv('ح6',  '2026-11-20', '09:50', 'expense', 'out', 'cash', 35000, SUPPLIERS['pack'], 'علب وأكياس وشرائط — تجهيز طلبات الأسبوع', category='materials_packaging')
mv('ح7',  '2026-11-21', '16:10', 'sale', 'in', 'cash', 60000, 'رنا العبادي', 'طباعة UV DTF — شعار على 24 عبوة')
mv('ح8',  '2026-11-21', '18:30', 'sale', 'in', 'account', 20000, 'خالد الزعبي', 'شموع معطرة — 8 قطع تسليم يد')
mv('ح9',  '2026-11-22', '11:00', 'expense', 'out', 'account', 23000, None, 'توصيل زريعة وتربة من المشتل', category='transport')
mv('ح10', '2026-11-22', '14:45', 'collect', 'in', 'account', 30000, 'رنا العبادي', 'تحصيل — الجزء الثاني', linkedDebtId='د4')
mv('ح11', '2026-11-23', '10:05', 'sale', 'in', 'cash', 2250, None, 'توزيعة عصارية — قطعة واحدة')
mv('ح12', '2026-11-23', '15:20', 'expense', 'out', 'account', 45000, None, 'صيانة خلاطة الكونكريت وتغيير الشفرات', category='tools')
mv('ح13', '2026-11-25', '13:00', 'collect', 'in', 'cash', 150000, 'سلمى الحوراني', 'تحصيل · طلب 1172', linkedOrderId='1172', linkedDebtId='د1')
mv('ح14', '2026-11-26', '17:30', 'saleDeliveryCost', 'out', 'cash', 3000, 'عمر الزعبي', 'توصيل طلب 1186', linkedDeliveryId='ت2', linkedOrderId='1186', category='sale_delivery')
mv('ح15', '2026-11-26', '17:35', 'deliver', 'in', 'cash', 85000, 'خالد الزعبي', 'تسليم طلب 1186', linkedOrderId='1186')
mv('ح16', '2026-11-26', '19:10', 'prepayment', 'in', 'cash', 90000, 'رنا العبادي', 'توزيعات عصاريات — دفعة مقدمة')
mv('ح21', '2026-11-26', '21:00', 'transfer', 'transfer', None, 45000, None, 'تحويل نهاية الأسبوع إلى الحساب', **{'from': 'cash', 'to': 'account'})
mv('ح17', '2026-11-27', '09:40', 'sale', 'in', 'cash', 12500, 'خالد الزعبي', 'شموع معطرة — 5 قطع تسليم يد')
mv('ح18', '2026-11-27', '10:20', 'expense', 'out', 'cash', 3000, None, 'مواصلات — توصيل طلبات للزرقاء', category='transport')
mv('ح19', '2026-11-27', '11:05', 'prepayment', 'in', 'account', 40000, 'خالد الزعبي', 'دفعة مقدمة استيكرات (الطلب 1195)', linkedOrderId='1195')
mv('ح20', '2026-11-27', '12:10', 'expense', 'out', 'account', 18500, SUPPLIERS['nursery'], 'زريعة وتربة — فاتورة الشهر', category='materials_packaging')
mv('draft-1', '2026-11-27', '12:00', 'expense', 'out', 'cash', 7000, None, 'رول طباعة UV DTF — تجربة', category='materials_packaging', saved=False)

# ── حساب الأرصدة اليومية (المسودة لا تدخل) ──
def effect(m):
    if not m.get('saved', True):
        return {}
    if m['op'] == 'transfer':
        return {m['from']: -m['amount'], m['to']: m['amount']}
    if m['type'] == 'in' and m.get('fund'):
        return {m['fund']: m['amount']}
    if m['type'] == 'out' and m.get('fund'):
        return {m['fund']: -m['amount']}
    return {}

daily = defaultdict(lambda: {'cash': 0, 'account': 0})
for m in M:
    if m['op'] == 'opening':
        continue
    for f, d in effect(m).items():
        daily[m['date']][f] += d

# الافتتاحيتان: نحسب أدنى عجز تراكمي في كل صندوق ثم نرفعه بصفر قاعدي
run = {'cash': 0, 'account': 0}
minrun = {'cash': 0, 'account': 0}
for date in sorted(daily):
    for f in ('cash', 'account'):
        run[f] += daily[date][f]
        minrun[f] = min(minrun[f], run[f])

# الأرصدة النهائية المستهدفة (تصميمنا): نختار افتتاحيتين تعطيان رصيدين جميلين
# الهدف: درج الكاش ~892.750 والحساب ~1.379.000 والإجمالي 2.271.750
TARGET = {'cash': 892750, 'account': 1379000}
final_natural = run
opening = {f: TARGET[f] - final_natural[f] for f in TARGET}
# ولا رصيد سالب: الافتتاحية يجب أن تغطي أدنى عجز
for f in TARGET:
    opening[f] = max(opening[f], -minrun[f])
# رصيد نهائي فعلي بعد التسوية
actual = {f: opening[f] + final_natural[f] for f in TARGET}

for m in M:
    if m['op'] == 'opening':
        m['amount'] = opening['cash' if m['id'] == 'ح22' else 'account']

# ── الطلبات ──
ORDERS = [
    dict(id='1172', customer='سلمى الحوراني', content='توزيعة عصارية — عبوة كونكريت × 150', price=337500, dueDate='2026-11-20', time=None, durationMinutes=None, status='deliveredUnpaid', lines=[dict(product='توزيعة عصارية — عبوة كونكريت', qty=150, unit='قطعة', price=2250)], linkedDebtId='د1'),
    dict(id='1175', customer='سلمى الحوراني', location=dict(governorate='الزرقاء', area='حي معصوم', address='بناية 12، الطابق الثاني'), content='شمعة معطرة — قارورة كونكريت × 18', price=45000, dueDate='2026-11-27', time='16:00', durationMinutes=None, status='scheduled', lines=[dict(product='شمعة معطرة — قارورة كونكريت', qty=18, unit='قطعة', price=2500)], cost=25000, linkedDeliveryId='ت1'),
    dict(id='1180', customer='رنا العبادي', content='توزيعة عرس — عصاريات وشموع × 200', price=450000, dueDate='2026-11-14', time=None, durationMinutes=None, status='completed', lines=[dict(product='توزيعة عرس — عصاريات وشموع', qty=200, unit='قطعة', price=2250)], linkedMovementId='ح1'),
    dict(id='1186', customer='خالد الزعبي', content='صبارية — عبوة كونكريت × 34', price=85000, dueDate='2026-11-26', time='17:00', durationMinutes=None, status='completed', lines=[dict(product='صبارية — عبوة كونكريت', qty=34, unit='قطعة', price=2500)], linkedMovementId='ح15', linkedDeliveryId='ت2'),
    dict(id='1190', customer='سلمى الحوراني', location=dict(governorate='الزرقاء', area='حي معصوم', address='بناية 12، الطابق الثاني'), content='توزيعة مخصصة — أشكال تغليف', price=None, dueDate=None, time=None, durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة مخصصة — أشكال تغليف', qty=1, unit='طلب', price=None)], missing=['السعر', 'الموعد']),
    dict(id='1192', customer='رنا العبادي', location=dict(governorate='عمّان', area='تلاع العلي', address='عمارة النخيل، الطابق الثاني'), content='شمعة معطرة — قارورة كونكريت × 150', price=375000, dueDate='2026-11-28', time='10:00', durationMinutes=30, status='scheduled', lines=[dict(product='شمعة معطرة — قارورة كونكريت', qty=150, unit='قطعة', price=2500)], cost=140000),
    dict(id='1195', customer='خالد الزعبي', location=dict(governorate='عمّان', area='طبربور', address='بناية 4، مقابل مدرسة النخيل'), content='استيكر مخصص — شعار الزبون × 150', price=225000, dueDate='2026-11-29', time='12:00', durationMinutes=None, status='scheduled', lines=[dict(product='استيكر مخصص — شعار الزبون', qty=150, unit='قطعة', price=1500)], cost=45000),
    dict(id='1198', customer='أبو محمد (محل النور للهدايا)', location=dict(governorate='عمّان', area='ماركا الشمالية', address='المحل نفسه — خلف المخبز'), content='صبار صغير — عبوة كونكريت × 24', price=36000, dueDate='2026-11-28', time=None, durationMinutes=None, status='scheduled', lines=[dict(product='صبار صغير — عبوة كونكريت', qty=24, unit='قطعة', price=1500)], cost=14400),
    dict(id='1203', customer='خالد الزعبي', location=dict(governorate='عمّان', area='طبربور', address='بناية 4، مقابل مدرسة النخيل'), content='توزيعة عصاريات وصباريات × 300', price=600000, dueDate='2026-11-30', time=None, durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة عصاريات وصباريات', qty=300, unit='قطعة', price=2000)], cost=260000),
    dict(id='1205', customer='رنا العبادي', location=dict(governorate='عمّان', area='تلاع العلي', address='عمارة النخيل، الطابق الثاني'), content='شمعة معطرة — قارورة كونكريت', price=2500, dueDate=None, time=None, durationMinutes=None, status='scheduled', lines=[dict(product='شمعة معطرة — قارورة كونكريت', qty=1, unit='قطعة', price=2500)], reason='العميلة مسافرة'),
    dict(id='1207', customer='أبو محمد (محل النور للهدايا)', content='شرائط ساتان للتغليف', price=60000, dueDate=None, time=None, durationMinutes=None, status='cancelled', lines=[dict(product='شرائط ساتان للتغليف', qty=12.5, unit='متر', price=4800)], prepaid=12000),
    dict(id='1210', customer='سلمى الحوراني', location=dict(governorate='الزرقاء', area='حي معصوم', address='بناية 12، الطابق الثاني'), content='جلسة اختيار — عينات الأعراس', price=10000, dueDate='2026-11-27', time='11:00', durationMinutes=45, status='scheduled', lines=[dict(product='جلسة اختيار — عينات الأعراس', qty=1, unit='جلسة', price=10000)]),
    # يوم 15 طلباً — الثلاثاء 1/12/2026 (مستقبلي، بلا حركات مرتبطة)
    dict(id='1211', customer='رنا العبادي', content='توزيعة عصارية — عبوة كونكريت × 200', price=450000, dueDate='2026-12-01', time='09:00', durationMinutes=30, status='scheduled', lines=[dict(product='توزيعة عصارية — عبوة كونكريت', qty=200, unit='قطعة', price=2250)], cost=180000),
    dict(id='1212', customer='سلمى الحوراني', content='شمعة معطرة — قارورة كونكريت × 150', price=375000, dueDate='2026-12-01', time='09:30', durationMinutes=None, status='scheduled', lines=[dict(product='شمعة معطرة — قارورة كونكريت', qty=150, unit='قطعة', price=2500)], cost=150000),
    dict(id='1213', customer='خالد الزعبي', content='صبار صغير — عبوة كونكريت × 20', price=30000, dueDate='2026-12-01', time='10:00', durationMinutes=None, status='scheduled', lines=[dict(product='صبار صغير — عبوة كونكريت', qty=20, unit='قطعة', price=1500)]),
    dict(id='1214', customer='خالد الزعبي', content='استيكر مخصص — شعار الزبون × 150', price=225000, dueDate='2026-12-01', time='10:30', durationMinutes=None, status='scheduled', lines=[dict(product='استيكر مخصص — شعار الزبون', qty=150, unit='قطعة', price=1500)], cost=45000),
    dict(id='1215', customer='رنا العبادي', content='توزيعة عصاريات وصباريات × 200', price=400000, dueDate='2026-12-01', time='11:00', durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة عصاريات وصباريات', qty=200, unit='قطعة', price=2000)], cost=160000),
    dict(id='1216', customer='سلمى الحوراني', content='شمعة معطرة — قارورة كونكريت × 6', price=15000, dueDate='2026-12-01', time='11:30', durationMinutes=None, status='scheduled', lines=[dict(product='شمعة معطرة — قارورة كونكريت', qty=6, unit='قطعة', price=2500)]),
    dict(id='1217', customer='رنا العبادي', content='توزيعة عرس — عصاريات وشموع × 300', price=750000, dueDate='2026-12-01', time='12:00', durationMinutes=45, status='scheduled', lines=[dict(product='توزيعة عرس — عصاريات وشموع', qty=300, unit='قطعة', price=2500)], cost=330000),
    dict(id='1218', customer='خالد الزعبي', content='صبارية — عبوة كونكريت × 45', price=90000, dueDate='2026-12-01', time='13:00', durationMinutes=None, status='scheduled', lines=[dict(product='صبارية — عبوة كونكريت', qty=45, unit='قطعة', price=2000)], cost=36000),
    dict(id='1219', customer='سلمى الحوراني', content='توزيعة مطبوعة UV DTF — عصارية × 150', price=375000, dueDate='2026-12-01', time='13:30', durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة مطبوعة UV DTF — عصارية', qty=150, unit='قطعة', price=2500)], cost=165000),
    dict(id='1220', customer='أبو محمد (محل النور للهدايا)', content='توزيعة كونكريت مخصصة — شكل الزبون × 30', price=75000, dueDate='2026-12-01', time='14:00', durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة كونكريت مخصصة — شكل الزبون', qty=30, unit='قطعة', price=2500)], cost=33000),
    dict(id='1221', customer='خالد الزعبي', content='توزيعة شموع — طلب كبير × 600', price=1050000, dueDate='2026-12-01', time='15:00', durationMinutes=60, status='scheduled', lines=[dict(product='توزيعة شموع — طلب كبير', qty=600, unit='قطعة', price=1750)], cost=570000),
    dict(id='1222', customer='رنا العبادي', content='شمعة معطرة — قارورة كونكريت × 150', price=375000, dueDate='2026-12-01', time='15:30', durationMinutes=None, status='scheduled', lines=[dict(product='شمعة معطرة — قارورة كونكريت', qty=150, unit='قطعة', price=2500)], cost=150000),
    dict(id='1223', customer='خالد الزعبي', content='استيكر مخصص — شعار الزبون × 50', price=75000, dueDate='2026-12-01', time='16:00', durationMinutes=None, status='scheduled', lines=[dict(product='استيكر مخصص — شعار الزبون', qty=50, unit='قطعة', price=1500)]),
    dict(id='1224', customer='رنا العبادي', content='صبار صغير — عبوة كونكريت × 100', price=150000, dueDate='2026-12-01', time='16:30', durationMinutes=None, status='scheduled', lines=[dict(product='صبار صغير — عبوة كونكريت', qty=100, unit='قطعة', price=1500)], cost=60000),
    dict(id='1225', customer='أبو محمد (محل النور للهدايا)', content='توزيعة عصارية — عبوة كونكريت × 10', price=22500, dueDate='2026-12-01', time='17:00', durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة عصارية — عبوة كونكريت', qty=10, unit='قطعة', price=2250)], cost=8000),
    # كثافة اليوم (أمر المالك 26/12/2026): الجمعة 27/11/2026 — اليوم الحالي
    # في المحاكاة كان فيه طلبين فقط والمالك يريد النظام مزدحماً من أول
    # شاشة. أحد عشر طلباً مجدولاً جدداً بلا أي linked* (لا حركة ولا دين
    # ولا توصيل) فتبقى المطابقة كما هي ولا يتغير رصيد: الكميات أغلبها
    # 150 أو 200 أو 300 وواحد 600 (القرار 92)، والسعر = الكمية × سعر
    # القطعة فلساً كما البذرة.
    dict(id='1226', customer='رنا العبادي', content='توزيعة عصارية — عبوة كونكريت × 150', price=337500, dueDate='2026-11-27', time='09:00', durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة عصارية — عبوة كونكريت', qty=150, unit='قطعة', price=2250)], cost=150000),
    dict(id='1227', customer='سلمى الحوراني', content='شمعة معطرة — قارورة كونكريت × 200', price=500000, dueDate='2026-11-27', time='09:30', durationMinutes=None, status='scheduled', lines=[dict(product='شمعة معطرة — قارورة كونكريت', qty=200, unit='قطعة', price=2500)], cost=200000),
    dict(id='1228', customer='خالد الزعبي', content='صبارية — عبوة كونكريت × 300', price=600000, dueDate='2026-11-27', time='10:00', durationMinutes=None, status='scheduled', lines=[dict(product='صبارية — عبوة كونكريت', qty=300, unit='قطعة', price=2000)], cost=260000),
    dict(id='1229', customer='أبو محمد (محل النور للهدايا)', content='استيكر مخصص — شعار الزبون × 150', price=225000, dueDate='2026-11-27', time='10:30', durationMinutes=None, status='scheduled', lines=[dict(product='استيكر مخصص — شعار الزبون', qty=150, unit='قطعة', price=1500)], cost=45000),
    dict(id='1230', customer='رنا العبادي', content='توزيعة عصاريات وصباريات × 200', price=400000, dueDate='2026-11-27', time='12:00', durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة عصاريات وصباريات', qty=200, unit='قطعة', price=2000)], cost=160000),
    dict(id='1231', customer='سلمى الحوراني', content='توزيعة مطبوعة UV DTF — عصارية × 300', price=750000, dueDate='2026-11-27', time='12:30', durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة مطبوعة UV DTF — عصارية', qty=300, unit='قطعة', price=2500)], cost=330000),
    dict(id='1232', customer='خالد الزعبي', content='توزيعة كونكريت مخصصة — شكل الزبون × 150', price=375000, dueDate='2026-11-27', time='13:00', durationMinutes=None, status='scheduled', lines=[dict(product='توزيعة كونكريت مخصصة — شكل الزبون', qty=150, unit='قطعة', price=2500)], cost=165000),
    dict(id='1233', customer='أبو محمد (محل النور للهدايا)', content='صبار صغير — عبوة كونكريت × 200', price=300000, dueDate='2026-11-27', time='13:30', durationMinutes=None, status='scheduled', lines=[dict(product='صبار صغير — عبوة كونكريت', qty=200, unit='قطعة', price=1500)], cost=90000),
    dict(id='1234', customer='رنا العبادي', content='توزيعة عرس — عصاريات وشموع × 300', price=750000, dueDate='2026-11-27', time='14:00', durationMinutes=45, status='scheduled', lines=[dict(product='توزيعة عرس — عصاريات وشموع', qty=300, unit='قطعة', price=2500)], cost=330000),
    dict(id='1235', customer='سلمى الحوراني', content='شمعة معطرة — قارورة كونكريت × 150', price=375000, dueDate='2026-11-27', time='14:30', durationMinutes=None, status='scheduled', lines=[dict(product='شمعة معطرة — قارورة كونكريت', qty=150, unit='قطعة', price=2500)], cost=150000),
    dict(id='1236', customer='خالد الزعبي', content='توزيعة شموع — طلب كبير × 600', price=1050000, dueDate='2026-11-27', time='15:00', durationMinutes=60, status='scheduled', lines=[dict(product='توزيعة شموع — طلب كبير', qty=600, unit='قطعة', price=1750)], cost=570000),
]

# ── الديون ──
DEBTS = [
    dict(id='د1', kind='saleRemainder', since='2026-11-20', party='سلمى الحوراني', side='forYou', total=337500, paid=150000, paidByMovement='ح13', remaining=187500, dueDate='2026-11-30', overdue=False, settled=False, linkedOrderId='1172', note='التوزيعات سُلّمت يوم 20 تشرين الثاني — وعدت سلمى بسداد الباقي مطلع كانون الأول على دفعتين'),
    dict(id='د2', kind='priorReceivable', since='2026-11-25', party='أبو محمد (محل النور للهدايا)', side='forYou', total=45000, paid=0, remaining=45000, dueDate='2026-11-25', overdue=True, settled=False, note='صباريات لمحله — وعد السداد بعد نهاية الشهر (طلب 1207 أُلغي قبله)'),
    dict(id='د3', kind='supplier', since='2026-11-15', party=SUPPLIERS['wax'], side='againstYou', total=1280000, paid=0, remaining=1280000, dueDate=None, overdue=False, settled=False, note='فاتورة الشمع الخام والفتائل والعطور — نصفها عند الاستلام ونصفها عند التسليم'),
    dict(id='د4', kind='priorReceivable', since='2026-11-22', party='رنا العبادي', side='forYou', total=30000, paid=30000, paidByMovement='ح10', remaining=0, dueDate=None, overdue=False, settled=True, note='سُدِّد كاملًا يوم 22 تشرين الثاني'),
    dict(id='د5', kind='loan', since='2026-11-13', party='خالد الزعبي', side='forYou', total=25000, paid=0, remaining=25000, dueDate='2026-12-01', overdue=False, settled=False, note='سلفة لخالد الزعبي يردّها مطلع كانون الأول'),
    dict(id='د6', kind='priorPayable', since='2026-10-28', party='أم جهاد', side='againstYou', total=30000, paid=0, remaining=30000, dueDate=None, overdue=False, settled=False, note='أجور تغليف خارجي — سُجلت قبل استخدام النظام'),
    dict(id='د7', kind='borrowed', since='2026-11-16', party='سامر (أخي)', side='againstYou', total=150000, paid=0, remaining=150000, dueDate='2026-12-20', overdue=False, settled=False, note='استدنتُه لتغطية فاتورة الشمع الخام — يُسدد بعد تحصيل مستحقات كانون الأول'),
    dict(id='د8', kind='customerRefund', since='2026-11-24', party='أبو محمد (محل النور للهدايا)', side='againstYou', total=12000, paid=0, remaining=12000, dueDate=None, overdue=False, settled=False, note='توزيعات الافتتاح أُلغيت (طلب 1207) — الدفعة المقدمة تُردّ له، وتُخصم من صباريات المحل عند التحصيل'),
]

# ── التحقق ──
errors = []
# 1) لا رصيد سالب في أي يوم
run = {'cash': opening['cash'], 'account': opening['account']}
for date in sorted(daily):
    for f in ('cash', 'account'):
        run[f] += daily[date][f]
        if run[f] < 0:
            errors.append(f'رصيد سالب {f} في {date}: {run[f]}')
# 2) الطلبات: qty × price = price الإجمالي
for o in ORDERS:
    for ln in o['lines']:
        if ln['price'] is not None and o['price'] is not None:
            calc = round(ln['qty'] * ln['price'])
            if calc != o['price']:
                errors.append(f"الطلب {o['id']}: {ln['qty']}×{ln['price']}={calc} ≠ {o['price']}")
# 3) الديون: paid+remaining=total
for d in DEBTS:
    if d['paid'] + d['remaining'] != d['total']:
        errors.append(f"الدين {d['id']}: paid+remaining ≠ total")
# 4) دفعات الديون المرتبطة موجودة
mvids = {m['id'] for m in M}
for d in DEBTS:
    if d.get('paidByMovement') and d['paidByMovement'] not in mvids:
        errors.append(f"الدين {d['id']}: حركة السداد {d['paidByMovement']} غير موجودة")
# 5) حركات الطلبات المرتبطة موجودة
orderids = {o['id'] for o in ORDERS}
for m in M:
    if m.get('linkedOrderId') and m['linkedOrderId'] not in orderids:
        errors.append(f"الحركة {m['id']} تربط طلباً غير موجود {m['linkedOrderId']}")

# ── الأرقام للاختبارات (شهر 11: 1–30/11) ──
def in_month(m, ym):
    return m['date'].startswith(ym) and m.get('saved', True)

month_sales = sum(m['amount'] for m in M if in_month(m, '2026-11') and m['op'] in ('deliver', 'sale'))
month_expenses = sum(m['amount'] for m in M if in_month(m, '2026-11') and m['op'] in ('expense', 'saleDeliveryCost'))
week = ['2026-11-21', '2026-11-22', '2026-11-23', '2026-11-24', '2026-11-25', '2026-11-26', '2026-11-27']
week_sales = sum(m['amount'] for m in M if m['date'] in week and m.get('saved', True) and m['op'] in ('deliver', 'sale'))
week_expenses = sum(m['amount'] for m in M if m['date'] in week and m.get('saved', True) and m['op'] in ('expense', 'saleDeliveryCost'))

print('=== النتائج ===')
print(f'الافتتاحيتان: كاش {opening["cash"]:,} حساب {opening["account"]:,}')
print(f'الرصيد النهائي: كاش {actual["cash"]:,} حساب {actual["account"]:,} إجمالي {actual["cash"]+actual["account"]:,}')
print(f'شهر 11: مبيعات {month_sales:,} مصاريف {month_expenses:,} صافي {month_sales-month_expenses:,}')
print(f'الأسبوع: مبيعات {week_sales:,} مصاريف {week_expenses:,} صافي {week_sales-week_expenses:,}')
print('أعمدة الأشهر (صافي كل شهر):')
for month, revenue, expenses, _p in HIST:
    net = revenue - sum(e[3] for e in expenses)
    print(f'  {month}: {net:,}')
nov_net = month_sales - month_expenses
print(f'  2026-11: {nov_net:,}')
total_since_sales = sum(m['amount'] for m in M if m.get('saved', True) and m['op'] in ('deliver', 'sale'))
total_since_expenses = sum(m['amount'] for m in M if m.get('saved', True) and m['op'] in ('expense', 'saleDeliveryCost'))
equipment = sum(m['amount'] for m in M if m.get('saved', True) and m.get('category') == 'equipment')
withdrawals = sum(m['amount'] for m in M if m.get('saved', True) and m['op'] == 'withdraw')
print(f'منذ البداية: مبيعات {total_since_sales:,} مصاريف {total_since_expenses:,} صافي {total_since_sales-total_since_expenses:,}')
print(f'معدات {equipment:,} سحوبات {withdrawals:,}')
receivables = sum(d['remaining'] for d in DEBTS if d['side'] == 'forYou' and not d['settled'])
payables = sum(d['remaining'] for d in DEBTS if d['side'] == 'againstYou' and not d['settled'])
print(f'لك {receivables:,} عليك {payables:,}')
if errors:
    print('\n!!! أخطاء:')
    for e in errors:
        print(' ', e)
else:
    print('\nكل القيود سليمة.')

# المخرجات JSON
out = dict(
    movements=[{k: v for k, v in m.items() if v is not None} for m in M],
    orders=ORDERS,
    debts=DEBTS,
    suppliers=SUPPLIERS,
    opening=opening,
    final=actual,
)
with open(os.path.join(HERE, 'zman-data.json'), 'w', encoding='utf-8') as fh:
    json.dump(out, fh, ensure_ascii=False, indent=1)
print('كُتب zman-data.json')
