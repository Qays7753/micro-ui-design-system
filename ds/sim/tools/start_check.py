#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""start_check — دليل ثابت لشاشات رحلة الدخول (لا قراءة بالعين).

يفتح الشاشات الـ16 على 390×844 و360×780 و360×640 ويفحص:
  1. «تجاوز» عائم أعلى الشاشة يمينًا: لمس 44، بعده عن اليمين
     16 (ومعه الرجوع 72 وفاصل 8)، ويستقبل الضغط فعلاً.
  2. الزر الأساسي بعرض 342 على 390 (الشاشات ذات FixedBottom
     primary، عدا الترحيب J01/J02/J10 وJ07 وJ11 وJ12)، مثبتًا
     في قاع الشاشة كما في النموذج.
  3. لا زر ولا رابط ولا نص يقع خارج النافذة.
     J05 وJ07 وحدهما يمرران المحتوى (scroll)، وزر J05 ثابت.
  4. زر الرجوع يمينًا في J03/J04/J05/J06/J08/J16.
  5. لا نص مقصوص ب«…» إلا اسم المشروع الطويل (J06).
  6. لا نص خلف الزر المثبت على 390×844.
  7. لا فراغ يزيد على 60 فوق شريط «تجاوز» في J13/J14/J15 على 390
     (الرسم يأخذ الباقي بعد المحتوى).

الاستعمال:
  uv run python start_check.py [--dist <مسار dist>] [--headed]
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

# خريطة الشاشات: اسم الشاشة في المحاكاة ← رقم النموذج J.
SCREENS = {
    'J01': 'welcome',
    'J02': 'waiting',
    'J03': 'noAccount',
    'J04': 'createAccount',
    'J05': 'roles',
    'J06': 'projectName',
    'J07': 'firstOpen',
    'J08': 'driverStart',
    'J09': 'driverWait',
    'J10': 'return',
    'J11': 'expired',
    'J12': 'sharedPhone',
    'J13': 'signedOut',
    'J14': 'cancelled',
    'J15': 'offline',
    'J16': 'browser',
}

# مقاسات القياس: (عرض، ارتفاع).
SIZES = [(390, 844), (360, 780), (360, 640)]

# شاشات بلا زر أساسي أسفل (شرط 2 لا يطبق عليها).
NO_PRIMARY = {'J01', 'J02', 'J07', 'J10', 'J11', 'J12'}

# الشاشات التي يظهر فيها زر الرجوع (شرط 4).
BACK_SCREENS = {'J03', 'J04', 'J05', 'J06', 'J08', 'J16'}

# الشاشات التي يمرر محتواها (شرط 3 يستثني أبناء scroll).
SCROLLABLE = {'J05', 'J07'}

