#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
probe-ghost-frames.py — الجزء 1 من أمر الوكيل الثالث: خيال الصفحة السابقة
وقت الانتقال (بلاغ المالك 22/12/2026، ومرجع المنسق SCREEN-TRANSITION-GHOST).

اختبار متصفح إطاراً بإطار على chromium وwebkit: عيّنة في كل إطار رسم
(rAF) أثناء كل انتقال، وتحليلها بعين أربع عيوب:
  1. التسريب: طبقة الدخول بلا خلفية معتمة والخارجة مركّبة — القديمة تظهر
     من فراغات الجديدة (القياس: خلفية الطبقة الداخلة شفافة في أي إطار).
  2. التكديس الأمامي: أي إطار ترسم فيه الخارجة فوق الداخلة (ومنه نافذة
     ما بعد انتهاء حركة الدخول وقبل حذف الخارجة — القفزة التي رآها المالك).
  3. التكديس في الرجوع: أي إطار ترسم فيه الراجعة فوق الخارجة (تختلطان
     والراجعة نصف شفافة).
  4. التبويبات (قرار 81و): القديمة تختفي من أول إطار — لا إطار إطلاقاً
     فيه طبقة خارجة مع تبديل تبويب (كان تلاشياً متقاطعاً).

ويفحص كذلك (البنود 4 من أمر الجزء 1): الخروج من صفحة ممرَّرة (لا قفزة —
مؤشر أول صف في الشاشة الخارجة يثبت موضعه في أول إطار)، وصفحة فيها عناصر
sticky (الحركات)، والأشرطة الثابتة (شريط فعل الداخلة داخل الإطار حين
يكون ظاهراً)، وتقليل الحركة (بلا خارجة أصلاً)، والمستوى الخفيف، ووضع
السائق، والسحب من الحافة (بمحاكاة standalone)، والانتقال السريع المتتالي.

