/**
 * motion/css-vars.ts — متغيرات CSS التي يضعها MotionProvider على جذره.
 * كانت في tokens.ts المكتوب باليد؛ بعد A8 (F5.4) صار tokens.ts مولَّداً
 * من tokens.json ولا يحمل إلا الرموز، فانتقلت هذه الخريطة (هندسة حول
 * الرموز لا قيمة خام فيها: كل مدة ومنحنى ومسافة يُقرأ من MOTION) إلى
 * هذا الملف العادي.
 *
 * خريطة 8.2/F5.7: جسر --mds-motion-quick-ease حُذف — المكتبة هاجرت في A8
 * إلى ease.micro مباشرة، فلم يبقَ مستهلك للاسم القديم.
 */
import { MOTION, MOTION_EXTRAS } from './tokens';

export function motionCssVars(scale: number): Record<string, string> {
  const v: Record<string, string> = {
    '--ds-motion-scale': String(scale),
    '--ds-motion-duration-press': `${MOTION.duration.press}ms`,
    '--ds-motion-duration-press-out': `${MOTION.duration['press-out']}ms`,
    '--ds-motion-duration-xs': `${MOTION.duration.xs}ms`,
    '--ds-motion-duration-sm': `${MOTION.duration.sm}ms`,
    '--ds-motion-duration-md': `${MOTION.duration.md}ms`,
    '--ds-motion-duration-lg': `${MOTION.duration.lg}ms`,
    '--ds-motion-exit-xs': `${MOTION.exit.xs}ms`,
    '--ds-motion-exit-sm': `${MOTION.exit.sm}ms`,
    '--ds-motion-exit-md': `${MOTION.exit.md}ms`,
    '--ds-motion-exit-lg': `${MOTION.exit.lg}ms`,
    '--ds-motion-ease-micro': MOTION.ease.micro,
    '--ds-motion-ease-exit': MOTION.ease.exit,
    '--ds-motion-ease-move': MOTION.ease.move,
    '--ds-motion-ease-linear': MOTION.ease.linear,
    '--ds-motion-press-scale-surface': String(MOTION['press-scale'].surface),
    '--ds-motion-press-scale-button': String(MOTION['press-scale'].button),
    '--ds-motion-press-cancel-px': `${MOTION['press-cancel-px']}px`,
    '--ds-motion-screen-forward': `${MOTION.screen.forward}ms`,
    '--ds-motion-screen-back': `${MOTION.screen.back}ms`,
    '--ds-motion-screen-underlay-shift': String(MOTION.screen['underlay-shift']),
    '--ds-motion-screen-underlay-opacity': String(MOTION.screen['underlay-opacity']),
    '--ds-motion-tab-out': `${MOTION.tab.out}ms`,
    '--ds-motion-tab-in': `${MOTION.tab.in}ms`,
    '--ds-motion-tab-shift': `${MOTION.tab.shift}px`,
    '--ds-motion-stagger-step': `${MOTION.stagger.step}ms`,
    '--ds-motion-stagger-max-index': String(MOTION.stagger['max-index']),
    '--ds-motion-stagger-shift': `${MOTION.stagger.shift}px`,
    '--ds-motion-stagger-duration': `${MOTION.stagger.duration}ms`,
    '--ds-motion-presence-enter': `${MOTION.presence.enter}ms`,
    '--ds-motion-presence-enter-delay': `${MOTION.presence['enter-delay']}ms`,
    '--ds-motion-presence-leave': `${MOTION.presence.leave}ms`,
    '--ds-motion-presence-reflow': `${MOTION.presence.reflow}ms`,
    '--ds-motion-value-shift': `${MOTION.value.shift}px`,
    '--ds-motion-value-out': `${MOTION.value.out}ms`,
    '--ds-motion-value-in': `${MOTION.value.in}ms`,
    '--ds-motion-value-overlap': `${MOTION.value.overlap}ms`,
    '--ds-motion-value-flash': `${MOTION.value.flash}ms`,
    '--ds-motion-chart-appear': `${MOTION.chart.appear}ms`,
    '--ds-motion-chart-morph': `${MOTION.chart.morph}ms`,
    '--ds-motion-chart-labels-in': `${MOTION.chart['labels-in']}ms`,
    '--ds-motion-track-fill': `${MOTION.track.fill}ms`,
    '--ds-motion-track-dot': `${MOTION.track.dot}ms`,
    '--ds-motion-track-dot-delay': `${MOTION.track['dot-delay']}ms`,
    '--ds-motion-track-dot-from-scale': String(MOTION.track['dot-from-scale']),
    '--ds-motion-track-text': `${MOTION.track.text}ms`,
    '--ds-motion-track-text-delay': `${MOTION.track['text-delay']}ms`,
    '--ds-motion-pending-delay': `${MOTION['pending-delay']}ms`,
    '--ds-motion-check-draw': `${MOTION['check-draw']}ms`,
    '--ds-motion-landed-frequent-hold': `${MOTION.landed.frequent.hold}ms`,
    '--ds-motion-landed-frequent-fade': `${MOTION.landed.frequent.fade}ms`,
    '--ds-motion-landed-rare-hold': `${MOTION.landed.rare.hold}ms`,
    '--ds-motion-landed-rare-fade': `${MOTION.landed.rare.fade}ms`,
    '--ds-motion-landed-reduced-hold': `${MOTION.landed.reduced.hold}ms`,
    '--ds-motion-landed-reduced-fade': `${MOTION.landed.reduced.fade}ms`,
    '--ds-motion-toast-in': `${MOTION.toast.in}ms`,
    '--ds-motion-toast-out': `${MOTION.toast.out}ms`,
    '--ds-motion-toast-shift': `${MOTION.toast.shift}px`,
    '--ds-motion-skeleton-show-after': `${MOTION.skeleton['show-after']}ms`,
    '--ds-motion-skeleton-min-visible': `${MOTION.skeleton['min-visible']}ms`,
    '--ds-motion-skeleton-pulse': `${MOTION.skeleton.pulse}ms`,
    '--ds-motion-skeleton-to-content': `${MOTION.skeleton['to-content']}ms`,
    '--ds-motion-spinner': `${MOTION.spinner}ms`,
    '--ds-motion-dot': `${MOTION.dot}ms`,
    '--ds-motion-opened-fade': `${MOTION['opened-fade']}ms`,
    '--ds-motion-time-tick': `${MOTION.time.tick}ms`,
    '--ds-motion-keyboard': `${MOTION.keyboard}ms`,
    /* MICRO-R6/القرار 93: رموز ح32/ح33 والتجمّع ولفة التفكير أُلغيت
       بما يذكره README micro-r6 القسم 7 — حركاتها في MicroLogo نفسه.
       الباقي: listen (موجة VoiceInput تعيش على update) وthink.
       caption-after (لنص «ما زلت أبحث…»). */
    '--ds-motion-brand-think-caption-after': `${MOTION.brand.think['caption-after']}ms`,
    '--ds-motion-brand-listen-update': `${MOTION.brand.listen.update}ms`,
    '--ds-motion-save-hold': `${MOTION['save-hold']}ms`,
    '--ds-motion-save-hold-reduced': `${MOTION['save-hold-reduced']}ms`,
    '--ds-motion-swipe-slop': `${MOTION.swipe.slop}px`,
    '--ds-motion-swipe-axis-ratio': String(MOTION.swipe['axis-ratio']),
    '--ds-motion-swipe-open-ratio': String(MOTION.swipe['open-ratio']),
    '--ds-motion-swipe-velocity': String(MOTION.swipe.velocity),
    '--ds-motion-layer-brand': String(MOTION_EXTRAS['layer.brand']),
    /* الدعوة بعد MICRO-R6: انتظار الهدوء (idle) وسقفه (max-wait) عند
       البوابة — اللفة نفسها في MicroLogo. */
    '--ds-motion-invite-idle': `${MOTION.brand.invite.idle}ms`,
    '--ds-motion-invite-max-wait': `${MOTION.brand.invite['max-wait']}ms`,
    '--ds-motion-value-flash-on-anchor': MOTION_EXTRAS['color.value-flash-on-anchor'],
    '--ds-motion-driver-factor': String(MOTION['driver-factor']),
    '--ds-motion-tier-slow-frame': `${MOTION.tier['slow-frame']}ms`,
    '--ds-motion-tier-min-frames': String(MOTION.tier['min-frames']),
  };
  return v;
}
