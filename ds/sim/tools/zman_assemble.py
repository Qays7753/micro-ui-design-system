#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""zman_assemble.py — تركيب workspace.ts كاملاً من مخرجات zman_design.py.

يقرأ zman-data.json (المولّد من zman_design.py) ويعيد بناء
src/data/workspace.ts بنيته نفسها: الترويسة والمشاريع والصناديق ثم
الحركات (الافتتاحيتان ← التاريخ ← نافذة تشرين) ثم الديون ثم الطلبات،
ثم قسم الريف كما هو (يُنسخ من الملف القائم).
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'zman-data.json'), encoding='utf-8'))
P_WORKSPACE = os.path.join(HERE, '..', 'src', 'data', 'workspace.ts')


def money(n):
    return f"{n:,}".replace(',', '_')


def mv_line(m):
    parts = [f"id: '{m['id']}'", f"op: '{m['op']}'"]
    if m.get('category'):
        parts.append(f"category: '{m['category']}'")
    parts.append(f"date: '{m['date']}'")
    parts.append(f"time: '{m['time']}'")
    parts.append(f"type: '{m['type']}'")
    if m['type'] == 'transfer':
        parts.append(f"from: '{m['from']}'")
        parts.append(f"to: '{m['to']}'")
    elif m.get('fund'):
        parts.append(f"fund: '{m['fund']}'")
    parts.append(f"amount: {m['amount']}")
    party = m.get('party')
    parts.append(f"party: {('null' if party is None else chr(39)+party+chr(39))}")
    note = m['note'].replace("'", "\\'")
    parts.append(f"note: '{note}'")
    for lk in ('linkedOrderId', 'linkedDebtId', 'linkedDeliveryId'):
        if m.get(lk):
            parts.append(f"{lk}: '{m[lk]}'")
    saved = m.get('saved', True)
    parts.append(f"saved: {'true' if saved else 'false'}")
    return ', '.join(parts)


def order_line(o):
    seg = [f"id: '{o['id']}'", "project: 'yasmine'", f"customer: '{o['customer']}'"]
    if o.get('location'):
        L = o['location']
        seg.append(f"location: {{ governorate: '{L['governorate']}', area: '{L['area']}', address: '{L['address']}' }}")
    seg.append(f"content: '{o['content']}'")
    seg.append(f"price: {'null' if o['price'] is None else o['price']}")
    seg.append(f"dueDate: {'null' if o['dueDate'] is None else chr(39)+o['dueDate']+chr(39)}")
    seg.append(f"time: {'null' if o['time'] is None else chr(39)+o['time']+chr(39)}")
    seg.append(f"durationMinutes: {'null' if o['durationMinutes'] is None else o['durationMinutes']}")
    seg.append(f"status: '{o['status']}'")
    lines = ', '.join(
        f"{{ product: '{l['product']}', qty: {l['qty']}, unit: '{l['unit']}', price: {'null' if l['price'] is None else l['price']} }}"
        for l in o['lines'])
    seg.append(f"lines: [{lines}]")
    if o.get('cost') is not None:
        seg.append(f"cost: {o['cost']}")
    if o.get('prepaid') is not None:
        seg.append(f"prepaid: {o['prepaid']}")
    if o.get('missing'):
        seg.append(f"missing: [{', '.join(chr(39)+m+chr(39) for m in o['missing'])}]")
    if o.get('reason'):
        seg.append(f"reason: '{o['reason']}'")
    for lk in ('linkedMovementId', 'linkedDeliveryId', 'linkedDebtId'):
        if o.get(lk):
            seg.append(f"{lk}: '{o[lk]}'")
    return ', '.join(seg)


def debt_line(d):
    seg = [
        f"id: '{d['id']}'", f"kind: '{d['kind']}'", f"since: '{d['since']}'",
        f"party: '{d['party']}'", f"side: '{d['side']}'", f"total: {d['total']}",
        f"paid: {d['paid']}",
    ]
    if d.get('paidByMovement'):
        seg.append(f"paidByMovement: '{d['paidByMovement']}'")
    seg.append(f"remaining: {d['remaining']}")
    seg.append(f"dueDate: {'null' if d['dueDate'] is None else chr(39)+d['dueDate']+chr(39)}")
    seg.append(f"overdue: {'true' if d['overdue'] else 'false'}")
    seg.append(f"settled: {'true' if d['settled'] else 'false'}")
    if d.get('linkedOrderId'):
        seg.append(f"linkedOrderId: '{d['linkedOrderId']}'")
    note = d['note'].replace("'", "\\'")
    seg.append(f"note: '{note}'")
    return ', '.join(seg)


