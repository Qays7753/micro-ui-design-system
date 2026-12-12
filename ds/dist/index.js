import { jsx as e, jsxs as c, Fragment as te } from "react/jsx-runtime";
import { useMemo as De, useContext as jt, createContext as dn, useState as C, useRef as j, useCallback as le, useEffect as G, useReducer as Va, useId as ze, useLayoutEffect as Le, isValidElement as Kn, Fragment as Jn, Children as Ia } from "react";
import { flushSync as Ra } from "react-dom";
const Ce = {
  color: {
    canvas: "#E8ECEF",
    surface: "#FFFFFF",
    "surface-edge": "#D5DCE0",
    "surface-focus-edge": "#B5CFD4",
    "surface-well": "#E8ECEF",
    "surface-pressed": "#EEF1F3",
    track: "#DDE2E6",
    "text-primary": "#101719",
    "text-secondary": "#5B666C",
    "border-field": "#8A959B",
    "line-table": "#E3E7EA",
    scrim: "rgb(16 23 25 / 40%)",
    "brand-anchor": "#0E3E46",
    "brand-anchor-pressed": "#0A2F35",
    "brand-logo": "#164D59",
    "brand-text": "#0B6A75",
    "brand-data": "#507F8B",
    "brand-selected-bg": "#E6EFF1",
    "brand-selected-pressed": "#D5E4E7",
    "brand-signal": "#D97757",
    "brand-signal-text": "#AF4928",
    "brand-signal-tint": "#F6DDD5",
    "on-anchor": "#FFFFFF",
    "on-anchor-secondary": "#A8C4C9",
    "status-done-fg": "#166B3A",
    "status-done-bg": "#E7F4EA",
    "status-waiting-fg": "#8A5200",
    "status-waiting-bg": "#FFF3D6",
    "status-problem-fg": "#B3261E",
    "status-problem-bg": "#FDECEA",
    "status-info-fg": "#0B6A75",
    "status-info-bg": "#ECFBFB",
    "status-neutral-fg": "#5B666C",
    "status-neutral-bg": "#EEF1F3",
    "disabled-bg": "#DDE2E6",
    "disabled-fg": "#8A959B",
    skeleton: "#E9EDEF",
    "entity-bg": "#EAEEF1",
    "entity-bg-canvas": "#FFFFFF",
    "entity-fg": "#3A464C",
    "entity-image-edge": "rgb(16 23 25 / 6%)",
    handle: "#C9D0D4",
    "toast-bg": "#101719",
    "on-dark": "#FFFFFF",
    "on-dark-action": "#8CCFD6"
  },
  role: {
    "focus-ring": "brand-text",
    caret: "brand-text",
    "selection-bg": "brand-selected-bg",
    "field-focus-halo": "brand-selected-bg",
    "dot-unread": "brand-anchor",
    "dot-attention": "status-waiting-fg",
    "chart-zero-line": "border-field",
    "chart-series": "brand-data",
    "chart-highlight": "brand-signal",
    "chart-highlight-negative": "brand-anchor",
    "chart-scrub": "brand-anchor",
    "draft-edge": "brand-signal",
    "today-ring": "brand-signal",
    "now-line": "brand-signal",
    "sparkline-endpoint": "brand-signal",
    "hero-sparkline": "brand-signal",
    "voice-wave": "brand-signal",
    placeholder: "text-secondary",
    "theme-color": "canvas",
    "money-in": "status-done-fg",
    "surface-focus": "brand-selected-bg",
    "surface-focus-pressed": "brand-selected-pressed",
    "chart-now-point": "brand-signal",
    "pressed-on-surface": "surface-pressed",
    "pressed-on-canvas": "surface-edge",
    "pressed-on-anchor": "brand-anchor-pressed",
    "selected-bg": "brand-selected-bg",
    "selected-pressed": "brand-selected-pressed",
    "selected-ink": "brand-anchor",
    error: "status-problem-fg"
  },
  font: {
    display: "'Rubik', 'IBM Plex Sans Arabic', sans-serif",
    text: "'IBM Plex Sans Arabic', sans-serif",
    "display-file": "Rubik[wght].ttf",
    "display-axis": [
      300,
      900
    ],
    "display-weights": [
      500,
      600
    ],
    "display-banned-from-weight": 700,
    "text-weights": [
      400,
      500,
      600
    ],
    "display-min-size": 20,
    numeric: "tabular-nums",
    "digit-tracking": "-0.01em",
    "digit-tracking-min-size": 28,
    "arabic-title-min-line-ratio": 1.25,
    "welcome-title-max-ratio-to-wordmark": 0.6
  },
  type: {
    "display-hero": {
      font: "display",
      size: 40,
      line: 48,
      weight: 500
    },
    "amount-input": {
      font: "display",
      size: 32,
      line: 40,
      weight: 500
    },
    "number-lg": {
      font: "display",
      size: 28,
      line: 36,
      weight: 500
    },
    "title-screen": {
      font: "display",
      size: 28,
      line: 36,
      weight: 600
    },
    "title-section": {
      font: "display",
      size: 22,
      line: 30,
      weight: 600
    },
    "title-card": {
      font: "text",
      size: 18,
      line: 26,
      weight: 600
    },
    body: {
      font: "text",
      size: 16,
      line: 26,
      weight: 400
    },
    "body-strong": {
      font: "text",
      size: 16,
      line: 24,
      weight: 500
    },
    "amount-row": {
      font: "text",
      size: 16,
      line: 24,
      weight: 600
    },
    button: {
      font: "text",
      size: 16,
      line: 24,
      weight: 600
    },
    label: {
      font: "text",
      size: 14,
      line: 20,
      weight: 500
    },
    "label-strong": {
      font: "text",
      size: 14,
      line: 20,
      weight: 600
    },
    caption: {
      font: "text",
      size: 13,
      line: 20,
      weight: 400
    },
    "caption-strong": {
      font: "text",
      size: 13,
      line: 20,
      weight: 600
    },
    micro: {
      font: "text",
      size: 12,
      line: 16,
      weight: 600
    },
    "entity-initial": {
      font: "text",
      weight: 600,
      "size-by-mark": {
        32: 14,
        44: 18,
        64: 26,
        photo: 40
      }
    }
  },
  space: [
    4,
    8,
    12,
    16,
    20,
    24,
    32,
    40,
    56
  ],
  layout: {
    "screen-margin-phone": 16,
    "screen-margin-tablet": 24,
    "surface-padding-phone": 16,
    "surface-padding-tablet": 20,
    "list-surface-padding-block": 8,
    "row-padding-inline": 16,
    "row-padding-block": 12,
    "row-gap": 12,
    "row-line-gap": 4,
    "hero-padding-phone": 20,
    "hero-padding-tablet": 24,
    "well-padding": 12,
    "tile-padding": 16,
    "card-media-padding": 12,
    "sheet-padding": 20,
    "section-title-to-surface": 12,
    "surface-to-surface": 12,
    "section-to-section": 32,
    "label-to-field": 8,
    "field-to-help": 4,
    "field-to-field": 20,
    "group-to-group": 32,
    "tile-gap": 12,
    "toast-offset": 12,
    "toast-padding-block": 12,
    "toast-padding-inline": 16,
    "button-padding": 20,
    "button-compact-padding": 16,
    "button-icon-gap": 8,
    "badge-padding": 8,
    "badge-icon-gap": 4,
    "amount-unit-gap": 4,
    "chip-padding": 16,
    "chip-gap": 8,
    "touch-gap-min": 8,
    "touch-gap-driver": 12,
    "month-grid-margin": 0,
    "action-bar-padding-inline": 16,
    "action-bar-padding-block": 12,
    "action-bar-gap": 8,
    "segmented-padding": 4,
    "empty-state-gap": 16,
    "empty-state-content-max": 280,
    "pressed-row-inset": 8,
    "overlay-inset": 4,
    "scroll-peek-min": 24,
    "route-stop-gap": 20,
    "scroll-end-padding": 16,
    "photo-columns": 3,
    "timeline-hours": 48,
    "statement-indent": 16
  },
  radius: {
    "2xs": 4,
    xs: 6,
    sm: 8,
    inset: 12,
    md: 12,
    lg: 16,
    "signature-outer": 28,
    xl: 24,
    full: 9999,
    "entity-32": 8,
    "entity-44": 10,
    "entity-64": 14,
    "nested-min": 4
  },
  border: {
    hairline: 1,
    field: 1,
    "field-focus": 2,
    draft: 2,
    "focus-ring-width": 2,
    "focus-ring-offset": 2,
    "field-focus-halo": 4,
    underline: 1,
    "underline-offset": 3,
    "signal-line": 2,
    "track-line": 2
  },
  elevation: {
    surface: "none",
    float: "0 12px 32px rgb(16 23 25 / 12%)"
  },
  layer: {
    content: 0,
    sticky: 10,
    bars: 20,
    scrim: 30,
    sheet: 40,
    "scrim-2": 50,
    "sheet-2": 60,
    toast: 70,
    "max-stacked-sheets": 2
  },
  size: {
    "touch-min": 48,
    "touch-driver": 56,
    "control-xs": 40,
    "control-sm": 48,
    "control-md": 52,
    "control-lg": 56,
    "empty-mark": 48,
    button: 52,
    "button-compact": 44,
    "button-compact-large": 48,
    "button-min-width": 96,
    "icon-button": 48,
    "overlay-button": 32,
    "quick-action": 80,
    "quick-action-min": "4.5em",
    field: 56,
    "amount-field": 72,
    search: 52,
    chip: 40,
    "chip-max-width": 200,
    "choice-cell": 72,
    "choice-grid-2col-max": 279,
    segmented: 48,
    "segment-min-width": 72,
    "context-bar": 56,
    "bar-button": 40,
    "tab-bar": 64,
    "row-with-mark": 72,
    "row-plain": 56,
    "dot-signal": 6,
    "chart-now-point": 6,
    "row-text-min-width": 96,
    badge: 24,
    "badge-max-width": 160,
    icon: [
      14,
      16,
      20,
      24
    ],
    entity: [
      32,
      44,
      64
    ],
    "ask-symbol": 28,
    "ask-symbol-inline": 16,
    "dot-ask": 6,
    "dot-unread": 8,
    "dot-unread-ring": 2,
    "dot-attention": 8,
    "dot-gallery": 6,
    "tile-height": 152,
    "hero-min-height": 152,
    "horizontal-card-width": 260,
    "handle-width": 36,
    "handle-height": 5,
    "handle-offset": 8,
    "sheet-height": [
      "50%",
      "92%"
    ],
    "sheet-tablet-width": 560,
    "side-panel-max-width": 360,
    "side-panel-gap": 56,
    "toast-tablet-max-width": 480,
    "chart-height": 160,
    "chart-label-height": 20,
    "bar-max-width": 24,
    "bar-width-ratio": 0.6,
    "sparkline-height": 24,
    "hero-sparkline-height": 32,
    "chart-area-opacity": 0.08,
    "keypad-key": [
      64,
      56
    ],
    "weekstrip-cell": [
      44,
      56
    ],
    "timeline-hour": 64,
    spinner: 20,
    "spinner-stroke": 2,
    "spinner-arc": 0.75,
    "skeleton-line-body": 12,
    "skeleton-line-caption": 10,
    "skeleton-widths": [
      "72%",
      "48%"
    ],
    "skeleton-hero": [
      160,
      32
    ],
    "amount-hidden-glyphs": 4,
    "min-content-width-phone": 328,
    "content-width-phone": [
      328,
      398
    ],
    "lab-viewport": [
      360,
      780
    ],
    "surface-min-width": 320,
    "profile-photo-max": 320,
    "driver-photo-tile": 160,
    "photo-tile": 96,
    "row-min-width": 288,
    "row-trailing-max-ratio": 0.5,
    "tile-min-width": 158,
    "tile-max-width": 354,
    "textfield-min-width": 160,
    "switcher-min-width": 120,
    "tab-item-max-width": 120,
    "entity-badge": 18,
    "entity-badge-overlap": 4,
    "line-item-stepper": 160,
    "review-card-1col-max": 239,
    "rating-star": 32,
    "title-max-lines": 2,
    "toast-max-lines": 2,
    "max-segments": 4,
    "max-wells-per-surface": 2,
    "toggle-track": [
      52,
      32
    ],
    "toggle-thumb": 24,
    "voice-bar": {
      width: 4,
      min: 8,
      max: 24
    },
    "track-dot": 12,
    "logo-lockup": 28,
    "google-button": 40,
    progress: 8,
    "timeline-block-min": 32,
    "day-mark": 36,
    "day-square": 44,
    "dot-event": 6,
    "textarea-max-lines": 6,
    "ask-input-max-lines": 4,
    checkbox: 20,
    "incomplete-stroke": 1.5,
    swatch: 12,
    "row-action-max": 120,
    "swipe-action": 96,
    "statement-row": 40,
    "google-button-max": 400,
    "reputation-line": 20,
    "skeleton-badge": 24,
    "dot-attention-inset": 6,
    "route-column": 20
  },
  motion: {
    "press-in": {
      ms: 80,
      ease: "ease-out",
      "scale-surface": 0.98,
      "scale-button": 0.96
    },
    "press-out": {
      ms: 160,
      ease: "cubic-bezier(.2,0,0,1)"
    },
    quick: {
      ms: 160,
      ease: "cubic-bezier(.2,0,0,1)"
    },
    standard: {
      ms: 240,
      ease: "cubic-bezier(.2,0,0,1)"
    },
    emphasized: {
      ms: 360,
      ease: "cubic-bezier(.32,.72,0,1)"
    },
    exit: {
      ms: 200,
      ease: "cubic-bezier(.4,0,1,1)"
    },
    fade: {
      ms: 150,
      "tab-shift": 8
    },
    count: {
      ms: 400,
      ease: "ease-out",
      "on-first-load": !1
    },
    "check-draw": {
      ms: 300,
      ease: "ease-out"
    },
    "reveal-delay": {
      ms: 80
    },
    growth: {
      ms: 400,
      ease: "ease-out",
      once: !0
    },
    stagger: {
      ms: 20,
      "max-items": 6,
      "only-first-entry": !0
    },
    "ask-think-step": {
      ms: 240,
      pause: 120
    },
    splash: {
      ms: 600
    },
    spinner: {
      ms: 800,
      ease: "linear"
    },
    "skeleton-pulse": {
      ms: 1400,
      ease: "ease-in-out",
      from: 1,
      to: 0.55,
      "show-after": 300,
      "min-visible": 500
    },
    toast: {
      ms: 3e3,
      "with-action-ms": 5e3,
      "enter-shift": 16
    },
    "sheet-dismiss": {
      "drag-ratio": 0.3,
      "velocity-px-per-ms": 0.6
    },
    "sheet-open-settle": {
      ms: 350
    },
    "press-cancel-px": 8,
    "response-max-ms": 100,
    "pending-delay": 300,
    landed: {
      ms: 1200,
      ease: "ease-out",
      from: "brand-signal-tint",
      to: "transparent",
      once: !0
    },
    "drag-lift": {
      scale: 1.04,
      elevation: "float"
    },
    "hold-confirm": {
      ms: 600
    },
    "save-hold": {
      ms: 200
    },
    "save-hold-reduced": {
      ms: 500
    },
    brand: {
      welcome: {
        ms: 900,
        ease: "cubic-bezier(.65,0,.35,1)"
      },
      invite: {
        "tip-ms": 5e3
      }
    }
  },
  breakpoint: {
    "phone-min": 360,
    "phone-max": 430,
    "tablet-min": 744,
    "content-max": 720
  },
  quality: {
    "font-layout-shift-max-px": 2,
    "fps-min": 60,
    "text-scale-max": 2,
    "max-badges-per-screen": 6,
    "max-overview-items": 5,
    "max-tile-facts": 2,
    "max-signal-per-screen": 4,
    "max-signal-per-component": 1,
    "max-hub-sections": 6,
    "max-text-lines": 2,
    "max-inline-table-rows": 5,
    "slide-confirm-ratio": 0.8,
    "viewer-zoom-min": 1,
    "viewer-zoom-max": 4,
    "viewer-zoom-step": 1.5,
    "timeline-default-range": [
      8,
      20
    ],
    "voice-max-seconds": 60,
    "voice-warning-seconds": 50,
    "search-debounce-ms": 250,
    "recent-searches-max": 5,
    "invite-tip-per-week": 2,
    "invite-tip-dismiss-limit": 2,
    "invite-tip-pause-days": 14,
    "invite-tip-max-total": 6,
    "invite-tip-tap-guard-ms": 500
  }
};
function _e(t) {
  let n = Ce;
  for (const a of t.split("."))
    n = n[a];
  return n;
}
const _a = {
  // ---------------------------------------------------------------- B1 finance
  "fund.lastMovement": { kind: "badge", text: "آخر حركة:" },
  "fund.cashDrawer": { kind: "badge", text: "درج الكاش" },
  "fund.bankAccount": { kind: "badge", text: "الحساب البنكي" },
  "fund.walletName": { kind: "badge", text: "المحفظة" },
  "fund.balanceWord": { kind: "screen-reader", text: "الرصيد" },
  "fund.negativeBalance": { kind: "badge", text: "رصيد سالب" },
  "debt.forYou": { kind: "badge", text: "لك" },
  "debt.againstYou": { kind: "badge", text: "عليك" },
  "debt.dueOn": { kind: "help", text: "يستحق {date}" },
  "debt.overdue": { kind: "badge", text: "متأخر" },
  "debt.settled": { kind: "badge", text: "سُدّد" },
  "metric.weekIn": { kind: "title", text: "الداخل هذا الأسبوع" },
  "payment.paid": { kind: "badge", text: "دُفع" },
  "payment.remaining": { kind: "badge", text: "بقي" },
  "sr.listSeparator": { kind: "screen-reader", text: "، " },
  "sr.movementRowOut": { kind: "screen-reader", text: "خارج" },
  "sr.movementRowIn": { kind: "screen-reader", text: "داخل" },
  "transfer.arrow": { kind: "badge", text: "←" },
  "sr.transferFrom": { kind: "screen-reader", text: "تحويل من {from} إلى {to}" },
  "sr.fundHasDraft": { kind: "screen-reader", text: "فيه مسودة" },
  "sr.debtProgress": { kind: "screen-reader", text: "دُفع {paid} من {total}" },
  "title.funds": { kind: "title", text: "الصناديق" },
  "title.debts": { kind: "title", text: "الديون" },
  "state.negativeBalance": { kind: "badge", text: "رصيد سالب" },
  "state.opened": { kind: "badge", text: "فُتح:" },
  "state.pressed": { kind: "badge", text: "مرات الضغط:" },
  "lab.h.movementRow": { kind: "title", text: "صف حركة مالية" },
  "lab.h.transferRow": { kind: "title", text: "صف تحويل صندوقين" },
  "lab.h.fundCard": { kind: "title", text: "بطاقة صندوق ورصيده" },
  "lab.h.debtCard": { kind: "title", text: "بطاقة دين ودفعاته" },
  "lab.h.debtSummary": { kind: "title", text: "ملخص الديون" },
  "lab.h.paymentProgress": { kind: "title", text: "شريط تقدم السداد" },
  "lab.h.financeCompose": { kind: "title", text: "تركيب شاشة المالية" },
  // ------------------------------------- B1 (ROLLOUT-1 2.3): the action row P6.1
  "lab.h.actionRow": { kind: "title", text: "صف الأفعال (P6.1)" },
  "actionRow.ordersPrimary": { kind: "button", text: "أضف طلباً لليوم" },
  "actionRow.ordersPrimaryThursday": { kind: "help", text: "أضف طلباً ليوم الخميس" },
  "actionRow.ordersSecondary": { kind: "button", text: "المنتجات" },
  "actionRow.bookDelivery": { kind: "button", text: "احجز توصيلاً" },
  "actionRow.driverBalances": { kind: "button", text: "مبالغ لدى السائقين" },
  "actionRow.ordersGroup": { kind: "screen-reader", text: "إجراءات الطلبات" },
  "actionRow.deliveryGroup": { kind: "screen-reader", text: "إجراءات التوصيل" },
  "actionRow.addFull": { kind: "screen-reader", text: "أضف طلباً ليوم الخميس 24/12/2026" },
  "actionRow.heroPendingYou": { kind: "badge", text: "بانتظار قرارك" },
  "state.oneButton": { kind: "badge", text: "زر واحد" },
  "state.twoButtons": { kind: "badge", text: "زران" },
  "state.withHero": { kind: "help", text: "مع بطل — الأول tone=anchor" },
  "state.noHero": { kind: "help", text: "بلا بطل — الأول primary" },
  "state.rowDisabled": { kind: "badge", text: "الأول معطّل" },
  // -------------------------------------------------- B2 orders & appointments
  "order.delivery": { kind: "badge", text: "التسليم" },
  "order.deliver": { kind: "button", text: "سلّم الطلب" },
  "order.duration": { kind: "badge", text: "موعد بمدة" },
  "order.today": { kind: "badge", text: "اليوم" },
  "order.tomorrow": { kind: "badge", text: "غداً" },
  "order.yesterday": { kind: "badge", text: "أمس" },
  "agenda.noTime": { kind: "title", text: "بلا وقت" },
  "agenda.emptyDay": { kind: "empty", text: "مواعيد هذا اليوم تظهر هنا." },
  "agenda.emptyAll": { kind: "empty", text: "لا عناصر في هذه الفترة." },
  "slot.morning": { kind: "title", text: "صباحاً" },
  "slot.evening": { kind: "title", text: "مساءً" },
  "slot.empty": { kind: "empty", text: "لا أوقات متاحة في هذا اليوم." },
  "minute.one": { kind: "badge", text: "دقيقة" },
  "minute.few": { kind: "badge", text: "دقائق" },
  "hour.one": { kind: "badge", text: "ساعة" },
  "hour.two": { kind: "badge", text: "ساعتان" },
  "hour.few": { kind: "badge", text: "ساعات" },
  "sr.weekStripToday": { kind: "screen-reader", text: "اليوم" },
  "sr.weekStripItems": { kind: "screen-reader", text: "{counted}" },
  "sr.slotUnavailable": { kind: "screen-reader", text: "غير متاح" },
  "sr.statusTrackStages": { kind: "screen-reader", text: "المراحل" },
  "sr.statusTrackStep": { kind: "screen-reader", text: "المرحلة {n} من {m}" },
  "sr.statusTrackOf": { kind: "screen-reader", text: "من {m}" },
  "sr.timelineItems": { kind: "screen-reader", text: "عناصر اليوم بالترتيب" },
  "sr.timelineNow": { kind: "screen-reader", text: "الآن" },
  "orders.listView": { kind: "badge", text: "القائمة" },
  "orders.calendarView": { kind: "badge", text: "التقويم" },
  "orders.all": { kind: "badge", text: "الكل" },
  "orders.active": { kind: "badge", text: "الجارية" },
  "orders.log": { kind: "badge", text: "السجل" },
  "state.selected": { kind: "badge", text: "المحدد:" },
  "lab.h.orderCard": { kind: "title", text: "بطاقة طلب" },
  "lab.h.weekStrip": { kind: "title", text: "شريط أيام الأسبوع" },
  "lab.h.dayTimeline": { kind: "title", text: "جدول اليوم بالساعات" },
  "lab.h.agendaList": { kind: "title", text: "قائمة عناصر بالأيام" },
  "lab.h.slotPicker": { kind: "title", text: "أوقات متاحة للاختيار" },
  "lab.h.ordersCompose": { kind: "title", text: "تركيب شاشة الطلبات" },
  // ---------------------------------------------------------------- B3 delivery
  "delivery.to": { kind: "badge", text: "إلى" },
  "delivery.fromWord": { kind: "badge", text: "من" },
  "delivery.from": { kind: "help", text: "من {area} · {desc}" },
  "delivery.reviewQuotes": { kind: "button", text: "راجع العروض" },
  "quote.offerFrom": { kind: "screen-reader", text: "عرض من {label}" },
  "quote.approved": { kind: "screen-reader", text: "معتمد" },
  "quote.resultSentence": { kind: "help", text: "بالقبول يبدأ السائق المهمة." },
  "quote.accept": { kind: "button", text: "اقبل العرض" },
  "quote.reject": { kind: "button", text: "ارفض" },
  "quote.expiry": { kind: "help", text: "ينتهي {time}" },
  "quote.expiringSoon": { kind: "badge", text: "ينتهي قريباً" },
  "quote.acceptOutcome": { kind: "help", text: "بالقبول يبدأ السائق المهمة." },
  "quote.rejected": { kind: "badge", text: "مرفوض" },
  "quote.superseded": { kind: "badge", text: "مستبدل" },
  "quote.expired": { kind: "badge", text: "انتهى" },
  "issue.title": { kind: "title", text: "تعذّر التسليم" },
  "issue.reason": { kind: "badge", text: "السبب" },
  "issue.proposed": { kind: "badge", text: "الإجراء المقترح" },
  "issue.awaitingOwner": { kind: "help", text: "بانتظار موافقة المالك" },
  "issue.agreedAt": { kind: "help", text: "وافقت · {time}" },
  "issue.rejectedAt": { kind: "help", text: "رفضت · {time}" },
  "contact.call": { kind: "button", text: "اتصل" },
  "contact.whatsapp": { kind: "button", text: "واتساب" },
  "contact.marketNote": { kind: "help", text: "الشراء والتواصل خارج Micro." },
  "contact.copyNumber": { kind: "button", text: "انسخ رقم {name}" },
  "contact.copied": { kind: "help", text: "انتهى النسخ" },
  "contact.callSheetTitle": { kind: "title", text: "اتصل بـ{name}" },
  "contact.cannotCallHere": { kind: "help", text: "لا يمكن الاتصال من هذا الجهاز." },
  "contact.copyNumberAction": { kind: "button", text: "انسخ الرقم" },
  "contact.callFromDevice": { kind: "help", text: "اتصل من هاتفك بعد النسخ" },
  "contact.closeSheet": { kind: "button", text: "أغلق" },
  "contact.a5Number": { kind: "help", text: "أ5: سطر الرقم مع النسخ" },
  "contact.a5NumberDriver": { kind: "help", text: "أ5: الرقم عند السائق (56)" },
  "contact.a5Message": { kind: "help", text: "أ5: رسالة واتساب جاهزة" },
  "contact.a5WaLabel": { kind: "help", text: "أ5: تسمية واتساب مخصصة" },
  "contact.a5WaLabelValue": { kind: "button", text: "ذكّره عبر واتساب" },
  "contact.a5CallOnly": { kind: "help", text: "أ5: الاتصال وحده (قنوات)" },
  "contact.a5NoCall": { kind: "help", text: "أ5: جهاز لا يتصل — ورقة" },
  // ---------------- B3 (ROLLOUT-1 2.3): ContactBar options, market 2.1.7
  "contact.outOfHours": { kind: "help", text: "خارج ساعات التواصل ({hours})، قد يتأخر الرد." },
  "contact.dailyLimit": { kind: "help", text: "تجاوزت حد التواصل اليومي. حاول غداً." },
  "contact.numberError": { kind: "error", text: "تعذّر الوصول للرقم. حاول مرة أخرى." },
  "contact.copiedSr": { kind: "screen-reader", text: "نُسخ الرقم" },
  "contact.m09Sticky": { kind: "help", text: "M-09: ثابت أسفل الشاشة الفرعية" },
  "contact.a9Primary": { kind: "help", text: "A9: القناة الممتلئة أولاً" },
  "contact.a9Status": { kind: "help", text: "A9: سطر حالة فوق الزرين" },
  "contact.a9NumberBottom": { kind: "help", text: "A9: سطر الرقم تحت الزرين" },
  "contact.a9Disabled": { kind: "help", text: "A9: الحد اليومي معطّل" },
  "order.attentionSr": { kind: "screen-reader", text: "مطلوب منك" },
  "order.routeArrow": { kind: "screen-reader", text: "إلى" },
  "order.a6Route": { kind: "help", text: "أ6: صف بمسار" },
  "order.a6Attention": { kind: "help", text: "أ6: مسار + مطلوب منك" },
  "order.a6Full": { kind: "help", text: "أ6: الصف الكامل (2.2.12)" },
  "rating.groupName": { kind: "screen-reader", text: "التقييم" },
  "rating.starOf": { kind: "screen-reader", text: "{value} من 5، {label}" },
  "rating.displayOf": { kind: "screen-reader", text: "{value} من 5" },
  "rating.w1": { kind: "help", text: "سيئ جداً" },
  "rating.w2": { kind: "help", text: "سيئ" },
  "rating.w3": { kind: "help", text: "جيد" },
  "rating.w4": { kind: "help", text: "جيد جداً" },
  "rating.w5": { kind: "help", text: "ممتاز" },
  "common.comma": { kind: "screen-reader", text: "،" },
  "rating.a7Title": { kind: "title", text: "النجوم — التقييم (أ7)" },
  "rating.a7Input": { kind: "help", text: "أ7: إدخال بلا قيمة" },
  "rating.a7Input2": { kind: "help", text: "أ7: إدخال قيمة 4" },
  "rating.a7Display": { kind: "help", text: "أ7: عرض 4" },
  "rating.a7DisplayZero": { kind: "help", text: "أ7: عرض بلا قيمة" },
  "route.fullDay": { kind: "help", text: "يوم كامل" },
  "route.srFrom": { kind: "screen-reader", text: "من:" },
  "route.srTo": { kind: "screen-reader", text: "إلى:" },
  "route.srBefore": { kind: "screen-reader", text: "لم يُستلم بعد" },
  "route.srCarrying": { kind: "screen-reader", text: "مع السائق" },
  "route.srDelivered": { kind: "screen-reader", text: "سُلِّم" },
  "route.openMaps": { kind: "help", text: "افتح عنوان {area} في الخرائط" },
  "route.a8Title": { kind: "title", text: "مسار التوصيل (أ8)" },
  "route.a8Before": { kind: "help", text: "أ8: قبل الجلب" },
  "route.a8Carrying": { kind: "help", text: "أ8: مع السائق" },
  "route.a8Problem": { kind: "help", text: "أ8: تعذّر" },
  "route.a8Delivered": { kind: "help", text: "أ8: سُلِّم" },
  "route.a8Compact": { kind: "help", text: "أ8: السطر المضغوط" },
  "route.a8Provinces": { kind: "help", text: "أ8: المحافظات" },
  "route.a8FullDay": { kind: "help", text: "أ8: يوم كامل" },
  "route.a8MapsQuery": { kind: "help", text: "أ8: روابط الخرائط (د1)" },
  "driver.self": { kind: "badge", text: "أنت" },
  "driver.newDriver": { kind: "badge", text: "سائق جديد" },
  "driver.fixedRoute": { kind: "badge", text: "خط ثابت" },
  "driver.favoriteOf": { kind: "screen-reader", text: "أضف {name} إلى المفضلين" },
  "driver.a9Title": { kind: "title", text: "بطاقة السائق (أ9)" },
  "driver.a9Normal": { kind: "help", text: "أ9: سكون (مع مفضل)" },
  "driver.a9New": { kind: "help", text: "أ9: سائق جديد" },
  "driver.a9Self": { kind: "help", text: "أ9: أنت" },
  "driver.a9Route": { kind: "help", text: "أ9: مع إشارة الخط" },
  "driver.a9Preview": { kind: "help", text: "أ9: معاينة" },
  "driver.a9Fallback": { kind: "help", text: "أ9: بلا صورة (الحرف)" },
  "driver.a9PhotoFailed": { kind: "help", text: "أ9: فشل الصورة (الحرف)" },
  "driver.a9Fav": { kind: "help", text: "أ9: مفضّل محبوب" },
  "driver.a9Guest": { kind: "help", text: "أ9: زائر (بلا قلب)" },
  "nextAction.region": { kind: "screen-reader", text: "الخطوة التالية" },
  /* B3 (ت8، القرار 23): the card's label line specimen label. */
  "nextAction.a10Label": { kind: "help", text: "أ10: تسمية ت8 — بانتظار قرارك" },
  "nextAction.a10Title": { kind: "title", text: "الخطوة التالية (أ10)" },
  "nextAction.a10Confirm": { kind: "help", text: "أ10: قرار (مؤكد)" },
  "nextAction.a10Suggest": { kind: "help", text: "أ10: مع اقتراح مفتوح" },
  "nextAction.a10Own": { kind: "help", text: "أ10: الطرف المقترِح" },
  "nextAction.a10Saving": { kind: "help", text: "أ10: إرسال وحفظ" },
  "nextAction.a10Skeleton": { kind: "help", text: "أ10: تحميل" },
  "nextAction.a10NoAsk": { kind: "help", text: "أ10: بلا مطلوب من هذا الطرف" },
  "nextAction.suggestionRows": { kind: "help", text: "الحالي · المقترح" },
  /* جولة التصليح، عيب 40 (مواصفة التوصيل 3.3 — O-05 §الترتيب العام 5):
     سطر السعر في بداية شريط نموذج الحجز — «السعر المتوقع» وتحته
     Money compact، خانة معلومات غير تفاعلية. */
  "booking.expectedPrice": { kind: "badge", text: "السعر المتوقع" },
  "booking.driverSetsPrice": { kind: "help", text: "يحدد السائق السعر" },
  "evidence.title": { kind: "title", text: "إثبات التسليم" },
  "evidence.takePhoto": { kind: "button", text: "التقط صورة" },
  "evidence.codeLabel": { kind: "help", text: "الرمز من المستلم" },
  "evidence.ownerSentence": { kind: "help", text: "المالك يؤكد التسليم." },
  "evidence.confirm": { kind: "button", text: "أكّد التسليم" },
  "evidence.codeError": { kind: "error", text: "الرمز غير صحيح. اسأل المستلم مرة أخرى." },
  "evidence.entered": { kind: "help", text: "أُدخل الرمز ✓" },
  "evidence.retake": { kind: "help", text: "أعد الالتقاط" },
  "evidence.photoMissing": { kind: "help", text: "لم تُلتقط بعد" },
  "evidence.photoTaken": { kind: "help", text: "صورة مُلتقطة" },
  "location.openMaps": { kind: "button", text: "افتح في الخرائط" },
  "job.priceLabel": { kind: "badge", text: "سعرك" },
  "job.sendQuote": { kind: "button", text: "أرسل العرض" },
  "job.cannotDeliver": { kind: "button", text: "لم أستطع التسليم" },
  "job.sendToOwner": { kind: "button", text: "أرسل للمالك" },
  "job.slideDelivered": { kind: "button", text: "اسحب: تمّ التسليم" },
  "driver.pending": { kind: "badge", text: "بانتظار الاعتماد" },
  "driver.approved": { kind: "badge", text: "معتمد" },
  "driver.rejected": { kind: "badge", text: "مرفوض" },
  "driver.pendingSentence": { kind: "help", text: "طلبك قيد المراجعة. ستصلك الطلبات بعد الاعتماد." },
  "sr.contactCall": { kind: "screen-reader", text: "اتصل بـ{name}" },
  "sr.contactWhatsapp": { kind: "screen-reader", text: "واتساب {name}، يفتح تطبيقاً آخر" },
  "sr.openMaps": { kind: "screen-reader", text: "افتح العنوان في الخرائط، يفتح تطبيقاً آخر" },
  "sr.jobTrack": { kind: "screen-reader", text: "مراحل التوصيل: المرحلة {current} من {total}" },
  "sr.evidenceNotTaken": { kind: "screen-reader", text: "لم تُلتقط بعد" },
  "sr.evidencePhoto": { kind: "screen-reader", text: "صورة" },
  "state.assigned": { kind: "badge", text: "سائق معيّن" },
  "state.decided": { kind: "badge", text: "بعد القرار" },
  "state.awaitingOwner": { kind: "badge", text: "بانتظار المالك" },
  "state.driverBlocked": { kind: "badge", text: "تعذّر" },
  "state.driverActive": { kind: "badge", text: "قيد التنفيذ" },
  "state.driver": { kind: "badge", text: "السائق" },
  "state.stage": { kind: "badge", text: "المرحلة" },
  "visitor.locked": { kind: "badge", text: "زائر" },
  "delivery.requests": { kind: "badge", text: "الطلبات" },
  "delivery.drivers": { kind: "badge", text: "السائقون" },
  "delivery.myBookings": { kind: "badge", text: "حجوزاتي" },
  "delivery.bookingDetail": { kind: "badge", text: "تفاصيل الحجز" },
  "delivery.fFrom": { kind: "button", text: "من: أي محافظة" },
  "delivery.fTo": { kind: "button", text: "إلى: أي محافظة" },
  "delivery.fToday": { kind: "button", text: "اليوم: أي يوم" },
  "delivery.fCar": { kind: "button", text: "السيارة: أي نوع" },
  "delivery.fFavorites": { kind: "badge", text: "المفضلون" },
  "delivery.resultCount": { kind: "help", text: "12 سائقاً" },
  "delivery.priceChange": { kind: "badge", text: "سعر جديد" },
  "delivery.arrived": { kind: "badge", text: "وصل" },
  "delivery.approve": { kind: "button", text: "وافق" },
  "delivery.allFine": { kind: "button", text: "كل شيء سليم" },
  "delivery.upcoming": { kind: "title", text: "القادمة" },
  "delivery.stConfirmed": { kind: "badge", text: "مؤكد" },
  "delivery.stAwaiting": { kind: "badge", text: "بانتظار السائق" },
  "delivery.deadlineLine": { kind: "help", text: "ينتهي الرد بعد ساعتين" },
  "delivery.waMessage": { kind: "help", text: "مرحباً عمر، سؤال عن الطلب 20931" },
  "delivery.plateLabel": { kind: "badge", text: "اللوحة 23-4567" },
  "delivery.plateHint": { kind: "help", text: "تأكد منها قبل تسليم الغرض." },
  "delivery.orderType": { kind: "badge", text: "توصيل" },
  "delivery.pickupAt": { kind: "help", text: "الجلب" },
  "delivery.arriveBy": { kind: "help", text: "الوصول" },
  "delivery.loadLabel": { kind: "help", text: "الحمولة" },
  "delivery.driverView": { kind: "badge", text: "وضع السائق" },
  "lab.h.deliveryRequestCard": { kind: "title", text: "بطاقة طلب توصيل" },
  "lab.h.quoteCard": { kind: "title", text: "بطاقة عرض سعر" },
  "lab.h.statusTrack": { kind: "title", text: "مسار الحالة" },
  "lab.h.jobTrack": { kind: "title", text: "مسار مراحل التوصيل" },
  "lab.h.issueProposalCard": { kind: "title", text: "مقترح تعذّر التسليم" },
  "lab.h.contactBar": { kind: "title", text: "اتصال وواتساب" },
  "lab.h.evidenceSlot": { kind: "title", text: "إثبات التسليم" },
  "lab.h.locationSlot": { kind: "title", text: "عنوانا من وإلى" },
  "lab.h.driverJobCard": { kind: "title", text: "مهمة السائق الحالية" },
  "lab.h.driverApprovalStatus": { kind: "title", text: "حالة اعتماد السائق" },
  "lab.h.deliveryCompose": { kind: "title", text: "تركيب شاشة التوصيل" },
  // ------------------------------------------------------------------ B4 market
  "listing.perUnit": { kind: "badge", text: "/ {unit}" },
  "listing.from": { kind: "badge", text: "من" },
  "listing.unavailable": { kind: "badge", text: "غير متوفر" },
  "listing.byRequest": { kind: "badge", text: "بالطلب" },
  "tier.from": { kind: "badge", text: "من" },
  "tier.to": { kind: "badge", text: "إلى" },
  "tier.pricePerUnit": { kind: "badge", text: "السعر للعبوة" },
  "tier.andAbove": { kind: "badge", text: "فما فوق" },
  "tier.tableName": { kind: "title", text: "شرائح السعر" },
  "supplier.oneOffer": { kind: "badge", text: "عرض واحد" },
  "supplier.twoOffers": { kind: "badge", text: "عرضان" },
  "supplier.offers": { kind: "badge", text: "{n} عروض" },
  "supplier.offersMany": { kind: "badge", text: "{n} عرضاً" },
  "gallery.imageOf": { kind: "screen-reader", text: "صورة {current} من {total}" },
  "gallery.prev": { kind: "screen-reader", text: "السابق" },
  "gallery.next": { kind: "screen-reader", text: "التالي" },
  "gallery.close": { kind: "screen-reader", text: "أغلق الصور" },
  "gallery.zoomIn": { kind: "screen-reader", text: "كبّر" },
  "gallery.zoomOut": { kind: "screen-reader", text: "صغّر" },
  "gallery.loadFailed": { kind: "error", text: "لم تُحمَّل الصورة." },
  "report.title": { kind: "title", text: "أبلغ عن العرض" },
  "report.details": { kind: "badge", text: "تفاصيل" },
  "report.detailsOptional": { kind: "help", text: "اختياري" },
  "report.send": { kind: "button", text: "أرسل البلاغ" },
  "report.chooseReason": { kind: "error", text: "اختر سبب البلاغ" },
  "report.sent": { kind: "success", text: "أُرسل البلاغ" },
  "editor.photos": { kind: "badge", text: "الصور" },
  "editor.listingName": { kind: "badge", text: "اسم العرض" },
  "editor.unit": { kind: "badge", text: "العبوة" },
  "editor.singlePrice": { kind: "badge", text: "سعر واحد" },
  "editor.tiers": { kind: "badge", text: "شرائح" },
  "editor.pricePerUnit": { kind: "badge", text: "السعر للعبوة" },
  "editor.sendReview": { kind: "button", text: "أرسل للمراجعة" },
  "editor.sendEdit": { kind: "button", text: "أرسل التعديل" },
  "editor.editTitle": { kind: "title", text: "عدّل العرض" },
  "editor.newTitle": { kind: "title", text: "عرض جديد" },
  "editor.unitHint": { kind: "placeholder", text: "كرتونة 12 قطعة" },
  "editor.priceMode": { kind: "badge", text: "السعر" },
  "editor.available": { kind: "badge", text: "متوفر" },
  "editor.description": { kind: "badge", text: "الوصف" },
  "editor.nameRequired": { kind: "error", text: "اكتب اسم العرض." },
  "editor.unitRequired": { kind: "error", text: "اكتب العبوة." },
  "editor.priceRequired": { kind: "error", text: "اكتب السعر." },
  "editor.photoRequired": { kind: "error", text: "أضف صورة واحدة على الأقل." },
  "listing.reviewPending": { kind: "badge", text: "قيد المراجعة" },
  "listing.approved": { kind: "badge", text: "معتمد" },
  "listing.rejected": { kind: "badge", text: "مرفوض" },
  "listing.editPending": { kind: "help", text: "تعديل قيد المراجعة" },
  "listing.editRejected": { kind: "badge", text: "رُفض التعديل" },
  "sr.galleryRegion": { kind: "screen-reader", text: "معرض" },
  "sr.tierTable": { kind: "screen-reader", text: "شرائح السعر" },
  "lab.h.listingCard": { kind: "title", text: "بطاقة عرض" },
  "lab.h.gallery": { kind: "title", text: "صور العرض والعارض" },
  "lab.h.priceTierTable": { kind: "title", text: "جدول شرائح السعر" },
  "lab.h.supplierHeader": { kind: "title", text: "رأس صفحة المورد" },
  "lab.h.reportSheet": { kind: "title", text: "ورقة الإبلاغ" },
  "lab.h.listingEditor": { kind: "title", text: "نموذج إنشاء عرض" },
  "lab.h.listingStatusBadge": { kind: "title", text: "شارة حالة العرض" },
  "lab.h.marketCompose": { kind: "title", text: "تركيب شاشة السوق" },
  // ------------------------------- B3 (السوق 2.1.2): شبكة الأقسام M-01
  "lab.h.categoriesGrid": { kind: "title", text: "شبكة الأقسام (M-01)" },
  "market.categoriesGrid": { kind: "help", text: "صفّان من 4، و«المزيد» رابط" },
  "market.categoriesGridRow1": { kind: "help", text: "الافتراضي صف واحد (العمليات)" },
  "market.categoriesGroup": { kind: "screen-reader", text: "الأقسام" },
  // -------------------------------------------------------- B5 review & admin
  "review.newListing": { kind: "badge", text: "عرض جديد" },
  "review.editListing": { kind: "badge", text: "تعديل عرض" },
  "review.newDriver": { kind: "badge", text: "سائق جديد" },
  "review.report": { kind: "badge", text: "بلاغ" },
  "review.sinceAgo": { kind: "help", text: "منذ {duration}" },
  "review.emptyQueue": { kind: "empty", text: "لا شيء ينتظر المراجعة." },
  "review.emptyReports": { kind: "empty", text: "لا بلاغات." },
  "review.beforeApprove": { kind: "title", text: "بنود التحقق" },
  "review.firstListing": { kind: "badge", text: "أول عرض" },
  "review.verificationCall": { kind: "help", text: "أجريت اتصال التحقق مع المورد" },
  "review.tickAllFirst": { kind: "help", text: "أشّر على كل البنود أولاً." },
  "review.decisionReason": { kind: "badge", text: "سبب القرار" },
  "review.approve": { kind: "button", text: "اعتمد العرض" },
  "review.reject": { kind: "button", text: "ارفض العرض" },
  "review.sendRejection": { kind: "button", text: "أرسل الرفض" },
  "review.approvedToast": { kind: "success", text: "اعتُمد العرض" },
  "review.rejectedToast": { kind: "success", text: "رُفض العرض" },
  "review.writeReason": { kind: "error", text: "اكتب سبب القرار." },
  "reportItem.one": { kind: "badge", text: "بلاغ" },
  "reportItem.two": { kind: "badge", text: "بلاغان" },
  "reportItem.few": { kind: "badge", text: "{count} بلاغات" },
  "driverReview.approve": { kind: "button", text: "اعتمد السائق" },
  "driverReview.reject": { kind: "button", text: "ارفض" },
  "driverReview.approvedToast": { kind: "success", text: "اعتُمد السائق" },
  "driverReview.attachments": { kind: "title", text: "المرفقات" },
  "sr.unread": { kind: "screen-reader", text: "غير مقروء" },
  "sr.reviewItems": { kind: "screen-reader", text: "{count} بنود، أُشّر على {ticked}" },
  "lab.h.reviewQueueItem": { kind: "title", text: "صف طابور المراجعة" },
  "lab.h.decisionCard": { kind: "title", text: "ورقة قرار الاعتماد" },
  "lab.h.driverApprovalCard": { kind: "title", text: "ورقة اعتماد سائق" },
  "lab.h.reportItem": { kind: "title", text: "صف عرض مبلَّغاً" },
  "lab.h.reviewCompose": { kind: "title", text: "تركيب شاشة المراجعة" },
  // ------------------------------------------------------------------ B6 Ask
  "ask.title": { kind: "title", text: "Ask Micro" },
  "ask.askMicro": { kind: "badge", text: "اسأل Micro" },
  "ask.contextPrefix": { kind: "help", text: "تسأل عن: {context}" },
  "ask.you": { kind: "screen-reader", text: "أنت:" },
  "ask.notSent": { kind: "error", text: "لم يُرسل" },
  "ask.resend": { kind: "button", text: "أعد الإرسال" },
  "ask.microPrefix": { kind: "screen-reader", text: "Micro:" },
  "ask.incomplete": { kind: "error", text: "لم يكتمل الجواب." },
  "ask.retry": { kind: "button", text: "أعد المحاولة" },
  "ask.howCalculated": { kind: "button", text: "كيف حُسبت؟" },
  "ask.numberSource": { kind: "title", text: "مصدر الرقم" },
  "ask.fullTable": { kind: "button", text: "الجدول كاملاً" },
  "ask.gone": { kind: "help", text: "لم يعد موجوداً" },
  "ask.limitPermission": { kind: "help", text: "هذا خارج صلاحياتك في هذا المشروع." },
  "ask.limitData": { kind: "help", text: "لا أملك بيانات كافية لهذا السؤال." },
  "ask.recordVoice": { kind: "screen-reader", text: "سجّل صوتاً" },
  "ask.send": { kind: "screen-reader", text: "أرسل" },
  "ask.close": { kind: "button", text: "أغلق Ask Micro" },
  "ask.offline": { kind: "error", text: "الاتصال انقطع." },
  "ask.thinkingSr": { kind: "screen-reader", text: "يعمل Micro على الجواب" },
  "sr.howCalculated": { kind: "screen-reader", text: "كيف حُسبت {label}" },
  "sr.askAbout": { kind: "screen-reader", text: "اسأل Micro عن {label}" },
  "lab.h.askPanel": { kind: "title", text: "لوحة المساعد Ask" },
  "lab.h.askContextChip": { kind: "title", text: "رقاقة سياق السؤال" },
  "lab.h.askUserMessage": { kind: "title", text: "رسالة المستخدم" },
  "lab.h.askAnswer": { kind: "title", text: "جواب Micro النصي" },
  "lab.h.askComputedResult": { kind: "title", text: "رقم محسوب ومصدره" },
  "lab.h.askInlineTable": { kind: "title", text: "جدول داخل الجواب" },
  "lab.h.askNavResult": { kind: "title", text: "كائن من الجواب" },
  "lab.h.askDraftCard": { kind: "title", text: "مسودة من الجواب" },
  "lab.h.askLimit": { kind: "title", text: "جواب خارج الصلاحيات" },
  "lab.h.askThinking": { kind: "title", text: "انتظار الجواب" },
  "lab.h.askAboutThis": { kind: "title", text: "زر اسأل عنه" },
  "lab.h.askCompose": { kind: "title", text: "تركيب محادثة Ask" },
  // ----------------------------------------------------------------- B7 charts
  "chart.table": { kind: "screen-reader", text: "جدول" },
  "chart.chart": { kind: "screen-reader", text: "رسم" },
  "chart.empty": { kind: "empty", text: "لا بيانات لهذه الفترة." },
  "chart.thisWeek": { kind: "badge", text: "هذا الأسبوع" },
  "chart.lastWeek": { kind: "badge", text: "الأسبوع الماضي" },
  "chart.other": { kind: "badge", text: "غير ذلك" },
  "chart.all": { kind: "button", text: "الكل" },
  "chart.incomplete": { kind: "help", text: "بيانات غير مكتملة" },
  "chart.incompleteSr": { kind: "screen-reader", text: "بيانات غير مكتملة" },
  "lab.h.chartCard": { kind: "title", text: "غلاف الرسم المشترك" },
  "lab.h.chartBars": { kind: "title", text: "أعمدة مبيعات الأيام" },
  "lab.h.chartNegative": { kind: "title", text: "أعمدة فيها خسارة" },
  "lab.h.chartRanked": { kind: "title", text: "أعلى العملاء بالقيمة" },
  "lab.h.chartLine": { kind: "title", text: "خط تغير سنة" },
  "lab.h.chartStacked": { kind: "title", text: "توزيع الخارج بالنسب" },
  "lab.h.chartCompare": { kind: "title", text: "مقارنة أسبوعين" },
  "lab.h.chartsCompose": { kind: "title", text: "تركيب الرسوم" },
  // ---- MANAGE (plan-B section ب): the §5 catalog literals + MB1's reads ----
  "manage.unknownBalance": { kind: "badge", text: "غير معروف" },
  "manage.emptyPeriod": { kind: "empty", text: "لا بيانات لهذه الفترة." },
  "manage.srTotal": { kind: "screen-reader", text: "المجموع" },
  "manage.srExpand": { kind: "screen-reader", text: "توسيع" },
  "manage.srCollapse": { kind: "screen-reader", text: "طي" },
  "manage.srHasOrders": { kind: "screen-reader", text: "فيه طلبات" },
  "manage.srPrevWeek": { kind: "screen-reader", text: "الأسبوع السابق" },
  "manage.srNextWeek": { kind: "screen-reader", text: "الأسبوع التالي" },
  "manage.srMonth": { kind: "screen-reader", text: "الشهر" },
  "manage.today": { kind: "button", text: "اليوم" },
  "manage.reversalOf": { kind: "help", text: "تلغي حركة {date}" },
  "manage.cancelledOn": { kind: "badge", text: "أُلغيت {date}" },
  "manage.aDeliver": { kind: "button", text: "تم التسليم" },
  "manage.aCollectNow": { kind: "button", text: "حصّل الآن" },
  "manage.aHideTracker": { kind: "button", text: "إخفاء من المتتبّع" },
  "manage.stCancelled": { kind: "badge", text: "ملغى" },
  "manage.stScheduled": { kind: "badge", text: "مجدول" },
  "manage.stLate": { kind: "badge", text: "متأخر" },
  "manage.ageToday": { kind: "badge", text: "اليوم" },
  "manage.ageYesterday": { kind: "badge", text: "أمس" },
  "manage.ageTwoDays": { kind: "badge", text: "منذ يومين" },
  "manage.ageDays": { kind: "help", text: "منذ {days} أيام" },
  "manage.ageDaysAcc": { kind: "help", text: "منذ {days} يوماً" },
  "manage.ageBeforeTwoDays": { kind: "badge", text: "قبل يومين" },
  "manage.ageBeforeDays": { kind: "help", text: "قبل {days} أيام" },
  "manage.ageBeforeDaysAcc": { kind: "help", text: "قبل {days} يوماً" },
  "manage.gonePair": { kind: "screen-reader", text: "{label}، {gone}" },
  "manage.actionPair": { kind: "screen-reader", text: "{action}، {name}" },
  /* B3 (السوق 2.1.9): «⋯» the options button's accessible name — the
     spec reads «خيارات أخرى، {العنوان}». */
  "manage.morePair": { kind: "screen-reader", text: "خيارات أخرى، {name}" },
  "order.srAdLabel": { kind: "screen-reader", text: "الإعلان {number}" },
  "manage.compareSlot": { kind: "screen-reader", text: "{label}: {current} {value}، {previous} {prev}" },
  "manage.arrowSr": { kind: "screen-reader", text: "،" },
  // ---- B5: the review & administration domain (BATCH2-SPECS §6) ----
  "decision.title": { kind: "title", text: "مراجعة العرض" },
  "decision.before": { kind: "title", text: "قبل الاعتماد" },
  "decision.reason": { kind: "badge", text: "سبب الرفض" },
  "decision.reasonOptional": { kind: "help", text: "اختياري مع سبب جاهز" },
  "driver.title": { kind: "title", text: "مراجعة السائق" },
  "report.reasonPrefix": { kind: "screen-reader", text: "السبب: " },
  // ---- MB5 (agent-2): the six manage components' texts. The library
  // components call the CANONICAL §5 keys so the real manage catalog
  // hits them when it flows in; every key here is recorded in REPORT-B
  // under «مفاتيح مانج المضافة في ar-domains» for the merge dedupe.
  "s.quick_actions": { kind: "screen-reader", text: "عمليات سريعة" },
  "sr.suggestions": { kind: "screen-reader", text: "{n} اقتراحات" },
  "sr.expand": { kind: "screen-reader", text: "توسيع" },
  "sr.collapse": { kind: "screen-reader", text: "طي" },
  "sr.read_only": { kind: "screen-reader", text: "للقراءة فقط" },
  "sr.prev_month": { kind: "screen-reader", text: "الشهر السابق" },
  "sr.next_month": { kind: "screen-reader", text: "الشهر التالي" },
  "t.date_today": { kind: "help", text: "التاريخ: اليوم" },
  "t.date_value": { kind: "help", text: "التاريخ: {date}" },
  "sr.month.1": { kind: "screen-reader", text: "كانون الثاني" },
  "sr.month.2": { kind: "screen-reader", text: "شباط" },
  "sr.month.3": { kind: "screen-reader", text: "آذار" },
  "sr.month.4": { kind: "screen-reader", text: "نيسان" },
  "sr.month.5": { kind: "screen-reader", text: "أيار" },
  "sr.month.6": { kind: "screen-reader", text: "حزيران" },
  "sr.month.7": { kind: "screen-reader", text: "تموز" },
  "sr.month.8": { kind: "screen-reader", text: "آب" },
  "sr.month.9": { kind: "screen-reader", text: "أيلول" },
  "sr.month.10": { kind: "screen-reader", text: "تشرين الأول" },
  "sr.month.11": { kind: "screen-reader", text: "تشرين الثاني" },
  "sr.month.12": { kind: "screen-reader", text: "كانون الأول" },
  // Lab-side labels for the MB5 gardens (the §5.1 quick-action literals
  // and the §2.x specimen words).
  "manage.qaSale": { kind: "button", text: "بيع" },
  "manage.qaCollectPay": { kind: "button", text: "تحصيل وسداد" },
  "manage.qaExpense": { kind: "button", text: "مصروف" },
  "manage.qaOwner": { kind: "button", text: "إيداع وسحب" },
  "manage.opSale": { kind: "help", text: "بيع أو طلب" },
  "manage.opCollectPay": { kind: "help", text: "تحصيل وسداد" },
  "manage.opExpense": { kind: "help", text: "مصروف أو شراء" },
  "manage.opOwner": { kind: "help", text: "إيداع وسحب" },
  "manage.aNewOperation": { kind: "button", text: "عملية جديدة" },
  "lab.h.quickActions": { kind: "title", text: "الأزرار السريعة" },
  "lab.h.qaList": { kind: "title", text: "قائمة الورقة" },
  "lab.h.choiceGrid": { kind: "title", text: "شبكة التصنيف" },
  "lab.h.nameField": { kind: "title", text: "اسم بحفر اقتراحات" },
  "lab.h.dateLine": { kind: "title", text: "سطر التاريخ" },
  "lab.h.lineItemRow": { kind: "title", text: "بند في النموذج" },
  "lab.h.reviewCard": { kind: "title", text: "بطاقة مراجعة" },
  "manage.fCategory": { kind: "help", text: "التصنيف" },
  "manage.catMaterials": { kind: "help", text: "مواد وتغليف" },
  "manage.catUtilities": { kind: "help", text: "كهرباء ومياه" },
  "manage.catGas": { kind: "help", text: "غاز" },
  "manage.catRent": { kind: "help", text: "إيجار" },
  "manage.catTransport": { kind: "help", text: "تنقّل" },
  "manage.catAds": { kind: "help", text: "إعلانات" },
  "manage.catTools": { kind: "help", text: "أدوات" },
  "manage.catEquipment": { kind: "help", text: "معدات" },
  "manage.catOther": { kind: "help", text: "أخرى" },
  "manage.fCustomer": { kind: "help", text: "العميل" },
  "manage.fSupplier": { kind: "help", text: "المورد" },
  "manage.fName": { kind: "help", text: "الاسم" },
  "manage.errNameRequired": { kind: "error", text: "الاسم مطلوب." },
  "manage.shortRemaining": { kind: "help", text: "بقي {amount}" },
  "manage.fDate": { kind: "help", text: "التاريخ" },
  "manage.errFutureDate": { kind: "error", text: "لا يمكن اختيار تاريخ في المستقبل." },
  "manage.linesTitle": { kind: "title", text: "البنود" },
  "manage.qtyUnitPiece": { kind: "help", text: "قطعة" },
  "manage.qtyUnitMeter": { kind: "help", text: "م" },
  "manage.qtyUnitKg": { kind: "help", text: "كغ" },
  "manage.aEdit": { kind: "button", text: "تعديل" },
  "lineItem.quantity": { kind: "screen-reader", text: "الكمية" },
  "manage.errQty": { kind: "error", text: "الكمية غير صالحة." },
  "manage.rCancelled": { kind: "button", text: "أُلغي" },
  "manage.rStillOpen": { kind: "button", text: "ما زال قائماً" },
  "manage.rSettled": { kind: "button", text: "سُدّد" },
  "manage.sending": { kind: "help", text: "جارٍ الحفظ…" },
  "manage.failedSave": { kind: "error", text: "تعذّر الحفظ. حاول مرة أخرى." }
}, Da = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, Ea = {
  // --- Buttons and links (BRIEF 24.1: verb + object, ≤ 3 words) ---
  "button.saveMovement": { kind: "button", text: "احفظ الحركة" },
  "button.acceptQuote": { kind: "button", text: "اقبل العرض" },
  "button.recordPayment": { kind: "button", text: "سجّل دفعة" },
  "button.deleteMovement": { kind: "button", text: "احذف الحركة" },
  "button.back": { kind: "button", text: "رجوع" },
  "button.retry": { kind: "button", text: "أعد المحاولة" },
  "button.recordMovement": { kind: "button", text: "سجّل حركة" },
  "button.reviewAndSave": { kind: "button", text: "راجع واحفظ" },
  "button.all": { kind: "button", text: "الكل" },
  "button.undo": { kind: "button", text: "تراجع" },
  "button.howCalculated": { kind: "button", text: "كيف حُسبت؟" },
  "button.hideAmounts": { kind: "button", text: "إخفاء المبالغ" },
  "button.showAmounts": { kind: "button", text: "إظهار المبالغ" },
  "metric.sourceFrom": { kind: "button", text: "من {counted}" },
  // --- Titles (BRIEF 24: ≤ 3 words) ---
  "title.today": { kind: "title", text: "اليوم" },
  "title.needsYou": { kind: "title", text: "يحتاجك" },
  "title.now": { kind: "title", text: "الآن" },
  "confirm.deleteTitle": { kind: "title", text: "تحذف حركة {amount}؟" },
  // --- Badges: status words, nav labels, roles, movement types (≤ 2 words) ---
  "badge.done": { kind: "badge", text: "تمّ" },
  "badge.waiting": { kind: "badge", text: "ينتظر" },
  "badge.problem": { kind: "badge", text: "مشكلة" },
  "badge.info": { kind: "badge", text: "معلومة" },
  "badge.neutral": { kind: "badge", text: "محايد" },
  "badge.cancelled": { kind: "badge", text: "ملغى" },
  "nav.today": { kind: "badge", text: "اليوم" },
  "nav.todayLong": { kind: "badge", text: "مشروع اليوم" },
  "nav.agenda": { kind: "badge", text: "الأجندة" },
  "nav.finance": { kind: "badge", text: "المالية" },
  "nav.orders": { kind: "badge", text: "الطلبات" },
  "nav.delivery": { kind: "badge", text: "التوصيل" },
  "nav.market": { kind: "badge", text: "السوق" },
  "role.owner": { kind: "badge", text: "مالك" },
  "role.supplier": { kind: "badge", text: "مورد" },
  "role.driver": { kind: "badge", text: "سائق" },
  "role.reviewer": { kind: "badge", text: "مراجع" },
  "role.admin": { kind: "badge", text: "مسؤول" },
  "movement.in": { kind: "badge", text: "داخل" },
  "movement.counted": { kind: "badge", text: "32 حركة" },
  "row.sampleTitle": { kind: "title", text: "سلمى الحوراني" },
  "sheet.sampleTitle": { kind: "title", text: "تفاصيل الحركة" },
  // Lab demo sheets (2.1): every pressable opens its real sample sheet
  "sheet.projectTitle": { kind: "title", text: "تبديل المشروع" },
  "sheet.notificationsTitle": { kind: "title", text: "الإشعارات" },
  "sheet.askTitle": { kind: "title", text: "Ask Micro" },
  "sheet.close": { kind: "button", text: "أغلق" },
  "sheet.sourceTitle": { kind: "title", text: "مصدر الرقم" },
  "sheet.allTitle": { kind: "title", text: "كل ما يحتاجك" },
  "sheet.objectTitle": { kind: "title", text: "طلب 1175" },
  "notif.quoteArrived": { kind: "help", text: "وصل عرض سعر من عمر الزعبي" },
  "notif.orderToday": { kind: "help", text: "طلب 1203 موعده اليوم 4:00 م" },
  "notif.paymentIn": { kind: "help", text: "دفعة 30 د من رنا العبادي" },
  "notif.timeAgo": { kind: "help", text: "قبل 5 دقائق" },
  "notif.timeToday": { kind: "badge", text: "9:15 ص" },
  "notif.timeYesterday": { kind: "help", text: "أمس 5:10 م" },
  // NotificationCenter (BATCH2-SPECS §1.23): the «سابقاً» group title
  // and the empty sheet's one sentence (§1.23-8: اليوم، سابقاً).
  "notify.earlier": { kind: "title", text: "سابقاً" },
  "notify.empty": { kind: "empty", text: "الإشعارات تظهر هنا." },
  "ask.placeholder": { kind: "placeholder", text: "اسأل Micro" },
  "ask.amountLabel": { kind: "badge", text: "السؤال" },
  "button.askSend": { kind: "button", text: "أرسل" },
  "kv.orderTitle": { kind: "badge", text: "الطلب" },
  "kv.customer": { kind: "badge", text: "العميل" },
  "kv.delivery": { kind: "badge", text: "التسليم" },
  "kv.phone": { kind: "badge", text: "الهاتف" },
  "title.sheet": { kind: "title", text: "الورقة" },
  "confirm.sampleTitle": { kind: "title", text: "حذف الحركة؟" },
  "confirm.sampleSentence": { kind: "help", text: "ستُحذف الحركة نهائياً ولا يمكن التراجع عنها." },
  "title.confirmSheet": { kind: "title", text: "ورقة التأكيد" },
  "row.sampleCaption": { kind: "help", text: "فستان سهرة · درج الكاش" },
  "row.sampleTime": { kind: "help", text: "10:24 ص" },
  "title.objectRow": { kind: "title", text: "الصف" },
  "state.oneLine": { kind: "badge", text: "سطر واحد" },
  "state.withBadge": { kind: "badge", text: "مع شارة" },
  "title.objectCard": { kind: "title", text: "بطاقة الكائن" },
  "state.withButton": { kind: "badge", text: "مع زر" },
  "title.metric": { kind: "title", text: "المقياس" },
  "title.metricSmall": { kind: "title", text: "المقياس الصغير" },
  "movement.out": { kind: "badge", text: "خارج" },
  "movement.transfer": { kind: "badge", text: "تحويل" },
  // A7 (`mark`† على الصفوف التشغيلية) — تسميات حدائق المختبر.
  "state.markOn": { kind: "badge", text: "بعلامة الطرف" },
  "state.markOff": { kind: "badge", text: "بلا علامة" },
  // --- SaveState (BRIEF 9.5, 11.1 — the four states, verbatim) ---
  "saveState.draft": { kind: "badge", text: "مسودة · لم تُحفظ" },
  "saveState.sending": { kind: "badge", text: "يُرسل…" },
  "saveState.saved": { kind: "badge", text: "حُفظ" },
  "saveState.failed": { kind: "error", text: "لم يُحفظ — أعد المحاولة" },
  // --- Success toasts (BRIEF 24.4: passive past + object, ≤ 5 words) ---
  "toast.movementSaved": { kind: "success", text: "حُفظت الحركة" },
  "toast.movementDeleted": { kind: "success", text: "حُذفت الحركة" },
  "toast.quoteAccepted": { kind: "success", text: "قُبل العرض" },
  "toast.questionSent": { kind: "success", text: "أُرسل السؤال" },
  // Lab-only press responses for samples whose real destination is a full
  // screen the lab page cannot host (tiles → domain tabs, back → previous
  // screen): the Toast IS the documented press response (23.12).
  "toast.opens": { kind: "help", text: "تفتح {area}" },
  // --- InlineBanner / ErrorState (BRIEF 9.5, 11.3, 24.5) ---
  "banner.offline": { kind: "error", text: "الاتصال انقطع" },
  "banner.backOnline": { kind: "help", text: "عاد الاتصال، لديك مسودة" },
  "banner.permission": { kind: "help", text: "هذا خارج صلاحياتك في هذا المشروع" },
  "errorState.loadFailed": { kind: "error", text: "تعذّر تحميل البيانات. أعد المحاولة." },
  "errorState.updatedAt": { kind: "help", text: "آخر تحديث {time}" },
  // --- EmptyState (BRIEF 23.7, 24.6; و-1 item 14: one button max, and
  // none when the header carries the creation button) ---
  "empty.movements": { kind: "empty", text: "حركات اليوم تظهر هنا." },
  "empty.oneButtonMax": { kind: "help", text: "زر واحد كحد أقصى، حين يغيب زر الإنشاء" },
  // --- ConfirmSheet result sentence (BRIEF 24.3) ---
  "confirm.deleteResult": { kind: "help", text: "لن تظهر في رصيد {fund}." },
  // --- Metric delta lines (BRIEF 23.8 + 23.22 hidden form) ---
  "metric.deltaHigher": { kind: "help", text: "{percent} أعلى من أمس" },
  "metric.deltaLower": { kind: "help", text: "{percent} أقل من أمس" },
  "metric.deltaHigherHidden": { kind: "help", text: "أعلى من أمس" },
  "metric.deltaLowerHidden": { kind: "help", text: "أقل من أمس" },
  // --- Money fragments (BRIEF 8; display fragments -> badge) ---
  "money.unit": { kind: "badge", text: "د" },
  "money.forYou": { kind: "badge", text: "لك" },
  "money.againstYou": { kind: "badge", text: "عليك" },
  "money.missing": { kind: "badge", text: "—" },
  "money.hiddenGlyph": { kind: "badge", text: "••••" },
  // --- Lab chrome and state names (plan K27/K32: the lab shows component and
  //     state names only; every word lives here, not in lab source) ---
  "lab.stamp": { kind: "title", text: "مختبر الدفعة الأولى" },
  // 2.2 (owner note §3): section headings in the product owner's language —
  // what it is and when it is used, two or three words; the technical name
  // renders small beside it (lab-title's .lab-tech).
  "lab.h.amountToggle": { kind: "title", text: "زر إخفاء الأرقام" },
  // 3ج.1 — the live override demo (the plan's own example: «سجّل حركة»).
  "title.textOverride": { kind: "title", text: "تجاوز النصوص" },
  "lab.h.textOverride": { kind: "title", text: "نصوص من التطبيق" },
  "lab.overrideHint": { kind: "help", text: "اضغط ليستبدل نص الزر، واضغط ثانية ليعود." },
  "lab.overrideOn": { kind: "button", text: "فعّل التجاوز" },
  "lab.overrideOff": { kind: "button", text: "أعد نص المكتبة" },
  "lab.overrideTarget": { kind: "help", text: "الهدف الحي" },
  "lab.overrideReplacement": { kind: "button", text: "دبّر الحركة" },
  // AmountKeypad (§1.4-7): the SPOKEN names — the visible glyph stays a digit.
  "keypad.srGroup": { kind: "screen-reader", text: "لوحة المبالغ" },
  "keypad.sr0": { kind: "screen-reader", text: "صفر" },
  "keypad.sr1": { kind: "screen-reader", text: "واحد" },
  "keypad.sr2": { kind: "screen-reader", text: "اثنان" },
  "keypad.sr3": { kind: "screen-reader", text: "ثلاثة" },
  "keypad.sr4": { kind: "screen-reader", text: "أربعة" },
  "keypad.sr5": { kind: "screen-reader", text: "خمسة" },
  "keypad.sr6": { kind: "screen-reader", text: "ستة" },
  "keypad.sr7": { kind: "screen-reader", text: "سبعة" },
  "keypad.sr8": { kind: "screen-reader", text: "ثمانية" },
  "keypad.sr9": { kind: "screen-reader", text: "تسعة" },
  "keypad.sr000": { kind: "screen-reader", text: "ثلاثة أصفار" },
  "keypad.srDecimal": { kind: "screen-reader", text: "فاصلة" },
  "keypad.srBackspace": { kind: "screen-reader", text: "احذف" },
  // the keypad lab page (§1.4-10: typing 145.750 through the keys).
  "title.keypad": { kind: "title", text: "لوحة المبالغ" },
  "lab.h.keypad": { kind: "title", text: "لوحة أرقام المبالغ" },
  "lab.keypadHint": { kind: "help", text: "اضغط المفاتيح يدخل المبلغ في الحقل أعلاه." },
  // MovementTypeControl (§1.5): the in/out/transfer switch of the movement
  // form. The group's name is a screen-reader word; the save-time error
  // under the control is a help sentence.
  "movementType.srGroup": { kind: "screen-reader", text: "نوع الحركة" },
  "movementType.choose": { kind: "help", text: "اختر نوع الحركة" },
  "title.movementTypeControl": { kind: "title", text: "نوع الحركة" },
  "lab.h.movementTypeControl": { kind: "title", text: "مبدّل نوع الحركة" },
  "lab.movementTypeHint": { kind: "help", text: "حاول الحفظ بلا اختيار يظهر خطأ الصياغة تحته." },
  // QuantityStepper (§1.6): the stepper's screen-reader words (its only
  // own texts — everything else is the app's label).
  "quantity.increase": { kind: "screen-reader", text: "زيادة" },
  "quantity.decrease": { kind: "screen-reader", text: "إنقاص" },
  "field.quantity": { kind: "badge", text: "الكمية" },
  "title.quantityStepper": { kind: "title", text: "عداد الكمية" },
  "lab.h.quantityStepper": { kind: "title", text: "عداد كمية صحيحة" },
  "lab.quantityHint": { kind: "help", text: "اضغط مطولًا يتسارع العد، واكتب ما تشاء." },
  // DateQuickChips (§1.8): the trailing chip's fixed word and the
  // save-time error line. The quick words (اليوم/أمس/غداً) are the app's
  // item labels; the date format is the component's own contract.
  "dateQuick.other": { kind: "button", text: "تاريخ آخر" },
  "dateQuick.choose": { kind: "help", text: "اختر التاريخ" },
  "dateQuick.chipName": { kind: "screen-reader", text: "{label}، {value}" },
  "field.saleDate": { kind: "badge", text: "تاريخ البيع" },
  "field.dueDate": { kind: "badge", text: "تاريخ الاستحقاق" },
  "field.party": { kind: "badge", text: "اختر العميل" },
  "field.supplierParty": { kind: "badge", text: "المورد" },
  "title.dateQuickChips": { kind: "title", text: "التواريخ السريعة" },
  "lab.h.dateQuickChips": { kind: "title", text: "رقائق تاريخ سريعة" },
  "lab.dateQuickHint": { kind: "help", text: "«تاريخ آخر» يفتح منتقي التطبيق حتى ورقة الشهر." },
  "dateWord.today": { kind: "badge", text: "اليوم" },
  "dateWord.yesterday": { kind: "badge", text: "أمس" },
  "dateWord.tomorrow": { kind: "badge", text: "غداً" },
  "state.customRow": { kind: "badge", text: "تاريخ مخصص" },
  // TimePicker (§1.9 + addendum §2.4): the period words (chip + spoken),
  // the grid titles, the apply action, the save-time error, and the field's
  // spoken name pattern.
  "time.am": { kind: "badge", text: "ص" },
  "time.pm": { kind: "badge", text: "م" },
  "time.amSpoken": { kind: "screen-reader", text: "صباحاً" },
  "time.pmSpoken": { kind: "screen-reader", text: "مساءً" },
  "time.periodGroup": { kind: "screen-reader", text: "الفترة" },
  "time.hour": { kind: "title", text: "الساعة" },
  "time.minutes": { kind: "title", text: "الدقائق" },
  "timePicker.apply": { kind: "button", text: "اعتمد الوقت" },
  "timePicker.choose": { kind: "help", text: "اختر الوقت" },
  "timePicker.srName": { kind: "screen-reader", text: "{label}، {time}" },
  "field.deliveryTime": { kind: "badge", text: "وقت التسليم" },
  "title.timePicker": { kind: "title", text: "منتقي الوقت" },
  "lab.h.timePicker": { kind: "title", text: "حقل موعد بلحظة" },
  "lab.timePickerHint": { kind: "help", text: "اضغط الحقل تفتح الورقة، واعتمد منها." },
  // DurationPicker (addendum §3.3): the duration words per the plural rules
  // of 24.1(8) — one/two bare, 3-10 counted plural, 11+ counted singular,
  // and «ونصف» for the half hour after an hour.
  "duration.hourOne": { kind: "badge", text: "ساعة" },
  "duration.hourTwo": { kind: "badge", text: "ساعتان" },
  "duration.hourFew": { kind: "badge", text: "ساعات" },
  "duration.hourMany": { kind: "badge", text: "ساعة" },
  "duration.minuteOne": { kind: "badge", text: "دقيقة" },
  "duration.minuteTwo": { kind: "badge", text: "دقيقتان" },
  "duration.minuteFew": { kind: "badge", text: "دقائق" },
  "duration.minuteMany": { kind: "badge", text: "دقيقة" },
  "duration.half": { kind: "badge", text: "ونصف" },
  "duration.and": { kind: "badge", text: "و" },
  "duration.common": { kind: "title", text: "مدد شائعة" },
  "duration.other": { kind: "badge", text: "مدة أخرى" },
  "durationPicker.apply": { kind: "button", text: "اعتمد المدة" },
  "durationPicker.srName": { kind: "screen-reader", text: "{label}، {duration}" },
  "field.duration": { kind: "badge", text: "المدة" },
  "title.durationPicker": { kind: "title", text: "منتقي المدة" },
  "lab.h.durationPicker": { kind: "title", text: "حقل مدة الموعد" },
  "lab.durationPickerHint": { kind: "help", text: "المدة تظهر بعد اختيار الوقت، وتُعتمد من الورقة." },
  // PeriodSwitcher (§1.27): the period sizes, the jump words, the size
  // sheet, and the screen-reader names. The spoken forms name the months
  // Levantine through month.1..12 (§0.2-6); the visible month stays
  // MM/YYYY with Western tabular digits.
  "period.day": { kind: "badge", text: "يوم" },
  "period.week": { kind: "badge", text: "أسبوع" },
  "period.month": { kind: "badge", text: "شهر" },
  "period.custom": { kind: "button", text: "فترة مخصصة" },
  "period.apply": { kind: "button", text: "اعرض الفترة" },
  "period.today": { kind: "button", text: "اليوم" },
  "period.thisWeek": { kind: "button", text: "هذا الأسبوع" },
  "period.thisMonth": { kind: "button", text: "هذا الشهر" },
  "period.sheetTitle": { kind: "title", text: "حجم الفترة" },
  "period.sizeGroup": { kind: "screen-reader", text: "حجم الفترة" },
  "period.srName": { kind: "screen-reader", text: "الفترة: {spoken}، غيّر الفترة" },
  "period.spokenTo": { kind: "screen-reader", text: "إلى" },
  "period.srDayPrev": { kind: "screen-reader", text: "اليوم السابق" },
  "period.srDayNext": { kind: "screen-reader", text: "اليوم التالي" },
  "period.srWeekPrev": { kind: "screen-reader", text: "الأسبوع السابق" },
  "period.srWeekNext": { kind: "screen-reader", text: "الأسبوع التالي" },
  "period.srMonthPrev": { kind: "screen-reader", text: "الشهر السابق" },
  "period.srMonthNext": { kind: "screen-reader", text: "الشهر التالي" },
  "period.srCustomPrev": { kind: "screen-reader", text: "الفترة السابقة" },
  "period.srCustomNext": { kind: "screen-reader", text: "الفترة التالية" },
  "title.periodSwitcher": { kind: "title", text: "مبدّل الفترة" },
  "lab.h.periodSwitcher": { kind: "title", text: "تنقّل الفترات" },
  "lab.periodSwitcherHint": { kind: "help", text: "السابق والتالي يتنقّلان، والتسمية تفتح ورقة الحجم." },
  // MonthGrid (§3.5): the grid's spoken month, the cell names, the lab.
  "month.srGrid": { kind: "screen-reader", text: "{month} {year}" },
  "month.srCell": { kind: "screen-reader", text: "{day} {month}، {weekday}" },
  "month.srCellToday": { kind: "screen-reader", text: "{name}، {today}" },
  "month.srCellCount": { kind: "screen-reader", text: "{name}، {counted}" },
  "month.srCellAttention": { kind: "screen-reader", text: "{name}، فيه طلبات متأخرة" },
  // K3.2 (the collapse handle): the button's own names, exactly the
  // standard's words — «اطوِ إلى أسبوع» / «اعرض الشهر كاملاً».
  "month.collapseToWeek": { kind: "button", text: "اطوِ إلى أسبوع" },
  "month.expandToMonth": { kind: "button", text: "اعرض الشهر كاملاً" },
  "datePicker.srName": { kind: "screen-reader", text: "{label}، {date}" },
  // PartyPicker (§1.10): the role words, the add row, the empty line.
  "party.roleClient": { kind: "badge", text: "عميلاً" },
  "party.roleSupplier": { kind: "badge", text: "مورداً" },
  "party.roleParty": { kind: "badge", text: "طرفاً" },
  "party.add": { kind: "badge", text: "أضف «{name}» {role} جديداً" },
  "party.srAdd": { kind: "screen-reader", text: "أضف {name} {role} جديداً" },
  "party.srName": { kind: "screen-reader", text: "{label}، {name}" },
  "party.srNone": { kind: "screen-reader", text: "{label}، لم يُختر" },
  "party.empty": { kind: "empty", text: "العملاء يظهرون هنا. اكتب اسماً لإضافته." },
  "party.choose": { kind: "help", text: "اختر الطرف." },
  // FundPicker (addendum §3.5): the words of the forms.
  "fund.from": { kind: "badge", text: "من:" },
  "fund.to": { kind: "badge", text: "إلى:" },
  "fund.srChip": { kind: "screen-reader", text: "{name}، الرصيد {balance}" },
  "fund.srChipDisabled": { kind: "screen-reader", text: "{name}، هذا صندوق المصدر" },
  "fund.choose": { kind: "help", text: "اختر الصندوق." },
  "title.fundPicker": { kind: "title", text: "منتقي الصندوق" },
  "lab.h.fundPicker": { kind: "title", text: "اختيار الصندوق" },
  "lab.fundPickerHint": { kind: "help", text: "الشكل يتبع عدد الصناديق." },
  "fundLab.oneFund": { kind: "badge", text: "صندوق واحد" },
  "fundLab.chipsFund": { kind: "badge", text: "ثلاثة صناديق" },
  "fundLab.manyFunds": { kind: "badge", text: "خمسة صناديق" },
  "fundLab.transferPair": { kind: "badge", text: "زوج تحويل" },
  // PhotoUploader (§1.11 + addendum §2.3).
  "photo.add": { kind: "button", text: "أضف صورة" },
  "photo.cover": { kind: "badge", text: "الغلاف" },
  "photo.shootNow": { kind: "button", text: "صوّر الآن" },
  "photo.pickFromPhone": { kind: "button", text: "اختر من الهاتف" },
  "photo.changePhoto": { kind: "button", text: "غيّر الصورة" },
  "photo.srSingle": { kind: "screen-reader", text: "صورة السائق" },
  "photo.makeCover": { kind: "button", text: "اجعلها الغلاف" },
  "photo.moveEarlier": { kind: "button", text: "قدّمها" },
  "photo.moveLater": { kind: "button", text: "أخّرها" },
  "photo.delete": { kind: "button", text: "احذف الصورة" },
  "photo.more": { kind: "button", text: "خيارات الصورة" },
  "photo.retry": { kind: "button", text: "أعد المحاولة" },
  "photo.needOne": { kind: "error", text: "أضف صورة واحدة على الأقل." },
  "photo.tooBig": { kind: "error", text: "صورة أكبر من 5 ميغابايت لم تُضف." },
  "photo.badType": { kind: "error", text: "صيغة غير مدعومة. اختر JPEG أو PNG أو WebP." },
  "photo.tooMany": { kind: "error", text: "الحد 6 صور." },
  "photo.srTile": { kind: "screen-reader", text: "صورة {index} من {total}" },
  "photo.srTileCover": { kind: "screen-reader", text: "صورة {index} من {total}، {cover}" },
  "photo.srUploading": { kind: "screen-reader", text: "تُرفع الصورة" },
  "photo.srFailed": { kind: "screen-reader", text: "لم تُرفع الصورة" },
  "photo.srTileFailed": { kind: "screen-reader", text: "{name}، لم تُرفع الصورة" },
  "photo.confirmTitle": { kind: "title", text: "حذف الصورة" },
  "photo.confirmCaption": { kind: "help", text: "لا يمكن التراجع عن الحذف." },
  "title.photoUploader": { kind: "title", text: "رفع الصور" },
  "lab.h.photoUploader": { kind: "title", text: "صور العرض" },
  "lab.photoUploaderHint": { kind: "help", text: "أضف بلاطة، والقائمة من زر الخيارات." },
  // VoiceInput (§1.12 + addendum §2.13).
  "voice.start": { kind: "button", text: "ابدأ التسجيل" },
  "voice.stop": { kind: "button", text: "أنهِ التسجيل" },
  "voice.send": { kind: "button", text: "أرسل" },
  "voice.review": { kind: "badge", text: "راجع النص" },
  "voice.recording": { kind: "badge", text: "يسجّل" },
  "voice.recordingWord": { kind: "badge", text: "يسجّل" },
  "voice.tenLeft": { kind: "help", text: "بقي 10 ثوانٍ" },
  "voice.endedAtMinute": { kind: "help", text: "انتهى التسجيل بعد دقيقة." },
  "voice.heardNothing": { kind: "error", text: "لم يُسمع كلام. حاول مرة أخرى." },
  "voice.permission": { kind: "error", text: "الميكروفون غير مسموح لـMicro. فعّله من إعدادات المتصفح." },
  "voice.started": { kind: "screen-reader", text: "بدأ التسجيل" },
  "voice.ended": { kind: "screen-reader", text: "انتهى التسجيل. راجع النص قبل الإرسال." },
  "title.voiceInput": { kind: "title", text: "الإدخال الصوتي" },
  "lab.h.voiceInput": { kind: "title", text: "تسجيل صوتي" },
  "lab.voiceInputHint": { kind: "help", text: "اضغط الميكروفون للتسجيل، ثم راجع النص." },
  // SlideToConfirm (§1.13).
  "slide.srName": { kind: "screen-reader", text: "{label}، اسحب أو اضغط مطولاً للتأكيد" },
  "slide.confirmCaption": { kind: "help", text: "الخطوة نفسها التي يكملها السحب." },
  "slide.confirmValue": { kind: "button", text: "أنجز الخطوة" },
  "slide.delivered": { kind: "button", text: "اسحب: تمّ التسليم" },
  "title.slideToConfirm": { kind: "title", text: "شريط السحب للتأكيد" },
  "lab.h.slideToConfirm": { kind: "title", text: "تأكيد بالسحب للسائق" },
  "lab.slideToConfirmHint": { kind: "help", text: "خطوة السائق التي تغيّر حالة المهمة." },
  // PriceTierBuilder (§1.14).
  "tier.addRow": { kind: "button", text: "أضف شريحة" },
  "tier.addFirst": { kind: "button", text: "أضف أول شريحة" },
  "tier.saveRow": { kind: "button", text: "احفظ الشريحة" },
  "tier.deleteRow": { kind: "button", text: "احذف الشريحة" },
  "tier.editRow": { kind: "title", text: "عدّل الشريحة" },
  "tier.from": { kind: "badge", text: "من كمية" },
  "tier.to": { kind: "badge", text: "إلى كمية" },
  "tier.price": { kind: "title", text: "السعر للعبوة" },
  "tier.upTo": { kind: "badge", text: "فما فوق" },
  "tier.range": { kind: "title", text: "{from} إلى {to}" },
  "tier.rangeUp": { kind: "title", text: "{from} فما فوق" },
  "tier.srRange": { kind: "screen-reader", text: "من {from} إلى {to}" },
  "tier.srRangeUp": { kind: "screen-reader", text: "من {from} فما فوق" },
  "tier.srRow": { kind: "screen-reader", text: "{range}، {price}" },
  "tier.errorBelow": { kind: "error", text: "اكتب كمية أكبر من {min}" },
  "tier.errorNeedEnd": { kind: "error", text: "اكتب نهاية هذه الشريحة" },
  "tier.confirmTitle": { kind: "title", text: "حذف الشريحة" },
  "tier.confirmCaption": { kind: "help", text: "لا يمكن التراجع عن الحذف." },
  "title.priceTierBuilder": { kind: "title", text: "شرائح السعر" },
  "lab.h.priceTierBuilder": { kind: "title", text: "شرائح سعر المنتج" },
  "lab.priceTierBuilderHint": { kind: "help", text: "أسعار تتغير مع الكمية المطلوبة." },
  // KeyValueList (§1.15).
  "title.keyValueList": { kind: "title", text: "قائمة المفتاح والقيمة" },
  "lab.h.keyValueList": { kind: "title", text: "تفاصيل داخل بئر" },
  "lab.keyValueListHint": { kind: "help", text: "تفاصيل ثابتة: هاتف وعنوان ومبلغ." },
  // DataTable (§1.16).
  "title.dataTable": { kind: "title", text: "جدول البيانات" },
  "lab.h.dataTable": { kind: "title", text: "شرائح بجدول" },
  "lab.dataTableHint": { kind: "help", text: "جدول ثابت: شرائح السعر، والعمود الأول يثبت." },
  // Disclosure (§1.26).
  "title.disclosure": { kind: "title", text: "الموسّع" },
  "lab.h.disclosure": { kind: "title", text: "تفاصيل مخفية بزر" },
  "lab.disclosureHint": { kind: "help", text: "عنوان يوسّع محتوى ثانويًا ويطويه." },
  // ActivityLog (§1.18).
  "activity.fullLog": { kind: "title", text: "السجل كاملاً" },
  "title.activityLog": { kind: "title", text: "سجل الأحداث" },
  "lab.h.activityLog": { kind: "title", text: "سجل الكائن" },
  "lab.activityLogHint": { kind: "help", text: "أحدث خمسة أحداث، والباقي بالموسّع." },
  // LinkedObjects (ADDENDUM §3.6).
  "linked.section": { kind: "title", text: "مرتبط بـ" },
  "linked.add": { kind: "button", text: "اربط كائناً" },
  "linked.unlink": { kind: "button", text: "افصل الربط" },
  "linked.types": { kind: "title", text: "النوع" },
  "linked.nothing": { kind: "empty", text: "لا كائنات مطابقة." },
  "linked.linked": { kind: "badge", text: "مرتبط" },
  "title.linkedObjects": { kind: "title", text: "الكائنات المرتبطة" },
  "lab.h.linkedObjects": { kind: "title", text: "ربط الكائنات" },
  "lab.linkedObjectsHint": { kind: "help", text: "رقائق داخل البطاقة، وصفوف وزر ربط بالورقة." },
  "lab.linkedDetail": { kind: "title", text: "تفاصيل الكائن" },
  // ErrorState (§1.21).
  "errorState.offline": { kind: "error", text: "لم تُحمَّل الصفحة. الاتصال انقطع." },
  "errorState.later": { kind: "error", text: "لم تُحمَّل الصفحة. حاول بعد قليل." },
  "errorState.retry": { kind: "button", text: "أعد المحاولة" },
  "errorState.updateFailed": { kind: "error", text: "تعذّر التحديث" },
  "title.errorState": { kind: "title", text: "حالة الفشل" },
  "lab.h.errorState": { kind: "title", text: "فشل تحميل المحتوى" },
  "lab.errorStateHint": { kind: "help", text: "جملة وزر إعادة، أو شريط فوق بيانات سابقة." },
  // PermissionNotice (§1.22) — the spec's own sentence verbatim (with the
  // full stop), distinct from banner.permission (InlineBanner's shorter
  // form without it).
  "permissionNotice.sentence": { kind: "help", text: "هذا خارج صلاحياتك في هذا المشروع." },
  "title.permissionNotice": { kind: "title", text: "إشعار الصلاحيات" },
  "lab.h.permissionNotice": { kind: "title", text: "محتوى خارج الصلاحية" },
  "lab.permissionNoticeHint": { kind: "help", text: "بئر بأيقونة مقفلة وجملة، بلا زر." },
  "lab.permissionDriver": { kind: "help", text: "المالية خارج صلاحيات دورك." },
  // ObjectSheet (§1.19).
  "title.objectSheet": { kind: "title", text: "تفاصيل الكائن" },
  "lab.h.objectSheet": { kind: "title", text: "ورقة الكائن" },
  "lab.objectSheetHint": { kind: "help", text: "الرأس والأجزاء والخطوة التالية بحالاتها." },
  "lab.objectSheetMore": { kind: "button", text: "خيارات الكائن" },
  "lab.objectSheetNext": { kind: "button", text: "أكمل الطلب" },
  "lab.objectSheetEdit": { kind: "button", text: "تعديل الطلب" },
  "lab.objectSheetDelete": { kind: "button", text: "حذف الطلب" },
  "confirm.deleteOrderTitle": { kind: "title", text: "تحذف الطلب؟" },
  "toast.orderCompleted": { kind: "success", text: "اكتمل الطلب" },
  "toast.orderDeleted": { kind: "success", text: "حُذف الطلب" },
  "state.error": { kind: "badge", text: "خطأ" },
  "state.locked": { kind: "badge", text: "مقفل" },
  // GoogleSignInSlot (§1.25).
  "googleSlot.error": { kind: "error", text: "لم يتم الدخول. حاول مرة أخرى." },
  "title.googleSlot": { kind: "title", text: "خانة دخول Google" },
  "lab.h.googleSlot": { kind: "title", text: "دخول Google" },
  "lab.googleSlotHint": { kind: "help", text: "حاوية زر Google وحدها، وهيكل ثم سطر خطأ." },
  "lab.googleSlotBar": { kind: "badge", text: "وضع الشريط" },
  // LockedDetails (§1.20).
  "lockedDetails.sentence": { kind: "help", text: "سجّل الدخول لرؤية السعر وطرق التواصل." },
  "lockedDetails.srFull": { kind: "screen-reader", text: "السعر وطرق التواصل تظهر بعد تسجيل الدخول" },
  "lockedDetails.srCompact": { kind: "screen-reader", text: "السعر يظهر بعد تسجيل الدخول" },
  "title.lockedDetails": { kind: "title", text: "التفاصيل المقفلة" },
  "lab.h.lockedDetails": { kind: "title", text: "محتوى الزائر المقفل" },
  "lab.lockedDetailsHint": { kind: "help", text: "أشكال ثابتة وجملة وزر دخول، أو سطر وأيقونة." },
  // MANAGE (PLAN-MANAGE MA1): R-19's age words (§1.1 — formatManageAge
  // returns the key, t() renders it; texts verbatim from
  // MANAGE-TEXT-REFERENCE C-11).
  "a.today": { kind: "title", text: "اليوم" },
  "l.age_day1": { kind: "help", text: "منذ يوم" },
  "l.age_day2": { kind: "help", text: "منذ يومين" },
  "l.age_days": { kind: "help", text: "منذ {n} أيام" },
  "l.age_days_many": { kind: "help", text: "منذ {n} يوماً" },
  "l.age_week2": { kind: "help", text: "منذ أسبوعين" },
  "l.age_weeks": { kind: "help", text: "منذ {n} أسابيع" },
  "l.age_month1": { kind: "help", text: "منذ شهر" },
  "l.age_month2": { kind: "help", text: "منذ شهرين" },
  "l.age_months": { kind: "help", text: "منذ {n} أشهر" },
  "l.age_months_many": { kind: "help", text: "منذ {n} شهراً" },
  // MA3 lab labels (the manage options' garden).
  "lab.modeDetailed": { kind: "badge", text: "تفصيلي" },
  "lab.modeCompact": { kind: "badge", text: "مختصر" },
  "lab.trimZeros": { kind: "badge", text: "حذف الأصفار" },
  "lab.muted": { kind: "badge", text: "مكتوم" },
  "lab.balance": { kind: "badge", text: "الرصيد" },
  "lab.fractionalQty": { kind: "badge", text: "كمية كسرية" },
  "lab.saveCycle": { kind: "badge", text: "دورة الحفظ" },
  "lab.kgUnit": { kind: "badge", text: "كغ" },
  // MANAGE (PLAN-MANAGE MA2): the full text catalog — every key of
  // MANAGE-TEXT-REFERENCE (§1-5) plus the spec §5 new keys, verbatim,
  // through the ONE mechanism (rule 3: this dictionary + t() +
  // overrideTexts() — no TextProvider). s.overdue_receivable carries
  // the §5.3 template fix ({age} — the age keys already say منذ).
  "a.add_box": { kind: "badge", text: "إضافة صندوق" },
  "a.add_component": { kind: "badge", text: "إضافة مكوّن" },
  "a.add_prior": { kind: "title", text: "إضافة مستحق سابق" },
  "a.add_prior_payable": { kind: "title", text: "إضافة التزام سابق" },
  "a.add_product": { kind: "badge", text: "إضافة منتج" },
  "a.add_to_tracker": { kind: "help", text: "إضافة إلى متتبّع الطلبات" },
  "a.archive": { kind: "badge", text: "أرشفة" },
  "a.back": { kind: "badge", text: "رجوع" },
  "a.cancel": { kind: "badge", text: "إلغاء" },
  "a.collect_now": { kind: "badge", text: "تحصيل" },
  "a.confirm": { kind: "badge", text: "تأكيد" },
  "a.delete_line": { kind: "badge", text: "حذف البند" },
  "a.deliver": { kind: "badge", text: "تم التسليم" },
  "a.deliver_now": { kind: "title", text: "حفظ وتم التسليم" },
  "a.edit": { kind: "badge", text: "تعديل" },
  "a.hide_tracker": { kind: "title", text: "حذف من المتتبّع" },
  "a.later": { kind: "badge", text: "لاحقاً" },
  "a.merge": { kind: "badge", text: "دمج الصندوقين" },
  "a.new_operation": { kind: "button", text: "عملية جديدة" },
  "a.next": { kind: "badge", text: "التالي" },
  "a.ok": { kind: "badge", text: "حسناً" },
  "a.open_sale": { kind: "badge", text: "فتح الطلب" },
  "a.prepayment": { kind: "badge", text: "دفعة مقدمة" },
  "a.price_correction": { kind: "badge", text: "تصحيح السعر" },
  "a.return": { kind: "badge", text: "مرتجع" },
  "a.save": { kind: "badge", text: "حفظ" },
  "a.save_only": { kind: "badge", text: "حفظ فقط" },
  "a.show_more": { kind: "badge", text: "إظهار المزيد" },
  "a.split": { kind: "badge", text: "فصل الصندوقين" },
  "a.start": { kind: "badge", text: "ابدأ" },
  "a.start_recon": { kind: "badge", text: "ابدأ المطابقة" },
  "a.tomorrow": { kind: "badge", text: "غداً" },
  "a.unarchive": { kind: "badge", text: "إلغاء الأرشفة" },
  "a.undo_delivery": { kind: "badge", text: "إلغاء التسليم" },
  "a.view_all": { kind: "badge", text: "عرض الكل" },
  ads: { kind: "badge", text: "إعلانات" },
  "c.biggest_expense": { kind: "help", text: "{category}: {amount} من أصل {total}" },
  "c.empty": { kind: "help", text: "سجّل أول عملية بيع، وستظهر مؤشراتك هنا" },
  "c.equipment": { kind: "help", text: "منها معدات بقيمة {amount}" },
  "c.materials_alert": { kind: "error", text: "مشتريات المواد في هذه الفترة {amount}، وقد تكفي لفترات قادمة" },
  "c.networth": { kind: "help", text: "إذا حصّلت مستحقاتك وسددت التزاماتك، يتبقى لك {amount}" },
  "c.networth_unknown": { kind: "help", text: "صافي قيمة المشروع: غير معروف حتى المطابقة" },
  "c.profit": { kind: "title", text: "صافي ربحك {amount}" },
  "c.ratio": { kind: "error", text: "من كل 10 دنانير مبيعات يتبقى لك {x} ربحاً. سحوباتك الشخصية {w}" },
  "c.title_biggest_expense": { kind: "title", text: "أكبر بند مصروف" },
  "c.title_ratio": { kind: "badge", text: "الربح والسحوبات" },
  "c.title_top_profit": { kind: "badge", text: "الأعلى ربحاً" },
  "c.title_top_sales": { kind: "badge", text: "الأعلى مبيعاً" },
  "c.top_profit": { kind: "error", text: "{product}: {amount} ربح متوقع ({per_unit} للوحدة) — حسب تكلفة منتجاتك" },
  "c.top_sales": { kind: "help", text: "{product}: {amount} ({qty} {unit})" },
  "c.withdrawals_only": { kind: "title", text: "سحوباتك الشخصية {w}" },
  "cal.weekday.0": { kind: "badge", text: "أحد" },
  "cal.weekday.1": { kind: "badge", text: "اثنين" },
  "cal.weekday.2": { kind: "badge", text: "ثلاثاء" },
  "cal.weekday.3": { kind: "badge", text: "أربعاء" },
  "cal.weekday.4": { kind: "badge", text: "خميس" },
  "cal.weekday.5": { kind: "badge", text: "جمعة" },
  "cal.weekday.6": { kind: "badge", text: "سبت" },
  "d.archive_product": { kind: "help", text: "سيختفي المنتج من الاقتراحات. الطلبات السابقة لا تتأثر." },
  "d.cancel_op": { kind: "sentence", text: "سيتم إلغاء هذه الحركة بحركة عكسية، وتبقى ظاهرة في السجل." },
  "d.cancel_sale": { kind: "badge", text: "سيُلغى الطلب." },
  "d.hide_tracker": { kind: "sentence", text: "سيُخفى الطلب من المتتبّع، وتبقى حركاته المالية كما هي." },
  "d.merge": { kind: "help", text: "سيصبح رصيد النقد {amount}." },
  "d.price_hint": { kind: "help", text: "لتسجيل خصم، استخدم «لن يُحصَّل» أو «مرتجع»" },
  "d.recon_done": { kind: "badge", text: "اكتملت المطابقة" },
  "d.recon_later": { kind: "badge", text: "لاحقاً" },
  "d.short_remaining": { kind: "badge", text: "بقي {amount}" },
  "d.undo_delivery": { kind: "sentence", text: "سيُلغى الإيراد ويعود الطلب «مجدولاً»، وتتحول المبالغ المحصَّلة إلى دفعات مقدمة. لن يتغير رصيد الصندوق." },
  "d.writeoff_loan": { kind: "help", text: "سيُحتسب {amount} سحباً شخصياً." },
  "d.writeoff_prior": { kind: "help", text: "سيُخصم {amount} من الرصيد الافتتاحي." },
  "d.writeoff_sale": { kind: "help", text: "سيُخصم {amount} من إيراد الطلب." },
  "e.empty_activity": { kind: "error", text: "لا توجد حركات في هذه الفترة" },
  "e.empty_orders_day": { kind: "error", text: "لا توجد طلبات في هذا اليوم" },
  "e.empty_payables": { kind: "error", text: "لا توجد التزامات عليك" },
  "e.empty_period": { kind: "error", text: "لا توجد بيانات لهذه الفترة" },
  "e.empty_products": { kind: "error", text: "لا توجد منتجات بعد. أضف منتجاً ليُقترح عليك عند البيع" },
  "e.empty_receivables": { kind: "error", text: "لا توجد مستحقات لك" },
  "e.empty_search": { kind: "error", text: "لا توجد نتائج" },
  "e.empty_tracker": { kind: "error", text: "لا توجد طلبات في المتتبّع" },
  equipment: { kind: "badge", text: "معدات" },
  "f.account": { kind: "badge", text: "حساب" },
  "f.actual_date": { kind: "title", text: "تاريخ التسليم الفعلي" },
  "f.add_line": { kind: "badge", text: "إضافة منتج" },
  "f.amount": { kind: "badge", text: "المبلغ" },
  "f.box": { kind: "badge", text: "الصندوق" },
  "f.cash": { kind: "badge", text: "نقد" },
  "f.category": { kind: "badge", text: "التصنيف" },
  "f.component_cost": { kind: "badge", text: "التكلفة" },
  "f.component_name": { kind: "badge", text: "المكوّن" },
  "f.customer": { kind: "badge", text: "اسم العميل" },
  "f.delivery_cost": { kind: "badge", text: "تكلفة التوصيل" },
  "f.final_price": { kind: "badge", text: "السعر النهائي" },
  "f.keep_amount": { kind: "help", text: "كم المبلغ الذي ستحتفظ به؟" },
  "f.lines": { kind: "badge", text: "البنود" },
  "f.name": { kind: "badge", text: "الاسم" },
  "f.no": { kind: "badge", text: "لا" },
  "f.note": { kind: "badge", text: "ملاحظة" },
  "f.paid_amount": { kind: "badge", text: "المبلغ المدفوع" },
  "f.pay_credit": { kind: "badge", text: "آجل" },
  "f.pay_full": { kind: "badge", text: "مدفوع بالكامل" },
  "f.pay_partial": { kind: "badge", text: "مدفوع جزئياً" },
  "f.personal_money": { kind: "title", text: "من مالي الشخصي" },
  "f.planned_date": { kind: "title", text: "تاريخ التسليم المخطط" },
  "f.prepayment_full": { kind: "badge", text: "المبلغ كاملاً" },
  "f.prepayment_part": { kind: "badge", text: "جزء" },
  "f.prepayment_q": { kind: "title", text: "هل استلمت دفعة؟" },
  "f.prior_payable": { kind: "badge", text: "التزام سابق" },
  "f.prior_receivable": { kind: "badge", text: "مستحق سابق" },
  "f.quantity": { kind: "badge", text: "الكمية" },
  "f.refund_later": { kind: "badge", text: "لاحقاً" },
  "f.refund_now": { kind: "badge", text: "رددته الآن" },
  "f.registered": { kind: "badge", text: "تاريخ التسجيل" },
  "f.sale_delivery": { kind: "help", text: "تكلفة التوصيل التي دفعتها" },
  "f.short_remain": { kind: "badge", text: "يبقى مستحقاً" },
  "f.short_writeoff": { kind: "badge", text: "لن يُحصَّل" },
  "f.source_borrowed": { kind: "help", text: "مبلغ مستدان من شخص" },
  "f.source_personal": { kind: "title", text: "من مالي الشخصي" },
  "f.supplier": { kind: "badge", text: "اسم المورد" },
  "f.track": { kind: "help", text: "إضافة إلى متتبّع الطلبات" },
  "f.unit_cost": { kind: "badge", text: "تكلفة الوحدة" },
  "f.unit_label": { kind: "badge", text: "الوحدة" },
  "f.unit_price": { kind: "title", text: "سعر البيع للوحدة" },
  "f.withdraw_loan": { kind: "badge", text: "سلفة لشخص" },
  "f.withdraw_personal": { kind: "badge", text: "سحب شخصي" },
  gas: { kind: "badge", text: "غاز" },
  "l.archived": { kind: "badge", text: "مؤرشفة" },
  "l.cancelled_on": { kind: "badge", text: "أُلغيت {date}" },
  "l.cancelled_op": { kind: "badge", text: "ملغاة" },
  "l.currency": { kind: "badge", text: "د" },
  "l.delivery_part": { kind: "title", text: "منها توصيل {amount}" },
  "l.edited": { kind: "badge", text: "معدَّلة" },
  "l.expected_profit": { kind: "badge", text: "ربح متوقع" },
  "l.incomplete": { kind: "title", text: "بيانات غير مكتملة" },
  "l.kind_customer_refund": { kind: "badge", text: "رد لعميل" },
  "l.kind_sale_remainder": { kind: "title", text: "متبقٍ على طلب" },
  "l.kind_supplier": { kind: "badge", text: "مورد" },
  "l.last_edit": { kind: "title", text: "آخر تعديل {date}" },
  "l.line_only_this": { kind: "help", text: "التعديل لهذا الطلب فقط" },
  "l.no_name": { kind: "badge", text: "بدون اسم" },
  "l.paid_of": { kind: "help", text: "المدفوع {X} من {Y}" },
  "l.paid_only": { kind: "badge", text: "المدفوع {X}" },
  "l.previous_versions": { kind: "badge", text: "النسخ السابقة" },
  "l.prior_no_profit": { kind: "help", text: "لا يؤثر على ربح الفترة" },
  "l.reversal_of": { kind: "title", text: "تلغي حركة {date}" },
  "l.unit_cost_unknown": { kind: "badge", text: "غير معروفة" },
  "l.unknown_balance": { kind: "help", text: "غير معروف حتى المطابقة" },
  materials_packaging: { kind: "badge", text: "مواد وتغليف" },
  "op.cancel_sale": { kind: "badge", text: "إلغاء طلب" },
  "op.collect": { kind: "badge", text: "تحصيل" },
  "op.collect_pay": { kind: "title", text: "تحصيل أو سداد" },
  "op.deliver": { kind: "badge", text: "تسليم" },
  "op.deposit": { kind: "badge", text: "إيداع" },
  "op.expense": { kind: "title", text: "مصروف أو شراء" },
  "op.owner": { kind: "help", text: "إيداع أو سحب شخصي" },
  "op.pay": { kind: "badge", text: "سداد" },
  "op.reconcile": { kind: "badge", text: "المطابقة" },
  "op.sale": { kind: "title", text: "بيع أو طلب" },
  "op.transfer": { kind: "badge", text: "تحويل" },
  "op.withdraw": { kind: "badge", text: "سحب" },
  other: { kind: "badge", text: "أخرى" },
  "qa.collect_pay": { kind: "button", text: "تحصيل وسداد" },
  "qa.expense": { kind: "button", text: "مصروف" },
  "qa.owner": { kind: "button", text: "إيداع وسحب" },
  "qa.sale": { kind: "button", text: "بيع" },
  "qa.more": { kind: "button", text: "المزيد" },
  "qa.all_operations": { kind: "title", text: "كل العمليات" },
  "qa.all_operations_count": { kind: "screen-reader", text: "{label}، {count}" },
  /* B3 (السوق 2.1.2): the categories grid's «المزيد» link — M-01 reads
     «كل الأقسام، 20» (a navigation link, never the operations sheet). */
  "qa.all_categories": { kind: "title", text: "كل الأقسام" },
  "qa.all_categories_count": { kind: "screen-reader", text: "كل الأقسام، {count}" },
  "r.absence_intro": { kind: "error", text: "مرّ {days} يوماً على آخر تسجيل. لنبدأ من وضعك الحالي." },
  "r.all_places": { kind: "help", text: "هل راجعت كل أماكن المال؟" },
  "r.cancelled": { kind: "badge", text: "أُلغي" },
  "r.diff_less": { kind: "title", text: "يوجد نقص {amount}" },
  "r.diff_more": { kind: "title", text: "توجد زيادة {amount}" },
  "r.finish": { kind: "badge", text: "إنهاء" },
  "r.found": { kind: "badge", text: "الموجود" },
  "r.less.expense": { kind: "help", text: "هل دفعت مصروفاً لم تسجّله؟" },
  "r.less.lend": { kind: "help", text: "هل أعطيت سلفة لأحد؟" },
  "r.less.pay": { kind: "title", text: "هل سددت التزاماً؟" },
  "r.less.withdraw": { kind: "help", text: "هل سحبت مبلغاً لنفسك؟" },
  "r.match": { kind: "badge", text: "مطابق" },
  "r.mismatch": { kind: "help", text: "غير مطابق: الموجود ___" },
  "r.mismatch_short": { kind: "badge", text: "غير مطابق" },
  "r.more.borrow": { kind: "help", text: "هل استدنت مبلغاً من أحد؟" },
  "r.more.collect": { kind: "help", text: "هل حصّلت مبلغاً من أحد؟" },
  "r.more.deposit": { kind: "help", text: "هل أودعت من مالك الشخصي؟" },
  "r.more.sale": { kind: "help", text: "هل بعت شيئاً لم تسجّله؟" },
  "r.prompt": { kind: "help", text: "رصيدك المسجَّل {total} ({breakdown}). هل يطابق الموجود فعلاً؟" },
  "r.prompt_single": { kind: "help", text: "رصيدك المسجَّل {total}. هل يطابق الموجود فعلاً؟" },
  "r.recorded": { kind: "badge", text: "المسجَّل" },
  "r.settled": { kind: "title", text: "حُصِّل أو سُدِّد" },
  "r.still_open": { kind: "title", text: "ما زال قائماً" },
  "r.unexplained_less": { kind: "help", text: "يوجد نقص {amount} غير مفسَّر" },
  "r.unexplained_more": { kind: "help", text: "توجد زيادة {amount} غير مفسَّرة" },
  rent: { kind: "badge", text: "إيجار" },
  "rep.deposits": { kind: "badge", text: "الإيداعات الشخصية" },
  "rep.expenses": { kind: "badge", text: "المصاريف" },
  "rep.expenses_by_category": { kind: "title", text: "المصاريف حسب التصنيف" },
  "rep.have": { kind: "badge", text: "ما لديك" },
  "rep.income": { kind: "badge", text: "قائمة الدخل" },
  "rep.income_open": { kind: "badge", text: "قائمة الدخل" },
  "rep.net_profit": { kind: "badge", text: "صافي الربح" },
  "rep.net_sales": { kind: "badge", text: "صافي المبيعات" },
  "rep.networth": { kind: "title", text: "صافي قيمة المشروع" },
  "rep.opening": { kind: "badge", text: "الرصيد الافتتاحي" },
  "rep.owe": { kind: "badge", text: "ما عليك" },
  "rep.position": { kind: "badge", text: "المركز المالي" },
  "rep.profit_since": { kind: "help", text: "صافي الربح منذ البداية" },
  "rep.returns": { kind: "badge", text: "المرتجعات والخصومات" },
  "rep.sales": { kind: "badge", text: "المبيعات" },
  "rep.sources": { kind: "title", text: "مصادر صافي القيمة" },
  "rep.unexplained": { kind: "title", text: "الفرق غير المفسَّر" },
  "rep.withdrawals": { kind: "badge", text: "السحوبات الشخصية" },
  "s.activity": { kind: "badge", text: "الحركات" },
  "s.balance": { kind: "badge", text: "رصيدك {amount}" },
  "s.balance_unknown": { kind: "help", text: "رصيدك غير معروف حتى المطابقة" },
  "s.balances": { kind: "badge", text: "المستحقات والالتزامات" },
  "s.boxes": { kind: "badge", text: "الصناديق" },
  "s.dashboard": { kind: "badge", text: "لوحة المؤشرات" },
  "s.now": { kind: "badge", text: "مشروعي الآن" },
  "s.overdue_orders": { kind: "badge", text: "الطلبات المتأخرة" },
  "s.overdue_receivable": { kind: "help", text: "{name}: {amount} منذ {age}" },
  "s.overdue_receivables": { kind: "badge", text: "المستحقات المتأخرة" },
  "s.payables": { kind: "error", text: "الالتزامات عليك {amount} (منها {pre} دفعات مقدمة لطلبات قادمة)" },
  "s.payables_no_pre": { kind: "title", text: "الالتزامات عليك {amount}" },
  "s.products": { kind: "badge", text: "منتجاتي" },
  "s.quick_actions": { kind: "badge", text: "عمليات سريعة" },
  "s.receivables": { kind: "title", text: "المستحقات لك {amount}" },
  "s.sale_history": { kind: "badge", text: "السجل المالي" },
  "s.today_orders": { kind: "title", text: "طلبات اليوم والغد" },
  "s.tracker": { kind: "badge", text: "متتبّع الطلبات" },
  sale_delivery: { kind: "badge", text: "توصيل طلب" },
  "sr.and": { kind: "screen-reader", text: "و" },
  "sr.collapse": { kind: "screen-reader", text: "طي" },
  "sr.dinar": { kind: "screen-reader", text: "دينار" },
  "sr.dinars": { kind: "screen-reader", text: "دنانير (للأعداد 3–10)" },
  "sr.expand": { kind: "screen-reader", text: "توسيع" },
  "sr.fils": { kind: "screen-reader", text: "فلس" },
  "sr.has_orders": { kind: "screen-reader", text: "فيه طلبات" },
  "sr.hidden_amount": { kind: "screen-reader", text: "المبلغ مخفي" },
  "sr.in": { kind: "screen-reader", text: "داخل" },
  "sr.minus": { kind: "screen-reader", text: "سالب" },
  "sr.month.1": { kind: "screen-reader", text: "كانون الثاني" },
  "sr.month.10": { kind: "screen-reader", text: "تشرين الأول" },
  "sr.month.11": { kind: "screen-reader", text: "تشرين الثاني" },
  "sr.month.12": { kind: "screen-reader", text: "كانون الأول" },
  "sr.month.2": { kind: "screen-reader", text: "شباط" },
  "sr.month.3": { kind: "screen-reader", text: "آذار" },
  "sr.month.4": { kind: "screen-reader", text: "نيسان" },
  "sr.month.5": { kind: "screen-reader", text: "أيار" },
  "sr.month.6": { kind: "screen-reader", text: "حزيران" },
  "sr.month.7": { kind: "screen-reader", text: "تموز" },
  "sr.month.8": { kind: "screen-reader", text: "آب" },
  "sr.month.9": { kind: "screen-reader", text: "أيلول" },
  "sr.next_month": { kind: "screen-reader", text: "الشهر التالي" },
  "sr.next_week": { kind: "screen-reader", text: "الأسبوع التالي" },
  "sr.out": { kind: "screen-reader", text: "خارج" },
  "sr.prev_month": { kind: "screen-reader", text: "الشهر السابق" },
  "sr.prev_week": { kind: "screen-reader", text: "الأسبوع السابق" },
  "sr.read_only": { kind: "screen-reader", text: "للقراءة فقط" },
  "sr.saved": { kind: "screen-reader", text: "حُفظ" },
  "sr.suggestions": { kind: "screen-reader", text: "{n} اقتراحات" },
  "sr.total": { kind: "screen-reader", text: "المجموع" },
  "sr.weekday.0": { kind: "screen-reader", text: "الأحد" },
  "sr.weekday.1": { kind: "screen-reader", text: "الاثنين" },
  "sr.weekday.2": { kind: "screen-reader", text: "الثلاثاء" },
  "sr.weekday.3": { kind: "screen-reader", text: "الأربعاء" },
  "sr.weekday.4": { kind: "screen-reader", text: "الخميس" },
  "sr.weekday.5": { kind: "screen-reader", text: "الجمعة" },
  "sr.weekday.6": { kind: "screen-reader", text: "السبت" },
  "st.cancelled": { kind: "badge", text: "ملغى" },
  "st.completed": { kind: "badge", text: "مكتمل" },
  "st.delivered_unpaid": { kind: "help", text: "مُسلَّم – بانتظار الدفع" },
  "st.overdue": { kind: "badge", text: "متأخر" },
  "st.scheduled": { kind: "badge", text: "مجدول" },
  "t.all": { kind: "badge", text: "الكل" },
  "t.archived_section": { kind: "badge", text: "المنتجات المؤرشفة" },
  "t.boxes_q": { kind: "title", text: "كم صندوقاً تستخدم؟" },
  "t.calendar": { kind: "badge", text: "تقويم" },
  "t.cash_account": { kind: "title", text: "نقد + حساب" },
  "t.cash_only": { kind: "badge", text: "نقد فقط" },
  "t.collected_now": { kind: "help", text: "هل حصّلت مبلغاً الآن؟" },
  "t.date_today": { kind: "badge", text: "التاريخ: اليوم" },
  "t.date_value": { kind: "badge", text: "التاريخ: {date}" },
  "t.description": { kind: "badge", text: "وصف نصي" },
  "t.filter_period": { kind: "badge", text: "الفترة" },
  "t.filter_type": { kind: "badge", text: "النوع" },
  "t.from_to": { kind: "help", text: "من {from} إلى {to}" },
  "t.line_search": { kind: "help", text: "اسم المنتج أو الوصف" },
  "t.list": { kind: "badge", text: "قائمة" },
  "t.new_order": { kind: "badge", text: "طلب جديد" },
  "t.prepayments_group": { kind: "help", text: "الدفعات المقدمة لطلبات قادمة" },
  "t.project_name": { kind: "badge", text: "اسم المشروع" },
  "t.search": { kind: "badge", text: "بحث بالاسم" },
  "t.settings": { kind: "badge", text: "الإعدادات" },
  "t.since_unit": { kind: "badge", text: "للوحدة" },
  "t.split_amount": { kind: "badge", text: "مبلغ الحساب" },
  "t.unknown_hint": { kind: "help", text: "يمكنك تحديده لاحقاً من المطابقة" },
  "t.unknown_now": { kind: "title", text: "لا أعرف الآن" },
  "tab.finance": { kind: "badge", text: "المالية" },
  "tab.orders": { kind: "badge", text: "الطلبات" },
  tools: { kind: "badge", text: "أدوات" },
  transport: { kind: "badge", text: "تنقّل" },
  utilities: { kind: "badge", text: "كهرباء ومياه" },
  "w.negative_box": { kind: "error", text: "أصبح رصيدك بالسالب، قد تكون هناك عملية غير مسجّلة" },
  // NotificationCenter (§1.23) — the lab garden.
  "title.notificationCenter": { kind: "title", text: "مركز الإشعارات" },
  "lab.h.notificationCenter": { kind: "title", text: "ورقة الإشعارات" },
  "lab.notificationCenterHint": { kind: "help", text: "الجرس يفتحها: مجموعتان مثبتتان، والنقطة تنطفئ بعد القراءة." },
  // MANAGE §3.7 (MA3.7) — the order-row badges' lab garden.
  "lab.orderRows": { kind: "badge", text: "صفوف الطلبات" },
  // MANAGE §3.6 (MA3.6) — the alert cards' lab garden: the reminder line's
  // fixed words (the template r.prompt carries Money nodes inside, so the
  // lab composes the prefix/suffix around them — the words themselves are
  // r.prompt's own, verbatim).
  "lab.alertCards": { kind: "badge", text: "بطاقات مانج" },
  "r.prompt_prefix": { kind: "sentence", text: "رصيدك المسجَّل" },
  "r.prompt_suffix": { kind: "sentence", text: "هل يطابق الموجود فعلاً؟" },
  // MANAGE §3.5 (MA3.5) — the fullscreen form sheet's lab garden.
  "lab.fullSheetOverlay": { kind: "badge", text: "بملء الشاشة" },
  "lab.fullSheetAnatomy": { kind: "badge", text: "تشريح الرأس" },
  "lab.fullSheetHint": { kind: "help", text: "«رجوع» أول زر في الرأس، والشاشة كلها للورقة." },
  // GuestShell (§1.24) — the lab garden.
  "lab.sheetNarrow": { kind: "badge", text: "ورقة ضيقة" },
  "title.guestShell": { kind: "title", text: "هيكل الزائر" },
  "lab.h.guestShell": { kind: "title", text: "شاشة الزائر" },
  "lab.guestShellHint": { kind: "help", text: "شريط الزائر: الرمز وحده، وحد مع التمرير." },
  "lab.marketSearch": { kind: "placeholder", text: "ابحث في السوق" },
  "lab.marketCategories": { kind: "badge", text: "فئات السوق" },
  "toast.signInToSee": { kind: "help", text: "سجّل الدخول لرؤية السعر وطرق التواصل." },
  "state.compact": { kind: "badge", text: "مختصر" },
  "lockedDetails.sheetTitle": { kind: "title", text: "تفاصيل العرض" },
  "fundLab.fromFund": { kind: "badge", text: "من الصندوق" },
  "fundLab.toFund": { kind: "badge", text: "إلى الصندوق" },
  "title.partyPicker": { kind: "title", text: "منتقي الطرف" },
  "lab.h.partyPicker": { kind: "title", text: "حقل اختيار الطرف" },
  "lab.partyPickerHint": { kind: "help", text: "الحقل يفتح ورقة البحث، والاختيار يغلقها." },
  "title.datePicker": { kind: "title", text: "منتقي التاريخ" },
  "lab.h.datePicker": { kind: "title", text: "حقل تاريخ النموذج" },
  "lab.datePickerHint": { kind: "help", text: "التسمية تفتح ورقة الشهر، واختيار اليوم يغلقها." },
  "title.monthGrid": { kind: "title", text: "شبكة الشهر" },
  "lab.h.monthGrid": { kind: "title", text: "تقويم الشهر" },
  "lab.monthGridHint": { kind: "help", text: "اختر يومًا، أو مدى في وضع المدى." },
  "monthGrid.modeSingle": { kind: "badge", text: "اختيار يوم" },
  "monthGrid.modeRange": { kind: "badge", text: "اختيار مدى" },
  "monthGrid.modeView": { kind: "badge", text: "عرض فقط" },
  "monthGrid.squareOrders": { kind: "badge", text: "الطلبات بالمربعات" },
  "monthGrid.squareOrdersAway": { kind: "badge", text: "خارج الشهر" },
  // K3.1/K3.2 (A5): the plain-shape gardens and the collapse garden.
  "monthGrid.plainOrders": { kind: "badge", text: "الطلبات بالخلايا السادة" },
  "monthGrid.plainView": { kind: "badge", text: "عرض سادة فقط" },
  "monthGrid.collapsible": { kind: "badge", text: "قابل للطيّ" },
  "state.monthTitle": { kind: "badge", text: "عنوان الشهر" },
  "lab.periodDayRow": { kind: "badge", text: "تنقّل يومي" },
  "lab.periodMonthOnlyRow": { kind: "badge", text: "شهر فقط" },
  "lab.h.money": { kind: "title", text: "شكل المبلغ ووحدته" },
  "lab.h.statusBadge": { kind: "title", text: "شارة الحالة" },
  "lab.h.entityMark": { kind: "title", text: "حرف الطرف" },
  "lab.h.button": { kind: "title", text: "الأزرار" },
  "lab.h.iconButton": { kind: "title", text: "زر أيقونة دائري" },
  "lab.h.textField": { kind: "title", text: "حقل سطر واحد" },
  "lab.h.segmentedControl": { kind: "title", text: "مبدّل خيارات قليلة" },
  "lab.h.filterChips": { kind: "title", text: "رقائق تصفية القائمة" },
  "lab.h.surface": { kind: "title", text: "بطاقة محتوى بيضاء" },
  "lab.h.well": { kind: "title", text: "معلومات داخل بطاقة" },
  "lab.h.section": { kind: "title", text: "عنوان قسم وقائمته" },
  "lab.h.hero": { kind: "title", text: "البطاقة الرئيسية" },
  "lab.h.sheet": { kind: "title", text: "الورقة المنبثقة" },
  "lab.h.actionBar": { kind: "title", text: "شريط الحفظ السفلي" },
  "lab.h.skeleton": { kind: "title", text: "هيكل التحميل" },
  "lab.h.emptyState": { kind: "title", text: "شكل القائمة الفارغة" },
  "lab.h.inlineBanner": { kind: "title", text: "شريط معلومة علوي" },
  "lab.h.toast": { kind: "title", text: "رسالة نجاح سريعة" },
  "lab.h.saveState": { kind: "title", text: "حالة الحفظ" },
  "lab.h.pageHeader": { kind: "title", text: "العنوان وزر الإنشاء" },
  "lab.h.tabBar": { kind: "title", text: "تبويبات أسفل الشاشة" },
  "lab.h.contextBar": { kind: "title", text: "الشريط العلوي الثابت" },
  "lab.h.projectSwitcher": { kind: "title", text: "مبدّل المشروع والدور" },
  "lab.h.notificationsButton": { kind: "title", text: "جرس الإشعارات" },
  "lab.h.askButton": { kind: "title", text: "زر المساعد Micro" },
  "lab.h.confirmSheet": { kind: "title", text: "ورقة تأكيد الحذف" },
  // --- SidePanel / لوحة الحساب (ACCOUNT-PANEL-1.0، وحدة أ16) ---
  "title.sidePanel": { kind: "title", text: "اللوحة الجانبية" },
  "lab.h.sidePanel": { kind: "title", text: "لوحة الحساب الجانبية" },
  "account.myProjects": { kind: "title", text: "مشاريعي وأدواري" },
  "account.settingsProject": { kind: "badge", text: "إعدادات المشروع" },
  "account.settingsApp": { kind: "badge", text: "إعدادات التطبيق" },
  "account.settingsAccount": { kind: "badge", text: "إعدادات الحساب" },
  "account.help": { kind: "badge", text: "المساعدة" },
  "account.signOut": { kind: "button", text: "سجّل الخروج" },
  "account.notifications": { kind: "badge", text: "الإشعارات" },
  "account.notificationsOn": { kind: "badge", text: "تعمل" },
  "account.notificationsClosed": { kind: "badge", text: "مغلقة" },
  "account.hideAmountsHint": { kind: "help", text: "لا تظهر الأرقام المالية في التطبيق." },
  "account.versionLine": { kind: "help", text: "Micro، الإصدار {version}" },
  "account.driverLine": { kind: "help", text: "السائق {number}" },
  "account.changePhoto": { kind: "badge", text: "غيّر الصورة" },
  "account.addPhoto": { kind: "badge", text: "أضف صورة" },
  "account.entryHint": { kind: "screen-reader", text: "افتح الحساب والإعدادات" },
  "account.entryName": { kind: "screen-reader", text: "{line1}، {line2}. الحساب والإعدادات" },
  "account.entryNameUnread": { kind: "screen-reader", text: "{name}، فيه جديد في واجهة أخرى" },
  "account.otherInterface": { kind: "badge", text: "واجهة أخرى" },
  "account.subjectPerson": { kind: "badge", text: "بصفتك شخصًا" },
  "account.subjectProject": { kind: "badge", text: "بصفتك مشروعًا" },
  "account.state.open": { kind: "badge", text: "مفتوح" },
  "account.state.noPhoto": { kind: "badge", text: "بلا صورة" },
  "account.state.driverRole": { kind: "help", text: "دور شخصي (سائق)" },
  "state.accountBar": { kind: "badge", text: "مربع الحساب" },
  "hero.stateLabel": { kind: "badge", text: "الحالة" },
  "hero.midValue": { kind: "badge", text: "قيمة متوسطة" },
  "hero.stateReceiving": { kind: "badge", text: "تستقبل الطلبات" },
  "hero.stateStopped": { kind: "badge", text: "أوقفت الاستقبال" },
  "hero.shownInGuide": { kind: "help", text: "تظهر في الدليل" },
  "hero.stopReceiving": { kind: "button", text: "أوقف الاستقبال" },
  "hero.resumeReceiving": { kind: "button", text: "استأنف الاستقبال" },
  "hero.updateFailed": { kind: "error", text: "تعذّر التحديث." },
  "hero.retry": { kind: "button", text: "حاول مرة أخرى" },
  "orders.showAsList": { kind: "button", text: "اعرض كقائمة" },
  "orders.showAsCalendar": { kind: "button", text: "اعرض كتقويم" },
  "orders.ordersOfDay": { kind: "title", text: "طلبات {day}" },
  "lab.h.objectRow": { kind: "title", text: "صف في قائمة" },
  "lab.h.objectCard": { kind: "title", text: "بطاقة كائن موسّعة" },
  "lab.h.metric": { kind: "title", text: "الرقم البطل" },
  "lab.h.metricSmall": { kind: "title", text: "رقم مصغّر بعنوانه" },
  "lab.h.tile": { kind: "title", text: "بلاطات اليوم الأربع" },
  "lab.fontScale": { kind: "badge", text: "حجم الخط" },
  "lab.scale100": { kind: "button", text: "100%" },
  "lab.scale200": { kind: "button", text: "200%" },
  "title.money": { kind: "title", text: "المبلغ" },
  "title.amountToggle": { kind: "title", text: "إخفاء المبالغ وإظهارها" },
  "title.statusBadge": { kind: "title", text: "شارة الحالة" },
  "state.tones": { kind: "badge", text: "النغمات" },
  "title.entityMark": { kind: "title", text: "علامة الكيان" },
  "title.iconButton": { kind: "title", text: "زر الأيقونة" },
  "title.textField": { kind: "title", text: "حقل النص" },
  "field.supplier": { kind: "badge", text: "اسم المورد" },
  "field.amount": { kind: "badge", text: "المبلغ" },
  "amount.biggerThanZero": { kind: "error", text: "اكتب مبلغاً أكبر من صفر" },
  "field.optional": { kind: "badge", text: "اختياري" },
  "placeholder.amount": { kind: "placeholder", text: "0.000" },
  "help.supplierName": { kind: "help", text: "اكتب الاسم كما في السجل الرسمي" },
  "error.phoneFormat": { kind: "error", text: "اكتب الرقم كاملاً بالأرقام الغربية" },
  "state.initial": { kind: "badge", text: "الحرف الأول" },
  "state.fundTypes": { kind: "badge", text: "أنواع الصناديق" },
  "state.badged": { kind: "badge", text: "بشارة تحقق" },
  "state.withImage": { kind: "badge", text: "صورة الكيان" },
  "state.imageFallback": { kind: "badge", text: "حرف بديل" },
  "state.single": { kind: "badge", text: "صورة واحدة" },
  "title.button": { kind: "title", text: "الزر" },
  "variant.primary": { kind: "badge", text: "أساسي" },
  "variant.secondary": { kind: "badge", text: "ثانوي" },
  "variant.text": { kind: "badge", text: "نصي" },
  "variant.danger": { kind: "badge", text: "خطر" },
  "state.withIcon": { kind: "badge", text: "بأيقونة" },
  "title.segmentedControl": { kind: "title", text: "المبدّل المقسّم" },
  "state.twoSegments": { kind: "badge", text: "جزآن" },
  "state.threeSegments": { kind: "badge", text: "ثلاثة أجزاء" },
  "state.fourSegments": { kind: "badge", text: "أربعة أجزاء" },
  "title.filterChips": { kind: "title", text: "رقائق التصفية" },
  "title.surface": { kind: "title", text: "السطح" },
  "state.withHeader": { kind: "badge", text: "برأس" },
  "state.list": { kind: "badge", text: "قائمة" },
  "title.well": { kind: "title", text: "الحاوي الغائر" },
  "title.section": { kind: "title", text: "القسم" },
  "state.withCount": { kind: "badge", text: "مع عدد" },
  "state.waitingCount": { kind: "badge", text: "عدد بانتظارك" },
  "state.markLeadNode": { kind: "badge", text: "علامة قائمة" },
  "state.deliveryIcons": { kind: "badge", text: "أيقونات التوصيل" },
  // MAIN-SCREENS-1.1 §7.3 (unit ج1): the seven 7.3 icons at their documented
  // Regular 24 — view-list (ListBullets) is the one added; the other six
  // already existed as semantic names (the tray documents them together).
  "state.mainScreensIcons": { kind: "badge", text: "أيقونات 1.1" },
  // MAIN-SCREENS-1.1 §1.1 (unit ج2): the bar tile family specimen's row.
  "state.barTile": { kind: "badge", text: "بلاطة الشريط" },
  "state.focusSurface": { kind: "badge", text: "سطح التركيز" },
  "state.driverDensity": { kind: "badge", text: "كثافة السائق" },
  "state.emptySection": { kind: "badge", text: "فارغ" },
  "title.tile": { kind: "title", text: "البلاطات" },
  "title.manageCompose": { kind: "title", text: "تركيب مانج" },
  "state.grid4": { kind: "badge", text: "شبكة 2×2" },
  "title.hero": { kind: "title", text: "السطح البطل" },
  "title.actionBar": { kind: "title", text: "شريط الإجراءات" },
  "state.withSecondary": { kind: "badge", text: "مع ثانوي" },
  "state.primaryOnly": { kind: "badge", text: "أساسي وحده" },
  "state.priceLine": { kind: "badge", text: "سطر السعر" },
  "state.inColumn": { kind: "badge", text: "في عمود" },
  "state.captionInfo": { kind: "badge", text: "ثانوي معلوماتي" },
  "state.contentMore": { kind: "badge", text: "بقي محتوى" },
  "state.scrolledToEnd": { kind: "badge", text: "انتهى التمرير" },
  "title.askButton": { kind: "title", text: "زر Ask" },
  "state.unread": { kind: "badge", text: "غير مقروء" },
  "title.notificationsButton": { kind: "title", text: "زر الإشعارات" },
  "state.noUnread": { kind: "badge", text: "بلا نقطة" },
  "title.projectSwitcher": { kind: "title", text: "مبدّل المشروع" },
  "state.singleRole": { kind: "badge", text: "دور واحد" },
  "title.contextBar": { kind: "title", text: "شريط السياق" },
  "state.mainScreens": { kind: "badge", text: "الشاشات الرئيسية" },
  "state.subScreens": { kind: "badge", text: "الشاشات الفرعية" },
  "sr.switchProject": { kind: "screen-reader", text: "تبديل المشروع" },
  "title.tabBar": { kind: "title", text: "شريط التبويبات" },
  "title.pageHeader": { kind: "title", text: "رأس الصفحة" },
  "title.movements": { kind: "title", text: "الحركات" },
  "button.new": { kind: "button", text: "جديد" },
  "state.scrolled": { kind: "badge", text: "عند التمرير" },
  "title.saveState": { kind: "title", text: "حالة الحفظ" },
  "title.toast": { kind: "title", text: "الإشعار العابر" },
  "title.inlineBanner": { kind: "title", text: "الشريط المثبت" },
  "title.emptyState": { kind: "title", text: "حالة الفراغ" },
  "title.skeleton": { kind: "title", text: "هيكل التحميل" },
  "lab.index": { kind: "help", text: "فهرس المكوّنات" },
  "state.defaultToast": { kind: "badge", text: "ثلاث ثوانٍ" },
  "state.draft": { kind: "badge", text: "مسودة" },
  "state.sending": { kind: "badge", text: "يُرسل" },
  "state.fiveTabs": { kind: "badge", text: "خمسة تبويبات" },
  "state.fiveTabsWide": { kind: "badge", text: "تبويبات عريضة" },
  "state.withCents": { kind: "badge", text: "مع فلوس" },
  "state.withSparkline": { kind: "badge", text: "بخط صغير" },
  "state.longNumber": { kind: "badge", text: "رقم طويل" },
  "state.multiSelect": { kind: "badge", text: "تحديد متعدد" },
  "state.scrollRow": { kind: "badge", text: "قابل للتمرير" },
  "state.driver": { kind: "badge", text: "وضع السائق" },
  "state.default": { kind: "badge", text: "افتراضي" },
  "state.landed": { kind: "badge", text: "وصل محفوظ" },
  "state.todayProject": { kind: "badge", text: "مشروع اليوم" },
  "today.date": { kind: "badge", text: "الجمعة 27/11/2026" },
  "section.now": { kind: "title", text: "الآن" },
  "now.in40": { kind: "help", text: "بعد 40 دقيقة" },
  "tile.fundsNow": { kind: "help", text: "في الصناديق الآن" },
  "tile.todayNext": { kind: "help", text: "اليوم · التالي 4:00 م" },
  "tile.running": { kind: "badge", text: "جارية" },
  "tile.offers": { kind: "badge", text: "عروض" },
  "state.debt": { kind: "badge", text: "دين" },
  "state.hidden": { kind: "badge", text: "مخفي" },
  "state.missing": { kind: "badge", text: "مفقود" },
  "state.loading": { kind: "badge", text: "تحميل" },
  "state.empty": { kind: "badge", text: "فراغ" },
  "state.normal": { kind: "badge", text: "عادي" },
  /* VISUAL-REVIEW-B item 7: the variant labels were raw English strings
     in the gardens — now dictionary keys like every other lab label. */
  "lab.variant.row": { kind: "badge", text: "صف" },
  "lab.variant.sentence": { kind: "badge", text: "جملة" },
  "lab.variant.navigate": { kind: "badge", text: "تنقل" },
  "lab.variant.code": { kind: "badge", text: "رمز" },
  "lab.variant.owner": { kind: "badge", text: "مالك" },
  "state.short": { kind: "badge", text: "قصيرة" },
  "state.disabled": { kind: "badge", text: "معطّل" },
  "state.longest": { kind: "badge", text: "أطول قيمة" },
  "state.sizes": { kind: "badge", text: "المقاسات" },
  "state.tabular": { kind: "badge", text: "أرقام جدولية" },
  // --- Money aria words (BRIEF 23.17; assembled in lib/format-money.ts) ---
  "money.ariaMinus": { kind: "screen-reader", text: "سالب" },
  "money.ariaDinar": { kind: "screen-reader", text: "دينار" },
  "money.ariaFils": { kind: "screen-reader", text: "فلس" },
  "money.ariaAnd": { kind: "screen-reader", text: "و" },
  "money.ariaHidden": { kind: "screen-reader", text: "المبلغ مخفي" },
  "money.ariaMissing": { kind: "screen-reader", text: "القيمة غير متوفرة" },
  // --- Screen-reader announcements (BRIEF 23.17, verbatim where quoted) ---
  "sr.notifications": { kind: "screen-reader", text: "الإشعارات" },
  "sr.notificationsCount": { kind: "screen-reader", text: "الإشعارات، {counted}" },
  "sr.askUnread": { kind: "screen-reader", text: "اسأل Micro، فيه جواب جديد" },
  "sr.financeNeedsYou": { kind: "screen-reader", text: "المالية، يحتاجك" },
  "sr.askThinking": { kind: "screen-reader", text: "يعمل Micro على الجواب" },
  "sr.askAnswered": { kind: "screen-reader", text: "وصل الجواب" },
  "sr.quoteArrived": { kind: "screen-reader", text: "وصل عرض سعر من {name}" },
  "sr.searchResults": { kind: "screen-reader", text: "{counted}" },
  "sr.ask": { kind: "screen-reader", text: "اسأل Micro" },
  "ask.label": { kind: "button", text: "اسأل" },
  "ask.stateLabeled": { kind: "badge", text: "بلاطة بتسمية" },
  "ask.foldAfterOpen": { kind: "button", text: "أوقف التسمية" },
  "ask.showLabelAgain": { kind: "button", text: "أعد التسمية" },
  "ask.stateInvite": { kind: "badge", text: "الدعوة (ح41)" },
  "ask.armInvite": { kind: "button", text: "سلّح الدعوة" },
  "ask.disarmInvite": { kind: "button", text: "أنزل السلاح" },
  "sr.unread": { kind: "screen-reader", text: "غير مقروء" },
  "sr.close": { kind: "screen-reader", text: "إغلاق" },
  "sr.back": { kind: "screen-reader", text: "رجوع" },
  "sr.more": { kind: "screen-reader", text: "المزيد" },
  "sr.search": { kind: "screen-reader", text: "بحث" },
  "sr.clear": { kind: "screen-reader", text: "مسح" },
  "sr.saveSaved": { kind: "screen-reader", text: "حُفظت الحركة" },
  "sr.saveFailed": { kind: "error", text: "لم تُحفظ الحركة. الاتصال انقطع." },
  // --- Field placeholder, format only (BRIEF 23.24(10)) ---
  "placeholder.phone": { kind: "placeholder", text: "07X XXX XXXX" },
  // --- BATCH2 3.4: calendar, order states and marketplace vocabularies ---
  // Days WITHOUT «ال» (owner decision د5/1.1), in weekStart=0 order.
  "day.0": { kind: "badge", text: "أحد" },
  "day.1": { kind: "badge", text: "اثنين" },
  "day.2": { kind: "badge", text: "ثلاثاء" },
  "day.3": { kind: "badge", text: "أربعاء" },
  "day.4": { kind: "badge", text: "خميس" },
  "day.5": { kind: "badge", text: "جمعة" },
  "day.6": { kind: "badge", text: "سبت" },
  // The Levantine month names for the SCREEN-READER only (و-1: the screen
  // shows «07/2026»; the reader says «تموز 2026»).
  "month.1": { kind: "screen-reader", text: "كانون الثاني" },
  "month.2": { kind: "screen-reader", text: "شباط" },
  "month.3": { kind: "screen-reader", text: "آذار" },
  "month.4": { kind: "screen-reader", text: "نيسان" },
  "month.5": { kind: "screen-reader", text: "أيار" },
  "month.6": { kind: "screen-reader", text: "حزيران" },
  "month.7": { kind: "screen-reader", text: "تموز" },
  "month.8": { kind: "screen-reader", text: "آب" },
  "month.9": { kind: "screen-reader", text: "أيلول" },
  "month.10": { kind: "screen-reader", text: "تشرين الأول" },
  "month.11": { kind: "screen-reader", text: "تشرين الثاني" },
  "month.12": { kind: "screen-reader", text: "كانون الأول" },
  // The TEN order states + their «next step» texts (ADDENDUM 2.2.1 — the
  // badge text and the next-step label ride the SAME table).
  "order.draft": { kind: "badge", text: "مسودة" },
  "order.tentative": { kind: "badge", text: "اتفاق مبدئي" },
  "order.confirmed": { kind: "badge", text: "مؤكد" },
  "order.inProgress": { kind: "badge", text: "قيد التنفيذ" },
  "order.ready": { kind: "badge", text: "جاهز" },
  "order.delivered": { kind: "badge", text: "تم التسليم" },
  "order.settled": { kind: "badge", text: "تمت التسوية" },
  "order.deferred": { kind: "badge", text: "مؤجل" },
  "order.cancelled": { kind: "badge", text: "ملغى" },
  "order.needsReview": { kind: "badge", text: "يحتاج مراجعة" },
  "next.draft": { kind: "button", text: "أضف السعر والموعد" },
  "next.tentative": { kind: "button", text: "ابدأ التنفيذ" },
  "next.confirmed": { kind: "button", text: "ابدأ التنفيذ" },
  "next.inProgress": { kind: "button", text: "أكمل التنفيذ" },
  "next.ready": { kind: "button", text: "سجّل التسليم" },
  "next.delivered": { kind: "button", text: "راجع التحصيل والنتيجة" },
  "next.settled": { kind: "button", text: "راجع نتيجة الطلب" },
  "next.deferred": { kind: "button", text: "راجع سبب التأجيل" },
  "next.cancelled": { kind: "button", text: "راجع تسوية الطلب" },
  "next.needsReview": { kind: "button", text: "راجع الطلب" },
  // Availability (ADDENDUM 2.5) and report reasons (ADDENDUM 2.8).
  "avail.available": { kind: "badge", text: "متوفر" },
  "avail.onRequest": { kind: "badge", text: "بالطلب" },
  "avail.unavailable": { kind: "badge", text: "غير متوفر مؤقتاً" },
  "report.misleading": { kind: "badge", text: "معلومات مضللة" },
  "report.offTopic": { kind: "badge", text: "خارج النطاق المسموح" },
  "report.spam": { kind: "badge", text: "إعلان مزعج" },
  "report.contact": { kind: "badge", text: "مشكلة في التواصل" },
  "report.other": { kind: "badge", text: "سبب آخر" },
  "report.writeReason": { kind: "badge", text: "اكتب السبب" },
  "checkbox.tickThis": { kind: "help", text: "أشّر على هذا البند." },
  "radio.choose": { kind: "help", text: "اختر {label}." },
  "lab.h.radio": { kind: "title", text: "اختيار من قائمة" },
  "lab.tools": { kind: "screen-reader", text: "أدوات المختبر" },
  "lab.toolsTitle": { kind: "title", text: "أدوات المختبر" },
  "lab.h.toggle": { kind: "title", text: "إعداد يعمل فوراً" },
  "title.toggle": { kind: "title", text: "المفتاح" },
  "title.radio": { kind: "title", text: "مجموعة الراديو" },
  "sr.clearSearch": { kind: "screen-reader", text: "امسح البحث" },
  // K1.2/K1.3 (DESIGN-STANDARD-4.0, A4): the bar's own search texts.
  "search.placeholder": { kind: "placeholder", text: "ابحث في {screen}" },
  "search.openHint": { kind: "screen-reader", text: "اضغط للبحث في {screen}" },
  "search.searching": { kind: "help", text: "جارٍ البحث…" },
  "search.empty": { kind: "empty", text: "لا نتائج لـ«{query}» في {screen}." },
  "search.emptyHint": { kind: "help", text: "جرّب كلمة أقصر أو تحقق من الإملاء." },
  "search.error": { kind: "error", text: "تعذّر البحث." },
  "search.applied": { kind: "badge", text: "بحث: {query}" },
  "search.resultsCount": { kind: "screen-reader", text: "{count} نتائج في {screen}" },
  "search.in": { kind: "placeholder", text: "ابحث في {area}" },
  "lab.h.searchField": { kind: "title", text: "بحث داخل قسم" },
  "lab.h.textArea": { kind: "title", text: "نص متعدد الأسطر" },
  "lab.h.amountField": { kind: "title", text: "حقل المبالغ" },
  "title.amountField": { kind: "title", text: "حقل المبلغ" },
  "title.textArea": { kind: "title", text: "حقل الملاحظة" },
  "title.searchField": { kind: "title", text: "حقل البحث" },
  "lab.h.checkbox": { kind: "title", text: "بنود تُشَرّ مستقلة" },
  "state.errorRow": { kind: "badge", text: "حالة الخطأ" },
  "state.fieldReveal": { kind: "badge", text: "كشف الحقل" },
  "state.manageForm": { kind: "badge", text: "نموذج مانج" },
  "state.fractionFull": { kind: "badge", text: "خانات كاملة" },
  "title.checkbox": { kind: "title", text: "مربع الاختيار" }
  // --- Domains (plan B, stage 5): ar-domains.ts, one linking line (PLAN-B) ---
  // ---------------------------------------------------------------------------
}, Fa = { ...Ea, ..._a };
let Tt = {};
function mc(t) {
  Tt = { ...t };
}
function uc() {
  Tt = {};
}
function hc(t) {
  return Tt[t];
}
function o(t, n) {
  let a = Tt[t] ?? Fa[t].text;
  if (n)
    for (const [r, i] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const ea = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function de() {
  return {
    unit: o("money.unit"),
    minus: o("money.ariaMinus"),
    dinar: o("money.ariaDinar"),
    fils: o("money.ariaFils"),
    and: o("money.ariaAnd"),
    forYou: o("money.forYou"),
    againstYou: o("money.againstYou"),
    hidden: o("money.ariaHidden"),
    missing: o("money.ariaMissing"),
    inWord: o("sr.in"),
    outWord: o("sr.out"),
    hiddenGlyph: o("money.hiddenGlyph"),
    missingGlyph: o("money.missing")
  };
}
const Oa = new Intl.PluralRules("ar");
function ln(t, n) {
  switch (Oa.select(t)) {
    case "zero":
      return n.zero;
    case "one":
      return n.one;
    case "two":
      return n.two;
    case "few":
      return `${t} ${n.few}`;
    case "many":
      return `${t} ${n.many}`;
    default:
      return `${t} ${n.many}`;
  }
}
const qa = "ص", za = "م";
function xn(t) {
  return `${t < 10 ? "0" : ""}${t}`;
}
function Wa(t) {
  return t instanceof Date ? { h: t.getHours(), m: t.getMinutes() } : t;
}
function Ua(t) {
  const { h: n, m: a } = Wa(t), r = n < 12 ? qa : za, i = n % 12 === 0 ? 12 : n % 12;
  return `${xn(i)}:${xn(a)} ${r}`;
}
const Ft = "−", Ya = "+", st = 3;
function Ga(t) {
  const n = String(t).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), d = i.replace(/[^0-9]/g, "") || "0", l = (s + "000").slice(0, st), m = BigInt(d) * 10n ** BigInt(st) + BigInt(l || "0");
  return { negative: a, fils: m };
}
function Xa(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Qa(t, n = "compact", a = !1) {
  const r = 10n ** BigInt(st), i = t / r, s = t % r;
  let d = "";
  if (n === "detailed" || s !== 0n) {
    const l = s.toString().padStart(st, "0");
    d = `.${n === "detailed" || !a ? l : l.replace(/0+$/, "")}`;
  }
  return { int: Xa(i.toString()), frac: d };
}
function nt(t, n) {
  const a = 10n ** BigInt(st), r = t / a, i = t % a;
  let s = `${r.toString()} ${n.dinar}`;
  return i !== 0n && (s += ` ${n.and}${i.toString()} ${n.fils}`), s;
}
function Pe(t, n) {
  const a = n.texts;
  if (t == null)
    return {
      missing: !0,
      hidden: !1,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: "",
      debtWord: n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "",
      display: a.missingGlyph,
      aria: a.missing
    };
  if (n.hidden) {
    const b = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", f = b ? `${b} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: b,
      display: f,
      aria: a.hidden
    };
  }
  const { negative: i, fils: s } = Ga(t), d = Qa(s, n.mode, n.trimZeros ?? !1), l = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = l ? "" : n.flow === "in" ? Ya : n.flow === "out" ? Ft : n.flow === "transfer" ? "" : i ? Ft : "", h = `${m}${d.int}${d.frac}`, p = l ? `${l} ${h} ${a.unit}` : `${h} ${a.unit}`;
  let u;
  return l ? u = `${l} ${nt(s, a)}` : n.flow === "in" ? u = `${a.inWord} ${nt(s, a)}` : n.flow === "out" ? u = `${a.outWord} ${nt(s, a)}` : m === Ft ? u = `${a.minus} ${nt(s, a)}` : u = nt(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: d.int,
    frac: d.frac,
    unit: a.unit,
    debtWord: l,
    display: p,
    aria: u
  };
}
const ta = dn({ hidden: !1 });
function na({ children: t, hidden: n = !1 }) {
  const a = De(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ e(ta.Provider, { value: a, children: t });
}
function Ve() {
  const { hidden: t } = jt(ta);
  return { hidden: t, visible: !t };
}
const aa = dn({ density: "regular" });
function pc({ children: t, density: n = "regular" }) {
  const a = De(() => ({ density: n }), [n]);
  return /* @__PURE__ */ e(aa.Provider, { value: a, children: t });
}
function cn() {
  return jt(aa);
}
const Ka = 500, Ja = _e("motion.press-cancel-px");
function F(t = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = t, [i, s] = C(!1), d = j(null), l = j(null), m = j(!1), h = le(() => {
    l.current !== null && (clearTimeout(l.current), l.current = null);
  }, []), p = le(() => {
    h(), d.current = null, m.current = !1, s(!1);
  }, [h]), u = le(
    (g) => {
      if (!r && !(g.pointerType === "mouse" && g.button !== 0)) {
        if (g.pointerType !== "touch" && typeof g.currentTarget.setPointerCapture == "function")
          try {
            g.currentTarget.setPointerCapture(g.pointerId);
          } catch {
          }
        d.current = { x: g.clientX, y: g.clientY }, m.current = !1, s(!0), a && (l.current = setTimeout(() => {
          m.current = !0, a();
        }, Ka));
      }
    },
    [r, a]
  ), b = le(
    (g) => {
      if (!i || d.current === null) return;
      const k = g.clientX - d.current.x, y = g.clientY - d.current.y;
      Math.hypot(k, y) > Ja && p();
    },
    [i, p]
  ), f = le(
    (g) => {
      if (!i) return;
      const k = m.current;
      p(), !k && !r && n?.();
    },
    [i, r, n, p]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: u,
      onPointerMove: b,
      onPointerUp: f,
      onPointerCancel: p
    }
  };
}
const er = 3, tr = 10, nr = 150, ar = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : Kt(window.visualViewport);
function Kt(t) {
  const n = t.height, a = t.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: t.scale, keyboardHeight: r };
}
function rr() {
  const [t, n] = C(ar);
  return G(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(Kt(a));
    let i = 0, s = 0, d = 0, l = null, m = null;
    const h = () => {
      const p = Kt(a);
      (!m || p.height !== m.height || p.offsetTop !== m.offsetTop || p.keyboardHeight !== m.keyboardHeight || p.scale !== m.scale) && (m = p, n(p));
      const u = `${p.height}|${p.offsetTop}|${p.keyboardHeight}`;
      s = u === l ? s + 1 : 0, l = u, d += 1;
      const b = window.innerHeight === p.height + p.offsetTop;
      !(p.keyboardHeight > 0 ? s >= tr : b && s >= er) && d < nr && (i = requestAnimationFrame(h));
    };
    return i = requestAnimationFrame(h), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(i), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), t;
}
function ra(t) {
  const [n, a] = C(!1);
  return G(() => {
    if (!t) return;
    const r = window.setTimeout(() => a(!0), Ce.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [t]), t && n;
}
function ir(t) {
  return 1 - Math.pow(1 - t, 3);
}
function sr() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function fc(t, n, a) {
  const [r, i] = C(() => a ? t : n), s = j(0), d = sr();
  return G(() => {
    if (d || !a || t === n) {
      const u = requestAnimationFrame(() => i(n));
      return () => cancelAnimationFrame(u);
    }
    const m = performance.now(), h = Ce.motion.count.ms, p = (u) => {
      const b = Math.min(1, (u - m) / h);
      i(t + (n - t) * ir(b)), b < 1 && (s.current = requestAnimationFrame(p));
    };
    return s.current = requestAnimationFrame(p), () => cancelAnimationFrame(s.current);
  }, [a, t, n, d]), G(() => () => cancelAnimationFrame(s.current), []), a && !d && t !== n && r !== n ? r : n;
}
const mn = dn({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function or(t, n) {
  switch (n.type) {
    case "register":
      return t.includes(n.id) ? t : [...t, n.id];
    case "unregister":
      return t.includes(n.id) ? t.filter((a) => a !== n.id) : t;
    default:
      return t;
  }
}
function gc({ children: t }) {
  const [n, a] = Va(or, []), r = le((d) => a({ type: "register", id: d }), []), i = le((d) => a({ type: "unregister", id: d }), []), s = De(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: i }),
    [n, r, i]
  );
  return /* @__PURE__ */ e(mn.Provider, { value: s, children: t });
}
function bc() {
  const { sheetIds: t, registerSheet: n, unregisterSheet: a } = jt(mn), r = ze();
  Le(() => (n(r), () => a(r)), [r, n, a]);
  const i = t.indexOf(r) + 1 || t.length + 1, s = Math.min(i, 2), d = i === t.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: d
  };
}
function kc() {
  const { sheetIds: t } = jt(mn);
  return t.length;
}
function vc(t) {
  return o(t.key, t.vars);
}
const ia = "−", dr = "–";
function lr(t) {
  const n = String(t).trim(), a = n.startsWith("-") || n.startsWith(ia), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), d = i.replace(/[^0-9]/g, "") || "0", l = (s + "000").slice(0, 3), m = BigInt(d) * 10n ** 3n + BigInt(l || "0");
  return { negative: a, thousandths: m };
}
function cr(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function xc(t, n = "compact") {
  const { negative: a, thousandths: r } = lr(t), i = r / 1000n, s = r % 1000n, d = cr(i.toString());
  let l;
  return n === "detailed" ? l = `.${s.toString().padStart(3, "0")}` : l = s === 0n ? "" : `.${s.toString().padStart(3, "0")}`, `${a ? ia : ""}${d}${l}`;
}
function Jt(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), i = Number(n[3]);
  if (!(r < 1 || r > 12 || i < 1 || i > 31))
    return { year: a, month: r, day: i };
}
const en = (t) => t < 10 ? `0${t}` : String(t);
function yn(t) {
  const n = Jt(t);
  return n ? `${en(n.day)}/${en(n.month)}/${n.year}` : t;
}
function yc(t) {
  const n = yn(t.start);
  switch (t.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${dr} ${yn(t.end ?? t.start)}`;
    case "month": {
      const a = Jt(t.start);
      return a ? `${en(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = Jt(t.start);
      return a ? String(a.year) : n;
    }
  }
}
function wc(t) {
  const n = Math.max(0, Math.floor(t));
  if (n === 0) return { key: "a.today" };
  if (n === 1) return { key: "l.age_day1" };
  if (n === 2) return { key: "l.age_day2" };
  if (n <= 10) return { key: "l.age_days", vars: { n } };
  if (n <= 13) return { key: "l.age_days_many", vars: { n } };
  if (n <= 55) {
    const r = Math.floor(n / 7);
    return r === 2 ? { key: "l.age_week2" } : { key: "l.age_weeks", vars: { n: r } };
  }
  const a = Math.floor(n / 30);
  return a === 1 ? { key: "l.age_month1" } : a === 2 ? { key: "l.age_month2" } : a <= 10 ? { key: "l.age_months", vars: { n: a } } : { key: "l.age_months_many", vars: { n: a } };
}
const mr = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ e("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ e("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function Zt({ size: t = 28, className: n, ...a }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: mr
    }
  );
}
const ur = {
  regular: /* @__PURE__ */ e("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function Nc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ur[n]
    }
  );
}
const hr = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function Ac({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: hr[n]
    }
  );
}
const pr = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function Sc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: pr[n]
    }
  );
}
const fr = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function gr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: fr[n]
    }
  );
}
const br = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function Pc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: br[n]
    }
  );
}
const kr = {
  regular: /* @__PURE__ */ e("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function vr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: kr[n]
    }
  );
}
const xr = {
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function yr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: xr[n]
    }
  );
}
const wr = {
  regular: /* @__PURE__ */ e("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Nr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: wr[n]
    }
  );
}
const Ar = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function ct({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Ar[n]
    }
  );
}
const Sr = {
  bold: /* @__PURE__ */ e("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function et({
  size: t = 16,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Sr[n]
    }
  );
}
const Pr = {
  bold: /* @__PURE__ */ e("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function $t({
  size: t = 16,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Pr[n]
    }
  );
}
const Cr = {
  regular: /* @__PURE__ */ e("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function un({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Cr[n]
    }
  );
}
const Br = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Ze({
  size: t = 16,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Br[n]
    }
  );
}
const Hr = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function sa({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Hr[n]
    }
  );
}
const Mr = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Oe({
  size: t = 20,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Mr[n]
    }
  );
}
const jr = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function qe({
  size: t = 16,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: jr[n]
    }
  );
}
const Tr = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" })
};
function Cc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Tr[n]
    }
  );
}
const Zr = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Bc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Zr[n]
    }
  );
}
const $r = {
  regular: /* @__PURE__ */ e("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
};
function Hc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: $r[n]
    }
  );
}
const Lr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
};
function Mc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Lr[n]
    }
  );
}
const Vr = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
};
function jc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Vr[n]
    }
  );
}
const Ir = {
  regular: /* @__PURE__ */ e("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
};
function Tc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ir[n]
    }
  );
}
const Rr = {
  regular: /* @__PURE__ */ e("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
};
function Zc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Rr[n]
    }
  );
}
const _r = {
  regular: /* @__PURE__ */ e("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
};
function $c({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: _r[n]
    }
  );
}
const Dr = {
  regular: /* @__PURE__ */ e("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
};
function Lc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Dr[n]
    }
  );
}
const Er = {
  regular: /* @__PURE__ */ e("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
};
function Vc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Er[n]
    }
  );
}
const Fr = {
  regular: /* @__PURE__ */ e("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function Ic({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Fr[n]
    }
  );
}
const Or = {
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
};
function Rc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Or[n]
    }
  );
}
const qr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
};
function _c({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: qr[n]
    }
  );
}
const zr = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Dc({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: zr[n]
    }
  );
}
const Wr = {
  regular: /* @__PURE__ */ e("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function Ur({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Wr[n]
    }
  );
}
const Yr = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function Ec({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Yr[n]
    }
  );
}
const Gr = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function Fc({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Gr[n]
    }
  );
}
const Xr = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function oa({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Xr[n]
    }
  );
}
const Qr = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function Kr({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Qr[n]
    }
  );
}
const Jr = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function hn({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Jr[n]
    }
  );
}
const ei = {
  bold: /* @__PURE__ */ e("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function ti({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ei[n]
    }
  );
}
const ni = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function ai({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ni[n]
    }
  );
}
const ri = {
  regular: /* @__PURE__ */ e("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function da({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ri[n]
    }
  );
}
const ii = {
  regular: /* @__PURE__ */ e("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function la({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ii[n]
    }
  );
}
const si = {
  regular: /* @__PURE__ */ e("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function St({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: si[n]
    }
  );
}
const oi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function ca({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: oi[n]
    }
  );
}
const di = {
  regular: /* @__PURE__ */ e("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Lt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: di[n]
    }
  );
}
const li = {
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function ci({
  size: t = 14,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: li[n]
    }
  );
}
const mi = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function ui({
  size: t = 14,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: mi[n]
    }
  );
}
const hi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function pn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: hi[n]
    }
  );
}
const pi = {
  regular: /* @__PURE__ */ e("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function fi({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: pi[n]
    }
  );
}
const gi = {
  regular: /* @__PURE__ */ e("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function bi({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: gi[n]
    }
  );
}
const ki = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function vi({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ki[n]
    }
  );
}
const xi = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function yi({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: xi[n]
    }
  );
}
const wi = {
  regular: /* @__PURE__ */ e("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function Oc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: wi[n]
    }
  );
}
const Ni = {
  regular: /* @__PURE__ */ e("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function qc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ni[n]
    }
  );
}
const Ai = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Si({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ai[n]
    }
  );
}
const Pi = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function zc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Pi[n]
    }
  );
}
const Ci = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Wc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ci[n]
    }
  );
}
const Bi = {
  regular: /* @__PURE__ */ e("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function Uc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Bi[n]
    }
  );
}
const Hi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function Yc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Hi[n]
    }
  );
}
const Mi = {
  regular: /* @__PURE__ */ e("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function Gc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Mi[n]
    }
  );
}
const ji = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function Ti({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ji[n]
    }
  );
}
const Zi = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Pt({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Zi[n]
    }
  );
}
const $i = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Li({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: $i[n]
    }
  );
}
const Vi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function fn({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Vi[n]
    }
  );
}
const Ii = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Vt({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ii[n]
    }
  );
}
const Ri = {
  regular: /* @__PURE__ */ e("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function gn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ri[n]
    }
  );
}
const _i = {
  regular: /* @__PURE__ */ e("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function ma({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: _i[n]
    }
  );
}
const Di = {
  regular: /* @__PURE__ */ e("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function Ei({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Di[n]
    }
  );
}
const Fi = {
  regular: /* @__PURE__ */ e("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function Oi({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Fi[n]
    }
  );
}
const qi = {
  regular: /* @__PURE__ */ e("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function zi({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: qi[n]
    }
  );
}
const Wi = {
  regular: /* @__PURE__ */ e("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Ui({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Wi[n]
    }
  );
}
const Yi = {
  regular: /* @__PURE__ */ e("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function Gi({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Yi[n]
    }
  );
}
const Xi = {
  regular: /* @__PURE__ */ e("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Qi({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Xi[n]
    }
  );
}
const Ki = {
  regular: /* @__PURE__ */ e("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function Ji({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ki[n]
    }
  );
}
const es = {
  regular: /* @__PURE__ */ e("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function ts({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: es[n]
    }
  );
}
const ns = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Xc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ns[n]
    }
  );
}
const as = {
  regular: /* @__PURE__ */ e("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Qc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: as[n]
    }
  );
}
const rs = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function is({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: rs[n]
    }
  );
}
const ss = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function os({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ss[n]
    }
  );
}
const ds = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Kc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ds[n]
    }
  );
}
const ls = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function cs({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ls[n]
    }
  );
}
const ms = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Jc({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ms[n]
    }
  );
}
const us = {
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function e0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: us[n]
    }
  );
}
const hs = {
  bold: /* @__PURE__ */ e("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function t0({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: hs[n]
    }
  );
}
const ps = {
  regular: /* @__PURE__ */ e("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function fs({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ps[n]
    }
  );
}
const gs = {
  fill: /* @__PURE__ */ e("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ e("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ e("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function tn({
  size: t = 14,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: gs[n]
    }
  );
}
const bs = {
  regular: /* @__PURE__ */ e("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function wn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: bs[n]
    }
  );
}
const ks = {
  bold: /* @__PURE__ */ e("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function vs({
  size: t = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ks[n]
    }
  );
}
const xs = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function n0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: xs[n]
    }
  );
}
const ys = {
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
};
function a0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ys[n]
    }
  );
}
const ws = {
  regular: /* @__PURE__ */ e("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
};
function r0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ws[n]
    }
  );
}
const Ns = {
  regular: /* @__PURE__ */ e("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function i0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ns[n]
    }
  );
}
const As = {
  regular: /* @__PURE__ */ e("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
};
function s0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: As[n]
    }
  );
}
const Ss = {
  regular: /* @__PURE__ */ e("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
};
function o0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ss[n]
    }
  );
}
const Ps = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })
};
function d0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ps[n]
    }
  );
}
const Cs = {
  regular: /* @__PURE__ */ e("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" })
};
function Bs({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Cs[n]
    }
  );
}
const Hs = {
  regular: /* @__PURE__ */ e("path", { d: "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z" })
};
function l0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Hs[n]
    }
  );
}
const Ms = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
};
function c0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Ms[n]
    }
  );
}
const js = {
  regular: /* @__PURE__ */ e("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
};
function m0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: js[n]
    }
  );
}
const Ts = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
};
function u0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ts[n]
    }
  );
}
const Zs = {
  regular: /* @__PURE__ */ e("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
};
function h0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Zs[n]
    }
  );
}
const $s = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
};
function p0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: $s[n]
    }
  );
}
const Ls = {
  regular: /* @__PURE__ */ e("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
};
function f0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ls[n]
    }
  );
}
const Vs = {
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function g0({
  size: t = 16,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Vs[n]
    }
  );
}
const Is = {
  regular: /* @__PURE__ */ e("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function b0({
  size: t = 16,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Is[n]
    }
  );
}
const Rs = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function k0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Rs[n]
    }
  );
}
const _s = {
  regular: /* @__PURE__ */ e("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" })
};
function v0({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: _s[n]
    }
  );
}
const Ds = {
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function x0({
  size: t = 14,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ds[n]
    }
  );
}
const Es = {
  fill: /* @__PURE__ */ e("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function y0({
  size: t = 24,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Es[n]
    }
  );
}
const Fs = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function w0({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Fs[n]
    }
  );
}
const Os = {
  regular: /* @__PURE__ */ e("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function N0({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Os[n]
    }
  );
}
const qs = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" })
};
function A0({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: qs[n]
    }
  );
}
const zs = {
  regular: /* @__PURE__ */ e("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
};
function S0({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: zs[n]
    }
  );
}
const Ws = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function P0({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ws[n]
    }
  );
}
const Us = {
  regular: /* @__PURE__ */ e("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
};
function C0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Us[n]
    }
  );
}
const Ys = {
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function B0({
  size: t = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ys[n]
    }
  );
}
const Gs = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function H0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Gs[n]
    }
  );
}
const Xs = {
  regular: /* @__PURE__ */ e("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
};
function M0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Xs[n]
    }
  );
}
const Qs = {
  regular: /* @__PURE__ */ e("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
};
function j0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Qs[n]
    }
  );
}
const Ks = {
  regular: /* @__PURE__ */ e("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
};
function T0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ks[n]
    }
  );
}
const Js = {
  regular: /* @__PURE__ */ e("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
};
function Z0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Js[n]
    }
  );
}
const eo = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
};
function $0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: eo[n]
    }
  );
}
const to = {
  regular: /* @__PURE__ */ e("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
};
function L0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: to[n]
    }
  );
}
const no = {
  regular: /* @__PURE__ */ e("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
};
function V0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: no[n]
    }
  );
}
const ao = {
  regular: /* @__PURE__ */ e("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
};
function I0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ao[n]
    }
  );
}
const ro = {
  regular: /* @__PURE__ */ e("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function R0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ro[n]
    }
  );
}
const io = {
  regular: /* @__PURE__ */ e("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
};
function _0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: io[n]
    }
  );
}
const so = {
  regular: /* @__PURE__ */ e("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
};
function D0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: so[n]
    }
  );
}
const oo = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function E0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: oo[n]
    }
  );
}
const lo = {
  regular: /* @__PURE__ */ e("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
};
function F0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: lo[n]
    }
  );
}
const co = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
};
function O0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: co[n]
    }
  );
}
const mo = {
  regular: /* @__PURE__ */ e("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
};
function q0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: mo[n]
    }
  );
}
const uo = {
  regular: /* @__PURE__ */ e("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
};
function z0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: uo[n]
    }
  );
}
const ho = {
  regular: /* @__PURE__ */ e("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
};
function W0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ho[n]
    }
  );
}
const po = {
  regular: /* @__PURE__ */ e("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
};
function U0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: po[n]
    }
  );
}
const fo = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
};
function Y0({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: fo[n]
    }
  );
}
const G0 = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport"];
function ie({
  value: t,
  flow: n,
  debt: a,
  mode: r,
  trimZeros: i = !1,
  direction: s = "none",
  muted: d = !1,
  unknown: l = !1,
  size: m = "md",
  state: h = "idle",
  disabled: p = !1,
  className: u,
  id: b,
  style: f,
  ref: g,
  ...k
}) {
  const { hidden: y } = Ve(), w = y && t !== null && t !== void 0, x = typeof t == "number" ? t < 0 : typeof t == "string" ? t.trim().startsWith("-") || t.trim().startsWith("−") : !1;
  let v = s;
  s !== "none" && (x || w) && (x && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders without it (spec 3.1: the value must be >= 0)."), v = "none");
  const N = Pe(t, { flow: v === "in" ? "in" : v === "out" ? "out" : n, debt: a, hidden: w, mode: r, trimZeros: i, texts: de() }), B = [
    "mds-money",
    `mds-money--${m}`,
    m === "lg" ? "mds-number-lg" : "",
    v === "in" ? "mds-money--in" : "",
    d ? "mds-money--muted" : "",
    l ? "mds-money--unknown" : "",
    p ? "mds-money--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return G(() => {
    if (v !== "in" || !g || typeof g == "function") return;
    g.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: direction=in is ignored on HeroSurface - the green does not read on brand-anchor (spec 3.1, criterion 2).");
  }, [v, g]), h === "loading" ? /* @__PURE__ */ e("span", { ref: g, id: b, style: f, className: B, "aria-busy": "true", "data-ds-check": "money", ...k, children: /* @__PURE__ */ e("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ c("span", { ref: g, id: b, style: f, className: B, "data-ds-check": "money", ...k, children: [
    /* @__PURE__ */ c("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      N.debtWord ? /* @__PURE__ */ e("span", { className: "mds-money-debt", children: N.debtWord }) : null,
      !w && l ? /* @__PURE__ */ e("span", { className: "mds-money-unknown-text", children: o("l.unknown_balance") }) : N.missing ? /* @__PURE__ */ e("span", { className: "mds-money-missing", children: de().missingGlyph }) : /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ e("bdi", { className: "mds-money-value", dir: "ltr", children: N.hidden ? de().hiddenGlyph : /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ c("span", { className: "mds-money-integer", children: [
            N.sign,
            N.int
          ] }),
          N.frac ? /* @__PURE__ */ e("span", { className: "mds-money-fraction", children: N.frac }) : null
        ] }) }),
        /* @__PURE__ */ e("span", { className: "mds-money-unit", children: N.unit })
      ] })
    ] }, w ? "hidden" : "shown"),
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: w || !l ? N.aria : o("l.unknown_balance") })
  ] });
}
const X0 = [
  "default",
  "signedIn",
  "signedOut",
  "transfer",
  "debtForYou",
  "debtAgainstYou",
  "hidden",
  "missing",
  "loading",
  "disabled",
  "longest",
  "sizes",
  "trimZeros"
];
function go({
  onChange: t,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const { hidden: m, visible: h } = Ve(), p = m ? Nr : yr, u = o(m ? "button.showAmounts" : "button.hideAmounts"), b = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: d,
      id: i,
      style: s,
      "data-ds-check": "amount-visibility-toggle",
      ...l,
      type: "button",
      className: b,
      "aria-label": u,
      disabled: n,
      onClick: () => t?.(!h),
      children: /* @__PURE__ */ e(p, { size: 24 })
    }
  );
}
const Q0 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function K0({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: d,
  id: l,
  style: m,
  ref: h,
  "aria-label": p,
  ...u
}) {
  const b = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    i ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: h, id: l, style: m, className: b, "data-ds-check": "checkbox", ...u, children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: i,
        onChange: (f) => r?.(f.target.checked),
        "aria-label": p,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ e("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ e(Ze, { size: 14 }) }),
    /* @__PURE__ */ c("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-checkbox-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ e("span", { className: "mds-checkbox-error mds-type-caption", children: o("checkbox.tickThis") }) : null
  ] });
}
const J0 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function e1({
  label: t,
  items: n,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const u = ze(), b = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: h, id: l, style: m, className: b, "data-ds-check": "radio", ...p, children: [
    /* @__PURE__ */ e("span", { className: "mds-radio-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": t, children: n.map((f) => {
      const g = f.value === a;
      return /* @__PURE__ */ c("div", { className: "mds-radio-item", "data-ds-check": "radio", children: [
        /* @__PURE__ */ c("label", { className: "mds-control-row mds-radio-row", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "radio",
              className: "mds-radio-input mds-sr-input",
              name: u,
              checked: g,
              disabled: i || f.disabled,
              onChange: () => r?.(f.value)
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-radio-dot" }) }),
          /* @__PURE__ */ c("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-radio-row-label mds-type-body", children: f.label }),
            f.caption ? /* @__PURE__ */ e("span", { className: "mds-radio-caption mds-type-caption", children: f.caption }) : null
          ] })
        ] }),
        g && f.reveal !== void 0 ? /* @__PURE__ */ e("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ e("div", { className: "mds-radio-reveal-content", children: f.reveal }) }) : null
      ] }, f.value);
    }) }),
    s === "error" ? /* @__PURE__ */ e("span", { className: "mds-radio-error mds-type-caption", children: o("radio.choose").replace("{label}", t) }) : null
  ] });
}
const t1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function bo({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: d, style: l, className: p, "data-ds-check": "toggle", ...h, children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: i,
        onChange: (u) => r?.(u.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ c("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-toggle-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-toggle-track", children: /* @__PURE__ */ e("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ e(Ze, { size: 14 }) }) }) })
  ] });
}
const n1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function ua({
  label: t,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = a.length > 0, u = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: d, style: l, className: u, "data-ds-check": "search-field", ...h, children: [
    /* @__PURE__ */ e(sa, { size: 20 }),
    /* @__PURE__ */ e(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": t,
        placeholder: n,
        value: a,
        disabled: i,
        enterKeyHint: "search",
        onChange: (b) => r?.(b.target.value)
      }
    ),
    p ? /* @__PURE__ */ e(
      ko,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function ko({ onClear: t }) {
  const { isPressed: n, pressProps: a } = F({ onPress: t });
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "search-field",
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": o("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ e(Oe, { size: 20 })
    }
  );
}
const a1 = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function mt({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: d = !1,
  optional: l = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const f = ze(), g = De(() => `${f}-error`, [f]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    d ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: h, style: p, className: k, "data-ds-check": "text-area", ...b, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: h ?? f, children: [
      t,
      l ? /* @__PURE__ */ e("span", { className: "mds-text-area-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "textarea",
      {
        ref: u,
        id: h ?? f,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: d,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? g : void 0,
        enterKeyHint: "enter",
        onChange: (y) => r?.(y.target.value),
        onInput: (y) => {
          const w = y.currentTarget;
          w.style.height = "auto", w.style.height = `${w.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ c("span", { id: g, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ e(qe, { size: 16 }),
      /* @__PURE__ */ e("span", { children: n })
    ] }) : n ? /* @__PURE__ */ e("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ e("span", { children: n }) }) : null
  ] });
}
const r1 = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], Nn = 1632, vo = 1641, xo = 1643;
function yo(t) {
  let n = "", a = !1;
  for (const i of t) {
    const s = i.codePointAt(0);
    if (s >= Nn && s <= vo) {
      const d = String(s - Nn);
      n = r(n, d);
      continue;
    }
    if (i >= "0" && i <= "9") {
      n = r(n, i);
      continue;
    }
    if ((s === xo || i === "." || i === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
function ha({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: d = !1,
  className: l,
  id: m,
  style: h,
  ref: p,
  useSystemKeyboard: u = !0,
  allowZero: b = !1,
  ...f
}) {
  const [g, k] = C(!1), y = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    d ? "mds-amount-field--draft" : "",
    l
  ].filter(Boolean).join(" "), w = g || a === "" ? a : Pe(a, { mode: "detailed", texts: de() }).int + Pe(a, { mode: "detailed", texts: de() }).frac, x = (S) => S === "" || !/^[0.]+$/.test(S) ? !1 : !b, v = (S) => {
    if (S.includes("-") || S.includes("−")) return;
    const N = yo(S);
    x(N) || r?.(N);
  };
  return /* @__PURE__ */ c("div", { id: m, style: h, className: y, "data-ds-check": "amount-field", ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-amount-field-label mds-type-label", children: t }),
    /* @__PURE__ */ c("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ e(
        "input",
        {
          ref: p,
          className: [
            "mds-amount-field-input",
            // ADDENDUM 2.1: past 13 characters the type drops in ONE step to
            // number-lg — the shared .mds-number-lg class (base.css), exactly
            // the Money/HeroSurface drop (23.20).
            w.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: u ? "decimal" : "none",
          enterKeyHint: "next",
          value: w,
          disabled: i,
          "aria-label": t,
          "aria-invalid": s === "error" || void 0,
          onFocus: () => k(!0),
          onBlur: () => k(!1),
          "data-long": w.length > 13 ? "true" : void 0,
          onChange: (S) => v(S.target.value)
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-amount-field-unit", children: de().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const i1 = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], He = {
  0: "keypad.sr0",
  1: "keypad.sr1",
  2: "keypad.sr2",
  3: "keypad.sr3",
  4: "keypad.sr4",
  5: "keypad.sr5",
  6: "keypad.sr6",
  7: "keypad.sr7",
  8: "keypad.sr8",
  9: "keypad.sr9",
  "000": "keypad.sr000",
  ".": "keypad.srDecimal"
};
function Me({ value: t, label: n, style: a, disabled: r, onPress: i }) {
  const { isPressed: s, pressProps: d } = F({ onPress: i, disabled: r }), l = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    s ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "amount-keypad",
      type: "button",
      className: l,
      style: a,
      "aria-label": o(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...d,
      children: /* @__PURE__ */ e("span", { className: "mds-keypad-key-label mds-number-lg", children: t })
    }
  );
}
function wo({ style: t, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = F({ onPress: a, onLongPress: r, disabled: n }), d = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    i ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: d,
      style: t,
      "aria-label": o("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...s,
      children: /* @__PURE__ */ e(Ti, { size: 24 })
    }
  );
}
function No({
  value: t = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const h = t.includes("."), p = h ? (t.split(".")[1] ?? "").length : 0, u = h && p >= 3, b = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), f = (g) => r || g === "." && h || g !== "." && u;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: d,
      className: b,
      dir: "ltr",
      role: "group",
      "aria-label": o("keypad.srGroup"),
      "data-value": t,
      "data-ds-check": "amount-keypad",
      ...m,
      children: [
        /* @__PURE__ */ e(Me, { value: "1", label: He[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: f("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ e(Me, { value: "2", label: He[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: f("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ e(Me, { value: "3", label: He[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: f("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ e(
          wo,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ e(Me, { value: "4", label: He[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: f("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ e(Me, { value: "5", label: He[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: f("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ e(Me, { value: "6", label: He[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: f("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ e(Me, { value: "7", label: He[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: f("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ e(Me, { value: "8", label: He[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: f("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ e(Me, { value: "9", label: He[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: f("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ e(Me, { value: ".", label: He["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: f("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ e(Me, { value: "0", label: He[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: f("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ e(Me, { value: "000", label: He["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: f("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const s1 = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], Ue = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function o1({
  value: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const h = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), p = (u, b) => {
    const f = u === void 0 ? -1 : Ue.findIndex((g) => g.value === u);
    return Ue[(f + b + Ue.length) % Ue.length] ?? Ue[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: d,
      className: h,
      role: "radiogroup",
      "aria-label": o("movementType.srGroup"),
      "data-value": t ?? "",
      "data-ds-check": "movement-type-control",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-segmented", children: Ue.map((u) => /* @__PURE__ */ e(
          Ao,
          {
            segment: u,
            selected: u.value === t,
            disabled: a,
            onChange: n,
            walk: p
          },
          u.value
        )) }),
        r === "error" ? /* @__PURE__ */ e("span", { className: "mds-movement-type-error mds-type-caption", children: o("movementType.choose") }) : null
      ]
    }
  );
}
function Ao({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: d } = F({ onPress: () => r?.(t.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "movement-type-control",
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": o(t.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const h = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (h === 0) return;
        m.preventDefault();
        const p = i(t.value, h);
        r?.(p.value);
        const u = m.currentTarget.parentElement;
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[Ue.findIndex((f) => f.value === p.value)]?.focus();
      },
      ...d,
      children: /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: o(t.word) })
    }
  );
}
const d1 = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function ge({
  label: t,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: i,
  variant: s = "plain",
  className: d,
  id: l,
  style: m,
  ref: h,
  children: p,
  ...u
}) {
  const { isPressed: b, pressProps: f } = F({ onPress: n, onLongPress: a, disabled: r }), { density: g } = cn(), y = [
    "mds-icon-button",
    (i ?? g) === "large" ? "mds-icon-button--large" : "",
    s === "secondary" ? "mds-icon-button--secondary" : "",
    b ? "mds-icon-button--pressed" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: h,
      id: l,
      style: m,
      "data-ds-check": "icon-button",
      ...u,
      ...f,
      type: "button",
      className: y,
      "aria-label": t,
      disabled: r,
      children: [
        s === "secondary" ? /* @__PURE__ */ e("span", { className: "mds-icon-button-tile", "aria-hidden": "true", "data-ds-check": "icon-button-secondary" }) : null,
        p
      ]
    }
  );
}
const l1 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function ce({
  variant: t = "primary",
  mode: n = "surface",
  tone: a,
  size: r = "md",
  density: i,
  loading: s = !1,
  saveState: d = "idle",
  onSaveShown: l,
  leading: m,
  trailing: h,
  onPress: p,
  onLongPress: u,
  disabled: b = !1,
  className: f,
  id: g,
  style: k,
  ref: y,
  children: w,
  ...x
}) {
  const v = d === "sending", S = s || v, { isPressed: N, pressProps: B } = F({
    onPress: p,
    onLongPress: u,
    disabled: b || S
  }), A = ra(S), H = d === "saved", P = j(l);
  G(() => {
    P.current = l;
  }, [l]);
  const T = j({ timer: null, fired: !0 });
  G(() => {
    if (!H || T.current.timer !== null && !T.current.fired) return;
    const W = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, z = W ? Ce.motion["save-hold-reduced"].ms : Ce.motion["save-hold"].ms, Y = W ? z : Ce.motion["check-draw"].ms + z, Z = { timer: null, fired: !1 };
    Z.timer = window.setTimeout(() => {
      Z.fired = !0, T.current = { timer: null, fired: !0 }, P.current?.();
    }, Y), T.current = Z;
  }, [H]), G(() => {
    d === "failed" && T.current.timer !== null && !T.current.fired && (window.clearTimeout(T.current.timer), T.current = { timer: null, fired: !0 });
  }, [d]);
  const D = cn().density, I = i ?? D, R = [
    "mds-button",
    `mds-button--${t}`,
    `mds-button--${r}`,
    I === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    a === "anchor" && t === "secondary" ? "mds-button--tone-anchor" : "",
    N ? "mds-button--pressed" : "",
    v ? "mds-button--saving" : "",
    H ? "mds-button--saved" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: y,
      id: g,
      style: k,
      "data-ds-check": "button",
      ...x,
      ...B,
      type: "button",
      className: R,
      disabled: b,
      "aria-busy": S || void 0,
      children: [
        A && !v ? /* @__PURE__ */ e("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : m ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: m }) : null,
        /* @__PURE__ */ e("span", { className: "mds-button-label", children: w }),
        h ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: h }) : null,
        v && A ? (
          /* ح24: the spinner replaces the LABEL — the label keeps its box
              (hidden) so the width never moves (criterion 1). */
          /* @__PURE__ */ e("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-button-spinner" }) })
        ) : null,
        H ? (
          /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
              revealed by the check-draw clip — left to right, never
              mirrored; reduced motion lands it complete. The polite
              announcement rides sr.saved. */
          /* @__PURE__ */ c(te, { children: [
            /* @__PURE__ */ e("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ e(Ze, { size: 20, className: "mds-button-check" }) }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", role: "status", children: o("sr.saved") })
          ] })
        ) : null
      ]
    }
  );
}
const c1 = [
  "default",
  "primary",
  "secondary",
  "text",
  "danger",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "sm",
  "withIcon",
  "large"
], bn = /* @__PURE__ */ new Set();
function So(t) {
  bn.add(t);
}
function Po(t) {
  bn.delete(t);
}
function Co() {
  return bn.size;
}
const ft = /* @__PURE__ */ new Set(), pa = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    pa.seen = !0;
  },
  !0
);
const At = { until: 0 }, Bo = 250;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  () => {
    At.until = 0;
  },
  !0
), document.addEventListener(
  "click",
  (t) => {
    performance.now() > At.until || (At.until = 0, !t.isTrusted) || t.target?.closest?.(".mds-sheet") || (t.stopImmediatePropagation(), t.preventDefault());
  },
  !0
));
function me({
  label: t,
  variant: n = "detail",
  size: a = "auto",
  children: r,
  header: i,
  headerActions: s,
  hideClose: d = !1,
  onDismiss: l,
  onClosed: m,
  className: h,
  id: p,
  style: u,
  ref: b,
  ...f
}) {
  const g = a === "full", k = j(null), y = j(null), [w, x] = C(0), [v, S] = C(!1), [N, B] = C(!1), [A, H] = C(!1), P = j(0), T = j(0), D = j(0), I = j(null), R = j(null), W = j(null), {
    onPointerDownCapture: z,
    onPointerUpCapture: Y,
    ...Z
  } = f, M = j(l);
  G(() => {
    M.current = l;
  }, [l]);
  const V = j(m);
  G(() => {
    V.current = m;
  }, [m]);
  const U = le(() => {
    I.current?.focus?.(), M.current(), V.current?.();
  }, []), $ = le(() => {
    g && (I.current = document.activeElement ?? null);
  }, [g]), [O] = C(() => /* @__PURE__ */ Symbol("sheet")), [Q] = C(() => (ft.add(O), ft.size >= 2 || Co() > 0 ? 2 : 1));
  G(
    () => () => {
      ft.delete(O);
    },
    [O]
  );
  const ae = () => {
    const L = k.current?.querySelector(".mds-sheet-panel");
    return L ? L.getBoundingClientRect().height * 0.3 : 0;
  }, re = le(() => {
    if (N) return;
    g || (I.current = document.activeElement ?? null), B(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (_) => setTimeout(() => _(performance.now()), 0))(() => {
      const _ = k.current?.querySelector(".mds-sheet-panel");
      if (!_) {
        U();
        return;
      }
      const K = getComputedStyle(_).transitionDuration, ee = K && K !== "0s" && K !== "";
      if (_.style.transform = "translateY(100%)", !ee) {
        U();
        return;
      }
      const se = String(K).split(",");
      let be = 0;
      for (const ye of se) {
        const we = parseFloat(ye);
        Number.isNaN(we) || (be = Math.max(be, ye.includes("ms") ? we : we * 1e3));
      }
      let fe = !1;
      const Ae = () => {
        fe || (fe = !0, _.removeEventListener("transitionend", X), clearTimeout(ue), U());
      }, X = (ye) => {
        ye.target === _ && Ae();
      }, ue = setTimeout(Ae, Math.ceil(be * 1.25) + 40);
      _.addEventListener("transitionend", X);
    });
  }, [N, U, g]), J = j(() => {
  });
  G(() => {
    J.current = re;
  }, [re]);
  const xe = (L) => {
    if (!v) return;
    const _ = performance.now(), K = _ - D.current;
    K > 0 && (P.current = (L.clientY - T.current) / K), T.current = L.clientY, D.current = _, x(Math.max(0, L.clientY - Se.current));
  }, Se = j(0), We = (L) => {
    const _ = L.target, K = k.current?.querySelector(".mds-sheet-body");
    if (!(K?.contains(_) && K && K.scrollTop > 0)) {
      if (N) {
        const se = k.current?.querySelector(".mds-sheet-panel");
        se && (se.style.transform = w ? `translateY(${w}px)` : ""), B(!1);
      }
      P.current = 0, T.current = L.clientY, D.current = performance.now(), S(!0), L.currentTarget.setPointerCapture?.(L.pointerId);
    }
  }, Xe = () => {
    if (!v) return;
    S(!1);
    const L = w > ae(), _ = P.current > 0.6;
    L || _ ? re() : x(0);
  };
  G(() => {
    const L = (_) => {
      if (_.key !== "Escape") return;
      let K = null;
      for (const ee of ft) K = ee;
      K === O && re();
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [re, O]), G(() => {
    if (!g) return;
    const L = k.current?.querySelector(".mds-sheet-body");
    if (!L) return;
    const _ = () => H(L.scrollTop > 0);
    return L.addEventListener("scroll", _, { passive: !0 }), () => L.removeEventListener("scroll", _);
  }, [g]), G(() => {
    if (!g) return;
    $();
    const L = typeof requestAnimationFrame == "function" ? (ee) => requestAnimationFrame(() => ee()) : (ee) => setTimeout(ee, 0), _ = typeof cancelAnimationFrame == "function" ? (ee) => cancelAnimationFrame(ee) : (ee) => clearTimeout(ee), K = L(() => y.current?.focus());
    return () => _(K);
  }, []), G(() => {
    if (!g) return;
    const L = k.current;
    if (!L || typeof window > "u" || typeof document > "u" || getComputedStyle(L).position !== "fixed") return;
    const _ = [];
    let K = L.parentElement;
    for (; K; ) {
      for (const ee of Array.from(K.parentElement?.children ?? []))
        ee !== K && ee instanceof HTMLElement && !ee.contains(L) && (ee.setAttribute("inert", ""), _.push(ee));
      K = K.parentElement;
    }
    return () => {
      for (const ee of _) ee.removeAttribute("inert");
    };
  }, []);
  const Ee = j(null), q = j(0), oe = j(0);
  G(() => {
    if (q.current = performance.now(), typeof document > "u") return;
    const L = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-sheet-open-settle-ms"
    ) ?? "", _ = parseFloat(L);
    oe.current = Number.isNaN(_) ? 0 : L.includes("ms") ? _ : _ * 1e3;
  }, []);
  const ne = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    n === "full" ? "mds-sheet--full" : "",
    g ? "mds-sheet--size-full" : "",
    Q === 2 ? "mds-sheet--stacked" : "",
    v ? "mds-sheet--dragging" : "",
    N ? "mds-sheet--closing" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (L) => {
        k.current = L, L && (L.close = () => J.current()), typeof b == "function" ? b(L) : b && (b.current = L);
      },
      id: p,
      style: u,
      className: ne,
      "data-ds-sheet-level": String(Q),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t,
      "data-ds-check": "sheet",
      onPointerDownCapture: (L) => {
        R.current = W.current?.contains(L.target) ? L.pointerId : null, z?.(L);
      },
      onPointerUpCapture: (L) => {
        R.current === L.pointerId && (At.until = performance.now() + Bo), R.current = null, Y?.(L);
      },
      ...Z,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (L) => {
              Ee.current = L.pointerId;
            },
            onPointerUp: (L) => {
              Ee.current === L.pointerId && (Ee.current = null, !(performance.now() - q.current < oe.current) && re());
            },
            onPointerCancel: () => {
              Ee.current = null;
            },
            onClick: () => {
              pa.seen || performance.now() - q.current < oe.current || re();
            }
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: W,
            className: "mds-sheet-panel",
            style: w ? { transform: `translateY(${w}px)` } : void 0,
            children: [
              g ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ c("header", { className: A ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ c(ce, { variant: "text", className: "mds-sheet-back", onPress: re, children: [
                    /* @__PURE__ */ e(ct, {}),
                    o("a.back")
                  ] }),
                  /* @__PURE__ */ e(
                    "h2",
                    {
                      ref: y,
                      className: "mds-sheet-title-full mds-type-label-strong",
                      tabIndex: -1,
                      children: t
                    }
                  )
                ] })
              ) : /* @__PURE__ */ c(te, { children: [
                /* @__PURE__ */ c(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (L) => {
                      Se.current = L.clientY - w, We(L);
                    },
                    onPointerMove: xe,
                    onPointerUp: Xe,
                    onPointerCancel: Xe,
                    children: [
                      /* @__PURE__ */ e("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ e("header", { className: "mds-sheet-header", children: i !== void 0 ? i : /* @__PURE__ */ e("h2", { className: "mds-sheet-title mds-type-title-section", children: t }) })
                    ]
                  }
                ),
                d ? null : /* @__PURE__ */ e("div", { className: "mds-sheet-close", children: /* @__PURE__ */ e(ge, { label: o("sheet.close"), onPress: re, children: /* @__PURE__ */ e(un, {}) }) }),
                s ? /* @__PURE__ */ e("div", { className: "mds-sheet-actions", children: s }) : null
              ] }),
              /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: r })
            ]
          }
        )
      ]
    }
  );
}
const m1 = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Ho = _e("motion.response-max-ms");
function fa({
  label: t,
  value: n,
  onChange: a,
  min: r,
  max: i,
  step: s = 1,
  fractional: d = !1,
  unit: l,
  disabled: m = !1,
  className: h,
  id: p,
  style: u,
  ref: b,
  ...f
}) {
  const g = r ?? (d ? 1 : 0), k = n ?? g, y = m || (d ? k - 1 < g : k <= g), w = m || i !== void 0 && k >= i, x = () => String(d ? parseFloat(k.toFixed(3)) : k), [v, S] = C(!1), [N, B] = C(null), A = (M) => {
    const V = N ?? String(parseFloat(k.toFixed(3)));
    let U;
    if (M === "backspace")
      U = V.slice(0, -1);
    else {
      U = V + M;
      const O = U.split(".");
      if (O.length > 2 || O[1] !== void 0 && O[1].length > 3) return;
    }
    B(U);
    const $ = Number.parseFloat(U);
    Number.isFinite($) && ($ < g || i !== void 0 && $ > i || a?.(parseFloat($.toFixed(3))));
  }, [H, P] = C(null), T = H ?? String(k), D = j(null), I = j(() => {
  }), R = j(n), W = le(() => {
    D.current !== null && (clearInterval(D.current), D.current = null);
  }, []), z = le(
    (M) => {
      P(null);
      const V = R.current ?? g, U = d ? V + M : V + M * s;
      U < g || i !== void 0 && U > i || a?.(Number.isInteger(U) ? U : Number(U.toFixed(3)));
    },
    [g, i, s, a, d]
  );
  G(() => {
    I.current = z, R.current = n;
  });
  const Y = le((M) => {
    W(), I.current(M), D.current = setInterval(() => I.current(M), Ho);
  }, [W]);
  G(() => W, [W]);
  const Z = ["mds-quantity-stepper", m ? "mds-quantity-stepper--disabled" : "", h].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: b,
      id: p,
      style: u,
      className: Z,
      dir: "ltr",
      role: "group",
      "aria-label": t,
      "data-value": k,
      "data-ds-check": "quantity-stepper",
      ...f,
      children: [
        /* @__PURE__ */ e(
          An,
          {
            icon: /* @__PURE__ */ e(Li, { size: 20 }),
            name: o("quantity.decrease"),
            disabled: y,
            step: () => z(-1),
            startRepeat: () => Y(-1),
            stopRepeat: W
          }
        ),
        d ? (
          // MANAGE §3.3 ن-خ17: the value opens the keypad (decimal point,
          // ≤3 places) — no direct typing. The announced value carries the
          // unit («2.5 كغ», §3.3-3).
          /* @__PURE__ */ c("span", { className: "mds-quantity-stepper-valuebox", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "mds-quantity-stepper-value mds-type-amount-row",
                disabled: m,
                "aria-label": l ? `${t} ${x()} ${l}` : `${t} ${x()}`,
                "data-ds-check": "quantity-value",
                onClick: () => S(!0),
                children: x()
              }
            ),
            l ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
          ] })
        ) : /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": t,
              value: T,
              disabled: m,
              onFocus: () => P(String(k)),
              onChange: (M) => {
                const V = M.currentTarget.value;
                P(V);
                const U = Number.parseInt(V, 10);
                Number.isFinite(U) && U >= g && (i === void 0 || U <= i) && a?.(U);
              },
              onBlur: () => {
                const M = Number.parseInt(H ?? "", 10), V = Number.isFinite(M) ? Math.min(Math.max(M, g), i ?? Number.MAX_SAFE_INTEGER) : k, U = Math.round(V / s) * s, $ = Math.min(Math.max(U, g), i ?? Number.MAX_SAFE_INTEGER);
                $ !== k && a?.($), P(null);
              }
            }
          ),
          l ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
        ] }),
        /* @__PURE__ */ e(
          An,
          {
            icon: /* @__PURE__ */ e(Pt, { size: 20 }),
            name: o("quantity.increase"),
            disabled: w,
            step: () => z(1),
            startRepeat: () => Y(1),
            stopRepeat: W
          }
        ),
        d && v ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ e(
            me,
            {
              label: t,
              variant: "form",
              onDismiss: () => {
                S(!1), B(null);
              },
              children: /* @__PURE__ */ e(
                No,
                {
                  value: N ?? String(parseFloat(k.toFixed(3))),
                  onChange: A,
                  onLongPress: () => {
                    B(null), a?.(g);
                  }
                }
              )
            }
          )
        ) : null
      ]
    }
  );
}
function An({
  icon: t,
  name: n,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: d, pressProps: l } = F({
    onPress: r,
    onLongPress: i,
    disabled: a
  }), m = [
    "mds-quantity-stepper-button",
    d ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: m,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (h) => {
        (h.key === " " || h.key === "Enter") && !h.repeat && (h.preventDefault(), i());
      },
      onKeyUp: (h) => {
        (h.key === " " || h.key === "Enter") && s();
      },
      ...l,
      onPointerUp: (h) => {
        s(), l.onPointerUp(h);
      },
      onPointerCancel: (h) => {
        s(), l.onPointerCancel(h);
      },
      children: t
    }
  );
}
const u1 = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Mo = {
  1: "month.1",
  2: "month.2",
  3: "month.3",
  4: "month.4",
  5: "month.5",
  6: "month.6",
  7: "month.7",
  8: "month.8",
  9: "month.9",
  10: "month.10",
  11: "month.11",
  12: "month.12"
};
function Ie(t) {
  if (!t) return;
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > kn(i, r)))
    return { year: i, month: r, day: a };
}
function kn(t, n) {
  return new Date(Date.UTC(t, n, 0)).getUTCDate();
}
function pe(t) {
  return `${ot(t.day)}/${ot(t.month)}/${t.year}`;
}
function Ne(t) {
  return Math.floor(Date.UTC(t.year, t.month - 1, t.day) / 864e5);
}
function Ye(t) {
  const n = new Date(t * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function Te(t) {
  const n = Ie(t);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function ot(t) {
  return t < 10 ? `0${t}` : String(t);
}
function jo(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function ga(t, n) {
  const a = (jo(t) - n + 7) % 7;
  return Ye(Ne(t) - a);
}
function ba(t) {
  return { year: t.year, month: t.month, day: 1 };
}
function To(t) {
  return { year: t.year, month: t.month, day: kn(t.year, t.month) };
}
function It(t, n) {
  const a = Ie(t.start);
  if (!a) return t;
  if (t.size === "week")
    return { ...t, start: pe(ga(a, n)) };
  if (t.size === "month")
    return { ...t, start: pe(ba(a)) };
  if (t.size === "custom") {
    const r = Ie(t.end ?? t.start) ?? a, [i, s] = Ne(a) <= Ne(r) ? [a, r] : [r, a];
    return { size: "custom", start: pe(i), end: pe(s) };
  }
  return { ...t, start: pe(a) };
}
function Ct(t) {
  const n = Ie(t.start);
  return n ? t.size === "day" ? n : t.size === "week" ? Ye(Ne(n) + 6) : t.size === "month" ? To(n) : Ie(t.end ?? t.start) ?? n : ut();
}
function Sn(t, n, a) {
  const r = It(t, n), i = Ie(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, d = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: pe(d) };
  }
  if (r.size === "week")
    return { size: "week", start: pe(Ye(Ne(i) + a * 7)) };
  if (r.size === "custom") {
    const s = Ne(Ct(r)) - Ne(i) + 1, d = a * s;
    return {
      size: "custom",
      start: pe(Ye(Ne(i) + d)),
      end: pe(Ye(Ne(Ct(r)) + d))
    };
  }
  return { size: "day", start: pe(Ye(Ne(i) + a)) };
}
function Zo(t, n, a) {
  return t === "month" ? { size: "month", start: pe(ba(a)) } : t === "week" ? { size: "week", start: pe(ga(a, n)) } : { size: "day", start: pe(a) };
}
function $o(t, n) {
  return Te(t.start) === Te(n.start) && t.size === n.size;
}
function ut() {
  const t = /* @__PURE__ */ new Date();
  return { year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() };
}
function Bt(t) {
  return o(Mo[t]);
}
function Ht(t) {
  return `${t.day} ${Bt(t.month)}`;
}
function ka(t, n, a = ut()) {
  const r = It(t, n), i = Ie(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = Ct(r);
  return r.size === "month" ? {
    text: `${ot(i.month)}/${i.year}`,
    spoken: `${Bt(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${Pn(i)} – ${Pn(s)}`,
    spoken: `${Ht(i)} ${o("period.spokenTo")} ${Cn(s, i)}`
  } : r.size === "custom" ? {
    text: `${pe(i)} – ${pe(s)}`,
    spoken: `${Ht(i)} ${o("period.spokenTo")} ${Cn(s, i)}`
  } : {
    text: Ne(i) === Ne(a) ? o("dateWord.today") : pe(i),
    spoken: `${i.day} ${Bt(i.month)} ${i.year}`
  };
}
function Pn(t) {
  return `${ot(t.day)}/${ot(t.month)}`;
}
function Cn(t, n) {
  return t.year !== n.year ? `${Ht(t)} ${t.year} ${n.year}` : t.month !== n.month ? `${Ht(t)} ${t.year}` : `${t.day} ${Bt(t.month)} ${t.year}`;
}
const nn = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], va = {
  1: "month.1",
  2: "month.2",
  3: "month.3",
  4: "month.4",
  5: "month.5",
  6: "month.6",
  7: "month.7",
  8: "month.8",
  9: "month.9",
  10: "month.10",
  11: "month.11",
  12: "month.12"
};
function Bn(t) {
  return t === void 0 ? { count: 0, attention: !1 } : typeof t == "number" ? { count: t, attention: !1 } : { count: 1, attention: t.attention === !0 };
}
function xa({
  month: t,
  value: n,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: d = "single",
  cellShape: l = "circle",
  today: m,
  collapsible: h = !1,
  collapsed: p,
  onCollapsedChange: u,
  onChange: b,
  className: f,
  id: g,
  style: k,
  ref: y,
  ...w
}) {
  const x = De(() => {
    if (m !== void 0) {
      const Z = /^(\d{4})-(\d{2})-(\d{2})$/.exec(m);
      if (Z) return { year: +Z[1], month: +Z[2], day: +Z[3] };
    }
    return ut();
  }, [m]), v = De(() => {
    const Z = t.split("/");
    if (Z.length === 2) {
      const M = Number.parseInt(Z[1], 10), V = Number.parseInt(Z[0], 10);
      if (Number.isFinite(M) && Number.isFinite(V) && V >= 1 && V <= 12)
        return { year: M, month: V };
    }
    return { year: x.year, month: x.month };
  }, [t, x.year, x.month]), S = De(
    () => Io(v.year, v.month, s),
    [v.year, v.month, s]
  ), N = d === "single" && typeof n == "string" ? n : void 0, B = d === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [A, H] = C(!1), P = p ?? A, T = (Z) => {
    p === void 0 && H(Z), u?.(Z);
  }, D = N ?? B?.start ?? void 0, I = De(() => {
    const Z = D ?? pe(x);
    return S.findIndex((M) => M.some((V) => V !== null && V.date === Z));
  }, [S, D, x]), R = S.flat().find((Z) => Z !== null)?.date, W = [
    "mds-month-grid",
    `mds-month-grid--${d}`,
    `mds-month-grid--${l}`,
    h ? "mds-month-grid--collapsible" : "",
    P ? "mds-month-grid--collapsed" : "",
    f
  ].filter(Boolean).join(" "), z = o("month.srGrid", { month: o(va[v.month]), year: v.year }), Y = (Z) => {
    if (d === "single") {
      b?.(Z.date);
      return;
    }
    if (d === "range") {
      if (B === void 0 || B.start === void 0 || B.end !== void 0) {
        b?.({ start: Z.date });
        return;
      }
      if (Te(Z.date) <= Te(B.start)) {
        b?.({ start: Z.date });
        return;
      }
      b?.({ start: B.start, end: Z.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: y,
      id: g,
      style: k,
      className: W,
      role: "grid",
      "aria-label": z,
      "data-month": `${String(v.month).padStart(2, "0")}/${v.year}`,
      onKeyDown: d === "view" ? void 0 : (Z) => Do(Z),
      "data-ds-check": "month-grid",
      ...w,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-month-days", role: "row", children: nn.map((Z, M) => /* @__PURE__ */ e("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: o(nn[(M + s) % 7]) }, M)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-month-body",
            ...P ? { "data-collapsed-week": I } : {},
            children: (P ? [S[I >= 0 ? I : 0]] : S).map(
              (Z, M) => /* @__PURE__ */ e(
                "div",
                {
                  className: ["mds-month-week", P ? "mds-month-week--collapsed" : ""].filter(Boolean).join(" "),
                  role: "row",
                  style: P && M === 0 && I > 0 ? { transform: "translateY(0)" } : void 0,
                  children: Z.map((V, U) => {
                    if (!V)
                      return /* @__PURE__ */ e("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, U);
                    const $ = V.date === R;
                    return /* @__PURE__ */ e(
                      Vo,
                      {
                        day: V,
                        selected: N === V.date,
                        rangeStart: B?.start === V.date,
                        rangeEnd: B?.end === V.date,
                        inRange: B?.start !== void 0 && B?.end !== void 0 && Te(B.start) <= Te(V.date) && Te(V.date) <= Te(B.end),
                        count: Bn(a?.[V.date]).count,
                        attention: Bn(a?.[V.date]).attention,
                        cellShape: l,
                        collapsed: P,
                        disabled: r !== void 0 && Te(V.date) < Te(r) || i !== void 0 && Te(V.date) > Te(i),
                        focusable: $,
                        mode: d,
                        isToday: Ne(V) === Ne(x),
                        onPick: Y
                      },
                      V.date
                    );
                  })
                },
                M
              )
            )
          }
        ),
        h ? /* @__PURE__ */ e(Lo, { collapsed: P, onToggle: () => T(!P) }) : null
      ]
    }
  );
}
function Lo({ collapsed: t, onToggle: n }) {
  const { isPressed: a, pressProps: r } = F({ onPress: n }), i = o(t ? "month.expandToMonth" : "month.collapseToWeek");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: [
        "mds-month-collapse",
        a ? "mds-month-collapse--pressed" : ""
      ].filter(Boolean).join(" "),
      "aria-expanded": !t,
      "aria-label": i,
      "data-ds-check": "month-grid-collapse",
      ...r,
      children: /* @__PURE__ */ e("span", { className: "mds-month-collapse-bar", "aria-hidden": "true" })
    }
  );
}
function Vo({
  day: t,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  attention: d,
  cellShape: l,
  collapsed: m,
  disabled: h,
  focusable: p,
  mode: u,
  isToday: b,
  onPick: f
}) {
  const g = u !== "view" && !h, { isPressed: k, pressProps: y } = F({
    onPress: () => f(t),
    disabled: !g
  }), w = l === "square", x = l === "plain", v = w ? 1 : s, S = Ro(t, b, s, d, w), N = [
    "mds-month-cell-button",
    m ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    b ? "mds-month-cell-button--today" : "",
    k ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), B = x && v < 1 ? null : /* @__PURE__ */ c(
    "span",
    {
      className: [
        "mds-month-dots",
        v >= 1 ? "" : "mds-month-dots--empty",
        w && d ? "mds-month-dots--attention" : ""
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: [
        v >= 1 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
        v >= 2 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
        v >= 3 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null
      ]
    }
  ), A = w ? /* @__PURE__ */ c("span", { className: "mds-month-square", "data-ds-check": "month-grid-day-square", children: [
    /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }),
    B
  ] }) : x ? /* @__PURE__ */ e("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) }) : /* @__PURE__ */ e("span", { className: "mds-month-mark", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) });
  return /* @__PURE__ */ e("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || i ? !0 : void 0, children: u === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": t.date, children: [
    A,
    w ? null : B
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: N,
      "aria-label": S,
      disabled: h,
      tabIndex: p ? 0 : -1,
      "data-day": t.date,
      ...g ? y : {},
      children: [
        A,
        w ? null : B
      ]
    }
  ) });
}
function Io(t, n, a) {
  const r = kn(t, n), i = (new Date(Date.UTC(t, n - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let l = 0; l < i; l += 1) s.push(null);
  for (let l = 1; l <= r; l += 1)
    s.push({ year: t, month: n, day: l, date: pe({ year: t, month: n, day: l }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const d = [];
  for (let l = 0; l < s.length; l += 7) d.push(s.slice(l, l + 7));
  return d;
}
function Ro(t, n, a, r = !1, i = !1) {
  let s = o("month.srCell", {
    day: t.day,
    month: o(va[t.month]),
    weekday: o(nn[_o(t)])
  });
  return n && (s = o("month.srCellToday", { name: s, today: o("dateWord.today") })), i && r ? o("month.srCellAttention", { name: s }) : (a > 0 && (s = o("month.srCellCount", { name: s, counted: ln(a, ea.dayItems) })), s);
}
function _o(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function Do(t) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(t.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Eo(n.dataset.day);
  if (!a) return;
  t.preventDefault();
  const r = t.key === "ArrowRight" ? -1 : t.key === "ArrowLeft" ? 1 : t.key === "ArrowUp" ? -7 : 7, i = pe(Ye(Ne(a) + r)), s = t.currentTarget.querySelector(`button[data-day="${i}"]`);
  s && !s.disabled && s.focus();
}
function Eo(t) {
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const h1 = [
  "default",
  "month-data",
  "today-ring",
  "items-dots",
  "day-disabled",
  "range-start",
  "range-growing",
  "range-complete",
  "view-mode",
  "month-swap",
  "square-shape",
  "square-attention",
  "square-today",
  "square-selected",
  "square-200"
];
function Re({
  label: t,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: i,
  disabled: s = !1,
  describedBy: d,
  caption: l,
  onRetry: m,
  leadingContent: h,
  leading: p = !0,
  trailing: u,
  className: b,
  id: f,
  style: g,
  ref: k,
  ...y
}) {
  const w = rr(), x = w.keyboardHeight > 0 ? {
    bottom: `calc(${w.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, v = ["mds-action-bar", p ? "mds-action-bar--more" : "", b].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: k,
      id: f,
      style: { ...x, ...g },
      className: v,
      role: "group",
      "aria-label": t,
      "data-ds-check": "action-bar",
      ...y,
      children: [
        h ? /* @__PURE__ */ e("div", { className: "mds-action-bar-info", children: h }) : null,
        l ? m ? /* @__PURE__ */ e(ce, { variant: "text", onPress: m, className: "mds-action-bar-secondary", children: l }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ e("span", { className: "mds-action-bar-caption", children: l })
        ) : null,
        /* @__PURE__ */ e(
          ce,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            saveState: r,
            onSaveShown: i,
            disabled: s,
            "aria-describedby": d,
            leading: u,
            className: "mds-action-bar-primary",
            children: t
          }
        )
      ]
    }
  );
}
const p1 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function Rt({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  let p = t;
  return t.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), p = t.slice(0, 4)), /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "segmented-control",
      ...h,
      children: p.map((u) => /* @__PURE__ */ e(
        Fo,
        {
          segment: u,
          selected: u.value === n,
          disabled: r || u.disabled === !0,
          onChange: a
        },
        u.value
      ))
    }
  );
}
function Fo({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = F({ onPress: () => r(t.value), disabled: a }), d = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "segmented-control",
      type: "button",
      className: d,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label mds-one-line", children: t.label })
      ]
    }
  );
}
const f1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], ya = ["day", "week", "month"];
function Oo({
  value: t,
  items: n = ya,
  max: a,
  weekStart: r = 0,
  today: i,
  trailing: s,
  onChange: d,
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [b, f] = C(!1), g = It(t, r), k = De(() => {
    if (i !== void 0) {
      const A = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i);
      if (A) return { year: +A[1], month: +A[2], day: +A[3] };
    }
    return ut();
  }, [i]), y = ka(g, r, k), w = Sn(g, r, 1), x = Ie(a), v = x !== void 0 && Ne(Ct(w)) > Ne(x), S = g.size === "day" || g.size === "week" || g.size === "month" ? Zo(g.size, r, k) : void 0, N = S !== void 0 && !$o(g, S), B = ["mds-period-switcher", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: m, style: h, className: B, "data-size": g.size, "data-ds-check": "period-switcher", ...u, children: [
    /* @__PURE__ */ e(
      ge,
      {
        label: o(Hn(g.size, -1)),
        onPress: () => d?.(Sn(g, r, -1)),
        children: /* @__PURE__ */ e(ct, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ e(zo, { text: y.text }) : /* @__PURE__ */ e(
      qo,
      {
        name: o("period.srName", { spoken: y.spoken }),
        text: y.text,
        onOpen: () => f(!0)
      }
    ),
    /* @__PURE__ */ e(
      ge,
      {
        label: o(Hn(g.size, 1)),
        onPress: () => d?.(w),
        disabled: v,
        children: /* @__PURE__ */ e(et, { size: 24 })
      }
    ),
    N && S ? /* @__PURE__ */ e(
      ce,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => d?.(S),
        children: o(Go(g.size))
      }
    ) : null,
    s,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: y.spoken }),
    b && n.length > 1 ? /* @__PURE__ */ e(
      Wo,
      {
        value: g,
        items: n,
        weekStart: r,
        onResize: (A) => {
          d?.(A), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function qo({
  name: t,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = F({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: s, "aria-label": t, ...i, children: [
    /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ e($t, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function zo({ text: t }) {
  return /* @__PURE__ */ e("span", { className: "mds-period-label", children: /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t) });
}
function Wo({
  value: t,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, d] = C(!1), l = ya.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: o(Yo(m))
  }));
  return /* @__PURE__ */ c(me, { label: o("period.sheetTitle"), onDismiss: i, children: [
    l.length > 1 ? /* @__PURE__ */ e(
      Rt,
      {
        label: o("period.sizeGroup"),
        leading: l,
        value: t.size === "custom" ? "" : t.size,
        onChange: (m) => {
          r(It({ size: m, start: t.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ e(Uo, { armed: s, onArm: () => d(!0) }) : null,
    s ? /* @__PURE__ */ e(Re, { label: o("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function Uo({ armed: t, onArm: n }) {
  const { isPressed: a, pressProps: r } = F({ onPress: n }), i = [
    "mds-period-custom",
    t ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", className: i, "aria-pressed": t, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ e("span", { className: "mds-period-custom-text mds-type-body-strong", children: o("period.custom") }) });
}
function Yo(t) {
  return t === "day" ? "period.day" : t === "week" ? "period.week" : t === "month" ? "period.month" : "period.custom";
}
function Hn(t, n) {
  return t === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : t === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : t === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function Go(t) {
  return t === "week" ? "period.thisWeek" : t === "month" ? "period.thisMonth" : "period.today";
}
const g1 = [
  "default",
  "month-current",
  "stepped-back",
  "week-past",
  "day-today",
  "sheet-open",
  "custom-armed",
  "next-disabled",
  "month-only",
  "trailing-tile"
];
function wa({ label: t, value: n, min: a, max: r, onChange: i, onDismiss: s }) {
  const [d, l] = C(() => {
    const h = Ie(n) ?? ut();
    return { size: "month", start: `01/${String(h.month).padStart(2, "0")}/${h.year}` };
  }), m = d.start.slice(3);
  return /* @__PURE__ */ c(me, { label: t, onDismiss: s, children: [
    /* @__PURE__ */ e(Oo, { items: ["month"], value: d, onChange: l }),
    /* @__PURE__ */ e(
      xa,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: Xo(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (h) => typeof h == "string" && i?.(h)
      },
      m
    )
  ] });
}
function Xo(t, n) {
  const a = Ie(t);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function b1({
  label: t,
  value: n,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: d = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const [f, g] = C(!1), k = [
    "mds-date-field",
    l === "error" ? "mds-date-field--error" : "",
    d ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), y = n !== void 0 ? ka({ size: "day", start: n }, 0).spoken : void 0, w = y !== void 0 ? o("datePicker.srName", { label: t, date: y }) : t;
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: p, className: k, "data-ds-check": "date-picker", ...b, children: [
    /* @__PURE__ */ e("span", { className: "mds-date-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Qo,
      {
        name: w,
        text: n,
        disabled: d,
        error: l === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-field-error mds-type-caption", children: o("dateQuick.choose") }) : null,
    f ? /* @__PURE__ */ e(
      wa,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        onChange: (x) => {
          i?.(x), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Qo({
  name: t,
  text: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: d,
  onClearValue: l
}) {
  const { isPressed: m, pressProps: h } = F({ onPress: i, disabled: a }), p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    m ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": t,
        disabled: a,
        ...h,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-date-field-text", children: n }) : /* @__PURE__ */ e("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ e(fn, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    d && s ? /* @__PURE__ */ e(ge, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(Oe, { size: 20 }) }) : null
  ] });
}
const k1 = [
  "default",
  "empty",
  "chosen",
  "optional-clear",
  "sheet-open",
  "month-stepped",
  "day-disabled",
  "error",
  "disabled"
];
function Ot(t) {
  if (!t) return Number.NaN;
  const n = t.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function v1({
  label: t,
  value: n,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: d = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const [f, g] = C(!1), k = a.some((v) => v.value === n), y = n !== void 0 && !k ? n : void 0, w = (v) => {
    const S = Ot(v), N = Ot(r), B = Ot(i);
    return !!(Number.isFinite(S) && Number.isFinite(N) && S < N || Number.isFinite(S) && Number.isFinite(B) && S > B);
  }, x = [
    "mds-date-quick",
    l === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      className: x,
      role: "radiogroup",
      "aria-label": t,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...b,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((v) => /* @__PURE__ */ e(
            Ko,
            {
              item: v,
              selected: v.value === n,
              disabled: d || w(v.value),
              onChange: s
            },
            v.value
          )),
          /* @__PURE__ */ e(
            Jo,
            {
              customDate: y,
              disabled: d,
              onChange: s,
              onOpenSheet: () => g(!0)
            }
          )
        ] }),
        l === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-quick-error mds-type-caption", children: o("dateQuick.choose") }) : null,
        f ? /* @__PURE__ */ e(
          wa,
          {
            label: o("dateQuick.other"),
            value: y,
            min: r,
            max: i,
            onChange: (v) => {
              s?.(v), g(!1);
            },
            onDismiss: () => g(!1)
          }
        ) : null
      ]
    }
  );
}
function Ko({
  item: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = F({ onPress: () => r?.(t.value), disabled: a }), d = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": o("dateQuick.chipName", { label: t.label, value: t.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
    }
  );
}
function Jo({
  customDate: t,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const i = t !== void 0, { isPressed: s, pressProps: d } = F({
    onPress: () => i ? a?.(t) : r(),
    disabled: n
  }), l = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    i ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": i,
      "aria-label": i ? t : o("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...d,
      children: i ? /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: t }) : /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ e(fn, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: o("dateQuick.other") })
      ] })
    }
  );
}
const x1 = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function ed(t) {
  return t < 10 ? `0${t}` : String(t);
}
function Na(t) {
  const n = Math.max(0, Math.min(1439, Math.round(t))), a = Math.floor(n / 60), r = n % 60, i = a < 12, d = `${a % 12 === 0 ? 12 : a % 12}:${ed(r)}`;
  return {
    text: `${d} ${o(i ? "time.am" : "time.pm")}`,
    spoken: `${d} ${o(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Mn = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function y1({
  label: t,
  value: n,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: d = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const [f, g] = C(!1), k = n !== void 0 ? Na(n) : void 0, y = [
    "mds-time-field",
    l === "error" ? "mds-time-field--error" : "",
    d ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: p, className: y, "data-ds-check": "time-picker", ...b, children: [
    /* @__PURE__ */ e("span", { className: "mds-time-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      td,
      {
        label: t,
        formatted: k,
        disabled: d,
        error: l === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ e("span", { className: "mds-time-field-error mds-type-caption", children: o("timePicker.choose") }) : null,
    f ? /* @__PURE__ */ e(
      nd,
      {
        label: t,
        value: n,
        step: a,
        min: r,
        max: i,
        onApply: (w) => {
          s?.(w), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function td({
  label: t,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: d
}) {
  const { isPressed: l, pressProps: m } = F({ onPress: i, disabled: a }), h = n ? o("timePicker.srName", { label: t, time: n.spoken }) : t, p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": h,
        disabled: a,
        "data-ds-exempt": "",
        ...m,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ e("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ e(Vt, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ e(ge, { label: o("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ e(Oe, { size: 20 }) }) : null
  ] });
}
function nd({
  label: t,
  value: n,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: d
}) {
  const [l, m] = C(n), [h, p] = C(n !== void 0 && n >= 720 ? "pm" : "am"), u = l !== void 0 ? Na(l) : void 0, b = h === "am", f = ad(a), g = (x) => (r === void 0 || x >= r) && (i === void 0 || x <= i), k = (x) => f.some((v) => g(qt(x, v, b))), y = (x) => Mn.some((v) => g(qt(v, x, b))), w = () => {
    l !== void 0 && s(l);
  };
  return /* @__PURE__ */ c(me, { variant: "form", label: t, onDismiss: d, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : o("money.missing") }) }),
    /* @__PURE__ */ e(
      Rt,
      {
        label: o("time.periodGroup"),
        leading: [
          { value: "am", label: o("time.am") },
          { value: "pm", label: o("time.pm") }
        ],
        value: h,
        onChange: (x) => {
          if (p(x === "pm" ? "pm" : "am"), l === void 0) return;
          const v = Math.floor(l / 60), S = v % 12 === 0 ? 12 : v % 12, N = x === "pm" ? 12 : 0, B = S % 12 + N;
          m(B * 60 + l % 60);
        }
      }
    ),
    /* @__PURE__ */ e(
      jn,
      {
        title: o("time.hour"),
        options: Mn.map((x) => ({
          value: String(x),
          label: String(x),
          disabled: !k(x)
        })),
        selected: l === void 0 ? void 0 : String(Math.floor(l / 60) % 12 === 0 ? 12 : Math.floor(l / 60) % 12),
        onChange: (x) => {
          const v = Number.parseInt(x, 10), S = l === void 0 ? 0 : l % 60;
          m(qt(v, S, b));
        }
      }
    ),
    /* @__PURE__ */ e(
      jn,
      {
        title: o("time.minutes"),
        options: f.map((x) => ({
          value: String(x),
          label: x < 10 ? `0${x}` : String(x),
          disabled: !y(x)
        })),
        selected: l === void 0 ? void 0 : String(l % 60),
        onChange: (x) => {
          const v = Number.parseInt(x, 10), S = l === void 0 ? 12 : Math.floor(l / 60);
          m(S * 60 + v);
        }
      }
    ),
    /* @__PURE__ */ e(Re, { label: o("timePicker.apply"), onPress: w, disabled: l === void 0, leading: !0 })
  ] });
}
function qt(t, n, a) {
  return (t % 12 + (a ? 0 : 12)) * 60 + n;
}
function ad(t) {
  const n = t > 0 && 60 % t === 0 ? t : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function jn({
  title: t,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ e("span", { className: "mds-time-slot-title mds-type-label-strong", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": t, children: n.map((i) => /* @__PURE__ */ e(
      rd,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function rd({
  option: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = F({ onPress: () => a(t.value), disabled: t.disabled }), s = [
    "mds-filter-chip",
    "mds-time-slot-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "time-picker",
      type: "button",
      role: "radio",
      className: s,
      "aria-checked": n,
      "aria-label": t.label,
      disabled: t.disabled,
      "data-ds-exempt": t.disabled ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: t.label })
    }
  );
}
const w1 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function id(t) {
  return t === 1 ? o("duration.hourOne") : t === 2 ? o("duration.hourTwo") : `${t} ${t >= 3 && t <= 10 ? o("duration.hourFew") : o("duration.hourMany")}`;
}
function sd(t) {
  return t === 1 ? o("duration.minuteOne") : t === 2 ? o("duration.minuteTwo") : `${t} ${t >= 3 && t <= 10 ? o("duration.minuteFew") : o("duration.minuteMany")}`;
}
function an(t) {
  const n = Math.max(0, Math.min(1440, Math.round(t))), a = Math.floor(n / 60), r = n % 60, i = [];
  return a > 0 && i.push(id(a)), r === 30 && a > 0 ? i.push(o("duration.half")) : r > 0 && i.push(`${a > 0 ? o("duration.and") : ""}${sd(r)}`), i.join(" ");
}
const od = [15, 30, 45, 60, 90, 120, 180, 240];
function N1({
  label: t,
  value: n,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: d = !1,
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [b, f] = C(!1), g = [
    "mds-duration-field",
    d ? "mds-duration-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: p, id: m, style: h, className: g, "data-ds-check": "duration-picker", ...u, children: [
    /* @__PURE__ */ e("span", { className: "mds-duration-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      dd,
      {
        label: t,
        text: n !== void 0 ? an(n) : void 0,
        disabled: d,
        onOpen: () => f(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    b ? /* @__PURE__ */ e(
      ld,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        step: i,
        onApply: (k) => {
          s?.(k), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function dd({
  label: t,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: d, pressProps: l } = F({ onPress: r, disabled: a }), m = n ? o("durationPicker.srName", { label: t, duration: n }) : t, h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...l,
        children: /* @__PURE__ */ e("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    i ? /* @__PURE__ */ e(ge, { label: o("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ e(Oe, { size: 20 }) }) : null
  ] });
}
function ld({
  label: t,
  value: n,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: d
}) {
  const [l, m] = C(n), h = l !== void 0 ? an(l) : void 0;
  return /* @__PURE__ */ c(me, { label: t, onDismiss: d, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: h ?? o("money.missing") }) }),
    /* @__PURE__ */ e("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": o("duration.common"), children: od.map((p) => /* @__PURE__ */ e(
      cd,
      {
        label: an(p),
        selected: l === p,
        onChange: () => m(p)
      },
      p
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ e("span", { className: "mds-duration-other-title mds-type-label-strong", children: o("duration.other") }),
      /* @__PURE__ */ e(
        fa,
        {
          label: o("duration.other"),
          value: l,
          min: a,
          max: r,
          step: i,
          onChange: (p) => m(Math.min(Math.max(p, a), r))
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: h ?? "" }),
      /* @__PURE__ */ e("span", { className: "mds-duration-other-text mds-type-body", children: h ?? "" })
    ] }),
    /* @__PURE__ */ e(
      Re,
      {
        label: o("durationPicker.apply"),
        onPress: () => l !== void 0 && s(l),
        disabled: l === void 0,
        leading: !0
      }
    )
  ] });
}
function cd({
  label: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = F({ onPress: a }), s = [
    "mds-filter-chip",
    "mds-duration-common-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      className: s,
      "aria-checked": n,
      "aria-label": t,
      "data-ds-exempt": "",
      ...i,
      children: /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: t })
    }
  );
}
const A1 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function ht({
  label: t,
  trailing: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-empty-state", a].filter(Boolean).join(" "),
      "data-ds-check": "empty-state",
      ...d,
      children: [
        /* @__PURE__ */ e("p", { className: "mds-empty-state-sentence", children: t }),
        n ? /* @__PURE__ */ e("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const S1 = ["default", "withAction"], md = {
  done: ci,
  waiting: ui
};
function ud(t) {
  let n = t.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function he({
  size: t = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: i,
  children: s,
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const u = i === "done" || i === "waiting" ? md[i] : null, [b, f] = C(
    r ? "loading" : "loaded"
  ), [g, k] = C(r);
  g !== r && (k(r), f(r ? "loading" : "loaded"));
  const y = !!r && b !== "failed", w = s ? void 0 : a ? ud(a) : void 0, x = [
    "mds-entity-mark",
    `mds-entity-mark--${t}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: h, id: l, style: m, className: x, "aria-hidden": "true", "data-ds-check": "entity-mark", ...p, children: [
    y ? /* @__PURE__ */ e(
      "img",
      {
        src: r,
        alt: "",
        draggable: !1,
        className: "mds-entity-mark-image",
        onLoad: () => f("loaded"),
        onError: () => f("failed")
      }
    ) : s ?? (w ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-initial", children: w }) : null),
    u ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ e(u, { size: 14 }) }) : null
  ] });
}
const P1 = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function Tn(t) {
  return t != null && typeof t != "string";
}
function Fe({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: i,
  trailing: s,
  onPress: d,
  landed: l = !1,
  disabled: m = !1,
  className: h,
  id: p,
  style: u,
  ref: b,
  ...f
}) {
  const { isPressed: g, pressProps: k } = F({ onPress: () => d?.(), disabled: m }), y = d !== void 0, w = [
    "mds-object-row",
    Tn(t) ? "mds-object-row--icon" : "",
    g ? "mds-object-row--pressed" : "",
    l ? "mds-object-row--landed" : "",
    m ? "mds-object-row--disabled" : "",
    y ? "" : "mds-object-row--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    y ? "button" : "div",
    {
      ref: b,
      id: p,
      style: u,
      type: y ? "button" : void 0,
      className: w,
      disabled: y ? m : void 0,
      ...y ? k : {},
      "data-ds-check": "object-row",
      ...f,
      children: [
        t === !1 ? null : Tn(t) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ e("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: t })
        ) : /* @__PURE__ */ e(
          he,
          {
            size: "md",
            tone: n,
            value: typeof t == "string" ? t : typeof a == "string" ? a : void 0
          }
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: a }),
          r ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: r }) : null
        ] }),
        i !== void 0 || s ? /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          i !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: typeof i == "string" ? /* @__PURE__ */ e("bdi", { dir: "ltr", children: i }) : (
            /* A Money node renders itself (its own LTR isolation, sign,
               unit and hidden-amounts behaviour) — never re-wrapped. */
            i
          ) }) : null,
          s ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] }) : null
      ]
    }
  );
}
const C1 = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function E({
  variant: t,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ e(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${t}`, n].filter(Boolean).join(" "),
      "data-ds-check": "skeleton",
      ...s
    }
  );
}
const B1 = ["body", "caption", "hero", "mark"], hd = [0, 1, 2];
function H1({
  label: t,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: d = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const [f, g] = C(!1), k = [
    "mds-party-field",
    l === "error" ? "mds-party-field--error" : "",
    d ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), y = n !== void 0 ? o("party.srName", { label: t, name: n.label }) : o("party.srNone", { label: t });
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: p, className: k, "data-ds-check": "party-picker", ...b, children: [
    /* @__PURE__ */ e("span", { className: "mds-party-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      pd,
      {
        name: y,
        party: n,
        disabled: d,
        error: l === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ e("span", { className: "mds-party-field-error mds-type-caption", children: o("party.choose") }) : null,
    f ? /* @__PURE__ */ e(
      fd,
      {
        label: t,
        value: n,
        items: a,
        mode: r,
        loading: i,
        onPick: (w) => {
          s?.(w), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function pd({
  name: t,
  party: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: d
}) {
  const { isPressed: l, pressProps: m } = F({ onPress: i, disabled: a }), h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    l ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": t,
        disabled: a,
        ...m,
        children: n ? /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ e(he, { size: "sm", value: n.label }),
          /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ e(ge, { label: o("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ e(Oe, { size: 20 }) }) : null
  ] });
}
function fd({
  label: t,
  value: n,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: d
}) {
  const [l, m] = C(""), h = j(null);
  G(() => {
    h.current?.querySelector("input")?.focus();
  }, []);
  const p = l.trim().toLowerCase(), u = p ? a.filter((k) => k.label.toLowerCase().includes(p)) : a, b = p && a.some((k) => k.label.trim().toLowerCase() === p), f = l.trim(), g = f !== "" && !b;
  return /* @__PURE__ */ e(me, { label: t, onDismiss: d, children: /* @__PURE__ */ c("div", { ref: h, className: "mds-party-sheet", children: [
    /* @__PURE__ */ e(
      ua,
      {
        label: t,
        placeholder: o("search.in", { area: t }),
        value: l,
        onChange: m
      }
    ),
    i ? /* @__PURE__ */ e("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: hd.map((k) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ e(E, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "caption" })
      ] })
    ] }, k)) }) : u.length === 0 && !g ? a.length === 0 ? /* @__PURE__ */ e(ht, { label: o("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": t, children: [
      g ? /* @__PURE__ */ e(
        bd,
        {
          name: f,
          role: r,
          onPick: () => s({ value: f, label: f })
        }
      ) : null,
      u.map((k) => /* @__PURE__ */ e(
        gd,
        {
          party: k,
          selected: n?.value === k.value,
          onPick: () => s(k)
        },
        k.value
      ))
    ] })
  ] }) });
}
function gd({
  party: t,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = F({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ e(
    Fe,
    {
      label: t.label,
      caption: t.caption,
      leading: t.label,
      value: t.debt !== void 0 ? /* @__PURE__ */ e(ie, { value: t.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ e(Ze, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function bd({
  name: t,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = F({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), d = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", l = o("party.add", { name: t, role: o(d) }), m = o("party.srAdd", { name: t, role: o(d) });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: s,
      "aria-label": m,
      ...i,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ e(Pt, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-party-add-text mds-type-body-strong", children: l })
      ]
    }
  );
}
const M1 = [
  "default",
  "empty",
  "chosen",
  "sheet-open",
  "search-filtering",
  "add-row",
  "row-selected",
  "list-empty",
  "loading",
  "error",
  "disabled"
];
function j1({
  label: t,
  items: n,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: d = "idle",
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [b, f] = C(!1), g = [
    "mds-fund-picker",
    d === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: m, style: h, className: g, "data-count": n.length, "data-ds-check": "fund-picker", ...u, children: [
    n.length === 1 ? /* @__PURE__ */ e(kd, { fund: n[0], direction: r, disabled: s, onOpen: () => f(!0) }) : n.length <= 4 ? /* @__PURE__ */ e(
      vd,
      {
        label: t,
        items: n,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ e(te, { children: /* @__PURE__ */ e(
      yd,
      {
        label: t,
        fund: n.find((k) => k.value === a),
        disabled: s,
        onOpen: () => f(!0)
      }
    ) }),
    d === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-picker-error mds-type-caption", children: o("fund.choose") }) : null,
    b ? /* @__PURE__ */ e(
      wd,
      {
        label: t,
        items: n,
        value: a,
        onPick: (k) => {
          i?.(k), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function kd({
  fund: t,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = F({ onPress: r, disabled: a }), d = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: d, disabled: a, ...s, children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: t.leading }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-prefix mds-type-label", children: o(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-name mds-type-body-strong", children: t.label })
  ] });
}
function vd({
  label: t,
  items: n,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = Ve();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-chips-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": t, children: n.map((d) => /* @__PURE__ */ e(
      xd,
      {
        fund: d,
        selected: d.value === a,
        hidden: s,
        disabled: r,
        onChange: () => i?.(d.value)
      },
      d.value
    )) })
  ] });
}
function xd({
  fund: t,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: d } = F({ onPress: i, disabled: r || t.disabled }), l = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = t.label;
  if (t.balance !== void 0) {
    const h = Pe(t.balance, { hidden: a, texts: de() });
    m = o("fund.srChip", { name: m, balance: h.aria });
  }
  return t.disabled && (m = o("fund.srChipDisabled", { name: m })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || t.disabled,
      "data-ds-exempt": "",
      ...d,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: t.leading }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: t.label }),
        t.balance !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ e(ie, { value: t.balance }) }) : null
      ]
    }
  );
}
function yd({
  label: t,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = F({ onPress: r, disabled: a }), d = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ e("button", { type: "button", className: d, "aria-label": t, disabled: a, ...s, children: n ? /* @__PURE__ */ c(te, { children: [
      /* @__PURE__ */ e("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function wd({
  label: t,
  items: n,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ e(me, { label: t, onDismiss: i, children: /* @__PURE__ */ e("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": t, children: n.map((s) => {
    const d = s.disabled;
    return /* @__PURE__ */ e(
      Fe,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ e(ie, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ e(Ze, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: d,
        onPress: d ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const T1 = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function vn({
  label: t,
  caption: n,
  value: a,
  destructive: r = !0,
  onPress: i,
  onDismiss: s,
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const u = j(null);
  return G(() => {
    u.current?.focus();
  }, []), /* @__PURE__ */ e(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: ["mds-confirm-sheet", d].filter(Boolean).join(" "),
      ...p,
      children: /* @__PURE__ */ c(
        me,
        {
          label: t,
          header: null,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ e("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ e(pn, {}) }) : null,
              /* @__PURE__ */ e("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: t }),
              /* @__PURE__ */ e("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ e(
                ce,
                {
                  ref: u,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: o("button.back")
                }
              ),
              /* @__PURE__ */ e(
                ce,
                {
                  variant: r ? "danger" : "primary",
                  className: "mds-confirm-sheet-confirm",
                  onPress: i,
                  children: a
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const Z1 = [
  "default",
  "focused",
  "pressed"
], Nd = {
  done: oa,
  waiting: Kr,
  problem: hn,
  info: ti
}, Ad = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function ke({
  tone: t,
  label: n,
  icon: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const m = t === "neutral" ? null : Nd[t], h = a !== void 0 ? a : m ? /* @__PURE__ */ e(m, { size: 14 }) : null, p = ["mds-status-badge", `mds-status-badge--${t}`, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { ref: d, id: i, style: s, className: p, "data-ds-check": "status-badge", ...l, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    h,
    /* @__PURE__ */ e("span", { className: "mds-status-badge-label", children: n ?? o(Ad[t]) })
  ] }, t) });
}
const $1 = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], Sd = 5 * 1024 * 1024, zt = "image/jpeg,image/png,image/webp", Pd = ["image/jpeg", "image/png", "image/webp"], Zn = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function L1({
  label: t,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: i,
  disabled: s = !1,
  state: d = "idle",
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [b, f] = C([]), [g, k] = C(void 0), [y, w] = C(void 0), [x, v] = C(void 0), S = j(null), N = j(null), B = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), A = j(""), [H, P] = C(""), T = (R) => {
    if (!R || R.length === 0) return;
    const W = [], z = [];
    for (const Y of Array.from(R)) {
      if (Y.size > Sd) {
        W.includes("photo.tooBig") || W.push("photo.tooBig");
        continue;
      }
      if (!Pd.includes(Y.type)) {
        W.includes("photo.badType") || W.push("photo.badType");
        continue;
      }
      if (!r && n.length + z.length >= a) {
        W.includes("photo.tooMany") || W.push("photo.tooMany");
        continue;
      }
      z.push({ value: `${Y.name}-${Y.size}`, url: URL.createObjectURL(Y), state: "uploading" });
    }
    z.length > 0 ? (f(W.filter((Y) => Y !== "photo.tooMany" || z.length === 0)), A.current = o("photo.srUploading"), P(A.current), i?.(r ? [z[0]] : [...n, ...z]), W.length > 0 && f(W)) : f(W);
  }, D = (R, W) => {
    const z = n.findIndex((M) => M.value === R), Y = z + W;
    if (z < 0 || Y < 0 || Y >= n.length) return n;
    const Z = [...n];
    return [Z[z], Z[Y]] = [Z[Y], Z[z]], Z;
  }, I = n.find((R) => R.value === g);
  if (r) {
    const R = n[0], W = R && R.state !== "uploading" && R.state !== "failed";
    return /* @__PURE__ */ c("div", { ref: p, id: m, style: h, className: B, ...u, children: [
      /* @__PURE__ */ c("div", { className: "mds-photo-single", children: [
        R ? /* @__PURE__ */ e(
          Ln,
          {
            item: R,
            index: 0,
            total: 1,
            disabled: s,
            dragging: !1,
            single: !0,
            onMenu: () => k(R.value),
            onRetry: () => i?.(
              n.map((z) => z.value === R.value ? { ...z, state: "uploading" } : z)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ e($n, { disabled: s, onOpen: () => S.current?.click(), single: !0 }),
        W ? /* @__PURE__ */ e("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ e(
          ce,
          {
            variant: "secondary",
            size: "sm",
            disabled: s,
            "data-ds-exempt": s ? void 0 : "",
            onPress: () => S.current?.click(),
            children: o("photo.changePhoto")
          }
        ) }) : R ? null : /* @__PURE__ */ c("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ e(
            ce,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => N.current?.click(),
              children: o("photo.shootNow")
            }
          ),
          /* @__PURE__ */ e(
            ce,
            {
              variant: "secondary",
              size: "sm",
              disabled: s,
              "data-ds-exempt": s ? void 0 : "",
              onPress: () => S.current?.click(),
              children: o("photo.pickFromPhone")
            }
          )
        ] })
      ] }),
      b.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: b.map((z) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: o(Zn[z]) }, z)) }) : null,
      d === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: H }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: S,
          type: "file",
          accept: zt,
          className: "mds-photo-input",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: (z) => {
            T(z.target.files), z.target.value = "";
          }
        }
      ),
      /* @__PURE__ */ e(
        "input",
        {
          ref: N,
          type: "file",
          accept: zt,
          capture: "user",
          className: "mds-photo-input mds-photo-input--camera",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: (z) => {
            T(z.target.files), z.target.value = "";
          }
        }
      )
    ] });
  }
  return /* @__PURE__ */ c("div", { ref: p, id: m, style: h, className: B, ...u, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": t, children: [
      n.length < a ? /* @__PURE__ */ e(
        $n,
        {
          disabled: s,
          onOpen: () => S.current?.click()
        }
      ) : null,
      n.map((R, W) => /* @__PURE__ */ e(
        Ln,
        {
          item: R,
          index: W,
          total: n.length,
          disabled: s,
          dragging: x === R.value,
          onMenu: () => k(R.value),
          onRetry: () => i?.(
            n.map((z) => z.value === R.value ? { ...z, state: "uploading" } : z)
          ),
          onDragStart: () => v(R.value),
          onDragOver: (z) => {
            if (z !== R.value) {
              const Y = n.findIndex((M) => M.value === R.value), Z = n.findIndex((M) => M.value === z);
              if (Y >= 0 && Z >= 0) {
                const M = [...n];
                [M[Y], M[Z]] = [M[Z], M[Y]], i?.(M);
              }
            }
          },
          onDragEnd: () => v(void 0)
        },
        R.value
      ))
    ] }),
    b.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: b.map((R) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: o(Zn[R]) }, R)) }) : null,
    d === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: H }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: S,
        type: "file",
        accept: zt,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (R) => {
          T(R.target.files), R.target.value = "";
        }
      }
    ),
    I ? /* @__PURE__ */ e(me, { label: t, onDismiss: () => k(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": t, children: [
      Wt(I, n) > 0 ? /* @__PURE__ */ e(gt, { label: o("photo.makeCover"), onPress: () => {
        i?.([I, ...n.filter((R) => R.value !== I.value)]), k(void 0);
      } }) : null,
      Wt(I, n) > 0 ? /* @__PURE__ */ e(gt, { label: o("photo.moveEarlier"), onPress: () => {
        i?.(D(I.value, -1)), k(void 0);
      } }) : null,
      Wt(I, n) < n.length - 1 ? /* @__PURE__ */ e(gt, { label: o("photo.moveLater"), onPress: () => {
        i?.(D(I.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ e(gt, { label: o("photo.delete"), danger: !0, onPress: () => {
        w(I.value), k(void 0);
      } })
    ] }) }) : null,
    y ? /* @__PURE__ */ e(
      vn,
      {
        label: o("photo.confirmTitle"),
        caption: o("photo.confirmCaption"),
        value: o("photo.delete"),
        onPress: () => {
          i?.(n.filter((R) => R.value !== y)), w(void 0);
        },
        onDismiss: () => w(void 0)
      }
    ) : null
  ] });
}
function Wt(t, n) {
  return n.findIndex((a) => a.value === t.value);
}
function $n({ disabled: t, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: i } = F({ onPress: n, disabled: t }), s = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-tile--single" : "",
    r ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": o("photo.add"),
      disabled: t,
      "data-ds-check": a ? "photo-single-add" : "photo-uploader",
      ...i,
      children: [
        /* @__PURE__ */ e(gn, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-photo-add-label mds-type-caption-strong", children: o("photo.add") })
      ]
    }
  );
}
function Ln({
  item: t,
  index: n,
  total: a,
  disabled: r,
  dragging: i,
  single: s,
  onMenu: d,
  onRetry: l,
  onDragStart: m,
  onDragOver: h,
  onDragEnd: p
}) {
  const u = n === 0 && !s, b = t.state === "uploading", f = t.state === "failed", g = s ? o("photo.srSingle") : u ? o("photo.srTileCover", { index: n + 1, total: a, cover: o("photo.cover") }) : o("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = F({
    onPress: () => {
    },
    onLongPress: s ? void 0 : m,
    disabled: r || b
  }), y = [
    "mds-photo-tile",
    s ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    b ? "mds-photo-photo--uploading" : "",
    f ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return G(() => {
    if (f) {
      const w = document.createElement("span");
      w.className = "mds-visually-hidden", w.setAttribute("role", "alert"), w.textContent = o("photo.srFailed"), document.body.appendChild(w);
      const x = window.setTimeout(() => w.remove(), 100);
      return () => {
        window.clearTimeout(x), w.remove();
      };
    }
  }, [f]), /* @__PURE__ */ c(
    "div",
    {
      className: y,
      role: s ? void 0 : "listitem",
      "aria-label": f ? o("photo.srTileFailed", { name: g }) : g,
      onPointerOver: !s && i ? (w) => {
        const x = w.currentTarget.dataset.photo;
        x && h(x);
      } : void 0,
      "data-photo": t.value,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-photo-frame", ...i ? {} : k, onPointerUp: i ? p : void 0, children: t.url ? /* @__PURE__ */ e("img", { src: t.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ e("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        u ? /* @__PURE__ */ e("span", { className: "mds-photo-cover", children: /* @__PURE__ */ e(ke, { tone: "neutral", label: o("photo.cover") }) }) : null,
        !b && !f && !s ? /* @__PURE__ */ e("span", { className: "mds-photo-more", children: /* @__PURE__ */ e(ge, { label: o("photo.more"), onPress: d, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(Lt, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        f ? /* @__PURE__ */ e("span", { className: "mds-photo-retry", children: /* @__PURE__ */ e(ge, { label: o("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(da, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function gt({ label: t, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: i } = F({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ e("span", { className: "mds-photo-menu-label mds-type-body-strong", children: t }) });
}
const V1 = [
  "default",
  "empty",
  "cover-first",
  "uploading",
  "failed",
  "at-max",
  "rejection-line",
  "menu-open",
  "confirm-open",
  "error",
  "disabled",
  "single"
], Vn = 60, Cd = 50, Bd = [0.4, 0.7, 1, 0.6, 0.35];
function Hd({
  value: t,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const [u, b] = C(!1), [f, g] = C(0), [k, y] = C(!0), [w, x] = C(void 0), v = j(null), S = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", d].filter(Boolean).join(" "), [N, B] = C("");
  G(() => {
    if (!u) return;
    const D = window.setInterval(() => {
      g((I) => I + 1 >= Vn ? (b(!1), x(o("voice.endedAtMinute")), B(o("voice.endedAtMinute")), Vn) : I + 1);
    }, 1e3);
    return () => window.clearInterval(D);
  }, [u]), G(() => {
    !u && f > 0 && v.current?.focus();
  }, [u, f]);
  const A = () => {
    g(0), y(!0), x(void 0), b(!0), B(o("voice.started"));
  }, H = () => {
    b(!1), (t === void 0 || t === "") && y(!1), B(o("voice.ended"));
  }, P = `${Math.floor(f / 60)}:${String(f % 60).padStart(2, "0")}`, T = f >= Cd;
  return /* @__PURE__ */ c("div", { ref: h, id: l, style: m, className: S, "data-ds-check": "voice-input", ...p, children: [
    u ? /* @__PURE__ */ c("div", { className: "mds-voice-bar", role: "status", "aria-label": o("voice.recording"), children: [
      /* @__PURE__ */ e("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Bd.map((D, I) => /* @__PURE__ */ e("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": D }, I)) }),
      /* @__PURE__ */ e("span", { className: "mds-voice-live mds-type-body", children: o("voice.recordingWord") }),
      /* @__PURE__ */ c("span", { className: T ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        P,
        T ? ` ${o("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ e(ge, { label: o("voice.stop"), onPress: H, children: /* @__PURE__ */ e(Ei, { size: 24 }) })
    ] }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ e(ge, { label: o("voice.start"), onPress: A, disabled: r || n === "loading", children: /* @__PURE__ */ e(ma, { size: 24 }) }) : null,
      t !== void 0 || !k || f > 0 ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ e(
          mt,
          {
            label: o("voice.review"),
            value: t ?? "",
            onChange: a,
            disabled: r,
            ref: v
          }
        ),
        /* @__PURE__ */ e(ce, { variant: "primary", onPress: () => {
        }, disabled: t === void 0 || t === "", children: o("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: o("voice.heardNothing") }),
    w ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: w }) : null,
    i ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: o("voice.permission") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: N })
  ] });
}
const I1 = [
  "default",
  "idle",
  "recording",
  "warning-ten-left",
  "self-stopped-at-minute",
  "review",
  "heard-nothing",
  "permission-denied",
  "unsupported",
  "disabled"
], In = _e("quality.slide-confirm-ratio"), Md = _e("motion.hold-confirm.ms"), jd = _e("motion.press-cancel-px");
function Td() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Zd = { max: 0, direction: "rtl" };
function R1({
  label: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const h = j(null), p = j(null), [u, b] = C(0), [f, g] = C(!1), [k, y] = C(!1), [w, x] = C(!1), [v, S] = C(Zd), [N, B] = C(!1), A = j({ x: 0, moved: !1 }), H = j(void 0), P = le(() => {
    const J = h.current?.getBoundingClientRect(), xe = p.current?.getBoundingClientRect();
    if (!J || !xe || J.width <= xe.width) return v;
    const Se = {
      max: J.width - xe.width,
      direction: window.getComputedStyle(h.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (Se.max !== v.max || Se.direction !== v.direction) && S(Se), Se;
  }, [v]);
  Le(() => {
    P();
  }), Le(() => {
    if (typeof ResizeObserver > "u") return;
    const J = new ResizeObserver(() => P());
    return h.current && J.observe(h.current), () => J.disconnect();
  }, [P]);
  const T = r !== "idle", [D, I] = C(T);
  D !== T && (I(T), T || (b(0), B(!1))), G(
    () => () => window.clearTimeout(H.current),
    []
  );
  const R = () => {
    window.clearTimeout(H.current), y(!1), x(!1), B(!0), A.current.moved = !0;
    const J = P();
    b(J.max), n?.();
  }, W = () => {
    y(!0), H.current = window.setTimeout(() => {
      R();
    }, Md);
  }, z = () => {
    window.clearTimeout(H.current), y(!1);
  }, Y = (J) => {
    a || r !== "idle" || (P(), A.current = { x: J.clientX, moved: !1 }, B(!1), g(!0), J.currentTarget.setPointerCapture?.(J.pointerId), W());
  }, Z = (J) => {
    if (!f) return;
    const xe = J.clientX - A.current.x;
    Math.abs(xe) > jd && (A.current.moved = !0, z());
    const Se = v.direction === "rtl" ? -xe : xe, We = Math.min(Math.max(Se, 0), v.max);
    b(We);
  }, M = (J, xe) => {
    if (!f || (J.currentTarget.releasePointerCapture?.(J.pointerId), g(!1), z(), N)) return;
    const Se = v.max > 0 ? u / v.max : 0;
    xe && Se >= In ? (b(v.max), R()) : (xe || (A.current.moved = !1), b(0));
  }, V = () => {
    if (A.current.moved) {
      A.current.moved = !1;
      return;
    }
    a || r !== "idle" || f || N || (z(), x(!0));
  }, U = (J) => {
    h.current = J, typeof l == "function" ? l(J) : l && (l.current = J);
  }, $ = T || N ? v.max : u, O = v.max > 0 ? $ / v.max : 0, Q = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    f ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !T && !N && O >= In && v.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), re = {
    transform: `translateX(${(v.direction === "rtl" ? -1 : 1) * $}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: f || Td() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ c(te, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: U,
        type: "button",
        id: s,
        style: d,
        className: Q,
        disabled: a,
        "aria-disabled": T || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": o("slide.srName", { label: t }),
        onClick: V,
        "data-ds-check": "slide-to-confirm",
        ...m,
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - O, 0)) },
              children: t
            }
          ),
          /* @__PURE__ */ c(
            "span",
            {
              ref: p,
              className: "mds-slide-confirm-handle",
              style: re,
              onPointerDown: Y,
              onPointerMove: Z,
              onPointerUp: (J) => M(J, !0),
              onPointerCancel: (J) => M(J, !1),
              children: [
                k ? /* @__PURE__ */ e("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ e("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Ze, { size: 24 }) }) : /* @__PURE__ */ e(et, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    w ? /* @__PURE__ */ e(
      vn,
      {
        label: t,
        caption: o("slide.confirmCaption"),
        value: o("slide.confirmValue"),
        onPress: R,
        onDismiss: () => x(!1)
      }
    ) : null
  ] });
}
const _1 = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function ve({
  children: t,
  label: n,
  trailing: a,
  focus: r = !1,
  density: i = "regular",
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    i === "list" ? "mds-surface--list" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: d, style: l, className: p, "data-ds-check": "surface", ...h, children: [
    n || a ? /* @__PURE__ */ c("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ e("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ e("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    t
  ] });
}
const D1 = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function dt({
  label: t,
  caption: n,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: d = !1,
  optional: l = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const f = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    d ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), g = h ? `${h}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: p, className: f, "data-ds-check": "text-field", ...b, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-field-label mds-type-label", htmlFor: g, children: [
      t,
      l ? /* @__PURE__ */ e("span", { className: "mds-text-field-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "input",
      {
        id: g,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: d,
        placeholder: i,
        "aria-label": h ? void 0 : t,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ c("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ e(hn, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const E1 = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Ut(t) {
  let n = 0;
  return t.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const $d = /\D+/g;
function Ld(t) {
  const n = t.replace($d, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function F1({
  label: t,
  unit: n,
  items: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const u = Ut(a), [b, f] = C(null), [g, k] = C(!1), [y, w] = C(""), [x, v] = C(""), [S, N] = C(void 0), [B, A] = C(!1), H = j(0), P = b === "new" || typeof b == "number" && b === u.length - 1, T = b === "new" ? u.length > 0 && u[u.length - 1]?.to !== void 0 ? u[u.length - 1]?.to + 1 : 1 : typeof b == "number" ? u[b]?.from ?? 1 : 1, D = ($) => {
    const O = typeof $ == "number" ? u[$] : void 0;
    w(O?.to !== void 0 ? String(O.to) : ""), v(O && O.price !== null && O.price !== void 0 ? String(O.price) : ""), N(void 0), A(!1), k(!1), f($);
  }, I = () => {
    f(null), k(!1);
  }, R = o(b === "new" ? "tier.addRow" : "tier.editRow"), W = () => {
    const $ = Ld(y);
    return $ === void 0 ? (N(P ? void 0 : o("tier.errorNeedEnd")), A(x === "" || Number(x) <= 0), { ok: !1 }) : $ <= T ? (N(o("tier.errorBelow", { min: T })), A(x === "" || Number(x) <= 0), { ok: !1 }) : x === "" || Number(x) <= 0 ? (N(void 0), A(!0), { ok: !1 }) : (N(void 0), A(!1), { to: $, ok: !0 });
  }, z = () => {
    const { to: $, ok: O } = W();
    if (!O || b === null) return;
    const Q = Number(x);
    let ae;
    b === "new" ? (H.current += 1, ae = [
      ...u,
      { value: `tier-${H.current}`, from: 1, to: $, price: Q }
    ]) : ae = u.map((re, J) => J === b ? { ...re, to: $, price: Q } : re), r?.(Ut(ae)), I();
  }, Y = () => {
    if (b === null || b === "new") return;
    const $ = u.filter((O, Q) => Q !== b);
    r?.(Ut($)), I();
  }, Z = ($) => $.to === void 0 ? o("tier.rangeUp", { from: $.from }) : `${o("tier.range", { from: $.from, to: $.to })} ${n}`, M = ($) => {
    const O = $.to === void 0 ? o("tier.srRangeUp", { from: $.from }) : `${o("tier.srRange", { from: $.from, to: $.to })} ${n}`, Q = Pe($.price, { texts: de() }).aria;
    return o("tier.srRow", { range: O, price: Q });
  }, V = u.length > 0 && u[u.length - 1]?.to === void 0, U = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    i ? "mds-price-tier--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: U,
      role: "group",
      "aria-label": t,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...p,
      children: [
        /* @__PURE__ */ e(na, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ e("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map(($) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ e(E, { variant: "body" }),
          /* @__PURE__ */ e(E, { variant: "caption" })
        ] }, $)) }) : u.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i,
            "aria-label": o("tier.addFirst"),
            onClick: () => D("new"),
            children: [
              /* @__PURE__ */ e(Pt, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body", children: o("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ e(ve, { children: u.map(($, O) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: i,
            "aria-label": M($),
            "data-ds-check": O === 0 ? "price-tier-row" : void 0,
            onClick: () => D(O),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: Z($) }),
              /* @__PURE__ */ e(ie, { value: $.price })
            ]
          },
          $.value
        )) }) }),
        s === "idle" && u.length > 0 && !V ? /* @__PURE__ */ e(
          ce,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ e(Pt, { size: 20 }),
            onPress: () => D("new"),
            children: o("tier.addRow")
          }
        ) : null,
        b !== null ? /* @__PURE__ */ e(
          me,
          {
            variant: "form",
            label: R,
            headerActions: b !== "new" ? /* @__PURE__ */ e(
              ge,
              {
                label: o("tier.deleteRow"),
                onPress: () => k(!0),
                children: /* @__PURE__ */ e(Oi, { size: 24 })
              }
            ) : void 0,
            onDismiss: I,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ e(
                ha,
                {
                  label: o("tier.price"),
                  value: x,
                  state: B ? "error" : "idle",
                  onChange: ($) => {
                    v($), A(!1);
                  }
                }
              ),
              /* @__PURE__ */ e(
                dt,
                {
                  label: o("tier.from"),
                  value: String(T),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ e(
                dt,
                {
                  label: o("tier.to"),
                  value: y,
                  state: S ? "error" : "idle",
                  caption: S ?? (P ? o("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: ($) => {
                    w($), N(void 0);
                  }
                }
              ),
              /* @__PURE__ */ e(Re, { label: o("tier.saveRow"), onPress: z })
            ] })
          }
        ) : null,
        g ? /* @__PURE__ */ e(
          vn,
          {
            label: o("tier.confirmTitle"),
            caption: o("tier.confirmCaption"),
            value: o("tier.deleteRow"),
            onPress: Y,
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
const O1 = [
  "default",
  "idle",
  "empty",
  "filled",
  "open-tail",
  "add-sheet",
  "edit-sheet",
  "error-below",
  "error-needs-end",
  "error-price",
  "delete-confirm",
  "loading",
  "disabled"
], Vd = "—", Id = 3;
function Rd({ item: t }) {
  return t.value === void 0 || t.value === null || t.value === "" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: Vd }) : typeof t.value == "string" || typeof t.value == "number" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: t.value }) }) : /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: t.value });
}
function _d({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  const l = [
    "mds-key-value",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    n !== "idle" ? `mds-key-value--${n}` : "",
    a
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "dl",
    {
      ref: s,
      id: r,
      style: i,
      className: l,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...d,
      children: n === "loading" ? Array.from({ length: Id }, (m, h) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ e(E, { variant: "caption" }) }),
        /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ e(E, { variant: "body" }) })
      ] }, h)) : t.map((m, h) => /* @__PURE__ */ c(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": h === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", children: m.label }),
            /* @__PURE__ */ e(Rd, { item: m })
          ]
        },
        m.label
      ))
    }
  );
}
const q1 = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], Aa = "—", Dd = 3;
function Sa(t) {
  return typeof t == "number" ? !0 : Kn(t) && t.type === ie;
}
function Ed(t) {
  const n = t.reduce((r, i) => Math.max(r, i.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let i = !0;
    for (const s of t) {
      const d = s[r];
      if (!(d == null || d === "") && !Sa(d)) {
        i = !1;
        break;
      }
    }
    a.push(i);
  }
  return a;
}
function Fd({ cell: t, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return t == null || t === "" ? /* @__PURE__ */ e("td", { className: `${a} mds-data-table-cell--missing`, children: Aa }) : typeof t == "number" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: t }) }) : typeof t == "string" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "auto", className: "mds-data-table-text", children: t }) }) : /* @__PURE__ */ e("td", { className: a, children: t });
}
function z1({
  label: t,
  items: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const [m, h] = C(!1), p = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), u = n.length > 0, b = u ? n[0] : [], f = a === "loading" || a === "empty" ? [] : n.slice(1), g = Ed(f), k = a === "empty" || a === "idle" && n.length <= 1, y = Math.max(b.length, 3), w = b.length > 0 ? b.length : 1, x = f.length > 0 && f[0].every((v) => Sa(v));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: d,
      id: i,
      style: s,
      className: p,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...l,
      children: /* @__PURE__ */ e(ve, { className: "mds-data-table-surface", children: /* @__PURE__ */ e(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (v) => h(v.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ e("caption", { className: "mds-visually-hidden", children: t }),
            u ? /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: b.map((v) => /* @__PURE__ */ e("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: String(v) }) }, String(v))) }) }) : null,
            /* @__PURE__ */ e("tbody", { children: a === "loading" ? Array.from({ length: Dd }, (v, S) => /* @__PURE__ */ e("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: y }, (N, B) => /* @__PURE__ */ e("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ e(E, { variant: "body" }) }, B)) }, S)) : k ? /* @__PURE__ */ e("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ e(
              "td",
              {
                colSpan: w,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Aa
              }
            ) }) : f.map((v, S) => /* @__PURE__ */ e(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": S === 0 && x ? "data-table-row" : void 0,
                children: v.map((N, B) => /* @__PURE__ */ e(Fd, { cell: N, numeric: g[B] ?? !1 }, B))
              },
              `${S}-${v.map((N) => typeof N == "object" ? "" : String(N)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const W1 = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function Od({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: i,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = ze(), u = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: d, style: l, className: u, "data-ds-check": "disclosure", ...h, children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": a,
        "aria-controls": p,
        onClick: () => r?.(!a),
        children: [
          /* @__PURE__ */ e("span", { className: "mds-disclosure-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-disclosure-count", children: n }) : null,
          /* @__PURE__ */ e("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ e($t, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ e("div", { className: "mds-disclosure-content", id: p, children: i }) : null
  ] });
}
const U1 = [
  "default",
  "closed",
  "open",
  "open-with-count"
], Rn = 5, qd = 3;
function Pa() {
  return /* @__PURE__ */ e("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function _n({ events: t, keyPrefix: n }) {
  const a = [];
  let r;
  for (const i of t)
    a.push(i.day !== void 0 && i.day !== r), r = i.day;
  return /* @__PURE__ */ e(te, { children: t.map((i, s) => /* @__PURE__ */ c(Jn, { children: [
    a[s] ? /* @__PURE__ */ e("li", { className: "mds-activity-day mds-type-label-strong", children: i.day }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ e(Pa, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text mds-type-body", children: i.text }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time mds-type-caption", children: i.time })
        ]
      }
    )
  ] }, `${n}-${s}-${i.day ?? ""}`)) });
}
function Y1({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  const [l, m] = C(!1);
  if (n === "empty" || n === "idle" && t.length === 0)
    return null;
  const h = ["mds-activity-log", a].filter(Boolean).join(" "), p = n === "loading" ? [] : t.slice(0, Rn), u = n === "loading" ? [] : t.slice(Rn);
  return /* @__PURE__ */ c(
    "ol",
    {
      ref: s,
      id: r,
      style: i,
      className: h,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...d,
      children: [
        n === "loading" ? Array.from({ length: qd }, (b, f) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ e(Pa, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text", children: /* @__PURE__ */ e(E, { variant: "body" }) }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time", children: /* @__PURE__ */ e(E, { variant: "caption" }) })
        ] }, f)) : /* @__PURE__ */ e(_n, { events: p, keyPrefix: "top" }),
        u.length > 0 ? /* @__PURE__ */ e("li", { className: "mds-activity-more", children: /* @__PURE__ */ e(
          Od,
          {
            label: o("activity.fullLog"),
            caption: String(u.length),
            selected: l,
            onChange: m,
            children: /* @__PURE__ */ e("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ e(_n, { events: u, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const G1 = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function Ca({
  label: t,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  children: i,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = i == null, { isPressed: u, pressProps: b } = F({ onPress: () => r?.(), disabled: p }), f = !p && r !== void 0, g = ["mds-section", s].filter(Boolean).join(" "), k = ["mds-section-count", a === "waiting" ? "mds-section-count--waiting" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: m, id: d, style: l, className: g, "data-ds-check": "section", ...h, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ e("h2", { className: "mds-section-title mds-type-title-section", children: t }),
      n !== void 0 ? /* @__PURE__ */ e("span", { className: k, children: n }) : null,
      f ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", u ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...b,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-section-see-all-label", children: o("button.all") }),
            /* @__PURE__ */ e(et, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    i
  ] });
}
const X1 = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "empty"
];
function Ge(t) {
  return t == null || typeof t == "boolean" ? "" : typeof t == "string" || typeof t == "number" ? String(t) : Array.isArray(t) ? t.map(Ge).join(" ") : Kn(t) ? Ge(t.props.children) : "";
}
function zd({
  item: t,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: i, pressProps: s } = F({ onPress: () => a?.(t), disabled: n }), d = ["mds-linked-chip", i ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "link",
      className: d,
      "aria-label": Ge(t.label),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      "data-ds-check": r ? "linked-chip" : void 0,
      ...s,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-linked-chip-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-linked-chip-label mds-type-label", children: t.label })
      ]
    }
  );
}
function Wd({
  item: t,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: i, pressProps: s } = F({
    onPress: () => a?.(t),
    onLongPress: () => r?.(t),
    disabled: n
  }), d = ["mds-linked-row", i ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: d,
      "aria-label": Ge(t.label),
      "data-ds-exempt": n ? void 0 : "",
      ...s,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-linked-row-label mds-type-body", children: t.label }),
        t.trailing ? /* @__PURE__ */ e("span", { className: "mds-linked-row-status", children: t.trailing }) : null
      ]
    }
  );
}
function Ud({
  types: t,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: i
}) {
  const [s, d] = C(t[0]?.value ?? ""), [l, m] = C(""), h = l.trim().toLowerCase(), p = n.filter((u) => t.length > 0 && s !== "" && u.mode !== void 0 && u.mode !== s ? !1 : h === "" || Ge(u.label).toLowerCase().includes(h));
  return /* @__PURE__ */ e(me, { label: o("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    t.length > 0 ? /* @__PURE__ */ e(
      Rt,
      {
        leading: t.map((u) => ({ value: u.value, label: u.label })),
        value: s,
        onChange: d,
        label: o("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ e(
      ua,
      {
        label: o("linked.add"),
        placeholder: o("search.in", { area: o("linked.section") }),
        value: l,
        onChange: m
      }
    ) : null,
    p.length === 0 ? /* @__PURE__ */ e("p", { className: "mds-linked-empty mds-type-body", children: o("linked.nothing") }) : /* @__PURE__ */ e("div", { className: "mds-linked-candidates", role: "list", "aria-label": o("linked.add"), children: p.map((u) => /* @__PURE__ */ e(Jn, { children: /* @__PURE__ */ e(
      Yd,
      {
        item: u,
        linked: a.some((b) => b.value === u.value),
        onPick: () => i(u)
      }
    ) }, u.value)) })
  ] }) });
}
function Yd({
  item: t,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = F({ onPress: a }), s = [
    "mds-linked-row",
    "mds-linked-candidate",
    r ? "mds-linked-row--pressed" : "",
    n ? "mds-linked-candidate--linked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: s,
      "aria-label": Ge(t.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...i,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-linked-row-label mds-type-body", children: t.label }),
        n ? /* @__PURE__ */ e("span", { className: "mds-linked-candidate-mark mds-type-caption", children: o("linked.linked") }) : null
      ]
    }
  );
}
function Gd({
  item: t,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ e(me, { label: Ge(t.label), onDismiss: n, children: /* @__PURE__ */ e("div", { className: "mds-linked-menu", role: "menu", "aria-label": o("linked.unlink"), children: /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "menuitem",
      className: "mds-linked-menu-row mds-type-body",
      onClick: a,
      children: o("linked.unlink")
    }
  ) }) });
}
function Q1({
  items: t,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: i,
  onChange: s,
  disabled: d,
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [b, f] = C(!1), [g, k] = C(null);
  if (n === "sm" && t.length === 0)
    return null;
  const y = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    l
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ e(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: y,
      "data-ds-check": "linked-objects",
      ...u,
      children: /* @__PURE__ */ e("div", { className: "mds-linked-scroll", role: "list", "aria-label": o("linked.section"), children: t.map((w, x) => /* @__PURE__ */ e(
        zd,
        {
          item: w,
          disabled: d,
          onPress: i,
          probe: x === 0
        },
        w.value
      )) })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: y,
      "data-ds-check": "linked-objects",
      ...u,
      children: [
        t.length > 0 ? /* @__PURE__ */ e(Ca, { label: o("linked.section"), caption: t.length, children: /* @__PURE__ */ e(ve, { children: t.map((w) => /* @__PURE__ */ e(
          Wd,
          {
            item: w,
            disabled: d,
            onPress: i,
            onLongPress: k
          },
          w.value
        )) }) }) : null,
        /* @__PURE__ */ e("div", { className: "mds-linked-add", children: /* @__PURE__ */ e(
          ce,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ e(cs, { size: 20 }),
            disabled: d,
            "data-ds-exempt": d ? void 0 : "",
            onPress: () => f(!0),
            children: o("linked.add")
          }
        ) }),
        b ? /* @__PURE__ */ e(
          Ud,
          {
            types: a,
            linkable: r,
            linked: t,
            onDismiss: () => f(!1),
            onLink: (w) => {
              f(!1), s?.([...t, w]);
            }
          }
        ) : null,
        g ? /* @__PURE__ */ e(
          Gd,
          {
            item: g,
            onDismiss: () => k(null),
            onUnlink: () => {
              k(null), s?.(t.filter((w) => w.value !== g.value));
            }
          }
        ) : null
      ]
    }
  );
}
const K1 = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], Xd = {
  offline: la,
  locked: St,
  info: ca,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: Vt,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: pn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function Ba({
  tone: t,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: i,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = Xd[t];
  let u = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), u = r.slice(0, 2));
  const b = [
    "mds-inline-banner",
    `mds-inline-banner--${t}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    u && u.length > 0 ? "mds-inline-banner--actions" : "",
    s
  ].filter(Boolean).join(" "), f = p ? /* @__PURE__ */ e(p, {}) : null, g = /* @__PURE__ */ e("span", { className: "mds-inline-banner-text", children: n });
  return !u || u.length === 0 ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      className: b,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        f,
        g,
        i ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: i }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      className: b,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-inline-banner-row", children: [
          f,
          g,
          i ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: i }) : null
        ] }),
        /* @__PURE__ */ e("div", { className: "mds-inline-banner-actions", children: u.map((k, y) => /* @__PURE__ */ e(
          ce,
          {
            variant: y === 0 ? "secondary" : "text",
            size: "sm",
            onPress: k.onPress,
            "data-ds-exempt": "",
            children: k.label
          },
          k.label
        )) })
      ]
    }
  );
}
const J1 = [
  "offline",
  "locked",
  "info",
  "withAction",
  "waiting",
  "problem",
  "neutral",
  "inline",
  "withActions"
];
function Qd({
  label: t,
  caption: n,
  leading: a,
  onRetry: r,
  state: i = "idle",
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      className: p,
      "data-ds-check": "error-state",
      ...h,
      children: /* @__PURE__ */ e(
        Ba,
        {
          tone: "locked",
          label: `${o("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ e(
            ce,
            {
              variant: "text",
              size: "sm",
              loading: i === "loading",
              "data-ds-exempt": "",
              onPress: r,
              children: o("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      className: p,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...h,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ e(la, { size: 24 }) }),
        /* @__PURE__ */ e("p", { className: "mds-error-sentence", children: t ?? o("errorState.offline") }),
        r ? /* @__PURE__ */ e("div", { className: "mds-error-action", children: /* @__PURE__ */ e(
          ce,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ e(da, { size: 20 }),
            loading: i === "loading",
            onPress: r,
            children: o("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const em = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function Kd({
  label: t,
  leading: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...d,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ e(St, { size: 20 }) }),
        /* @__PURE__ */ e("p", { className: "mds-permission-sentence", children: t ?? o("permissionNotice.sentence") })
      ]
    }
  );
}
const tm = [
  "default",
  "inSurface"
];
function nm({
  label: t,
  leading: n,
  value: a,
  trailing: r,
  state: i = "idle",
  onRetry: s,
  headerActions: d,
  onDismiss: l,
  onClosed: m,
  children: h,
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const k = j(null);
  G(() => {
    if (i !== "idle") return;
    const x = k.current;
    if (!x || typeof document > "u" || typeof x.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const N = document.activeElement?.querySelector(".mds-entity-mark");
    if (!N || N === x) return;
    const B = N.getBoundingClientRect(), A = x.getBoundingClientRect();
    if (B.width < 1 || B.height < 1 || A.width < 1 || A.height < 1) return;
    const H = B.left + B.width / 2 - (A.left + A.width / 2), P = B.top + B.height / 2 - (A.top + A.height / 2), T = B.width / A.width, D = B.height / A.height;
    if (Math.abs(H) < 1 && Math.abs(P) < 1 && Math.abs(T - 1) < 0.02) return;
    const I = getComputedStyle(document.documentElement), R = parseFloat(I.getPropertyValue("--mds-motion-emphasized-ms")) || 360, W = I.getPropertyValue("--mds-motion-emphasized-ease").trim() || "ease";
    x.animate(
      [
        { transform: `translate(${H}px, ${P}px) scale(${T}, ${D})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: R, easing: W, fill: "backwards" }
    );
  }, [i]);
  const y = ["mds-object-sheet", p].filter(Boolean).join(" ");
  return i === "error" ? /* @__PURE__ */ e(
    me,
    {
      label: t,
      onDismiss: l,
      onClosed: m,
      className: y,
      id: u,
      style: b,
      ref: f,
      "data-ds-check": "object-sheet",
      ...g,
      children: /* @__PURE__ */ e(Qd, { onRetry: s })
    }
  ) : i === "loading" ? /* @__PURE__ */ c(
    me,
    {
      label: t,
      onDismiss: l,
      onClosed: m,
      className: y,
      id: u,
      style: b,
      ref: f,
      "data-ds-check": "object-sheet",
      ...g,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ e(E, { variant: "mark" }),
          /* @__PURE__ */ c("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ e(E, { variant: "body" }),
            /* @__PURE__ */ e(E, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ e(ve, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e(E, { variant: "body" }),
          /* @__PURE__ */ e(E, { variant: "body" }),
          /* @__PURE__ */ e(E, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ e(ve, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e(E, { variant: "body" }),
          /* @__PURE__ */ e(E, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ e(
    me,
    {
      label: t,
      header: /* @__PURE__ */ c("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ e("span", { className: "mds-object-header-mark", ref: k, children: n }),
        /* @__PURE__ */ e("h2", { className: "mds-object-header-title mds-type-title-section", children: t }),
        /* @__PURE__ */ c("div", { className: "mds-object-header-meta", children: [
          a,
          r
        ] })
      ] }),
      headerActions: d,
      onDismiss: l,
      onClosed: m,
      className: y,
      id: u,
      style: b,
      ref: f,
      "data-ds-check": "object-sheet",
      ...g,
      children: i === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ e(ve, { children: /* @__PURE__ */ e(Kd, {}) })
      ) : h
    }
  );
}
const am = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function Ha({
  size: t = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const m = [
    "mds-google-slot",
    t === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: i,
      style: s,
      className: m,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...l,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-google-slot-box", children: [
          /* @__PURE__ */ e("div", { className: "mds-google-slot-container", children: n === "loading" ? /* @__PURE__ */ e(
            "span",
            {
              className: "mds-google-slot-skeleton",
              "aria-hidden": "true",
              "data-ds-check": "google-slot-skeleton"
            }
          ) : null }),
          n === "busy" ? (
            /* §1.25-4: the transparent layer over the button that blocks
               the second press while the request runs (criterion 3). */
            /* @__PURE__ */ e("span", { className: "mds-google-slot-guard", "aria-hidden": "true" })
          ) : null
        ] }),
        n === "error" ? (
          /* §1.25-4/7: the failure line — announced immediately. With
             onRetry the line itself carries the retry (the press rides
             the plain click — Google's own button owns the gesture
             contract above). */
          a ? /* @__PURE__ */ c("button", { type: "button", className: "mds-google-slot-error mds-google-slot-error--button", role: "alert", onClick: a, children: [
            /* @__PURE__ */ e(qe, { size: 16 }),
            /* @__PURE__ */ e("span", { children: o("googleSlot.error") })
          ] }) : /* @__PURE__ */ c("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ e(qe, { size: 16 }),
            /* @__PURE__ */ e("span", { children: o("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const rm = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function im({
  size: t = "md",
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const d = [
    "mds-locked",
    t === "sm" ? "mds-locked--sm" : "mds-locked--md",
    n
  ].filter(Boolean).join(" ");
  return t === "sm" ? /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: d,
      role: "img",
      "aria-label": o("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ e(St, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: d,
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-locked-shapes", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--price" }),
          /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ c("span", { className: "mds-locked-buttons", children: [
            /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--button" }),
            /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--button" })
          ] })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-locked-over", children: [
          /* @__PURE__ */ e(St, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ e("p", { className: "mds-locked-sentence", children: o("lockedDetails.sentence") }),
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("lockedDetails.srFull") }),
          /* @__PURE__ */ e("div", { className: "mds-locked-slot", children: /* @__PURE__ */ e(Ha, {}) })
        ] })
      ]
    }
  );
}
const sm = [
  "default",
  "compact"
], Dn = ["today", "earlier"];
function En() {
  return /* @__PURE__ */ c("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ e(E, { variant: "mark" }),
    /* @__PURE__ */ c("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ e(E, { variant: "body" }),
      /* @__PURE__ */ e(E, { variant: "caption" })
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ e(E, { variant: "caption" }) })
  ] });
}
function om({
  items: t,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const [h, p] = C(() => /* @__PURE__ */ new Set()), [u, b] = C(() => /* @__PURE__ */ new Set()), f = j(/* @__PURE__ */ new Set());
  G(
    () => () => {
      for (const x of f.current) clearTimeout(x);
    },
    []
  );
  const g = (x) => {
    if (x.unread === !0 && !h.has(x.value)) {
      const v = new Set(h);
      if (v.add(x.value), p(v), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        const N = new Set(u);
        N.add(x.value), b(N);
        const B = typeof document < "u" && parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-quick-ms")
        ) || 160, A = setTimeout(() => {
          f.current.delete(A), b((H) => {
            const P = new Set(H);
            return P.delete(x.value), P;
          });
        }, B);
        f.current.add(A);
      }
    }
    a?.(x);
  }, k = j(null);
  G(() => {
    if (n === "loading") return;
    const x = k.current;
    if (!x) return;
    const v = x.closest(".mds-sheet-body");
    if (!v) return;
    const S = () => {
      const N = v.getBoundingClientRect().top;
      for (const B of x.querySelectorAll(".mds-notification-head")) {
        const A = v.scrollTop > 0 && B.getBoundingClientRect().top <= N + 1;
        B.classList.toggle("mds-notification-head--stuck", A);
      }
    };
    return S(), v.addEventListener("scroll", S, { passive: !0 }), window.addEventListener("resize", S), () => {
      v.removeEventListener("scroll", S), window.removeEventListener("resize", S);
    };
  }, [n, t]);
  const y = ["mds-notification-center", i].filter(Boolean).join(" ");
  if (n === "empty")
    return /* @__PURE__ */ e(
      me,
      {
        label: o("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: y,
        id: s,
        style: d,
        ref: l,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e(ht, { label: o("notify.empty") })
      }
    );
  if (n === "loading")
    return /* @__PURE__ */ e(
      me,
      {
        label: o("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: y,
        id: s,
        style: d,
        ref: l,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e("div", { "aria-busy": "true", className: "mds-notification-center-content", children: Dn.map((x) => /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ e("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ e(E, { variant: "caption" }) }),
          /* @__PURE__ */ c(ve, { "aria-hidden": "true", children: [
            /* @__PURE__ */ e(En, {}),
            /* @__PURE__ */ e(En, {})
          ] })
        ] }, x)) })
      }
    );
  const w = Dn.map((x) => ({
    key: x,
    items: t.filter((v) => (v.mode ?? "today") === x)
  })).filter((x) => x.items.length > 0);
  return /* @__PURE__ */ e(
    me,
    {
      label: o("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: s,
      style: d,
      ref: l,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ e("div", { className: "mds-notification-center-content", ref: k, children: w.map((x) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-notification-head-title mds-type-label-strong", children: o(x.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ e("span", { className: "mds-notification-head-count mds-type-amount-row", children: x.items.length })
        ] }),
        /* @__PURE__ */ e(ve, { children: x.items.map((v) => {
          const S = v.unread === !0 && !h.has(v.value), N = u.has(v.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ e(
              Fe,
              {
                leading: v.leading,
                label: S ? /* @__PURE__ */ c(te, { children: [
                  /* @__PURE__ */ c("span", { className: "mds-visually-hidden", children: [
                    o("sr.unread"),
                    "، "
                  ] }),
                  v.label
                ] }) : v.label,
                value: S || N ? /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-notification-dot" + (N ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: v.time,
                className: "mds-notification-row" + (S ? "" : " mds-notification-row--read"),
                onPress: () => g(v)
              },
              v.value
            )
          );
        }) })
      ] }, x.key)) })
    }
  );
}
const dm = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], bt = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function Jd() {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ c("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ e("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { d: bt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { d: bt, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { d: bt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { d: bt, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function lm({
  children: t,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const d = j(null), [l, m] = C(!1);
  G(() => {
    const p = d.current;
    if (!p) return;
    const u = () => m(p.scrollTop > 0);
    return u(), p.addEventListener("scroll", u, { passive: !0 }), () => p.removeEventListener("scroll", u);
  }, []);
  const h = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: h,
      "data-ds-check": "guest-shell",
      ...s,
      children: [
        /* @__PURE__ */ c(
          "header",
          {
            className: "mds-guest-bar" + (l ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ e(Jd, {}),
              /* @__PURE__ */ e(Ha, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "mds-guest-content", ref: d, children: t })
      ]
    }
  );
}
const cm = [
  "default",
  "scrolled"
];
function Ma({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = (u) => {
    const b = n.includes(u) ? n.filter((f) => f !== u) : [...n, u];
    a(b);
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      className: ["mds-filter-chips", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "filter-chips",
      ...h,
      children: t.map((u) => /* @__PURE__ */ e(
        el,
        {
          chip: u,
          selected: n.includes(u.value),
          disabled: r || u.disabled === !0,
          onToggle: p
        },
        u.value
      ))
    }
  );
}
function el({
  chip: t,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: i, pressProps: s } = F({ onPress: () => r(t.value), disabled: a }), d = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: d,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ e(Ze, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
      ]
    }
  );
}
const mm = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function lt({ children: t, className: n, id: a, style: r, ref: i, ...s }) {
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      "data-ds-check": "well",
      ...s,
      children: t
    }
  );
}
const um = [
  "default",
  "inSurface"
], Mt = 80, ja = Ce.size["dot-signal"] / 2, tl = Ce.border["signal-line"], at = ja + tl / 2;
function nl(t, n) {
  const a = t.length, r = Math.min(...t), s = Math.max(...t) - r, d = (h) => a === 1 ? Mt - at : at + h / (a - 1) * (Mt - 2 * at), l = (h) => s === 0 ? n / 2 : at + (1 - (h - r) / s) * (n - 2 * at);
  return { points: t.map((h, p) => `${d(p).toFixed(2)},${l(h).toFixed(2)}`).join(" "), endX: d(a - 1), endY: l(t[a - 1]) };
}
function Ta({
  values: t,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1,
  dotSize: d
}) {
  const l = i ?? Ce.size["sparkline-height"], m = !r && t.length >= 1 ? nl(t, l) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${Mt} ${l}`,
      width: s ? "100%" : Mt,
      height: l,
      preserveAspectRatio: s ? "none" : void 0,
      focusable: "false",
      children: [
        m && t.length >= 2 ? /* @__PURE__ */ e(
          "polyline",
          {
            className: n,
            points: m.points,
            vectorEffect: s ? "non-scaling-stroke" : void 0
          }
        ) : null,
        m ? s ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ e(
            "path",
            {
              className: a,
              d: `M ${m.endX.toFixed(2)} ${m.endY.toFixed(2)} L ${m.endX.toFixed(2)} ${m.endY.toFixed(2)}`,
              strokeWidth: d ?? Ce.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ e("circle", { className: a, cx: m.endX, cy: m.endY, r: ja }) : null
      ]
    }
  );
}
function hm({
  leading: t,
  label: n,
  state: a = !1,
  caption: r,
  value: i,
  trailing: s,
  draft: d,
  tone: l = "start",
  onPress: m,
  disabled: h = !1,
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: y } = F({ onPress: () => m?.(), disabled: h }), { hidden: w } = Ve(), x = d !== void 0, v = i != null && typeof i != "string", S = i === void 0 ? de().missingGlyph : v ? i : w && x ? de().hiddenGlyph : i, N = [
    "mds-tile",
    `mds-tile--${l}`,
    k ? "mds-tile--pressed" : "",
    h ? "mds-tile--disabled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      id: u,
      style: b,
      type: "button",
      className: N,
      disabled: h,
      "data-ds-exempt": h ? void 0 : "",
      ...y,
      "data-ds-check": "tile",
      ...g,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          t ? /* @__PURE__ */ e("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ e("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          d ? /* @__PURE__ */ e("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
            Ta,
            {
              values: d,
              hidden: w,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-value", children: v ? S : /* @__PURE__ */ e("bdi", { dir: "ltr", children: S }) }),
          s ? /* @__PURE__ */ e("span", { className: "mds-tile-line mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const pm = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function al(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function rl({ value: t }) {
  const { hidden: n } = Ve(), r = t === void 0 ? de().missingGlyph : n ? de().hiddenGlyph : null, { whole: i, cents: s } = al(t ?? de().missingGlyph), d = (t ?? "").length > 9, [l, m] = C(!1), h = j(null);
  return Le(() => {
    const b = h.current, f = b?.closest(".mds-hero-amount") ?? b?.parentElement;
    if (!f || !b) return;
    const g = document.createElement("span");
    g.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", g.setAttribute("aria-hidden", "true"), g.dir = "ltr", g.textContent = r !== null ? r : `${i}${s}`;
    const k = b.parentElement?.querySelector(":scope > .mds-hero-unit");
    k && g.appendChild(k.cloneNode(!0)), b.appendChild(g);
    const y = g.offsetWidth > f.clientWidth + 1;
    g.remove(), m((w) => w === y ? w : y);
  }), /* @__PURE__ */ e("span", { ref: h, className: `mds-hero-value ${d || l ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ e("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(te, { children: [
    /* @__PURE__ */ e("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ e("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function il({ values: t }) {
  const { hidden: n } = Ve();
  return /* @__PURE__ */ e("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
    Ta,
    {
      values: t,
      hidden: n,
      height: Ce.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot",
      dotSize: Ce.size["chart-now-point"]
    }
  ) });
}
function fm({
  label: t,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: i,
  direction: s,
  debt: d,
  draft: l,
  onDismiss: m,
  onChange: h,
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: y } = F({ onPress: () => m?.() }), { hidden: w } = Ve(), x = a === "status", v = w && n !== void 0 && !x, S = [
    "mds-hero-surface",
    x ? "mds-hero-surface--status" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "section",
    {
      ref: f,
      id: u,
      style: b,
      className: S,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...g,
      children: [
        /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-hero-label", children: t }),
          x ? null : /* @__PURE__ */ e(go, { className: "mds-hero-toggle", onChange: h })
        ] }),
        r ? (
          /* §2.2's states (ج5): the SAME surface, with a skeleton for the
              value (size.skeleton-hero) and for one line — the real value
              never joins the page while loading, and the region is
              aria-busy (23.17). */
          /* @__PURE__ */ c(te, { children: [
            /* @__PURE__ */ e("p", { className: "mds-hero-amount", children: /* @__PURE__ */ e(E, { variant: "hero" }) }),
            /* @__PURE__ */ e("p", { className: "mds-hero-line", children: /* @__PURE__ */ e(E, { variant: "caption" }) })
          ] })
        ) : /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ c("p", { className: "mds-hero-amount", children: [
            x ? (
              /* ج5 (§2.2): the status words at title-screen (28/36/600) in
                  on-anchor — words, no cents split, no glyph, no drop. */
              /* @__PURE__ */ e("span", { className: "mds-hero-visual", children: /* @__PURE__ */ e("span", { className: "mds-hero-value mds-hero-value--status", children: n }) }, "status")
            ) : /* @__PURE__ */ c("span", { className: "mds-hero-visual", "aria-hidden": v || void 0, children: [
              /* @__PURE__ */ e(rl, { value: n }),
              i && n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-hero-unit", children: i }) : null
            ] }, v ? "hidden" : "shown"),
            v ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: de().hidden }) : null
          ] }),
          s || d ? (
            /* 1.7 ت2.3 + §2.2.3 (ج5): ONE line — the diff (caption 13/20/400
                on-anchor-secondary), then « · », then the source link
                (caption-strong 13/20/600 on-anchor, underline) at the line's
                end. */
            /* @__PURE__ */ c("p", { className: "mds-hero-line", children: [
              s ? /* @__PURE__ */ e("span", { className: "mds-hero-diff", children: s }) : null,
              s && d ? /* @__PURE__ */ e("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
              d ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: ["mds-hero-source", k ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...y,
                  children: d
                }
              ) : null
            ] })
          ) : null,
          l ? /* @__PURE__ */ e(il, { values: l }) : null
        ] })
      ]
    }
  );
}
const gm = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline",
  "statusWords",
  "statusStopped",
  "loading",
  "errorLine"
];
function bm({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: d,
  children: l,
  onPress: m,
  disabled: h = !1,
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: y } = F({ onPress: () => m?.(), disabled: h }), w = m !== void 0 || d !== void 0, x = l != null, v = d ? "a" : w ? "button" : "div", S = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    h ? "mds-object-card--disabled" : "",
    x ? "mds-object-card--with-action" : "",
    w ? "" : "mds-object-card--passive",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: f, id: u, style: b, className: ["mds-object-card-wrap", h ? "mds-object-card-wrap--disabled" : "", p].filter(Boolean).join(" "), "data-ds-check": "object-card", ...g, children: [
    /* @__PURE__ */ c(
      v,
      {
        className: S,
        href: d,
        type: v === "button" ? "button" : void 0,
        disabled: v === "button" ? h : void 0,
        ...w ? y : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ e(he, { size: "lg", tone: n, value: typeof t == "string" ? t : a, children: typeof t == "string" ? void 0 : t }),
            s ? /* @__PURE__ */ e("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ e("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ e("span", { className: "mds-object-card-caption mds-type-caption", children: r }) : null,
            i !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof i == "string" ? /* @__PURE__ */ e("bdi", { dir: "ltr", children: i }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              i
            ) }) : null
          ] })
        ]
      }
    ),
    x ? /* @__PURE__ */ e("span", { className: "mds-object-card-action", children: l }) : null
  ] });
}
const km = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function sl(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function ol({
  label: t,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: d,
  loading: l = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const { isPressed: f, pressProps: g } = F({ onPress: () => d?.() }), { hidden: k } = Ve(), y = k && a !== void 0 && a !== null && !l, { whole: w, cents: x } = sl(y ? "—" : a ?? "—"), v = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: h, style: p, className: v, "data-ds-check": "metric", ...b, children: [
    /* @__PURE__ */ e("span", { className: "mds-metric-label mds-type-label", children: t }),
    /* @__PURE__ */ e("p", { className: "mds-metric-amount", children: l ? /* @__PURE__ */ e("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : y ? /* @__PURE__ */ c(te, { children: [
      /* @__PURE__ */ c(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e("bdi", { dir: "ltr", children: /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: de().hiddenGlyph }) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: de().hidden })
    ] }) : /* @__PURE__ */ c(te, { children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: w }),
            x ? /* @__PURE__ */ e("span", { className: "mds-metric-value-cents", children: x }) : null
          ] })
        }
      ),
      r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    i && !l ? /* @__PURE__ */ e("p", { className: "mds-metric-diff", children: i }) : null,
    s && !l ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", f ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...g,
        children: s
      }
    ) : null
  ] });
}
const vm = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function dl({ size: t, ...n }) {
  return /* @__PURE__ */ e(
    ol,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const xm = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], Yt = /* @__PURE__ */ new Set(), Za = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Za.seen = !0;
  },
  !0
);
const ll = _e("motion.press-cancel-px"), kt = { current: null };
function ym({
  open: t,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: i,
  children: s,
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const u = j(null), b = j(null), f = j(null), [g, k] = C(t ? "shown" : "hidden"), [y, w] = C(t);
  t !== y && (w(t), t && g !== "shown" ? k("shown") : !t && g === "shown" && k("closing"));
  const x = g !== "hidden", v = g === "closing", [S, N] = C(!1), [B, A] = C(!1), [H, P] = C(!1), [T, D] = C(0), I = j(a);
  G(() => {
    I.current = a;
  }, [a]);
  const R = j(r);
  G(() => {
    R.current = r;
  }, [r]);
  const W = j(null), z = j(0), Y = j(0), Z = j(!1), M = j(!1), [V] = C(() => /* @__PURE__ */ Symbol("side-panel")), U = le(() => {
    const q = b.current;
    return !q || typeof window > "u" ? 1 : window.getComputedStyle(q).direction === "ltr" ? -1 : 1;
  }, []), $ = le((q) => {
    k("hidden"), N(!1), D(0), A(!1), P(!1), Z.current = !1, W.current?.focus?.(), q && I.current?.(), R.current?.();
  }, []), O = j(!1), Q = le(() => {
    M.current || (O.current = !0, k((q) => q === "shown" ? "closing" : q));
  }, []), ae = j(() => {
  });
  G(() => {
    ae.current = Q;
  }, [Q]);
  const re = j(U);
  G(() => {
    re.current = U;
  }, [U]), G(() => {
    if (g !== "closing") return;
    const q = O.current;
    O.current = !1;
    const oe = b.current, ne = f.current;
    oe && (oe.style.transform = `translateX(${100 * re.current()}%)`), ne && (ne.style.opacity = "0");
    let L = !1, _ = null, K = null, ee = null;
    const se = () => {
      L || be || (be = !0, _ && K && _.removeEventListener("transitionend", K), ee !== null && clearTimeout(ee), $(q));
    };
    let be = !1;
    const fe = typeof requestAnimationFrame == "function" ? (we) => requestAnimationFrame(we) : (we) => setTimeout(we, 0), X = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-ms") ?? "", ue = parseFloat(X), ye = Number.isNaN(ue) ? 0 : Math.ceil((X.includes("ms") ? ue : ue * 1e3) * 4) + 120;
    return ee = setTimeout(se, ye), fe(() => {
      if (L) return;
      if (_ = b.current, !_) {
        se();
        return;
      }
      const Be = (typeof getComputedStyle == "function" ? getComputedStyle(_) : null)?.transitionDuration ?? "";
      if (!(Be && Be !== "0s" && Be !== "")) {
        se();
        return;
      }
      const Dt = String(Be).split(",");
      let tt = 0;
      for (const pt of Dt) {
        const Et = parseFloat(pt);
        Number.isNaN(Et) || (tt = Math.max(tt, pt.includes("ms") ? Et : Et * 1e3));
      }
      K = (pt) => {
        pt.target === _ && se();
      }, ee !== null && clearTimeout(ee), ee = setTimeout(se, Math.ceil(tt * 1.25) + 40), _.addEventListener("transitionend", K);
    }), () => {
      L = !0, _ && K && _.removeEventListener("transitionend", K), ee !== null && clearTimeout(ee);
    };
  }, [g, $]), G(() => {
    if (!x) return;
    if (M.current = n, Yt.add(V), n || So(V), z.current = performance.now(), typeof document < "u") {
      const L = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-sheet-open-settle-ms"
      ) ?? "", _ = parseFloat(L);
      Y.current = Number.isNaN(_) ? 0 : L.includes("ms") ? _ : _ * 1e3;
    }
    let q = null;
    const oe = u.current;
    if (!n && oe && typeof window < "u" && typeof document < "u" && window.getComputedStyle(oe).position === "fixed") {
      q = [];
      let ne = oe.parentElement;
      for (; ne; ) {
        for (const L of Array.from(ne.parentElement?.children ?? []))
          L !== ne && L instanceof HTMLElement && !L.contains(oe) && (L.setAttribute("inert", ""), q.push(L));
        ne = ne.parentElement;
      }
    }
    return () => {
      if (Yt.delete(V), n || Po(V), q) for (const ne of q) ne.removeAttribute("inert");
    };
  }, [x, V]), G(() => {
    if (!x || !t || g === "closing") return;
    const q = document.activeElement ?? null;
    q && u.current && !u.current.contains(q) && (W.current = q);
  }, [x]), G(() => {
    if (!x || g === "closing") return;
    const q = b.current, oe = f.current;
    q && (q.style.transform = ""), oe && (oe.style.opacity = "");
    const ne = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (_) => setTimeout(() => _(performance.now()), 0), L = ne(() => {
      ne(() => N(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(L);
    };
  }, [x, g]), G(() => {
    if (!S || !x || g === "closing" || M.current) return;
    const q = b.current;
    if (!q) return;
    const ne = (i ? q.querySelector(
      `#${typeof CSS < "u" && CSS.escape ? CSS.escape(i) : i}`
    ) ?? document.getElementById?.(i) ?? null : null) ?? q;
    let L = !1;
    const _ = () => {
      L || (L = !0, q.removeEventListener("transitionend", K), clearTimeout(fe), ne.focus?.());
    }, K = (X) => {
      X.target === q && _();
    }, se = (typeof getComputedStyle == "function" ? getComputedStyle(q) : null)?.transitionDuration ?? "", be = se && se !== "0s" && se !== "";
    let fe = setTimeout(() => {
    }, 0);
    if (!be)
      return _(), clearTimeout(fe), () => {
      };
    let Ae = 0;
    for (const X of String(se).split(",")) {
      const ue = parseFloat(X);
      Number.isNaN(ue) || (Ae = Math.max(Ae, X.includes("ms") ? ue : ue * 1e3));
    }
    return fe = setTimeout(_, Math.ceil(Ae * 1.25) + 40), q.addEventListener("transitionend", K), () => {
      L = !0, q.removeEventListener("transitionend", K), clearTimeout(fe);
    };
  }, [S, v, x]), G(() => {
    if (!x || g === "closing") return;
    const q = b.current;
    if (!q) return;
    const oe = (ne) => {
      if (ne.key !== "Tab") return;
      const L = Array.from(
        q.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (be) => be.getAttribute("aria-hidden") !== "true" && !be.hasAttribute("inert") && window.getComputedStyle(be).visibility !== "hidden"
      );
      if (!L.length) return;
      const _ = L[0], K = L[L.length - 1], ee = document.activeElement, se = ee !== null && q.contains(ee);
      ne.shiftKey && (!se || ee === _) ? (ne.preventDefault(), K.focus()) : !ne.shiftKey && (!se || ee === K) && (ne.preventDefault(), _.focus());
    };
    return q.addEventListener("keydown", oe), () => q.removeEventListener("keydown", oe);
  }, [x, g]), G(() => {
    const q = (oe) => {
      if (oe.key !== "Escape" || !x || g === "closing" || M.current) return;
      const ne = b.current;
      if (!ne) return;
      let L = null;
      for (const K of Yt) L = K;
      if (L !== V) return;
      const _ = ne.getBoundingClientRect();
      if (_.width > 0 && typeof document.elementFromPoint == "function") {
        const K = _.left + _.width / 2, ee = _.top + Math.min(_.height / 2, 400), se = document.elementFromPoint(K, ee);
        if (se && !ne.contains(se) && !(u.current?.contains(se) ?? !1)) return;
      }
      Q();
    };
    return window.addEventListener("keydown", q), () => window.removeEventListener("keydown", q);
  }, [x, g, V, Q]);
  const J = j(null), xe = () => b.current?.getBoundingClientRect().width ?? 0, Se = (q) => {
    if (!M.current && !(q.pointerType === "mouse" && q.button !== 0) && (J.current = {
      id: q.pointerId,
      startX: q.clientX,
      startY: q.clientY,
      lastX: q.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, g === "closing")) {
      const oe = b.current;
      oe && (oe.style.transform = T ? `translateX(${T}px)` : "");
      const ne = f.current;
      ne && (ne.style.opacity = ""), O.current = !1, k("shown"), N(!0);
    }
  };
  G(() => {
    const q = (L) => {
      const _ = J.current;
      if (!_ || _.id !== L.pointerId || g === "closing") return;
      const K = L.clientX - _.startX, ee = L.clientY - _.startY, se = U();
      if (!_.locked)
        if (S && Math.abs(K) >= ll && Math.abs(K) > Math.abs(ee))
          _.locked = !0, Z.current = !0, A(!0);
        else
          return;
      const be = performance.now(), fe = be - _.lastT;
      fe > 0 && (_.velocity = se * (L.clientX - _.lastX) / fe), _.lastX = L.clientX, _.lastT = be;
      const Ae = se * K;
      let X;
      Ae >= 0 ? X = Ae : X = Math.max(-24, Ae * 0.25), D(X);
      const ue = xe(), ye = f.current;
      ye && ue > 0 && (ye.style.opacity = String(Math.max(0, Math.min(1, 1 - X / ue))));
    }, oe = () => {
      const L = J.current;
      if (!L || (J.current = null, !L.locked)) return;
      A(!1);
      const _ = xe(), K = T, ee = _ > 0 && K > _ * 0.3, se = L.velocity > 0.6;
      if (ee || se)
        Q();
      else {
        D(0), P(!0);
        const be = f.current;
        be && (be.style.opacity = "");
        const fe = b.current, Ae = () => {
          P(!1), fe && fe.removeEventListener("transitionend", X);
        }, X = (ue) => {
          ue.target === fe && Ae();
        };
        fe && typeof fe.addEventListener == "function" && (fe.addEventListener("transitionend", X), setTimeout(Ae, 400));
      }
    }, ne = () => {
      const L = J.current;
      if (!L || (J.current = null, !L.locked)) return;
      A(!1), D(0), P(!0);
      const _ = f.current;
      _ && (_.style.opacity = ""), setTimeout(() => P(!1), 400);
    };
    return window.addEventListener("pointermove", q), window.addEventListener("pointerup", oe), window.addEventListener("pointercancel", ne), () => {
      window.removeEventListener("pointermove", q), window.removeEventListener("pointerup", oe), window.removeEventListener("pointercancel", ne);
    };
  }, [g, S, T, U, Q]);
  const We = (q) => {
    Z.current && (q.preventDefault(), q.stopPropagation(), Z.current = !1);
  }, { density: Xe } = cn(), Ee = [
    "mds-side-panel",
    Xe === "large" ? "mds-side-panel--driver" : "",
    S && !v ? "mds-side-panel--open" : "",
    v ? "mds-side-panel--closing" : "",
    B ? "mds-side-panel--dragging" : "",
    H ? "mds-side-panel--returning" : "",
    d
  ].filter(Boolean).join(" ");
  return x ? /* @__PURE__ */ c(
    "div",
    {
      ref: (q) => {
        u.current = q, q && (q.close = () => ae.current()), typeof h == "function" ? h(q) : h && (h.current = q);
      },
      id: l,
      style: m,
      className: Ee,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": i,
      "data-ds-check": "side-panel",
      ...p,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            ref: f,
            className: "mds-side-panel-scrim",
            "aria-hidden": "true",
            onPointerDown: (q) => {
              kt.current = q.pointerId;
            },
            onPointerUp: (q) => {
              kt.current === q.pointerId && (kt.current = null, !(performance.now() - z.current < Y.current) && Q());
            },
            onPointerCancel: () => {
              kt.current = null;
            },
            onClick: () => {
              Za.seen || performance.now() - z.current < Y.current || Q();
            }
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            ref: b,
            className: "mds-side-panel-panel",
            tabIndex: -1,
            style: T !== 0 ? { transform: `translateX(${T}px)` } : void 0,
            onPointerDown: Se,
            onClickCapture: We,
            children: s
          }
        )
      ]
    }
  ) : null;
}
const wm = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion",
  "driverMotion"
], $e = {
  /** Quiet needed before the invite plays: any pointerdown/scroll/keydown in the page restarts the count. */
  idle: 3e3,
  /** No quiet within the cap → cancelled (onInviteEnd(false), ق1). */
  "max-wait": 2e4,
  /** ONE full counter-clockwise turn on the svg itself (ح35's rotation axis). */
  turn: -360,
  /** The turn's duration (move easing). */
  ms: 1200,
  /** The signal module (terracotta, module-right) closes LAST: +80. */
  "signal-extra": 80,
  /** The units spread this many grid units then close (0%/35%/65%/100%). */
  offset: 24
}, rn = 120;
function cl() {
  return {
    "--ds-motion-invite-idle": `${$e.idle}ms`,
    "--ds-motion-invite-max-wait": `${$e["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${$e.ms}ms`,
    "--ds-motion-invite-signal-extra": `${$e["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${$e.offset}px`,
    "--ds-motion-exit-sm": `${rn}ms`
  };
}
function Nm({
  selected: t = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: i = !1,
  onInviteEnd: s,
  inviteAllowed: d,
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const b = j(null), [f, g] = C(!0);
  G(() => {
    const $ = () => {
      const O = b.current?.closest(".mds-context-bar"), Q = O ? O.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      g((ae) => ae === Q >= 360 ? ae : Q >= 360);
    };
    return $(), window.addEventListener("resize", $), () => window.removeEventListener("resize", $);
  }, []);
  const [k, y] = C(!1), w = j(r);
  G(() => {
    const $ = w.current;
    if (w.current = r, !$ || r) return;
    y(!0);
    const O = window.setTimeout(() => y(!1), rn);
    return () => window.clearTimeout(O);
  }, [r]);
  const x = f && (r || k), [v, S] = C(!1), N = j(!1);
  G(() => {
    N.current = v;
  });
  const [B, A] = C(!1), [H, P] = C(i);
  H !== i && (P(i), i || A(!1));
  const T = j(!1), D = !i || B ? "idle" : v ? "playing" : "waiting", I = j([]), R = le(() => {
    I.current.forEach(($) => window.clearTimeout($)), I.current = [];
  }, []), W = le(
    ($) => {
      R();
      const O = b.current?.querySelector("svg");
      if (O)
        if ($)
          O.style.transition = "none", O.style.transform = "";
        else {
          const Q = getComputedStyle(O).transform;
          O.style.transition = "none", O.style.transform = Q === "none" ? "" : Q, O.getBoundingClientRect(), O.style.transition = `transform ${rn}ms var(--ds-motion-ease-move, ease)`, O.style.transform = "rotate(0deg)";
        }
      S(!1), N.current = !1, T.current = !1, A(!0), s?.($);
    },
    [R, s]
  );
  G(() => {
    if (!i) return;
    T.current = !0;
    let $ = 0;
    const O = () => ($ = window.setTimeout(() => {
      if (d && !d()) {
        I.current.push(O());
        return;
      }
      Q();
    }, $e.idle), $), Q = () => {
      S(!0), N.current = !0;
      const J = b.current?.querySelector("svg");
      J && (J.style.transition = `transform ${$e.ms}ms var(--ds-motion-ease-move, ease)`, J.style.transform = `rotate(${$e.turn}deg)`);
      const xe = $e.ms + $e["signal-extra"];
      I.current.push(window.setTimeout(() => W(!0), xe + 20));
    }, ae = () => {
      !T.current || N.current || (window.clearTimeout($), I.current.push(O()));
    }, re = () => {
      T.current && document.hidden && W(!1);
    };
    return I.current.push(O()), I.current.push(
      window.setTimeout(() => {
        T.current && !N.current && W(!1);
      }, $e["max-wait"])
    ), window.addEventListener("pointerdown", ae, !0), window.addEventListener("scroll", ae, !0), window.addEventListener("keydown", ae, !0), document.addEventListener("visibilitychange", re), () => {
      window.removeEventListener("pointerdown", ae, !0), window.removeEventListener("scroll", ae, !0), window.removeEventListener("keydown", ae, !0), document.removeEventListener("visibilitychange", re), R(), T.current = !1, N.current = !1;
    };
  }, [i]);
  const z = le(() => {
    N.current && W(!1), n?.();
  }, [W, n]), { isPressed: Y, pressProps: Z } = F({ onPress: z, onLongPress: a }), M = le(
    ($) => {
      $.key !== "Enter" && $.key !== " " || ($.preventDefault(), N.current && W(!1), n?.());
    },
    [W, n]
  ), V = o(t ? "sr.askUnread" : "sr.ask"), U = le(
    ($) => {
      b.current = $, typeof p == "function" ? p($) : p && (p.current = $);
    },
    [p]
  );
  return /* @__PURE__ */ e(
    "button",
    {
      ref: U,
      id: m,
      type: "button",
      className: ["mds-ask-button", l].filter(Boolean).join(" "),
      "aria-label": V,
      "data-ds-check": "ask-button",
      "data-pressed": Y ? "" : void 0,
      "data-ds-invite": D === "idle" ? void 0 : D,
      "data-ds-ask-labeled": x ? "" : void 0,
      "data-ds-ask-label-fold": k ? "true" : void 0,
      style: { ...cl(), ...h },
      onKeyDown: M,
      ...Z,
      ...u,
      children: /* @__PURE__ */ c("span", { className: "mds-ask-face", children: [
        /* @__PURE__ */ c("span", { className: "mds-ask-symbol", children: [
          /* @__PURE__ */ e(Zt, { size: 24 }),
          t ? /* @__PURE__ */ e("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
        ] }),
        x ? /* @__PURE__ */ e("span", { className: "mds-ask-label", children: o("ask.label") }) : null
      ] })
    }
  );
}
const Am = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "labeled",
  "labelFold",
  "inviteWaiting",
  "invitePlaying",
  "longPressRecording"
];
function Sm({
  value: t = 0,
  label: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const { isPressed: m, pressProps: h } = F({ onPress: a }), p = ln(t, ea.unread), u = n ?? (t > 0 ? o("sr.notificationsCount", { counted: p }) : o("sr.notifications")), b = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    t > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: d,
      id: i,
      style: s,
      type: "button",
      className: b,
      "aria-label": u,
      "data-ds-check": "notifications-button",
      ...l,
      ...h,
      children: [
        /* @__PURE__ */ e(vr, {}),
        t > 0 ? /* @__PURE__ */ e("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Pm = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
], ml = _e("size.bar-button");
function Cm({
  label: t,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: i,
  target: s = "sheet",
  appearance: d = "default",
  unread: l = !1,
  expanded: m,
  onPress: h,
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: y } = F({ onPress: h }), w = d === "bar", [x, v] = C(!1), S = j(null);
  Le(() => {
    if (!w) return;
    const H = S.current;
    if (!H) return;
    const P = document.createElement("span");
    P.className = "mds-project-switcher-measure mds-project-switcher-text", P.setAttribute("aria-hidden", "true");
    const T = document.createElement("span");
    T.className = "mds-project-switcher-name mds-type-label-strong", T.textContent = t;
    const D = document.createElement("span");
    D.className = "mds-project-switcher-role", D.textContent = n ?? "", P.append(T, D), H.appendChild(P);
    const I = P.offsetHeight > ml + 1;
    P.remove(), v((R) => R === I ? R : I);
  });
  const N = [
    "mds-project-switcher",
    w ? "mds-project-switcher--bar" : "",
    k ? "mds-project-switcher--pressed" : "",
    p
  ].filter(Boolean).join(" "), B = w ? !1 : s === "panel" ? !0 : !a, A = w ? l ? o("account.entryNameUnread", {
    name: o("account.entryName", { line1: t, line2: n ?? "" })
  }) : o("account.entryName", { line1: t, line2: n ?? "" }) : void 0;
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      id: u,
      style: b,
      type: "button",
      className: N,
      "data-ds-check": "project-switcher",
      "aria-label": A,
      "aria-haspopup": w || s === "panel" ? "dialog" : void 0,
      "aria-expanded": m,
      ...g,
      ...y,
      children: [
        w ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-tile", "aria-hidden": "true", "data-ds-check": "project-switcher-bar" }) : null,
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-mark", children: [
          /* @__PURE__ */ e(
            he,
            {
              size: "sm",
              variant: w ? "surface" : "canvas",
              value: t,
              src: r === "person" ? i : void 0
            }
          ),
          w && l ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-dot", "aria-hidden": "true", "data-ds-check": "project-switcher-bar-dot" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-text", ref: w ? S : void 0, children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-project-switcher-name",
                w ? "mds-type-label-strong" : "mds-type-body-strong"
              ].join(" "),
              children: t
            }
          ),
          n ? /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-project-switcher-role",
                w && x ? "mds-project-switcher-role--bar-compact" : ""
              ].filter(Boolean).join(" "),
              children: n
            }
          ) : null
        ] }),
        B ? /* @__PURE__ */ e($t, { className: "mds-project-switcher-caret" }) : null
      ]
    }
  );
}
const Bm = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret",
  "subjectPerson",
  "targetPanel",
  "barAppearance",
  "barUnread",
  "barNoPhoto",
  "barFont200"
], ul = _e("quality.search-debounce-ms"), hl = _e("motion.exit.ms");
function Hm({
  leading: t,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: i,
  search: s,
  query: d,
  results: l,
  recent: m,
  onRecentPress: h,
  onRecentRemove: p,
  searchState: u = "idle",
  applied: b,
  onClearApplied: f,
  onMore: g,
  className: k,
  id: y,
  style: w,
  ref: x,
  children: v,
  ...S
}) {
  const [N, B] = C(!1), [A, H] = C(""), [P, T] = C(null), D = j(null), I = j(null), R = j(null), W = j(null), z = j(null), Y = j(null), Z = j({ L: 0, R: 0 }), M = j(null), V = j(!0), U = ze(), [$, O] = C(!1);
  Le(() => {
    const X = I.current;
    if (!X || typeof ResizeObserver > "u") return;
    const ue = _e("size.row-text-min-width"), ye = () => O(X.getBoundingClientRect().width < ue);
    ye();
    const we = new ResizeObserver(ye);
    return we.observe(X), () => we.disconnect();
  }, [N, i]);
  const Q = le(
    (X) => {
      B(!1), T(null), H(""), Y.current !== null && clearTimeout(Y.current), X && s?.onCancel?.();
    },
    [s]
  ), ae = le(() => {
    M.current !== null && (window.clearTimeout(M.current), M.current = null), Q(V.current);
  }, [Q]), re = le(
    (X) => {
      if (!N) return;
      if (V.current = X, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        Q(X);
        return;
      }
      const { L: ye, R: we } = Z.current;
      T({ mode: "closing", L: ye, R: we }), M.current !== null && window.clearTimeout(M.current), M.current = window.setTimeout(ae, hl + 120);
    },
    [N, Q, ae]
  );
  G(
    () => () => {
      M.current !== null && window.clearTimeout(M.current);
    },
    []
  ), G(() => {
    if (!N) return;
    const X = (ue) => {
      ue.key === "Escape" && re(!0);
    };
    return window.addEventListener("keydown", X), () => window.removeEventListener("keydown", X);
  }, [N, re]);
  const J = () => {
    A && (Y.current !== null && clearTimeout(Y.current), s?.onQueryChange?.(A), s?.onSubmit?.(A));
  }, xe = () => {
    if (N) return;
    let X = 0, ue = 0;
    const ye = R.current?.getBoundingClientRect(), we = z.current;
    if (ye && we) {
      const Be = window.getComputedStyle(we), _t = we.getBoundingClientRect(), Dt = parseFloat(Be.paddingLeft) || 0, tt = parseFloat(Be.paddingRight) || 0;
      X = Math.max(0, ye.left - (_t.left + Dt)), ue = Math.max(0, _t.right - tt - ye.right);
    }
    Z.current = { L: X, R: ue }, H(d ?? ""), Ra(() => {
      B(!0), T({ mode: "from", L: X, R: ue });
    }), s?.onOpen?.(), D.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        T((Be) => Be && Be.mode === "from" ? { ...Be, mode: "open" } : Be);
      });
    });
  }, Se = (X) => {
    H(X), Y.current !== null && clearTimeout(Y.current), Y.current = setTimeout(() => s?.onQueryChange?.(X), ul);
  }, { isPressed: We, pressProps: Xe } = F({ onPress: xe }), { isPressed: Ee, pressProps: q } = F({ onPress: () => re(!0) }), { isPressed: oe, pressProps: ne } = F({ onPress: g }), { pressProps: L } = F({ onPress: () => re(!0) }), { isPressed: _, pressProps: K } = F({
    onPress: () => {
      H(""), Y.current !== null && clearTimeout(Y.current), s?.onQueryChange?.(""), D.current?.focus();
    }
  }), { pressProps: ee } = F({ onPress: () => s?.onQueryChange?.(A) }), { pressProps: se } = F({ onPress: () => f?.() }), be = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    N ? "mds-context-bar--searching" : "",
    k
  ].filter(Boolean).join(" "), fe = N && (u !== "idle" || !!l), Ae = N && !A && !!m?.length;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (X) => {
        z.current = X, typeof x == "function" ? x(X) : x && (x.current = X);
      },
      id: y,
      style: w,
      className: be,
      role: "banner",
      "aria-label": i,
      "data-ds-check": "context-bar",
      ...S,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-context-bar-start", "aria-hidden": N || void 0, children: t ?? v }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-center", children: [
          s ? /* @__PURE__ */ e(
            "h1",
            {
              className: [
                "mds-context-bar-h1",
                N ? "mds-context-bar-h1--searching" : ""
              ].filter(Boolean).join(" "),
              children: /* @__PURE__ */ c(
                "button",
                {
                  ref: R,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    $ ? "mds-context-bar-box--icon-hidden" : "",
                    We ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": i,
                  "aria-describedby": U,
                  "aria-hidden": N || void 0,
                  inert: N || void 0,
                  ...Xe,
                  children: [
                    $ ? null : /* @__PURE__ */ e(sa, { size: 20 }),
                    /* @__PURE__ */ e("span", { ref: I, className: "mds-context-bar-name", children: i }),
                    /* @__PURE__ */ e("span", { id: U, className: "mds-context-bar-hint", children: o("search.openHint", { screen: i }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ e("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ e("span", { ref: I, className: "mds-context-bar-name mds-context-bar-name--bare", children: i }) }),
          N ? /* @__PURE__ */ c(
            "div",
            {
              ref: W,
              role: "search",
              className: [
                "mds-context-bar-field",
                P?.mode === "open" ? "mds-context-bar-field--open" : "",
                P?.mode === "closing" ? "mds-context-bar-field--closing" : ""
              ].filter(Boolean).join(" "),
              style: P ? {
                /* K1.4: the from frame plants the box's own insets; the
                 * open frame eases the SAME property to the full row
                 * (the class carries the transition); closing eases it
                 * back to the insets. One property, three phases. */
                clipPath: P.mode === "open" ? "inset(0px 0px 0px 0px)" : `inset(0px ${Math.round(P.R)}px 0px ${Math.round(P.L)}px)`
              } : void 0,
              onTransitionEnd: (X) => {
                X.propertyName === "clip-path" && P?.mode === "closing" && ae();
              },
              children: [
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-back",
                      Ee ? "mds-context-bar-back--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": o("button.back"),
                    ...q,
                    children: /* @__PURE__ */ e(ct, {})
                  }
                ),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: D,
                    className: "mds-context-bar-input mds-type-body-strong",
                    type: "search",
                    enterKeyHint: "search",
                    placeholder: o("search.placeholder", { screen: i }),
                    value: A,
                    onChange: (X) => Se(X.target.value),
                    onKeyDown: (X) => {
                      X.key === "Enter" && J();
                    },
                    "aria-label": o("search.placeholder", { screen: i })
                  }
                ),
                A ? /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-clear",
                      _ ? "mds-context-bar-clear--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": o("sr.clearSearch"),
                    ...K,
                    children: /* @__PURE__ */ e(Oe, {})
                  }
                ) : null
              ]
            }
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-end", "aria-hidden": N || void 0, children: [
          n,
          a === "sub" && g ? /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                oe ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": o("sr.more"),
              ...ne,
              children: /* @__PURE__ */ e(Lt, {})
            }
          ) : null
        ] }),
        N ? /* @__PURE__ */ c("div", { className: "mds-context-bar-below", children: [
          /* @__PURE__ */ e("div", { className: "mds-context-bar-scrim", ...L }),
          Ae ? /* @__PURE__ */ e("div", { className: "mds-context-bar-recent", children: m.slice(0, 5).map((X) => /* @__PURE__ */ e(pl, { text: X, onPress: h, onRemove: p }, X)) }) : null,
          fe ? /* @__PURE__ */ c("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
            u === "loading" ? /* @__PURE__ */ e("p", { className: "mds-context-bar-state mds-type-caption", children: o("search.searching") }) : null,
            u === "empty" ? /* @__PURE__ */ c("div", { className: "mds-context-bar-state", children: [
              /* @__PURE__ */ e("p", { className: "mds-type-body", children: o("search.empty", { query: A, screen: i }) }),
              /* @__PURE__ */ e("p", { className: "mds-type-caption", children: o("search.emptyHint") })
            ] }) : null,
            u === "error" ? /* @__PURE__ */ c("div", { className: "mds-context-bar-state", children: [
              /* @__PURE__ */ e("p", { className: "mds-type-body", children: o("search.error") }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "mds-context-bar-retry",
                  ...ee,
                  children: o("button.retry")
                }
              )
            ] }) : null,
            l
          ] }) : null
        ] }) : b ? /* @__PURE__ */ c("div", { className: "mds-context-bar-applied", children: [
          /* @__PURE__ */ e("span", { className: "mds-context-bar-applied-text mds-type-caption", children: o("search.applied", { query: b }) }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-context-bar-applied-clear",
              "aria-label": o("sr.clearSearch"),
              ...se,
              children: /* @__PURE__ */ e(Oe, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function pl({
  text: t,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: i } = F({ onPress: () => n?.(t) }), { pressProps: s } = F({ onPress: () => a?.(t) });
  return /* @__PURE__ */ c("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ c("button", { type: "button", className: "mds-context-bar-recent-hit", ...i, children: [
      /* @__PURE__ */ e("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Bs, { size: 20 }) }),
      /* @__PURE__ */ e("span", { className: "mds-context-bar-recent-text", children: t })
    ] }),
    a ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "mds-context-bar-recent-remove",
        "aria-label": o("sr.clearSearch"),
        ...s,
        children: /* @__PURE__ */ e(Oe, { size: 20 })
      }
    ) : null
  ] });
}
const Mm = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function jm({
  label: t,
  selected: n = !1,
  leading: a,
  onPress: r,
  className: i,
  ref: s,
  ...d
}) {
  const { isPressed: l, pressProps: m } = F({ onPress: r }), h = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    l ? "mds-tab--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: s,
      type: "button",
      role: "tab",
      className: h,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      tabIndex: n ? 0 : -1,
      ...d,
      ...m,
      children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ e("span", { className: "mds-tab-label", children: t })
      ]
    }
  );
}
function Tm({
  children: t,
  value: n,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const m = Ia.toArray(t), h = m.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), p = n ?? 0;
  return /* @__PURE__ */ e(
    "div",
    {
      ref: d,
      id: i,
      style: s,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      "data-ds-check": "tab-bar",
      ...l,
      children: m.map((u, b) => {
        if (u && typeof u == "object" && "props" in u) {
          const f = u.props, g = h ? f.selected === !0 : b === p;
          return {
            ...u,
            props: { ...f, selected: g, onPress: () => {
              f.onPress?.(), a?.(b);
            } }
          };
        }
        return u;
      })
    }
  );
}
const Zm = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function $m({
  label: t,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const h = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: l, id: s, style: d, className: h, "data-ds-check": "page-header", ...m, children: [
    n,
    /* @__PURE__ */ e("h2", { className: "mds-page-header-title", children: t }),
    r ? /* @__PURE__ */ e("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const Lm = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], fl = {
  draft: o("saveState.draft"),
  sending: o("saveState.sending"),
  saved: o("saveState.saved"),
  failed: o("saveState.failed")
};
function Vm({
  saveState: t,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const d = ra(t === "sending"), l = [
    "mds-save-state",
    `mds-save-state--${t}`,
    t === "sending" && !d ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      className: l,
      role: t === "failed" ? "alert" : void 0,
      "aria-busy": t === "sending" || void 0,
      "data-ds-check": "save-state",
      ...s,
      children: [
        t === "draft" ? /* @__PURE__ */ e(ai, { size: 14 }) : t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ e(oa, { size: 14 }) }) : t === "failed" ? /* @__PURE__ */ e(hn, { size: 14 }) : null,
        /* @__PURE__ */ e("span", { className: "mds-save-state-text", children: fl[t] }),
        t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("sr.saveSaved") }) : null,
        t === "failed" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("sr.saveFailed") }) : null
      ]
    }
  );
}
const Im = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Rm({
  label: t,
  trailing: n,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const m = j(null), h = j(0), p = j(0), u = n ? 5e3 : 3e3;
  G(() => (h.current = u, p.current = Date.now(), m.current = window.setTimeout(() => a?.(), u), () => {
    m.current && window.clearTimeout(m.current), m.current = null;
  }), [t, u]);
  const b = () => {
    m.current && (window.clearTimeout(m.current), m.current = null, h.current -= Date.now() - p.current);
  }, f = () => {
    m.current || (p.current = Date.now(), m.current = window.setTimeout(() => a?.(), Math.max(0, h.current)));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: i,
      style: s,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: b,
      onBlur: f,
      "data-ds-check": "toast",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-toast-text", children: t }),
        n ? /* @__PURE__ */ e("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const _m = ["default", "withAction", "focusedPaused"];
function Dm({
  label: t,
  caption: n,
  value: a,
  direction: r,
  mark: i,
  draft: s = !1,
  time: d,
  onPress: l,
  onLongPress: m,
  state: h = "idle",
  disabled: p = !1,
  trailing: u,
  className: b,
  id: f,
  style: g,
  ref: k,
  ...y
}) {
  const { isPressed: w, pressProps: x } = F({ onPress: l, onLongPress: m, disabled: p });
  if (h === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: f, style: g, ref: k, children: [
      /* @__PURE__ */ e(he, { children: /* @__PURE__ */ e(E, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(E, { variant: "caption" }) })
    ] });
  const v = [
    "mds-movement-row",
    "mds-object-row",
    w ? "mds-object-row--pressed" : "",
    p ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    b
  ].filter(Boolean).join(" "), S = [
    o(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    t,
    n,
    a == null ? o("money.ariaMissing") : "",
    s ? o("state.draft") : d ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      id: f,
      style: g,
      type: "button",
      className: v,
      disabled: p,
      "aria-label": S,
      "data-ds-check": "movement-row",
      ...x,
      ...y,
      children: [
        /* @__PURE__ */ e(
          he,
          {
            value: i,
            children: i === void 0 ? r === "in" ? /* @__PURE__ */ e(zi, { size: 24 }) : /* @__PURE__ */ e(Ui, { size: 24 }) : null
          }
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(ie, { value: a, flow: r }) }),
          /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ e(ke, { tone: "waiting", label: o("state.draft") }) : u ?? d })
        ] })
      ]
    }
  );
}
const Em = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function Fm({
  from: t,
  to: n,
  caption: a,
  value: r,
  mark: i,
  time: s,
  onPress: d,
  onLongPress: l,
  state: m = "idle",
  disabled: h = !1,
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: y } = F({ onPress: d, onLongPress: l, disabled: h });
  if (m === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: u, style: b, ref: f, children: [
      /* @__PURE__ */ e(he, { children: /* @__PURE__ */ e(E, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(E, { variant: "caption" }) })
    ] });
  const w = [
    "mds-transfer-row",
    "mds-object-row",
    k ? "mds-object-row--pressed" : "",
    h ? "mds-object-row--disabled" : "",
    p
  ].filter(Boolean).join(" "), x = [
    o("sr.transferFrom", { from: t, to: n }),
    a,
    r == null ? o("money.ariaMissing") : "",
    s ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: u,
      style: b,
      className: w,
      disabled: h,
      "aria-label": x,
      "data-ds-check": "transfer-row",
      ...y,
      ...g,
      children: [
        /* @__PURE__ */ e(he, { value: i, children: i === void 0 ? /* @__PURE__ */ e(yi, { size: 24 }) : null }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            t,
            /* @__PURE__ */ e("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: o("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(ie, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const Om = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], gl = {
  cash: fi,
  bank: bi,
  wallet: vi
};
function qm({
  label: t,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: i = !1,
  onPress: s,
  state: d = "idle",
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const { hidden: b } = Ve(), f = d === "loading", g = gl[n], { isPressed: k, pressProps: y } = F({ onPress: s, disabled: f }), w = [
    t,
    o("fund.balanceWord"),
    i ? o("sr.fundHasDraft") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), x = [
    "mds-card-shell",
    "mds-fund-card",
    k ? "mds-card-shell--pressed" : "",
    f ? "mds-fund-card--loading" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
      type: "button",
      id: m,
      style: h,
      className: x,
      "aria-label": w,
      disabled: f,
      "data-ds-check": "fund-card",
      ...y,
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ e(he, { size: "sm", children: /* @__PURE__ */ e(g, { size: 16 }) }),
          /* @__PURE__ */ e("span", { className: "mds-fund-card-name mds-type-body-strong", children: t }),
          i ? /* @__PURE__ */ e("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-fund-card-balance", children: f ? /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ e(E, { variant: "hero" }),
          /* @__PURE__ */ e(E, { variant: "caption" })
        ] }) : b ? /* @__PURE__ */ e(ie, { value: a, size: "lg" }) : /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ e(ie, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ e("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const zm = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Fn(t) {
  if (t == null) return null;
  const n = String(t).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function bl({
  value: t,
  total: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const { hidden: m } = Ve(), h = m && a !== "loading", p = a === "loading", u = Fn(t), b = Fn(n), f = b !== null && b > 0 && u !== null && u >= 0, g = f ? Math.min(u, b) : 0, k = f ? b : 1, y = Math.round(g / k * 1e3) / 10, w = Math.max(k - g, 0), x = [
    "mds-payment-progress",
    h ? "mds-payment-progress--hidden" : "",
    p ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "payment-progress",
      ref: d,
      id: i,
      style: s,
      className: x,
      role: h || p ? void 0 : "progressbar",
      "aria-label": o("sr.debtProgress", {
        paid: Pe(t, { texts: de() }).aria,
        total: Pe(n, { texts: de() }).aria
      }),
      "aria-valuenow": h || p ? void 0 : y,
      "aria-valuemin": h || p ? void 0 : 0,
      "aria-valuemax": h || p ? void 0 : 100,
      "aria-busy": p || void 0,
      ...l,
      children: h ? /* @__PURE__ */ e("span", { className: "mds-payment-progress-hidden mds-type-caption", children: de().hidden }) : /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ e("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ e(
          "span",
          {
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${y}%` }
          }
        ) }),
        /* @__PURE__ */ c("span", { className: "mds-payment-progress-line", children: [
          o("payment.paid"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(ie, { value: g / 1e3 }) }),
          " · ",
          o("payment.remaining"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(ie, { value: w / 1e3 }) })
        ] })
      ] })
    }
  );
}
const Wm = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function Um({
  label: t,
  value: n,
  debt: a,
  caption: r,
  paid: i,
  total: s,
  tone: d,
  markTone: l,
  mark: m = !0,
  action: h,
  onPress: p,
  state: u = "idle",
  className: b,
  id: f,
  style: g,
  ref: k,
  ...y
}) {
  const { hidden: w } = Ve(), x = u === "loading", { isPressed: v, pressProps: S } = F({ onPress: p, disabled: x }), N = a === "owed-to-you" ? "forYou" : "againstYou";
  if (x)
    return /* @__PURE__ */ e("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: f, style: g, ref: k, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ e(he, { children: /* @__PURE__ */ e(E, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ e(E, { variant: "caption" }) })
    ] }) });
  const B = [
    t,
    Pe(n, { debt: N, texts: de() }).aria,
    r,
    i !== void 0 && s !== void 0 ? o("sr.debtProgress", {
      paid: Pe(i, { texts: de() }).aria,
      total: Pe(s, { texts: de() }).aria
    }) : "",
    d === "overdue" ? o("debt.overdue") : "",
    d === "done" ? o("debt.settled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), A = [
    "mds-card-shell",
    "mds-debt-card",
    v ? "mds-card-shell--pressed" : "",
    b
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      type: "button",
      id: f,
      style: g,
      className: A,
      "aria-label": B,
      "data-ds-check": "debt-card",
      ...S,
      ...y,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          m ? /* @__PURE__ */ e(he, { tone: l, value: t }) : null,
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(ie, { value: n, debt: N }) }),
            d === "overdue" ? /* @__PURE__ */ e(ke, { tone: "waiting", label: o("debt.overdue") }) : null,
            d === "done" ? /* @__PURE__ */ e(ke, { tone: "done", label: o("debt.settled") }) : null
          ] })
        ] }),
        !w && i !== void 0 && s !== void 0 && d !== "done" ? /* @__PURE__ */ e("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ e(bl, { value: i, total: s }) }) : null,
        d !== "done" && h ? /* @__PURE__ */ e("span", { className: "mds-debt-card-action", children: h }) : null
      ]
    }
  );
}
const Ym = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function On({
  label: t,
  counted: n,
  value: a,
  loading: r,
  compact: i,
  colRef: s
}) {
  return /* @__PURE__ */ c("span", { ref: s, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ e("span", { className: "mds-debt-summary-label mds-type-label", children: t }),
    r ? /* @__PURE__ */ e(E, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). */
      /* @__PURE__ */ e(ie, { value: a, size: i ? "md" : "lg" })
    ),
    r ? /* @__PURE__ */ e(E, { variant: "caption" }) : /* @__PURE__ */ e("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function Gm({
  forYou: t,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const m = a === "loading", [h, p] = C([!1, !1]), u = j([null, null]), b = j(null), f = j(""), g = j(0), k = j(() => {
  }), y = le(() => {
    const v = b.current;
    if (!v || m) return;
    const N = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(v.clientWidth)}`, B = N !== f.current;
    if (f.current = N, B) {
      g.current = 0, p([!1, !1]), g.current < 4 && (g.current += 1, requestAnimationFrame(() => k.current()));
      return;
    }
    let A = !1;
    const H = [!1, !1];
    u.current.forEach((P, T) => {
      P && P.getBoundingClientRect().width > v.clientWidth + 1 && (H[T] = !0, A = !0);
    }), p((P) => {
      const T = [P[0] || H[0], P[1] || H[1]];
      return T[0] === P[0] && T[1] === P[1] ? P : T;
    }), A && g.current < 4 ? (g.current += 1, requestAnimationFrame(() => k.current())) : g.current = 0;
  }, [m]);
  Le(() => {
    k.current = y;
  }, [y]), Le(() => {
    if (y(), typeof MutationObserver > "u") return;
    const v = new MutationObserver(() => k.current());
    return v.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => v.disconnect();
  }, [y]);
  const w = [
    o("debt.forYou"),
    Pe(t.value, { texts: de() }).aria,
    t.counted
  ].join(" "), x = [
    o("debt.againstYou"),
    Pe(n.value, { texts: de() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (v) => {
        b.current = v, typeof d == "function" ? d(v) : d && typeof d == "object" && (d.current = v);
      },
      id: i,
      style: s,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${w}. ${x}.`,
      "data-ds-check": "debt-summary",
      ...l,
      children: [
        /* @__PURE__ */ e(
          On,
          {
            label: o("debt.forYou"),
            counted: t.counted,
            value: t.value,
            loading: m,
            compact: h[0],
            colRef: (v) => {
              u.current[0] = v;
            }
          }
        ),
        /* @__PURE__ */ e(
          On,
          {
            label: o("debt.againstYou"),
            counted: n.counted,
            value: n.value,
            loading: m,
            compact: h[1],
            colRef: (v) => {
              u.current[1] = v;
            }
          }
        )
      ]
    }
  );
}
const Xm = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function kl(t) {
  return o(`badge.${t}`);
}
function Qm({
  label: t,
  caption: n,
  value: a,
  time: r,
  tone: i,
  badge: s,
  cancelled: d = !1,
  action: l,
  onPress: m,
  state: h = "idle",
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const k = h === "loading", y = k || d, { isPressed: w, pressProps: x } = F({ onPress: m, disabled: y });
  if (k)
    return /* @__PURE__ */ e("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: u, style: b, ref: f, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ e(he, { children: /* @__PURE__ */ e(E, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-order-card-head", children: /* @__PURE__ */ e(E, { variant: "caption" }) })
    ] }) });
  const v = [
    t,
    n,
    a != null ? Pe(a, { texts: de() }).aria : "",
    r,
    s ? s.props.label ?? "" : i ? kl(i) : "",
    d ? o("badge.cancelled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), S = [
    "mds-card-shell",
    "mds-order-card",
    w ? "mds-card-shell--pressed" : "",
    d ? "mds-order-card--cancelled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: u,
      style: b,
      className: S,
      "aria-label": v,
      "data-ds-check": "order-card",
      disabled: y || void 0,
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ e(he, { value: t }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-order-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(ie, { value: a }) }) : null
        ] }),
        r || i || s ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Vt, { size: 16 }) }) : null,
          /* @__PURE__ */ e("span", { children: r }),
          s ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: s }) : i ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ e(ke, { tone: i }) }) : null
        ] }) : null,
        !d && l ? /* @__PURE__ */ e("span", { className: "mds-order-card-action", children: l }) : null
      ]
    }
  );
}
const Km = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function vl(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function xl(t, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], i = n < 3 ? t - 1 : t;
  return (i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + r[n - 1] + a) % 7;
}
function Jm({
  items: t,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: i,
  header: s,
  state: d = "idle",
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const b = d === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      role: "radiogroup",
      className: ["mds-week-strip", s ? "mds-week-strip--manage" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...u,
      children: [
        s ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ c("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ e(
              ge,
              {
                label: o("manage.srPrevWeek"),
                onPress: s.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ e(ct, { size: 20 })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-month mds-type-label-strong",
                "aria-label": s.monthSr ?? s.monthLabel,
                onClick: s.onMonthPress,
                children: s.monthLabel
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-today mds-type-label-strong",
                disabled: s.isCurrentWeek,
                onClick: s.onToday,
                children: o("manage.today")
              }
            ),
            /* @__PURE__ */ e(
              ge,
              {
                label: o("manage.srNextWeek"),
                onPress: s.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ e(et, { size: 20 })
              }
            )
          ] })
        ) : null,
        t.map((f) => {
          const g = vl(f.date);
          if (!g) return null;
          const k = xl(g.y, g.m, g.d), y = n === f.date, w = a === f.date, x = f.items ?? 0, v = o(`day.${k}`) ?? String(k), S = o(`month.${g.m}`) ?? String(g.m), N = [
            `${v} ${g.d} ${S}`,
            w ? o("sr.weekStripToday") : "",
            x > 0 ? o("sr.weekStripItems", { counted: x }) : ""
          ].filter(Boolean).join(o("sr.listSeparator"));
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": y,
              "aria-label": N,
              className: [
                "mds-week-strip-day",
                y ? "mds-week-strip-day--selected" : "",
                w ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: b || void 0,
              onClick: () => i?.(f.date),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-week-strip-name mds-type-micro", children: v }),
                /* @__PURE__ */ e("span", { className: "mds-week-strip-mark", children: g.d }),
                !b && x > 0 ? /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: s ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" })
                ) : x <= 3 ? Array.from({ length: x }, (B, A) => /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" }, A)) : /* @__PURE__ */ e("span", { className: "mds-week-strip-count mds-type-micro", children: x }) }) : /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            f.date
          );
        })
      ]
    }
  );
}
const eu = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function yl(t) {
  const n = `badge.${t}`;
  return o(n);
}
const Qe = 64;
function wl(t) {
  return Ua({ h: t, m: 0 });
}
function tu({
  items: t,
  min: n = 8,
  max: a = 20,
  now: r,
  state: i = "idle",
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = i === "loading", u = Array.from({ length: Math.max(0, a - n) }, (k, y) => n + y), b = (k) => (k / 60 - n) * Qe;
  if (!p && t.length === 0)
    return /* @__PURE__ */ e(ht, { label: o("agenda.emptyDay") });
  const f = [...t].sort((k, y) => k.hour * 60 + (k.startMinutes ?? 0) - (y.hour * 60 + (y.startMinutes ?? 0))), g = [];
  return f.forEach((k, y) => {
    const w = k.hour * 60 + (k.startMinutes ?? 0), x = k.minutes ? w + k.minutes : w, v = g.find((S) => w < S.end && x > S.start);
    v ? (v.items.push(y), v.end = Math.max(v.end, x)) : g.push({ start: w, end: x, items: [y] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      className: ["mds-day-timeline", p ? "mds-day-timeline--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: u.map((k) => /* @__PURE__ */ e("div", { className: "mds-day-timeline-hour", children: wl(k) }, k)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": o("sr.timelineItems"),
            style: { height: u.length * Qe },
            children: p ? /* @__PURE__ */ e("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: Qe, insetInline: 0, height: Qe * 1.5 }, children: /* @__PURE__ */ e(E, { variant: "body" }) }) : /* @__PURE__ */ c(te, { children: [
              g.map((k) => {
                const y = 100 / k.items.length;
                return /* @__PURE__ */ e(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: b(k.start),
                      height: Math.max(k.end - k.start, 0) * (Qe / 60)
                    },
                    children: k.items.map((w, x) => {
                      const v = f[w], S = v.hour * 60 + (v.startMinutes ?? 0), N = v.minutes ? S + v.minutes : S, B = [
                        v.time,
                        v.label,
                        v.tone && v.tone !== "neutral" ? yl(v.tone) : ""
                      ].filter(Boolean).join(o("sr.listSeparator"));
                      return v.minutes ? /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": B,
                          className: [
                            "mds-day-timeline-block",
                            `mds-day-timeline-block--${v.tone ?? "neutral"}`
                          ].join(" "),
                          style: {
                            /* Inside the lane each block takes its horizontal
                               share and sits at ITS start (lane-relative top);
                               m24 passes because siblings in one horizontal
                               band are same-duration only when the app says so
                               — mixed heights here are the data, not the row. */
                            top: b(S) - b(k.start),
                            insetInlineStart: `${x * y}%`,
                            width: `calc(${y}% - ${x === 0 ? 0 : 4}px)`,
                            height: Math.max((N - S) * (Qe / 60), 32)
                          },
                          onClick: () => v.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: v.label }),
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-time", children: v.time })
                          ]
                        },
                        w
                      ) : /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": B,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: b(S) - b(k.start),
                            insetInlineStart: `${x * y}%`,
                            maxWidth: `${y}%`
                          },
                          onClick: () => v.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ c("span", { className: "mds-day-timeline-moment-chip", children: [
                              v.time ? `${v.time} · ` : "",
                              v.label
                            ] })
                          ]
                        },
                        w
                      );
                    })
                  },
                  k.start
                );
              }),
              r !== void 0 && r >= n * 60 && r <= a * 60 ? /* @__PURE__ */ e("div", { className: "mds-day-timeline-now", style: { top: b(r) }, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-day-timeline-now-dot" }) }) : null
            ] })
          }
        )
      ]
    }
  );
}
const nu = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function au({
  items: t,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: i,
  mark: s = !0,
  state: d = "idle",
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const b = d === "loading", f = t.filter((x) => x.rows.length > 0), g = j(null), [k, y] = C(!1);
  Le(() => {
    const x = g.current;
    if (!x) return;
    const v = () => {
      const N = x.scrollHeight > x.clientHeight + 1;
      y((B) => B === N ? B : N);
    };
    if (v(), typeof ResizeObserver > "u") return;
    const S = new ResizeObserver(v);
    return S.observe(x), Array.from(x.children).forEach((N) => S.observe(N)), () => S.disconnect();
  }, [f.length, b]), G(() => {
    if (!r || !g.current) return;
    const x = g.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    x instanceof HTMLElement && (g.current.scrollTop = x.offsetTop);
  }, [r]);
  const w = () => {
    !i || !g.current || g.current.scrollTop < g.current.clientHeight && i();
  };
  return b ? /* @__PURE__ */ e("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: m, style: h, ref: p, ...u, children: [0, 1].map((x) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(E, { variant: "caption" }) }),
    /* @__PURE__ */ c(ve, { children: [
      /* @__PURE__ */ e(Fe, { label: "…", leading: /* @__PURE__ */ e(E, { variant: "mark" }), value: /* @__PURE__ */ e(E, { variant: "caption" }) }),
      /* @__PURE__ */ e(Fe, { label: "…", leading: /* @__PURE__ */ e(E, { variant: "mark" }), value: /* @__PURE__ */ e(E, { variant: "caption" }) })
    ] })
  ] }, x)) }) : f.length === 0 ? /* @__PURE__ */ e(ht, { label: o("agenda.emptyAll") }) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...u,
      children: [
        a,
        /* @__PURE__ */ e(
          "div",
          {
            className: ["mds-agenda-list-scroll", k ? "mds-agenda-list-scroll--scrolls" : ""].filter(Boolean).join(" "),
            ref: g,
            onScroll: w,
            children: f.map((x) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": x.label, children: [
              /* @__PURE__ */ c("h4", { className: "mds-agenda-list-heading", children: [
                /* @__PURE__ */ e("span", { children: x.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count", children: [
                  o("sr.listSeparator"),
                  x.rows.length
                ] })
              ] }),
              /* @__PURE__ */ e(ve, { children: x.rows.map((v) => /* @__PURE__ */ e(
                Fe,
                {
                  label: v.label,
                  caption: v.caption,
                  value: /* @__PURE__ */ e("bdi", { dir: "ltr", children: v.time }),
                  trailing: v.badge ?? (v.tone ? /* @__PURE__ */ e(ke, { tone: v.tone }) : void 0),
                  onPress: v.onPress,
                  leading: s === !1 ? !1 : v.label
                },
                `${v.label}-${v.time}`
              )) })
            ] }, x.label))
          }
        )
      ]
    }
  );
}
const ru = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function iu({
  items: t,
  value: n,
  step: a,
  onChange: r,
  state: i = "idle",
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = i === "loading", u = t.some((b) => b.slots.length > 0);
  return !p && !u ? /* @__PURE__ */ e(ht, { label: o("slot.empty") }) : /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      className: ["mds-slot-picker", s].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...h,
      children: t.map((b) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ e("p", { className: "mds-slot-picker-group-label", children: b.label }),
        p ? /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (f, g) => /* @__PURE__ */ e(E, { variant: "caption" }, g)) }) : /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": b.label, children: b.slots.map((f) => {
          const g = b.disabled?.includes(f) ?? !1, k = n === f;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": k,
              "aria-label": g ? `${f} ${o("sr.slotUnavailable")}` : f,
              disabled: g,
              className: ["mds-slot-picker-slot", k ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(f),
              children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: f })
            },
            f
          );
        }) })
      ] }, b.label))
    }
  );
}
const su = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function Nl({
  items: t,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  const l = Math.max(0, Math.min(n, t.length - 1)), m = t[l]?.label ?? "", h = [
    o("sr.statusTrackStages"),
    o("sr.statusTrackStep", { n: l + 1, m: t.length }),
    m
  ].join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      role: "group",
      "aria-label": h,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      ...d,
      children: /* @__PURE__ */ e("div", { className: "mds-status-track-row", "aria-hidden": "true", children: t.map((p, u) => {
        const b = u === l ? "current" : u < l ? "done" : "", f = u === l && p.tone === "problem";
        return /* @__PURE__ */ c(
          "div",
          {
            className: [
              "mds-status-track-step",
              b ? `mds-status-track-step--${b}` : "",
              f ? "mds-status-track-step--problem" : ""
            ].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-status-track-dot-row", children: /* @__PURE__ */ e("span", { className: "mds-status-track-dot" }) }),
              /* @__PURE__ */ e("span", { className: "mds-status-track-label mds-type-micro", children: p.label })
            ]
          },
          `${p.label}-${u}`
        );
      }) })
    }
  );
}
const ou = ["early", "mid", "last", "problem"];
function Al(t) {
  const n = `badge.${t}`;
  return o(n);
}
function du({
  label: t,
  caption: n,
  time: a,
  tone: r,
  badge: i,
  driver: s,
  action: d,
  onPress: l,
  state: m = "idle",
  className: h,
  id: p,
  style: u,
  ref: b,
  ...f
}) {
  const g = m === "loading", { isPressed: k, pressProps: y } = F({ onPress: l, disabled: g });
  if (g)
    return /* @__PURE__ */ e("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: p, style: u, ref: b, children: /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ e(he, { children: /* @__PURE__ */ e(E, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "caption" })
      ] })
    ] }) });
  const w = [
    `${o("delivery.to")} ${t}`,
    n,
    a,
    i ? i.props.label ?? "" : "",
    r && r !== "neutral" ? Al(r) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: b,
      type: "button",
      id: p,
      style: u,
      className: [
        "mds-card-shell",
        "mds-delivery-request-card",
        k ? "mds-card-shell--pressed" : "",
        h
      ].filter(Boolean).join(" "),
      "aria-label": w,
      "data-ds-check": "delivery-request-card",
      ...y,
      ...f,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
          s ? /* @__PURE__ */ e(he, { value: s }) : /* @__PURE__ */ e(he, { children: /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ e(gr, { size: 24 }) }) }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: `${o("delivery.to")} ${t}` }),
            n ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          i || (r ? /* @__PURE__ */ e(ke, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Vt, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: a })
        ] }) : null,
        d ? /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-action", children: d }) : null
      ]
    }
  );
}
const lu = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function cu({
  label: t,
  caption: n,
  value: a,
  inList: r = !0,
  result: i,
  accept: s,
  reject: d,
  state: l = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const f = l === "rejected", g = l === "accepting", k = l === "loading", y = [
    o("quote.offerFrom", { label: t }),
    o("quote.approved"),
    Pe(a, { texts: de() }).aria,
    o("quote.resultSentence"),
    f ? o("quote.rejected") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      role: "group",
      "aria-label": y,
      className: [
        "mds-card-shell",
        "mds-quote-card",
        f ? "mds-quote-card--rejected" : "",
        k ? "mds-quote-card--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "quote-card",
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ e(he, { tone: "done", value: t }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-quote-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            f ? /* @__PURE__ */ e(ke, { tone: "neutral", label: o("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ e(ie, { value: a, size: "lg" }),
          /* @__PURE__ */ e("span", { className: "mds-quote-card-result mds-type-caption", children: i ?? o("quote.resultSentence") })
        ] }),
        r && !f ? /* @__PURE__ */ c("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ e("span", { "aria-hidden": g || void 0, className: g ? "mds-quote-card--await" : "", children: s }),
          d
        ] }) : null
      ]
    }
  );
}
const mu = ["inList", "inSheet", "accepting", "rejected"];
function Sl({ className: t, ...n }) {
  return /* @__PURE__ */ e(
    Nl,
    {
      className: ["mds-job-track", t].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const uu = ["running", "problem"];
function hu({
  label: t,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: i,
  result: s,
  decided: d,
  state: l = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const f = l === "loading", g = t ?? o("issue.title"), k = [
    g,
    ...n.map((y) => `${y.key}: ${y.value}`),
    a === "driver" ? o("issue.awaitingOwner") : ""
  ].join(o("sr.listSeparator") + " ");
  return /* @__PURE__ */ e(
    ve,
    {
      ref: u,
      id: h,
      style: p,
      role: "group",
      "aria-label": k,
      className: ["mds-issue-proposal-card", f ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...b,
      children: f ? /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(E, { variant: "body" }) }),
        /* @__PURE__ */ c(lt, { children: [
          /* @__PURE__ */ e(E, { variant: "body" }),
          /* @__PURE__ */ e(E, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Si, { size: 20 }) }),
          /* @__PURE__ */ e("span", { children: g })
        ] }),
        /* @__PURE__ */ e(lt, { children: /* @__PURE__ */ e("dl", { className: "mds-issue-proposal-card-list", children: n.map((y) => /* @__PURE__ */ c("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ e("dt", { className: "mds-type-caption", children: y.key }),
          /* @__PURE__ */ e("dd", { className: "mds-type-body", children: y.value })
        ] }, y.key)) }) }),
        a === "owner" ? d !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: d }) : /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            i
          ] }),
          s ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: s }) : null
        ] }) : /* @__PURE__ */ e(ke, { tone: "waiting", label: o("issue.awaitingOwner") })
      ] })
    }
  );
}
const pu = ["owner", "driver", "decided", "loading"];
function vt(t) {
  return `+962${t.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function qn(t, n) {
  const a = `https://wa.me/${t.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function $a({
  value: t,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: i = !1,
  showNumber: s = !1,
  message: d,
  whatsAppLabel: l,
  channels: m = "both",
  canCall: h = !0,
  placement: p = "inline",
  primaryChannel: u,
  status: b,
  disabled: f = !1,
  numberLine: g = "top",
  onBeforeOpen: k,
  className: y,
  id: w,
  style: x,
  ref: v,
  ...S
}) {
  const N = vt(t), [B, A] = C(!1), [H, P] = C(!1), [T, D] = C(null), [I, R] = C(null), [W, z] = C(!1), Y = async () => {
    try {
      await navigator.clipboard.writeText(t.replace(/[^\d]/g, ""));
    } catch {
    }
    A(!0), window.setTimeout(() => A(!1), 2e3);
  };
  if (i)
    return /* @__PURE__ */ c(
      "div",
      {
        ref: v,
        id: w,
        style: x,
        className: ["mds-contact-bar", "mds-contact-bar--locked", y].filter(Boolean).join(" "),
        "data-ds-check": "contact-bar",
        "aria-label": o("contact.marketNote"),
        ...S,
        children: [
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
            /* @__PURE__ */ e("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
          ] }),
          r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null
        ]
      }
    );
  const Z = I ? vt(I) : N, M = T !== null, V = W ? { text: o("contact.numberError"), icon: null } : b ?? null, U = (Q) => (ae) => {
    !k || I || (ae.preventDefault(), D(Q), z(!1), k().then((re) => {
      R(re), D(null);
      const J = Q === "call" ? `tel:${vt(re)}` : qn(vt(re), d);
      window.open(J, Q === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      D(null), z(!0);
    }));
  }, $ = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        u === "call" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: h ? `tel:${Z}` : void 0,
      role: h ? void 0 : "button",
      onClick: h ? U("call") : (Q) => {
        Q.preventDefault(), P(!0);
      },
      "aria-disabled": f || M ? "true" : void 0,
      "aria-busy": T === "call" ? "true" : void 0,
      "aria-label": o("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Gi, { size: 20 }) }),
        o("contact.call")
      ]
    }
  ), O = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        u === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: qn(Z, d),
      target: "_blank",
      rel: "noreferrer",
      onClick: U("whatsapp"),
      "aria-disabled": f || M ? "true" : void 0,
      "aria-busy": T === "whatsapp" ? "true" : void 0,
      "aria-label": o("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Qi, { size: 20 }) }),
        l || o("contact.whatsapp")
      ]
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: v,
      id: w,
      style: x,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        m === "call" ? "mds-contact-bar--call-only" : "",
        p === "sticky" ? "mds-contact-bar--sticky" : "",
        y
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...S,
      children: [
        V ? (
          /* 2.1.7: the status line above the buttons — icon 16
              text-secondary, 4, caption ≤2 lines, then space-8. The
              fetch-error sentence replaces the app's line (the buttons
              returned, the reason rides the same line). */
          /* @__PURE__ */ c("p", { className: "mds-contact-bar-status", children: [
            V.icon ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: V.icon }) : null,
            /* @__PURE__ */ e("span", { className: "mds-type-caption", children: V.text })
          ] })
        ) : null,
        s && g === "top" ? /* @__PURE__ */ c("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ e("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: t }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: Y,
              "aria-label": o("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: B ? /* @__PURE__ */ e(Ze, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ e(wn, { size: 20, "aria-hidden": "true" })
            }
          ),
          B ? /* @__PURE__ */ e("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: o("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ e("div", { className: "mds-contact-bar-row", children: m === "call" ? $ : u === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ c(te, { children: [
            O,
            $
          ] })
        ) : u === "call" ? /* @__PURE__ */ c(te, { children: [
          $,
          O
        ] }) : l ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ c(te, { children: [
            O,
            $
          ] })
        ) : /* @__PURE__ */ c(te, { children: [
          $,
          O
        ] }) }),
        s && g === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ e("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: I ?? t }),
            /* @__PURE__ */ c(
              ce,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": o("contact.copyNumber", { name: n }),
                onPress: Y,
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: B ? /* @__PURE__ */ e(Ze, { size: 16 }) : /* @__PURE__ */ e(wn, { size: 16 }) }),
                  o("contact.copyNumberAction")
                ]
              }
            ),
            B ? /* @__PURE__ */ e("span", { role: "status", className: "mds-visually-hidden", children: o("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null,
        H ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ c(
            me,
            {
              label: o("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => P(!1),
              children: [
                /* @__PURE__ */ e("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: t }),
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: o("contact.cannotCallHere") }),
                /* @__PURE__ */ c("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ e(
                    ce,
                    {
                      variant: "primary",
                      onPress: Y,
                      children: o(B ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ e(
                    ce,
                    {
                      variant: "secondary",
                      onPress: () => P(!1),
                      children: o("contact.closeSheet")
                    }
                  )
                ] })
              ]
            }
          )
        ) : null
      ]
    }
  );
}
const fu = ["plain", "market", "driver", "locked"];
function gu({
  mode: t,
  value: n,
  onChange: a,
  error: r,
  readOnly: i = !1,
  density: s = "regular",
  action: d,
  state: l = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const f = l === "loading", g = !!n, k = [
    o("evidence.title"),
    t === "photo" ? o(g ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    t === "code" ? o(n ? "evidence.entered" : "evidence.codeLabel") : "",
    t === "owner" ? o("evidence.ownerSentence") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      role: "group",
      "aria-label": k,
      className: [
        "mds-evidence-slot",
        s === "large" ? "mds-evidence-slot--large" : "",
        f ? "mds-evidence-slot--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...b,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-evidence-slot-title", children: o("evidence.title") }),
        f ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ e(E, { variant: "body" }) }) : t === "photo" ? g ? /* @__PURE__ */ c("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ e("img", { className: "mds-media-fill", src: n, alt: o("evidence.photoTaken") }),
          i ? null : /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": o("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ e(Lt, { size: 20 })
            }
          )
        ] }) : i ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: o("evidence.photoMissing") }) }) : /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": o("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(gn, { size: 24 }) }),
              /* @__PURE__ */ e("span", { children: o("evidence.takePhoto") })
            ]
          }
        ) : t === "code" ? i ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? o("evidence.entered") : "—" }) : /* @__PURE__ */ e(
          dt,
          {
            label: o("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (y) => a?.(y)
          }
        ) : /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ e("span", { className: "mds-evidence-slot-owner mds-type-body", children: o("evidence.ownerSentence") }),
          !i && d ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-action", children: d }) : null
        ] })
      ]
    }
  );
}
const bu = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function zn({
  label: t,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  const l = !!(n && n.trim()), m = l ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-location-slot", a].filter(Boolean).join(" "),
      "data-ds-check": "location-slot",
      ...d,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Ji, { size: 20 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-location-slot-key mds-type-label", children: t }),
          /* @__PURE__ */ e("span", { className: "mds-location-slot-address", children: l ? n : "—" })
        ] }),
        m ? /* @__PURE__ */ c(
          "a",
          {
            className: "mds-location-slot-link",
            href: m,
            target: "_blank",
            rel: "noreferrer",
            "aria-label": o("sr.openMaps"),
            children: [
              o("location.openMaps"),
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(et, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const ku = ["origin", "destination", "empty"];
function vu({
  label: t,
  origin: n,
  destination: a,
  owner: r,
  phone: i,
  items: s,
  value: d,
  stage: l = "active",
  evidence: m = !1,
  action: h,
  quote: p,
  proposal: u,
  state: b = "idle",
  className: f,
  id: g,
  style: k,
  ref: y,
  ...w
}) {
  return b === "loading" ? /* @__PURE__ */ c("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: g, style: k, ref: y, ...w, children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(E, { variant: "body" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(E, { variant: "caption" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(E, { variant: "body" }) })
  ] }) : /* @__PURE__ */ c(
    "div",
    {
      ref: y,
      id: g,
      style: k,
      className: ["mds-driver-job", f].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...w,
      children: [
        /* @__PURE__ */ e("h3", { className: "mds-driver-job-title", children: `${o("delivery.to")} ${t}` }),
        /* @__PURE__ */ e(zn, { label: o("delivery.fromWord"), value: n }),
        /* @__PURE__ */ e(zn, { label: o("delivery.to"), value: a }),
        /* @__PURE__ */ e($a, { value: i, label: r, density: "large" }),
        /* @__PURE__ */ e(Sl, { items: s, value: d }),
        l === "awaiting-owner" && u ? /* @__PURE__ */ e("div", { className: "mds-driver-job-action", children: u }) : /* @__PURE__ */ c("div", { className: "mds-driver-job-action", children: [
          l === "quoting" ? p : null,
          l === "active" && m ? m : null,
          h
        ] })
      ]
    }
  );
}
const xu = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], Pl = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, Cl = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function yu({
  tone: t,
  caption: n,
  children: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const m = o(Pl[t]), h = a ?? (t === "waiting" ? o("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: i,
      style: s,
      role: "group",
      "aria-label": [m, h ?? "", t === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...l,
      children: [
        /* @__PURE__ */ e(ke, { tone: Cl[t], label: m }),
        h ? /* @__PURE__ */ e("p", { className: "mds-driver-approval-sentence mds-type-body", children: h }) : null,
        t === "rejected" ? /* @__PURE__ */ e(lt, { children: /* @__PURE__ */ e("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const wu = ["waiting", "approved", "rejected"];
function Nu({
  label: t,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: i,
  image: s,
  unavailable: d = !1,
  locked: l = !1,
  onPress: m,
  state: h = "idle",
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const k = h === "loading", { isPressed: y, pressProps: w } = F({ onPress: m, disabled: k });
  if (k)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: u, style: b, children: [
      /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ e(E, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "caption" })
      ] })
    ] });
  const x = [
    t,
    d ? o("listing.unavailable") : l ? "" : n !== void 0 ? Pe(n, { texts: de() }).aria : "",
    d || l || n !== void 0 ? `${a ?? ""}` : "",
    i ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: u,
      style: b,
      className: [
        "mds-listing-card",
        y ? "mds-listing-card--pressed" : "",
        p
      ].filter(Boolean).join(" "),
      "aria-label": x,
      "data-ds-check": "listing-card",
      ...w,
      ...g,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: s ? /* @__PURE__ */ e(
          "img",
          {
            className: [
              "mds-media-fill",
              /* small-image heuristic is the app's */
              ""
            ].filter(Boolean).join(" "),
            src: s,
            alt: "",
            "aria-hidden": "true",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ e(gn, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-listing-card-title", children: t }),
          d ? /* @__PURE__ */ e(ke, { tone: "neutral", label: o("listing.unavailable") }) : l ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: o("listing.from") }) : null,
            /* @__PURE__ */ e(na, { hidden: !1, children: /* @__PURE__ */ e(ie, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: o("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          i ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ e(he, { value: i, size: "sm" }),
            /* @__PURE__ */ e("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: i })
          ] }) : null
        ] })
      ]
    }
  );
}
const Au = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], je = 1, Gt = 4, xt = 1.5, Bl = 2, Hl = 8, yt = (t, n, a) => Math.min(a, Math.max(n, t));
function Su({
  items: t,
  value: n,
  onChange: a,
  mode: r = "inline",
  onDismiss: i,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = j(null), u = Math.max(0, Math.min(n ?? 0, t.length - 1)), b = t.length <= 1, f = j(!1);
  G(() => {
    const y = p.current;
    if (!y) return;
    const w = y.children[u];
    if (w && typeof y.scrollTo == "function") {
      f.current = !0;
      const x = y.children[0].offsetLeft;
      y.scrollTo({ left: w.offsetLeft - x, behavior: "smooth" }), window.setTimeout(() => {
        f.current = !1;
      }, 420);
    }
  }, [u]);
  const g = () => {
    const y = p.current;
    if (!y || !a || f.current) return;
    const w = Math.round(Math.abs(y.scrollLeft) / Math.max(y.clientWidth, 1));
    w !== u && w >= 0 && w < t.length && a(w);
  }, k = (y) => {
    const w = t.length, x = ((u + y) % w + w) % w;
    a?.(x);
  };
  return r === "viewer" ? /* @__PURE__ */ e(
    Ml,
    {
      items: t,
      current: u,
      onChange: a,
      onDismiss: i,
      className: s,
      id: d,
      style: l,
      ref: m,
      ...h
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      role: "region",
      "aria-roledescription": o("sr.galleryRegion"),
      className: ["mds-gallery", b ? "mds-gallery--single" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-strip", ref: p, onScroll: b ? void 0 : g, children: t.map((y, w) => /* @__PURE__ */ e(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": o("gallery.imageOf", { current: w + 1, total: t.length }) + (y.caption ? `${o("sr.listSeparator")}${y.caption}` : ""),
            children: /* @__PURE__ */ e("img", { className: "mds-gallery-photo", src: y.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${y.value}-${w}`
        )) }),
        b ? null : /* @__PURE__ */ c(te, { children: [
          /* @__PURE__ */ e("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: t.map((y, w) => /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-gallery-dot", w === u ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${y.value}-dot-${w}`
          )) }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => k(-1), children: o("gallery.prev") }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => k(1), children: o("gallery.next") })
        ] })
      ]
    }
  );
}
function Ml({
  items: t,
  current: n,
  onChange: a,
  onDismiss: r,
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const [h, p] = C(je), [u, b] = C({ x: 0, y: 0 }), [f, g] = C("loading"), [k, y] = C(0), [w, x] = C(!1), v = j(null), S = j(null), N = j(/* @__PURE__ */ new Map()), B = j(0), A = j(je), H = j(0), P = j(null);
  G(() => (S.current = document.activeElement, v.current?.focus(), () => {
    const M = S.current;
    M instanceof HTMLElement && M.focus();
  }), []);
  const T = (M) => {
    if (h !== je) return;
    const V = n + M;
    V >= 0 && V < t.length && (a?.(V), g("loading"));
  }, D = (M) => {
    p((V) => {
      const U = yt(V * M, je, Gt);
      return U === je && b({ x: 0, y: 0 }), U;
    });
  }, I = () => {
    w || (x(!0), window.setTimeout(() => r?.(), 200));
  };
  G(() => {
    const M = (V) => {
      V.key === "Escape" ? (V.stopPropagation(), I()) : V.key === "+" || V.key === "=" ? D(xt) : V.key === "-" ? D(1 / xt) : V.key === "ArrowLeft" ? T(1) : V.key === "ArrowRight" && T(-1);
    };
    return window.addEventListener("keydown", M), () => window.removeEventListener("keydown", M);
  }, [h, n]);
  const R = (M) => {
    if (N.current.set(M.pointerId, { x: M.clientX, y: M.clientY }), N.current.size === 2) {
      const [V, U] = Array.from(N.current.values());
      B.current = Math.hypot(V.x - U.x, V.y - U.y), A.current = h, P.current = null;
    } else
      P.current = { x: M.clientX, y: M.clientY, zoom: h, pan: u, t: performance.now() };
  }, W = (M) => {
    if (!N.current.has(M.pointerId)) return;
    if (N.current.set(M.pointerId, { x: M.clientX, y: M.clientY }), N.current.size >= 2 && B.current > Hl) {
      const [O, Q] = Array.from(N.current.values()), ae = Math.hypot(O.x - Q.x, O.y - Q.y);
      p(yt(A.current * ae / B.current, je, Gt));
      return;
    }
    const V = P.current;
    if (!V) return;
    const U = M.clientX - V.x, $ = M.clientY - V.y;
    if (V.zoom > je) {
      const O = (V.zoom - 1) * 160, Q = (V.zoom - 1) * 120;
      b({ x: yt(V.pan.x + U, -O, O), y: yt(V.pan.y + $, -Q, Q) });
      return;
    }
    Math.abs($) > Math.abs(U) && y(Math.max(0, $));
  }, z = (M) => {
    const V = N.current.delete(M.pointerId);
    if (N.current.size > 0) return;
    const U = P.current;
    if (P.current = null, !V || !U) return;
    const $ = M.clientX - U.x, O = M.clientY - U.y;
    if (U.zoom > je) return;
    if (Math.abs(O) > Math.abs($)) {
      const ae = Math.max(1, performance.now() - U.t), re = O > 0 && O / ae >= 0.6;
      O > 0 && (O > 234 || re) && I(), y(0);
      return;
    }
    if (Math.abs($) > 40) {
      T($ > 0 ? 1 : -1);
      return;
    }
    const Q = performance.now();
    if (Q - H.current < 300) {
      const ae = h === je ? Bl : je;
      p(ae), b(ae === je ? { x: 0, y: 0 } : u), H.current = 0;
    } else
      H.current = Q;
  }, Y = t[n], Z = k > 0 ? `translateY(${k}px)` : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: d,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": o("editor.photos"),
      className: [
        "mds-gallery-viewer",
        w ? "mds-gallery-viewer--closing" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(k / 600, 0.8) } }),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: Z },
            onPointerDown: R,
            onPointerMove: W,
            onPointerUp: z,
            onPointerCancel: z,
            children: [
              f === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ e(pn, { size: 24 }),
                /* @__PURE__ */ e("span", { className: "mds-type-caption", children: o("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ e(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: Y?.value,
                  alt: o("gallery.imageOf", { current: n + 1, total: t.length }) + (Y?.caption ? `${o("sr.listSeparator")}${Y.caption}` : ""),
                  style: { transform: `translate(${u.x}px, ${u.y}px) scale(${h})` },
                  onLoad: () => g("loaded"),
                  onError: () => g("failed")
                }
              ),
              f === "loading" ? /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ e("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${t.length}` }),
          /* @__PURE__ */ e(ge, { label: o("gallery.close"), onPress: I, className: "mds-gallery-viewer-close", ref: v, children: /* @__PURE__ */ e(un, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ e(
            ge,
            {
              label: o("gallery.zoomOut"),
              disabled: h <= je,
              onPress: () => D(1 / xt),
              children: /* @__PURE__ */ e(os, { size: 24 })
            }
          ),
          /* @__PURE__ */ e(
            ge,
            {
              label: o("gallery.zoomIn"),
              disabled: h >= Gt,
              onPress: () => D(xt),
              children: /* @__PURE__ */ e(is, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const Pu = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function Cu({
  items: t,
  locked: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  return n ? /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      "aria-label": o("tier.tableName"),
      className: ["mds-price-tier-table-locked", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...d,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "table",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-price-tier-table", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...d,
      children: [
        /* @__PURE__ */ e("caption", { children: o("tier.tableName") }),
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ c("tr", { children: [
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.from") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.to") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.pricePerUnit") })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: t.map((l, m) => {
          const h = m === t.length - 1;
          return /* @__PURE__ */ c("tr", { children: [
            /* @__PURE__ */ e("td", { children: l.from }),
            /* @__PURE__ */ e("td", { children: h || l.to === void 0 ? o("tier.andAbove") : l.to }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(ie, { value: l.price }) })
          ] }, `${l.from}-${m}`);
        }) })
      ]
    }
  );
}
const Bu = ["plain", "locked"];
function Wn(t) {
  return t === 1 ? o("supplier.oneOffer") : t === 2 ? o("supplier.twoOffers") : t >= 3 && t <= 10 ? o("supplier.offers", { n: t }) : o("supplier.offersMany", { n: t });
}
function Hu({
  label: t,
  caption: n,
  items: a,
  approved: r = !1,
  state: i = "idle",
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  const p = i === "loading", u = [
    t,
    r ? o("quote.approved") : "",
    n ?? "",
    a !== void 0 ? Wn(a) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: d,
      style: l,
      "aria-label": u,
      className: ["mds-supplier-header", p ? "mds-supplier-header--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...h,
      children: p ? /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ e(he, { children: /* @__PURE__ */ e(E, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e(E, { variant: "body" }),
          /* @__PURE__ */ e(E, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ e(he, { value: t, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e("h1", { className: "mds-supplier-header-name", children: t }),
          n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? Wn(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `) }) : null
        ] })
      ] })
    }
  );
}
const Mu = ["plain", "approved", "loading"];
function ju({
  items: t,
  value: n,
  caption: a,
  onDismiss: r,
  onChange: i,
  save: s,
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const [u, b] = C(n ?? -1), [f, g] = C(a ?? ""), [k, y] = C(!1), w = () => {
    if (u < 0) {
      y(!0);
      return;
    }
    i?.(u, f);
  };
  return /* @__PURE__ */ e(
    me,
    {
      label: o("report.title"),
      onDismiss: r,
      className: d,
      id: l,
      style: m,
      ref: h,
      "data-ds-check": "report-sheet",
      ...p,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": o("report.title"),
            children: t.map((x, v) => /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": u === v,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  b(v), y(!1);
                },
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-label mds-type-body", children: x }),
                  u === v ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Ze, { size: 20 }) }) : null
                ]
              },
              x
            ))
          }
        ),
        k ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: o("report.chooseReason") }) : null,
        /* @__PURE__ */ e(
          mt,
          {
            label: o("report.details"),
            caption: o("report.detailsOptional"),
            value: f,
            onChange: g
          }
        ),
        s,
        /* @__PURE__ */ e(
          Re,
          {
            label: o("report.send"),
            onPress: w
          }
        )
      ] })
    }
  );
}
const Tu = ["idle", "chosen", "error"];
function Zu({
  editing: t = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: i,
  tiers: s,
  save: d,
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [b, f] = C(n?.label ?? ""), [g, k] = C(n?.unit ?? ""), [y, w] = C(String(n?.price ?? "")), [x, v] = C(n?.mode ?? "single"), [S, N] = C(n?.available ?? !0), [B, A] = C(n?.caption ?? ""), [H, P] = C({}), T = j(null), D = () => {
    const I = {};
    if (b.trim() || (I.name = o("editor.nameRequired")), g.trim() || (I.unit = o("editor.unitRequired")), x === "single" && !y.trim() && (I.price = o("editor.priceRequired")), P(I), Object.keys(I).length > 0) {
      T.current?.focus();
      return;
    }
    r?.({
      label: b.trim(),
      unit: g.trim(),
      mode: x,
      price: x === "single" ? Number(y) : void 0,
      items: n?.items,
      available: S,
      caption: B
    });
  };
  return /* @__PURE__ */ e(
    me,
    {
      label: o(t ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: l,
      id: m,
      style: h,
      ref: p,
      "data-ds-check": "listing-editor",
      ...u,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        i,
        /* @__PURE__ */ e(
          dt,
          {
            label: o("editor.listingName"),
            value: b,
            state: H.name ? "error" : "idle",
            caption: H.name,
            onChange: f
          }
        ),
        /* @__PURE__ */ e(
          dt,
          {
            label: o("editor.unit"),
            value: g,
            placeholder: o("editor.unitHint"),
            state: H.unit ? "error" : "idle",
            caption: H.unit,
            onChange: k
          }
        ),
        /* @__PURE__ */ e(
          Rt,
          {
            label: o("editor.priceMode"),
            leading: [
              { value: "single", label: o("editor.singlePrice") },
              { value: "tiers", label: o("editor.tiers") }
            ],
            value: x,
            onChange: (I) => v(I)
          }
        ),
        x === "single" ? /* @__PURE__ */ e(
          ha,
          {
            label: o("editor.pricePerUnit"),
            value: y,
            state: H.price ? "error" : "idle",
            caption: H.price,
            onChange: w
          }
        ) : s,
        /* @__PURE__ */ e(bo, { label: o("editor.available"), selected: S, onChange: N }),
        /* @__PURE__ */ e(
          mt,
          {
            label: o("editor.description"),
            caption: o("report.detailsOptional"),
            value: B,
            onChange: A
          }
        ),
        d,
        /* @__PURE__ */ e(
          Re,
          {
            label: o(t ? "editor.sendEdit" : "editor.sendReview"),
            onPress: D
          }
        )
      ] })
    }
  );
}
const $u = ["new", "editing", "tiers", "errors"], jl = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, Tl = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
};
function Lu({
  tone: t,
  caption: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  if (t === "rejected" && !n)
    throw new Error("ListingStatusBadge: rejected requires its reason caption (rule Q1)");
  const l = o(jl[t]);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      role: "status",
      "aria-label": [l, t === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-listing-status", a].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...d,
      children: [
        /* @__PURE__ */ e(ke, { tone: Tl[t], label: l }),
        t === "rejected" && n ? /* @__PURE__ */ e("span", { className: "mds-listing-status-reason mds-type-caption", children: n }) : null
      ]
    }
  );
}
const Vu = ["waiting", "done", "rejected"];
function Iu({
  label: t,
  caption: n,
  age: a,
  unread: r = !1,
  leading: i,
  onPress: s,
  disabled: d,
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const b = [
    r ? o("sr.unread") : "",
    t,
    n,
    a ? o("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Fe,
    {
      label: t,
      caption: n,
      leading: i,
      trailing: /* @__PURE__ */ c("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-age mds-type-caption", children: o("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: s,
      disabled: d,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", l].filter(Boolean).join(" "),
      id: m,
      style: h,
      ref: p,
      "data-ds-check": "review-queue-item",
      "aria-label": b,
      ...u
    }
  );
}
const Ru = ["unread", "opened", "no-age"];
function _u({
  items: t,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: i,
  onChange: s,
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const [u, b] = C(() => t.checks.map(() => !1)), [f, g] = C("review"), [k, y] = C([]), [w, x] = C(""), [v, S] = C(!1), N = ze(), B = u.length > 0 && u.every(Boolean), A = () => {
    s?.("approve", { reasons: [], text: "" });
  }, H = () => {
    if (k.length === 0 && !w.trim()) {
      S(!0);
      return;
    }
    S(!1), s?.("reject", { reasons: k, text: w });
  };
  return /* @__PURE__ */ e(
    me,
    {
      label: o("decision.title"),
      onDismiss: r,
      className: d,
      id: l,
      style: m,
      ref: h,
      "data-ds-check": "decision-card",
      ...p,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: f === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ e("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ e(Ca, { label: o("decision.before"), children: /* @__PURE__ */ e(ve, { children: t.checks.map((P, T) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": u[T] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              b((D) => D.map((I, R) => R === T ? !I : I));
            },
            children: [
              /* @__PURE__ */ e("span", { className: "mds-decision-card-check-label mds-type-body", children: P }),
              u[T] ? /* @__PURE__ */ e("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Ze, { size: 20 }) }) : null
            ]
          },
          P
        )) }) }),
        B ? null : /* @__PURE__ */ e("span", { id: N, className: "mds-decision-card-reason mds-type-caption", children: o("review.tickAllFirst") }),
        /* @__PURE__ */ e(
          Re,
          {
            label: o("review.approve"),
            onPress: A,
            disabled: !B,
            loading: a === "sending",
            describedBy: B ? void 0 : N,
            caption: o("review.reject"),
            onRetry: () => {
              i?.(), g("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ e(
          Ma,
          {
            label: o("review.reject"),
            leading: t.reasons.map((P) => ({ value: P, label: P })),
            value: k,
            onChange: (P) => {
              y(P), S(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          mt,
          {
            label: o("decision.reason"),
            caption: o(v ? "review.writeReason" : "decision.reasonOptional"),
            value: w,
            state: v ? "error" : "idle",
            onChange: (P) => {
              x(P), P.trim() && S(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          Re,
          {
            label: o("review.sendRejection"),
            onPress: H,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const Du = ["fresh", "all-checked", "reject", "reject-error"];
function Eu({
  items: t,
  label: n,
  caption: a,
  details: r,
  leading: i,
  state: s = "idle",
  onDismiss: d,
  onRetry: l,
  onChange: m,
  className: h,
  id: p,
  style: u,
  ref: b,
  ...f
}) {
  const [g, k] = C("review"), [y, w] = C([]), [x, v] = C(""), [S, N] = C(!1), B = () => {
    m?.("approve", { reasons: [], text: "" });
  }, A = () => {
    if (y.length === 0 && !x.trim()) {
      N(!0);
      return;
    }
    N(!1), m?.("reject", { reasons: y, text: x });
  };
  return /* @__PURE__ */ e(
    me,
    {
      label: o("driver.title"),
      onDismiss: d,
      className: h,
      id: p,
      style: u,
      ref: b,
      "data-ds-check": "driver-approval-card",
      ...f,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: g === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ e(he, { size: "lg", value: typeof i == "string" ? i : void 0, children: typeof i == "string" ? void 0 : i }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ e(ve, { children: r }) : null,
        /* @__PURE__ */ e(
          Re,
          {
            label: o("driverReview.approve"),
            onPress: B,
            loading: s === "sending",
            caption: o("driverReview.reject"),
            onRetry: () => {
              l?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ e(
          Ma,
          {
            label: o("review.reject"),
            leading: t.reasons.map((H) => ({ value: H, label: H })),
            value: y,
            onChange: (H) => {
              w(H), N(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          mt,
          {
            label: o("decision.reason"),
            caption: o(S ? "review.writeReason" : "decision.reasonOptional"),
            value: x,
            state: S ? "error" : "idle",
            onChange: (H) => {
              v(H), H.trim() && N(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          Re,
          {
            label: o("review.sendRejection"),
            onPress: A,
            loading: s === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const Fu = ["review", "reject"];
function Ou({
  label: t,
  caption: n,
  value: a,
  leading: r,
  onPress: i,
  disabled: s,
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const u = ln(a, Da.reports), b = a >= 3 ? /* @__PURE__ */ e(ke, { tone: "waiting" }) : null, f = [t, `${o("report.reasonPrefix")}${n}`, u].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Fe,
    {
      label: t,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ e("span", { className: "mds-report-item-count mds-type-amount-row", children: u }),
      trailing: b,
      onPress: i,
      disabled: s,
      className: ["mds-report-item", d].filter(Boolean).join(" "),
      id: l,
      style: m,
      ref: h,
      "data-ds-check": "report-item",
      "aria-label": f,
      ...p
    }
  );
}
const qu = ["one", "two", "three"];
function Zl({
  label: t,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: ["mds-ask-context-chip", n].filter(Boolean).join(" "),
      "data-ds-check": "ask-context-chip",
      ...s,
      children: /* @__PURE__ */ e("span", { className: "mds-ask-context-chip-text mds-type-caption-strong", children: o("ask.contextPrefix", { context: t }) })
    }
  );
}
const zu = ["idle"];
function Wu({
  label: t,
  value: n,
  state: a = "idle",
  children: r,
  onChange: i,
  onSend: s,
  onDismiss: d,
  onClosed: l,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const [f, g] = C(n ?? ""), k = j(n ?? ""), y = j(null);
  G(() => {
    const v = n ?? "";
    v !== k.current && (k.current = v, g(v));
  }, [n]), G(() => {
    y.current?.focus();
  }, []);
  const w = (v) => {
    k.current = v, g(v), i?.(v);
  }, x = () => {
    !f.trim() || a === "offline" || (s?.(f), g(""), k.current = "", i?.(""));
  };
  return /* @__PURE__ */ e(
    me,
    {
      label: o("ask.title"),
      hideClose: !0,
      onDismiss: d,
      onClosed: l,
      className: m,
      id: h,
      style: p,
      ref: u,
      "data-ds-check": "ask-panel",
      ...b,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ e(Zl, { label: t }),
          /* @__PURE__ */ e(ge, { label: o("ask.close"), onPress: d, className: "mds-ask-panel-close", children: /* @__PURE__ */ e(un, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-conversation", children: [
          a === "offline" ? /* @__PURE__ */ e(Ba, { tone: "offline", label: o("ask.offline") }) : null,
          r
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-writing", children: [
          /* @__PURE__ */ e(
            "textarea",
            {
              ref: y,
              className: "mds-ask-panel-field mds-text-field-input mds-type-body",
              "aria-label": o("ask.askMicro"),
              placeholder: o("ask.askMicro"),
              value: f,
              enterKeyHint: "send",
              rows: 1,
              onChange: (v) => w(v.target.value)
            }
          ),
          /* @__PURE__ */ e("div", { className: "mds-ask-panel-actions", children: f.trim() === "" ? /* @__PURE__ */ e(Hd, { value: void 0, onChange: w }) : /* @__PURE__ */ e(
            ge,
            {
              label: o("ask.send"),
              onPress: x,
              disabled: a === "offline",
              className: "mds-ask-panel-send",
              children: /* @__PURE__ */ e(ts, { size: 24 })
            }
          ) })
        ] })
      ] })
    }
  );
}
const Uu = ["first-open", "conversation", "offline"];
function Yu({
  label: t,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: d,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", i].filter(Boolean).join(" "),
      "aria-label": `${o("ask.you")} ${t}`,
      "data-ds-check": "ask-user-message",
      ...m,
      children: [
        /* @__PURE__ */ e(lt, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ e("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ e(ma, { size: 16 }) }) : null,
          t
        ] }) }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: o("ask.notSent") }),
          /* @__PURE__ */ e(ce, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: o("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const Gu = ["sent", "voice", "error"];
function $l({ ref: t }) {
  return /* @__PURE__ */ e(
    "span",
    {
      ref: t,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": o("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: /* @__PURE__ */ e("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Zt, { size: 16 }) })
    }
  );
}
const Xu = ["idle"];
function Qu({
  children: t,
  state: n = "idle",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const m = ze();
  return /* @__PURE__ */ e(
    "div",
    {
      ref: d,
      id: i,
      style: s,
      className: ["mds-ask-answer", `mds-ask-answer--${n}`, r].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...l,
      children: n === "loading" ? /* @__PURE__ */ e($l, {}) : /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ e("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Zt, { size: 16 }) }) }),
        /* @__PURE__ */ e("span", { id: m, className: "mds-ask-answer-body", children: t }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-answer-error-text mds-type-caption", children: o("ask.incomplete") }),
          /* @__PURE__ */ e(ce, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: a, children: o("ask.retry") })
        ] }) : null
      ] })
    }
  );
}
const Ku = ["idle", "loading", "error"];
function Ju({
  label: t,
  value: n,
  items: a,
  trailing: r,
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const [h, p] = C(!1);
  return a ? /* @__PURE__ */ c(te, { children: [
    /* @__PURE__ */ c(
      ve,
      {
        ref: l,
        id: s,
        style: d,
        className: ["mds-ask-computed", i].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...m,
        children: [
          /* @__PURE__ */ e(dl, { label: t, value: n, trailing: r }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-ask-computed-link mds-type-caption-strong",
              "aria-label": o("sr.howCalculated", { label: t }),
              onClick: () => p(!0),
              children: o("ask.howCalculated")
            }
          )
        ]
      }
    ),
    h ? /* @__PURE__ */ e(me, { label: o("ask.numberSource"), onDismiss: () => p(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ e("span", { className: "mds-ask-computed-way mds-type-caption", children: a.caption }),
      /* @__PURE__ */ e(ve, { children: a.rows })
    ] }) }) : null
  ] }) : null;
}
const eh = ["idle", "source-open"];
function th({
  label: t,
  children: n,
  gone: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const { isPressed: h, pressProps: p } = F({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: d,
      role: "link",
      tabIndex: a ? -1 : 0,
      "aria-label": a ? o("manage.gonePair", { label: t, gone: o("ask.gone") }) : t,
      className: [
        "mds-ask-nav-result",
        a ? "mds-ask-nav-result--gone" : "",
        h ? "mds-ask-nav-result--pressed" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...p,
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ e("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: o("ask.gone") }) : null
      ]
    }
  );
}
const nh = ["live", "gone"];
function ah({
  tone: t = "neutral",
  label: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-ask-limit", `mds-ask-limit--${t}`, a].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${o("ask.microPrefix")} ${n}`,
      "data-ds-check": "ask-limit",
      ...d,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ca, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const rh = ["permission", "data"];
function Ll({
  label: t,
  value: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  return /* @__PURE__ */ e(
    ge,
    {
      ref: d,
      id: i,
      style: s,
      label: o("sr.askAbout", { label: t }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...l,
      children: /* @__PURE__ */ e(Zt, { size: 16 })
    }
  );
}
const ih = ["idle"];
function sh({
  label: t,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: i,
  className: s,
  id: d,
  style: l,
  ref: m,
  ...h
}) {
  return /* @__PURE__ */ c(
    ve,
    {
      ref: m,
      id: d,
      style: l,
      className: ["mds-chart-card", `mds-chart-card--${a}`, s].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-card-summary mds-type-title-card", children: t }),
          r ? /* @__PURE__ */ e(Ll, { label: i ?? (typeof t == "string" ? t : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ e(E, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-empty mds-type-body", children: o("chart.empty") }) : n })
      ]
    }
  );
}
const oh = ["idle", "loading", "empty"];
function Un(t, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(t) / r * 100).toFixed(2)}%`;
}
function dh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  const l = j(null), [m, h] = C(null), [p, u] = C("all"), b = j(() => {
  }), f = t.map((A) => A.value), g = Math.min(0, ...f), k = Math.max(0, ...f), y = Math.max(k - g, 1), w = g < 0 ? `${(k - 0) / y * 100}%` : "100%", x = g < 0, v = t.length - 1, S = t.some((A) => A.incomplete);
  Le(() => {
    const A = l.current;
    if (!A || t.length < 2 || A.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const P = () => {
      const D = l.current;
      if (!D) return;
      const R = D.querySelectorAll(".mds-chart-bars-label")[0], W = R?.querySelector(".mds-chart-bars-label-text");
      !R || !W || u(W.scrollWidth > R.clientWidth + 1 ? "ends" : "all");
    };
    if (b.current = P, P(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const T = new MutationObserver(P);
    return T.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => T.disconnect();
  }, [t]);
  const N = (A) => {
    b.current();
    const H = l.current;
    if (!H) return;
    const P = H.getBoundingClientRect(), T = (A - P.left) / P.width, D = Math.min(t.length - 1, Math.max(0, Math.floor(T * t.length)));
    h(D);
  }, B = t.map(
    (A) => [A.label, String(A.value), A.incomplete ? o("chart.incompleteSr") : ""].filter(Boolean).join(o("sr.listSeparator"))
  ).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-bars", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": B,
      "data-ds-check": "chart-bars",
      ...d,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: l,
            className: "mds-chart-bars-plot",
            onPointerDown: (A) => {
              A.currentTarget.setPointerCapture?.(A.pointerId), N(A.clientX);
            },
            onPointerMove: (A) => {
              m !== null && N(A.clientX);
            },
            onPointerUp: () => h(null),
            onPointerCancel: () => h(null),
            children: [
              x ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: w }, "aria-hidden": "true" }) : null,
              t.map((A, H) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": m === H || void 0, children: [
                A.value < 0 ? (
                  /* §8.2: the negative bar hangs FROM the zero line downward —
                     its zone starts at the zero line (insetBlockStart =
                     zeroOffset) and spans to the plot bottom; the bar grows
                     from the zone's top (transform-origin: top). The zone is
                     the full slot, so barHeight's % resolves against the slot
                     and the proportions match the positive bars. */
                  /* @__PURE__ */ e("span", { className: "mds-chart-bars-barzone", children: /* @__PURE__ */ e(
                    "span",
                    {
                      className: [
                        "mds-chart-bars-bar",
                        "mds-chart-bars-bar--negative",
                        H === v ? "mds-chart-bars-bar--latest-negative" : "",
                        m === H ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: Un(A.value, g, k), insetBlockStart: w }
                    }
                  ) })
                ) : (
                  /* §8.2: positive bars stand ON the zero line when negatives
                     exist — the zone's bottom edge sits at (100% − zeroOffset)
                     from the slot bottom, i.e. exactly at the zero line. The
                     old code passed zeroOffset itself, which lifted the bars
                     (73%) above the line (27%) by the whole positive area. */
                  /* @__PURE__ */ e("span", { className: "mds-chart-bars-barzone", children: /* @__PURE__ */ e(
                    "span",
                    {
                      className: [
                        "mds-chart-bars-bar",
                        H === v ? x ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        A.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        m === H ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: Un(A.value, g, k),
                        insetBlockEnd: x ? `calc(100% - ${w})` : "0%"
                      }
                    }
                  ) })
                ),
                m === H && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-badge", children: /* @__PURE__ */ e(ie, { value: Math.abs(A.value), flow: A.value < 0 ? "out" : "in", size: "md" }) }) : null,
                A.value < 0 && !n ? /* @__PURE__ */ c(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value mds-type-caption",
                    style: { insetBlockEnd: `calc(100% - ${w} + var(--mds-space-4))` },
                    children: [
                      "−",
                      Math.abs(A.value)
                    ]
                  }
                ) : null,
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-label", children: p === "ends" && H !== 0 && H !== v ? null : /* @__PURE__ */ e("span", { className: "mds-chart-bars-label-text mds-type-caption", children: A.label }) })
              ] }, A.label))
            ]
          }
        ),
        S ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: o("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const lh = ["positive", "negative", "incomplete"], Vl = 5;
function ch({
  items: t,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: d,
  ...l
}) {
  const m = t.slice(0, Vl), h = t.length - m.length, p = Math.max(...t.map((b) => b.value), 1), u = t.map((b) => [b.label, String(b.value)].filter(Boolean).join(o("sr.listSeparator"))).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: i,
      style: s,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": u,
      "data-ds-check": "chart-ranked",
      ...l,
      children: [
        m.map((b, f) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-ranked-name mds-type-label", children: b.label }),
            n ? null : /* @__PURE__ */ e("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ e(ie, { value: b.value }) })
          ] }),
          b.caption ? /* @__PURE__ */ e("span", { className: "mds-chart-ranked-caption mds-type-caption", children: b.caption }) : null,
          /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-chart-ranked-bar",
                f === 0 ? "mds-chart-ranked-bar--first" : ""
              ].filter(Boolean).join(" "),
              style: { inlineSize: `${Math.max(b.value / p * 100, 2).toFixed(2)}%` }
            }
          )
        ] }, b.label)),
        h > 0 && a ? /* @__PURE__ */ e("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: o("chart.all") }) : null
      ]
    }
  );
}
const mh = ["plain", "captions"], rt = 320, wt = 160, sn = Ce.size["dot-signal"] / 2, Il = Ce.border["signal-line"], Ke = sn + Il;
function uh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  const l = j(null), [m, h] = C(null);
  if (t.length < 12) return null;
  const p = t.map((A) => A.value), u = t.length, b = Math.min(...p), f = Math.max(...p), g = Math.max(f - b, 1), k = (A) => rt - Ke - A / (u - 1) * (rt - 2 * Ke), y = (A) => Ke + (1 - (A - b) / g) * (wt - 2 * Ke), w = t.map((A, H) => `${k(H).toFixed(2)},${y(A.value).toFixed(2)}`).join(" "), x = `M ${k(u - 1).toFixed(2)},${(wt - Ke).toFixed(2)} L ${t.map((A, H) => `${k(H).toFixed(2)},${y(A.value).toFixed(2)}`).join(" L ")} L ${k(0).toFixed(2)},${(wt - Ke).toFixed(2)} Z`, v = Math.round((u - 1) / 2), S = (u > 7 ? [u - 1, v, 0] : [u - 1, u - 1 - Math.round((u - 1) / 3), u - 1 - Math.round(2 * (u - 1) / 3), 0]).filter((A) => A >= 0 && A < u).filter((A, H, P) => P.indexOf(A) === H), N = (A) => {
    const H = l.current;
    if (!H) return;
    const P = H.getBoundingClientRect(), T = 1 - (A - P.left) / P.width, D = Math.min(u - 1, Math.max(0, Math.round(T * (u - 1))));
    h(D);
  }, B = [t[u - 1].label, String(t[u - 1].value), "…", t[0].label, String(t[0].value)].join(o("manage.arrowSr"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": B,
      "data-ds-check": "chart-line",
      ...d,
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: l,
          className: "mds-chart-line-plot",
          onPointerDown: (A) => {
            A.currentTarget.setPointerCapture?.(A.pointerId), N(A.clientX);
          },
          onPointerMove: (A) => {
            m !== null && N(A.clientX);
          },
          onPointerUp: () => h(null),
          onPointerCancel: () => h(null),
          children: [
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${rt} ${wt}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ e("path", { className: "mds-chart-line-area", d: x }),
              /* @__PURE__ */ e("polyline", { className: "mds-chart-line-stroke", points: w }),
              /* @__PURE__ */ e("circle", { className: "mds-chart-line-dot", cx: k(u - 1), cy: y(p[u - 1]), r: sn }),
              m !== null ? /* @__PURE__ */ e("circle", { className: "mds-chart-line-scrub-dot", cx: k(m), cy: y(p[m]), r: sn }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${k(m) / rt * 100}%` }, children: /* @__PURE__ */ e(ie, { value: p[m], size: "md" }) }) : null,
            /* @__PURE__ */ e("span", { className: "mds-chart-line-labels", children: S.map((A) => /* @__PURE__ */ e(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  A === 0 ? "mds-chart-line-label--start" : "",
                  A === u - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: A === 0 ? { insetInlineStart: "0" } : A === u - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${k(A) / rt * 100}%` },
                children: t[A].label
              },
              A
            )) })
          ]
        }
      )
    }
  );
}
const hh = ["year", "scrub"], Rl = 4;
function ph({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  const l = t.slice(0, Rl), m = Math.max(l.reduce((p, u) => p + u.value, 0), 1), h = l.map((p) => `${p.label} ${p.percent}%`).join(o("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-stacked",
      ...d,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-bar", children: l.map((p, u) => /* @__PURE__ */ e(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${u + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(p.value / m * 100).toFixed(2)}%` }
          },
          p.label
        )) }),
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-legend", children: l.map((p) => /* @__PURE__ */ c("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${l.indexOf(p) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-chart-stacked-name mds-type-label", children: p.label }),
          n ? null : /* @__PURE__ */ c("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ e(ie, { value: p.value }),
            " · ",
            p.percent,
            "%"
          ] })
        ] }, p.label)) })
      ]
    }
  );
}
const fh = ["idle", "hidden"];
function gh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  const l = j(null), [m, h] = C(null), p = t.flatMap((k) => [k.value, k.previous]), u = Math.max(...p, 1), b = t.length - 1, f = (k) => {
    const y = l.current;
    if (!y) return;
    const w = y.getBoundingClientRect(), x = (k - w.left) / w.width, v = Math.min(t.length - 1, Math.max(0, Math.floor(x * t.length)));
    h(v);
  }, g = t.map((k) => o("manage.compareSlot", {
    label: k.label,
    current: o("chart.thisWeek"),
    value: String(k.value),
    previous: o("chart.lastWeek"),
    prev: String(k.previous)
  })).join(o("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": g,
      "data-ds-check": "chart-compare",
      ...d,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: o("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--previous", "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: o("chart.lastWeek") })
          ] })
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            ref: l,
            className: "mds-chart-compare-plot",
            onPointerDown: (k) => {
              k.currentTarget.setPointerCapture?.(k.pointerId), f(k.clientX);
            },
            onPointerMove: (k) => {
              m !== null && f(k.clientX);
            },
            onPointerUp: () => h(null),
            onPointerCancel: () => h(null),
            children: t.map((k, y) => /* @__PURE__ */ c("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ c("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      y === b ? "mds-chart-compare-bar--latest" : "",
                      m === y ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { transform: `scaleY(${(k.value / u).toFixed(3)})` }
                  }
                ),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { transform: `scaleY(${(k.previous / u).toFixed(3)})` }
                  }
                )
              ] }),
              m === y && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ e(ie, { value: k.value, size: "md" }) }) : null,
              /* @__PURE__ */ e("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ e("span", { className: "mds-chart-compare-label-text mds-type-caption", children: k.label }) })
            ] }, k.label))
          }
        )
      ]
    }
  );
}
const bh = ["idle", "scrub"], _l = "https://www.google.com/maps/search/?api=1&query=", Dl = "https://www.google.com/maps/search/?api=1&query=";
function on(t) {
  return typeof t == "string" ? { title: t } : t;
}
function Je(t) {
  return t ? on(t).title : "";
}
function El(t) {
  if (t.mapLocation) {
    const { lat: n, lng: a } = t.mapLocation;
    return `${Dl}${n},${a}`;
  }
  return `${_l}${encodeURIComponent(t.mapQuery || t.title)}`;
}
function Fl({
  variant: t = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: i,
  driver: s = !1,
  fullDayLabel: d,
  className: l,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const b = on(n), f = a ? on(a) : void 0;
  if (t === "fullDay")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: p,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--fullday", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...u,
        children: [
          /* @__PURE__ */ e("span", { className: "mds-route-line-dot mds-route-line-dot--filled", "aria-hidden": "true" }),
          /* @__PURE__ */ e("span", { className: "mds-route-line-fullday-label mds-type-body", children: d || o("route.fullDay") })
        ]
      }
    );
  if (t === "provinces")
    return /* @__PURE__ */ e(
      "div",
      {
        ref: p,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--provinces", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...u,
        children: /* @__PURE__ */ c("span", { className: "mds-route-line-provinces mds-type-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-route-line-province-from mds-one-line", children: Je(n) }),
          /* @__PURE__ */ e("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
          /* @__PURE__ */ e("span", { className: "mds-route-line-province-to mds-one-line", children: Je(a) })
        ] })
      }
    );
  if (t === "compact")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: p,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--compact", l].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...u,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-route-line-compact mds-type-label", children: [
            /* @__PURE__ */ e("span", { className: "mds-route-line-side", children: Je(n) }),
            /* @__PURE__ */ e("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
            /* @__PURE__ */ e("span", { className: "mds-route-line-side", children: Je(a) })
          ] }),
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: `${o("route.srFrom")} ${Je(n)} ${o("route.srTo")} ${Je(a)}` })
        ]
      }
    );
  const g = i === "problem", k = r === "carrying" || r === "delivered", y = r === "delivered", w = r === "before" ? "mds-route-line-dot--ring-draft" : g ? "mds-route-line-dot--ring-problem" : "mds-route-line-dot--ring-draft", x = o("common.comma"), v = [
    `${o("route.srFrom")} ${b.title}${b.address ? `${x} ${b.address}` : ""}`,
    f ? `${o("route.srTo")} ${f.title}${f.address ? `${x} ${f.address}` : ""}` : "",
    o(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(x), S = (N, B) => /* @__PURE__ */ c("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ e("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: N.title }),
    N.address ? /* @__PURE__ */ e("span", { className: "mds-route-line-stop-address mds-type-caption", children: N.address }) : null,
    N.contactLabel ? /* @__PURE__ */ e("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: N.contactLabel }) : null,
    N.contact && N.phone && N.name ? /* @__PURE__ */ e($a, { value: N.phone, label: N.name, ...N.contact }) : null,
    s && (N.mapQuery || N.mapLocation) ? /* @__PURE__ */ e(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: El(N),
        target: "_blank",
        rel: "noopener noreferrer",
        children: o("route.openMaps", { area: N.title })
      }
    ) : null,
    null
  ] });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: ["mds-route-line", "mds-route-line--full", l].filter(Boolean).join(" "),
      "data-ds-check": "route-line",
      ...u,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: v }),
        /* @__PURE__ */ c("div", { className: "mds-route-line-body", children: [
          /* @__PURE__ */ c("div", { className: "mds-route-line-column", "aria-hidden": "true", children: [
            /* @__PURE__ */ e(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  k ? "mds-route-line-dot--filled" : "mds-route-line-dot--ring"
                ].filter(Boolean).join(" ")
              }
            ),
            /* @__PURE__ */ e(
              "span",
              {
                className: [
                  "mds-route-line-track",
                  k ? "mds-route-line-track--active" : ""
                ].filter(Boolean).join(" ")
              }
            ),
            f ? /* @__PURE__ */ e(
              "span",
              {
                className: [
                  "mds-route-line-dot",
                  y ? "mds-route-line-dot--filled" : w
                ].filter(Boolean).join(" ")
              }
            ) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-route-line-stops", children: [
            S(b, !1),
            f ? S(f, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const it = 96, Ol = 0.5, Xt = /* @__PURE__ */ new Set();
function kh({
  label: t,
  caption: n,
  route: a,
  attention: r = !1,
  status: i,
  leading: s,
  meta: d,
  more: l,
  extraStatus: m,
  action: h,
  swipeAction: p,
  mode: u = "compact",
  onPress: b,
  className: f,
  id: g,
  style: k,
  ref: y,
  ...w
}) {
  const { isPressed: x, pressProps: v } = F({ onPress: () => b?.(), disabled: !1 }), [S, N] = C(0), [B, A] = C(!1), H = j(() => A(!1));
  G(() => {
    const Z = () => A(!1);
    return H.current = Z, Xt.add(Z), () => {
      Xt.delete(Z);
    };
  }, []);
  const P = j(null), T = j(null), D = j(!1), I = (Z) => {
    p && (P.current = Z.clientX, T.current = Z.clientY, D.current = !1);
  }, R = (Z) => {
    if (P.current === null || T.current === null) return;
    const M = P.current - Z.clientX, V = Z.clientY - T.current;
    if (!D.current && Math.abs(M) > 8 && Math.abs(M) >= 1.5 * Math.abs(V)) {
      D.current = !0;
      try {
        Z.currentTarget.setPointerCapture?.(Z.pointerId);
      } catch {
      }
    }
    D.current && N(Math.max(0, Math.min(it, (B ? it : 0) + M)));
  }, W = (Z) => {
    if (!D.current) {
      P.current = null;
      return;
    }
    D.current = !1, P.current = null;
    const M = S >= it * Ol;
    if (M && !B)
      for (const V of Xt)
        V !== H.current && V();
    A(M), N(0);
  }, z = [
    r ? o("order.attentionSr") : "",
    t,
    i?.label,
    a ? `${a.from} ${o("order.routeArrow")} ${a.to}` : "",
    n.map(zl).filter(Boolean).join(" · ")
  ].filter(Boolean).join(o("manage.arrowSr")), Y = B ? it : S;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: y,
      id: g,
      style: k,
      className: ["mds-order-row", x ? "mds-order-row--pressed" : "", f].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      ...w,
      children: [
        r ? /* @__PURE__ */ e("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${Y}px)` },
            onPointerDown: (Z) => {
              I(Z), v.onPointerDown(Z);
            },
            onPointerMove: (Z) => {
              R(Z), v.onPointerMove(Z);
            },
            onPointerUp: (Z) => {
              W(), v.onPointerUp(Z);
            },
            onPointerCancel: (Z) => {
              W(), v.onPointerCancel(Z);
            },
            children: [
              s ? /* @__PURE__ */ e("span", { className: "mds-order-row-leading", children: s }) : null,
              /* @__PURE__ */ c("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ c("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ e("span", { className: "mds-order-row-name mds-type-body-strong", children: t }),
                  i ? /* @__PURE__ */ e(ke, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  m ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ e("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ e(ke, { tone: m.tone, label: m.label, icon: m.icon }) })
                  ) : null
                ] }),
                a ? /* @__PURE__ */ e(Fl, { variant: "compact", from: a.from, to: a.to }) : null,
                /* @__PURE__ */ e("span", { className: "mds-order-row-caption mds-type-caption", children: n.map((Z, M) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                  M > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
                  ql(Z, u)
                ] }, M)) }),
                d && d.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp (the app's own words decide where it wraps). */
                  /* @__PURE__ */ e("span", { className: "mds-order-row-meta", children: d.map((Z, M) => /* @__PURE__ */ e("span", { className: "mds-order-row-meta-line mds-type-caption", children: Z }, M)) })
                ) : null
              ] }),
              h || l ? (
                /* An ISOLATING wrapper (q1, 2.6 item 5): the action's own
                   press events stop HERE, never reaching the row's pressProps
                   above it — the action never fires the row's onPress. */
                /* @__PURE__ */ c(
                  "span",
                  {
                    className: "mds-order-row-action-wrap",
                    onClick: (Z) => Z.stopPropagation(),
                    onPointerDown: (Z) => Z.stopPropagation(),
                    onPointerUp: (Z) => Z.stopPropagation(),
                    onPointerCancel: (Z) => Z.stopPropagation(),
                    children: [
                      h ? /* @__PURE__ */ e(
                        ce,
                        {
                          variant: "secondary",
                          "data-ds-exempt": "",
                          size: "sm",
                          className: "mds-order-row-action",
                          "aria-label": o("manage.actionPair", { action: h.label, name: t }),
                          onPress: h.onPress,
                          children: h.label
                        }
                      ) : null,
                      l ? (
                        /* MARKET 2.1.9: the «⋯» options at the action line's END —
                            the row is its 48 zone as the sm button's own note
                            above (the same documented exemption). */
                        /* @__PURE__ */ e(
                          ce,
                          {
                            variant: "text",
                            "data-ds-exempt": "",
                            size: "sm",
                            className: "mds-order-row-more",
                            "aria-label": o("manage.morePair", { action: l.label, name: t }),
                            onPress: l.onPress,
                            children: /* @__PURE__ */ e(Lt, { size: 20 })
                          }
                        )
                      ) : null
                    ]
                  }
                )
              ) : null
            ]
          }
        ),
        p && (B || S > 0) ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${it}px` },
            "aria-label": o("manage.actionPair", { action: p.label, name: t }),
            tabIndex: -1,
            onClick: () => p.onPress(),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: p.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: z })
      ]
    }
  );
}
function ql(t, n) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(te, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(ie, { value: t.money, size: "md", state: n === "detailed" ? "idle" : void 0 })
  ] });
}
function zl(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const vh = ["now", "tracker", "cancelled"];
function Yn(t, n) {
  return t[`w${n}`] ?? "";
}
const Wl = {
  w1: o("rating.w1"),
  w2: o("rating.w2"),
  w3: o("rating.w3"),
  w4: o("rating.w4"),
  w5: o("rating.w5")
};
function xh({
  mode: t = "display",
  value: n = 0,
  onChange: a,
  labels: r = Wl,
  className: i,
  id: s,
  style: d,
  ref: l,
  ...m
}) {
  const { isPressed: h, pressProps: p } = F({ onPress: () => {
  }, disabled: !1 }), u = [1, 2, 3, 4, 5];
  if (t === "display")
    return /* @__PURE__ */ e(
      "div",
      {
        ref: l,
        id: s,
        style: d,
        className: ["mds-rating-stars", "mds-rating-stars--display", i].filter(Boolean).join(" "),
        "data-ds-check": "rating-stars",
        role: "img",
        "aria-label": o("rating.displayOf", { value: String(n) }),
        ...m,
        children: u.map((f) => /* @__PURE__ */ e(tn, { size: 14, weight: f <= n ? "fill" : "bold", "aria-hidden": "true" }, f))
      }
    );
  const b = n >= 1 && n <= 5 ? Yn(r, n) : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: d,
      className: ["mds-rating-stars", "mds-rating-stars--input", i].filter(Boolean).join(" "),
      "data-ds-check": "rating-stars",
      role: "radiogroup",
      "aria-label": o("rating.groupName"),
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-rating-stars-row", children: u.map((f) => {
          const g = f <= n;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": n === f,
              className: ["mds-rating-stars-star", h ? "mds-rating-stars-star--pressed" : ""].filter(Boolean).join(" "),
              "aria-label": o("rating.starOf", { value: String(f), label: Yn(r, f) }),
              onClick: () => a?.(f),
              ...p,
              children: /* @__PURE__ */ e(
                tn,
                {
                  size: 32,
                  weight: g ? "fill" : "regular",
                  "aria-hidden": "true"
                }
              )
            },
            f
          );
        }) }),
        /* @__PURE__ */ e("span", { className: "mds-rating-stars-word mds-type-label-strong", role: "status", children: b || "‏" })
      ]
    }
  );
}
function yh({
  name: t,
  photo: n,
  initial: a,
  rating: r,
  meta: i,
  routeHint: s,
  favorite: d = !1,
  onFavorite: l,
  isSelf: m = !1,
  preview: h = !1,
  onPress: p,
  className: u,
  id: b,
  style: f,
  ref: g,
  ...k
}) {
  const { isPressed: y, pressProps: w } = F({ onPress: () => p?.(), disabled: h }), [x, v] = C(
    n ? "loading" : "failed"
  ), S = /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", d ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": d,
      "aria-label": o("driver.favoriteOf", { name: t }),
      onClick: (N) => {
        N.stopPropagation(), l?.();
      },
      ...l ? {
        onPointerDown: (N) => N.stopPropagation(),
        onPointerUp: (N) => N.stopPropagation()
      } : {},
      children: /* @__PURE__ */ e(fs, { size: 20, weight: d ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: g,
      id: b,
      style: f,
      className: [
        "mds-driver-card",
        y ? "mds-driver-card--pressed" : "",
        h ? "mds-driver-card--preview" : "",
        u
      ].filter(Boolean).join(" "),
      "data-ds-check": "driver-card",
      ...k,
      ...w,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-card-photo", role: n ? "img" : void 0, "aria-label": n ? t : void 0, children: [
          n && x !== "failed" ? /* @__PURE__ */ e(
            "img",
            {
              src: n,
              alt: "",
              draggable: !1,
              className: "mds-driver-card-photo-img",
              onLoad: () => v("loaded"),
              onError: () => v("failed")
            }
          ) : a ? /* @__PURE__ */ e("span", { className: "mds-driver-card-photo-initial mds-type-title-section", "aria-hidden": "true", children: a }) : null,
          m ? /* @__PURE__ */ e("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ e(ke, { tone: "neutral", label: o("driver.self") }) }) : !h && (l || d) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            S
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ e("span", { className: "mds-driver-card-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ e("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ e(ke, { tone: "info", label: o("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ c(te, { children: [
            /* @__PURE__ */ e(tn, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ c("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          i ? /* @__PURE__ */ e("span", { className: "mds-driver-card-meta mds-type-caption", children: i }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ e(ke, { tone: "info", label: o("driver.fixedRoute"), icon: /* @__PURE__ */ e(vs, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
            /* @__PURE__ */ c("span", { className: "mds-driver-card-route-time mds-type-caption", children: [
              s.day,
              " ",
              s.time
            ] })
          ] }) : null
        ] })
      ]
    }
  );
}
function Qt(t, n, a = !1) {
  const r = t.variant || "primary";
  return /* @__PURE__ */ e(
    ce,
    {
      variant: r,
      size: "md",
      className: "mds-next-action-button",
      density: n === "large" ? "large" : void 0,
      onPress: t.onPress,
      saveState: a ? "sending" : void 0,
      children: t.label
    }
  );
}
function wh({
  status: t,
  label: n,
  sentence: a,
  explanation: r,
  children: i,
  primary: s,
  secondary: d,
  deadline: l,
  density: m = "regular",
  saving: h = !1,
  loading: p = !1,
  className: u,
  id: b,
  style: f,
  ref: g,
  ...k
}) {
  return p ? /* @__PURE__ */ c(
    "section",
    {
      ref: g,
      id: b,
      style: f,
      "aria-busy": "true",
      className: ["mds-next-action-card", "mds-next-action-card--skeleton", u].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...k,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-next-action-skeleton-badge", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-next-action-skeleton-line", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-next-action-skeleton-line mds-next-action-skeleton-line--short", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-next-action-skeleton-button", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "section",
    {
      ref: g,
      id: b,
      style: f,
      role: "region",
      "aria-label": o("nextAction.region"),
      className: ["mds-next-action-card", m === "large" ? "mds-next-action-card--large" : "", u].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...k,
      children: [
        n ? /* @__PURE__ */ e("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ e(ke, { tone: t.tone, label: t.label, icon: t.icon }),
        /* @__PURE__ */ e("h3", { className: "mds-next-action-sentence mds-type-title-section", children: a }),
        r ? /* @__PURE__ */ e("p", { className: "mds-next-action-explanation mds-type-body", children: r }) : null,
        i,
        s ? /* @__PURE__ */ c("div", { className: "mds-next-action-buttons", children: [
          Qt(s, m, h),
          d ? Qt(d, m) : null
        ] }) : d ? /* @__PURE__ */ e("div", { className: "mds-next-action-buttons", children: Qt(d, m) }) : null,
        l ? /* @__PURE__ */ e("span", { className: "mds-next-action-deadline mds-type-caption", children: l }) : null
      ]
    }
  );
}
function Nh({ section: t }) {
  return /* @__PURE__ */ c(lt, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ e("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: t.sentence }),
    t.rows && t.rows.length ? /* @__PURE__ */ e(
      _d,
      {
        items: t.rows.map((n) => ({ label: n.label, value: n.value }))
      }
    ) : null,
    t.approve ? /* @__PURE__ */ e(
      ce,
      {
        variant: "secondary",
        size: "sm",
        className: "mds-next-action-suggestion-approve",
        onPress: t.approve.onPress,
        children: t.approve.label
      }
    ) : t.ownSentence ? /* @__PURE__ */ e("span", { className: "mds-next-action-suggestion-own mds-type-caption", children: t.ownSentence }) : null
  ] });
}
function Ah({
  label: t,
  caption: n,
  amount: a,
  mark: r,
  cancelled: i,
  onPress: s,
  className: d,
  id: l,
  style: m,
  ref: h,
  ...p
}) {
  const { isPressed: u, pressProps: b } = F({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: [
        "mds-ledger-row",
        r !== void 0 ? "mds-ledger-row--with-mark" : "",
        u ? "mds-ledger-row--pressed" : "",
        d
      ].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      ...p,
      ...b,
      children: [
        r !== void 0 ? /* @__PURE__ */ e(he, { value: r }) : null,
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ e("span", { className: "mds-ledger-row-title mds-type-body-strong", children: t }),
            i ? /* @__PURE__ */ e(ke, { tone: "neutral", label: i.label }) : null
          ] }),
          /* @__PURE__ */ e("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((f, g) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            g > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
            Ul(f)
          ] }, g)) })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(
          ie,
          {
            value: a.value,
            flow: a.direction === "in" ? "in" : a.direction === "out" ? "out" : void 0,
            disabled: a.muted || i !== void 0
          }
        ) })
      ]
    }
  );
}
function Ul(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(te, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(ie, { value: t.money })
  ] });
}
const Sh = ["active", "cancelled", "reversal"];
function Yl(t) {
  return t <= 0 ? o("manage.ageToday") : t === 1 ? o("manage.ageYesterday") : t === 2 ? o("manage.ageTwoDays") : t < 11 ? o("manage.ageDays", { days: String(t) }) : o("manage.ageDaysAcc", { days: String(t) });
}
function Gl(t) {
  return t <= 0 ? o("manage.ageToday") : t === 1 ? o("manage.ageYesterday") : t === 2 ? o("manage.ageBeforeTwoDays") : t < 11 ? o("manage.ageBeforeDays", { days: String(t) }) : o("manage.ageBeforeDaysAcc", { days: String(t) });
}
function Ph({
  label: t,
  caption: n,
  amount: a,
  ageDays: r,
  mode: i = "compact",
  layout: s = "row",
  mark: d,
  onPress: l,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...b
}) {
  const { isPressed: f, pressProps: g } = F({ onPress: () => l?.(), disabled: !1 });
  return s === "sentence" ? /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      className: ["mds-balance-row", "mds-balance-row--sentence", f ? "mds-balance-row--pressed" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...b,
      ...g,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        t,
        ": ",
        /* @__PURE__ */ e(ie, { value: a }),
        " ",
        r !== void 0 ? Gl(r) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      className: [
        "mds-balance-row",
        s === "row" && d !== void 0 ? "mds-balance-row--with-mark" : "",
        f ? "mds-balance-row--pressed" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...b,
      ...g,
      children: [
        s === "row" && d !== void 0 ? /* @__PURE__ */ e(he, { value: d }) : null,
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-balance-row-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            n,
            n && r !== void 0 ? " · " : "",
            r !== void 0 ? Yl(r) : ""
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(ie, { value: a, size: i === "detailed" ? "lg" : "md" }) })
      ]
    }
  );
}
const Ch = ["row", "sentence", "hidden"];
function Bh({
  title: t,
  note: n,
  sentence: a,
  lines: r,
  expandable: i = "none",
  expanded: s,
  onToggle: d,
  onNavigate: l,
  children: m,
  state: h = "idle",
  className: p,
  id: u,
  style: b,
  ref: f,
  ...g
}) {
  const [k, y] = C(!1), w = s ?? k, x = i === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": w,
    "aria-label": [t, a.map(Xl).join("")].filter(Boolean).join(o("manage.arrowSr")),
    onClick: () => {
      d?.(), y((v) => !v);
    }
  } : i === "navigate" ? {
    role: "link",
    tabIndex: 0,
    "aria-label": t,
    onClick: l
  } : {};
  return /* @__PURE__ */ e(
    "div",
    {
      ref: f,
      id: u,
      style: b,
      className: ["mds-insight-card-wrap", p].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...x,
      ...g,
      children: /* @__PURE__ */ c(
        ve,
        {
          className: [
            "mds-insight-card",
            `mds-insight-card--${i}`,
            i !== "none" ? "mds-surface--pressable" : ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ c("span", { className: "mds-insight-card-head", children: [
              /* @__PURE__ */ e("span", { className: "mds-insight-card-title mds-type-label", children: t }),
              i === "inline" ? /* @__PURE__ */ e(
                "span",
                {
                  className: ["mds-insight-card-indicator", w ? "mds-insight-card-indicator--open" : ""].filter(Boolean).join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(ct, { size: 20 })
                }
              ) : i === "navigate" ? /* @__PURE__ */ e("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ e(et, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ e("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ e("span", { className: "mds-insight-card-sentence mds-type-title-card", children: h === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ e(E, { variant: "body" }),
              /* @__PURE__ */ e(E, { variant: "caption" })
            ] }) : a.map((v, S) => /* @__PURE__ */ e("span", { children: Gn(v) }, S)) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-insight-card-lines", children: r.map((v, S) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${v.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              v.tone === "waiting" && v.icon ? /* @__PURE__ */ e("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: v.icon }) : null,
              v.parts.map((N, B) => /* @__PURE__ */ e("span", { children: typeof N == "string" ? N : Gn(N) }, B))
            ] }, S)) }) : null,
            i === "inline" && w ? /* @__PURE__ */ e("span", { className: "mds-insight-card-content", children: m }) : null
          ]
        }
      )
    }
  );
}
function Gn(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(te, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(ie, { value: t.money })
  ] });
}
function Xl(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const Hh = ["plain", "expandable", "loading"];
function Mh({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...d
}) {
  return n === "loading" ? /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", "mds-statement--loading", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...d,
      children: /* @__PURE__ */ e(ve, { children: /* @__PURE__ */ c("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "body" }),
        /* @__PURE__ */ e(E, { variant: "body" })
      ] }) })
    }
  ) : n === "empty" ? /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", "mds-statement--empty", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...d,
      children: /* @__PURE__ */ e("span", { className: "mds-statement-empty mds-type-body", children: o("manage.emptyPeriod") })
    }
  ) : /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...d,
      children: t.map((l, m) => /* @__PURE__ */ e("div", { className: "mds-statement-section", role: "table", "aria-label": l.title, children: /* @__PURE__ */ c(ve, { children: [
        l.title ? /* @__PURE__ */ e("span", { className: "mds-statement-title mds-type-title-card", children: l.title }) : null,
        l.rows.map((h, p) => /* @__PURE__ */ e(Ql, { row: h }, p))
      ] }) }, m))
    }
  );
}
function Ql({ row: t }) {
  if (t.mode === "note")
    return /* @__PURE__ */ e("span", { className: "mds-statement-note mds-type-caption", children: t.label });
  const n = t.mode === "total";
  return /* @__PURE__ */ c(
    "span",
    {
      className: [
        "mds-statement-row",
        `mds-statement-row--${t.mode}`,
        t.indent ? "mds-statement-row--indent" : ""
      ].filter(Boolean).join(" "),
      role: "row",
      children: [
        /* @__PURE__ */ c(
          "span",
          {
            className: [
              "mds-statement-row-label",
              t.mode === "item" ? "mds-type-body" : n ? "mds-type-title-card" : "mds-type-body-strong"
            ].filter(Boolean).join(" "),
            role: "rowheader",
            children: [
              n ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("manage.srTotal") }) : null,
              t.label
            ]
          }
        ),
        /* @__PURE__ */ e("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: t.amount?.unknown ? /* @__PURE__ */ e("span", { className: "mds-statement-unknown mds-type-caption", children: o("manage.unknownBalance") }) : /* @__PURE__ */ e(ie, { value: t.amount?.value ?? 0 }) })
      ]
    }
  );
}
const jh = ["income", "loading", "empty"];
function Kl(t) {
  if (t.key !== "ArrowLeft" && t.key !== "ArrowRight") return;
  const n = t.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((d) => !d.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), i = t.key === "ArrowLeft" ? 1 : -1;
  a[(r + i + a.length) % a.length]?.focus(), t.preventDefault();
}
function Jl({ item: t, onPress: n }) {
  const { pressProps: a } = F({ disabled: t.disabled });
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: [
        "mds-quick-actions-chip",
        t.disabled ? "mds-quick-actions-chip--disabled" : ""
      ].join(" "),
      "aria-label": t.fullLabel ?? t.label,
      disabled: t.disabled,
      onClick: t.disabled ? void 0 : () => n?.(t.value),
      ...a,
      children: [
        t.icon ? /* @__PURE__ */ e("span", { className: "mds-quick-actions-chip-icon", "aria-hidden": "true", children: t.icon }) : null,
        /* @__PURE__ */ e("span", { className: "mds-quick-actions-chip-label mds-type-label-strong mds-truncate", children: t.label })
      ]
    }
  );
}
function Xn({
  item: t,
  onPress: n,
  more: a,
  moreHref: r
}) {
  const { pressProps: i } = F({ disabled: t.disabled }), s = a ? r ? o("qa.all_categories_count", { count: a.count }) : o("qa.all_operations_count", { label: o("qa.all_operations"), count: a.count }) : t.fullLabel ?? t.label, d = [
    "mds-quick-actions-tile",
    t.featured ? "mds-quick-actions-tile--featured" : "",
    t.disabled ? "mds-quick-actions-tile--disabled" : "",
    a ? "mds-quick-actions-tile--more" : ""
  ].filter(Boolean).join(" "), l = /* @__PURE__ */ c(te, { children: [
    t.icon ? /* @__PURE__ */ e("span", { className: "mds-quick-actions-tile-icon", "aria-hidden": "true", children: t.icon }) : null,
    /* @__PURE__ */ e("span", { className: "mds-quick-actions-tile-label mds-type-label-strong", children: a ? a.label : t.label })
  ] });
  return a && r ? /* @__PURE__ */ e(
    "a",
    {
      href: r,
      role: "link",
      className: d,
      "aria-label": s,
      children: l
    }
  ) : /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: d,
      "aria-label": s,
      disabled: t.disabled,
      onClick: t.disabled ? void 0 : () => n?.(t.value),
      ...i,
      children: l
    }
  );
}
function ec({
  items: t,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: i = 1,
  moreHref: s,
  onPress: d,
  className: l,
  id: m,
  style: h,
  ref: p
}) {
  const u = t.findIndex((H) => H.featured), b = u >= 0 ? [
    t[u],
    ...t.filter((H, P) => P !== u).map((H) => ({ ...H, featured: !1 }))
  ] : t, f = i === 2 ? 8 : a, g = b.length > f, k = g ? f - 1 : b.length, y = g ? b.slice(0, k) : b, [w, x] = C(!1), v = r ?? o("qa.more"), S = j(null), [N, B] = C(!1);
  Le(() => {
    const H = S.current;
    if (!H || typeof ResizeObserver > "u") return;
    const P = 8, T = g ? y.length + 1 : y.length, D = () => {
      const W = H.querySelector(".mds-quick-actions-grid-track"), z = H.querySelector(".mds-quick-actions-tile-label");
      if (!W) return;
      const Y = W.parentElement?.clientWidth ?? W.clientWidth, M = 4.5 * parseFloat(getComputedStyle(z ?? W).fontSize), V = ($) => (Y - ($ - 1) * P) / $;
      let U;
      T <= 2 ? U = !1 : U = V(T) < M, B(U);
    }, I = new ResizeObserver(D);
    I.observe(H);
    const R = H.querySelector(".mds-quick-actions-grid-track");
    return R && I.observe(R), window.addEventListener("resize", D), D(), () => {
      I.disconnect(), window.removeEventListener("resize", D);
    };
  }, [y.length, g]);
  const A = N ? 2 : y.length + (g ? 1 : 0);
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (H) => {
        S.current = H, typeof p == "function" ? p(H) : p && typeof p == "object" && (p.current = H);
      },
      id: m,
      style: h,
      className: [
        "mds-quick-actions-grid",
        i === 2 ? "mds-quick-actions-grid--rows-2" : "",
        l
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-quick-actions-grid-track",
            role: "group",
            "aria-label": n,
            style: { gridTemplateColumns: `repeat(${A}, minmax(0, 1fr))` },
            children: [
              y.map((H) => /* @__PURE__ */ e(Xn, { item: H, onPress: d }, H.value)),
              g ? /* @__PURE__ */ e(
                Xn,
                {
                  item: { value: "__more", label: v, icon: null },
                  more: { count: b.length, label: v },
                  moreHref: s,
                  onPress: () => x(!0)
                }
              ) : null
            ]
          }
        ),
        w && !s ? /* @__PURE__ */ e(me, { label: o("qa.all_operations"), size: "auto", onDismiss: () => x(!1), children: /* @__PURE__ */ e(ac, { items: b, layout: "list", label: n, onPress: d }) }) : null
      ]
    }
  );
}
function tc({
  items: t,
  groupName: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: d
}) {
  const l = t[0], m = t[1], { pressProps: h } = F({ disabled: l.disabled }), p = j(null), [u, b] = C(!1);
  return G(() => {
    const f = p.current;
    if (!f || !m || typeof ResizeObserver > "u") return;
    const g = () => {
      const y = f.querySelector(".mds-quick-actions-pair-primary"), w = f.querySelector(".mds-quick-actions-pair-secondary");
      if (!y || !w) return;
      const v = y.offsetWidth >= f.clientWidth / 2 && y.offsetWidth + 8 + w.offsetWidth <= f.clientWidth + 1;
      b(!v);
    }, k = new ResizeObserver(g);
    return k.observe(f), g(), () => k.disconnect();
  }, [m, l.label]), /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: d,
      id: i,
      style: s,
      className: ["mds-quick-actions-pair", r].filter(Boolean).join(" "),
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: p,
          className: ["mds-quick-actions-pair-row", u ? "mds-quick-actions-pair-row--wrapped" : ""].filter(Boolean).join(" "),
          role: "group",
          "aria-label": n,
          children: [
            /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                className: [
                  "mds-quick-actions-pair-primary",
                  l.disabled ? "mds-quick-actions-pair-primary--disabled" : ""
                ].filter(Boolean).join(" "),
                "aria-label": l.fullLabel ?? l.label,
                disabled: l.disabled,
                onClick: l.disabled ? void 0 : () => a?.(l.value),
                ...h,
                children: [
                  l.icon ? /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-primary-icon", "aria-hidden": "true", children: l.icon }) : null,
                  /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-primary-label mds-type-button", children: l.label })
                ]
              }
            ),
            m ? (
              /* ج.end (the union's measured row): the sm visual (44) rides a
                 48 touch zone — م3's own container rule (the lab-touch-row
                 pattern) — vertically centered with the primary (§3.4:
                 «بعرض محتواه، ولمس 48، ومتمركز رأسيًا مع الأساسي»). */
              /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-secondary-zone", children: /* @__PURE__ */ c(
                ce,
                {
                  variant: "text",
                  size: "sm",
                  className: "mds-quick-actions-pair-secondary",
                  "data-ds-exempt": "",
                  "aria-label": m.fullLabel ?? m.label,
                  onPress: () => a?.(m.value),
                  children: [
                    m.icon ? /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-secondary-icon", "aria-hidden": "true", children: m.icon }) : null,
                    /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-secondary-label mds-type-label-strong", children: m.label })
                  ]
                }
              ) })
            ) : null
          ]
        }
      )
    }
  );
}
function nc({ item: t, onPress: n }) {
  const { pressProps: a } = F({ disabled: t.disabled });
  return /* @__PURE__ */ e("li", { role: "listitem", children: /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: [
        "mds-quick-actions-row",
        t.disabled ? "mds-quick-actions-row--disabled" : ""
      ].join(" "),
      "aria-label": t.fullLabel ?? t.label,
      disabled: t.disabled,
      onClick: t.disabled ? void 0 : () => n?.(t.value),
      ...a,
      children: [
        t.icon ? /* @__PURE__ */ e("span", { className: "mds-quick-actions-row-icon", "aria-hidden": "true", children: t.icon }) : null,
        /* @__PURE__ */ e("span", { className: "mds-quick-actions-row-label", children: t.fullLabel ?? t.label })
      ]
    }
  ) });
}
function ac({
  items: t,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: i,
  rows: s = 1,
  moreHref: d,
  onPress: l,
  className: m,
  id: h,
  style: p,
  ref: u
}) {
  const b = j(null);
  if (!t || t.length === 0)
    return null;
  const f = a ?? o("s.quick_actions");
  return n === "grid" ? /* @__PURE__ */ e(
    ec,
    {
      items: t,
      groupName: f,
      maxVisible: r,
      moreLabel: i,
      rows: s,
      moreHref: d,
      onPress: l,
      className: m,
      id: h,
      style: p,
      ref: u
    }
  ) : n === "pair" ? /* @__PURE__ */ e(
    tc,
    {
      items: t,
      groupName: f,
      onPress: l,
      className: m,
      id: h,
      style: p,
      ref: u
    }
  ) : n === "list" ? /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      className: ["mds-quick-actions-list", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e(ve, { label: f, children: /* @__PURE__ */ e("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": f, children: t.map((g) => /* @__PURE__ */ e(nc, { item: g, onPress: l }, g.value)) }) })
    }
  ) : /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: u,
      id: h,
      style: p,
      className: ["mds-quick-actions", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e(
        "div",
        {
          ref: b,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": f,
          "aria-orientation": "horizontal",
          onKeyDown: Kl,
          children: /* @__PURE__ */ e("div", { className: "mds-quick-actions-chips", children: t.map((g) => /* @__PURE__ */ e(Jl, { item: g, onPress: l }, g.value)) })
        }
      )
    }
  );
}
function rc({
  item: t,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: i } = F({ disabled: a });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "choice-grid",
      type: "button",
      role: "radio",
      "aria-checked": n,
      "aria-label": t.label,
      disabled: a,
      onClick: a ? void 0 : () => r?.(t.value),
      className: [
        "mds-choice-cell",
        n ? "mds-choice-cell--selected" : ""
      ].join(" "),
      ...i,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Ze, { size: 14, weight: "bold" }) }),
        t.icon ? /* @__PURE__ */ e("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: t.icon }) : null,
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-label", children: t.label })
      ]
    }
  );
}
function Th({
  label: t,
  items: n,
  value: a = null,
  onChange: r,
  disabled: i = !1,
  error: s,
  className: d,
  id: l,
  style: m,
  ref: h
}) {
  const p = j(null), u = (b) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(b.key)) return;
    const g = Array.from(
      (p.current ?? b.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((x) => !x.disabled);
    if (g.length === 0) return;
    const k = g.indexOf(document.activeElement), y = b.key === "ArrowLeft" || b.key === "ArrowDown" ? 1 : -1;
    g[(k + y + g.length) % g.length]?.focus(), b.preventDefault();
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: ["mds-choice-grid", d].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e("div", { className: "mds-choice-grid-label", children: t }),
        /* @__PURE__ */ e(
          "div",
          {
            ref: p,
            className: "mds-choice-grid-frame",
            role: "radiogroup",
            "aria-label": t,
            onKeyDown: u,
            children: /* @__PURE__ */ e("div", { className: "mds-choice-grid-cells", children: n.map((b) => /* @__PURE__ */ e(
              rc,
              {
                item: b,
                selected: a === b.value,
                disabled: i || b.disabled === !0,
                onSelect: r
              },
              b.value
            )) })
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-choice-grid-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(qe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null
      ]
    }
  );
}
function ic(t) {
  return t.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function La(t, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let s = 0; s < t.length; s++) {
    const d = t[s];
    if (/[\u064B-\u0650\u0670]/.test(d)) continue;
    const l = d.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const m of l)
      r += m, a.push(s);
  }
  const i = r.indexOf(ic(n));
  return i >= 0 ? a[i] ?? -1 : -1;
}
function sc({
  suggestion: t,
  query: n,
  active: a,
  onPick: r,
  onHover: i
}) {
  const s = La(t.value, n);
  let d = t.value;
  return s > 0 ? d = /* @__PURE__ */ c(te, { children: [
    /* @__PURE__ */ e("span", { children: t.value.slice(0, s) }),
    /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value.slice(s) })
  ] }) : s === 0 && (d = /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": a,
      className: [
        "mds-name-field-row",
        a ? "mds-name-field-row--active" : ""
      ].join(" "),
      onMouseDown: (l) => l.preventDefault(),
      onMouseEnter: i,
      onClick: r,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-name-field-row-value mds-type-body", children: d }),
        t.caption ? /* @__PURE__ */ e("span", { className: "mds-name-field-row-caption", children: t.caption }) : null
      ]
    }
  );
}
const oc = 5;
function Zh({
  label: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: i,
  suggestions: s = [],
  onSelect: d,
  className: l,
  id: m,
  style: h,
  ref: p
}) {
  const u = ze(), b = j(null), [f, g] = C(!1), [k, y] = C(0), [w, x] = C(!1), v = f && !i && !r && !w, N = (n ? s.filter((P) => La(P.value, n) >= 0) : s).slice(0, oc), B = v && N.length > 0, A = (P) => {
    a(P.value), d?.(P.value), x(!0), b.current?.focus();
  }, H = (P) => {
    B && (P.key === "ArrowDown" || P.key === "ArrowLeft" ? (y((T) => (T + 1) % N.length), P.preventDefault()) : P.key === "ArrowUp" || P.key === "ArrowRight" ? (y((T) => (T - 1 + N.length) % N.length), P.preventDefault()) : P.key === "Enter" && (A(N[k] ?? N[0]), P.preventDefault()));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "name-field",
      ref: p,
      id: m,
      style: h,
      className: [
        "mds-name-field",
        i ? "mds-name-field--error" : "",
        l ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e("div", { className: "mds-name-field-label", children: t }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: b,
            type: "text",
            className: "mds-name-field-input",
            value: n,
            disabled: r,
            role: "combobox",
            "aria-expanded": B,
            "aria-controls": B ? u : void 0,
            "aria-autocomplete": "list",
            "aria-label": t,
            "aria-invalid": i ? !0 : void 0,
            onChange: (P) => {
              a(P.target.value), y(0), x(!1);
            },
            onFocus: () => g(!0),
            onBlur: () => g(!1),
            onKeyDown: H
          }
        ),
        i ? /* @__PURE__ */ c("div", { className: "mds-name-field-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(qe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        B ? /* @__PURE__ */ c("div", { className: "mds-name-field-list", id: u, role: "listbox", "aria-label": t, children: [
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: o("sr.suggestions", { n: N.length }) }),
          N.map((P, T) => /* @__PURE__ */ e(
            sc,
            {
              suggestion: P,
              query: n,
              active: T === k,
              onPick: () => A(P),
              onHover: () => y(T)
            },
            P.value
          ))
        ] }) : null
      ]
    }
  );
}
function Qn(t) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!n) return;
  const [, a, r, i] = n, s = Number.parseInt(a, 10), d = Number.parseInt(r, 10), l = Number.parseInt(i, 10);
  if (!(!Number.isFinite(s) || !Number.isFinite(d) || !Number.isFinite(l)))
    return { year: s, month: d, day: l };
}
function $h({
  value: t,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: i = !1,
  error: s,
  className: d,
  id: l,
  style: m,
  ref: h
}) {
  const [p, u] = C(!1);
  if (r)
    return null;
  const b = t === n, f = Qn(t), g = b ? o("t.date_today") : o("t.date_value", { date: f ? pe(f) : t }), k = f ? pe(f) : t, y = (() => {
    const v = Qn(n);
    return v ? pe(v) : n;
  })(), w = f ? o(`sr.month.${f.month}`) : "", x = f ? `${f.day} ${w} ${f.year}` : t;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "date-line",
      ref: h,
      id: l,
      style: m,
      className: [
        "mds-date-line",
        s ? "mds-date-line--error" : "",
        d ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", i ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": p,
            "aria-label": [g, x].filter(Boolean).join(o("sr.listSeparator")),
            disabled: i,
            onClick: () => !i && u((v) => !v),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(fn, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ e("span", { className: "mds-date-line-text", children: g }),
              /* @__PURE__ */ e(
                "span",
                {
                  className: ["mds-date-line-chevron", p ? "mds-date-line-chevron--open" : ""].join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e($t, { size: 20, weight: "bold" })
                }
              )
            ]
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(qe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        p ? /* @__PURE__ */ e("div", { className: "mds-date-line-grid", children: /* @__PURE__ */ e(
          xa,
          {
            mode: "single",
            month: f ? `${String(f.month).padStart(2, "0")}/${f.year}` : `${t.slice(5, 7)}/${t.slice(0, 4)}`,
            value: k,
            max: y,
            onChange: (v) => {
              typeof v == "string" && (a?.(v), u(!1));
            }
          }
        ) }) : null
      ]
    }
  );
}
function Nt(t) {
  t.stopPropagation();
}
function Lh({
  label: t,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: i,
  onEdit: s,
  locked: d = !1,
  onLockedPress: l,
  error: m,
  className: h,
  id: p,
  style: u,
  ref: b
}) {
  const { pressProps: f } = F({
    disabled: d ? !l : !s,
    onPress: d ? l : s
  }), g = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "line-item-row",
      ref: b,
      id: p,
      style: u,
      className: [
        "mds-line-item-row",
        d ? "mds-line-item-row--locked" : "",
        h ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c("div", { className: "mds-line-item-row-main", ...f, children: [
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ e("span", { className: "mds-line-item-row-label", children: t }),
            !d && s ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-edit", onPointerDown: Nt, onClick: Nt, children: /* @__PURE__ */ e(
              ge,
              {
                label: [o("manage.aEdit"), t].filter(Boolean).join(o("sr.listSeparator")),
                onPress: s,
                density: "large",
                children: /* @__PURE__ */ e(Ur, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line2", children: [
            d ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [t, `${o("lineItem.quantity")} ${g}`, o("sr.read_only")].filter(Boolean).join(o("sr.listSeparator")) }) : /* @__PURE__ */ c("span", { className: "mds-line-item-row-editor", onPointerDown: Nt, onClick: Nt, children: [
              /* @__PURE__ */ e(
                fa,
                {
                  label: o("lineItem.quantity"),
                  value: n,
                  onChange: a
                }
              ),
              r ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-unit", children: r }) : null
            ] }),
            i && !d ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-caption", children: i }) : null
          ] })
        ] }),
        m ? /* @__PURE__ */ c("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(qe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: m })
        ] }) : null
      ]
    }
  );
}
function Vh({
  label: t,
  caption: n,
  amount: a,
  choices: r,
  value: i = null,
  resultLabel: s,
  onChoose: d,
  onReopen: l,
  saveState: m = "idle",
  className: h,
  id: p,
  style: u,
  ref: b
}) {
  const { pressProps: f } = F({}), g = i !== null, k = m === "sending";
  return /* @__PURE__ */ e(
    "div",
    {
      ref: b,
      id: p,
      style: u,
      className: ["mds-review-card", h ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e("div", { className: "mds-surface mds-review-card-surface", role: "group", "aria-label": t, children: g ? /* @__PURE__ */ c(
        "div",
        {
          className: [
            "mds-review-card-collapsed",
            l ? "mds-review-card-collapsed--pressable" : ""
          ].join(" "),
          role: l ? "button" : void 0,
          "aria-label": [t, s].filter(Boolean).join(o("sr.listSeparator")),
          "aria-disabled": !l || void 0,
          ...l ? f : {},
          onClick: l,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-label", children: t }),
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-result", children: s }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [t, s].filter(Boolean).join(o("sr.listSeparator")) })
          ]
        }
      ) : /* @__PURE__ */ c(te, { children: [
        /* @__PURE__ */ c("div", { className: "mds-review-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-review-card-title", children: t }),
          a ? /* @__PURE__ */ e(ie, { value: a.value, className: "mds-review-card-amount" }) : null
        ] }),
        n ? /* @__PURE__ */ e("div", { className: "mds-review-card-caption", children: n }) : null,
        /* @__PURE__ */ e("div", { className: "mds-review-card-buttons", role: "group", children: r.map((y) => {
          const w = k && y.value === i;
          return /* @__PURE__ */ e(
            ce,
            {
              "data-ds-check": "review-card",
              variant: "secondary",
              size: "sm",
              "data-ds-exempt": "",
              className: "mds-review-card-button",
              loading: w || void 0,
              disabled: k || void 0,
              onPress: k ? void 0 : () => d?.(y.value),
              children: y.label
            },
            y.value
          );
        }) }),
        m === "failed" ? /* @__PURE__ */ c("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(qe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: o("manage.failedSave") })
        ] }) : null
      ] }) })
    }
  );
}
export {
  Re as ActionBar,
  p1 as ActionBarStates,
  Y1 as ActivityLog,
  G1 as ActivityLogStates,
  y0 as AddIcon,
  au as AgendaList,
  ru as AgendaListStates,
  ha as AmountField,
  i1 as AmountFieldStates,
  No as AmountKeypad,
  s1 as AmountKeypadStates,
  na as AmountVisibilityProvider,
  go as AmountVisibilityToggle,
  Q0 as AmountVisibilityToggleStates,
  Nr as AmountsHiddenIcon,
  yr as AmountsShownIcon,
  Wc as AppointmentIcon,
  Ll as AskAboutThis,
  ih as AskAboutThisStates,
  Qu as AskAnswer,
  Ku as AskAnswerStates,
  Nm as AskButton,
  Am as AskButtonStates,
  Ju as AskComputedResult,
  eh as AskComputedResultStates,
  Zl as AskContextChip,
  zu as AskContextChipStates,
  ah as AskLimit,
  rh as AskLimitStates,
  th as AskNavResult,
  nh as AskNavResultStates,
  Wu as AskPanel,
  Uu as AskPanelStates,
  Zt as AskSymbolIcon,
  $l as AskThinking,
  Xu as AskThinkingStates,
  Yu as AskUserMessage,
  Gu as AskUserMessageStates,
  N0 as AvailabilityIcon,
  ct as BackIcon,
  Ti as BackspaceIcon,
  Ph as BalanceRow,
  Ch as BalanceRowStates,
  ce as Button,
  c1 as ButtonStates,
  fn as CalendarIcon,
  gn as CameraIcon,
  Vc as CatAdsIcon,
  Rc as CatEquipmentIcon,
  Zc as CatGasIcon,
  jc as CatMaterialsIcon,
  _c as CatOtherIcon,
  $c as CatRentIcon,
  Ic as CatToolsIcon,
  Lc as CatTransportIcon,
  Tc as CatUtilitiesIcon,
  U0 as CategoryBusinessIcon,
  V0 as CategoryCleaningIcon,
  $0 as CategoryConstructionIcon,
  W0 as CategoryContractingIcon,
  I0 as CategoryCosmeticsIcon,
  M0 as CategoryFoodIcon,
  D0 as CategoryIndustrialIcon,
  q0 as CategoryMaintenanceIcon,
  Y0 as CategoryOtherIcon,
  H0 as CategoryPackagingIcon,
  L0 as CategoryPrintingIcon,
  j0 as CategoryProduceIcon,
  _0 as CategoryRestaurantIcon,
  F0 as CategorySalonIcon,
  E0 as CategoryStoreIcon,
  O0 as CategoryTechIcon,
  T0 as CategoryTextilesIcon,
  R0 as CategoryToolsIcon,
  z0 as CategoryTransportIcon,
  Z0 as CategoryWoodIcon,
  dh as ChartBars,
  lh as ChartBarsStates,
  sh as ChartCard,
  oh as ChartCardStates,
  gh as ChartCompare,
  bh as ChartCompareStates,
  Qc as ChartIcon,
  uh as ChartLine,
  hh as ChartLineStates,
  ch as ChartRanked,
  mh as ChartRankedStates,
  ph as ChartStacked,
  fh as ChartStackedStates,
  K0 as Checkbox,
  J0 as CheckboxStates,
  Th as ChoiceGrid,
  Oe as ClearIcon,
  Vt as ClockIcon,
  un as CloseIcon,
  vn as ConfirmSheet,
  Z1 as ConfirmSheetStates,
  $a as ContactBar,
  fu as ContactBarStates,
  Hm as ContextBar,
  Mm as ContextBarStates,
  wn as CopyIcon,
  pn as DangerIcon,
  z1 as DataTable,
  W1 as DataTableStates,
  $h as DateLine,
  b1 as DatePicker,
  k1 as DatePickerStates,
  v1 as DateQuickChips,
  x1 as DateQuickChipsStates,
  tu as DayTimeline,
  nu as DayTimelineStates,
  Um as DebtCard,
  Ym as DebtCardStates,
  Oc as DebtIcon,
  Gm as DebtSummary,
  Xm as DebtSummaryStates,
  _u as DecisionCard,
  Du as DecisionCardStates,
  A0 as DeliveryIcon,
  du as DeliveryRequestCard,
  lu as DeliveryRequestCardStates,
  Fc as DeltaDownIcon,
  Ec as DeltaUpIcon,
  pc as DensityProvider,
  Od as Disclosure,
  U1 as DisclosureStates,
  ai as DraftIcon,
  Eu as DriverApprovalCard,
  Fu as DriverApprovalCardStates,
  yu as DriverApprovalStatus,
  wu as DriverApprovalStatusStates,
  yh as DriverCard,
  l0 as DriverIcon,
  vu as DriverJobCard,
  xu as DriverJobCardStates,
  N1 as DurationPicker,
  A1 as DurationPickerStates,
  Ur as EditIcon,
  ht as EmptyState,
  S1 as EmptyStateStates,
  ci as EntityApprovedIcon,
  he as EntityMark,
  P1 as EntityMarkStates,
  ui as EntityPendingIcon,
  Qd as ErrorState,
  em as ErrorStatesStates,
  gu as EvidenceSlot,
  bu as EvidenceSlotStates,
  $t as ExpandIcon,
  fs as FavoriteIcon,
  qe as FieldErrorIcon,
  Kc as FileIcon,
  Ma as FilterChips,
  mm as FilterChipsStates,
  g0 as FiltersIcon,
  et as ForwardIcon,
  bi as FundBankIcon,
  qm as FundCard,
  zm as FundCardStates,
  fi as FundCashIcon,
  j1 as FundPicker,
  T1 as FundPickerStates,
  vi as FundWalletIcon,
  Su as Gallery,
  Pu as GalleryStates,
  Ha as GoogleSignInSlot,
  rm as GoogleSignInSlotStates,
  lm as GuestShell,
  cm as GuestShellStates,
  i0 as HelpIcon,
  fm as HeroSurface,
  gm as HeroSurfaceStates,
  Bs as HistoryIcon,
  ge as IconButton,
  l1 as IconButtonStates,
  ca as InfoIcon,
  Ba as InlineBanner,
  J1 as InlineBannerStates,
  Bh as InsightCard,
  Hh as InsightCardStates,
  C0 as InstallIcon,
  hu as IssueProposalCard,
  pu as IssueProposalCardStates,
  Si as JobFailedIcon,
  Sl as JobTrack,
  uu as JobTrackStates,
  _d as KeyValueList,
  q1 as KeyValueListStates,
  Ka as LONG_PRESS_MS,
  gc as LayersProvider,
  Ah as LedgerRow,
  Sh as LedgerRowStates,
  Lh as LineItemRow,
  cs as LinkIcon,
  Q1 as LinkedObjects,
  K1 as LinkedObjectsStates,
  Nu as ListingCard,
  Au as ListingCardStates,
  Zu as ListingEditor,
  $u as ListingEditorStates,
  Lu as ListingStatusBadge,
  Vu as ListingStatusBadgeStates,
  h0 as ListingsIcon,
  zn as LocationSlot,
  ku as LocationSlotStates,
  im as LockedDetails,
  sm as LockedDetailsStates,
  St as LockedIcon,
  Ji as MapPinIcon,
  d0 as MenuIcon,
  ol as Metric,
  dl as MetricSmall,
  xm as MetricSmallStates,
  vm as MetricStates,
  ma as MicIcon,
  w0 as MinOrderIcon,
  Li as MinusIcon,
  ie as Money,
  X0 as MoneyStates,
  xa as MonthGrid,
  h1 as MonthGridStates,
  wa as MonthSheet,
  Lt as MoreIcon,
  zi as MovementInIcon,
  Ui as MovementOutIcon,
  Dm as MovementRow,
  Em as MovementRowStates,
  o1 as MovementTypeControl,
  d1 as MovementTypeControlStates,
  Zh as NameField,
  gr as NavDeliveryIcon,
  Ac as NavFinanceIcon,
  Pc as NavMarketIcon,
  Sc as NavOrdersIcon,
  Nc as NavTodayIcon,
  wh as NextActionCard,
  Jc as NoteIcon,
  om as NotificationCenter,
  dm as NotificationCenterStates,
  Sm as NotificationsButton,
  Pm as NotificationsButtonStates,
  vr as NotificationsIcon,
  bm as ObjectCard,
  km as ObjectCardStates,
  Fe as ObjectRow,
  C1 as ObjectRowStates,
  nm as ObjectSheet,
  am as ObjectSheetStates,
  la as OfflineIcon,
  Bc as OpCollectPayIcon,
  Hc as OpExpenseIcon,
  Mc as OpOwnerIcon,
  Cc as OpSaleIcon,
  Qm as OrderCard,
  Km as OrderCardStates,
  zc as OrderIcon,
  kh as OrderRow,
  vh as OrderRowStates,
  $m as PageHeader,
  Lm as PageHeaderStates,
  H1 as PartyPicker,
  M1 as PartyPickerStates,
  t0 as PauseIcon,
  P0 as PaymentIcon,
  bl as PaymentProgress,
  Wm as PaymentProgressStates,
  Oo as PeriodSwitcher,
  g1 as PeriodSwitcherStates,
  Kd as PermissionNotice,
  tm as PermissionNoticeStates,
  Gi as PhoneIcon,
  L1 as PhotoUploader,
  V1 as PhotoUploaderStates,
  Pt as PlusIcon,
  F1 as PriceTierBuilder,
  O1 as PriceTierBuilderStates,
  Uc as PriceTierIcon,
  Cu as PriceTierTable,
  Bu as PriceTierTableStates,
  p0 as ProfileIcon,
  u0 as ProhibitIcon,
  Cm as ProjectSwitcher,
  Bm as ProjectSwitcherStates,
  fa as QuantityStepper,
  u1 as QuantityStepperStates,
  ac as QuickActions,
  cu as QuoteCard,
  mu as QuoteCardStates,
  qc as QuoteIcon,
  G0 as RTL_FLIP_ICONS,
  e1 as Radio,
  t1 as RadioStates,
  tn as RatingIcon,
  xh as RatingStars,
  v0 as RecentSearchIcon,
  Gc as ReportIcon,
  Ou as ReportItem,
  qu as ReportItemStates,
  ju as ReportSheet,
  Tu as ReportSheetStates,
  da as RetryIcon,
  Vh as ReviewCard,
  Yc as ReviewIcon,
  Iu as ReviewQueueItem,
  Ru as ReviewQueueItemStates,
  vs as RouteIcon,
  Fl as RouteLine,
  k0 as SafetyIcon,
  m0 as SaveIcon,
  Vm as SaveState,
  Im as SaveStateStates,
  ua as SearchField,
  a1 as SearchFieldStates,
  sa as SearchIcon,
  Ca as Section,
  X1 as SectionStates,
  Rt as SegmentedControl,
  f1 as SegmentedControlStates,
  Ze as SelectedIcon,
  ts as SendIcon,
  S0 as ServiceAreaIcon,
  r0 as SettingsAccountIcon,
  a0 as SettingsAppIcon,
  n0 as SettingsProjectIcon,
  f0 as ShareIcon,
  me as Sheet,
  m1 as SheetStates,
  ym as SidePanel,
  wm as SidePanelStates,
  s0 as SignOutIcon,
  E as Skeleton,
  B1 as SkeletonStates,
  R1 as SlideToConfirm,
  _1 as SlideToConfirmStates,
  e0 as SlidersIcon,
  iu as SlotPicker,
  su as SlotPickerStates,
  b0 as SortIcon,
  Mh as Statement,
  jh as StatementStates,
  ke as StatusBadge,
  $1 as StatusBadgeStates,
  Dc as StatusScheduledIcon,
  Nl as StatusTrack,
  ou as StatusTrackStates,
  Ei as StopIcon,
  Nh as SuggestionWell,
  Hu as SupplierHeader,
  Mu as SupplierHeaderStates,
  ve as Surface,
  D1 as SurfaceStates,
  Tm as TabBar,
  Zm as TabBarStates,
  jm as TabBarTab,
  Xc as TableIcon,
  c0 as TasksIcon,
  mt as TextArea,
  r1 as TextAreaStates,
  dt as TextField,
  E1 as TextFieldStates,
  hm as Tile,
  pm as TileStates,
  y1 as TimePicker,
  w1 as TimePickerStates,
  Rm as Toast,
  _m as ToastStates,
  bo as Toggle,
  n1 as ToggleStates,
  oa as ToneDoneIcon,
  ti as ToneInfoIcon,
  hn as ToneProblemIcon,
  Kr as ToneWaitingIcon,
  yi as TransferIcon,
  Fm as TransferRow,
  Om as TransferRowStates,
  Oi as TrashIcon,
  x0 as VerifiedIcon,
  o0 as ViewListIcon,
  B0 as ViewsIcon,
  Hd as VoiceInput,
  I1 as VoiceInputStates,
  Jm as WeekStrip,
  eu as WeekStripStates,
  lt as Well,
  um as WellStates,
  Qi as WhatsappIcon,
  is as ZoomInIcon,
  os as ZoomOutIcon,
  Yl as ageWords,
  Fa as ar,
  Ea as arBase,
  Zo as currentPeriod,
  Te as dateKey,
  kn as daysInMonth,
  Ne as epochDays,
  pe as formatDateParts,
  an as formatDuration,
  wc as formatManageAge,
  yn as formatManageDate,
  xc as formatManageMoney,
  yc as formatManagePeriod,
  Pe as formatMoney,
  ka as formatPeriod,
  Ua as formatTime12,
  Na as formatTimeValue,
  Ye as fromEpochDays,
  de as getMoneyTexts,
  _e as getToken,
  $o as isSamePeriod,
  vc as manageAgeText,
  El as mapsHref,
  To as monthEndOf,
  ba as monthStartOf,
  yo as normalizeAmount,
  It as normalizePeriod,
  Wn as offersCountWord,
  hc as overriddenText,
  mc as overrideTexts,
  Ie as parseDateParts,
  Ct as periodEnd,
  ln as pluralAr,
  ea as pluralNouns,
  uc as resetTextOverrides,
  ut as startOfToday,
  Sn as stepPeriod,
  o as t,
  vt as toInternational,
  Ce as tokens,
  Ve as useAmountVisibility,
  fc as useCountUp,
  cn as useDensity,
  kc as useOpenSheetCount,
  ra as usePendingDelay,
  F as usePress,
  bc as useSheetLayer,
  rr as useVisualViewport,
  ga as weekStartOf
};