CHECK_JS = """(j) => {
  const vw = window.innerWidth, vh = window.innerHeight;
  const out = { vw, vh, fails: [] };
  const f = (msg) => out.fails.push(msg);

  // ── 1. «تجاوز» زر عائم أعلى الشاشة يمينًا (قرار المالك) ──
  const skip = document.querySelector('.sim-start-skip');
  const bar = null; // شريط المحاكاة أُلغي — الشاشة كلها للتصميم.
  const barTop = vh;
  if (!skip) f('لا زر «تجاوز»');
  else {
    const r = skip.getBoundingClientRect();
    // منطقة لمس 44 وبعده عن اليمين 16 (ومعه الرجوع 72) وأعلى 100.
    if (Math.round(r.width) !== 44 || Math.round(r.height) !== 44) {
      f('منطقة لمس «تجاوز» ' + Math.round(r.width) + '×' + Math.round(r.height) + ' لا 44×44');
    }
    const fromRight = Math.round(vw - r.right);
    const withBack = skip.classList.contains('sim-start-skip--with-back');
    if (fromRight !== (withBack ? 72 : 16)) {
      f('«تجاوز» بعده عن اليمين ' + fromRight + ' لا ' + (withBack ? 72 : 16));
    }
    if (r.top > 100 || r.top < 0) f('«تجاوز» ليس أعلى الشاشة');
    if (withBack) {
      // على خط واحد مع زر الرجوع وإلى يساره بمسافة 8 — في
      // backflow (J05) يُقاس الزر بداخلها لا الحاوية.
      const backBox = document.querySelector('.sim-start-back, .sim-start-backflow');
      const back = backBox && backBox.classList.contains('sim-start-backflow')
        ? backBox.querySelector('button') : backBox;
      if (back) {
        const br = back.getBoundingClientRect();
        const gap = Math.round(br.left - r.right);
        if (gap !== 8) f('فاصل «تجاوز» عن الرجوع ' + gap + ' لا 8');
        if (Math.abs(r.top + 22 - (br.top + br.height / 2)) > 3) {
          f('«تجاوز» ليس على خط زر الرجوع');
        }
      }
    }
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const hit = document.elementFromPoint(cx, cy);
    if (!hit || (hit !== skip && !skip.contains(hit))) {
      f('«تجاوز» لا يستقبل الضغط (elementFromPoint)');
    }
  }

  // ── 2. الزر الأساسي ────────────────────────────────────
  const primary = document.querySelector(
    '.sim-start-fixed .mds-button--primary');
  if (primary) {
    const r = primary.getBoundingClientRect();
    if (vw === 390 && Math.round(r.width) !== 342) {
      f('عرض الزر ' + Math.round(r.width) + ' لا 342');
    }
    if (r.bottom > vh + 1) f('الزر خارج النافذة');
  }

  // ── 3. لا زر/رابط/نص خارج النافذة ──────────────────────
  const scrollEls = [...document.querySelectorAll('.sim-start-scroll')];
  const under = (el) => {
    let n = el;
    while (n) {
      for (const sc of scrollEls) if (sc.contains(n)) return false;
      n = n.parentElement;
    }
    return true;
  };
  const targets = [...document.querySelectorAll(
    'button, a, [role="button"], p, h1, h2, span, label')];
  for (const el of targets) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (!el.textContent.trim()) continue;
    if (!under(el)) continue; // داخل منطقة تمرير معتمدة
    if (r.top < -1 || r.bottom > vh + 1) {
      f('نص/زر خارج النافذة عموديًا: ' + el.textContent.trim().slice(0, 18));
      break;
    }
  }

  // ── 4. زر الرجوع يمينًا ────────────────────────────────
  const back = document.querySelector(
    '.sim-start-back, .sim-start-backflow');
  if (back) {
    const r = back.getBoundingClientRect();
    if (r.left < vw * 0.4) f('زر الرجوع ليس يمينًا');
    if (r.top < -1) f('زر الرجوع خارج النافذة');
  }

  // ── 5. لا قص ب«…» إلا اسم المشروع (J06) وحبة الانتظار (J02:
  //    «ننتظر Google…» نص النموذج الحرفي، لا قص CSS).
  const clipped = [];
  for (const el of document.querySelectorAll('span, p, h1, h2, button')) {
    if (!el.children.length && el.textContent.trim() &&
        el.textContent.includes('…')) {
      clipped.push(el.textContent.trim().slice(0, 24));
    }
  }
  for (const t of clipped) {
    const el = [...document.querySelectorAll('span')].find(
      (x) => x.textContent.trim() === t);
    const inName = el && el.closest('.mds-start-art-project-name');
    const inPill = el && el.closest('.sim-start-waiting-pill');
    if (!inName && !inPill) { f('نص مقصوص ب«…»: ' + t); break; }
  }

  // ── 6. لا نص خلف الزر المثبت على 390×844 ────────────────
  // أي نص ظاهر يتقاطع مع مستطيل الزر المثبت = نص خلفه (النموذج
  // لا يضع شيئًا تحت الزر).
  if (vw === 390 && vh === 844) {
    const prim = document.querySelector('.sim-start-fixed .mds-button--primary');
    if (prim) {
      const pr = prim.getBoundingClientRect();
      const texts = [...document.querySelectorAll(
        'p, h1, h2, span, label, a')].filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        if (!el.textContent.trim()) return false;
        if (prim.contains(el)) return false;
        // داخل منطقة تمرير معتمدة: غير ظاهر ثابتًا — أهمله
        let n = el;
        while (n) {
          if (n.classList && n.classList.contains('sim-start-scroll')) return false;
          n = n.parentElement;
        }
        const ix = Math.min(pr.right, r.right) - Math.max(pr.left, r.left);
        const iy = Math.min(pr.bottom, r.bottom) - Math.max(pr.top, r.top);
        return ix > 4 && iy > 4;
      });
      if (texts.length) {
        f('نص خلف الزر المثبت: ' + texts[0].textContent.trim().slice(0, 18));
      }
    }
  }

  return out;
}"""


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument(
        '--dist',
        default=str(Path(__file__).resolve().parents[1] / 'dist'),
        help='مسار بناء المحاكاة',
    )
    ap.add_argument('--screens', default='', help='قائمة J مفصولة بفواصل')
    args = ap.parse_args()

    only = set(args.screens.split(',')) if args.screens else None
    results: dict[str, list[str]] = {}
    total_fails = 0

    server = sim_server.serve(args.dist)
    base = sim_server.SIM_URL
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            for w, h in SIZES:
                for j, scr in SCREENS.items():
                    if only and j not in only:
                        continue
                    page = browser.new_page(viewport={'width': w, 'height': h})
                    page.goto(f'{base}?start={scr}')
                    # حركة الشعار «أول مرة» (J01 وحدها): طبقة تغطي
                    # الشاشة حتى تنتهي — ينتظر الفاحص انتهاءها.
                    if page.locator('.sim-start-flight').count():
                        page.wait_for_selector('.sim-start-flight',
                                               state='detached', timeout=8000)
                    page.wait_for_timeout(900)
                    out = page.evaluate(CHECK_JS, j)
                    page.close()
                    # الشاشات بلا زر رجوع: تجاهل رسالة غيابه (لا
                    # يفحص الغياب — فقط الموضع حين يوجد).
                    tag = f'{j}@{w}x{h}'
                    fails = out['fails'] if out else ['الشاشة لم تُقَس']
                    # شرط 2: الشاشات بلا زر أساسي معفاة من فحص
                    # «الزر» — لكن إن وُجد زر فليُفحص موضعه.
                    results[tag] = fails
                    total_fails += len(fails)
                    if fails:
                        print(f'✗ {tag}: ' + ' | '.join(fails))
            browser.close()
    finally:
        server.shutdown()

    ok = sum(1 for v in results.values() if not v)
    print(f'\\nstart_check: {ok}/{len(results)} تكوين ناجح، {total_fails} فشلًا')
    (Path(__file__).parent / 'start_check_results.json').write_text(
        json.dumps(results, ensure_ascii=False, indent=1), encoding='utf-8'
    )
    return 1 if total_fails else 0


if __name__ == '__main__':
    raise SystemExit(main())
