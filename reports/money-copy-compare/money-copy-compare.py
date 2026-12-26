#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""money-copy-compare.py — دليل شاشات المال (أمر المالك 26/12/2026):
جدول النموذج مقابل البناء لكل عنصر ظاهر داخل ورقة/بطاقة الشاشة،
وأكبر فرق بكسلان، على 390 و360.

- النموذج: صفحات design-kit (V01-V09 وF01-F08) تُخدم من جذر المستودع.
- البناء: sim dist (بمفتاح MONEY_NEXT_READY مقلوب مؤقتاً للقياس —
  يُعاد بعد القياس) عبر رحلات مستخدم حقيقية (دخول المالك ← الحركات ←
  فتح الورقة) وزرع الحالة حيث يلزم (نسخ V08 ودفعات V09).
- القياس: كل عنصر نصي ظاهر داخل جذر الورقة/البطاقة — موضعه من أصل
  الجذر وعرضه وارتفاعه وحجم خطه ووزنه ولونه — يُطابق بالنص المقنّن.
"""
import glob
import json
import os
import sys
import threading
import time
import http.server
import socketserver

from playwright.sync_api import sync_playwright

REPO = '/home/z/my-project/micro-ui-design-system'
KIT = os.path.join(REPO, 'docs', 'design-system', 'design-kit')
DIST = os.path.join(REPO, 'ds', 'sim', 'dist')
OUT = os.path.join(REPO, 'reports', 'money-copy-compare')
WIDTHS = [(390, 780), (360, 780)]


def serve(root, port):
    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=root, **kw)

        def log_message(self, *a):
            pass

        def end_headers(self):
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Service-Worker-Allowed', '/')
            super().end_headers()

    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', port), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


MEASURE_JS = """
(rootSel) => {
  /* آخر مطابقة: الورقة الأحدث فوق القديمة أثناء خروجها */
  const all = document.querySelectorAll(rootSel);
  const root = all[all.length - 1];
  if (!root) return null;
  const rr = root.getBoundingClientRect();
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0';
  };
  const norm = (t) => (t || '').replace(/[\\s\\u00A0]+/g, ' ').trim();
  const out = [];
  const walk = (el) => {
    for (const child of el.children) {
      if (!vis(child)) continue;
      const own = [...child.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('');
      if (norm(own)) {
        const r = child.getBoundingClientRect();
        const cs = getComputedStyle(child);
        out.push({
          text: norm(own).slice(0, 40),
          x: +(r.x - rr.x).toFixed(1), y: +(r.y - rr.y).toFixed(1),
          w: +r.width.toFixed(1), h: +r.height.toFixed(1),
          fs: +cs.fontSize.replace('px', ''), fw: cs.fontWeight,
          color: cs.color,
        });
      }
      walk(child);
    }
  };
  walk(root);
  return out;
}
"""


def norm_text(t):
    return ' '.join((t or '').split())


def compare(model_items, build_items):
    """مطابقة بالنص المقنّن (أطول نص أولاً)، والشظايا المتساوية
    (الأرقام المقسومة) بالمشي المتسلسل داخل مجموعتها."""
    rows = []
    used = set()
    # مؤشر المشي لكل نص: شظايا «.000» المتكررة تُطابق بالترتيب
    cursor = {}
    for m in sorted(model_items, key=lambda r: -len(r['text'])):
        key = norm_text(m['text'])
        b = None
        start = cursor.get(key, 0)
        order = [i for i, cand in enumerate(build_items)
                 if norm_text(cand['text']) == key and i not in used]
        if order:
            pick = order[min(start, len(order) - 1)]
            b = build_items[pick]
            used.add(pick)
            cursor[key] = min(start, len(order) - 1) + 1
        else:
            for i, cand in enumerate(build_items):
                if i in used:
                    continue
                if len(key) > 6 and key in norm_text(cand['text']):
                    b = cand
                    used.add(i)
                    break
        rows.append({
            'text': m['text'],
            'model': {k: m[k] for k in ('x', 'y', 'w', 'h', 'fs', 'fw', 'color')},
            'build': None if b is None else {k: b[k] for k in ('x', 'y', 'w', 'h', 'fs', 'fw', 'color')},
            'dx': None if b is None else round(abs(b['x'] - m['x']), 1),
            'dy': None if b is None else round(abs(b['y'] - m['y']), 1),
            'dw': None if b is None else round(abs(b['w'] - m['w']), 1),
            'dh': None if b is None else round(abs(b['h'] - m['h']), 1),
        })
    return rows


def max_diff(rows):
    worst = 0.0
    worst_at = ''
    for r in rows:
        for k in ('dx', 'dy', 'dw', 'dh'):
            v = r.get(k)
            if v is not None and v > worst:
                worst = v
                worst_at = f"{r['text'][:24]} ({k}={v})"
    return worst, worst_at


def enter_owner(page, base):
    page.goto(base, wait_until='networkidle')
    page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.reload(wait_until='networkidle')
    page.wait_for_selector('[data-sim-role-screen]', timeout=15000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector('.mds-context-bar', timeout=10000)
    time.sleep(3.2)


def open_movements(page, base):
    page.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
    time.sleep(1.2)
    page.locator('.mds-section:has-text("الحركات") .mds-section-see-all').first.tap()
    time.sleep(1.0)


def open_sheet(page, text):
    page.locator(f'.mds-movement-row:has-text("{text}")').first.tap()
    time.sleep(0.8)


def plant(page, movements):
    """زرع حركات بعينها (بيانات النموذج حرفياً) قبل الدخول."""
    page.goto('about:blank')
    js = "const movs = arguments[0]; localStorage.setItem('micro-sim:v5', JSON.stringify({ version: 5, state: { movements: movs } }));"
    # يُنفذ على صفحة المحاكاة نفسها بعد فتحها (localStorage للمجال)
    page._plant_js = "(() => { const movs = " + json.dumps(movements, ensure_ascii=False) + "; localStorage.setItem('micro-sim:v5', JSON.stringify({ version: 5, state: { movements: movs } })); })()"
    page._planted = True


def apply_plant(page, base):
    planted = getattr(page, '_planted', False)
    if not planted:
        return
    page.goto(base, wait_until='load')
    page.evaluate(page._plant_js)
    page._planted = False


# بيانات النموذج (design-kit — بذرة الورشة القديمة): الكاش 271.250
# والحساب 327.250 وحركة اليوم «مواد خام» 7.000، وربح الشهر 412.000
# (إيراد بلا صندوق 383.750 + تحصيل 35.250 − مصروف 7.000).
MODEL_CASH_OPEN = 243_000
MODEL_ACCOUNT_OPEN = 327_250
MODEL_PROFIT_FILLER = 383_750
MODEL_COLLECT = 35_250


def model_movements(extra_target_edits=None, include_later_pay=False):
    movs = [
        dict(id='ب1', op='opening', date='2026-11-01', time='09:00', type='in', fund='cash', amount=MODEL_CASH_OPEN, party=None, note='بداية الكاش', saved=True),
        dict(id='ب2', op='opening', date='2026-11-01', time='09:05', type='in', fund='account', amount=MODEL_ACCOUNT_OPEN, party=None, note='بداية الحساب', saved=True),
        dict(id='ب3', op='deliver', date='2026-11-20', time='10:00', type='in', amount=MODEL_PROFIT_FILLER, party=None, note='إيراد تشرين', saved=True),
        dict(id='ب4', op='collect', date='2026-11-27', time='11:00', type='in', fund='cash', amount=MODEL_COLLECT, party='سلمى الحوراني', note='تحصيل', saved=True),
        {**dict(id='ب5', op='expense', category='materials_packaging', date='2026-11-27', time='12:00', type='out', fund='cash', party='مواد خام', note='خيوط وأزرار', saved=True, linkedDebtId=None), **(extra_target_edits or {'amount': 7_000})},
    ]
    if include_later_pay:
        movs.append(dict(id='ب6', op='collect', date='2026-11-27', time='15:00', type='in', fund='cash', amount=12_500, party='أبو محمد', note='دفعة ثانية على التوزيعات', linkedDebtId='ب5د', saved=True))
        # الدين الوهمي للربط: يُزرع في الحالة عبر debts
    return movs


def open_funds(page):
    page.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
    time.sleep(1.2)
    page.locator('.mds-hero-source').first.tap()
    time.sleep(1.0)


def build_open(page, base, screen, ctx_factory):
    # سياق جديد لكل شاشة (لا تسرب حالة بين القياسات)
    page.close()
    page = ctx_factory().new_page()
    if screen == 'V01':
        plant(page, model_movements())
        apply_plant(page, base)
        enter_owner(page, base)
        open_movements(page, base)
        open_sheet(page, 'مواد خام')
        return page, '.mds-sheet-panel'
    if screen in ('V02', 'V04'):
        plant(page, model_movements())
        apply_plant(page, base)
        enter_owner(page, base)
        open_movements(page, base)
        open_sheet(page, 'مواد خام')
        page.locator('.mds-sheet button:has-text("عدّل")').first.tap()
        time.sleep(0.8)
        page.locator('.mds-sheet input[aria-label="المبلغ"]').fill('9.5' if screen == 'V02' else '300')
        time.sleep(0.5)
        return page, '.mds-sheet-panel'
    if screen == 'V05':
        plant(page, model_movements())
        apply_plant(page, base)
        enter_owner(page, base)
        open_movements(page, base)
        open_sheet(page, 'مواد خام')
        page.locator('.mds-sheet button:has-text("ألغِ الحركة")').first.tap()
        time.sleep(0.8)
        return page, '.mds-sheet-panel'
    if screen == 'V08':
        edits = [dict(date='2026-11-27', time='15:05', before=dict(amount=8_000)),
                 dict(date='2026-11-27', time='12:40', before=dict(amount=7_000, fund='account'))]
        plant(page, model_movements(dict(amount=9_500, edits=edits)))
        apply_plant(page, base)
        enter_owner(page, base)
        open_movements(page, base)
        open_sheet(page, 'مواد خام')
        page.locator('.mds-sheet .mds-object-row:has-text("كيف كانت")').first.tap()
        time.sleep(0.8)
        return page, '.mds-sheet-panel'
    if screen == 'V09':
        # الحركة المراد تعديلها دفعة على د1 وبعدها دفعة أحدث — المنع
        movs = model_movements()
        movs[-1] = {**movs[-1], 'linkedDebtId': 'د1', 'party': 'أبو محمد'}
        movs.append(dict(id='ب6', op='collect', date='2026-11-27', time='15:00', type='in', fund='cash', amount=12_500, party='أبو محمد', note='دفعة ثانية على التوزيعات', linkedDebtId='د1', saved=True))
        plant(page, movs)
        apply_plant(page, base)
        enter_owner(page, base)
        open_movements(page, base)
        open_sheet(page, 'أبو محمد')
        page.locator('.mds-sheet button:has-text("عدّل")').first.tap()
        time.sleep(0.8)
        return page, '.mds-sheet-panel'
    if screen == 'F01':
        plant(page, model_movements()[:2])
        apply_plant(page, base)
        enter_owner(page, base)
        open_funds(page)
        return page, '[data-sim-screen-body="funds"]'
    if screen == 'F04':
        plant(page, model_movements()[:2])
        apply_plant(page, base)
        enter_owner(page, base)
        open_funds(page)
        page.locator('button:has-text("ادمج الصندوقين")').first.tap()
        time.sleep(0.8)
        return page, '.mds-sheet-panel'
    if screen == 'F06':
        plant(page, model_movements()[:2])
        apply_plant(page, base)
        enter_owner(page, base)
        open_funds(page)
        page.locator('button:has-text("ادمج الصندوقين")').first.tap()
        time.sleep(0.6)
        page.locator('.mds-sheet button:has-text("ادمجهما")').first.tap()
        time.sleep(1.2)
        page.locator('button:has-text("افصل الحساب")').first.tap()
        time.sleep(0.8)
        page.locator('.mds-sheet input[aria-label="المبلغ في الحساب"]').fill('200')
        time.sleep(0.5)
        return page, '.mds-sheet-panel'
    raise ValueError(screen)


MODEL_ROOTS = {
    'V01': '.sh', 'V02': '.sh', 'V04': '.sh', 'V05': '.sh', 'V08': '.sh', 'V09': '.sh',
    'F01': '.sc', 'F04': '.sh', 'F06': '.sh',
}
KITS = {
    'V01': '8-edit-movement', 'V02': '8-edit-movement', 'V04': '8-edit-movement',
    'V05': '8-edit-movement', 'V08': '8-edit-movement', 'V09': '8-edit-movement',
    'F01': '9-funds', 'F04': '9-funds', 'F06': '9-funds',
}


def main():
    os.makedirs(OUT, exist_ok=True)
    repo_base = 'http://127.0.0.1:5091/'
    sim_base = 'http://127.0.0.1:5092/micro-ui-design-system/'
    results = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for w, h in WIDTHS:
            for screen in ('V01', 'V02', 'V04', 'V05', 'V08', 'V09', 'F01', 'F04', 'F06'):
                ctx = browser.new_context(viewport={'width': w, 'height': h}, has_touch=True, is_mobile=True, locale='ar')
                page = ctx.new_page()
                # النموذج
                # صفحات الشاشات المقصوصة بلا وسم viewport — الجوال يمددها
                # إلى 980: اعتراض الاستجابة وحقن الوسم في الرأس قبل الرسم.
                model_url = f'{repo_base}docs/design-system/design-kit/{KITS[screen]}/screens/{screen}.html'
                model_path = os.path.join(KIT, KITS[screen], 'screens', f'{screen}.html')
                model_html = open(model_path, encoding='utf-8').read().replace(
                    '<meta charset="utf-8">',
                    '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
                )
                ctx.route(model_url, lambda route: route.fulfill(
                    body=model_html, headers={'Content-Type': 'text/html; charset=utf-8'},
                ))
                page.goto(model_url, wait_until='networkidle')
                time.sleep(0.4)
                model_items = page.evaluate(MEASURE_JS, MODEL_ROOTS[screen]) or []
                ctx.unroute(model_url)
                # البناء (سياق نظيف + زرع بيانات النموذج)
                page, build_root = build_open(page, sim_base, screen, lambda: ctx)
                time.sleep(0.4)
                build_items = page.evaluate(MEASURE_JS, build_root) or []
                rows = compare(model_items, build_items)
                worst, worst_at = max_diff(rows)
                matched = sum(1 for r in rows if r['build'] is not None)
                results[f'{screen}@{w}'] = {
                    'screen': screen, 'width': w,
                    'model_elements': len(model_items), 'matched': matched,
                    'max_px_diff': worst, 'max_at': worst_at,
                    'rows': rows,
                }
                print(f"{screen}@{w}: نموذج {len(model_items)} عنصراً، طابق {matched}، أكبر فرق {worst}px ({worst_at})", flush=True)
                ctx.close()
        browser.close()
    with open(os.path.join(OUT, 'compare.json'), 'w', encoding='utf-8') as fh:
        json.dump(results, fh, ensure_ascii=False, indent=1)
    print('كُتب', os.path.join(OUT, 'compare.json'))


if __name__ == '__main__':
    main()
