#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""measure-c3-item3 — قياس البند 3 (جولة المكوّنات، الثالث) قبل التحويل
وبعده، بلمس حقيقي على chromium، على 360×740 و320×568، خط 100%:
  أ. «الطلبات» تقويماً: الصف (ارتفاع، حشوة عمودية، فجوة سطري النص)،
     حافة الشبكة (الهامش الخارجي)، وارتفاع مبدّل الفترة (سطر واحد؟).
  ب. «الطلبات» قائمة: الصف، وفجوة الأجندة ومجموعاتها، وعزلها.
  ج. نموذج البيع: عرض حقل الوقت وحقل المدة (بمحتواهما لا 100%).
  د. لوحة «حسابي»: حشوة جسم اللوحة، وحاشية أول بطاقة.
  هـ. (لاحقاً في البند) الإعدادات والأسعار و«متأخرة» ولوحة المؤشرات.
الاستعمال: uv run python tools/ds-gates/measure-c3-item3.py --root <مستودع> --out <json>
"""
import argparse
import json
import re
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path



def tap(page, locator, wait=700):
    locator.scroll_into_view_if_needed()
    b = locator.bounding_box()
    page.touchscreen.tap(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    page.wait_for_timeout(wait)


ROW_JS = """(sel) => {
  const r = document.querySelector(sel); if (!r) return null;
  const cs = getComputedStyle(r);
  const text = r.querySelector('.mds-object-row-text, .mds-order-row-text');
  return {
    classes: r.className,
    h: Math.round(r.getBoundingClientRect().height),
    padBlock: cs.paddingBlockStart,
    minH: cs.minHeight,
    textGap: text ? getComputedStyle(text).gap : null,
    padInline: cs.paddingInlineStart,
  };
}"""

ORDERS_JS = """() => {
  const q = (s) => document.querySelector(s);
  const grid = q('.sim-ordcal-cal .mds-month-grid');
  const gcs = grid ? getComputedStyle(grid) : null;
  const period = q('.sim-ordcal-tools .mds-period-switcher');
  const pcs = period ? getComputedStyle(period) : null;
  const agenda = q('.sim-ordcal .mds-agenda-list');
  const acs = agenda ? getComputedStyle(agenda) : null;
  const group = q('.sim-ordcal .mds-agenda-list-group');
  const late = q('.sim-ordcal-late');
  const lcs = late ? getComputedStyle(late) : null;
  return {
    grid: grid ? { marginInline: gcs.marginInlineStart, left: Math.round(grid.getBoundingClientRect().left),
                   right: Math.round(grid.getBoundingClientRect().right), cls: grid.className.slice(0, 120) } : null,
    period: period ? { h: Math.round(period.getBoundingClientRect().height), gap: pcs.gap, cls: period.className,
                       left: Math.round(period.getBoundingClientRect().left), right: Math.round(period.getBoundingClientRect().right),
                       wrap: period.getBoundingClientRect().height > 60 } : null,
    agenda: agenda ? { gap: acs.gap, isolation: acs.isolation, cls: agenda.className.slice(0, 120) } : null,
    groupGap: group ? getComputedStyle(group).gap : null,
    late: late ? { h: Math.round(late.getBoundingClientRect().height), font: lcs.fontSize + '/' + lcs.fontWeight,
                   color: lcs.color, pad: lcs.paddingInlineStart + '/' + lcs.paddingBlockStart, cls: late.className,
                   text: late.textContent } : null,
  };
}"""

TIME_JS = """() => {
  const one = (sel) => {
    const f = document.querySelector(sel); if (!f) return null;
    const cs = getComputedStyle(f);
    const inner = f.querySelector('button');
    return { w: Math.round(f.getBoundingClientRect().width), inlineSize: cs.inlineSize, cls: f.className,
             innerW: inner ? Math.round(inner.getBoundingClientRect().width) : null,
             left: Math.round(f.getBoundingClientRect().left) };
  };
  const line = document.querySelector('.sim-order-time');
  return { line: line ? { h: Math.round(line.getBoundingClientRect().height), w: Math.round(line.getBoundingClientRect().width) } : null,
           time: one('.sim-order-time > .mds-time-field'), duration: one('.sim-order-time > .mds-duration-field') };
}"""

PANEL_JS = """() => {
  const body = document.querySelector('.sim-kpanel .mds-side-panel-body'); if (!body) return null;
  const cs = getComputedStyle(body);
  const card = body.querySelector('.sim-apanel-card');
  return { pad: cs.paddingInlineStart + '/' + cs.paddingBlockStart, cls: body.className,
           cardX: card ? Math.round(card.getBoundingClientRect().left) : null,
           panelX: Math.round(body.closest('.mds-side-panel').getBoundingClientRect().left),
           cardW: card ? Math.round(card.getBoundingClientRect().width) : null };
}"""

LATE_JS = """() => {
  const lates = [...document.querySelectorAll('.sim-ordcal-late, .sim-ordcal-hd .mds-button')];
  const el = lates.find((e) => (e.textContent ?? '').includes('متأخرة'));
  if (!el) return { found: false, candidates: lates.map((e) => e.className + '|' + e.textContent) };
  const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
  return { found: true, cls: el.className, text: el.textContent, h: Math.round(r.height), w: Math.round(r.width),
           font: cs.fontSize + '/' + cs.fontWeight, family: cs.fontFamily.slice(0, 30), color: cs.color,
           pad: cs.paddingInlineStart, minH: cs.minHeight, right: Math.round(r.right) };
}"""

PRICING_JS = """() => {
  const rows = [...document.querySelectorAll('[data-sim-demand]')];
  const s = rows[0] ? rows[0].closest('.mds-surface') : null; const scs = s ? getComputedStyle(s) : null;
  const one = (r) => { const cs = getComputedStyle(r);
    const name = r.querySelector('.sim-pricing__demand-name, .mds-object-row-title');
    const hint = r.querySelector('.sim-pricing__demand-hint, .mds-object-row-caption');
    return { h: Math.round(r.getBoundingClientRect().height), pad: cs.paddingInlineStart + '/' + cs.paddingBlockStart,
             nameX: name ? Math.round(name.getBoundingClientRect().left) : null,
             nameFont: name ? getComputedStyle(name).fontSize + '/' + getComputedStyle(name).fontWeight : null,
             hintFont: hint ? getComputedStyle(hint).fontSize + '/' + getComputedStyle(hint).fontWeight : null,
             border: cs.borderBlockEndWidth + ' ' + cs.borderBlockEndColor, cls: r.className.slice(0, 90),
             text: (r.textContent || '').slice(0, 30) }; };
  return { surfacePad: scs ? scs.paddingInlineStart : null, surfaceX: s ? Math.round(s.getBoundingClientRect().left) : null,
           surfaceW: s ? Math.round(s.getBoundingClientRect().width) : null, rows: rows.map(one) };
}"""

ROW_BY_LABEL_JS = """(label) => {
  const r = document.querySelector('[aria-label="' + label + '"]'); if (!r) return null;
  const cs = getComputedStyle(r); const b = r.getBoundingClientRect();
  const mark = r.querySelector('.mds-entity-mark, [class*=entity-mark]');
  const text = r.querySelector('.sim-settings-logo__text, .mds-object-row-title');
  return { tag: r.tagName, cls: r.className.slice(0, 90), h: Math.round(b.height), pad: cs.paddingInlineStart + '/' + cs.paddingBlockStart,
           gap: cs.gap, align: cs.alignItems,
           mark: mark ? Math.round(mark.getBoundingClientRect().width) + 'x' + Math.round(mark.getBoundingClientRect().height) : null,
           markX: mark ? Math.round(mark.getBoundingClientRect().left) : null,
           textX: text ? Math.round(text.getBoundingClientRect().left) : null,
           textFont: text ? getComputedStyle(text).fontSize + '/' + getComputedStyle(text).fontWeight : null,
           textColor: text ? getComputedStyle(text).color : null, text: text ? text.textContent : null };
}"""

DASH_JS = """() => {
  const q = (s) => [...document.querySelectorAll(s)];
  const one = (el) => { if (!el) return null; const cs = getComputedStyle(el); const b = el.getBoundingClientRect();
    const t = el.querySelector('b, .mds-object-row-title, .mds-button-label');
    const lead = el.querySelector('.sim-dash-needs-dot, .mds-object-row-icon');
    return { tag: el.tagName, cls: el.className.slice(0, 70), h: Math.round(b.height), w: Math.round(b.width), x: Math.round(b.left), y: Math.round(b.top),
             pad: cs.paddingInlineStart + '/' + cs.paddingBlockStart, gap: cs.gap,
             font: t ? getComputedStyle(t).fontSize + '/' + getComputedStyle(t).fontWeight : cs.fontSize + '/' + cs.fontWeight,
             lead: lead ? Math.round(lead.getBoundingClientRect().width) + '@' + Math.round(lead.getBoundingClientRect().left) : null,
             textX: t ? Math.round(t.getBoundingClientRect().left) + '-' + Math.round(t.getBoundingClientRect().right) : null,
             bg: cs.backgroundColor, color: cs.color, radius: cs.borderRadius, border: cs.borderBlockStartWidth + ' ' + cs.borderBlockStartColor,
             text: (el.textContent || '').slice(0, 24) }; };
  return {
    needs: q('.sim-dash-needs-row, .sim-dash-card .mds-object-row').slice(0, 3).map(one),
    links: q('.sim-dash-link, .sim-dash-links .mds-object-row').map(one),
    empty: one(document.querySelector('.sim-dash-empty-btn, .sim-dash-empty .mds-button')),
    chartDays: q('.sim-dash-day').length,
    chartPlot: one(document.querySelector('.sim-dash-bars-plot')),
  };
}"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default=None)
    ap.add_argument('--out', required=True)
    ap.add_argument('--port', type=int, required=True)
    ap.add_argument('--closed', action='store_true', help='المفاتيح مطفأة: صفوف الإعدادات القديمة (SettingsScreens)')
    ap.add_argument('--only', choices=['all', 'dash'], default='all', help='dash: لوحة المؤشرات وحدها')
    args = ap.parse_args()
    root = Path(args.root) if args.root else Path(__file__).resolve().parents[2]
    env = dict(os.environ)
    env['VITE_MARKET_NEXT'] = '1'
    env['VITE_MONEY_NEXT'] = '1'
    dev = subprocess.Popen(['npm', 'run', 'dev', '--', '--port', str(args.port), '--strictPort'],
                           cwd=str(root / 'ds' / 'sim'), env=env,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    out = {}
    try:
        for _ in range(60):
            try:
                urllib.request.urlopen(f'http://localhost:{args.port}/', timeout=2)
                break
            except Exception:  # noqa: BLE001
                time.sleep(1)
        else:
            raise SystemExit('dev server did not come up')
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for vw, vh in (() if (args.closed or args.only == 'dash') else ((360, 740), (320, 568))):
                ctx = browser.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1,
                                          has_touch=True, is_mobile=True)
                page = ctx.new_page()
                page.goto(f'http://localhost:{args.port}/', wait_until='networkidle')
                page.evaluate('() => localStorage.clear()')
                page.reload(wait_until='networkidle')
                tap(page, page.get_by_text('Zman Greens', exact=True).first, 1200)
                tap(page, page.get_by_role('tab', name='الطلبات'), 1300)
                key = f'{vw}x{vh}'
                o = out[key] = {}
                o['calendar_row'] = page.evaluate(ROW_JS, '.sim-ordcal .mds-order-row')
                o['orders'] = page.evaluate(ORDERS_JS)
                tap(page, page.get_by_role('button', name='اعرض كقائمة'), 1200)
                o['list_row'] = page.evaluate(ROW_JS, '.sim-ordcal .mds-agenda-list .mds-order-row')
                o['list_orders'] = page.evaluate(ORDERS_JS)
                # نموذج البيع: طلب جديد ← الوقت
                tap(page, page.get_by_role('button', name='أضف طلباً ليوم 27/11/2026'), 900)
                tap(page, page.locator('.mds-sheet').last.get_by_role('button', name='أضف وقتاً'), 800)
                tap(page, page.get_by_role('radio', name='4:00 مساءً').last, 900)
                page.wait_for_timeout(300)
                o['time'] = page.evaluate(TIME_JS)
                # طلب اليوم على 9:00 (مضى عند ساعة المحاكاة) ← يظهر «N متأخرة»
                try:
                    dur = page.locator('.mds-sheet').last.get_by_role('button', name='أضف مدة')
                    if dur.count():
                        tap(page, dur, 600)
                        tap(page, page.get_by_role('button', name='اعتمد المدة').last, 700)
                    tap(page, page.get_by_role('button', name='حفظ', exact=True).last, 1200)
                    page.wait_for_timeout(600)
                    o['late'] = page.evaluate(LATE_JS)
                except Exception as e:  # noqa: BLE001
                    o['late'] = {'error': str(e)[:200]}
                ctx.close()
            if args.only != 'dash':
                # لوحة «حسابي» على 360
                ctx = browser.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=1,
                                          has_touch=True, is_mobile=True)
                page = ctx.new_page()
                page.goto(f'http://localhost:{args.port}/', wait_until='networkidle')
                page.evaluate('() => localStorage.clear()')
                page.reload(wait_until='networkidle')
                tap(page, page.get_by_text('Zman Greens', exact=True).first, 1200)
                tap(page, page.get_by_role('button', name='القائمة').first, 1000)
                out['panel_360'] = page.evaluate(PANEL_JS)
                # الإعدادات (المفاتيح مطفأة: صفوف SettingsScreens — الشعار والصورة)
                try:
                    tap(page, page.locator('[role=dialog] button, .mds-side-panel button', has_text='إعدادات المشروع').first, 1300)
                    page.wait_for_timeout(600)
                    out['settings_logo_360'] = page.evaluate(ROW_BY_LABEL_JS, 'غيّر شعار المشروع')
                    back = page.get_by_role('button', name='رجوع').first
                    if back.count():
                        tap(back, 1000)
                        page.wait_for_timeout(500)
                    else:
                        tap(page, page.get_by_role('button', name='القائمة').first, 1200)
                    tap(page, page.locator('[role=dialog] button, .mds-side-panel button', has_text='معلوماتي').first, 1300)
                    page.wait_for_timeout(600)
                    out['settings_photo_360'] = page.evaluate(ROW_BY_LABEL_JS, 'غيّر الصورة') or page.evaluate(ROW_BY_LABEL_JS, 'أضف صورة')
                except Exception as e:  # noqa: BLE001
                    out['settings_error'] = str(e)[:200]
                ctx.close()
                # أدواتي ← التكلفة والسعر: صفوف «عند الحاجة»
                ctx = browser.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=1,
                                          has_touch=True, is_mobile=True)
                page = ctx.new_page()
                page.goto(f'http://localhost:{args.port}/', wait_until='networkidle')
                page.evaluate('() => localStorage.clear()')
                page.reload(wait_until='networkidle')
                tap(page, page.get_by_text('Zman Greens', exact=True).first, 1200)
                try:
                    tap(page, page.get_by_role('button', name='القائمة').first, 1000)
                    tap(page, page.locator('.mds-side-panel button', has_text='أدواتي').first, 1200)
                    tap(page, page.get_by_role('button', name=re.compile('التكلفة والسعر')).first, 1200)
                    page.wait_for_timeout(500)
                    out['pricing_360'] = page.evaluate(PRICING_JS)
                except Exception as e:  # noqa: BLE001
                    out['pricing_error'] = str(e)[:200]
                ctx.close()
            # لوحة المؤشرات: ‎?dash=new (الزر) ثم ‎?dash=normal (الصفوف)
            for mode in (('new', 'normal') if not args.closed else ()):
                ctx = browser.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=1,
                                          has_touch=True, is_mobile=True)
                page = ctx.new_page()
                page.goto(f'http://localhost:{args.port}/?dash={mode}', wait_until='networkidle')
                page.evaluate('() => localStorage.clear()')
                page.reload(wait_until='networkidle')
                try:
                    # ‎?dash=… يدخل اللوحة بلا دخول (state.role === null) — لا صف دخول
                    page.wait_for_timeout(1200)
                    out[f'dash_{mode}_360'] = page.evaluate(DASH_JS)
                except Exception as e:  # noqa: BLE001
                    out[f'dash_{mode}_error'] = str(e)[:200]
                ctx.close()
            browser.close()
    except Exception as e:  # noqa: BLE001
        out['error'] = str(e)[:400]
    finally:
        # المجموعة كلها (npm ← vite): إن تُرك vite يتيماً بقي المنفذ مفتوحاً
        # فاتصل القياس التالي بخادم الشجرة السابقة وحسبها «قبل» وهي «بعد».
        try:
            os.killpg(os.getpgid(dev.pid), 15)
        except Exception:  # noqa: BLE001
            dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:  # noqa: BLE001
            dev.kill()
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    Path(args.out).write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(out, ensure_ascii=False, indent=1))
    return 1 if 'error' in out else 0


if __name__ == '__main__':
    sys.exit(main())
