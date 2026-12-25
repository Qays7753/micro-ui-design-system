#!/usr/bin/env python3
"""visual-check.py — قائمة الفحص المقيسة (القسم أ في VISUAL-REVIEW-1.0.md).

يحوّل بنود ف-ت / ف-م / ف-ب / ف-ل / ف-خ / ف-ح إلى فحوص DOM وبكسل على كل
شاشة لكل دور، في الأوضاع الأربعة (360 و320، وخط 100% و200%)، وبالحالات
المتاحة فعلًا في المحاكاة (عادي، ومبالغ مخفية، وفارغ عبر مشروع «حلويات
بيت الريف» الأعزر — حالات التحميل/الخطأ على مستوى الشاشة غير موجودة في
المحاكاة: الحفظ البطيء والخطأ حالتا ورقة عبر SaveState، فيوثَّق غيابهما
لا يُصنع لهما بدل).

«ينتظر المكتبة»: وحدتا المكتبة أ14 (سطح التركيز surface-focus وخط الرسم
role.hero-sparkline) وأ15 (data-ds-check على جذر كل مكوّن) **وصلتا في دمج
هذه الجولة** (أ14 في دمج 1c167927 وأ15 في 620f3544)، فف-ب5 (توقيع الأقسام)
وف-ل2 (سطح التركيز) صارا قياسًا فعليًا لا waiting — سلة الانتظار فارغة.

Usage:
  python ds/sim/tools/visual-check.py <chromium|webkit> [--out FILE]
      [--modes 360f100,320f100,360f200,320f200] [--no-pixels] [--quiet]

الخروج: JSON بالبنية {engine, results:[{mode, role, screen, state,
violations:[{rule, count, detail}], waiting:[...], notes:[...]}], calib}.
"""
from __future__ import annotations

import argparse
import json
import math
import os
import re
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent.parent  # repo root (ds/sim/tools/←)
TOKENS_CSS = ROOT / "ds" / "src" / "tokens" / "tokens.css"
DEFAULT_URL = "http://127.0.0.1:5077/micro-ui-design-system/"


def _sim_data_version():
    """إصدار بيانات المحاكاة (مفتاح التخزين micro-sim:vN) — يُقرأ من مصدر
    المحاكاة نفسه (DATA_VERSION في storage.ts) لا يُكتب حرفياً هنا: بذرة
    الحقن كانت تكتب 'micro-sim:v2' فصارت بعد القرار 75ج (قفزة الإصدار
    2←3) قبراً صامتاً — الكتابة تذهب إلى مفتاح لم يعد يقرؤه التطبيق فيبقى
    خط الجذر 100% في كل جولة «بخط 200%» مزعومة. القراءة الديناميكية من
    المصدر تجعل البذرة تنجو من قفزة الإصدار القادمة بلا تعديل هنا."""
    try:
        src = ROOT / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
        if m:
            return int(m.group(1))
    except Exception:
        pass
    return 2  # آخر إصدار معروف (السلوك القديم) إن غاب المصدر

VIEW = {"width": 360, "height": 780}

MODES = {
    "360f100": {"width": 360, "height": 780, "fontScale": 100},
    "320f100": {"width": 320, "height": 780, "fontScale": 100},
    "360f200": {"width": 360, "height": 780, "fontScale": 200},
    "320f200": {"width": 320, "height": 780, "fontScale": 200},
}

# الأدوار وشاشاتها وطرق التنقل (لمس حقيقي — لا حقن حالة).
ROLE_ROWS = {
    "owner": "ورشة الياسمين للخياطة",
    "driver": "عمر الزعبي",
    "supplier": "مخبز الأصيل للجملة",
    "reviewer": "مراجعة المنصة",
    "guest": "بلا حساب",
}
SCREENS = {
    "owner": [
        ("today", None),
        ("finance", [("tab", "المالية")]),
        ("orders", [("tab", "الطلبات")]),
        ("delivery", [("tab", "التوصيل")]),
        ("market", [("tab", "السوق")]),
        # الأخيرة: شاشة الحركات بلا شريط تبويب — لا رجوع منها في المشي
        ("movements", [("tab", "المالية"), ("seeAll", "الحركات")]),
    ],
    "driver": [("myJobs", None)],
    "supplier": [("myListings", None)],
    "reviewer": [("review", None), ("reports", [("tab", "البلاغات")]), ("drivers", [("tab", "السائقون")])],
    "guest": [("market", None)],
}
# الشاشات المحورية (ف-ب4 وف-ل3 تسري عليها).
PIVOTAL = {"today", "finance", "orders", "delivery", "review", "myListings", "myJobs", "market"}


def parse_tokens(css_text: str) -> dict:
    """يسحب القيم من tokens.css إلى قاموس: var-name → قيمة نصية."""
    out = {}
    for m in re.finditer(r"(--mds-[a-z0-9-]+)\s*:\s*([^;]+);", css_text):
        out[m.group(1)] = m.group(2).strip()
    return out


def num(v: str | None) -> float | None:
    if v is None:
        return None
    m = re.match(r"(-?[\d.]+)px", v)
    return float(m.group(1)) if m else None


def px(v: str | None, tokens: dict, depth=0) -> float | None:
    """يحل var() أو rem/em إلى بكسل (الجذر 16px)."""
    if v is None or depth > 4:
        return None
    v = v.strip()
    m = re.match(r"^(-?[\d.]+)px$", v)
    if m:
        return float(m.group(1))
    m = re.match(r"^(-?[\d.]+)r?em$", v)
    if m:
        return float(m.group(1)) * 16
    m = re.match(r"^var\((--[\w-]+)\)$", v)
    if m:
        return px(tokens.get(m.group(1)), tokens, depth + 1)
    m = re.match(r"^calc\((.*)\)$", v)
    if m:
        expr = m.group(1)
        expr = re.sub(r"var\(--[\w-]+\)", lambda mo: str(px(mo.group(0), tokens, depth + 1) or 0), expr)
        expr = re.sub(r"(-?[\d.]+)r?em", lambda mo: str(float(mo.group(1)) * 16), expr)
        try:
            return float(eval(expr))  # noqa: S307 — تعبير مقيس محصور
        except Exception:
            return None
    return None


def hex_to_rgb(h: str) -> tuple[int, int, int] | None:
    h = h.strip()
    if not h.startswith("#"):
        return None
    h = h[1:]
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) == 8:
        h = h[:6]
    if len(h) != 6:
        return None
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def rgb_to_hue(r: int, g: int, b: int) -> float:
    mx, mn = max(r, g, b), min(r, g, b)
    d = mx - mn
    if d == 0:
        return 0.0
    if mx == r:
        h = (60 * ((g - b) / d)) % 360
    elif mx == g:
        h = 60 * ((b - r) / d) + 120
    else:
        h = 60 * ((r - g) / d) + 240
    return h


def luminance(rgbo) -> float:
    def ch(c):
        c = c / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = rgbo
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def contrast(c1, c2) -> float:
    l1, l2 = luminance(c1), luminance(c2)
    if l1 < l2:
        l1, l2 = l2, l1
    return (l1 + 0.05) / (l2 + 0.05)


# ─────────────────────────── JS probe ───────────────────────────

