/**
 * اختبار رموز الحركة — مصدرها الوحيد tokens.json منذ A8 (F5.4): الملف
 * مولَّد من docs/design-system/tokens.json (عائلة motion)، والقيم الحرفية
 * أدناه من ملحق الحركة 1.0 (§8.1، §8.3) وبإضافات المواصفة §6.2-8
 * وإلغاءاتها §6.2-2 (بلا sync-spacing/sync-max). والاختبار الأخير يقارن
 * المولَّد بـtokens.json نفسه فلا يختلف مصدر عن الآخر.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MOTION, MOTION_EXTRAS } from './tokens';
// MICRO-R6 (القرار 93): symbol-metrics حُذف مع MicroSymbol — وحدة
// الشبكة صارت في محرك المكتبة (ds/src/lib/micro-logo).
import { motionCssVars } from './css-vars';

describe('رموز الحركة 8.1', () => {
  it('المدد الست للدخول', () => {
    expect(MOTION.duration).toEqual({
      press: 80,
      'press-out': 160,
      xs: 120,
      sm: 200,
      md: 280,
      lg: 360,
    });
  });

  it('مدد StartArt الإحدى عشرة في مجموعتها (جولة الأساس البند 4)', () => {
    /* كانت تحت duration بأسماء start-art-* فولّد المولّد اسماً مزدوجاً
     * (--mds-motion-start-art-*) لا يجده المستهلك إلا بالقيمة البديلة —
     * صارت مجموعة motion.start-art مستقلة فالاسم يولّد كما يُستعمل. */
    expect(MOTION['start-art']).toEqual({
      arrow: 2400,
      'box-delay': 1500,
      bump: 500,
      clock: 8000,
      items: 7000,
      key: 4000,
      star: 5000,
      'star-offset': 2000,
      voice: 1500,
      'voice-step': 300,
      wheel: 900,
    });
  });

  it('مجموعة الخروج 80/120/200/250', () => {
    expect(MOTION.exit).toEqual({ xs: 80, sm: 120, md: 200, lg: 250 });
  });

  it('المنحنيات الثمانية: الأصل الأربع وثلاث chart من chart-kit وslide-name من MICRO-R7 (30bbb8aab)', () => {
    expect(MOTION.ease).toEqual({
      micro: 'cubic-bezier(.22,1,.36,1)',
      exit: 'cubic-bezier(.4,0,1,1)',
      move: 'cubic-bezier(.65,0,.35,1)',
      linear: 'linear',
      /* منحنيات الرسوم الثلاثة من chart-kit — القيم من tokens.json حرفياً. */
      'chart-balance': 'cubic-bezier(.2, 0, 0, 1)',
      'chart-draw': 'cubic-bezier(.5, 0, .2, 1)',
      'chart-grow': 'cubic-bezier(.3, .9, .4, 1)',
      /* MICRO-R7 (06-rows §7): منحنى الاسم الذي يمشي — سرعة شبه ثابتة،
         والقيمة من tokens.json حرفياً (tokens-add.json معتمد). */
      'slide-name': 'cubic-bezier(.35,0,.65,1)',
    });
  });

  it('الضغط: مقاييس وإلغاء وأقصى استجابة', () => {
    // tile 0.97 (1.4 «الأقسام»: الضغط 0.97) — بطاقة القسم المرسومة، مثل
    // سطح 0.98 وزر 0.96 — الأسرة الثلاثة في tokens.json نفسها.
    expect(MOTION['press-scale']).toEqual({ surface: 0.98, button: 0.96, tile: 0.97 });
    expect(MOTION['press-cancel-px']).toBe(8);
    expect(MOTION['response-max-ms']).toBe(100);
  });

  it('إيماءات السحب والإفلات', () => {
    expect(MOTION.gesture).toEqual({
      'release-slope': 4.55,
      'release-min': 160,
      'release-max': 420,
      'velocity-floor': 0.3,
      'sheet-dismiss-ratio': 0.3,
      'sheet-dismiss-velocity': 0.6,
      'overdrag-factor': 0.25,
      'overdrag-max': 24,
      'back-edge': 24,
      'back-commit-ratio': 0.35,
      'back-commit-velocity': 0.5,
    });
  });

  it('الشاشات والتبويبات والتتابع والحضور', () => {
    expect(MOTION.screen).toEqual({ forward: 280, back: 200, 'underlay-shift': 0.3, 'underlay-opacity': 0.6 });
    expect(MOTION.tab).toEqual({ out: 120, in: 200, shift: 8 });
    expect(MOTION.stagger).toEqual({ step: 30, 'max-index': 5, shift: 8, duration: 200 });
    expect(MOTION.presence).toEqual({ enter: 200, 'enter-delay': 80, leave: 120, reflow: 200 });
  });

  it('تبدّل الأرقام والرسوم والمسار', () => {
    expect(MOTION.value).toEqual({ shift: 6, out: 120, in: 200, overlap: 60, flash: 800 });
    expect(MOTION.chart).toEqual({
      appear: 200,
      morph: 280,
      'labels-in': 120,
      /* مدد الرسوم السبعة من chart-kit (30bbb8aab) — القيم من
         tokens.json حرفياً، بلا تقريب. */
      balance: 480,
      change: 600,
      detail: 150,
      grow: 900,
      ring: 1000,
      step: 80,
      wave: 6000,
    });
    expect(MOTION.track).toEqual({
      fill: 280,
      dot: 160,
      'dot-delay': 200,
      'dot-from-scale': 0.6,
      text: 160,
      'text-delay': 280,
    });
  });

  it('مهلة الانتظار ورسم ✓', () => {
    expect(MOTION['pending-delay']).toBe(300);
    expect(MOTION['check-draw']).toBe(300);
  });

  it('الإضاءة landed — اللون brand-signal-tint (قرار المالك 20) والثلاث صيغ', () => {
    expect(MOTION.landed).toEqual({
      color: 'brand-signal-tint',
      frequent: { hold: 200, fade: 600 },
      rare: { hold: 400, fade: 800 },
      reduced: { hold: 1000, fade: 150 },
    });
  });

  it('التوست والهيكل والدوّار والنقطة', () => {
    expect(MOTION.toast).toEqual({ in: 200, out: 120, shift: 16, ms: 3000, 'with-action-ms': 5000 });
    expect(MOTION.skeleton).toEqual({
      'show-after': 300,
      'min-visible': 500,
      pulse: 1400,
      from: 1,
      to: 0.55,
      'to-content': 200,
    });
    expect(MOTION.spinner).toBe(800);
    expect(MOTION.dot).toBe(120);
    expect(MOTION['opened-fade']).toBe(600);
    expect(MOTION.time).toEqual({ tick: 60000 });
    expect(MOTION.keyboard).toBe(280);
  });

  it('حركات الرمز brand بعد MICRO-R6 (القرار 93)', () => {
    // MICRO-R6/القسم 7: ح32/ح33 (first-launch/handoff) والتجمّع
    // (assemble) والمروحة (لفة ح41) أُلغيت — الفتح والدعوة في MicroLogo
    // نفسه، فلا رموز لها هنا أصلاً.
    expect('first-launch' in MOTION.brand).toBe(false);
    expect('handoff' in MOTION.brand).toBe(false);
    expect('assemble' in MOTION.brand).toBe(false);
    expect('welcome' in MOTION.brand).toBe(false);
    expect('offset-max' in MOTION.brand).toBe(false);
    // الدعوة: بقي انتظار الهدوء وسقفه وحدهما (r6 §5: مواعيد التطبيق —
    // InviteGate يقرؤهما)؛ اللفة نفسها في motion.brand.logo.invite.
    expect(MOTION.brand.invite).toEqual({ idle: 3000, 'max-wait': 20000 });
    // MICRO-R6 (README §«ما حُذف» السطر 178): دورة التفكير بربع لفة
    // أُلغيت مع رموزها — AskThinking ورأس AskPanel وmotion.brand.think
    // (عدا caption-after، فهي للنص «ما زلت أبحث…»): حركة التفكير صارت
    // في محرك MicroLogo نفسه (motion.brand.logo.think: turn-ms وreach
    // وramp-ms وphase…). تحقق الحذف: step/pause/finish-step/angle لا
    // يستعملها أحد في ds وds/sim (المحرك يقرأ عائلة logo.think،
    // والوحيد الباقي caption-after في AskThinking.tsx وcss-vars).
    expect('step' in MOTION.brand.think).toBe(false);
    expect('pause' in MOTION.brand.think).toBe(false);
    expect('finish-step' in MOTION.brand.think).toBe(false);
    expect('angle' in MOTION.brand.think).toBe(false);
    expect(MOTION.brand.think).toEqual({ 'caption-after': 6000 });
    expect(MOTION.brand.listen).toEqual({ attack: 50, release: 200, update: 80, 'reduced-offset': 8 });
    // حركة الشعار نفسها دخلت مع الدفعة السابقة (motion.brand.logo كاملاً).
    expect(MOTION.brand.logo['hold-press']['long-ms']).toBe(420);
    expect(MOTION.brand.logo.invite['back-at-ms'] + MOTION.brand.logo.invite['back-ms']).toBe(1080);
  });

  it('قياس المستوى والسائق والحدود العامة', () => {
    expect(MOTION.tier).toEqual({ 'slow-frame': 34, 'slow-max': 3, 'min-frames': 15 });
    expect(MOTION['driver-factor']).toBe(0.75);
    expect(MOTION['max-concurrent']).toBe(12);
    expect(MOTION['event-wait-max']).toBe(400);
    expect(MOTION.scale).toBe(1);
  });

  it('إضافات المواصفة §6.2-8: save-hold وswipe', () => {
    expect(MOTION['save-hold']).toBe(200);
    expect(MOTION['save-hold-reduced']).toBe(500);
    expect(MOTION.swipe).toEqual({ slop: 8, 'axis-ratio': 1.5, 'open-ratio': 0.5, velocity: 0.5 });
  });

  it('إلغاءات §6.2: لا sync-spacing ولا sync-max ولا syncArrivals (ح30 ملغاة)', () => {
    expect('sync-spacing' in MOTION).toBe(false);
    expect('sync-max' in MOTION).toBe(false);
  });

  it('MICRO-R6: هندسة الرمز القديمة حُذفت مع MicroSymbol — والإزاحة في محرك المكتبة', () => {
    // symbol-metrics (MOTION_SYMBOL_U وoffset-max) حُذف مع MicroSymbol:
    // إزاحة «يستمع» صارت في محرك MicroLogo نفسه (motion.brand.logo.listen).
    expect('offset-max' in MOTION.brand).toBe(false);
    expect(MOTION.brand.logo.listen['beat-ms']).toBe(640);
    expect(MOTION.brand.logo.listen['ring-stroke']).toBe(5);
  });

  it('رموز 8.3', () => {
    // ملحق 1.1 §4 — splash-symbol 96 يُحذف ويحل محله splash-lockup 240،
    // ومعهما مقاسا بلاطة Ask (40 ورمزها 24).
    expect(MOTION_EXTRAS['size.splash-lockup']).toBe(240);
    expect(MOTION_EXTRAS['size.ask-button']).toBe(40);
    expect(MOTION_EXTRAS['size.ask-button-symbol']).toBe(24);
    expect(MOTION_EXTRAS['size.micro-symbol']).toEqual({ sm: 28, lg: 96 });
    expect(MOTION_EXTRAS['layer.brand']).toBe(80);
    expect(MOTION_EXTRAS['color.value-flash-on-anchor']).toBe('rgb(255 255 255 / 14%)');
  });
});

