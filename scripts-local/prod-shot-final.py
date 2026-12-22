#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
prod-shot-final.py — الجزء 2 (ترتيب «منتجاتي»): لقطة واحدة نهائية للقائمة
عند 360، بعد document.fonts.ready — الأرقام في لقطات الجولة السابقة ظهرت
بخط بديل لأن السكربت لم ينتظر جاهزية الخطوط (بند DIAGNOSIS المفتوح عن
عيب لقطات 200%). يحدّث list-360.png ومدخله في report.json ويحذف مدخل
الـ200% (ملفاتها حُذفت: مطابقة بالبايت للقطات 100%).

الاستعمال: uv run python scripts-local/prod-shot-final.py
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / 'tools' / 'ds-gates'))
import importlib.util  # noqa: E402

spec = importlib.util.spec_from_file_location('probe_ghost', REPO / 'tools' / 'ds-gates' / 'probe-ghost-frames.py')
probe_ghost = importlib.util.module_from_spec(spec)
spec.loader.exec_module(probe_ghost)

from playwright.sync_api import sync_playwright  # noqa: E402

OUT = REPO / 'logs' / 'prod-shots'
OUT.mkdir(parents=True, exist_ok=True)
PORT = 4177

MEASURE = """
() => {
  const vw = window.innerWidth, vh = window.innerHeight;
  const wide = [...document.querySelectorAll('.sim-screen *')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 1 || r.left < -1);
    })
    .slice(0, 4)
    .map((el) => String(el.className).split(' ')[0]);
  return {
    viewport: { w: vw, h: vh },
    horizontalScroll: document.documentElement.scrollWidth > vw + 1,
    wideElements: wide,
    screen: (document.querySelector('main.sim-shell-screen') || {}).getAttribute('data-sim-screen'),
  };
}
"""


def main() -> int:
    dev = probe_ghost.start_dev()
    try:
        if not probe_ghost.wait_ready():
            print('dev server did not come up')
            return 1
        probe_ghost.apply_webkit_env()
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            ctx = browser.new_context(viewport={'width': 360, 'height': 780}, device_scale_factor=1)
            page = ctx.new_page()
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='الطلبات').click()
            page.wait_for_timeout(700)
            page.get_by_role('button', name='المنتجات').first.click()
            page.wait_for_timeout(700)
            now = page.evaluate("() => (document.querySelector('main.sim-shell-screen') || {}).getAttribute('data-sim-screen')")
            assert now == 'products', f'لم تفتح منتجاتي ({now})'
            # جاهزية الخطوط أولاً: الأرقام (Money) تُرسم بخط الأرقام الصحيح
            # لا البديل — ثم استقرار التخطيط بعدها.
            page.evaluate("async () => { try { await document.fonts.ready; } catch (e) {} }")
            page.wait_for_timeout(500)
            page.screenshot(path=str(OUT / 'list-360.png'))
            measure = page.evaluate(MEASURE)
            ctx.close()
            browser.close()
        # تحديث التقرير: مدخل list للـ360 بالقياس الجديد، وحذف قسم 360-200
        # (ملفاته حُذفت — بند DIAGNOSIS المفتوح).
        report_path = OUT / 'report.json'
        report = json.loads(report_path.read_text(encoding='utf-8')) if report_path.exists() else {}
        report.setdefault('360', {})['list'] = {
            'shot': 'list-360.png',
            'fontsReady': True,
            **measure,
        }
        report.pop('360-200', None)
        report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
        problems = []
        if measure.get('horizontalScroll'):
            problems.append('تمرير أفقي')
        if measure.get('wideElements'):
            problems.append(f"عناصر خارج الإطار {measure['wideElements']}")
        print(('FAIL ' if problems else 'OK   ') + 'list-360 (fonts.ready): ' + ('؛ '.join(problems) if problems else 'سليم'))
        return 0 if not problems else 2
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    sys.exit(main())
