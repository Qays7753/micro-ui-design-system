#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 89 — مكوّنات 0.21.0 في المختبر: BeforeAfter
(جدول «بعد الحفظ») وPeriodSwitcher ‏placement="card" (رأس البطاقة) على
المحركين وعرضي 320/360 وخطي 100/200%: بنية الصف (الاسم ثم الآن فالسهم
فالآتي)، القص والإخفاء وshارة تحت الصفر، ورأس البطاقة بسطريه وسهميه
والتالي المعطل بmax."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

server = LocalServer(str(ROOT / "previews" / "ds-lab"))
server.start()

OUT = ROOT / "tool-results"
OUT.mkdir(exist_ok=True)

JS = """() => {
  const bad = [];
  const px = (el) => el ? parseFloat(getComputedStyle(el).height) : null;

  // ── BeforeAfter ──
  const changes = document.querySelector('[data-ds-check="before-after-changes"]');
  const rows = changes ? changes.querySelectorAll('.mds-before-after-row') : [];
  const r1 = rows[0] ?? null;
  const ba = {
    heading: changes ? !!changes.querySelector('.mds-before-after-heading') : false,
    rowCount: rows.length,
    nameFirst: r1 ? !!r1.querySelector('.mds-before-after-name') : false,
    nowMuted: r1 ? !!r1.querySelector('.mds-before-after-now.mds-money') : false,
    arrowHidden: r1 ? !!r1.querySelector('.mds-before-after-arrow[aria-hidden="true"]') : false,
    arrowSize: r1 ? (r1.querySelector('.mds-before-after-arrow')?.getAttribute('width') ?? null) : null,
    afterLg: r1 ? !!r1.querySelector('.mds-before-after-after .mds-money--lg, .mds-before-after-after .mds-money') : false,
    // السهم بين الرقمين (بعد «الآن» وقبل «الآتي») ويليه الآتي
    order: r1 ? (() => {
      const cls = Array.from(r1.querySelector('.mds-before-after-values').children).map((c) => String(c.className && c.className.baseVal !== undefined ? c.className.baseVal : (c.className || '')).split(' ')[0]);
      return cls.join(',');
    })() : null,
    overflow: changes ? (changes.scrollWidth - changes.clientWidth) : null,
  };

  const below = document.querySelector('[data-ds-check="before-after-below"]');
  const baBelow = {
    belowAttr: below ? !!below.querySelector('.mds-before-after-row[data-below]') : false,
    redBelow: below ? !!below.querySelector('.mds-money--below') : false,
    badge: below ? !![...below.querySelectorAll('.mds-status-badge')].find((b) => b.textContent === 'تحت الصفر') : false,
    hint: below ? !![...below.querySelectorAll('.mds-before-after-hint')].find((h) => h.textContent.includes('ربما نسيت')) : false,
  };

  const idle = document.querySelector('[data-ds-check="before-after-idle"]');
  const baIdle = { line: idle ? idle.textContent.includes('لم تغيّر شيئاً بعد.') : false };

  const hidden = document.querySelector('[data-ds-check="before-after-hidden"]');
  const baHidden = {
    bullets: hidden ? (hidden.textContent.match(/••••/g) ?? []).length : 0,
    digits: hidden ? /\d\.\d{3}/.test(hidden.textContent.replace('••••', '')) : true,
  };

  // ── PeriodSwitcher card ──
  const card = document.querySelector('[data-ds-check="period-card-current"]');
  const root = card ? card.querySelector('.mds-period-switcher--card') : null;
  const title = root ? root.querySelector('.mds-period-card-title') : null;
  const sub = root ? root.querySelector('.mds-period-card-sub') : null;
  const ps = {
    root: !!root,
    title: title ? title.textContent : null,
    titleSize: title ? getComputedStyle(title).fontSize : null,
    titleWeight: title ? getComputedStyle(title).fontWeight : null,
    sub: sub ? sub.textContent : null,
    subColor: sub ? getComputedStyle(sub).color : null,
    height: root ? Math.round(px(root) * 100) / 100 : null,
    heightToken: root ? (px(root) <= 48.5 && px(root) >= 47.5 ? '48' : px(root)) : null,
    arrowsAtEnd: root ? (() => {
      const kids = Array.from(root.children).map((c) => String(c.className || c.tagName || ''));
      return kids.join(',');
    })() : null,
    nextDisabled: root ? !!([...root.querySelectorAll('button')].find((b) => (b.getAttribute('aria-label') || '').includes('التالي'))?.disabled) : null,
    jumpBtn: root ? !!root.querySelector('.mds-period-jump') : false,
    sheetBtn: root ? !!root.querySelector('.mds-period-label--button') : false,
    overflow: root ? (root.scrollWidth - root.clientWidth) : null,
  };

  const far = document.querySelector('[data-ds-check="period-card-far"]');
  const rootFar = far ? far.querySelector('.mds-period-switcher--card') : null;
  const psFar = {
    title: rootFar ? rootFar.querySelector('.mds-period-card-title')?.textContent : null,
    sub: rootFar ? rootFar.querySelector('.mds-period-card-sub')?.textContent : null,
  };

  return { ba, baBelow, baIdle, baHidden, ps, psFar };
}"""