PROBE = r"""
(cfg) => {
  const $ = (s, r=document) => Array.from((r||document).querySelectorAll(s));
  const T = cfg.tokens;
  const px = (v) => parseFloat(v) || 0;
  // خارج قياس المراجعة: أدوات المحاكاة (الشريط واللوحة والمهام) ولوحة ما الجديد
  const isTool = (el) => !!(el.closest && el.closest('[data-sim-bar], .sim-panel, .sim-tasks-sheet, .sim-whatsnew-sheet'));
  const vw = document.documentElement.clientWidth;
  const vh = document.documentElement.clientHeight;
  const screenBody = document.querySelector('[data-sim-screen-body]');
  const screenKey = screenBody ? screenBody.getAttribute('data-sim-screen-body') : null;
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - vh;

  // ── الأقسام ──
  // توقيع القسم (ف-ب5): أسماء مكوّنات أبنائه الحاملين data-ds-check طبقةً
  // طبقة — الطبقة الأولى التي تحمل غير الأغلفة (surface/well/section)
  // هي المحتوى المُركّب، بأسماء ترتيب DOM حتى ستة أسماء — فتنوع الأقسام
  // يُقاس من مضمونها لا من أغلفتها.
  const sigOf = (sec) => {
    let parents = [sec];
    for (let depth = 0; depth < 3; depth++) {
      const names = [];
      const next = [];
      for (const p of parents) {
        for (const ch of Array.from(p.children)) {
          const nm = ch.getAttribute && ch.getAttribute('data-ds-check');
          if (nm) names.push(nm);
          next.push(ch);
        }
      }
      if (names.length && names.some(nm => nm !== 'surface' && nm !== 'well' && nm !== 'section'))
        return names.slice(0, 6).join('+');
      parents = next;
    }
    return 'empty';
  };
  const sections = $('.mds-section').map(sec => {
    const r = sec.getBoundingClientRect();
    const title = sec.querySelector('.mds-section-title');
    const count = sec.querySelector('.mds-section-count');
    const cr = title ? title.getBoundingClientRect() : null;
    const countEl = count ? count : null;
    const countBg = countEl ? getComputedStyle(countEl).backgroundColor : null;
    const badge = sec.querySelector('.mds-status-badge');
    return {
      kind: sec.getAttribute('data-section-kind'),
      primary: sec.hasAttribute('data-primary'),
      label: title ? title.textContent.trim() : '',
      titleText: title ? title.textContent.trim() : '',
      titleTop: cr ? cr.top : null, titleRight: cr ? cr.right : null,
      top: r.top, bottom: r.bottom, left: r.left, right: r.right,
      countBg, countText: countEl ? countEl.textContent.trim() : null,
      hasBadge: !!badge,
      signature: sigOf(sec),
      rows: $('.mds-object-row,.mds-balance-row,.mds-fund-card,.mds-order-row', sec).length,
      lastChildBottom: (() => { const k = sec.lastElementChild; return k ? k.getBoundingClientRect().bottom : r.bottom; })(),
    };
  });

  // ── نصوص (للخط والألوان والأرقام) ──
  const textEls = $('body *').filter(el => {
    if (!(el instanceof HTMLElement) || isTool(el)) return false;
    // ف-خ2 (جولة الدمج 06/12/2026 — تصحيح قياس مثبت): حرف EntityMark
    // الافتتاحي رسمة العلامة لا مستوى نص في الشاشة — أحجامه من رموز
    // entity-initial خاصة بالعلامة (23.1(3) «في المكوّن الواحد» تسري
    // عليها كمكوّن) — استثناؤه أنزل شاشة المحور من 7 مقاسات إلى 6
    // بالضبط (القياس المثبت في جولة الدمج). ف-خ1 ما زالت تتحقق من كل
    // نص، وف-خ2 يعد مستويات النص القابلة للقراءة.
    if (el.closest('.mds-entity-mark')) return false;
    const hasText = Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim().length > 0);
    if (!hasText) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && getComputedStyle(el).visibility !== 'hidden';
  }).slice(0, 600).map(el => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const comp = (function(){ let n = el; while (n && n !== document.body) {
      if (n.getAttribute && n.getAttribute('data-ds-check')) return n.getAttribute('data-ds-check');
      const cl = (n.className && typeof n.className === 'string') ? n.className : '';
      const m = cl.match(/mds-([a-z-]+)/);
      if (m) return m[1]; n = n.parentElement; } return null; })();
    return {
      text: (el.textContent || '').trim().slice(0, 60),
      size: px(cs.fontSize), weight: cs.fontWeight, line: px(cs.lineHeight),
      family: cs.fontFamily, color: cs.color, align: cs.textAlign,
      fvn: cs.fontVariantNumeric, mono: /mono/i.test(cs.fontFamily), eo: cs.textOverflow,
      top: r.top, bottom: r.bottom, left: r.left, right: r.right,
      scrollW: el.scrollWidth, clientW: el.clientWidth,
      cls: (typeof el.className === 'string' ? el.className : '').slice(0, 80),
      comp,
    };
  });

  // ── الصفوف للتكرار والأصفار ──
  const rowSel = '.mds-object-row,.mds-balance-row,.mds-transfer-row,.mds-movement-row,.mds-fund-card,.mds-order-row,.mds-debt-card';
  const rows = $(rowSel).map(el => {
    const sec = el.closest('.mds-section');
    const money = el.querySelector('.mds-money, .mds-amount, [class*="money"]');
    const badge = el.querySelector('.mds-status-badge');
    const label = el.querySelector('.mds-object-row__label, .mds-balance-row__label, [class*="__label"], [class*="label"]');
    return {
      sectionKind: sec ? sec.getAttribute('data-section-kind') : null,
      sectionLabel: sec ? (sec.querySelector('.mds-section-title')||{}).textContent?.trim() ?? '' : '',
      label: label ? label.textContent.trim() : (el.textContent||'').trim().slice(0,40),
      money: money ? money.textContent.trim() : null,
      badge: badge ? {tone: badge.className.match(/mds-status-badge--(\w+)/)?.[1] ?? null, label: badge.textContent.trim()} : null,
    };
  });

  // ── الأزرار والشارات والبلاطات ──
  const buttons = $('.mds-button').map(b => ({
    variant: (b.className.match(/mds-button--(\w+)/)||[])[1] || 'default',
    label: (b.textContent||'').trim().slice(0,40),
  }));
  const badges = $('.mds-status-badge').map(b => ({
    tone: (b.className.match(/mds-status-badge--(\w+)/)||[])[1] || null,
    label: (b.textContent||'').trim().slice(0,40),
    bg: getComputedStyle(b).backgroundColor,
  }));

  // ── الألوان المميزة ──
  const colorEq = (a, b) => {
    const pa = a.match(/[\d.]+/g), pb = b.match(/[\d.]+/g);
    if (!pa || !pb) return false;
    return pa.slice(0,3).every((v,i) => Math.abs(parseFloat(v)-parseFloat(pb[i])) < 2.5);
  };
  const scanColors = (want) => {
    const out = [];
    $('body *').forEach(el => {
      if (!(el instanceof HTMLElement) || isTool(el) || out.length > 40) return;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const cs = getComputedStyle(el);
      if (colorEq(cs.backgroundColor, want)) {
        out.push({tag: el.tagName, cls: (typeof el.className==='string'?el.className:'').slice(0,60),
                  kind: 'bg', secKind: el.closest('.mds-section')?.getAttribute('data-section-kind') ?? null, top: el.getBoundingClientRect().top});
      } else if ((colorEq(cs.color, want) || colorEq(cs.borderTopColor, want) || colorEq(cs.stroke, want) || colorEq(cs.fill, want))
                 && el.getBoundingClientRect().width > 0) {
        out.push({tag: el.tagName, cls: (typeof el.className==='string'?el.className:'').slice(0,60),
                  kind: /stroke|fill/.test(cs.stroke + cs.fill) ? 'paint' : (colorEq(cs.color, want) ? 'text' : 'border'),
                  secKind: el.closest('.mds-section')?.getAttribute('data-section-kind') ?? null, top: el.getBoundingClientRect().top});
      }
    });
    return out;
  };
  const anchorEls = scanColors(T.brandAnchor);
  const signalEls = scanColors(T.brandSignal);
  const focusEls = scanColors(T.surfaceFocus);
  const statusBgs = (T.statusBgs||[]).flatMap(w => scanColors(w).map(e => ({...e, want: w})));

  // ── أهداف اللمس: منطقة اللمس الفعلية (قرار المالك 2026-12-06) — الحكم
  //    بالمنطقة التي تستقبل اللمس لا بالحجم المرسوم: المكوّن الذي يوسّع
  //    منطقته إلى touch-min ناجح، وما دونها عيب مكوّن يُسجَّل لصاحبه بالقياس.
  //    القياس: صندوق العنصر، وإن كان دونه فيُحدّ مدى المنطقة المستقبِلة
  //    للنقر بـelementFromPoint في الاتجاهات الأربع من مركزه (يلتقط التوسيع
  //    بعنصر زائف أو حشوة غير مرئية كما يلتقط الصندوق الممتد). ──
  const touchMin = cfg.touchMin;
  const hitContains = (el, node) => !!node && (node === el || (el.contains && el.contains(node)));
  function hitExtent(el, r) {
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const walk = (dx, dy) => {
      let far = 0;
      for (let s = 2; s <= 40; s += 2) {
        const x = cx + dx * s, y = cy + dy * s;
        if (x < 0 || y < 0 || x > vw || y > vh) break;
        if (!hitContains(el, document.elementFromPoint(x, y))) break;
        far = s;
      }
      return far;
    };
    const L = walk(-1, 0), R = walk(1, 0), T = walk(0, -1), B = walk(0, 1);
    return {w: r.width + L + R, h: r.height + T + B};
  }
  const tapEls = $('button, a, [role="button"], input[type="checkbox"], .mds-chip, .mds-tab').filter(el => !isTool(el)).map(el => {
    const r = el.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0)) return null;
    let hit = {w: r.width, h: r.height};
    if (Math.min(r.width, r.height) < touchMin - 0.5) {
      try { hit = hitExtent(el, r); } catch (e) {}
    }
    return {w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
            hitW: Math.round(hit.w * 10) / 10, hitH: Math.round(hit.h * 10) / 10,
            label: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0,30),
            cls: (typeof el.className === 'string' ? el.className.split(' ')[0] : '') || null,
            visible: true};
  }).filter(t => t);

  // ── Money وbdi والأرقام ──
  const moneyEls = $('.mds-money').filter(el => !isTool(el)).map(el => {
    const r = el.getBoundingClientRect();
    return {bdi: !!el.querySelector('bdi[dir="ltr"]'),
            text: el.textContent.trim().slice(0,30), cut: r.right > vw + 0.5 || r.left < -0.5};
  });
  // ف-ح4 (الموجز §8): «الأرقام: 0 إلى 9 الغربية فقط، في كل مكان» — حروف
  // U+0660–U+0669 مخالفة (حد البند 0)، والتواريخ الكاملة DD/MM/YYYY.
  const arabicSamples = textEls.filter(t => /[\u0660-\u0669]/.test(t.text)).slice(0, 12).map(t => ({t: t.text.slice(0, 40), cls: t.cls.slice(0, 40)}));
  const dates = (function(){
    const all = $('body *').filter(el => el instanceof HTMLElement && !isTool(el) && el.children.length === 0)
      .map(el => (el.textContent||'')).join('');
    return {western: (all.match(/\b[0-9]{1,2}\/[0-9]{1,2}\/[0-9]{4}\b/g) || []).slice(0,10)};
  })();

  // ── الفيض (200% و320) ──
  const textOverflows = textEls.filter(t => t.scrollW > t.clientW + 1 && t.clientW > 0)
    .map(t => ({cls: t.cls, comp: t.comp, scrollW: t.scrollW, clientW: t.clientW, eo: t.eo, text: t.text})).slice(0, 20);
  const pageScrollW = document.documentElement.scrollWidth;
  const bodyScrollW = document.body.scrollWidth;

  // تقاطع صناديق النصوص (أزواج الأوراق النصية المتقاطعة أفقيًا ورأسيًا)
  let textBoxPairs = [];
  try {
    const leaves = textEls.filter(t => (t.bottom - t.top) > 4 && (t.right - t.left) > 4);
    for (let i = 0; i < leaves.length && textBoxPairs.length < 30; i++) {
      for (let j = i + 1; j < leaves.length && textBoxPairs.length < 30; j++) {
        const a = leaves[i], b = leaves[j];
        const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ox > 2 && oy > 2) {
          const contains = (x, y) => x.left <= y.left + 1 && x.right >= y.right - 1 && x.top <= y.top + 1 && x.bottom >= y.bottom - 1;
          if (contains(a, b) || contains(b, a)) continue;
          textBoxPairs.push({a: a.cls.slice(0,40), b: b.cls.slice(0,40), ox: Math.round(ox), oy: Math.round(oy)});
        }
      }
    }
  } catch (e) {}

  // ── فجوات الأشقاء في عمود الشاشة ──
  const body = document.querySelector('.sim-screen__body') || document.body;
  const sibs = Array.from(body.children).filter(el => {
    const r = el.getBoundingClientRect();
    return r.height > 0 && (typeof el.className === 'string' ? !/sim-bar|sim-panel/.test(el.className) : true);
  });
  const gaps = [];
  for (let i = 0; i < sibs.length - 1; i++) {
    const a = sibs[i].getBoundingClientRect(), b = sibs[i+1].getBoundingClientRect();
    if (b.top >= a.bottom - 1) gaps.push({gap: Math.round((b.top - a.bottom) * 10) / 10,
      between: [(typeof sibs[i].className==='string'?sibs[i].className.split(' ')[0]:''), (typeof sibs[i+1].className==='string'?sibs[i+1].className.split(' ')[0]:'')]});
  }

  // ── من يلامس الحافة (ف-م6 كما كُتب: «بُعد كل Surface وكل عنوان قسم عن
  //    حافتي الشاشة... لا شيء يلامس الحافة إلا الأشرطة والقوائم الأفقية
  //    أثناء التمرير») — نطاق البند الأسطح وعناوين الأقسام، لا هيكل
  //    التطبيق (sim-app والخلفيات والأشرطة) التي يسمح لها البند بذلك. ──
  const edgeTouchers = $('.mds-surface, .mds-section-title').filter(el => {
    if (!(el instanceof HTMLElement) || isTool(el)) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return false;
    const nearL = Math.abs(r.left) < 2, nearR = Math.abs(r.right - vw) < 2;
    const inScroll = !!el.closest('.sim-hscroll, .mds-filter-chips');
    return (nearL || nearR) && !inScroll && !el.closest('.mds-sheet');
  }).slice(0, 14).map(el => ({cls: (typeof el.className==='string'?el.className:'').slice(0,60),
                            tag: el.tagName, w: Math.round(el.getBoundingClientRect().width)}));

  // ── بطاقات بلا سطح (ف-ب7) ──
  const cards = $('.mds-object-card, .mds-quote-card, .mds-order-card, .mds-debt-card').map(el => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {cls: el.className.slice(0,60), bg: cs.backgroundColor, border: cs.borderTopWidth + ' ' + cs.borderTopColor,
            transparent: /rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor), w: r.width};
  });

  // أسطح فيها صف واحد (ف-ب1)
  const loneRows = $('.mds-surface').filter(s => {
    const rowsIn = $(rowSel, s);
    return rowsIn.length === 1;
  }).length;

  // بقايا الأصفار/المكتمل في أقسام البيانات (ف-ب6)
  const zeroDoneRows = rows.filter(rw => {
    if (rw.sectionKind !== 'data') return false;
    const m = rw.money ? rw.money.match(/[0-9]+/g) : null;
    const zero = m && m.length && m.every(x => /^0+$/.test(x));
    const done = rw.badge && /(مكتمل|سُدّد|سدد)/.test(rw.badge.label);
    return (zero || done);
  }).map(rw => ({label: rw.label, money: rw.money, badge: rw.badge?.label ?? null}));

  return {
    screenKey, scrollY, maxScroll, vw, vh,
    pageScrollW, bodyScrollW, textOverflows, textBoxPairs,
    sections, rows, buttons, badges,
    anchorEls, signalEls, focusEls, statusBgs,
    touch: {min: touchMin, violations: tapEls.filter(t => t.hitW < touchMin - 0.5 || t.hitH < touchMin - 0.5).slice(0, 15)},
    moneyEls, arabicSamples, dates,
    gaps, edgeTouchers, cards, loneRows, zeroDoneRows,
    texts: textEls,
  };
}
"""