by_id = {m['id']: m for m in D['movements']}
NOV_ORDER = ['ح1', 'ح1ب', 'ح15ب', 'ح2', 'ح3', 'ح4', 'ح5', 'ح6', 'ح7', 'ح8', 'ح9', 'ح10',
             'ح11', 'ح12', 'ح13', 'ح14', 'ح15', 'ح16', 'ح21', 'ح17', 'ح18', 'ح19', 'ح20', 'draft-1']
HIST_IDS = [m['id'] for m in D['movements'] if m['op'] in ('deliver', 'expense', 'withdraw') and m['date'] < '2026-11-01']

opening = D['opening']
final = D['final']
total = final['cash'] + final['account']

out = []
out.append('''/**
 * MC2 — بيانات المحاكاة وكلماتها بمانج: صندوقان «نقد» و«حساب» (أ4)،
 * حالات الطلب الخمس (أ1)، أنواع العمليات على كل حركة (§3 من مرجع النصوص)،
 * المستحقات والالتزامات بأنواعها السبعة وعمرها (أ5/ب7)، وطلبات ببنود
 * ودفعة مقدمة وتكلفة (أ9). الأرصدة = مجموع الحركات بلا ثوابت رصيد:
 * درج الكاش ''' + money(final['cash']) + ''' د، والحساب ''' + money(final['account']) + ''' د،
 * والإجمالي ''' + money(total) + ''' د. النصوص محظورة الكلمات (§7):
 * لا عربون (دفعة مقدمة)، ولا دين (تحصيل/سداد)، ولا محفظة كاسم صندوق.
 * المبالغ بالفلس الصحيح؛ التواريخ ISO وتُعرض أرقامًا dd/mm/yyyy (R-21).
 *
 * القرار 92 (المالك، 25/12/2026): المشروع الأساسي هو Zman Greens —
 * مشروع منزلي يبيع توزيعات عصاريات وصباريات وشموعاً في عبوات كونكريت
 * (1.500–3.000 د للقطعة)، وحسب الطلب أشكال تغليف وطباعة UV DTF
 * واستيكرات. يحل محل «ورشة الياسمين للخياطة» (معرّف المشروع الداخلي
 * 'yasmine' باقٍ كما هو — لا يظهر للمالك). المرجع
 * docs/design-system/ZMAN-GREENS.md.
 */
import type { Debt, Fund, Movement, Order, SimProject } from './types';

/** §5.2.1 المشاريع والأدوار. */
export const PROJECTS: readonly SimProject[] = [
  { id: 'yasmine', name: 'Zman Greens', role: 'مالك' },
  { id: 'reef', name: 'حلويات بيت الريف', role: 'مالك' },
];

/** Suppliers/projects that appear in the market data only (§5.2.1). */
export const OTHER_PARTIES = {
  supplierArafat: 'مطبخ أم خالد',
  supplierKhatib: 'مؤسسة الخطيب للأقمشة والأستك',
  salonLamsa: 'صالون لمسة',
} as const;

/** §5.2.2 كما في مواصفة البيانات — صندوقان فقط (قرار المالك 24/12/2026:
 *  حُذفت «المحفظة» من المحاكاة كلها): درج الكاش والحساب. الأرصدة =
 *  مجموع الحركات: درج الكاش ''' + money(final['cash']) + ''' د، والحساب ''' + money(final['account']) + ''' د،
 *  والإجمالي ''' + money(total) + ''' د. */
export const FUNDS: readonly Fund[] = [
  { id: 'cash', name: 'درج الكاش', kind: 'fund-cash' },
  { id: 'account', name: 'الحساب', kind: 'fund-account' },
];

/** §5.2.3 الحركات (Zman Greens) — الحرفية كما في الجدول، وورد مانج لكل صف.
 *
 * لوحة المؤشرات (أمر المالك 12/2026): أشهر تجريبية سابقة لتاريخ الرسوم —
 * إيرادها حركات «تسليم» بلا صندوق (قيود Q5 القديمة: الإيراد وحده،
 * التحصيل خارج الدفتر القديم)، ومصاريفها وسحوباتها صندوقية. سدّادتان
 * افتتاحيتان (ح22/ح23، بتاريخ 2025-12-01) تعادلان أثر التاريخ على
 * الصندوقين بالضبط، وتبقى بيانات المالك المحفوظة من نسخة سابقة
 * تُقرأ كما هي (التاريخ إضافة بيانات لا تغيير مخطط). القرار 92:
 * مالية كثيفة على أشهر (12/2025 → 10/2026): مشتريات زريعة وشمع
 * وتغليف، وإيجار، وغاز، وكهرباء، ومعدات، وسحوبات — ولا رصيد سالب
 * في أي يوم (يفحصه zman_design.py واختبار المطابقة). */
export const MOVEMENTS: readonly Movement[] = [''')

