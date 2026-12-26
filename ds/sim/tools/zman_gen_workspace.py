#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""zman_gen_workspace.py — توليد مقاطع workspace.ts الجديدة من zman-data.json."""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'zman-data.json'), encoding='utf-8'))

def money(n):
    return f"{n:,}".replace(',', '_')

def mv_line(m):
    # ترتيب الملف الأصلي حرفياً: { id, op, [category], date, time, type,
    # fund|from/to, amount, party, note, [links], saved }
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
    return parts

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
    return seg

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
    return seg

# ── الحركات بالترتيب: افتتاحيتان، تاريخ، نافذة تشرين (بترتيب الملف الأصلي) ──
by_id = {m['id']: m for m in D['movements']}
NOV_ORDER = ['ح1', 'ح1ب', 'ح15ب', 'ح2', 'ح3', 'ح4', 'ح5', 'ح6', 'ح7', 'ح8', 'ح9', 'ح10',
             'ح11', 'ح12', 'ح13', 'ح14', 'ح15', 'ح16', 'ح21', 'ح17', 'ح18', 'ح19', 'ح20', 'draft-1']
HIST_IDS = [m['id'] for m in D['movements'] if m['op'] in ('deliver', 'expense', 'withdraw') and m['date'] < '2026-11-01']

out = []
out.append('export const MOVEMENTS: readonly Movement[] = [')
out.append('  // ── السدّادتان الافتتاحيتان: صافي التاريخ على كل صندوق (بالفلس) ──')
for mid in ('ح22', 'ح23'):
    out.append('  { ' + ', '.join(mv_line(by_id[mid])) + ' },')
out.append('  // ── التاريخ: 12/2025 → 10/2026 (مالية كثيفة — القرار 92) ──')
prev_month = None
for mid in HIST_IDS:
    m = by_id[mid]
    month = m['date'][:7]
    if month != prev_month:
        hist = [h for h in D['movements'] if h['date'].startswith(month) and h['id'] not in ('ح22', 'ح23')]
        rev = sum(x['amount'] for x in hist if x['op'] == 'deliver')
        exp = sum(x['amount'] for x in hist if x['op'] in ('expense',))
        net = rev - exp
        out.append(f'  // ── {month}: صافي {money(net)} د ──')
        prev_month = month
    out.append('  { ' + ', '.join(mv_line(m)) + ' },')
out.append('  // ── نافذة تشرين الثاني 14–27/11/2026 ──')
for mid in NOV_ORDER:
    out.append('  { ' + ', '.join(mv_line(by_id[mid])) + ' },')
out.append('];')

print('\n'.join(out))
print()
print('export const DEBTS: readonly Debt[] = [')
for d in D['debts']:
    print('  { ' + ', '.join(debt_line(d)) + ' },')
print('];')
print()
print('export const ORDERS: readonly Order[] = [')
for o in D['orders']:
    print('  { ' + ', '.join(order_line(o)) + ' },')
print('];')