الاستعمال: uv run python tools/ds-gates/probe-ghost-frames.py
الخارج: logs/ghost-frames/ (تقرير JSON + لقطات في اللحظات الحرجة).
"""
import argparse
import glob
import json
import os
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SIM = REPO / 'ds' / 'sim'
OUT = REPO / 'logs' / 'ghost-frames'
OUT.mkdir(parents=True, exist_ok=True)
PORT = 4177


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser('~/.cache/ms-playwright/webkit-*')))
    if not installs:
        return False
    sysdir = os.path.join(installs[-1], 'minibrowser-wpe', 'sys')
    egl_vendor, dri = os.path.join(sysdir, 'egl_vendor'), os.path.join(sysdir, 'lib', 'dri')
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return False
    for k, v in {
        'PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS': '1',
        'EGL_PLATFORM': 'surfaceless',
        'LIBGL_ALWAYS_SOFTWARE': '1',
        'LIBGL_ALWAYS_INDIRECT': '0',
        '__EGL_VENDOR_LIBRARY_DIRS': egl_vendor,
        'LIBGL_DRIVERS_PATH': dri,
    }.items():
        os.environ.setdefault(k, v)
    return True


def start_dev() -> subprocess.Popen:
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def wait_ready():
    import urllib.request
    for _ in range(150):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


# ── العيّنة داخل الصفحة: سجل إطار بإطار ───────────────────────────────────
SAMPLER_JS = r"""
(() => {
  const rank = (el) => {
    const cs = getComputedStyle(el);
    const positioned = cs.position !== 'static';
    const transformed = cs.transform !== 'none';
    const z = cs.zIndex === 'auto' ? 0 : (parseInt(cs.zIndex, 10) || 0);
    return (positioned || transformed) ? 1 + z : 0;
  };
  const alpha = (bg) => {
    const m = /rgba\(([^)]+)\)/.exec(bg || '');
    if (!m) return bg && bg !== 'transparent' && bg !== 'none' ? 1 : 0;
    const parts = m[1].split(',');
    return parts.length > 3 ? parseFloat(parts[3].trim()) : 1;
  };
  const MARKER_SEL = '.mds-object-row, .mds-listing-card, .mds-driver-card, .mds-entity-mark, .sim-mov-head, h1, h2';
  const markerIn = (root) => {
    if (!root) return null;
    const m = root.querySelector(MARKER_SEL);
    if (!m) return null;
    const r = m.getBoundingClientRect();
    return { top: Math.round(r.top), text: (m.textContent || '').trim().slice(0, 26) };
  };
  const layerInfo = (el) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const bar = el.querySelector('.mds-action-bar');
    const barRect = bar ? bar.getBoundingClientRect() : null;
    return {
      cls: String(el.className),
      attr: el.getAttribute('data-ds-screen'),
      opacity: parseFloat(cs.opacity),
      transform: cs.transform,
      position: cs.position,
      zIndex: cs.zIndex,
      display: cs.display,
      bg: cs.backgroundColor,
      bgAlpha: alpha(cs.backgroundColor),
      rank: rank(el),
      rect: { top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) },
      marker: markerIn(el),
      barBottom: barRect ? Math.round(barRect.bottom) : null,
      barOpacity: bar ? parseFloat(getComputedStyle(bar).opacity) : null,
    };
  };
  window.__ghostSamples = [];
  window.__ghostOn = false;
  window.__ghostSeq = 0;
  window.__ghostPrevMain = null;
  window.__ghostSample = () => {
    if (!window.__ghostOn) return;
    const host = document.querySelector('.sim-screen-host');
    const layers = host ? Array.from(host.children).filter((el) => el.classList.contains('sim-screen-layer')) : [];
    // هوية الطبقة الداخلة: تُعاد تركيبها (مفتاح React) مع كل تنقل — رقم
    // متسلسل يقفز عند أول إطار من كل انتقال حتى لو بقيت قيمة الصفة كما
    // هي (enter-tab بعد enter-tab).
    const main = layers[layers.length - 1];
    if (main && main !== window.__ghostPrevMain) {
      window.__ghostSeq += 1;
      window.__ghostPrevMain = main;
    }
    window.__ghostSamples.push({
      t: Math.round(performance.now()),
      seq: window.__ghostSeq,
      scrollY: Math.round(window.scrollY),
      vh: window.innerHeight,
      screen: (document.querySelector('main.sim-shell-screen') || {}).getAttribute('data-sim-screen'),
      layers: layers.map(layerInfo),
    });
    requestAnimationFrame(window.__ghostSample);
  };
  window.__ghostStart = () => {
    window.__ghostSamples = [];
    window.__ghostOn = true;
    requestAnimationFrame(window.__ghostSample);
  };
  window.__ghostStop = () => { window.__ghostOn = false; return window.__ghostSamples; };
  window.__ghostMark = () => {
    const host = document.querySelector('.sim-screen-host');
    const el = host && host.querySelector(MARKER_SEL);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: Math.round(r.top), text: (el.textContent || '').trim().slice(0, 26) };
  };
  return true;
})();
"""


def sample_transition(page, click, settle_ms=800, shots=(), prepare=None):
    """يشغّل العيّنة ثم النقر (مع لقطات في لحظات مؤجلة) ثم يوقفها."""
    if prepare is not None:
        prepare()
        page.wait_for_timeout(250)
    page.evaluate('window.__ghostStart()')
    page.evaluate('window.__ghostT0 = performance.now()')
    click()
    for delay, name in shots:
        page.wait_for_timeout(delay)
        page.screenshot(path=str(OUT / f'{name}.png'))
    page.wait_for_timeout(max(120, settle_ms - sum(d for d, _ in shots)))
    samples = page.evaluate('window.__ghostStop()')
    t0 = page.evaluate('window.__ghostT0')
    return samples, t0


def split_roles(frame):
    lv = next((l for l in frame['layers'] if (l['attr'] or '').startswith('exit-')), None)
    en = next((l for l in frame['layers'] if (l['attr'] or '').startswith('enter-')), None)
    return lv, en


def overlaps_viewport(rect, vh):
    return rect['width'] > 0 and rect['height'] > 0 and rect['top'] < vh and rect['top'] + rect['height'] > 0


def rect_overlap(a, b):
    ix = min(a['left'] + a['width'], b['left'] + b['width']) - max(a['left'], b['left'])
    iy = min(a['top'] + a['height'], b['top'] + b['height']) - max(a['top'], b['top'])
    return ix > 4 and iy > 4


def analyze(samples, t0, kind):
    """يفحص إطارات انتقال واحد ويعيد {ok, problems, evidence}."""
    Fall = [s for s in samples if s['t'] >= t0 - 90]
    base_seq = Fall[0]['seq'] if Fall else 0
    first = next((i for i, s in enumerate(Fall) if s['seq'] != base_seq), None)
    if first is None:
        return {'ok': False, 'problems': ['لم يُسجَّل انتقال (لم تُعاد طبقة الدخول تركيبها)'], 'evidence': {}}
    # آخر إطار قبل الانتقال (صفحة واحدة حية) — مرجع القفزة على خط الإطارات
    # نفسه: بعد أي تمرير تسببه أداة النقر قبل الحدث (قيست فروق 52px من
    # تمرير أداة اللعب نفسها لا من المنتج).
    pre_frames = [
        s for s in Fall[:first]
        if len(s['layers']) == 1 and s['layers'][0]['marker']
    ]
    pre = pre_frames[-1]['layers'][0]['marker'] if pre_frames else None
    F = Fall[first:]
    problems, evidence = [], {}
    leaving_frames = [s for s in F if split_roles(s)[0] is not None]
    evidence['frames'] = len(F)
    evidence['leaving_frames'] = len(leaving_frames)
    if F:
        evidence['target'] = F[-1]['screen']

    if kind == 'tab':
        # قرار 81و: لا إطار فيه طبقة خارجة إطلاقاً — القديمة تختفي من أول إطار.
        if leaving_frames:
            problems.append(
                f"تبويب: القديمة ظاهرة في {len(leaving_frames)} إطاراً (تلاشٍ متقاطع — قرار 81و يمنعه)"
            )
            f0 = leaving_frames[0]
            lv, en = split_roles(f0)
            evidence['tab_leaving_first'] = {'t': f0['t'], 'lvOpacity': lv['opacity'], 'enOpacity': en['opacity']}
        f0 = F[0]
        _, en0 = split_roles(f0)
        if not en0 or en0['bgAlpha'] < 0.99:
            problems.append('تبويب: طبقة الدخول ليست معتمة من أول إطار (تسريب أرضية)')
            evidence['tab_enter_bg'] = en0['bg'] if en0 else None
        return {'ok': not problems, 'problems': problems, 'evidence': evidence}

    if not leaving_frames:
        # تقليل الحركة: لا خارجة أصلاً — سليم بنيوياً.
        idle = [s for s in F if any(l['attr'] == 'idle' for l in s['layers'])]
        evidence['idle_frames'] = len(idle)
        return {'ok': True, 'problems': [], 'evidence': evidence}

    # 1) التسريب: خلفية الداخلة معتمة طول نافذة الخروج.
    transparent = [s for s in leaving_frames if split_roles(s)[1] and split_roles(s)[1]['bgAlpha'] < 0.99]
    if transparent:
        problems.append(f"تسريب: خلفية طبقة الدخول شفافة في {len(transparent)} إطاراً (القديمة تظهر من الفراغات)")
        _, en0 = split_roles(transparent[0])
        evidence['leak_bg'] = en0['bg']

    # 2+3) التكديس حسب الاتجاه.
    stack_defects, post_anim_defects, post_anim_frames = [], [], 0
    for s in leaving_frames:
        lv, en = split_roles(s)
        if not en:
            continue
        lv_visible = lv['opacity'] > 0.02 and overlaps_viewport(lv['rect'], s['vh'])
        if not (lv_visible and rect_overlap(lv['rect'], en['rect'])):
            continue
        animating = en['transform'] != 'none'
        if kind == 'forward' and lv['rank'] > en['rank']:
            stack_defects.append(s['t'])
            if not animating:
                post_anim_defects.append(s['t'])
        if kind == 'back' and lv['rank'] <= en['rank']:
            stack_defects.append(s['t'])
            if not animating:
                post_anim_defects.append(s['t'])
        if not animating:
            post_anim_frames += 1
    if stack_defects:
        where = 'الخارجة فوق الداخلة' if kind == 'forward' else 'الراجعة فوق الخارجة'
        problems.append(f"تكديس ({kind}): {where} في {len(stack_defects)} إطاراً")
        evidence['stack_defects'] = stack_defects[:8]
    evidence['post_anim_frames'] = post_anim_frames
    if post_anim_defects:
        problems.append(
            f"نافذة ما بعد الحركة: الخلل في {len(post_anim_defects)} إطاراً بعد انتهاء حركة الدخول وقبل حذف الخارجة"
        )

    # 4) القفزة: مؤشر أول صف في الخارجة يثبت موضعه في أول إطار.
    if pre and pre.get('text') and pre.get('text') != 'PROBE-NONE':
        f1 = next((s for s in leaving_frames if split_roles(s)[0] and split_roles(s)[0]['marker']), None)
        if f1:
            lv1, _ = split_roles(f1)
            m1 = lv1['marker']
            if m1 and m1.get('text') and m1['text'][:12] == (pre.get('text') or '')[:12]:
                delta = abs(m1['top'] - pre['top'])
                evidence['jump_delta'] = delta
                evidence['jump_marker'] = m1['text']
                if delta > 10:
                    problems.append(f"قفزة: صف الشاشة الخارجة قفز {delta}px في أول إطار (كان عند {pre['top']})")
            else:
                evidence['jump_marker_mismatch'] = m1
                problems.append('قفزة: تعذر مطابقة مؤشر الصف بين قبل الانتقال وطبقة الخروج')
        else:
            evidence['jump_marker'] = None

    # 5) الشريط الثابت: شريط فعل الداخلة داخل الإطار متى كان ظاهراً.
    bar_out = []
    for s in leaving_frames:
        _, en = split_roles(s)
        if en and en['barBottom'] is not None and (en['barOpacity'] or 0) > 0.1 and en['barBottom'] > s['vh'] + 2:
            bar_out.append(s['t'])
    if bar_out:
        problems.append(f"شريط ثابت: شريط فعل الشاشة الداخلة خارج الإطار في {len(bar_out)} إطاراً")
        evidence['bar_out'] = bar_out[:5]

    return {'ok': not problems, 'problems': problems, 'evidence': evidence}


# ── إدارة الجلسة ────────────────────────────────────────────────────────────
class Sim:
    def __init__(self, page):
        self.page = page
        page.evaluate(SAMPLER_JS)

    def screen(self):
        return self.page.evaluate(
            "() => (document.querySelector('main.sim-shell-screen') || {}).getAttribute('data-sim-screen')"
        )

    def enter_owner(self, dev_bar=True):
        # شريط المطوّر من لوحة الأدوار أولاً — ليظل مدخل اللوحة متاحاً
        # بالجلسة (السياقات المستقلة بلا لوحة: تاريخ نظيف بلا أصداء).
        if dev_bar and self.open_panel():
            self.set_toggle('إظهار شريط المطوّر', True)
            self.close_panel()
        self.page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
        self.page.wait_for_timeout(900)

    def open_panel(self):
        """لوحة المحاكاة: ضغطة مطولة على رقم النسخة (شاشة الأدوار أو شريط المطوّر)."""
        badge = self.page.locator('.sim-version').first
        badge.dispatch_event('pointerdown')
        self.page.wait_for_timeout(650)
        opened = self.page.locator('.mds-sheet').count() > 0
        if opened:
            self.page.wait_for_timeout(400)
        return opened

    def close_panel(self):
        self.page.keyboard.press('Escape')
        self.page.wait_for_timeout(400)
        if self.page.locator('.mds-sheet').count() > 0:
            try:
                self.page.locator('.mds-sheet-scrim').first.click(timeout=1500)
            except Exception:
                pass
            self.page.wait_for_timeout(500)
        if self.page.locator('.mds-sheet').count() > 0:
            try:
                self.page.mouse.click(180, 60)
                self.page.wait_for_timeout(500)
            except Exception:
                pass

    def set_toggle(self, label, on):
        sw = self.page.get_by_role('switch', name=label)
        if (sw.get_attribute('aria-checked') == 'true') != on:
            sw.click()
            self.page.wait_for_timeout(300)

    def set_motion_mode(self, value):
        self.page.get_by_role('radio', name=value).check()
        self.page.wait_for_timeout(350)

    def tab(self, name):
        self.page.get_by_role('tab', name=name).click()

    def shot(self, name):
        self.page.screenshot(path=str(OUT / f'{name}.png'))

    def run(self, click, settle_ms=800, shots=(), prepare=None):
        return sample_transition(self.page, click, settle_ms, shots, prepare)


def check(results, engine, name, res):
    results[f'{engine}/{name}'] = res
    status = 'OK  ' if res['ok'] else 'FAIL'
    print(f'{status} {engine}/{name}: ' + ('؛ '.join(res['problems']) if res['problems'] else 'سليم'))
    if res.get('evidence'):
        print('      ' + json.dumps(res['evidence'], ensure_ascii=False)[:260])


def expect_screen(page, wanted, what):
    got = page.evaluate(
        "() => (document.querySelector('main.sim-shell-screen') || {}).getAttribute('data-sim-screen')"
    )
    if got != wanted:
        raise RuntimeError(f'{what}: الشاشة {got} بدل {wanted} — انحراف في المسار')


def run_engine(engine: str, results: dict, shots: bool) -> None:
    from playwright.sync_api import sync_playwright

    with sync_playwright() as pw:
        browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
        ctx = browser.new_context(viewport={'width': 360, 'height': 780}, device_scale_factor=1)
        page = ctx.new_page()
        page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
        sim = Sim(page)
        sim.enter_owner()
        expect_screen(page, 'today', 'بعد اختيار المالك')

        def card():
            page.locator('.mds-listing-card').first.click()

        def back_market():
            page.locator('button[aria-label="رجوع إلى السوق"]').first.click()

        # ── المسار 1: السوق ← إعلان ← رجوع ──────────────────────────────
        sim.tab('السوق')
        page.wait_for_timeout(700)
        expect_screen(page, 'market', 'تبويب السوق')
        prep_card = lambda: page.locator('.mds-listing-card').first.scroll_into_view_if_needed()  # noqa: E731
        samples, t0 = sim.run(card, prepare=prep_card)
        check(results, engine, 'سوق→إعلان (أماماً)', analyze(samples, t0, 'forward'))
        expect_screen(page, 'marketListing', 'بعد فتح الإعلان')
        # الرجوع: لقطة في منتصف الحركة (90ms) والتحليل في الجولة نفسها.
        samples, t0 = sim.run(
            back_market,
            shots=[(90, f'{engine}-02-market-back-mid')] if shots else [],
        )
        check(results, engine, 'إعلان→سوق (رجوع)', analyze(samples, t0, 'back'))
        expect_screen(page, 'market', 'بعد الرجوع')
        # لقطة نافذة ما بعد الحركة (340ms: الحركة انتهت والخارجة قبل حذفها).
        if shots:
            sim.run(card, shots=[(340, f'{engine}-01-market-forward-ghost-window')], prepare=prep_card)
            expect_screen(page, 'marketListing', 'لقطة نافذة الخيال')
            back_market()
            page.wait_for_timeout(600)

        # ── المسار 2: التوصيل ← دليل السائقين ← ملف سائق ← رجوع ──────────
        sim.tab('التوصيل')
        page.wait_for_timeout(700)
        expect_screen(page, 'delivery', 'تبويب التوصيل')
        samples, t0 = sim.run(
            lambda: page.get_by_text('دليل السائقين', exact=True).click()
        )
        check(results, engine, 'توصيل→دليل (أماماً)', analyze(samples, t0, 'forward'))
        expect_screen(page, 'driverDirectory', 'بعد الدليل')
        dir_card = page.locator('[data-sim-screen-body="driverDirectory"] .mds-driver-card').first
        samples, t0 = sim.run(
            lambda: dir_card.click(),
            prepare=lambda: dir_card.scroll_into_view_if_needed(),
        )
        check(results, engine, 'دليل→ملف سائق (أماماً)', analyze(samples, t0, 'forward'))
        expect_screen(page, 'driverFile', 'بعد فتح الملف')
        samples, t0 = sim.run(
            lambda: page.locator('button[aria-label^="رجوع إلى"]').first.click(),
            shots=[(340, f'{engine}-03-driverfile-back-ghost-window')] if shots else [],
        )
        check(results, engine, 'ملف سائق→دليل (رجوع)', analyze(samples, t0, 'back'))
        expect_screen(page, 'driverDirectory', 'بعد الرجوع للدليل')
        samples, t0 = sim.run(
            lambda: page.locator('button[aria-label^="رجوع إلى"]').first.click()
        )
        check(results, engine, 'دليل→توصيل (رجوع)', analyze(samples, t0, 'back'))
        expect_screen(page, 'delivery', 'بعد الرجوع للتوصيل')

        # ── المسار 3: التبويبات الخمسة (قرار 81و) ────────────────────────
        for tab_name in ['مشروعي الآن', 'المالية', 'الطلبات', 'التوصيل', 'السوق']:
            samples, t0 = sim.run(lambda n=tab_name: sim.tab(n), settle_ms=520)
            check(results, engine, f'تبويب→{tab_name}', analyze(samples, t0, 'tab'))
        if shots:
            sim.run(lambda: sim.tab('المالية'), settle_ms=520, shots=[(60, f'{engine}-04-tab-mid')])
            page.wait_for_timeout(300)

        # ── الخروج من صفحة ممرَّرة (لا قفزة) ────────────────────────────
        sim.tab('السوق')
        page.wait_for_timeout(700)
        page.evaluate('window.scrollTo(0, 520)')
        page.wait_for_timeout(450)
        samples, t0 = sim.run(
            card,
            shots=[(60, f'{engine}-05-scrolled-exit-frame1')] if shots else [],
            prepare=prep_card,
        )
        check(results, engine, 'سوق ممرَّرة→إعلان (لا قفزة)', analyze(samples, t0, 'forward'))
        expect_screen(page, 'marketListing', 'من الممرَّرة')
        samples, t0 = sim.run(back_market)
        check(results, engine, 'إعلان→سوق (رجوع إلى ممرَّرة)', analyze(samples, t0, 'back'))
        expect_screen(page, 'market', 'بعد الرجوع للممرَّرة')

        # ── تقليل الحركة: تبديل فوري بلا خارجة ──────────────────────────
        sim.tab('المالية')
        page.wait_for_timeout(650)
        expect_screen(page, 'finance', 'تبويب المالية (قبل تقليل الحركة)')
        page.evaluate('window.scrollTo(0, 0)')
        if not sim.open_panel():
            raise RuntimeError('تعذر فتح لوحة المحاكاة (تقليل الحركة)')
        sim.set_toggle('تقليل الحركة', True)
        sim.close_panel()
        page.wait_for_timeout(350)
        samples, t0 = sim.run(lambda: sim.tab('الطلبات'), settle_ms=520)
        res = analyze(samples, t0, 'forward')
        Fallr = [s for s in samples if s['t'] >= t0 - 90]
        base_seqr = Fallr[0]['seq'] if Fallr else 0
        no_exit = all(
            split_roles(s)[0] is None
            for s in Fallr
            if s['seq'] != base_seqr
        )
        if not no_exit:
            res = {
                'ok': False,
                'problems': ['تقليل الحركة: طبقة خارجة موجودة (يجب تبديل فوري بلا خارجة)'],
                'evidence': res.get('evidence', {}),
            }
        check(results, engine, 'تقليل الحركة (تبديل فوري)', res)
        if not sim.open_panel():
            raise RuntimeError('تعذر فتح لوحة المحاكاة (إطفاء تقليل الحركة)')
        sim.set_toggle('تقليل الحركة', False)
        sim.close_panel()
        page.wait_for_timeout(350)

        # ── المستوى الخفيف ────────────────────────────────────────────────
        if not sim.open_panel():
            raise RuntimeError('تعذر فتح لوحة المحاكاة (خفيف)')
        sim.set_motion_mode('خفيف')
        sim.close_panel()
        page.wait_for_timeout(350)
        sim.tab('السوق')
        page.wait_for_timeout(650)
        samples, t0 = sim.run(card, prepare=prep_card)
        check(results, engine, 'خفيف: سوق→إعلان (أماماً)', analyze(samples, t0, 'forward'))
        expect_screen(page, 'marketListing', 'خفيف: بعد الإعلان')
        samples, t0 = sim.run(back_market)
        check(results, engine, 'خفيف: إعلان→سوق (رجوع)', analyze(samples, t0, 'back'))
        expect_screen(page, 'market', 'خفيف: بعد الرجوع')
        samples, t0 = sim.run(lambda: sim.tab('المالية'), settle_ms=520)
        check(results, engine, 'خفيف: تبويب (لا تلاشٍ متقاطع)', analyze(samples, t0, 'tab'))
        if not sim.open_panel():
            raise RuntimeError('تعذر فتح لوحة المحاكاة (إعادة الملحق)')
        sim.set_motion_mode('الملحق')
        sim.close_panel()
        page.wait_for_timeout(350)

        # ── وضع السائق (×0.75) ────────────────────────────────────────────
        if not sim.open_panel():
            raise RuntimeError('تعذر فتح لوحة المحاكاة (وضع السائق)')
        sim.set_toggle('وضع السائق', True)
        sim.close_panel()
        page.wait_for_timeout(350)
        sim.tab('السوق')
        page.wait_for_timeout(650)
        samples, t0 = sim.run(card, prepare=prep_card)
        check(results, engine, 'وضع السائق: سوق→إعلان (أماماً)', analyze(samples, t0, 'forward'))
        expect_screen(page, 'marketListing', 'وضع السائق: بعد الإعلان')
        samples, t0 = sim.run(back_market)
        check(results, engine, 'وضع السائق: إعلان→سوق (رجوع)', analyze(samples, t0, 'back'))
        expect_screen(page, 'market', 'وضع السائق: بعد الرجوع')
        if not sim.open_panel():
            raise RuntimeError('تعذر فتح لوحة المحاكاة (إطفاء وضع السائق)')
        sim.set_toggle('وضع السائق', False)
        sim.close_panel()
        page.wait_for_timeout(350)

        # ── الانتقال السريع المتتالي ──────────────────────────────────────
        sim.tab('السوق')
        page.wait_for_timeout(700)
        page.evaluate('window.__ghostStart()')
        page.evaluate('window.__ghostT0 = performance.now()')
        card()
        page.wait_for_timeout(110)
        back_market()
        page.wait_for_timeout(1500)
        rapid = page.evaluate('window.__ghostStop()')
        t0r = page.evaluate('window.__ghostT0')
        res = {'ok': True, 'problems': [], 'evidence': {}}
        Fr = [s for s in rapid if s['t'] >= t0r - 90]
        base_seqr = Fr[0]['seq'] if Fr else 0
        Fr = [s for s in Fr if s['seq'] >= base_seqr]
        ending = Fr[-6:] if len(Fr) >= 6 else Fr
        if any(len(s['layers']) != 1 for s in ending):
            res = {
                'ok': False,
                'problems': ['انتقال سريع: طبقات متعددة باقية في النهاية'],
                'evidence': {'last': [len(s['layers']) for s in ending]},
            }
        else:
            defects = 0
            for s in Fr:
                lv, en = split_roles(s)
                if not lv or not en:
                    continue
                # عيب الأمام وحده: الخارجة (exit-forward) فوق الداخلة بعد
                # انتهاء حركتها. في الرجوع الخارجة فوق بالتصميم.
                if not (lv['attr'] or '').startswith('exit-forward'):
                    continue
                if (
                    lv['opacity'] > 0.02
                    and overlaps_viewport(lv['rect'], s['vh'])
                    and rect_overlap(lv['rect'], en['rect'])
                    and en['transform'] == 'none'
                    and lv['rank'] > en['rank']
                ):
                    defects += 1
            if defects:
                res = {
                    'ok': False,
                    'problems': [f'انتقال سريع: {defects} إطاراً الخارجة فوق الداخلة بعد انتهاء حركتها'],
                    'evidence': {},
                }
        check(results, engine, 'انتقال سريع متتالٍ', res)
        if shots:
            sim.shot(f'{engine}-07-rapid-final')

        ctx.close()
        browser.close()

    # ── صفحة فيها عناصر sticky (الحركات) — سياق مستقل بتاريخ نظيف ────────
    with sync_playwright() as pw:
        browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
        ctx = browser.new_context(viewport={'width': 360, 'height': 780}, device_scale_factor=1)
        page = ctx.new_page()
        page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
        sim = Sim(page)
        sim.enter_owner(dev_bar=False)
        sim.tab('المالية')
        page.wait_for_timeout(700)
        expect_screen(page, 'finance', 'اللاصقة: المالية')
        see_all = page.locator('[data-section-kind="history"] .mds-section-see-all').first
        samples, t0 = sim.run(
            lambda: see_all.click(),
            prepare=lambda: see_all.scroll_into_view_if_needed(),
        )
        check(results, engine, 'مالية→الحركات (أماماً)', analyze(samples, t0, 'forward'))
        expect_screen(page, 'movements', 'اللاصقة: بعد الحركات')
        page.evaluate('window.scrollTo(0, 480)')
        page.wait_for_timeout(450)
        # رجوع التاريخ (زر النظام — جسر ت6): زر الرجوع خارج مجال الرؤية
        # عند 480 فتمرّره أداة النقر إلى الصفر ويفسد القياس، ولمسة الزر
        # المغادر تسلب التركيز (بند 68)؛ رجوع التاريخ بلا لمسة أصلح —
        # وسياق مستقل بتاريخ نظيف يضمن وجود مدخل الشاشة في القمة.
        samples, t0 = sim.run(
            lambda: page.evaluate('history.back()'),
            shots=[(70, f'{engine}-06-sticky-back-mid')] if shots else [],
        )
        check(results, engine, 'الحركات (لاصقة، ممرَّرة)→مالية (رجوع)', analyze(samples, t0, 'back'))
        expect_screen(page, 'finance', 'اللاصقة: بعد الرجوع')
        ctx.close()
        browser.close()

    # ── السحب من الحافة (standalone محاكى) — صفحة مستقلة ─────────────────
    with sync_playwright() as pw:
        browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
        ctx = browser.new_context(viewport={'width': 360, 'height': 780}, device_scale_factor=1)
        page = ctx.new_page()
        page.add_init_script(
            "(() => { const orig = window.matchMedia.bind(window);"
            " window.matchMedia = (q) => q.includes('display-mode')"
            " ? { matches: true, media: q, onchange: null, addEventListener(){}, removeEventListener(){},"
            "      addListener(){}, removeListener(){}, dispatchEvent(){ return false; } }"
            " : orig(q); })();"
        )
        page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
        sim = Sim(page)
        sim.enter_owner()
        sim.tab('المالية')
        page.wait_for_timeout(700)
        page.locator('[data-section-kind="history"] .mds-section-see-all').first.click()
        page.wait_for_timeout(900)
        expect_screen(page, 'movements', 'الحركات (الحافة)')
        res = {'ok': True, 'problems': [], 'evidence': {}}
        under = page.locator('.sim-edge-underlay')
        layer = page.locator('[data-sim-edge-layer="on"]')
        if under.count() != 0 or layer.count() == 0:
            res = {
                'ok': False,
                'problems': ['الحافة: طبقات السحب غير مفعّلة (standalone أو prevScreen)'],
                'evidence': {},
            }
        else:
            page.mouse.move(355, 400)
            page.mouse.down()
            for x in [330, 300, 260, 210, 160]:
                page.mouse.move(x, 400)
                page.wait_for_timeout(40)
            mid = {
                'underlay': page.evaluate(
                    "() => { const el = document.querySelector('.sim-edge-underlay');"
                    " if (!el) return null; const cs = getComputedStyle(el); const r = el.getBoundingClientRect();"
                    " return { display: cs.display, opacity: cs.opacity, rect: [Math.round(r.top), Math.round(r.left), Math.round(r.width)] }; }"
                ),
                'layerTransform': page.evaluate(
                    "() => { const el = document.querySelector('[data-sim-edge-layer]');"
                    " return el ? getComputedStyle(el).transform : null; }"
                ),
            }
            res['evidence'] = mid
            if shots:
                sim.shot(f'{engine}-08-edge-mid-drag')
            page.mouse.move(120, 400)
            page.mouse.up()
            page.wait_for_timeout(900)
            screen_now = page.evaluate(
                "() => (document.querySelector('main.sim-shell-screen') || {}).getAttribute('data-sim-screen')"
            )
            res['evidence']['after'] = screen_now
            if screen_now != 'finance':
                res = {
                    'ok': False,
                    'problems': [f'الحافة: لم يتم الرجوع (بقي {screen_now})'],
                    'evidence': mid,
                }
        check(results, engine, 'السحب من الحافة (رجوع)', res)
        ctx.close()
        browser.close()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument('--engine', default='both', choices=['chromium', 'webkit', 'both'])
    parser.add_argument('--shots', action='store_true', help='التقاط اللقطات الحرجة')
    parser.add_argument('--keep-dev', action='store_true')
    args = parser.parse_args()

    dev = start_dev()
    results = {}
    try:
        if not wait_ready():
            print('dev server did not come up')
            return 1
        apply_webkit_env()
        engines = ['chromium', 'webkit'] if args.engine == 'both' else [args.engine]
        for engine in engines:
            try:
                run_engine(engine, results, args.shots)
            except Exception as e:  # noqa: BLE001
                results[f'{engine}/ERROR'] = {'ok': False, 'problems': [f'استثناء: {type(e).__name__}: {str(e)[:260]}']}
                print(f'FAIL {engine}/ERROR: {type(e).__name__}: {str(e)[:260]}')
        (OUT / 'report.json').write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding='utf-8')
        bad = [k for k, v in results.items() if not v.get('ok')]
        print()
        print(f'الخلاصة: {len(results) - len(bad)}/{len(results)} سليم' + (f' — الفاشل: {bad}' if bad else ''))
        return 0 if not bad else 2
    finally:
        if not args.keep_dev:
            dev.terminate()
            try:
                dev.wait(timeout=10)
            except Exception:
                dev.kill()


if __name__ == '__main__':
    sys.exit(main())
