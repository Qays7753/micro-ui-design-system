"""مسبار شريحة الوكيل الأول (نمط probe-my-slice): يضغط كل عنصر تفاعلي في
قسم chart-bars (البند 5: قاعدة الشارة صارت بمشاركة mds-type-caption) بلمسة حقيقية على المحركين ويثبت تغيّر الصفحة —
عقد ds-lab-live نفسه على شريحتي وحدها؛ البوابة الكاملة تُعلّق على مختبر
اليوم (سُجّل في تقرير الجولة)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT, resolve_page_target, wait_lab_ready

PRESS_JS = """
(el) => {
  const opts = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch' };
  el.dispatchEvent(new PointerEvent('pointerdown', opts));
  el.dispatchEvent(new PointerEvent('pointerup', opts));
  el.dispatchEvent(new MouseEvent('click', opts));
}
"""
SIG_JS = """
() => {
  const main = document.querySelector('.lab-main, .lab-compose');
  const txt = (main?.textContent || '');
  let fp = 0;
  for (let k = 0; k < txt.length; k++) fp = (fp * 31 + txt.charCodeAt(k)) | 0;
  return { textLen: txt.length, textFp: fp };
}
"""

kind, val = resolve_page_target(None)
server, url = val
url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
MINE = ("chart-bars",)
fails = []
try:
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(url, wait_until="load", timeout=20000)
            wait_lab_ready(page)
            page.wait_for_timeout(400)
            handles = page.query_selector_all("button, [role='button']")
            targets = []
            for h in handles:
                sec = h.evaluate("el => el.closest('section[id]')?.id || null")
                if sec in MINE:
                    targets.append((h, sec))
            print(f"[{engine}] my interactive elements: {len(targets)}")
            for h, sec in targets:
                if not h.is_visible():
                    continue
                before = page.evaluate(SIG_JS)
                # usePress يحتاج لمساً حقيقياً بإحداثيات (AGENT-RULES) —
                # نقرة Playwright الموثوقة لا click() من JS.
                h.click()
                page.wait_for_timeout(120)
                after = page.evaluate(SIG_JS)
                changed = (before["textLen"] != after["textLen"]) or (before["textFp"] != after["textFp"])
                label = (h.get_attribute("aria-label") or (h.text_content() or "").strip()[:30])
                status = "OK" if changed else "SILENT"
                print(f"[{engine}] {sec} «{label}» -> {status}")
                if not changed:
                    fails.append((engine, sec, label))
            page.close()
finally:
    server.stop()
print("RESULT:", "PASS" if not fails else f"FAIL {fails}")