out.append('  // ── السدّادتان الافتتاحيتان: صافي التاريخ على كل صندوق (بالفلس) ──')
for mid in ('ح22', 'ح23'):
    out.append('  { ' + mv_line(by_id[mid]) + ' },')
out.append('  // ── التاريخ: 12/2025 → 10/2026 (مالية كثيفة — القرار 92) ──')
prev_month = None
for mid in HIST_IDS:
    m = by_id[mid]
    month = m['date'][:7]
    if month != prev_month:
        hist = [h for h in D['movements'] if h['date'].startswith(month) and h['id'] not in ('ح22', 'ح23')]
        rev = sum(x['amount'] for x in hist if x['op'] == 'deliver')
        exp = sum(x['amount'] for x in hist if x['op'] == 'expense')
        net = rev - exp
        out.append(f'  // ── {month}: صافي {money(net)} د ──')
        prev_month = month
    out.append('  { ' + mv_line(m) + ' },')
out.append('  // ── نافذة تشرين الثاني 14–27/11/2026 ──')
for i, mid in enumerate(NOV_ORDER):
    m = by_id[mid]
    if mid == 'ح21':
        out.append('  // The transfer comes between ح16 and ح17 in the table\'s own order.')
    if mid == 'draft-1':
        out.append('  // The unsaved draft: never inside any balance or sum; it shows in «يحتاجك»')
        out.append('  // and its dot rides the درج الكاش tile (§5.2.3).')
    out.append('  { ' + mv_line(m) + ' },')
out.append('];')
out.append('''
/**
 * أ5 — المستحقات والالتزامات بأنواعها السبعة وعمرها (§4.2 + R-19).
 * since = يوم فتح الرصيد، والعمر يُحسب منه بقواعد R-19 في المحددات.
 */
export const DEBTS: readonly Debt[] = [''')
for d in D['debts']:
    out.append('  { ' + debt_line(d) + ' },')
out.append('];')
out.append('''
/** §5.2.5 الطلبات (Zman Greens) — الحالات الخمس وبنود كل طلب (أ9). */
export const ORDERS: readonly Order[] = [''')
for o in D['orders']:
    if o['id'] == '1211':
        out.append('  /* الجزء 4 (الوكيل الرابع، 24/12/2026) — يوم 15 طلباً: الثلاثاء')
        out.append('   * 1/12/2026، مستقبلي فلا يعدّ في «متأخرة»، لا يعتمد عليه اختبار قائم،')
        out.append('   * وبلا أي حركة مالية مرتبطة (linked* بلا شيء). العناوين بالمنتج')
        out.append('   * أولاً (القرار 83 — PRODUCT-FIRST-NAMING): العنوان ما يبيعه')
        out.append('   * المشروع والاسم سطر ثانوي. الأسعار فلساً كما البذرة، وأغلبها')
        out.append('   * 150 أو 200 أو 300 قطعة وبعضها 600 (القرار 92). */')
    out.append('  { ' + order_line(o) + ' },')
out.append('];')

new_head = '\n'.join(out) + '\n'

# قسم الريف يُنسخ من الملف القائم كما هو (لا يمسه القرار 92).
src = open(P_WORKSPACE, encoding='utf-8').read()
reef_at = src.index('/** §5.2.5 حلويات بيت الريف')
reef = src[reef_at:]

merged = new_head + '\n' + reef
open(P_WORKSPACE, 'w', encoding='utf-8').write(merged)
print(f'workspace.ts كُتب: {len(merged.splitlines())} سطراً')
print(f"الرصيد النهائي: كاش {money(final['cash'])} حساب {money(final['account'])} إجمالي {money(total)}")