describe('متغيرات CSS', () => {
  it('السكيل يصل كما هو وكل متغير مدة يحمل ms', () => {
    const vars = motionCssVars(0.5);
    expect(vars['--ds-motion-scale']).toBe('0.5');
    expect(vars['--ds-motion-duration-lg']).toBe('360ms');
    expect(vars['--ds-motion-ease-micro']).toBe('cubic-bezier(.22,1,.36,1)');
    expect(vars['--ds-motion-save-hold']).toBe('200ms');
    expect(vars['--ds-motion-swipe-slop']).toBe('8px');
    /* F5.7: جسر --mds-motion-quick-ease حُذف — المكتبة تستعمل ease.micro
       مباشرة بعد هجرة A8، فلا اسم قديم في الخريطة. */
    expect('--mds-motion-quick-ease' in vars).toBe(false);
  });

  it('السكيل 1 هو الافتراضي الإنتاجي', () => {
    expect(motionCssVars(1)['--ds-motion-scale']).toBe('1');
  });
});

describe('المصدر الواحد (F5.4)', () => {
  it('MOTION المولَّد يساوي عائلة motion في tokens.json بلا مرادفات F5.5', () => {
    const json = JSON.parse(
      readFileSync(join(__dirname, '..', '..', '..', '..', 'docs', 'design-system', 'tokens.json'), 'utf8'),
    );
    const family = { ...json.motion };
    delete family.synonyms; // F5.5 مرادفات مؤقتة — تحذف في A13
    expect(MOTION).toEqual(family);
  });

  it('MOTION_EXTRAS مقيسة من عائلاتها في tokens.json', () => {
    const json = JSON.parse(
      readFileSync(join(__dirname, '..', '..', '..', '..', 'docs', 'design-system', 'tokens.json'), 'utf8'),
    );
    expect(MOTION_EXTRAS['size.splash-lockup']).toBe(json.size['splash-lockup']);
    expect(MOTION_EXTRAS['size.ask-button']).toBe(json.size['ask-button']);
    expect(MOTION_EXTRAS['size.ask-button-symbol']).toBe(json.size['ask-button-symbol']);
    expect(MOTION_EXTRAS['size.micro-symbol']).toEqual(json.size['micro-symbol']);
    expect(MOTION_EXTRAS['layer.brand']).toBe(json.layer.brand);
    expect(MOTION_EXTRAS['color.value-flash-on-anchor']).toBe(json.color['value-flash-on-anchor']);
  });
});
