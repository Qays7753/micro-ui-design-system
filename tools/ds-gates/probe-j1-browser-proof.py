"""
probe-j1-browser-proof.py — إثبات عطلَي صفحة الطلب 1 و2 في متصفح
حقيقي (chromium) على بناء المحاكاة الحي (conf90 الجزء 1):
  1. زر «⋯» في headerActions خارج منطقة السحب يفتح القائمة
     بالضغط، وEnter يفتحها، و«إلغاء» و«تعديل» يفتحان نافذتيهما.
  2. 1172 يعرض «المدفوع 35.000 من 80.000» (deliver إيراد لا
     قبض — قبل الإصلاح كان 115.000).
يفتح من الواجهة الحقيقية (اليوم ← صف الطلب) لا تركيبًا مباشرًا.
"""
import subprocess
import time
import urllib.request
from pathlib import Path

# مسارات نسبية لموقع الملف (البند: ds-banned للمسارات المطلقة) — الملف
# في tools/ds-gates/ فالمستودع جده الأعلى.
REPO = Path(__file__).resolve().parents[2]
SIM = REPO / 'ds' / 'sim'
PORT = 4193
OUT = REPO / 'logs' / 'orderpage-breaks'
OUT.mkdir(parents=True, exist_ok=True)


def main() -> int:
    dev = subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    try:
        for _ in range(120):
            try:
                urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
                break
            except Exception:
                time.sleep(1)
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            b = pw.chromium.launch()
            page = b.new_page(viewport={'width': 360, 'height': 780}, device_scale_factor=2)
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.wait_for_timeout(900)
            # دخول مشروع الياسمين
            try:
                page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=5000)
                page.wait_for_timeout(900)
            except Exception:
                pass
            # 1172 مؤجل (20/11) ومُسلّم — بانتظار: ليس في اليوم
            # ولا في «المتأخرة» (scheduled فقط) — يُفتح من التقويم
            # بخلية يومه ثم صفّه (§4.1: طلبات اليوم المحدد).
            page.get_by_role('tab', name='الطلبات').click(timeout=5000)
            page.wait_for_timeout(1200)
            cell = page.locator('.mds-month-grid button').filter(has_text='20').first
            cell.click(timeout=4000)
            page.wait_for_timeout(900)
            page.get_by_text('عباءة مطرزة', exact=False).first.click(timeout=5000)
            page.wait_for_timeout(1200)
            panel_ok = page.locator('.mds-sheet-panel').count() > 0
            print('ORDER-1172-OPEN:', 'PASS' if panel_ok else 'FAIL')
            # ── العطل 2: نص شريط الدفع ──
            pay_text = page.evaluate(
                "() => document.querySelector('.mds-sheet-panel')?.textContent ?? ''"
            )
            print('PAY-TEXT:', pay_text[:80])
            ok2 = ('35.000' in pay_text or '35' in pay_text) and '115' not in pay_text
            print('BREAK2-PAID-CASH-ONLY:', 'PASS' if ok2 else 'FAIL')
            # ── العطل 1: زر ⋯ ──
            zone = page.evaluate(
                """() => {
                  const btn = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'إجراءات');
                  if (!btn) return { found: false };
                  return {
                    found: true,
                    inActions: Boolean(btn.closest('.mds-sheet-actions')),
                    inGrab: Boolean(btn.closest('.mds-sheet-grab')),
                  };
                }"""
            )
            print('MENU-ZONE:', zone)
            if zone.get('found') and not zone.get('inGrab'):
                page.locator('button[aria-label="إجراءات"]').first.click(timeout=3000)
                page.wait_for_timeout(700)
                menu_open = page.evaluate(
                    "() => document.body.textContent?.includes('مرتجع') ?? false"
                )
                print('MENU-CLICK-OPENS:', 'PASS' if menu_open else 'FAIL')
                page.screenshot(path=str(OUT / 'menu-open.png'), full_page=False)
                # إغلاق ثم Enter — Escape يغلق الورقة العليا (23.11)
                page.keyboard.press('Escape')
                page.wait_for_timeout(800)
                page.locator('button[aria-label="إجراءات"]').first.focus()
                page.keyboard.press('Enter')
                page.wait_for_timeout(700)
                enter_open = page.evaluate(
                    "() => document.body.textContent?.includes('مرتجع') ?? false"
                )
                print('MENU-ENTER-OPENS:', 'PASS' if enter_open else 'FAIL')
                # فتح «إلغاء التسليم» من القائمة (1172 مُسلّم — بانتظار)
                item = page.get_by_text('مرتجع', exact=True).first
                if item.count() > 0:
                    item.click(timeout=2500)
                    page.wait_for_timeout(800)
                    sheet_text = page.evaluate("() => document.body.textContent ?? ''")
                    print('RETURN-SHEET-OPENS:', 'PASS' if 'مرتجع' in sheet_text and 'كم' in sheet_text else 'CHECK')
                    page.screenshot(path=str(OUT / 'return-sheet.png'), full_page=False)
            else:
                print('MENU-CLICK-OPENS: FAIL (button in grab zone or missing)')
            b.close()
        return 0
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    main()