# ─────────────────────────── Walker ───────────────────────────


class Checker:
    def __init__(self, engine: str, url: str, tokens: dict, do_pixels: bool):
        self.engine = engine
        self.url = url
        self.tokens = tokens
        self.do_pixels = do_pixels
        self.results: list[dict] = []
        self.calib = {}
        from playwright.sync_api import sync_playwright
        self.pw = sync_playwright().start()
        bt = self.pw.chromium if engine == "chromium" else self.pw.webkit
        self.browser = bt.launch(**({"args": ["--force-device-scale-factor=2"]} if engine == "chromium" else {}))
        self._errors: list[str] = []

    def close(self):
        self.browser.close()
        self.pw.stop()

    def cfg(self) -> dict:
        t = self.tokens
        return {
            "tokens": {
                "brandAnchor": t.get("--mds-color-brand-anchor", "#0E3E46"),
                "brandSignal": t.get("--mds-color-brand-signal", "#D97757"),
                "surfaceFocus": t.get("--mds-color-brand-selected-bg", "#E6EFF1"),
                "statusBgs": [v for k, v in t.items() if re.match(r"--mds-status-\w+-bg$", k)],
            },
            "touchMin": num(t.get("--mds-size-touch-min")) or 48,
        }

    def new_page(self, mode: dict, state: str):
        ctx = self.browser.new_context(
            viewport={"width": mode["width"], "height": mode["height"]},
            has_touch=True, is_mobile=True, device_scale_factor=2, locale="ar",
        )
        page = ctx.new_page()
        page.on("pageerror", lambda e: self._errors.append(str(e)[:120]))
        # بذرة الحالة (خط 200% والمبالغ المخفية) قبل أي سكربت تطبيق: حقن
        # سطر في مستند الدخول نفسه عبر اعتراض الشبكة — كتابة init-script
        # المعزولة لا تصل مخزن الصفحة (ثُبت بالمِسبار)، والكتابة على الصفحة
        # الحية تُسحق بسباق مع saveState (ثُبت على WebKit). الحقن يسبق
        # إقلاع التطبيق فلا سباق أصلًا.
        _ver = _sim_data_version()
        snap = {"version": _ver, "state": {"identity": {"fontScale": mode["fontScale"]}, "amountsHidden": state == "hidden"}}
        boot = "try{window.localStorage.setItem('micro-sim:v" + str(_ver) + "',JSON.stringify(" + json.dumps(snap) + "))}catch(e){}"

        # المستند الأساس يُجلب قبل تعليم المسار لا داخله: الخادم أحادي
        # الخيط وطلب اعتراضٍ معلّق يمسكه فيغرق جلبٌ داخلي (قيس الطريق المسدود
        # على WebKit). فتلبية الطلب بالنسخة المحقونة بلا أي اتصال إضافي.
        base_html = None
        try:
            import urllib.request
            base_html = urllib.request.urlopen(self.url, timeout=10).read().decode("utf-8")
        except Exception:
            base_html = None

        def _inject(route):
            try:
                if base_html and "<head>" in base_html:
                    route.fulfill(
                        status=200,
                        content_type="text/html; charset=utf-8",
                        body=base_html.replace("<head>", "<head><script>" + boot + "</script>", 1),
                    )
                    return
            except Exception:
                pass
            try:
                route.continue_()
            except Exception:
                pass

        page.route(self.url, _inject)
        page.goto(self.url, wait_until="load")
        page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
        return ctx, page

    def enter_role(self, page, role: str):
        row = ROLE_ROWS[role]
        self.real_tap(page, page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{row}")').first)
        # بعض الأدوار (الزائر) بلا شريط سياق — يكفي أن تُرسم شاشة الجسم
        page.wait_for_selector('[data-sim-screen-body], .mds-context-bar', timeout=8000)
        page.wait_for_timeout(400)

    def real_tap(self, page, locator):
        """لمس حقيقي للمحدد: tap الآلي أولًا، وإن احتجب الهدف بمحدَّدية
        playright (يفشل فحص الاعتراض عند 200% مع أن اللمس الخام يصل —
        قياس المِسبار) فالنقطة من الصندوق بلمس خام touchscreen."""
        loc = locator
        try:
            loc.tap(timeout=8000)
            return True
        except Exception:
            pass
        try:
            box = loc.bounding_box()
            if box:
                page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
                return True
        except Exception:
            pass
        return False

    def navigate(self, page, role: str, nav):
        if not nav:
            return
        for kind, label in nav:
            if kind == "tab":
                self.real_tap(page, page.locator(f'.mds-tab-bar .mds-tab:has-text("{label}")').first)
                page.wait_for_timeout(500)
            elif kind == "seeAll":
                self.real_tap(page, page.locator(f'.mds-section:has(.mds-section-title:has-text("{label}")) .mds-section-see-all').first)
                page.wait_for_timeout(600)

    def probe(self, page, cfg) -> dict:
        try:
            page.wait_for_timeout(350)
            return page.evaluate(PROBE, cfg)
        except Exception as e:
            return {"error": str(e)[:200]}

    def pixels(self, page) -> dict:
        import tempfile
        # الحالة المستقرة لا العابرة: طبقة الوصول (ح32 SymbolArrival) تطير
        # أمام أول شاشة عند أول إقلاع (~1000ms) فلقطة أثناءها تُدخل بكسلات
        # رمز البترول العابرة في نسبة ف-ل3/ف-ل6 — ثُبت بالمِسبار: بلا انتظار
        # 1.6% على المحركين، وبانتظار انتهائها تعود النسبة للحالة المستقرة
        # (والفارق بين المحركين في «قبل» كان توقيت اللقطة داخل مدة الطيران).
        try:
            page.wait_for_selector("[data-sim-arrival]", state="detached", timeout=4000)
        except Exception:
            pass
        f = tempfile.NamedTemporaryFile(suffix=".png", delete=False)
        f.close()
        page.screenshot(path=f.name)
        try:
            from PIL import Image
            im = Image.open(f.name).convert("RGB")
            w, h = im.size
            data = im.getdata()
            total = len(data)
            colored = 0
            colored_out = 0
            for (r, g, b) in data:
                mx, mn = max(r, g, b), min(r, g, b)
                if (mx - mn) / 255 >= 0.08:
                    colored += 1
                    hue = rgb_to_hue(r, g, b)
                    if not (175 <= hue <= 205):
                        colored_out += 1
            os.unlink(f.name)
            return {"w": w, "h": h, "coloredRatio": colored / total, "outRatio": colored_out / total}
        finally:
            if os.path.exists(f.name):
                os.unlink(f.name)


def evaluate(d: dict, mode_name: str, mode: dict, role: str, screen: str, state: str, tokens: dict, pixel: dict | None) -> dict:
    """يقيّم بنود القسم أ على قياسات الصفحة الواحدة."""
    v: list[dict] = []  # مخالفات
    w: list[str] = []   # ينتظر المكتبة
    notes: list[str] = []
    if "error" in d:
        return {"mode": mode_name, "role": role, "screen": screen, "state": state,
                "violations": [{"rule": "أداة", "count": 1, "detail": d["error"]}], "waiting": [], "notes": []}

    T = tokens
    n_section_to_section = px(T.get("--mds-layout-section-to-section"), T) or 32
    n_margin = px(T.get("--mds-layout-screen-margin-phone"), T) or 16
    vw = d["vw"]

    sections = d["sections"]
    pivotal = screen in PIVOTAL

    # ── ف-ت4 ترتيب الأقسام بالحالة ──
    kinds = [s["kind"] for s in sections if s.get("kind")]
    rank = {"now": 0, "needs-you": 1, "data": 2, "history": 3}
    seq = [rank[k] for k in kinds if k in rank]
    if seq != sorted(seq):
        bad = [k for k, r in zip(kinds, seq)]
        v.append({"rule": "ف-ت4", "count": 1, "detail": f"الترتيب خارج الرُتبة: {kinds}"})
    needs_after_data = any(
        (kinds[i] in ("data", "history") and "needs-you" in kinds[:i]) or
        (kinds[i] == "needs-you" and any(rank.get(x, 0) >= 2 for x in kinds[:i]))
        for i in range(len(kinds))
    )

    # ── ف-ب4 حد الأقسام ──
    if pivotal and len(sections) > 6:
        v.append({"rule": "ف-ب4", "count": len(sections), "detail": f"{len(sections)} أقسام > 6"})

    # ── ف-ت6 العدد ليس شارة ولا مبلغ داخل شارة/عنوان ──
    for s in sections:
        cb = s.get("countBg")
        if cb and "rgba(0, 0, 0, 0)" not in cb and "transparent" not in cb and s.get("kind") != "needs-you":
            v.append({"rule": "ف-ت6", "count": 1, "detail": f"عدد بخلفية ملوّنة خارج «يحتاجك»: {s['label']}"})
        tt = s.get("titleText") or ""
        # عناوين التواريخ (شاشة الحركات) أرقامها ليست مبالغ
        is_date_title = bool(re.search(r"[0-9]{1,4}\s*[/\u2013-]\s*[0-9]{1,4}", tt))
        if re.search(r"[0-9]", tt) and not is_date_title:
            v.append({"rule": "ف-ت6", "count": 1, "detail": f"مبلغ داخل عنوان القسم: {tt[:30]}"})

    # ── ف-ت7 زر أساسي واحد ──
    primaries = [b for b in d["buttons"] if b["variant"] == "primary"]
    if len(primaries) > 1:
        v.append({"rule": "ف-ت7", "count": len(primaries), "detail": f"{len(primaries)} زر أساسي"})

    # ── ف-ت5 التكرار بين الأقسام ──
    seen: dict[tuple, str] = {}
    dupes = 0
    for rw in d["rows"]:
        if rw["sectionKind"] in (None, "summary", "history"):
            continue
        key = (rw["label"], rw["money"])
        if key in seen and seen[key] != rw["sectionLabel"]:
            dupes += 1
        else:
            seen[key] = rw["sectionLabel"]
    if dupes:
        v.append({"rule": "ف-ت5", "count": dupes, "detail": "صفوف متكررة بين قسمين"})

    # ── ف-ب1 صف وحيد في سطح ──
    if d["loneRows"]:
        v.append({"rule": "ف-ب1", "count": d["loneRows"], "detail": "سطح فيه صف واحد قابل للضغط"})

    # ── ف-ب3 حد الصفوف في السطح ──
    max_items = 5
    qv = T.get("--mds-quality-max-overview-items")
    if qv:
        max_items = int(re.match(r"\d+", qv).group(0))
    over_rows = 0
    # شاشات القوائم (و-2) ليست نظرة عامة — بند ف-ب3 يخص الشاشات المحورية
    LIST_SCREENS = {"movements", "orders", "myJobs", "reports", "drivers", "market"}
    # القياس عبر أعداد صفوف كل قسم (تقريب Surface = القسم الواحد في المحاكاة)
    for s in sections:
        if s["rows"] > max_items and s["kind"] in ("data", "needs-you", "now") and screen not in LIST_SCREENS:
            over_rows += 1
    if over_rows:
        v.append({"rule": "ف-ب3", "count": over_rows, "detail": f"أقسام فوق {max_items} صفًا"})

    # ── ف-ب6 الصفري والمكتمل خارج النظرة العامة ──
    if pivotal and d["zeroDoneRows"]:
        v.append({"rule": "ف-ب6", "count": len(d["zeroDoneRows"]), "detail": str(d["zeroDoneRows"])[:120]})

    # ── ف-ب7 كل بطاقة لها سطح ──
    naked = [c for c in d["cards"] if c["transparent"] and c["w"] > 60]
    if naked:
        v.append({"rule": "ف-ب7", "count": len(naked), "detail": f"بطاقات بلا سطح: {[c['cls'][:30] for c in naked]}"[:120]})

    # ── ف-ل1 ──
    anchor_surfaces = [e for e in d["anchorEls"] if e["kind"] == "bg" and "button" not in e["cls"] and "mds-button" not in e["cls"]]
    anchor_btns = [e for e in d["anchorEls"] if e["kind"] == "bg" and "mds-button" in e["cls"]]
    if len(anchor_surfaces) > 1:
        v.append({"rule": "ف-ل1", "count": len(anchor_surfaces), "detail": "أسطح brand-anchor فوق الحد"})
    if len(anchor_btns) > 1:
        v.append({"rule": "ف-ل1", "count": len(anchor_btns), "detail": "أزرار أساسية فوق الحد"})

    # ── ف-ل2 سطح التركيز (أ14 وصلت — قياس فعلي) ──
    if d["focusEls"]:
        allowed_kinds = {"needs-you", "now"}
        bad_focus = [e for e in d["focusEls"] if e.get("secKind") not in allowed_kinds]
        if len(d["focusEls"]) > 1 or bad_focus:
            v.append({"rule": "ف-ل2", "count": len(d["focusEls"]), "detail": "سطح تركيز فوق واحد أو خارج قسم now/needs-you"})

    # ── ف-ل3 لا شاشة محورية بلا لون ──
    hero_or_needs = bool(d["anchorEls"]) or any(s["kind"] == "needs-you" for s in sections)
    if pivotal and hero_or_needs and pixel is not None:
        if pixel["coloredRatio"] < 0.005:
            v.append({"rule": "ف-ل3", "count": 1, "detail": "لا سطح ملوّن في أول شاشة"})

    # ── ف-ل4 التراكوتا للعلامة فقط ──
    allowed_signal = lambda e: (
        "mds-symbol" in e["cls"] or "logo" in e["cls"].lower()
        or "chart" in e["cls"].lower() or "spark" in e["cls"].lower()
        or "week" in e["cls"].lower() or "delta" in e["cls"].lower()
        or "draft" in e["cls"].lower() or "ring" in e["cls"].lower()
        or "now-line" in e["cls"].lower() or "endpoint" in e["cls"].lower()
        or "voice" in e["cls"].lower()
    )
    sig_bad = [e for e in d["signalEls"] if not allowed_signal(e)]
    if sig_bad:
        v.append({"rule": "ف-ل4", "count": len(sig_bad), "detail": "; ".join(f"{e['kind']}:{e['cls'][:30]}" for e in sig_bad[:3])})

    # ── ف-ل5 ألوان الحالات ──
    outside = [e for e in d["statusBgs"] if "mds-status-badge" not in e["cls"]]
    if outside:
        v.append({"rule": "ف-ل5", "count": len(outside), "detail": f"خلفية حالة خارج شارة: {outside[0]['cls'][:40]}"})
    max_badges = 6
    qb = T.get("--mds-quality-max-badges-per-screen")
    if qb:
        max_badges = int(re.match(r"\d+", qb).group(0))
    if len(d["badges"]) > max_badges:
        v.append({"rule": "ف-ل5", "count": len(d["badges"]), "detail": f"{len(d['badges'])} شارة > {max_badges}"})

    # ── ف-م1 المسافة بين قسمين ──
    sec_gap_bad = []
    for g in d["gaps"]:
        a, b = g["between"]
        if a.startswith("mds-section") or b.startswith("mds-section"):
            if a.startswith("mds-section") and b.startswith("mds-section"):
                if abs(g["gap"] - n_section_to_section) > 0.5:
                    sec_gap_bad.append(g["gap"])
    if sec_gap_bad:
        v.append({"rule": "ف-م1", "count": len(sec_gap_bad), "detail": f"فجوات أقسام {sorted(set(sec_gap_bad))} ≠ {n_section_to_section}"})

    # ── ف-م4 القيم من المقياس ──
    scale = sorted({px(val, T) for k, val in T.items() if re.match(r"--mds-space-\d+$", k) and px(val, T)})
    if scale:
        off = [g["gap"] for g in d["gaps"] if g["gap"] > 0 and not any(abs(g["gap"] - s) <= 0.5 for s in scale)]
        if off:
            v.append({"rule": "ف-م4", "count": len(off), "detail": f"فجوات خارج مقياس المسافات: {sorted(set(off))[:8]}"})

    # ── ف-م6 الهامش ──
    if d.get("edgeTouchers"):
        det = "; ".join(f"{e['tag']}.{e['cls'].split(' ')[0]}" for e in d["edgeTouchers"][:4])
        v.append({"rule": "ف-م6", "count": len(d["edgeTouchers"]), "detail": f"عناصر تلامس الحافة: {det}"})

    # ── ف-خ1 المقاسات من الرموز ──
    # ف-خ1 عند خط 200%: الرموز rem والجذر مُضخَّم (html font-size)، فالمقاس
    # المحسوب = الرمز × معامل الخط — تطبيع القياس بالمعامل حتى يظل البند
    # يقيس ما يعنيه: «المقاس من رمز» لا «المقاس يساوي قيمة الرمز بالبكسل».
    factor = mode["fontScale"] / 100
    type_sizes = {}
    for k, val in T.items():
        m = re.match(r"--mds-type-([a-z-]+)-size$", k)
        if m:
            p = px(val, T)
            if p:
                type_sizes[round(p * factor, 1)] = m.group(1)
    off_type = []
    for t in d["texts"]:
        if t["size"] <= 0:
            continue
        if round(t["size"], 1) not in type_sizes and abs(t["size"] - round(t["size"], 1)) > 0.2:
            continue
        if round(t["size"], 1) not in type_sizes:
            off_type.append(t)
    if off_type:
        v.append({"rule": "ف-خ1", "count": len(off_type), "detail": f"مقاسات خارج الرموز: {sorted({round(t['size'],2) for t in off_type})[:8]}"})

    # ── ف-خ2 عدد المستويات ──
    sizes = sorted({round(t["size"], 1) for t in d["texts"]})
    pairs = {(round(t["size"], 1), t["weight"]) for t in d["texts"]}
    comp_sizes: dict[str, set] = {}
    for t in d["texts"]:
        if t["comp"]:
            comp_sizes.setdefault(t["comp"], set()).add(round(t["size"], 1))
    over_comp = [c for c, s in comp_sizes.items() if len(s) > 3]
    if len(sizes) > 6:
        v.append({"rule": "ف-خ2", "count": len(sizes), "detail": f"{len(sizes)} مقاسات > 6: {sizes}"})
    if len(pairs) > 8:
        v.append({"rule": "ف-خ2", "count": len(pairs), "detail": f"{len(pairs)} أزواج (مقاس,وزن) > 8"})
    if over_comp:
        v.append({"rule": "ف-خ2", "count": len(over_comp), "detail": f"مكوّن بمقاسات > 3: {over_comp[:4]}"})

    # ── ف-خ4 الأرقام ──
    mono = [t for t in d["texts"] if t["mono"]]
    if mono:
        v.append({"rule": "ف-خ4", "count": len(mono), "detail": "خط monospace"})
    if d.get("arabicSamples"):
        v.append({"rule": "ف-ح4", "count": len(d["arabicSamples"]), "detail": f"حروف هندية U+0660–U+0669 (الممنوعة، الموجز §8): {str(d['arabicSamples'][:3])[:150]}"})
    money_no_bdi = [m for m in d["moneyEls"] if not m["bdi"]]
    if money_no_bdi:
        v.append({"rule": "ف-ح4", "count": len(money_no_bdi), "detail": f"Money بلا bdi dir=ltr: {[m['text'][:16] for m in money_no_bdi[:3]]}"})
    bad_dates = [w for w in d["dates"]["western"] if not re.match(r"^\d{2}/\d{2}/\d{4}$", w)]
    if bad_dates:
        v.append({"rule": "ف-ح4", "count": len(bad_dates), "detail": f"تواريخ كاملة ليست DD/MM/YYYY: {bad_dates[:3]}"})

    # ── ف-خ6 الحد الأدنى ──
    micro = px(T.get("--mds-type-micro-size"), T) or 11
    too_small = [t for t in d["texts"] if t["size"] < micro - 0.2]
    if too_small:
        v.append({"rule": "ف-خ6", "count": len(too_small), "detail": f"نص أصغر من micro: {sorted({t['size'] for t in too_small})}"})

    # ── ف-ح2 خط البداية ──
    # (جولة الدمج 06/12/2026 — تصحيح قياس مثبت): حين تفيض الصفحة أفقيًا
    # (جذر #13 — فيض nowrap عند 200%/320) يتوسّع إطار التخطيط كله وتنجرف
    # العناوين معه؛ القياس المباشر: scrollW == clientW لكل عنوان بذاته
    # والإزاحة = مقدار فيض الصفحة نفسه — فالبند حينها يعدّ الجذر نفسه
    # مرتين (ف-ح7 «تمرير أفقي للصفحة» يحصله) فيُقيَّد بما لم تفض الصفحة.
    if d["pageScrollW"] <= d["vw"] + 0.5:
        bad_edge = [s for s in sections if s["titleRight"] is not None and abs((vw - s["titleRight"]) - n_margin) > 0.75]
        if bad_edge:
            v.append({"rule": "ف-ح2", "count": len(bad_edge), "detail": f"حافة عناوين الأقسام: {sorted({round(vw - s['titleRight'],1) for s in bad_edge})}"})
    else:
        notes.append(f"ف-ح2 مقصور على فيض الصفحة الأفقي ({d['pageScrollW']:.0f}>{d['vw']}) — انجراف العناوين تبع الجذر #13 (يحصله ف-ح7)")

    # ── ف-ح7 الخط 200% والفيض — قرار المالك (2026-12-06): القصّ بالنقاط
    #    «…» المتعمَّد في تصميم المكوّن مستثنى ما دام الاسم الكامل في DOM
    #    لقارئ الشاشة (قِراءة CSS ellipsis لا تحذف النص من شجرة الوصول) ──
    if mode["fontScale"] == 200:
        overflowing = [t for t in d["textOverflows"] if t.get("eo") != "ellipsis"]
        ellipsized = [t for t in d["textOverflows"] if t.get("eo") == "ellipsis"]
        if overflowing:
            v.append({"rule": "ف-ح7", "count": len(overflowing), "detail": str(overflowing[:3])[:160]})
        if ellipsized:
            notes.append(f"قصّ متعمَّد بنقاط «…» (مستثنى بقرار المالك، الاسم الكامل في DOM): {len(ellipsized)}")
        if d["textBoxPairs"]:
            v.append({"rule": "ف-ح7", "count": len(d["textBoxPairs"]), "detail": str(d["textBoxPairs"][:2])[:160]})
        if d["pageScrollW"] > d["vw"] + 0.5:
            v.append({"rule": "ف-ح7", "count": 1, "detail": f"تمرير أفقي للصفحة: {d['pageScrollW']}>{d['vw']}"})

    # ── ف-ح8 عرض 320 ──
    if mode["width"] == 320:
        if d["pageScrollW"] > 320 + 0.5:
            v.append({"rule": "ف-ح8", "count": 1, "detail": f"scrollWidth={d['pageScrollW']} > 320"})
        cut_money = [m for m in d["moneyEls"] if m["cut"]]
        if cut_money:
            v.append({"rule": "ف-ح8", "count": len(cut_money), "detail": "Money مقصوص"})
    if d["touch"]["violations"]:
        v.append({"rule": "ف-ح8", "count": len(d["touch"]["violations"]),
                 "detail": str([{**t, 'cls': t['cls']} for t in d["touch"]["violations"][:2]])[:200]})

    # ── ف-ح6 المبالغ المخفية ──
    if state == "hidden":
        digit_texts = [t for t in d["texts"] if re.search(r"[0-9]", t["text"]) and "••••" not in t["text"]
                       and not re.match(r"^[\d\s:/\u2013-]+$", t["text"])]
        # O-01 (المجموعة 4): تقييم السائق نفسه — قيمة التقييم على عنصره
        # (.mds-driver-card-rating) رقم عشري ليس مبلغًا والبطاقة لا تحمل
        # أي سعر أصلًا. جولة التصليح 13: الاستثناء ضاق إلى عنصر التقييم
        # وحده (كان لكل نص داخل البطاقة — comp يبدأ بـdriver-card — فيخفي
        # أي مبلغ يُركَّب داخلها يومًا)؛ --prove يثبت الاتجاهين.
        financial = [t for t in digit_texts if re.search(r"\d{1,3}(,\d{3})+|\d+\.\d+|د\.أ", t["text"])
                     and "mds-driver-card-rating" not in str(t.get("cls") or "")]
        if financial:
            v.append({"rule": "ف-ح6", "count": len(financial), "detail": "; ".join(t["text"][:20] for t in financial[:3])})

    # ── ف-ب5 تنوع الأقسام (أ15 وصلت — توقيع الأقسام من data-ds-check لأبنائها) ──
    sigs = [s.get("signature") or "empty" for s in sections]
    trios = [i for i in range(len(sigs) - 2) if sigs[i] == sigs[i + 1] == sigs[i + 2]]
    if pivotal and trios:
        i = trios[0]
        v.append({"rule": "ف-ب5", "count": len(trios),
                  "detail": f"ثلاثة أقسام متتالية بالتوقيع نفسه ({sigs[i][:60]}…) عند {sections[i].get('label') or sections[i].get('kind') or i}"})

    return {"mode": mode_name, "role": role, "screen": screen, "state": state,
            "violations": v, "waiting": sorted(set(w)), "notes": notes}


# ─────────────────────────── إثبات ف-ح6 (جولة التصليح 13) ───────────────────────────

PROVE_JS = r"""
() => {
  const out = {ratings: [], probe: null, texts: []};
  // 1) قيم التقييم الحية على بطاقات السائقين (عناصر .mds-driver-card-rating)
  for (const el of document.querySelectorAll('.mds-driver-card-rating')) {
    out.ratings.push({text: (el.textContent || '').trim(), cls: el.className});
  }
  // 2) مسبار الاتجاه الثاني: رقم مالي داخل أول بطاقة سائق خارج عنصر
  //    التقييم (سطر meta واقعي) — الاستثناء العريض القديم كان يخفيه
  const card = document.querySelector('.mds-driver-card-content');
  if (card) {
    const span = document.createElement('span');
    span.className = 'mds-driver-card-meta';
    span.textContent = '1,250 د';
    card.appendChild(span);
    out.probe = span.textContent;
  }
  // 3) جمع النصوص كما تجمعها أداة الفحص نفسها (عناصر الأوراق المرئية)
  const leaf = (el) => Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent.trim().length > 0);
  for (const el of document.querySelectorAll('body *')) {
    if (el.children.length || !leaf(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1) continue;
    if (getComputedStyle(el).visibility === 'hidden') continue;
    const t = (el.textContent || '').trim().slice(0, 60);
    if (!t || !/[0-9]/.test(t) || /••••/.test(t)) continue;
    if (/^[\d\s:/\u2013-]+$/.test(t)) continue;
    let n = el, comp = null;
    while (n && n !== document.body) {
      if (n.getAttribute && n.getAttribute('data-ds-check')) { comp = n.getAttribute('data-ds-check'); break; }
      const cl = (n.className && typeof n.className === 'string') ? n.className : '';
      const m = cl.match(/mds-([a-z-]+)/);
      if (m) { comp = m[1]; break; }
      n = n.parentElement;
    }
    out.texts.push({text: t, comp, cls: (typeof el.className === 'string' ? el.className : '')});
  }
  return out;
}
"""


def prove_h6_exception(c: "Checker") -> dict:
    """إثبات استثناء ف-ح6 المضيّق بالاتجاهين — جولة التصليح 13.

    الاتجاه الأول (ليس أضيق من اللازم): قيم تقييم السائقين الحية على
    بطاقاتهن («4.8» و«4.5») ما زالت مستثناة — لا إنذار كاذب.
    الاتجاه الثاني (ليس أوسع من اللازم): رقم مالي محقون داخل بطاقة
    السائق خارج عنصر التقييم («1,250 د» بسطر meta) يُحصى الآن، بينما
    الاستثناء العريض القديم (كل نص comp يبدأ بـdriver-card) كان يخفيه —
    الثغرة أُغلقت بالقياس على القاعدتين معًا.
    """
    ctx, page = c.new_page(MODES["360f100"], "hidden")
    try:
        c.enter_role(page, "owner")
        c.navigate(page, "owner", [("tab", "التوصيل")])
        page.wait_for_timeout(600)
        d = page.evaluate(PROVE_JS)
    finally:
        ctx.close()

    fin = lambda t: re.search(r"\d{1,3}(,\d{3})+|\d+\.\d+|د\.أ", t["text"])  # noqa: E731
    rating_values = [r["text"] for r in d["ratings"]]
    # القاعدة الجديدة كما في evaluate() تمامًا — لا تحصى المالية خارج
    # عنصر التقييم (digit_texts ثم المالية ثم الاستثناء).
    digit_texts = [t for t in d["texts"] if re.search(r"[0-9]", t["text"]) and "••••" not in t["text"]
                   and not re.match(r"^[\d\s:/\u2013-]+$", t["text"])]
    new_flagged = [t for t in digit_texts if fin(t) and "mds-driver-card-rating" not in str(t.get("cls") or "")]
    # الاتجاه الأول: قيم التقييم نفسها غائبة عن قائمة المحصوصين (مستثناة
    # بعنصرها لا ببلاط البطاقة كله).
    d1_flagged = [t["text"] for t in new_flagged if t["text"] in rating_values]
    # الاتجاه الثاني: المسبار يُحصى بالقاعدة الجديدة، ولم يكن يُحصى بالقديمة.
    probe_new = [t for t in new_flagged if t["text"] == d.get("probe")]
    probe_old_hidden = [t for t in d["texts"] if t["text"] == d.get("probe") and fin(t)
                        and str(t.get("comp") or "").startswith("driver-card")]
    return {
        "rule": "ف-ح6",
        "engine": c.engine,
        "screen": "owner/delivery (دليل السائقين) — مبالغ مخفية، 360×780",
        "direction1": {
            "claim": "تقييم السائق على بطاقته مستثنى — لا إنذار كاذب",
            "ratingValues": rating_values,
            "flaggedByNewRule": d1_flagged,
            "ok": bool(rating_values) and not d1_flagged,
        },
        "direction2": {
            "claim": "رقم مالي داخل بطاقة السائق (خارج التقييم) يُحصى — الثغرة أُغلقت",
            "probe": d.get("probe"),
            "countedByNewRule": bool(probe_new),
            "hiddenByOldRule": bool(probe_old_hidden),
            "ok": bool(probe_new) and bool(probe_old_hidden),
        },
        "ok": bool(rating_values) and not d1_flagged and bool(probe_new) and bool(probe_old_hidden),
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("engine", choices=["chromium", "webkit"])
    ap.add_argument("--out", default=None)
    ap.add_argument("--url", default=DEFAULT_URL)
    ap.add_argument("--modes", default="360f100,320f100,360f200,320f200")
    ap.add_argument("--roles", default="owner,driver,supplier,reviewer,guest")
    ap.add_argument("--states", default="normal,hidden")
    ap.add_argument("--no-pixels", action="store_true")
    ap.add_argument("--quiet", action="store_true")
    # جولة التصليح 13: إثبات استثناء ف-ح6 المضيّق بالاتجاهين — الاتجاه
    # الأول: تقييم السائق على بطاقته ما زال مستثنى (لا إنذار كاذب)؛
    # الاتجاه الثاني: أي رقم مالي آخر داخل بطاقة السائق (مسبار محقون)
    # يُحصى الآن بينما كان الاستثناء العريض القديم يخفيه (الثغرة أُغلقت).
    ap.add_argument("--prove", action="store_true",
                    help="أثبت استثناء ف-ح6 المضيّق بالاتجاهين ثم اخرج (بلا المصفوفة الكاملة)")
    args = ap.parse_args()

    css = TOKENS_CSS.read_text()
    tokens = parse_tokens(css)
    modes = [m.strip() for m in args.modes.split(",") if m.strip()]
    roles = [r.strip() for r in args.roles.split(",") if r.strip()]
    states = [s.strip() for s in args.states.split(",") if s.strip()]

    c = Checker(args.engine, args.url, tokens, not args.no_pixels)
    if args.prove:
        try:
            proof = prove_h6_exception(c)
        finally:
            c.close()
        print(json.dumps(proof, ensure_ascii=False, indent=1))
        if args.out:
            Path(args.out).write_text(json.dumps(proof, ensure_ascii=False, indent=1), encoding="utf-8")
        return

    out_path = args.out or os.path.join(tempfile.gettempdir(), f"visual-check-{args.engine}.json")
    all_results = []
    try:
        for mode_name in modes:
            mode = MODES[mode_name]
            for role in roles:
                for state in states:
                    ctx, page = c.new_page(mode, state)
                    try:
                        c.enter_role(page, role)
                        for screen, nav in SCREENS[role]:
                            c.navigate(page, role, nav)
                            d = c.probe(page, c.cfg())
                            pixel = None
                            if not args.no_pixels:
                                try:
                                    pixel = c.pixels(page)
                                except Exception:
                                    pixel = None
                            res = evaluate(d, mode_name, mode, role, screen, state, tokens, pixel)
                            if pixel:
                                res["pixel"] = {k: round(v, 6) for k, v in pixel.items() if isinstance(v, float)}
                            all_results.append(res)
                            if not args.quiet:
                                n = sum(x["count"] for x in res["violations"])
                                print(f"[{mode_name}] {role}/{screen}/{state}: {n} مخالفة، {len(res['waiting'])} ينتظر")
                    finally:
                        ctx.close()
    finally:
        c.close()

    total_v = sum(sum(x["count"] for x in r["violations"]) for r in all_results)
    summary = {}
    for r in all_results:
        for vv in r["violations"]:
            summary[vv["rule"]] = summary.get(vv["rule"], 0) + vv["count"]
    doc = {
        "engine": args.engine,
        "when": time.strftime("%Y-%m-%d %H:%M"),
        "modes": modes, "roles": roles, "states": states,
        "totalViolations": total_v,
        "byRule": dict(sorted(summary.items(), key=lambda kv: -kv[1])),
        "calibration": c.calib,
        "results": all_results,
    }
    Path(out_path).write_text(json.dumps(doc, ensure_ascii=False, indent=1))
    print(f"المجموع: {total_v} مخالفة — {out_path}")
    print("حسب البند:", json.dumps(doc["byRule"], ensure_ascii=False))


if __name__ == "__main__":
    main()
