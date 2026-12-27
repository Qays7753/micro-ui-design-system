#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-p14-orders-money.py — دليل بند 4 من الجزء 1: ألوان المال في
عائلة شاشة الطلبات عبر direction (القرار 85).

القياسات: التقويم والقائمة لا يرسمان مبلغًا بعقد الشاشات المعتمد
(MICRO-ORDERS-CALENDAR أ6/MAIN-SCREENS — لا سطر سعر في الصف)، ومال
الطلبات يعيش في ورقة الطلب (OrderPage — وصل ملونًا من الثاني 2cb638090)
— القياس الحي هنا يثبت ألوانه بأرقامها على طلب مكتمل بحركة قبض (1180)."""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIM = ROOT / 'ds' / 'sim'
PORT = 5241
OUT = ROOT / 'tool-results' / 'probe-p14-orders-money.json'
LOGS = ROOT / 'logs' / 'p14-orders-money'
LOGS.mkdir(parents=True, exist_ok=True)

GREEN = 'rgb(14, 117, 80)'     # role.money-in (status-done-fg)
PETROL = 'rgb(26, 90, 102)'    # role.money-out
RED = 'rgb(179, 38, 30)'       # negative/loss
NORMAL = 'rgb(16, 23, 25)'     # text-primary

MEASURE = r"""
() => {
  const rows = [];
  // كل عقد مال في الورقة المفتوحة
  for (const m of document.querySelectorAll('.mds-money')) {
    const cs = getComputedStyle(m);
    const amount = m.querySelector('.mds-money-amount, [class*=amount]') || m;
    const ac = getComputedStyle(amount);
    rows.push({
      text: (m.textContent || '').trim().slice(0, 40),
      color: ac.color,
      hasUnit: !!m.querySelector('.mds-money-unit, [class*=unit]'),
    });
  }
  // صفوف السجل المالي (MovementRow): لون المبلغ ولون الدائرة
  const movements = [...document.querySelectorAll('.mds-movement-row')].map((r) => {
    const mark = r.querySelector('[class*=icon], [class*=mark], svg');
    const money = r.querySelector('.mds-money');
    return {
      label: (r.textContent || '').trim().slice(0, 50),
      markColor: mark ? getComputedStyle(mark).color : null,
      amountColor: money ? getComputedStyle(money.querySelector('.mds-money-amount, [class*=amount]') || money).color : null,
    };
  });
  // سطور قائمة اليوم/التقويم: هل فيها أي مبلغ أصلاً؟
  const listMoney = [...document.querySelectorAll('.sim-orow .mds-money')].length;
  const agendaMoney = [...document.querySelectorAll('.mds-agenda-list-group .mds-money')].length;
  return { moneyRows: rows, movements, listMoney, agendaMoney };
}
"""


def start_dev():
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def wait_ready():
    for _ in range(240):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


def main():
    sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))
    from common import browser_session
    proc = start_dev()
    try:
        if not wait_ready():
            print('SERVER NOT READY')
            return 1
        with browser_session('chromium') as sess:
            page = sess.page(viewport={'width': 360, 'height': 780},
                             device_scale_factor=1, has_touch=True, is_mobile=True)
            page.goto(f'http://localhost:{PORT}/', wait_until='domcontentloaded', timeout=60000)
            page.wait_for_selector('text=ورشة الياسمين للخياطة', timeout=45000)
            page.wait_for_timeout(900)
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=15000)
            page.wait_for_timeout(1200)
            page.get_by_role('tab', name='الطلبات').click(timeout=10000)
            page.wait_for_timeout(1400)

            # القياس ١: صفوف التقويم لا تحمل مبلغًا (بالعقد المعتمد)
            cal = page.evaluate(MEASURE)
            page.screenshot(path=str(LOGS / 'calendar-rows.png'))

            # القياس ٢: ورقة الطلب 1180 (مكتمل، مدفوع كامل، حركة قبض)
            page.locator('.mds-month-cell', has_text='14').first.tap(timeout=8000)
            page.wait_for_timeout(1200)
            page.locator('.sim-orow', has_text='طقم عرس').first.tap(timeout=8000)
            page.wait_for_timeout(1600)
            sheet = page.evaluate(MEASURE)
            page.screenshot(path=str(LOGS / 'order-1180-sheet.png'))

            result = {'calendar_rows': cal, 'order_1180_sheet': sheet}
            OUT.write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding='utf-8')
            print(json.dumps(result, ensure_ascii=False, indent=1))
        return 0
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=10)
        except Exception:
            proc.kill()
        subprocess.run(['pkill', '-f', 'vite --port'], capture_output=True)


if __name__ == '__main__':
    sys.exit(main())