results = {}
ok_all = True

def check(engine, vw, scale, r):
    global ok_all
    issues = []
    ba, bab, bai, bah, ps, psf = r['ba'], r['baBelow'], r['baIdle'], r['baHidden'], r['ps'], r['psFar']
    if not ba['heading'] or ba['rowCount'] != 2 or not ba['nameFirst'] or not ba['nowMuted'] or not ba['afterLg']:
        issues.append(f"بنية الصف: {ba}")
    if not ba['arrowHidden'] or ba['arrowSize'] != '16':
        issues.append(f"السهم: {ba['arrowSize']}")
    # العنصر الأول صنفه الأول mds-money (Money يقدم صنفه قبل صنف السياق)
    # والثاني السهم (mds-icon) والثالث عمود الآتي.
    if ba['order'] not in ('mds-money,mds-icon,mds-before-after-after', 'mds-before-after-now,mds-icon,mds-before-after-after', 'mds-money,mds-before-after-arrow,mds-before-after-after'):
        issues.append(f"ترتيب الأعمدة: {ba['order']}")
    if (ba['overflow'] or 0) > 0:
        issues.append(f"فيض أفقي: {ba['overflow']}")
    if not (bab['belowAttr'] and bab['redBelow'] and bab['badge'] and bab['hint']):
        issues.append(f"تحت الصفر: {bab}")
    if not bai['line']:
        issues.append("سطر الخمول غائب")
    if bah['bullets'] != 2 or bah['digits']:
        issues.append(f"الإخفاء: {bah}")
    if not ps['root']:
        issues.append("جذر card غائب")
    else:
        if ps['title'] != 'هذا الأسبوع':
            issues.append(f"العنوان: {ps['title']}")
        if ps['titleSize'] not in ('18px', '36px') or ps['titleWeight'] != '600':
            issues.append(f"درجة العنوان: {ps['titleSize']}/{ps['titleWeight']}")
        if not ps['sub'] or '28/11' not in (ps['sub'] or ''):
            issues.append(f"السطر التحتاني: {ps['sub']}")
        # عند 100%: الأرضية 48 بالضبط؛ عند 200%: الأرضية حد أدنى يكبر
        # مع النص (سطرا الرأس 36+28+فجوة) — لا أرضية قسرية.
        if scale == 100 and ps['heightToken'] != '48':
            issues.append(f"ارتفاع الجذر عند 100%: {ps['height']}")
        if scale == 200 and ps['height'] < 48:
            issues.append(f"ارتفاع الجذر عند 200% تحت الأرضية: {ps['height']}")
        if not ps['nextDisabled']:
            issues.append("التالي غير معطل عند max")
        if ps['jumpBtn'] or ps['sheetBtn']:
            issues.append("زر الحالية أو ورقة الحجم ظاهران في card")
        # الرأس أولاً ثم السهمان (آخر الأزرار — عنصر القارئ المخفي
        # بعدهما ليس زراً).
        parts = ps['arrowsAtEnd'].split(',');
        buttons = [i for i, c in enumerate(parts) if 'button' in c];
        if parts[0] != 'mds-period-card-head' or len(buttons) != 2 or buttons != [1, 2]:
            issues.append(f"السهمان ليسا في النهاية: {ps['arrowsAtEnd']}")
        if (ps['overflow'] or 0) > 0:
            issues.append(f"فيض رأس البطاقة: {ps['overflow']}")
    if psf['title'] != '8 إلى 14/11' or psf['sub'] != 'قبل أسبوعين':
        issues.append(f"الأبعد: {psf}")
    good = not issues
    ok_all = ok_all and good
    results[f"{engine}-{vw}-{scale}"] = {'ok': good, 'issues': issues}
    print(('PASS ' if good else 'FAIL ') + f"{engine} {vw} {scale}%" + (f" — {issues}" if issues else ''))


try:
    for engine in ('chromium', 'webkit'):
        with browser_session(engine) as session:
            for vw, scale in ((360, 100), (320, 100), (360, 200), (320, 200)):
                page = session.page(viewport={'width': vw, 'height': 780}, device_scale_factor=3)
                page.goto(server.url('standalone.html') + '?view=catalog&tools=1', wait_until='load', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                if scale != 100:
                    page.evaluate(f"() => document.documentElement.style.fontSize = '{16 * scale / 100}px'")
                    page.wait_for_timeout(250)
                # اسحب إلى القسمين كي يُرسما (المختبر يرسم عند التقاطع)
                page.evaluate("""() => {
                  const a = document.querySelector('#before-after'); if (a) a.scrollIntoView();
                }""")
                page.wait_for_timeout(150)
                r = page.evaluate(JS)
                check(engine, vw, scale, r)
                page.close()
finally:
    server.stop()

(OUT / 'decision89-components-probe.json').write_text(
    json.dumps({'ok': ok_all, 'results': results}, ensure_ascii=False, indent=1), encoding='utf-8')
print('ALL:', 'PASS' if ok_all else 'FAIL')
