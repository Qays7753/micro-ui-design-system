import { jsx as e, jsxs as d, Fragment as ee } from "react/jsx-runtime";
import { useMemo as Ye, useContext as Vt, createContext as un, useState as C, useRef as H, useCallback as he, useEffect as X, useReducer as za, useId as Je, useLayoutEffect as De, isValidElement as aa, Fragment as ra, Children as Wa } from "react";
import { flushSync as Ua } from "react-dom";
const je = {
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
    },
    "tab-label": {
      font: "text",
      size: 12,
      line: 16,
      weight: 500
    },
    "tab-badge": {
      font: "text",
      size: 11,
      line: 16,
      weight: 600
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
    "statement-indent": 16,
    "tab-padding-top": 6,
    "tab-label-gap": 2,
    "tab-padding-bottom": 8,
    "tab-badge-padding": 4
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
    "tab-indicator": [
      56,
      32
    ],
    "toggle-thumb-off": 16,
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
    "route-column": 20,
    "category-tile": 96,
    "listing-card-text-min": "6em",
    "listing-mini-width": 120,
    "empty-state-content-max": 280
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
    "invite-tip-tap-guard-ms": 500,
    "row-trailing-max-ratio": 0.5,
    "title-max-lines": 2,
    "toast-max-lines": 2,
    "max-segments": 4,
    "max-wells-per-surface": 2,
    "textarea-max-lines": 6,
    "ask-input-max-lines": 4,
    "amount-hidden-glyphs": 4,
    "sheet-height": [
      "50%",
      "92%"
    ],
    "spinner-arc": 0.75,
    "skeleton-widths": [
      "72%",
      "48%"
    ],
    "chart-area-opacity": 0.08,
    "bar-width-ratio": 0.6,
    "photo-columns": 3,
    "timeline-hours": 48
  }
};
function Ze(t) {
  let n = je;
  for (const a of t.split("."))
    n = n[a];
  return n;
}
const Ya = {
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
  // A9 (السوق 2.1.4): عمودا from والصف المبرز (ت10 — القرار 23)
  "tier.quantity": { kind: "badge", text: "الكمية" },
  "tier.unitPrice": { kind: "badge", text: "سعر الوحدة" },
  "tier.fromQty": { kind: "badge", text: "من {n} {unit}" },
  "tier.yours": { kind: "badge", text: "كميتك" },
  "tier.highlightSr": { kind: "screen-reader", text: "الشريحة المطابقة لكميتك" },
  "supplier.oneOffer": { kind: "badge", text: "عرض واحد" },
  "supplier.twoOffers": { kind: "badge", text: "عرضان" },
  "supplier.offers": { kind: "badge", text: "{n} عروض" },
  "supplier.offersMany": { kind: "badge", text: "{n} عرضاً" },
  // A9 (السوق 2.1.6): سطر المورد داخل التفاصيل
  "supplier.verified": { kind: "badge", text: "موثّق" },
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
  // A9 (السوق 2.1.8): التفاصيل الإلزامية لسبب واحد («سبب آخر»)
  "report.detailsRequired": { kind: "error", text: "اكتب تفاصيل السبب." },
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
  // A9 (السوق 2.1.1): بطاقة الإعلان — السطر الأفقي وعلاماته
  "listing.priceOnRequest": { kind: "help", text: "السعر عند التواصل" },
  "listing.staleHint": { kind: "help", text: "قد لا يكون محدّثاً" },
  "listing.noLonger": { kind: "help", text: "لم يعد متاحاً" },
  "listing.remove": { kind: "button", text: "أزل" },
  "listing.saveOf": { kind: "screen-reader", text: "احفظ الإعلان، {name}" },
  "listing.verifiedWord": { kind: "screen-reader", text: "موثّق" },
  "listing.deliversWord": { kind: "screen-reader", text: "يوصّل" },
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
  // A9 (السوق 2.1.1): حديقة بطاقة السوق
  "lab.h.marketCard": { kind: "title", text: "بطاقة السوق (2.1.1)" },
  "market.marketCard": { kind: "help", text: "المربعة بخياراتها وزر الحفظ الحي" },
  "market.miniRail": { kind: "help", text: "البطاقة المصغرة (شاهدتها مؤخراً)" },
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
  "ask.historyTitle": { kind: "button", text: "المحادثات السابقة" },
  "ask.button_name": { kind: "button", text: "اسأل مايكرو" },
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
}, Ga = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, Xa = {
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
  "ask.inviteTip": { kind: "sentence", text: "اسأل مايكرو" },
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
}, Qa = { ...Xa, ...Ya };
let It = {};
function Wc(t) {
  It = { ...t };
}
function Uc() {
  It = {};
}
function Yc(t) {
  return It[t];
}
function o(t, n) {
  let a = It[t] ?? Qa[t].text;
  if (n)
    for (const [r, i] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const ia = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function ge() {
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
const Ka = new Intl.PluralRules("ar");
function hn(t, n) {
  switch (Ka.select(t)) {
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
const Ja = "ص", er = "م";
function Nn(t) {
  return `${t < 10 ? "0" : ""}${t}`;
}
function tr(t) {
  return t instanceof Date ? { h: t.getHours(), m: t.getMinutes() } : t;
}
function nr(t) {
  const { h: n, m: a } = tr(t), r = n < 12 ? Ja : er, i = n % 12 === 0 ? 12 : n % 12;
  return `${Nn(i)}:${Nn(a)} ${r}`;
}
const zt = "−", ar = "+", ut = 3;
function rr(t) {
  const n = String(t).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), l = i.replace(/[^0-9]/g, "") || "0", c = (s + "000").slice(0, ut), m = BigInt(l) * 10n ** BigInt(ut) + BigInt(c || "0");
  return { negative: a, fils: m };
}
function ir(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function sr(t, n = "compact", a = !1) {
  const r = 10n ** BigInt(ut), i = t / r, s = t % r;
  let l = "";
  if (n === "detailed" || s !== 0n) {
    const c = s.toString().padStart(ut, "0");
    l = `.${n === "detailed" || !a ? c : c.replace(/0+$/, "")}`;
  }
  return { int: ir(i.toString()), frac: l };
}
function lt(t, n) {
  const a = 10n ** BigInt(ut), r = t / a, i = t % a;
  let s = `${r.toString()} ${n.dinar}`;
  return i !== 0n && (s += ` ${n.and}${i.toString()} ${n.fils}`), s;
}
function Be(t, n) {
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
    const g = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", f = g ? `${g} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: g,
      display: f,
      aria: a.hidden
    };
  }
  const { negative: i, fils: s } = rr(t), l = sr(s, n.mode, n.trimZeros ?? !1), c = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = c ? "" : n.flow === "in" ? ar : n.flow === "out" ? zt : n.flow === "transfer" ? "" : i ? zt : "", h = `${m}${l.int}${l.frac}`, p = c ? `${c} ${h} ${a.unit}` : `${h} ${a.unit}`;
  let u;
  return c ? u = `${c} ${lt(s, a)}` : n.flow === "in" ? u = `${a.inWord} ${lt(s, a)}` : n.flow === "out" ? u = `${a.outWord} ${lt(s, a)}` : m === zt ? u = `${a.minus} ${lt(s, a)}` : u = lt(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: l.int,
    frac: l.frac,
    unit: a.unit,
    debtWord: c,
    display: p,
    aria: u
  };
}
const sa = un({ hidden: !1 });
function nn({ children: t, hidden: n = !1 }) {
  const a = Ye(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ e(sa.Provider, { value: a, children: t });
}
function qe() {
  const { hidden: t } = Vt(sa);
  return { hidden: t, visible: !t };
}
const oa = un({ density: "regular" });
function Gc({ children: t, density: n = "regular" }) {
  const a = Ye(() => ({ density: n }), [n]);
  return /* @__PURE__ */ e(oa.Provider, { value: a, children: t });
}
function pn() {
  return Vt(oa);
}
const or = 500, lr = Ze("motion.press-cancel-px");
function U(t = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = t, [i, s] = C(!1), l = H(null), c = H(null), m = H(!1), h = he(() => {
    c.current !== null && (clearTimeout(c.current), c.current = null);
  }, []), p = he(() => {
    h(), l.current = null, m.current = !1, s(!1);
  }, [h]), u = he(
    (b) => {
      if (!r && !(b.pointerType === "mouse" && b.button !== 0)) {
        if (b.pointerType !== "touch" && typeof b.currentTarget.setPointerCapture == "function")
          try {
            b.currentTarget.setPointerCapture(b.pointerId);
          } catch {
          }
        l.current = { x: b.clientX, y: b.clientY }, m.current = !1, s(!0), a && (c.current = setTimeout(() => {
          m.current = !0, a();
        }, or));
      }
    },
    [r, a]
  ), g = he(
    (b) => {
      if (!i || l.current === null) return;
      const k = b.clientX - l.current.x, y = b.clientY - l.current.y;
      Math.hypot(k, y) > lr && p();
    },
    [i, p]
  ), f = he(
    (b) => {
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
      onPointerMove: g,
      onPointerUp: f,
      onPointerCancel: p
    }
  };
}
const dr = 3, cr = 10, mr = 150, ur = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : an(window.visualViewport);
function an(t) {
  const n = t.height, a = t.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: t.scale, keyboardHeight: r };
}
function hr() {
  const [t, n] = C(ur);
  return X(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(an(a));
    let i = 0, s = 0, l = 0, c = null, m = null;
    const h = () => {
      const p = an(a);
      (!m || p.height !== m.height || p.offsetTop !== m.offsetTop || p.keyboardHeight !== m.keyboardHeight || p.scale !== m.scale) && (m = p, n(p));
      const u = `${p.height}|${p.offsetTop}|${p.keyboardHeight}`;
      s = u === c ? s + 1 : 0, c = u, l += 1;
      const g = window.innerHeight === p.height + p.offsetTop;
      !(p.keyboardHeight > 0 ? s >= cr : g && s >= dr) && l < mr && (i = requestAnimationFrame(h));
    };
    return i = requestAnimationFrame(h), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(i), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), t;
}
function la(t) {
  const [n, a] = C(!1);
  return X(() => {
    if (!t) return;
    const r = window.setTimeout(() => a(!0), je.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [t]), t && n;
}
function pr(t) {
  return 1 - Math.pow(1 - t, 3);
}
function fr() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Xc(t, n, a) {
  const [r, i] = C(() => a ? t : n), s = H(0), l = fr();
  return X(() => {
    if (l || !a || t === n) {
      const u = requestAnimationFrame(() => i(n));
      return () => cancelAnimationFrame(u);
    }
    const m = performance.now(), h = je.motion.count.ms, p = (u) => {
      const g = Math.min(1, (u - m) / h);
      i(t + (n - t) * pr(g)), g < 1 && (s.current = requestAnimationFrame(p));
    };
    return s.current = requestAnimationFrame(p), () => cancelAnimationFrame(s.current);
  }, [a, t, n, l]), X(() => () => cancelAnimationFrame(s.current), []), a && !l && t !== n && r !== n ? r : n;
}
const fn = un({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function gr(t, n) {
  switch (n.type) {
    case "register":
      return t.includes(n.id) ? t : [...t, n.id];
    case "unregister":
      return t.includes(n.id) ? t.filter((a) => a !== n.id) : t;
    default:
      return t;
  }
}
function Qc({ children: t }) {
  const [n, a] = za(gr, []), r = he((l) => a({ type: "register", id: l }), []), i = he((l) => a({ type: "unregister", id: l }), []), s = Ye(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: i }),
    [n, r, i]
  );
  return /* @__PURE__ */ e(fn.Provider, { value: s, children: t });
}
function Kc() {
  const { sheetIds: t, registerSheet: n, unregisterSheet: a } = Vt(fn), r = Je();
  De(() => (n(r), () => a(r)), [r, n, a]);
  const i = t.indexOf(r) + 1 || t.length + 1, s = Math.min(i, 2), l = i === t.length;
  return {
    level: s,
    overLimit: i > 2,
    sheetZ: s === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: s === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: l
  };
}
function Jc() {
  const { sheetIds: t } = Vt(fn);
  return t.length;
}
function e0(t) {
  return o(t.key, t.vars);
}
const da = "−", br = "–";
function kr(t) {
  const n = String(t).trim(), a = n.startsWith("-") || n.startsWith(da), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), l = i.replace(/[^0-9]/g, "") || "0", c = (s + "000").slice(0, 3), m = BigInt(l) * 10n ** 3n + BigInt(c || "0");
  return { negative: a, thousandths: m };
}
function vr(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function t0(t, n = "compact") {
  const { negative: a, thousandths: r } = kr(t), i = r / 1000n, s = r % 1000n, l = vr(i.toString());
  let c;
  return n === "detailed" ? c = `.${s.toString().padStart(3, "0")}` : c = s === 0n ? "" : `.${s.toString().padStart(3, "0")}`, `${a ? da : ""}${l}${c}`;
}
function rn(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), i = Number(n[3]);
  if (!(r < 1 || r > 12 || i < 1 || i > 31))
    return { year: a, month: r, day: i };
}
const sn = (t) => t < 10 ? `0${t}` : String(t);
function An(t) {
  const n = rn(t);
  return n ? `${sn(n.day)}/${sn(n.month)}/${n.year}` : t;
}
function n0(t) {
  const n = An(t.start);
  switch (t.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${br} ${An(t.end ?? t.start)}`;
    case "month": {
      const a = rn(t.start);
      return a ? `${sn(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = rn(t.start);
      return a ? String(a.year) : n;
    }
  }
}
function a0(t) {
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
const xr = /* @__PURE__ */ d("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ e("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ e("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function Et({ size: t = 28, className: n, ...a }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: xr
    }
  );
}
const yr = {
  regular: /* @__PURE__ */ e("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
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
      children: yr[n]
    }
  );
}
const wr = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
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
      children: wr[n]
    }
  );
}
const Nr = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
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
      children: Nr[n]
    }
  );
}
const Ar = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function Sr({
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
const Pr = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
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
      children: Pr[n]
    }
  );
}
const Br = {
  regular: /* @__PURE__ */ e("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Cr({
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
      children: Br[n]
    }
  );
}
const Mr = {
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Hr({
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
      children: Mr[n]
    }
  );
}
const jr = {
  regular: /* @__PURE__ */ e("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Tr({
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
      children: jr[n]
    }
  );
}
const Zr = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function ot({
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
      children: Zr[n]
    }
  );
}
const Lr = {
  bold: /* @__PURE__ */ e("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Xe({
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
      children: Lr[n]
    }
  );
}
const $r = {
  bold: /* @__PURE__ */ e("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function Rt({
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
      children: $r[n]
    }
  );
}
const Vr = {
  regular: /* @__PURE__ */ e("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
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
      children: Vr[n]
    }
  );
}
const Ir = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Te({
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
      children: Ir[n]
    }
  );
}
const Er = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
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
      children: Er[n]
    }
  );
}
const Rr = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Qe({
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
      children: Rr[n]
    }
  );
}
const _r = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Ke({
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
      children: _r[n]
    }
  );
}
const Dr = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" })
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
      children: Dr[n]
    }
  );
}
const Fr = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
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
      children: Fr[n]
    }
  );
}
const qr = {
  regular: /* @__PURE__ */ e("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: qr[n]
    }
  );
}
const Or = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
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
      children: Or[n]
    }
  );
}
const zr = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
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
      children: zr[n]
    }
  );
}
const Wr = {
  regular: /* @__PURE__ */ e("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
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
      children: Wr[n]
    }
  );
}
const Ur = {
  regular: /* @__PURE__ */ e("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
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
      children: Ur[n]
    }
  );
}
const Yr = {
  regular: /* @__PURE__ */ e("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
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
      children: Yr[n]
    }
  );
}
const Gr = {
  regular: /* @__PURE__ */ e("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
};
function g0({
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
      children: Gr[n]
    }
  );
}
const Xr = {
  regular: /* @__PURE__ */ e("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
};
function b0({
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
      children: Xr[n]
    }
  );
}
const Qr = {
  regular: /* @__PURE__ */ e("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      children: Qr[n]
    }
  );
}
const Kr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
};
function v0({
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
      children: Kr[n]
    }
  );
}
const Jr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
};
function x0({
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
      children: Jr[n]
    }
  );
}
const ei = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function y0({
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
      children: ei[n]
    }
  );
}
const ti = {
  regular: /* @__PURE__ */ e("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function ni({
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
      children: ti[n]
    }
  );
}
const ai = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function w0({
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
      children: ai[n]
    }
  );
}
const ri = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function N0({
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
      children: ri[n]
    }
  );
}
const ii = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function ma({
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
      children: ii[n]
    }
  );
}
const si = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function ua({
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
      children: si[n]
    }
  );
}
const oi = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function bn({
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
      children: oi[n]
    }
  );
}
const li = {
  bold: /* @__PURE__ */ e("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function di({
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
      children: li[n]
    }
  );
}
const ci = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function mi({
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
      children: ci[n]
    }
  );
}
const ui = {
  regular: /* @__PURE__ */ e("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function ha({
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
      children: ui[n]
    }
  );
}
const hi = {
  regular: /* @__PURE__ */ e("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function pa({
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
      children: hi[n]
    }
  );
}
const pi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function Ht({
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
      children: pi[n]
    }
  );
}
const fi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function fa({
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
      children: fi[n]
    }
  );
}
const gi = {
  regular: /* @__PURE__ */ e("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function _t({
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
const bi = {
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function ga({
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
      children: bi[n]
    }
  );
}
const ki = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function vi({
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
      children: ki[n]
    }
  );
}
const xi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function kn({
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
      children: xi[n]
    }
  );
}
const yi = {
  regular: /* @__PURE__ */ e("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function wi({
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
      children: yi[n]
    }
  );
}
const Ni = {
  regular: /* @__PURE__ */ e("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Ai({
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
const Si = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Pi({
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
      children: Si[n]
    }
  );
}
const Bi = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Ci({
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
      children: Bi[n]
    }
  );
}
const Mi = {
  regular: /* @__PURE__ */ e("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function A0({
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
const Hi = {
  regular: /* @__PURE__ */ e("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function S0({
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
const ji = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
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
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function P0({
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
      children: Zi[n]
    }
  );
}
const Li = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function B0({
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
      children: Li[n]
    }
  );
}
const $i = {
  regular: /* @__PURE__ */ e("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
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
      children: $i[n]
    }
  );
}
const Vi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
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
      children: Vi[n]
    }
  );
}
const Ii = {
  regular: /* @__PURE__ */ e("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z" })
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
      children: Ii[n]
    }
  );
}
const Ei = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function Ri({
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
      children: Ei[n]
    }
  );
}
const _i = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function jt({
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
      children: _i[n]
    }
  );
}
const Di = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Fi({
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
      children: Di[n]
    }
  );
}
const qi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function vn({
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
      children: qi[n]
    }
  );
}
const Oi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Dt({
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
      children: Oi[n]
    }
  );
}
const zi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Ft({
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
      children: zi[n]
    }
  );
}
const Wi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function ba({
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
      children: Wi[n]
    }
  );
}
const Ui = {
  regular: /* @__PURE__ */ e("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function Yi({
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
      children: Ui[n]
    }
  );
}
const Gi = {
  regular: /* @__PURE__ */ e("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function Xi({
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
      children: Gi[n]
    }
  );
}
const Qi = {
  regular: /* @__PURE__ */ e("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Ki({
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
      children: Qi[n]
    }
  );
}
const Ji = {
  regular: /* @__PURE__ */ e("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function es({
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
      children: Ji[n]
    }
  );
}
const ts = {
  regular: /* @__PURE__ */ e("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function ns({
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
      children: ts[n]
    }
  );
}
const as = {
  regular: /* @__PURE__ */ e("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function rs({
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
      children: as[n]
    }
  );
}
const is = {
  regular: /* @__PURE__ */ e("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function ss({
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
      children: is[n]
    }
  );
}
const os = {
  regular: /* @__PURE__ */ e("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function ls({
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
      children: os[n]
    }
  );
}
const ds = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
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
      children: ds[n]
    }
  );
}
const cs = {
  regular: /* @__PURE__ */ e("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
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
      children: cs[n]
    }
  );
}
const ms = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function us({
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
const hs = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function ps({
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
      children: hs[n]
    }
  );
}
const fs = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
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
      children: fs[n]
    }
  );
}
const gs = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function bs({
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
      children: gs[n]
    }
  );
}
const ks = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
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
      children: ks[n]
    }
  );
}
const vs = {
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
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
      children: vs[n]
    }
  );
}
const xs = {
  bold: /* @__PURE__ */ e("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function V0({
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
      children: xs[n]
    }
  );
}
const ys = {
  regular: /* @__PURE__ */ e("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function ws({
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
      children: ys[n]
    }
  );
}
const Ns = {
  fill: /* @__PURE__ */ e("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ e("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ e("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function on({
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
      children: Ns[n]
    }
  );
}
const As = {
  regular: /* @__PURE__ */ e("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function Sn({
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
  bold: /* @__PURE__ */ e("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function Ps({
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
      children: Ss[n]
    }
  );
}
const Bs = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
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
      children: Bs[n]
    }
  );
}
const Cs = {
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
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
      children: Cs[n]
    }
  );
}
const Ms = {
  regular: /* @__PURE__ */ e("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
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
      children: Ms[n]
    }
  );
}
const Hs = {
  regular: /* @__PURE__ */ e("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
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
      children: Hs[n]
    }
  );
}
const js = {
  regular: /* @__PURE__ */ e("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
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
      children: js[n]
    }
  );
}
const Ts = {
  regular: /* @__PURE__ */ e("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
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
      children: Ts[n]
    }
  );
}
const Zs = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })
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
      children: Zs[n]
    }
  );
}
const Ls = {
  regular: /* @__PURE__ */ e("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z" })
};
function ka({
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
const $s = {
  regular: /* @__PURE__ */ e("path", { d: "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM49.63,168H90.45l17,45.58A88.35,88.35,0,0,1,49.63,168ZM128,156a16,16,0,1,1,16-16A16,16,0,0,1,128,156Zm20.46,57.59L165.55,168h40.82A88.34,88.34,0,0,1,148.46,213.59ZM128,96a136.38,136.38,0,0,0-88,32.33V128a88,88,0,0,1,176,0v.33A136.38,136.38,0,0,0,128,96Z" })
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
      children: $s[n]
    }
  );
}
const Vs = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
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
      children: Vs[n]
    }
  );
}
const Is = {
  regular: /* @__PURE__ */ e("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
};
function Pn({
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
      children: Is[n]
    }
  );
}
const Es = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
};
function Rs({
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
      children: Es[n]
    }
  );
}
const _s = {
  regular: /* @__PURE__ */ e("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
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
      children: _s[n]
    }
  );
}
const Ds = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" })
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
      children: Ds[n]
    }
  );
}
const Fs = {
  regular: /* @__PURE__ */ e("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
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
      children: Fs[n]
    }
  );
}
const qs = {
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function G0({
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
      children: qs[n]
    }
  );
}
const Os = {
  regular: /* @__PURE__ */ e("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function X0({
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
      children: Os[n]
    }
  );
}
const zs = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function Q0({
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
      children: zs[n]
    }
  );
}
const Ws = {
  regular: /* @__PURE__ */ e("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" })
};
function K0({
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
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function J0({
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
      children: Us[n]
    }
  );
}
const Ys = {
  fill: /* @__PURE__ */ e("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function e1({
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
      children: Ys[n]
    }
  );
}
const Gs = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function t1({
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
      children: Gs[n]
    }
  );
}
const Xs = {
  regular: /* @__PURE__ */ e("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function n1({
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
      children: Xs[n]
    }
  );
}
const Qs = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" })
};
function Ks({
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
      children: Qs[n]
    }
  );
}
const Js = {
  regular: /* @__PURE__ */ e("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
};
function a1({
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
      children: Js[n]
    }
  );
}
const eo = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function r1({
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
      children: eo[n]
    }
  );
}
const to = {
  regular: /* @__PURE__ */ e("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
};
function i1({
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
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function s1({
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
      children: no[n]
    }
  );
}
const ao = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function o1({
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
  regular: /* @__PURE__ */ e("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
};
function l1({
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
  regular: /* @__PURE__ */ e("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
};
function d1({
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
  regular: /* @__PURE__ */ e("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
};
function c1({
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
  regular: /* @__PURE__ */ e("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
};
function m1({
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
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
};
function u1({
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
  regular: /* @__PURE__ */ e("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
};
function h1({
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
  regular: /* @__PURE__ */ e("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
};
function p1({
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
  regular: /* @__PURE__ */ e("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
};
function f1({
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
      children: uo[n]
    }
  );
}
const ho = {
  regular: /* @__PURE__ */ e("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function g1({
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
  regular: /* @__PURE__ */ e("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
};
function b1({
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
  regular: /* @__PURE__ */ e("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
};
function k1({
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
const go = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function v1({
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
      children: go[n]
    }
  );
}
const bo = {
  regular: /* @__PURE__ */ e("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
};
function x1({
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
      children: bo[n]
    }
  );
}
const ko = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
};
function y1({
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
      children: ko[n]
    }
  );
}
const vo = {
  regular: /* @__PURE__ */ e("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
};
function w1({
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
      children: vo[n]
    }
  );
}
const xo = {
  regular: /* @__PURE__ */ e("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
};
function N1({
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
      children: xo[n]
    }
  );
}
const yo = {
  regular: /* @__PURE__ */ e("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
};
function A1({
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
      children: yo[n]
    }
  );
}
const wo = {
  regular: /* @__PURE__ */ e("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
};
function S1({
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
      children: wo[n]
    }
  );
}
const No = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
};
function P1({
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
      children: No[n]
    }
  );
}
const Ao = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function So({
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
      children: Ao[n]
    }
  );
}
const Po = {
  bold: /* @__PURE__ */ e("path", { d: "M214,193.68,145.35,128,214,62.32l.18-.18A20,20,0,0,0,200,28H56A20,20,0,0,0,41.87,62.14l.18.18L110.65,128l-68.6,65.68-.18.18A20,20,0,0,0,56,228H200a20,20,0,0,0,14.14-34.14ZM190,52l-62,59.39L66,52ZM66,204l62-59.39L190,204Z" })
};
function Bo({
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
      children: Po[n]
    }
  );
}
const Co = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,55.51l-32-32a12,12,0,0,0-17,0l-96,96A12,12,0,0,0,84,128v32a12,12,0,0,0,12,12h32a12,12,0,0,0,8.49-3.51l96-96A12,12,0,0,0,232.49,55.51ZM192,49l15,15L196,75,181,60Zm-69,99H108V133l56-56,15,15Zm105-7.43V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28h67.43a12,12,0,0,1,0,24H52V204H204V140.57a12,12,0,0,1,24,0Z" })
};
function Mo({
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
      children: Co[n]
    }
  );
}
const Ho = {
  bold: /* @__PURE__ */ e("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function jo({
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
      children: Ho[n]
    }
  );
}
const To = {
  bold: /* @__PURE__ */ e("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Zo({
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
      children: To[n]
    }
  );
}
const Lo = {
  bold: /* @__PURE__ */ e("path", { d: "M236,137A108.13,108.13,0,1,1,119,20,12,12,0,0,1,121,44,84.12,84.12,0,1,0,212,135,12,12,0,1,1,236,137ZM116,76v52a12,12,0,0,0,12,12h52a12,12,0,0,0,0-24H140V76a12,12,0,0,0-24,0Zm92,20a16,16,0,1,0-16-16A16,16,0,0,0,208,96ZM176,64a16,16,0,1,0-16-16A16,16,0,0,0,176,64Z" })
};
function $o({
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
      children: Lo[n]
    }
  );
}
const Vo = {
  bold: /* @__PURE__ */ e("path", { d: "M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z" })
};
function Io({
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
      children: Vo[n]
    }
  );
}
const Eo = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM116,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Z" })
};
function Ro({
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
      children: Eo[n]
    }
  );
}
const _o = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm84,108a83.6,83.6,0,0,1-16.75,50.28L77.72,60.75A84,84,0,0,1,212,128ZM44,128A83.6,83.6,0,0,1,60.75,77.72L178.28,195.25A84,84,0,0,1,44,128Z" })
};
function Do({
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
      children: _o[n]
    }
  );
}
const B1 = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport"];
function de({
  value: t,
  flow: n,
  debt: a,
  mode: r,
  trimZeros: i = !1,
  direction: s = "none",
  muted: l = !1,
  unknown: c = !1,
  size: m = "md",
  state: h = "idle",
  disabled: p = !1,
  className: u,
  id: g,
  style: f,
  ref: b,
  ...k
}) {
  const { hidden: y } = qe(), w = y && t !== null && t !== void 0, x = typeof t == "number" ? t < 0 : typeof t == "string" ? t.trim().startsWith("-") || t.trim().startsWith("−") : !1;
  let v = s;
  s !== "none" && (x || w) && (x && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders without it (spec 3.1: the value must be >= 0)."), v = "none");
  const N = Be(t, { flow: v === "in" ? "in" : v === "out" ? "out" : n, debt: a, hidden: w, mode: r, trimZeros: i, texts: ge() }), B = [
    "mds-money",
    `mds-money--${m}`,
    m === "lg" ? "mds-number-lg" : "",
    v === "in" ? "mds-money--in" : "",
    l ? "mds-money--muted" : "",
    c ? "mds-money--unknown" : "",
    p ? "mds-money--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return X(() => {
    if (v !== "in" || !b || typeof b == "function") return;
    b.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: direction=in is ignored on HeroSurface - the green does not read on brand-anchor (spec 3.1, criterion 2).");
  }, [v, b]), h === "loading" ? /* @__PURE__ */ e("span", { ref: b, id: g, style: f, className: B, "aria-busy": "true", "data-ds-check": "money", ...k, children: /* @__PURE__ */ e("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ d("span", { ref: b, id: g, style: f, className: B, "data-ds-check": "money", ...k, children: [
    /* @__PURE__ */ d("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      N.debtWord ? /* @__PURE__ */ e("span", { className: "mds-money-debt", children: N.debtWord }) : null,
      !w && c ? /* @__PURE__ */ e("span", { className: "mds-money-unknown-text", children: o("l.unknown_balance") }) : N.missing ? /* @__PURE__ */ e("span", { className: "mds-money-missing", children: ge().missingGlyph }) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ e("bdi", { className: "mds-money-value", dir: "ltr", children: N.hidden ? ge().hiddenGlyph : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ d("span", { className: "mds-money-integer", children: [
            N.sign,
            N.int
          ] }),
          N.frac ? /* @__PURE__ */ e("span", { className: "mds-money-fraction", children: N.frac }) : null
        ] }) }),
        /* @__PURE__ */ e("span", { className: "mds-money-unit", children: N.unit })
      ] })
    ] }, w ? "hidden" : "shown"),
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: w || !c ? N.aria : o("l.unknown_balance") })
  ] });
}
const C1 = [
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
function Fo({
  onChange: t,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const { hidden: m, visible: h } = qe(), p = m ? Tr : Hr, u = o(m ? "button.showAmounts" : "button.hideAmounts"), g = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: l,
      id: i,
      style: s,
      "data-ds-check": "amount-visibility-toggle",
      ...c,
      type: "button",
      className: g,
      "aria-label": u,
      disabled: n,
      onClick: () => t?.(!h),
      children: /* @__PURE__ */ e(p, { size: 24 })
    }
  );
}
const M1 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function H1({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: c,
  style: m,
  ref: h,
  "aria-label": p,
  ...u
}) {
  const g = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    i ? "mds-checkbox--disabled" : "",
    s === "error" ? "mds-checkbox--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("label", { ref: h, id: c, style: m, className: g, "data-ds-check": "checkbox", ...u, children: [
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
    /* @__PURE__ */ e("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 14 }) }),
    /* @__PURE__ */ d("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-checkbox-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ e("span", { className: "mds-checkbox-error mds-type-caption", children: o("checkbox.tickThis") }) : null
  ] });
}
const j1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function T1({
  label: t,
  items: n,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const u = Je(), g = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: h, id: c, style: m, className: g, "data-ds-check": "radio", ...p, children: [
    /* @__PURE__ */ e("span", { className: "mds-radio-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": t, children: n.map((f) => {
      const b = f.value === a;
      return /* @__PURE__ */ d("div", { className: "mds-radio-item", "data-ds-check": "radio", children: [
        /* @__PURE__ */ d("label", { className: "mds-control-row mds-radio-row", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "radio",
              className: "mds-radio-input mds-sr-input",
              name: u,
              checked: b,
              disabled: i || f.disabled,
              onChange: () => r?.(f.value)
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-radio-dot" }) }),
          /* @__PURE__ */ d("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-radio-row-label mds-type-body", children: f.label }),
            f.caption ? /* @__PURE__ */ e("span", { className: "mds-radio-caption mds-type-caption", children: f.caption }) : null
          ] })
        ] }),
        b && f.reveal !== void 0 ? /* @__PURE__ */ e("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ e("div", { className: "mds-radio-reveal-content", children: f.reveal }) }) : null
      ] }, f.value);
    }) }),
    s === "error" ? /* @__PURE__ */ e("span", { className: "mds-radio-error mds-type-caption", children: o("radio.choose").replace("{label}", t) }) : null
  ] });
}
const Z1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function qo({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: l,
  style: c,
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
  return /* @__PURE__ */ d("label", { ref: m, id: l, style: c, className: p, "data-ds-check": "toggle", ...h, children: [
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
    /* @__PURE__ */ d("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-toggle-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-toggle-track", children: /* @__PURE__ */ e("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ e(Te, { size: 14 }) }) }) })
  ] });
}
const L1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function va({
  label: t,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = a.length > 0, u = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: m, id: l, style: c, className: u, "data-ds-check": "search-field", ...h, children: [
    /* @__PURE__ */ e(ca, { size: 20 }),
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
        onChange: (g) => r?.(g.target.value)
      }
    ),
    p ? /* @__PURE__ */ e(
      Oo,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Oo({ onClear: t }) {
  const { isPressed: n, pressProps: a } = U({ onPress: t });
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "search-field",
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": o("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ e(Qe, { size: 20 })
    }
  );
}
const $1 = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function gt({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: l = !1,
  optional: c = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = Je(), b = Ye(() => `${f}-error`, [f]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    l ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { id: h, style: p, className: k, "data-ds-check": "text-area", ...g, children: [
    /* @__PURE__ */ d("label", { className: "mds-text-area-label mds-type-label", htmlFor: h ?? f, children: [
      t,
      c ? /* @__PURE__ */ e("span", { className: "mds-text-area-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "textarea",
      {
        ref: u,
        id: h ?? f,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: l,
        placeholder: i,
        "aria-multiline": "true",
        "aria-invalid": s === "error" || void 0,
        "aria-describedby": s === "error" ? b : void 0,
        enterKeyHint: "enter",
        onChange: (y) => r?.(y.target.value),
        onInput: (y) => {
          const w = y.currentTarget;
          w.style.height = "auto", w.style.height = `${w.scrollHeight}px`;
        }
      }
    ),
    s === "error" ? /* @__PURE__ */ d("span", { id: b, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ e(Ke, { size: 16 }),
      /* @__PURE__ */ e("span", { children: n })
    ] }) : n ? /* @__PURE__ */ e("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ e("span", { children: n }) }) : null
  ] });
}
const V1 = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], Bn = 1632, zo = 1641, Wo = 1643;
function Uo(t) {
  let n = "", a = !1;
  for (const i of t) {
    const s = i.codePointAt(0);
    if (s >= Bn && s <= zo) {
      const l = String(s - Bn);
      n = r(n, l);
      continue;
    }
    if (i >= "0" && i <= "9") {
      n = r(n, i);
      continue;
    }
    if ((s === Wo || i === "." || i === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
function xa({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: l = !1,
  className: c,
  id: m,
  style: h,
  ref: p,
  useSystemKeyboard: u = !0,
  allowZero: g = !1,
  ...f
}) {
  const [b, k] = C(!1), y = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    l ? "mds-amount-field--draft" : "",
    c
  ].filter(Boolean).join(" "), w = b || a === "" ? a : Be(a, { mode: "detailed", texts: ge() }).int + Be(a, { mode: "detailed", texts: ge() }).frac, x = (S) => S === "" || !/^[0.]+$/.test(S) ? !1 : !g, v = (S) => {
    if (S.includes("-") || S.includes("−")) return;
    const N = Uo(S);
    x(N) || r?.(N);
  };
  return /* @__PURE__ */ d("div", { id: m, style: h, className: y, "data-ds-check": "amount-field", ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-amount-field-label mds-type-label", children: t }),
    /* @__PURE__ */ d("div", { className: "mds-amount-field-box", children: [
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
      /* @__PURE__ */ e("span", { className: "mds-amount-field-unit", children: ge().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const I1 = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], Ie = {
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
function Ee({ value: t, label: n, style: a, disabled: r, onPress: i }) {
  const { isPressed: s, pressProps: l } = U({ onPress: i, disabled: r }), c = [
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
      className: c,
      style: a,
      "aria-label": o(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...l,
      children: /* @__PURE__ */ e("span", { className: "mds-keypad-key-label mds-number-lg", children: t })
    }
  );
}
function Yo({ style: t, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = U({ onPress: a, onLongPress: r, disabled: n }), l = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    i ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: l,
      style: t,
      "aria-label": o("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...s,
      children: /* @__PURE__ */ e(Ri, { size: 24 })
    }
  );
}
function Go({
  value: t = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const h = t.includes("."), p = h ? (t.split(".")[1] ?? "").length : 0, u = h && p >= 3, g = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), f = (b) => r || b === "." && h || b !== "." && u;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: s,
      style: l,
      className: g,
      dir: "ltr",
      role: "group",
      "aria-label": o("keypad.srGroup"),
      "data-value": t,
      "data-ds-check": "amount-keypad",
      ...m,
      children: [
        /* @__PURE__ */ e(Ee, { value: "1", label: Ie[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: f("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ e(Ee, { value: "2", label: Ie[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: f("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ e(Ee, { value: "3", label: Ie[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: f("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ e(
          Yo,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ e(Ee, { value: "4", label: Ie[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: f("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ e(Ee, { value: "5", label: Ie[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: f("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ e(Ee, { value: "6", label: Ie[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: f("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ e(Ee, { value: "7", label: Ie[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: f("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ e(Ee, { value: "8", label: Ie[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: f("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ e(Ee, { value: "9", label: Ie[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: f("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ e(Ee, { value: ".", label: Ie["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: f("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ e(Ee, { value: "0", label: Ie[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: f("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ e(Ee, { value: "000", label: Ie["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: f("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const E1 = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], et = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function R1({
  value: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const h = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), p = (u, g) => {
    const f = u === void 0 ? -1 : et.findIndex((b) => b.value === u);
    return et[(f + g + et.length) % et.length] ?? et[0];
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: s,
      style: l,
      className: h,
      role: "radiogroup",
      "aria-label": o("movementType.srGroup"),
      "data-value": t ?? "",
      "data-ds-check": "movement-type-control",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-segmented", children: et.map((u) => /* @__PURE__ */ e(
          Xo,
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
function Xo({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: l } = U({ onPress: () => r?.(t.value), disabled: a }), c = [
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
      className: c,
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
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[et.findIndex((f) => f.value === p.value)]?.focus();
      },
      ...l,
      children: /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: o(t.word) })
    }
  );
}
const _1 = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function we({
  label: t,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: i,
  variant: s = "plain",
  className: l,
  id: c,
  style: m,
  ref: h,
  children: p,
  ...u
}) {
  const { isPressed: g, pressProps: f } = U({ onPress: n, onLongPress: a, disabled: r }), { density: b } = pn(), y = [
    "mds-icon-button",
    (i ?? b) === "large" ? "mds-icon-button--large" : "",
    s === "secondary" ? "mds-icon-button--secondary" : "",
    g ? "mds-icon-button--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: h,
      id: c,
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
const D1 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function be({
  variant: t = "primary",
  mode: n = "surface",
  tone: a,
  size: r = "md",
  density: i,
  loading: s = !1,
  saveState: l = "idle",
  onSaveShown: c,
  leading: m,
  trailing: h,
  onPress: p,
  onLongPress: u,
  disabled: g = !1,
  className: f,
  id: b,
  style: k,
  ref: y,
  children: w,
  ...x
}) {
  const v = l === "sending", S = s || v, { isPressed: N, pressProps: B } = U({
    onPress: p,
    onLongPress: u,
    disabled: g || S
  }), A = la(S), M = l === "saved", P = H(c);
  X(() => {
    P.current = c;
  }, [c]);
  const j = H({ timer: null, fired: !0 });
  X(() => {
    if (!M || j.current.timer !== null && !j.current.fired) return;
    const R = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, D = R ? je.motion["save-hold-reduced"].ms : je.motion["save-hold"].ms, z = R ? D : je.motion["check-draw"].ms + D, Z = { timer: null, fired: !1 };
    Z.timer = window.setTimeout(() => {
      Z.fired = !0, j.current = { timer: null, fired: !0 }, P.current?.();
    }, z), j.current = Z;
  }, [M]), X(() => {
    l === "failed" && j.current.timer !== null && !j.current.fired && (window.clearTimeout(j.current.timer), j.current = { timer: null, fired: !0 });
  }, [l]);
  const _ = pn().density, V = i ?? _, E = [
    "mds-button",
    `mds-button--${t}`,
    `mds-button--${r}`,
    V === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    a === "anchor" && t === "secondary" ? "mds-button--tone-anchor" : "",
    N ? "mds-button--pressed" : "",
    v ? "mds-button--saving" : "",
    M ? "mds-button--saved" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: y,
      id: b,
      style: k,
      "data-ds-check": "button",
      ...x,
      ...B,
      type: "button",
      className: E,
      disabled: g,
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
        M ? (
          /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
              revealed by the check-draw clip — left to right, never
              mirrored; reduced motion lands it complete. The polite
              announcement rides sr.saved. */
          /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ e("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 20, className: "mds-button-check" }) }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", role: "status", children: o("sr.saved") })
          ] })
        ) : null
      ]
    }
  );
}
const F1 = [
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
], xn = /* @__PURE__ */ new Set();
function Qo(t) {
  xn.add(t);
}
function Ko(t) {
  xn.delete(t);
}
function Jo() {
  return xn.size;
}
const vt = /* @__PURE__ */ new Set(), ya = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    ya.seen = !0;
  },
  !0
);
const Ct = { until: 0 }, el = 250;
typeof document < "u" && (document.addEventListener(
  "pointerdown",
  () => {
    Ct.until = 0;
  },
  !0
), document.addEventListener(
  "click",
  (t) => {
    performance.now() > Ct.until || (Ct.until = 0, !t.isTrusted) || t.target?.closest?.(".mds-sheet") || (t.stopImmediatePropagation(), t.preventDefault());
  },
  !0
));
function ke({
  label: t,
  variant: n = "detail",
  size: a = "auto",
  children: r,
  pages: i,
  onPageChange: s,
  header: l,
  headerActions: c,
  hideClose: m = !1,
  onDismiss: h,
  onClosed: p,
  className: u,
  id: g,
  style: f,
  ref: b,
  ...k
}) {
  const y = a === "full", w = H(null), x = H(null), [v, S] = C(0), [N, B] = C(!1), [A, M] = C(!1), [P, j] = C(!1), _ = H(0), V = H(0), E = H(0), R = H(null), D = H(null), z = H(null), {
    onPointerDownCapture: Z,
    onPointerUpCapture: T,
    ...$
  } = k, Y = H(h);
  X(() => {
    Y.current = h;
  }, [h]);
  const q = H(p);
  X(() => {
    q.current = p;
  }, [p]);
  const G = he(() => {
    R.current?.focus?.(), Y.current(), q.current?.();
  }, []), re = he(() => {
    y && (R.current = document.activeElement ?? null);
  }, [y]), [ce] = C(() => /* @__PURE__ */ Symbol("sheet")), [se] = C(() => (vt.add(ce), vt.size >= 2 || Jo() > 0 ? 2 : 1));
  X(
    () => () => {
      vt.delete(ce);
    },
    [ce]
  );
  const ae = () => {
    const I = w.current?.querySelector(".mds-sheet-panel");
    return I ? I.getBoundingClientRect().height * 0.3 : 0;
  }, [oe, Se] = C(0), Ce = H(0), Me = i !== void 0 && i.length > 0;
  X(() => {
    Ce.current = oe, s?.(oe);
  }, [oe, s]);
  const He = he(() => {
    if (A) return;
    y || (R.current = document.activeElement ?? null), M(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (L) => setTimeout(() => L(performance.now()), 0))(() => {
      const L = w.current?.querySelector(".mds-sheet-panel");
      if (!L) {
        G();
        return;
      }
      const J = getComputedStyle(L).transitionDuration, ne = J && J !== "0s" && J !== "";
      if (L.style.transform = "translateY(100%)", !ne) {
        G();
        return;
      }
      const le = String(J).split(",");
      let Ae = 0;
      for (const Ve of le) {
        const at = parseFloat(Ve);
        Number.isNaN(at) || (Ae = Math.max(Ae, Ve.includes("ms") ? at : at * 1e3));
      }
      let Le = !1;
      const We = () => {
        Le || (Le = !0, L.removeEventListener("transitionend", $e), clearTimeout(Ue), G());
      }, $e = (Ve) => {
        Ve.target === L && We();
      }, Ue = setTimeout(We, Math.ceil(Ae * 1.25) + 40);
      L.addEventListener("transitionend", $e);
    });
  }, [A, G, y]), O = he(() => {
    if (Me && Ce.current > 0) {
      Se((I) => Math.max(0, I - 1));
      return;
    }
    He();
  }, [Me, He]), pe = H(() => {
  });
  X(() => {
    pe.current = O;
  }, [O]);
  const ie = (I) => {
    if (!N) return;
    const L = performance.now(), J = L - E.current;
    J > 0 && (_.current = (I.clientY - V.current) / J), V.current = I.clientY, E.current = L, S(Math.max(0, I.clientY - te.current));
  }, te = H(0), K = (I) => {
    const L = I.target, J = w.current?.querySelector(".mds-sheet-body");
    if (!(J?.contains(L) && J && J.scrollTop > 0)) {
      if (A) {
        const le = w.current?.querySelector(".mds-sheet-panel");
        le && (le.style.transform = v ? `translateY(${v}px)` : ""), M(!1);
      }
      _.current = 0, V.current = I.clientY, E.current = performance.now(), B(!0), I.currentTarget.setPointerCapture?.(I.pointerId);
    }
  }, me = () => {
    if (!N) return;
    B(!1);
    const I = v > ae(), L = _.current > 0.6;
    I || L ? O() : S(0);
  };
  X(() => {
    const I = (L) => {
      if (L.key !== "Escape") return;
      let J = null;
      for (const ne of vt) J = ne;
      J === ce && O();
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I);
  }, [O, ce]), X(() => {
    if (!y) return;
    const I = w.current?.querySelector(".mds-sheet-body");
    if (!I) return;
    const L = () => j(I.scrollTop > 0);
    return I.addEventListener("scroll", L, { passive: !0 }), () => I.removeEventListener("scroll", L);
  }, [y]), X(() => {
    if (!y) return;
    re();
    const I = typeof requestAnimationFrame == "function" ? (ne) => requestAnimationFrame(() => ne()) : (ne) => setTimeout(ne, 0), L = typeof cancelAnimationFrame == "function" ? (ne) => cancelAnimationFrame(ne) : (ne) => clearTimeout(ne), J = I(() => x.current?.focus());
    return () => L(J);
  }, []), X(() => {
    if (!y) return;
    const I = w.current;
    if (!I || typeof window > "u" || typeof document > "u" || getComputedStyle(I).position !== "fixed") return;
    const L = [];
    let J = I.parentElement;
    for (; J; ) {
      for (const ne of Array.from(J.parentElement?.children ?? []))
        ne !== J && ne instanceof HTMLElement && !ne.contains(I) && (ne.setAttribute("inert", ""), L.push(ne));
      J = J.parentElement;
    }
    return () => {
      for (const ne of L) ne.removeAttribute("inert");
    };
  }, []);
  const fe = H(null), ue = H(0), W = H(0);
  X(() => {
    if (ue.current = performance.now(), typeof document > "u") return;
    const I = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-sheet-open-settle-ms"
    ) ?? "", L = parseFloat(I);
    W.current = Number.isNaN(L) ? 0 : I.includes("ms") ? L : L * 1e3;
  }, []);
  const Q = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    n === "full" ? "mds-sheet--full" : "",
    y ? "mds-sheet--size-full" : "",
    se === 2 ? "mds-sheet--stacked" : "",
    N ? "mds-sheet--dragging" : "",
    A ? "mds-sheet--closing" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: (I) => {
        w.current = I, I && (I.close = () => pe.current()), typeof b == "function" ? b(I) : b && (b.current = I);
      },
      id: g,
      style: f,
      className: Q,
      "data-ds-sheet-level": String(se),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": Me ? i[oe].title : t,
      "data-ds-check": "sheet",
      onPointerDownCapture: (I) => {
        D.current = z.current?.contains(I.target) ? I.pointerId : null, Z?.(I);
      },
      onPointerUpCapture: (I) => {
        D.current === I.pointerId && (Ct.until = performance.now() + el), D.current = null, T?.(I);
      },
      ...$,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (I) => {
              fe.current = I.pointerId;
            },
            onPointerUp: (I) => {
              fe.current === I.pointerId && (fe.current = null, !(performance.now() - ue.current < W.current) && O());
            },
            onPointerCancel: () => {
              fe.current = null;
            },
            onClick: () => {
              ya.seen || performance.now() - ue.current < W.current || O();
            }
          }
        ),
        /* @__PURE__ */ d(
          "div",
          {
            ref: z,
            className: "mds-sheet-panel",
            style: v ? { transform: `translateY(${v}px)` } : void 0,
            children: [
              y ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ d("header", { className: P ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ d(be, { variant: "text", className: "mds-sheet-back", onPress: O, children: [
                    /* @__PURE__ */ e(ot, {}),
                    o("a.back")
                  ] }),
                  /* @__PURE__ */ e(
                    "h2",
                    {
                      ref: x,
                      className: "mds-sheet-title-full mds-type-label-strong",
                      tabIndex: -1,
                      children: t
                    }
                  )
                ] })
              ) : /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ d(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (I) => {
                      te.current = I.clientY - v, K(I);
                    },
                    onPointerMove: ie,
                    onPointerUp: me,
                    onPointerCancel: me,
                    children: [
                      /* @__PURE__ */ e("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ d("header", { className: "mds-sheet-header", children: [
                        Me && oe > 0 ? (
                          /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                           * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                           * الأولى. */
                          /* @__PURE__ */ d(
                            be,
                            {
                              variant: "text",
                              className: "mds-sheet-page-back",
                              onPress: O,
                              children: [
                                /* @__PURE__ */ e(ot, {}),
                                o("a.back")
                              ]
                            }
                          )
                        ) : null,
                        l !== void 0 ? l : /* @__PURE__ */ e("h2", { className: "mds-sheet-title mds-type-title-section", children: Me ? i[oe].title : t })
                      ] })
                    ]
                  }
                ),
                m ? null : /* @__PURE__ */ e("div", { className: "mds-sheet-close", children: /* @__PURE__ */ e(we, { label: o("sheet.close"), onPress: O, children: /* @__PURE__ */ e(gn, {}) }) }),
                c ? /* @__PURE__ */ e("div", { className: "mds-sheet-actions", children: c }) : null
              ] }),
              /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: Me ? /* @__PURE__ */ e(
                "div",
                {
                  className: "mds-sheet-pages",
                  "data-ds-sheet-page": String(oe),
                  children: i.map((I, L) => /* @__PURE__ */ e(
                    "section",
                    {
                      className: [
                        "mds-sheet-page",
                        L === oe ? "mds-sheet-page--current" : "",
                        L < oe ? "mds-sheet-page--before" : ""
                      ].filter(Boolean).join(" "),
                      style: { "--ds-page-offset": String(L - oe) },
                      "aria-label": I.title,
                      "aria-hidden": L === oe ? void 0 : !0,
                      tabIndex: -1,
                      ref: void 0,
                      children: I.content
                    },
                    I.title
                  ))
                }
              ) : r })
            ]
          }
        )
      ]
    }
  );
}
const q1 = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], tl = Ze("motion.response-max-ms");
function wa({
  label: t,
  value: n,
  onChange: a,
  min: r,
  max: i,
  step: s = 1,
  fractional: l = !1,
  unit: c,
  disabled: m = !1,
  className: h,
  id: p,
  style: u,
  ref: g,
  ...f
}) {
  const b = r ?? (l ? 1 : 0), k = n ?? b, y = m || (l ? k - 1 < b : k <= b), w = m || i !== void 0 && k >= i, x = () => String(l ? parseFloat(k.toFixed(3)) : k), [v, S] = C(!1), [N, B] = C(null), A = (T) => {
    const $ = N ?? String(parseFloat(k.toFixed(3)));
    let Y;
    if (T === "backspace")
      Y = $.slice(0, -1);
    else {
      Y = $ + T;
      const G = Y.split(".");
      if (G.length > 2 || G[1] !== void 0 && G[1].length > 3) return;
    }
    B(Y);
    const q = Number.parseFloat(Y);
    Number.isFinite(q) && (q < b || i !== void 0 && q > i || a?.(parseFloat(q.toFixed(3))));
  }, [M, P] = C(null), j = M ?? String(k), _ = H(null), V = H(() => {
  }), E = H(n), R = he(() => {
    _.current !== null && (clearInterval(_.current), _.current = null);
  }, []), D = he(
    (T) => {
      P(null);
      const $ = E.current ?? b, Y = l ? $ + T : $ + T * s;
      Y < b || i !== void 0 && Y > i || a?.(Number.isInteger(Y) ? Y : Number(Y.toFixed(3)));
    },
    [b, i, s, a, l]
  );
  X(() => {
    V.current = D, E.current = n;
  });
  const z = he((T) => {
    R(), V.current(T), _.current = setInterval(() => V.current(T), tl);
  }, [R]);
  X(() => R, [R]);
  const Z = ["mds-quantity-stepper", m ? "mds-quantity-stepper--disabled" : "", h].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: g,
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
          Cn,
          {
            icon: /* @__PURE__ */ e(Fi, { size: 20 }),
            name: o("quantity.decrease"),
            disabled: y,
            step: () => D(-1),
            startRepeat: () => z(-1),
            stopRepeat: R
          }
        ),
        l ? (
          // MANAGE §3.3 ن-خ17: the value opens the keypad (decimal point,
          // ≤3 places) — no direct typing. The announced value carries the
          // unit («2.5 كغ», §3.3-3).
          /* @__PURE__ */ d("span", { className: "mds-quantity-stepper-valuebox", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "mds-quantity-stepper-value mds-type-amount-row",
                disabled: m,
                "aria-label": c ? `${t} ${x()} ${c}` : `${t} ${x()}`,
                "data-ds-check": "quantity-value",
                onClick: () => S(!0),
                children: x()
              }
            ),
            c ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: c }) : null
          ] })
        ) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": t,
              value: j,
              disabled: m,
              onFocus: () => P(String(k)),
              onChange: (T) => {
                const $ = T.currentTarget.value;
                P($);
                const Y = Number.parseInt($, 10);
                Number.isFinite(Y) && Y >= b && (i === void 0 || Y <= i) && a?.(Y);
              },
              onBlur: () => {
                const T = Number.parseInt(M ?? "", 10), $ = Number.isFinite(T) ? Math.min(Math.max(T, b), i ?? Number.MAX_SAFE_INTEGER) : k, Y = Math.round($ / s) * s, q = Math.min(Math.max(Y, b), i ?? Number.MAX_SAFE_INTEGER);
                q !== k && a?.(q), P(null);
              }
            }
          ),
          c ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: c }) : null
        ] }),
        /* @__PURE__ */ e(
          Cn,
          {
            icon: /* @__PURE__ */ e(jt, { size: 20 }),
            name: o("quantity.increase"),
            disabled: w,
            step: () => D(1),
            startRepeat: () => z(1),
            stopRepeat: R
          }
        ),
        l && v ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ e(
            ke,
            {
              label: t,
              variant: "form",
              onDismiss: () => {
                S(!1), B(null);
              },
              children: /* @__PURE__ */ e(
                Go,
                {
                  value: N ?? String(parseFloat(k.toFixed(3))),
                  onChange: A,
                  onLongPress: () => {
                    B(null), a?.(b);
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
function Cn({
  icon: t,
  name: n,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: l, pressProps: c } = U({
    onPress: r,
    onLongPress: i,
    disabled: a
  }), m = [
    "mds-quantity-stepper-button",
    l ? "mds-quantity-stepper-button--pressed" : ""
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
      ...c,
      onPointerUp: (h) => {
        s(), c.onPointerUp(h);
      },
      onPointerCancel: (h) => {
        s(), c.onPointerCancel(h);
      },
      children: t
    }
  );
}
const O1 = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], nl = {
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
function Oe(t) {
  if (!t) return;
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > yn(i, r)))
    return { year: i, month: r, day: a };
}
function yn(t, n) {
  return new Date(Date.UTC(t, n, 0)).getUTCDate();
}
function ye(t) {
  return `${ht(t.day)}/${ht(t.month)}/${t.year}`;
}
function Pe(t) {
  return Math.floor(Date.UTC(t.year, t.month - 1, t.day) / 864e5);
}
function tt(t) {
  const n = new Date(t * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function _e(t) {
  const n = Oe(t);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function ht(t) {
  return t < 10 ? `0${t}` : String(t);
}
function al(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function Na(t, n) {
  const a = (al(t) - n + 7) % 7;
  return tt(Pe(t) - a);
}
function Aa(t) {
  return { year: t.year, month: t.month, day: 1 };
}
function rl(t) {
  return { year: t.year, month: t.month, day: yn(t.year, t.month) };
}
function qt(t, n) {
  const a = Oe(t.start);
  if (!a) return t;
  if (t.size === "week")
    return { ...t, start: ye(Na(a, n)) };
  if (t.size === "month")
    return { ...t, start: ye(Aa(a)) };
  if (t.size === "custom") {
    const r = Oe(t.end ?? t.start) ?? a, [i, s] = Pe(a) <= Pe(r) ? [a, r] : [r, a];
    return { size: "custom", start: ye(i), end: ye(s) };
  }
  return { ...t, start: ye(a) };
}
function Tt(t) {
  const n = Oe(t.start);
  return n ? t.size === "day" ? n : t.size === "week" ? tt(Pe(n) + 6) : t.size === "month" ? rl(n) : Oe(t.end ?? t.start) ?? n : bt();
}
function Mn(t, n, a) {
  const r = qt(t, n), i = Oe(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, l = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: ye(l) };
  }
  if (r.size === "week")
    return { size: "week", start: ye(tt(Pe(i) + a * 7)) };
  if (r.size === "custom") {
    const s = Pe(Tt(r)) - Pe(i) + 1, l = a * s;
    return {
      size: "custom",
      start: ye(tt(Pe(i) + l)),
      end: ye(tt(Pe(Tt(r)) + l))
    };
  }
  return { size: "day", start: ye(tt(Pe(i) + a)) };
}
function il(t, n, a) {
  return t === "month" ? { size: "month", start: ye(Aa(a)) } : t === "week" ? { size: "week", start: ye(Na(a, n)) } : { size: "day", start: ye(a) };
}
function sl(t, n) {
  return _e(t.start) === _e(n.start) && t.size === n.size;
}
function bt() {
  const t = /* @__PURE__ */ new Date();
  return { year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() };
}
function Zt(t) {
  return o(nl[t]);
}
function Lt(t) {
  return `${t.day} ${Zt(t.month)}`;
}
function Sa(t, n, a = bt()) {
  const r = qt(t, n), i = Oe(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = Tt(r);
  return r.size === "month" ? {
    text: `${ht(i.month)}/${i.year}`,
    spoken: `${Zt(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${Hn(i)} – ${Hn(s)}`,
    spoken: `${Lt(i)} ${o("period.spokenTo")} ${jn(s, i)}`
  } : r.size === "custom" ? {
    text: `${ye(i)} – ${ye(s)}`,
    spoken: `${Lt(i)} ${o("period.spokenTo")} ${jn(s, i)}`
  } : {
    text: Pe(i) === Pe(a) ? o("dateWord.today") : ye(i),
    spoken: `${i.day} ${Zt(i.month)} ${i.year}`
  };
}
function Hn(t) {
  return `${ht(t.day)}/${ht(t.month)}`;
}
function jn(t, n) {
  return t.year !== n.year ? `${Lt(t)} ${t.year} ${n.year}` : t.month !== n.month ? `${Lt(t)} ${t.year}` : `${t.day} ${Zt(t.month)} ${t.year}`;
}
const ln = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Pa = {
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
function Tn(t) {
  return t === void 0 ? { count: 0, attention: !1 } : typeof t == "number" ? { count: t, attention: !1 } : { count: 1, attention: t.attention === !0 };
}
function Ba({
  month: t,
  value: n,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: l = "single",
  cellShape: c = "circle",
  today: m,
  collapsible: h = !1,
  collapsed: p,
  onCollapsedChange: u,
  onChange: g,
  className: f,
  id: b,
  style: k,
  ref: y,
  ...w
}) {
  const x = Ye(() => {
    if (m !== void 0) {
      const Z = /^(\d{4})-(\d{2})-(\d{2})$/.exec(m);
      if (Z) return { year: +Z[1], month: +Z[2], day: +Z[3] };
    }
    return bt();
  }, [m]), v = Ye(() => {
    const Z = t.split("/");
    if (Z.length === 2) {
      const T = Number.parseInt(Z[1], 10), $ = Number.parseInt(Z[0], 10);
      if (Number.isFinite(T) && Number.isFinite($) && $ >= 1 && $ <= 12)
        return { year: T, month: $ };
    }
    return { year: x.year, month: x.month };
  }, [t, x.year, x.month]), S = Ye(
    () => dl(v.year, v.month, s),
    [v.year, v.month, s]
  ), N = l === "single" && typeof n == "string" ? n : void 0, B = l === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [A, M] = C(!1), P = p ?? A, j = (Z) => {
    p === void 0 && M(Z), u?.(Z);
  }, _ = N ?? B?.start ?? void 0, V = Ye(() => {
    const Z = _ ?? ye(x);
    return S.findIndex((T) => T.some(($) => $ !== null && $.date === Z));
  }, [S, _, x]), E = S.flat().find((Z) => Z !== null)?.date, R = [
    "mds-month-grid",
    `mds-month-grid--${l}`,
    `mds-month-grid--${c}`,
    h ? "mds-month-grid--collapsible" : "",
    P ? "mds-month-grid--collapsed" : "",
    f
  ].filter(Boolean).join(" "), D = o("month.srGrid", { month: o(Pa[v.month]), year: v.year }), z = (Z) => {
    if (l === "single") {
      g?.(Z.date);
      return;
    }
    if (l === "range") {
      if (B === void 0 || B.start === void 0 || B.end !== void 0) {
        g?.({ start: Z.date });
        return;
      }
      if (_e(Z.date) <= _e(B.start)) {
        g?.({ start: Z.date });
        return;
      }
      g?.({ start: B.start, end: Z.date });
    }
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: y,
      id: b,
      style: k,
      className: R,
      role: "grid",
      "aria-label": D,
      "data-month": `${String(v.month).padStart(2, "0")}/${v.year}`,
      onKeyDown: l === "view" ? void 0 : (Z) => ul(Z),
      "data-ds-check": "month-grid",
      ...w,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-month-days", role: "row", children: ln.map((Z, T) => /* @__PURE__ */ e("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: o(ln[(T + s) % 7]) }, T)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-month-body",
            ...P ? { "data-collapsed-week": V } : {},
            children: (P ? [S[V >= 0 ? V : 0]] : S).map(
              (Z, T) => /* @__PURE__ */ e(
                "div",
                {
                  className: ["mds-month-week", P ? "mds-month-week--collapsed" : ""].filter(Boolean).join(" "),
                  role: "row",
                  style: P && T === 0 && V > 0 ? { transform: "translateY(0)" } : void 0,
                  children: Z.map(($, Y) => {
                    if (!$)
                      return /* @__PURE__ */ e("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, Y);
                    const q = $.date === E;
                    return /* @__PURE__ */ e(
                      ll,
                      {
                        day: $,
                        selected: N === $.date,
                        rangeStart: B?.start === $.date,
                        rangeEnd: B?.end === $.date,
                        inRange: B?.start !== void 0 && B?.end !== void 0 && _e(B.start) <= _e($.date) && _e($.date) <= _e(B.end),
                        count: Tn(a?.[$.date]).count,
                        attention: Tn(a?.[$.date]).attention,
                        cellShape: c,
                        collapsed: P,
                        disabled: r !== void 0 && _e($.date) < _e(r) || i !== void 0 && _e($.date) > _e(i),
                        focusable: q,
                        mode: l,
                        isToday: Pe($) === Pe(x),
                        onPick: z
                      },
                      $.date
                    );
                  })
                },
                T
              )
            )
          }
        ),
        h ? /* @__PURE__ */ e(ol, { collapsed: P, onToggle: () => j(!P) }) : null
      ]
    }
  );
}
function ol({ collapsed: t, onToggle: n }) {
  const { isPressed: a, pressProps: r } = U({ onPress: n }), i = o(t ? "month.expandToMonth" : "month.collapseToWeek");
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
function ll({
  day: t,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  attention: l,
  cellShape: c,
  collapsed: m,
  disabled: h,
  focusable: p,
  mode: u,
  isToday: g,
  onPick: f
}) {
  const b = u !== "view" && !h, { isPressed: k, pressProps: y } = U({
    onPress: () => f(t),
    disabled: !b
  }), w = c === "square", x = c === "plain", v = w ? 1 : s, S = cl(t, g, s, l, w), N = [
    "mds-month-cell-button",
    m ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    g ? "mds-month-cell-button--today" : "",
    k ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), B = x && v < 1 ? null : /* @__PURE__ */ d(
    "span",
    {
      className: [
        "mds-month-dots",
        v >= 1 ? "" : "mds-month-dots--empty",
        w && l ? "mds-month-dots--attention" : ""
      ].filter(Boolean).join(" "),
      "aria-hidden": "true",
      children: [
        v >= 1 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
        v >= 2 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
        v >= 3 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null
      ]
    }
  ), A = w ? /* @__PURE__ */ d("span", { className: "mds-month-square", "data-ds-check": "month-grid-day-square", children: [
    /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }),
    B
  ] }) : x ? /* @__PURE__ */ e("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) }) : /* @__PURE__ */ e("span", { className: "mds-month-mark", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) });
  return /* @__PURE__ */ e("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || i ? !0 : void 0, children: u === "view" ? /* @__PURE__ */ d("span", { className: "mds-month-cell-static", "data-day": t.date, children: [
    A,
    w ? null : B
  ] }) : /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: N,
      "aria-label": S,
      disabled: h,
      tabIndex: p ? 0 : -1,
      "data-day": t.date,
      ...b ? y : {},
      children: [
        A,
        w ? null : B
      ]
    }
  ) });
}
function dl(t, n, a) {
  const r = yn(t, n), i = (new Date(Date.UTC(t, n - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let c = 0; c < i; c += 1) s.push(null);
  for (let c = 1; c <= r; c += 1)
    s.push({ year: t, month: n, day: c, date: ye({ year: t, month: n, day: c }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const l = [];
  for (let c = 0; c < s.length; c += 7) l.push(s.slice(c, c + 7));
  return l;
}
function cl(t, n, a, r = !1, i = !1) {
  let s = o("month.srCell", {
    day: t.day,
    month: o(Pa[t.month]),
    weekday: o(ln[ml(t)])
  });
  return n && (s = o("month.srCellToday", { name: s, today: o("dateWord.today") })), i && r ? o("month.srCellAttention", { name: s }) : (a > 0 && (s = o("month.srCellCount", { name: s, counted: hn(a, ia.dayItems) })), s);
}
function ml(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function ul(t) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(t.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = hl(n.dataset.day);
  if (!a) return;
  t.preventDefault();
  const r = t.key === "ArrowRight" ? -1 : t.key === "ArrowLeft" ? 1 : t.key === "ArrowUp" ? -7 : 7, i = ye(tt(Pe(a) + r)), s = t.currentTarget.querySelector(`button[data-day="${i}"]`);
  s && !s.disabled && s.focus();
}
function hl(t) {
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const z1 = [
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
function ze({
  label: t,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: i,
  disabled: s = !1,
  describedBy: l,
  caption: c,
  onRetry: m,
  leadingContent: h,
  leading: p = !0,
  trailing: u,
  className: g,
  id: f,
  style: b,
  ref: k,
  ...y
}) {
  const w = hr(), x = w.keyboardHeight > 0 ? {
    bottom: `calc(${w.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, v = ["mds-action-bar", p ? "mds-action-bar--more" : "", g].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: k,
      id: f,
      style: { ...x, ...b },
      className: v,
      role: "group",
      "aria-label": t,
      "data-ds-check": "action-bar",
      ...y,
      children: [
        h ? /* @__PURE__ */ e("div", { className: "mds-action-bar-info", children: h }) : null,
        c ? m ? /* @__PURE__ */ e(be, { variant: "text", onPress: m, className: "mds-action-bar-secondary", children: c }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ e("span", { className: "mds-action-bar-caption", children: c })
        ) : null,
        /* @__PURE__ */ e(
          be,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            saveState: r,
            onSaveShown: i,
            disabled: s,
            "aria-describedby": l,
            leading: u,
            className: "mds-action-bar-primary",
            children: t
          }
        )
      ]
    }
  );
}
const W1 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function Ot({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  let p = t;
  return t.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), p = t.slice(0, 4)), /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "segmented-control",
      ...h,
      children: p.map((u) => /* @__PURE__ */ e(
        pl,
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
function pl({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: () => r(t.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      "data-ds-check": "segmented-control",
      type: "button",
      className: l,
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
const U1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Ca = ["day", "week", "month"];
function fl({
  value: t,
  items: n = Ca,
  max: a,
  weekStart: r = 0,
  today: i,
  trailing: s,
  onChange: l,
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = C(!1), b = qt(t, r), k = Ye(() => {
    if (i !== void 0) {
      const A = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i);
      if (A) return { year: +A[1], month: +A[2], day: +A[3] };
    }
    return bt();
  }, [i]), y = Sa(b, r, k), w = Mn(b, r, 1), x = Oe(a), v = x !== void 0 && Pe(Tt(w)) > Pe(x), S = b.size === "day" || b.size === "week" || b.size === "month" ? il(b.size, r, k) : void 0, N = S !== void 0 && !sl(b, S), B = ["mds-period-switcher", c].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: p, id: m, style: h, className: B, "data-size": b.size, "data-ds-check": "period-switcher", ...u, children: [
    /* @__PURE__ */ e(
      we,
      {
        label: o(Zn(b.size, -1)),
        onPress: () => l?.(Mn(b, r, -1)),
        children: /* @__PURE__ */ e(ot, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ e(bl, { text: y.text }) : /* @__PURE__ */ e(
      gl,
      {
        name: o("period.srName", { spoken: y.spoken }),
        text: y.text,
        onOpen: () => f(!0)
      }
    ),
    /* @__PURE__ */ e(
      we,
      {
        label: o(Zn(b.size, 1)),
        onPress: () => l?.(w),
        disabled: v,
        children: /* @__PURE__ */ e(Xe, { size: 24 })
      }
    ),
    N && S ? /* @__PURE__ */ e(
      be,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => l?.(S),
        children: o(yl(b.size))
      }
    ) : null,
    s,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: y.spoken }),
    g && n.length > 1 ? /* @__PURE__ */ e(
      kl,
      {
        value: b,
        items: n,
        weekStart: r,
        onResize: (A) => {
          l?.(A), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function gl({
  name: t,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("button", { type: "button", className: s, "aria-label": t, ...i, children: [
    /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ e(Rt, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function bl({ text: t }) {
  return /* @__PURE__ */ e("span", { className: "mds-period-label", children: /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t) });
}
function kl({
  value: t,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, l] = C(!1), c = Ca.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: o(xl(m))
  }));
  return /* @__PURE__ */ d(ke, { label: o("period.sheetTitle"), onDismiss: i, children: [
    c.length > 1 ? /* @__PURE__ */ e(
      Ot,
      {
        label: o("period.sizeGroup"),
        leading: c,
        value: t.size === "custom" ? "" : t.size,
        onChange: (m) => {
          r(qt({ size: m, start: t.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ e(vl, { armed: s, onArm: () => l(!0) }) : null,
    s ? /* @__PURE__ */ e(ze, { label: o("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function vl({ armed: t, onArm: n }) {
  const { isPressed: a, pressProps: r } = U({ onPress: n }), i = [
    "mds-period-custom",
    t ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", className: i, "aria-pressed": t, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ e("span", { className: "mds-period-custom-text mds-type-body-strong", children: o("period.custom") }) });
}
function xl(t) {
  return t === "day" ? "period.day" : t === "week" ? "period.week" : t === "month" ? "period.month" : "period.custom";
}
function Zn(t, n) {
  return t === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : t === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : t === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function yl(t) {
  return t === "week" ? "period.thisWeek" : t === "month" ? "period.thisMonth" : "period.today";
}
const Y1 = [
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
function Ma({ label: t, value: n, min: a, max: r, onChange: i, onDismiss: s }) {
  const [l, c] = C(() => {
    const h = Oe(n) ?? bt();
    return { size: "month", start: `01/${String(h.month).padStart(2, "0")}/${h.year}` };
  }), m = l.start.slice(3);
  return /* @__PURE__ */ d(ke, { label: t, onDismiss: s, children: [
    /* @__PURE__ */ e(fl, { items: ["month"], value: l, onChange: c }),
    /* @__PURE__ */ e(
      Ba,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: wl(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (h) => typeof h == "string" && i?.(h)
      },
      m
    )
  ] });
}
function wl(t, n) {
  const a = Oe(t);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function G1({
  label: t,
  value: n,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: l = !1,
  state: c = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, b] = C(!1), k = [
    "mds-date-field",
    c === "error" ? "mds-date-field--error" : "",
    l ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), y = n !== void 0 ? Sa({ size: "day", start: n }, 0).spoken : void 0, w = y !== void 0 ? o("datePicker.srName", { label: t, date: y }) : t;
  return /* @__PURE__ */ d("span", { ref: u, id: h, style: p, className: k, "data-ds-check": "date-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-date-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Nl,
      {
        name: w,
        text: n,
        disabled: l,
        error: c === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    c === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-field-error mds-type-caption", children: o("dateQuick.choose") }) : null,
    f ? /* @__PURE__ */ e(
      Ma,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        onChange: (x) => {
          i?.(x), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Nl({
  name: t,
  text: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: l,
  onClearValue: c
}) {
  const { isPressed: m, pressProps: h } = U({ onPress: i, disabled: a }), p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    m ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": t,
        disabled: a,
        ...h,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-date-field-text", children: n }) : /* @__PURE__ */ e("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ e(vn, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    l && s ? /* @__PURE__ */ e(we, { label: o("sr.clear"), disabled: a, onPress: c, children: /* @__PURE__ */ e(Qe, { size: 20 }) }) : null
  ] });
}
const X1 = [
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
function Wt(t) {
  if (!t) return Number.NaN;
  const n = t.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function Q1({
  label: t,
  value: n,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: l = !1,
  state: c = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, b] = C(!1), k = a.some((v) => v.value === n), y = n !== void 0 && !k ? n : void 0, w = (v) => {
    const S = Wt(v), N = Wt(r), B = Wt(i);
    return !!(Number.isFinite(S) && Number.isFinite(N) && S < N || Number.isFinite(S) && Number.isFinite(B) && S > B);
  }, x = [
    "mds-date-quick",
    c === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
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
      ...g,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-date-quick-row", children: [
          a.map((v) => /* @__PURE__ */ e(
            Al,
            {
              item: v,
              selected: v.value === n,
              disabled: l || w(v.value),
              onChange: s
            },
            v.value
          )),
          /* @__PURE__ */ e(
            Sl,
            {
              customDate: y,
              disabled: l,
              onChange: s,
              onOpenSheet: () => b(!0)
            }
          )
        ] }),
        c === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-quick-error mds-type-caption", children: o("dateQuick.choose") }) : null,
        f ? /* @__PURE__ */ e(
          Ma,
          {
            label: o("dateQuick.other"),
            value: y,
            min: r,
            max: i,
            onChange: (v) => {
              s?.(v), b(!1);
            },
            onDismiss: () => b(!1)
          }
        ) : null
      ]
    }
  );
}
function Al({
  item: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: () => r?.(t.value), disabled: a }), l = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": o("dateQuick.chipName", { label: t.label, value: t.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ e(Te, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
      ]
    }
  );
}
function Sl({
  customDate: t,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const i = t !== void 0, { isPressed: s, pressProps: l } = U({
    onPress: () => i ? a?.(t) : r(),
    disabled: n
  }), c = [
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
      className: c,
      "aria-checked": i,
      "aria-label": i ? t : o("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...l,
      children: i ? /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ e(Te, { size: 16, className: "mds-filter-chip-check" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: t })
      ] }) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ e(vn, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: o("dateQuick.other") })
      ] })
    }
  );
}
const K1 = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Pl(t) {
  return t < 10 ? `0${t}` : String(t);
}
function Ha(t) {
  const n = Math.max(0, Math.min(1439, Math.round(t))), a = Math.floor(n / 60), r = n % 60, i = a < 12, l = `${a % 12 === 0 ? 12 : a % 12}:${Pl(r)}`;
  return {
    text: `${l} ${o(i ? "time.am" : "time.pm")}`,
    spoken: `${l} ${o(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Ln = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function J1({
  label: t,
  value: n,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: l = !1,
  state: c = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, b] = C(!1), k = n !== void 0 ? Ha(n) : void 0, y = [
    "mds-time-field",
    c === "error" ? "mds-time-field--error" : "",
    l ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { ref: u, id: h, style: p, className: y, "data-ds-check": "time-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-time-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Bl,
      {
        label: t,
        formatted: k,
        disabled: l,
        error: c === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    c === "error" ? /* @__PURE__ */ e("span", { className: "mds-time-field-error mds-type-caption", children: o("timePicker.choose") }) : null,
    f ? /* @__PURE__ */ e(
      Cl,
      {
        label: t,
        value: n,
        step: a,
        min: r,
        max: i,
        onApply: (w) => {
          s?.(w), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Bl({
  label: t,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: l
}) {
  const { isPressed: c, pressProps: m } = U({ onPress: i, disabled: a }), h = n ? o("timePicker.srName", { label: t, time: n.spoken }) : t, p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    c ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ d(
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
          /* @__PURE__ */ e(Dt, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    s ? /* @__PURE__ */ e(we, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(Qe, { size: 20 }) }) : null
  ] });
}
function Cl({
  label: t,
  value: n,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: l
}) {
  const [c, m] = C(n), [h, p] = C(n !== void 0 && n >= 720 ? "pm" : "am"), u = c !== void 0 ? Ha(c) : void 0, g = h === "am", f = Ml(a), b = (x) => (r === void 0 || x >= r) && (i === void 0 || x <= i), k = (x) => f.some((v) => b(Ut(x, v, g))), y = (x) => Ln.some((v) => b(Ut(v, x, g))), w = () => {
    c !== void 0 && s(c);
  };
  return /* @__PURE__ */ d(ke, { variant: "form", label: t, onDismiss: l, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : o("money.missing") }) }),
    /* @__PURE__ */ e(
      Ot,
      {
        label: o("time.periodGroup"),
        leading: [
          { value: "am", label: o("time.am") },
          { value: "pm", label: o("time.pm") }
        ],
        value: h,
        onChange: (x) => {
          if (p(x === "pm" ? "pm" : "am"), c === void 0) return;
          const v = Math.floor(c / 60), S = v % 12 === 0 ? 12 : v % 12, N = x === "pm" ? 12 : 0, B = S % 12 + N;
          m(B * 60 + c % 60);
        }
      }
    ),
    /* @__PURE__ */ e(
      $n,
      {
        title: o("time.hour"),
        options: Ln.map((x) => ({
          value: String(x),
          label: String(x),
          disabled: !k(x)
        })),
        selected: c === void 0 ? void 0 : String(Math.floor(c / 60) % 12 === 0 ? 12 : Math.floor(c / 60) % 12),
        onChange: (x) => {
          const v = Number.parseInt(x, 10), S = c === void 0 ? 0 : c % 60;
          m(Ut(v, S, g));
        }
      }
    ),
    /* @__PURE__ */ e(
      $n,
      {
        title: o("time.minutes"),
        options: f.map((x) => ({
          value: String(x),
          label: x < 10 ? `0${x}` : String(x),
          disabled: !y(x)
        })),
        selected: c === void 0 ? void 0 : String(c % 60),
        onChange: (x) => {
          const v = Number.parseInt(x, 10), S = c === void 0 ? 12 : Math.floor(c / 60);
          m(S * 60 + v);
        }
      }
    ),
    /* @__PURE__ */ e(ze, { label: o("timePicker.apply"), onPress: w, disabled: c === void 0, leading: !0 })
  ] });
}
function Ut(t, n, a) {
  return (t % 12 + (a ? 0 : 12)) * 60 + n;
}
function Ml(t) {
  const n = t > 0 && 60 % t === 0 ? t : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function $n({
  title: t,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ d("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ e("span", { className: "mds-time-slot-title mds-type-label-strong", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": t, children: n.map((i) => /* @__PURE__ */ e(
      Hl,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function Hl({
  option: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: () => a(t.value), disabled: t.disabled }), s = [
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
const em = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function jl(t) {
  return t === 1 ? o("duration.hourOne") : t === 2 ? o("duration.hourTwo") : `${t} ${t >= 3 && t <= 10 ? o("duration.hourFew") : o("duration.hourMany")}`;
}
function Tl(t) {
  return t === 1 ? o("duration.minuteOne") : t === 2 ? o("duration.minuteTwo") : `${t} ${t >= 3 && t <= 10 ? o("duration.minuteFew") : o("duration.minuteMany")}`;
}
function dn(t) {
  const n = Math.max(0, Math.min(1440, Math.round(t))), a = Math.floor(n / 60), r = n % 60, i = [];
  return a > 0 && i.push(jl(a)), r === 30 && a > 0 ? i.push(o("duration.half")) : r > 0 && i.push(`${a > 0 ? o("duration.and") : ""}${Tl(r)}`), i.join(" ");
}
const Zl = [15, 30, 45, 60, 90, 120, 180, 240];
function tm({
  label: t,
  value: n,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: l = !1,
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = C(!1), b = [
    "mds-duration-field",
    l ? "mds-duration-field--disabled" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { ref: p, id: m, style: h, className: b, "data-ds-check": "duration-picker", ...u, children: [
    /* @__PURE__ */ e("span", { className: "mds-duration-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Ll,
      {
        label: t,
        text: n !== void 0 ? dn(n) : void 0,
        disabled: l,
        onOpen: () => f(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    g ? /* @__PURE__ */ e(
      $l,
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
function Ll({
  label: t,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: l, pressProps: c } = U({ onPress: r, disabled: a }), m = n ? o("durationPicker.srName", { label: t, duration: n }) : t, h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...c,
        children: /* @__PURE__ */ e("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    i ? /* @__PURE__ */ e(we, { label: o("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ e(Qe, { size: 20 }) }) : null
  ] });
}
function $l({
  label: t,
  value: n,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: l
}) {
  const [c, m] = C(n), h = c !== void 0 ? dn(c) : void 0;
  return /* @__PURE__ */ d(ke, { label: t, onDismiss: l, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: h ?? o("money.missing") }) }),
    /* @__PURE__ */ e("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": o("duration.common"), children: Zl.map((p) => /* @__PURE__ */ e(
      Vl,
      {
        label: dn(p),
        selected: c === p,
        onChange: () => m(p)
      },
      p
    )) }),
    /* @__PURE__ */ d("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ e("span", { className: "mds-duration-other-title mds-type-label-strong", children: o("duration.other") }),
      /* @__PURE__ */ e(
        wa,
        {
          label: o("duration.other"),
          value: c,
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
      ze,
      {
        label: o("durationPicker.apply"),
        onPress: () => c !== void 0 && s(c),
        disabled: c === void 0,
        leading: !0
      }
    )
  ] });
}
function Vl({
  label: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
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
const nm = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function kt({
  label: t,
  icon: n,
  trailing: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-empty-state", r].filter(Boolean).join(" "),
      "data-ds-check": "empty-state",
      ...c,
      children: [
        n ? /* @__PURE__ */ e("span", { className: "mds-empty-state-mark", "aria-hidden": "true", "data-ds-check": "empty-mark", children: n }) : null,
        /* @__PURE__ */ e("p", { className: "mds-empty-state-sentence", children: t }),
        a ? /* @__PURE__ */ e("div", { className: "mds-empty-state-action", children: a }) : null
      ]
    }
  );
}
const am = ["default", "withIcon", "withAction"], Il = {
  done: ga,
  waiting: vi
};
function El(t) {
  let n = t.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function xe({
  size: t = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: i,
  children: s,
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const u = i === "done" || i === "waiting" ? Il[i] : null, [g, f] = C(
    r ? "loading" : "loaded"
  ), [b, k] = C(r);
  b !== r && (k(r), f(r ? "loading" : "loaded"));
  const y = !!r && g !== "failed", w = s ? void 0 : a ? El(a) : void 0, x = [
    "mds-entity-mark",
    `mds-entity-mark--${t}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { ref: h, id: c, style: m, className: x, "aria-hidden": "true", "data-ds-check": "entity-mark", ...p, children: [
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
const rm = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function Vn(t) {
  return t != null && typeof t != "string";
}
function Ge({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: i,
  highlight: s,
  trailing: l,
  selected: c = !1,
  onPress: m,
  landed: h = !1,
  disabled: p = !1,
  className: u,
  id: g,
  style: f,
  ref: b,
  ...k
}) {
  const { isPressed: y, pressProps: w } = U({ onPress: () => m?.(), disabled: p }), x = m !== void 0, v = [
    "mds-object-row",
    Vn(t) ? "mds-object-row--icon" : "",
    y ? "mds-object-row--pressed" : "",
    h ? "mds-object-row--landed" : "",
    c ? "mds-object-row--current" : "",
    p ? "mds-object-row--disabled" : "",
    x ? "" : "mds-object-row--passive",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    x ? "button" : "div",
    {
      ref: b,
      id: g,
      style: f,
      type: x ? "button" : void 0,
      className: v,
      disabled: x ? p : void 0,
      ...x ? w : {},
      "aria-current": c ? "true" : void 0,
      "data-ds-check": "object-row",
      ...k,
      children: [
        t === !1 ? null : Vn(t) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ e("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: t })
        ) : /* @__PURE__ */ e(
          xe,
          {
            size: "md",
            tone: n,
            value: typeof t == "string" ? t : typeof a == "string" ? a : void 0
          }
        ),
        /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: typeof a == "string" && s && a.includes(s) ? a.split(s).flatMap((N, B, A) => [
            N,
            B < A.length - 1 ? /* @__PURE__ */ e("span", { className: "mds-object-row-hl", children: s }, B) : null
          ]) : a }),
          r ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: r }) : null
        ] }),
        i !== void 0 || l ? /* @__PURE__ */ d("span", { className: "mds-object-row-end", children: [
          i !== void 0 ? /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-object-row-value",
                "mds-type-amount-row",
                /* القرار 21 (#51): «والمجموع بلونه» — a plain-text value
                 * rides the same accent as the label's word. */
                s && typeof i == "string" ? "mds-object-row-value--hl" : ""
              ].filter(Boolean).join(" "),
              children: typeof i == "string" ? /* @__PURE__ */ e("bdi", { dir: "ltr", children: i }) : (
                /* A Money node renders itself (its own LTR isolation, sign,
                   unit and hidden-amounts behaviour) — never re-wrapped. */
                i
              )
            }
          ) : null,
          l ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: l }) : null
        ] }) : null
      ]
    }
  );
}
const im = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function F({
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
const sm = ["body", "caption", "hero", "mark"], Rl = [0, 1, 2];
function om({
  label: t,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: l = !1,
  state: c = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, b] = C(!1), k = [
    "mds-party-field",
    c === "error" ? "mds-party-field--error" : "",
    l ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), y = n !== void 0 ? o("party.srName", { label: t, name: n.label }) : o("party.srNone", { label: t });
  return /* @__PURE__ */ d("span", { ref: u, id: h, style: p, className: k, "data-ds-check": "party-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-party-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      _l,
      {
        name: y,
        party: n,
        disabled: l,
        error: c === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    c === "error" ? /* @__PURE__ */ e("span", { className: "mds-party-field-error mds-type-caption", children: o("party.choose") }) : null,
    f ? /* @__PURE__ */ e(
      Dl,
      {
        label: t,
        value: n,
        items: a,
        mode: r,
        loading: i,
        onPick: (w) => {
          s?.(w), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function _l({
  name: t,
  party: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: l
}) {
  const { isPressed: c, pressProps: m } = U({ onPress: i, disabled: a }), h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    c ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": t,
        disabled: a,
        ...m,
        children: n ? /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e(xe, { size: "sm", value: n.label }),
          /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ e(we, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(Qe, { size: 20 }) }) : null
  ] });
}
function Dl({
  label: t,
  value: n,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: l
}) {
  const [c, m] = C(""), h = H(null);
  X(() => {
    h.current?.querySelector("input")?.focus();
  }, []);
  const p = c.trim().toLowerCase(), u = p ? a.filter((k) => k.label.toLowerCase().includes(p)) : a, g = p && a.some((k) => k.label.trim().toLowerCase() === p), f = c.trim(), b = f !== "" && !g;
  return /* @__PURE__ */ e(ke, { label: t, onDismiss: l, children: /* @__PURE__ */ d("div", { ref: h, className: "mds-party-sheet", children: [
    /* @__PURE__ */ e(
      va,
      {
        label: t,
        placeholder: o("search.in", { area: t }),
        value: c,
        onChange: m
      }
    ),
    i ? /* @__PURE__ */ e("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Rl.map((k) => /* @__PURE__ */ d("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ e(F, { variant: "mark" }),
      /* @__PURE__ */ d("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] })
    ] }, k)) }) : u.length === 0 && !b ? a.length === 0 ? /* @__PURE__ */ e(kt, { label: o("party.empty") }) : null : /* @__PURE__ */ d("div", { className: "mds-party-rows", role: "listbox", "aria-label": t, children: [
      b ? /* @__PURE__ */ e(
        ql,
        {
          name: f,
          role: r,
          onPick: () => s({ value: f, label: f })
        }
      ) : null,
      u.map((k) => /* @__PURE__ */ e(
        Fl,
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
function Fl({
  party: t,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ e(
    Ge,
    {
      label: t.label,
      caption: t.caption,
      leading: t.label,
      value: t.debt !== void 0 ? /* @__PURE__ */ e(de, { value: t.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ e(Te, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function ql({
  name: t,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), l = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", c = o("party.add", { name: t, role: o(l) }), m = o("party.srAdd", { name: t, role: o(l) });
  return /* @__PURE__ */ d(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: s,
      "aria-label": m,
      ...i,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ e(jt, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-party-add-text mds-type-body-strong", children: c })
      ]
    }
  );
}
const lm = [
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
function dm({
  label: t,
  items: n,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: l = "idle",
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = C(!1), b = [
    "mds-fund-picker",
    l === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: p, id: m, style: h, className: b, "data-count": n.length, "data-ds-check": "fund-picker", ...u, children: [
    n.length === 1 ? /* @__PURE__ */ e(Ol, { fund: n[0], direction: r, disabled: s, onOpen: () => f(!0) }) : n.length <= 4 ? /* @__PURE__ */ e(
      zl,
      {
        label: t,
        items: n,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ e(ee, { children: /* @__PURE__ */ e(
      Ul,
      {
        label: t,
        fund: n.find((k) => k.value === a),
        disabled: s,
        onOpen: () => f(!0)
      }
    ) }),
    l === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-picker-error mds-type-caption", children: o("fund.choose") }) : null,
    g ? /* @__PURE__ */ e(
      Yl,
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
function Ol({
  fund: t,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: r, disabled: a }), l = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("button", { type: "button", className: l, disabled: a, ...s, children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: t.leading }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-prefix mds-type-label", children: o(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-name mds-type-body-strong", children: t.label })
  ] });
}
function zl({
  label: t,
  items: n,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = qe();
  return /* @__PURE__ */ d("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-chips-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": t, children: n.map((l) => /* @__PURE__ */ e(
      Wl,
      {
        fund: l,
        selected: l.value === a,
        hidden: s,
        disabled: r,
        onChange: () => i?.(l.value)
      },
      l.value
    )) })
  ] });
}
function Wl({
  fund: t,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: l } = U({ onPress: i, disabled: r || t.disabled }), c = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = t.label;
  if (t.balance !== void 0) {
    const h = Be(t.balance, { hidden: a, texts: ge() });
    m = o("fund.srChip", { name: m, balance: h.aria });
  }
  return t.disabled && (m = o("fund.srChipDisabled", { name: m })), /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "radio",
      className: c,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || t.disabled,
      "data-ds-exempt": "",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: t.leading }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: t.label }),
        t.balance !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ e(de, { value: t.balance }) }) : null
      ]
    }
  );
}
function Ul({
  label: t,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: r, disabled: a }), l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ e("button", { type: "button", className: l, "aria-label": t, disabled: a, ...s, children: n ? /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ e("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function Yl({
  label: t,
  items: n,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ e(ke, { label: t, onDismiss: i, children: /* @__PURE__ */ e("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": t, children: n.map((s) => {
    const l = s.disabled;
    return /* @__PURE__ */ e(
      Ge,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ e(de, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ e(Te, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: l,
        onPress: l ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const cm = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function wn({
  label: t,
  caption: n,
  value: a,
  destructive: r = !0,
  onPress: i,
  onDismiss: s,
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const u = H(null);
  return X(() => {
    u.current?.focus();
  }, []), /* @__PURE__ */ e(
    "div",
    {
      ref: h,
      id: c,
      style: m,
      className: ["mds-confirm-sheet", l].filter(Boolean).join(" "),
      ...p,
      children: /* @__PURE__ */ d(
        ke,
        {
          label: t,
          header: null,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ d("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ e("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ e(kn, {}) }) : null,
              /* @__PURE__ */ e("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: t }),
              /* @__PURE__ */ e("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ d("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ e(
                be,
                {
                  ref: u,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: o("button.back")
                }
              ),
              /* @__PURE__ */ e(
                be,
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
const mm = [
  "default",
  "focused",
  "pressed"
], Gl = {
  done: ma,
  waiting: ua,
  problem: bn,
  info: di
}, Xl = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function ve({
  tone: t,
  label: n,
  icon: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const m = t === "neutral" ? null : Gl[t], h = a !== void 0 ? a : m ? /* @__PURE__ */ e(m, { size: 14 }) : null, p = ["mds-status-badge", `mds-status-badge--${t}`, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { ref: l, id: i, style: s, className: p, "data-ds-check": "status-badge", ...c, children: /* @__PURE__ */ d("span", { className: "mds-status-badge-content", children: [
    h,
    /* @__PURE__ */ e("span", { className: "mds-status-badge-label", children: n ?? o(Xl[t]) })
  ] }, t) });
}
const um = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], Ql = 5 * 1024 * 1024, Yt = "image/jpeg,image/png,image/webp", Kl = ["image/jpeg", "image/png", "image/webp"], In = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function hm({
  label: t,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: i,
  disabled: s = !1,
  state: l = "idle",
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = C([]), [b, k] = C(void 0), [y, w] = C(void 0), [x, v] = C(void 0), S = H(null), N = H(null), B = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", c].filter(Boolean).join(" "), A = H(""), [M, P] = C(""), j = (E) => {
    if (!E || E.length === 0) return;
    const R = [], D = [];
    for (const z of Array.from(E)) {
      if (z.size > Ql) {
        R.includes("photo.tooBig") || R.push("photo.tooBig");
        continue;
      }
      if (!Kl.includes(z.type)) {
        R.includes("photo.badType") || R.push("photo.badType");
        continue;
      }
      if (!r && n.length + D.length >= a) {
        R.includes("photo.tooMany") || R.push("photo.tooMany");
        continue;
      }
      D.push({ value: `${z.name}-${z.size}`, url: URL.createObjectURL(z), state: "uploading" });
    }
    D.length > 0 ? (f(R.filter((z) => z !== "photo.tooMany" || D.length === 0)), A.current = o("photo.srUploading"), P(A.current), i?.(r ? [D[0]] : [...n, ...D]), R.length > 0 && f(R)) : f(R);
  }, _ = (E, R) => {
    const D = n.findIndex((T) => T.value === E), z = D + R;
    if (D < 0 || z < 0 || z >= n.length) return n;
    const Z = [...n];
    return [Z[D], Z[z]] = [Z[z], Z[D]], Z;
  }, V = n.find((E) => E.value === b);
  if (r) {
    const E = n[0], R = E && E.state !== "uploading" && E.state !== "failed";
    return /* @__PURE__ */ d("div", { ref: p, id: m, style: h, className: B, ...u, children: [
      /* @__PURE__ */ d("div", { className: "mds-photo-single", children: [
        E ? /* @__PURE__ */ e(
          Rn,
          {
            item: E,
            index: 0,
            total: 1,
            disabled: s,
            dragging: !1,
            single: !0,
            onMenu: () => k(E.value),
            onRetry: () => i?.(
              n.map((D) => D.value === E.value ? { ...D, state: "uploading" } : D)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ e(En, { disabled: s, onOpen: () => S.current?.click(), single: !0 }),
        R ? /* @__PURE__ */ e("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ e(
          be,
          {
            variant: "secondary",
            size: "sm",
            disabled: s,
            "data-ds-exempt": s ? void 0 : "",
            onPress: () => S.current?.click(),
            children: o("photo.changePhoto")
          }
        ) }) : E ? null : /* @__PURE__ */ d("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ e(
            be,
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
            be,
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
      g.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: g.map((D) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: o(In[D]) }, D)) }) : null,
      l === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: S,
          type: "file",
          accept: Yt,
          className: "mds-photo-input",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: (D) => {
            j(D.target.files), D.target.value = "";
          }
        }
      ),
      /* @__PURE__ */ e(
        "input",
        {
          ref: N,
          type: "file",
          accept: Yt,
          capture: "user",
          className: "mds-photo-input mds-photo-input--camera",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: s,
          onChange: (D) => {
            j(D.target.files), D.target.value = "";
          }
        }
      )
    ] });
  }
  return /* @__PURE__ */ d("div", { ref: p, id: m, style: h, className: B, ...u, children: [
    /* @__PURE__ */ d("div", { className: "mds-photo-grid", role: "list", "aria-label": t, children: [
      n.length < a ? /* @__PURE__ */ e(
        En,
        {
          disabled: s,
          onOpen: () => S.current?.click()
        }
      ) : null,
      n.map((E, R) => /* @__PURE__ */ e(
        Rn,
        {
          item: E,
          index: R,
          total: n.length,
          disabled: s,
          dragging: x === E.value,
          onMenu: () => k(E.value),
          onRetry: () => i?.(
            n.map((D) => D.value === E.value ? { ...D, state: "uploading" } : D)
          ),
          onDragStart: () => v(E.value),
          onDragOver: (D) => {
            if (D !== E.value) {
              const z = n.findIndex((T) => T.value === E.value), Z = n.findIndex((T) => T.value === D);
              if (z >= 0 && Z >= 0) {
                const T = [...n];
                [T[z], T[Z]] = [T[Z], T[z]], i?.(T);
              }
            }
          },
          onDragEnd: () => v(void 0)
        },
        E.value
      ))
    ] }),
    g.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: g.map((E) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: o(In[E]) }, E)) }) : null,
    l === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: S,
        type: "file",
        accept: Yt,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (E) => {
          j(E.target.files), E.target.value = "";
        }
      }
    ),
    V ? /* @__PURE__ */ e(ke, { label: t, onDismiss: () => k(void 0), children: /* @__PURE__ */ d("div", { className: "mds-photo-menu", role: "menu", "aria-label": t, children: [
      Gt(V, n) > 0 ? /* @__PURE__ */ e(xt, { label: o("photo.makeCover"), onPress: () => {
        i?.([V, ...n.filter((E) => E.value !== V.value)]), k(void 0);
      } }) : null,
      Gt(V, n) > 0 ? /* @__PURE__ */ e(xt, { label: o("photo.moveEarlier"), onPress: () => {
        i?.(_(V.value, -1)), k(void 0);
      } }) : null,
      Gt(V, n) < n.length - 1 ? /* @__PURE__ */ e(xt, { label: o("photo.moveLater"), onPress: () => {
        i?.(_(V.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ e(xt, { label: o("photo.delete"), danger: !0, onPress: () => {
        w(V.value), k(void 0);
      } })
    ] }) }) : null,
    y ? /* @__PURE__ */ e(
      wn,
      {
        label: o("photo.confirmTitle"),
        caption: o("photo.confirmCaption"),
        value: o("photo.delete"),
        onPress: () => {
          i?.(n.filter((E) => E.value !== y)), w(void 0);
        },
        onDismiss: () => w(void 0)
      }
    ) : null
  ] });
}
function Gt(t, n) {
  return n.findIndex((a) => a.value === t.value);
}
function En({ disabled: t, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: i } = U({ onPress: n, disabled: t }), s = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-tile--single" : "",
    r ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": o("photo.add"),
      disabled: t,
      "data-ds-check": a ? "photo-single-add" : "photo-uploader",
      ...i,
      children: [
        /* @__PURE__ */ e(Ft, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-photo-add-label mds-type-caption-strong", children: o("photo.add") })
      ]
    }
  );
}
function Rn({
  item: t,
  index: n,
  total: a,
  disabled: r,
  dragging: i,
  single: s,
  onMenu: l,
  onRetry: c,
  onDragStart: m,
  onDragOver: h,
  onDragEnd: p
}) {
  const u = n === 0 && !s, g = t.state === "uploading", f = t.state === "failed", b = s ? o("photo.srSingle") : u ? o("photo.srTileCover", { index: n + 1, total: a, cover: o("photo.cover") }) : o("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = U({
    onPress: () => {
    },
    onLongPress: s ? void 0 : m,
    disabled: r || g
  }), y = [
    "mds-photo-tile",
    s ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    g ? "mds-photo-photo--uploading" : "",
    f ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return X(() => {
    if (f) {
      const w = document.createElement("span");
      w.className = "mds-visually-hidden", w.setAttribute("role", "alert"), w.textContent = o("photo.srFailed"), document.body.appendChild(w);
      const x = window.setTimeout(() => w.remove(), 100);
      return () => {
        window.clearTimeout(x), w.remove();
      };
    }
  }, [f]), /* @__PURE__ */ d(
    "div",
    {
      className: y,
      role: s ? void 0 : "listitem",
      "aria-label": f ? o("photo.srTileFailed", { name: b }) : b,
      onPointerOver: !s && i ? (w) => {
        const x = w.currentTarget.dataset.photo;
        x && h(x);
      } : void 0,
      "data-photo": t.value,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-photo-frame", ...i ? {} : k, onPointerUp: i ? p : void 0, children: t.url ? /* @__PURE__ */ e("img", { src: t.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ e("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        u ? /* @__PURE__ */ e("span", { className: "mds-photo-cover", children: /* @__PURE__ */ e(ve, { tone: "neutral", label: o("photo.cover") }) }) : null,
        !g && !f && !s ? /* @__PURE__ */ e("span", { className: "mds-photo-more", children: /* @__PURE__ */ e(we, { label: o("photo.more"), onPress: l, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(_t, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        f ? /* @__PURE__ */ e("span", { className: "mds-photo-retry", children: /* @__PURE__ */ e(we, { label: o("photo.retry"), onPress: c, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(ha, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function xt({ label: t, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ e("span", { className: "mds-photo-menu-label mds-type-body-strong", children: t }) });
}
const pm = [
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
], _n = 60, Jl = 50, ed = [0.4, 0.7, 1, 0.6, 0.35];
function td({
  value: t,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const [u, g] = C(!1), [f, b] = C(0), [k, y] = C(!0), [w, x] = C(void 0), v = H(null), S = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", l].filter(Boolean).join(" "), [N, B] = C("");
  X(() => {
    if (!u) return;
    const _ = window.setInterval(() => {
      b((V) => V + 1 >= _n ? (g(!1), x(o("voice.endedAtMinute")), B(o("voice.endedAtMinute")), _n) : V + 1);
    }, 1e3);
    return () => window.clearInterval(_);
  }, [u]), X(() => {
    !u && f > 0 && v.current?.focus();
  }, [u, f]);
  const A = () => {
    b(0), y(!0), x(void 0), g(!0), B(o("voice.started"));
  }, M = () => {
    g(!1), (t === void 0 || t === "") && y(!1), B(o("voice.ended"));
  }, P = `${Math.floor(f / 60)}:${String(f % 60).padStart(2, "0")}`, j = f >= Jl;
  return /* @__PURE__ */ d("div", { ref: h, id: c, style: m, className: S, "data-ds-check": "voice-input", ...p, children: [
    u ? /* @__PURE__ */ d("div", { className: "mds-voice-bar", role: "status", "aria-label": o("voice.recording"), children: [
      /* @__PURE__ */ e("span", { className: "mds-voice-wave", "aria-hidden": "true", children: ed.map((_, V) => /* @__PURE__ */ e("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": _ }, V)) }),
      /* @__PURE__ */ e("span", { className: "mds-voice-live mds-type-body", children: o("voice.recordingWord") }),
      /* @__PURE__ */ d("span", { className: j ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        P,
        j ? ` ${o("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ e(we, { label: o("voice.stop"), onPress: M, children: /* @__PURE__ */ e(Yi, { size: 24 }) })
    ] }) : /* @__PURE__ */ d("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ e(we, { label: o("voice.start"), onPress: A, disabled: r || n === "loading", children: /* @__PURE__ */ e(ba, { size: 24 }) }) : null,
      t !== void 0 || !k || f > 0 ? /* @__PURE__ */ d("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ e(
          gt,
          {
            label: o("voice.review"),
            value: t ?? "",
            onChange: a,
            disabled: r,
            ref: v
          }
        ),
        /* @__PURE__ */ e(be, { variant: "primary", onPress: () => {
        }, disabled: t === void 0 || t === "", children: o("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: o("voice.heardNothing") }),
    w ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: w }) : null,
    i ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: o("voice.permission") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: N })
  ] });
}
const fm = [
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
], Dn = Ze("quality.slide-confirm-ratio"), nd = Ze("motion.hold-confirm.ms"), ad = Ze("motion.press-cancel-px");
function rd() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const id = { max: 0, direction: "rtl" };
function gm({
  label: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const h = H(null), p = H(null), [u, g] = C(0), [f, b] = C(!1), [k, y] = C(!1), [w, x] = C(!1), [v, S] = C(id), [N, B] = C(!1), A = H({ x: 0, moved: !1 }), M = H(void 0), P = he(() => {
    const ae = h.current?.getBoundingClientRect(), oe = p.current?.getBoundingClientRect();
    if (!ae || !oe || ae.width <= oe.width) return v;
    const Se = {
      max: ae.width - oe.width,
      direction: window.getComputedStyle(h.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (Se.max !== v.max || Se.direction !== v.direction) && S(Se), Se;
  }, [v]);
  De(() => {
    P();
  }), De(() => {
    if (typeof ResizeObserver > "u") return;
    const ae = new ResizeObserver(() => P());
    return h.current && ae.observe(h.current), () => ae.disconnect();
  }, [P]);
  const j = r !== "idle", [_, V] = C(j);
  _ !== j && (V(j), j || (g(0), B(!1))), X(
    () => () => window.clearTimeout(M.current),
    []
  );
  const E = () => {
    window.clearTimeout(M.current), y(!1), x(!1), B(!0), A.current.moved = !0;
    const ae = P();
    g(ae.max), n?.();
  }, R = () => {
    y(!0), M.current = window.setTimeout(() => {
      E();
    }, nd);
  }, D = () => {
    window.clearTimeout(M.current), y(!1);
  }, z = (ae) => {
    a || r !== "idle" || (P(), A.current = { x: ae.clientX, moved: !1 }, B(!1), b(!0), ae.currentTarget.setPointerCapture?.(ae.pointerId), R());
  }, Z = (ae) => {
    if (!f) return;
    const oe = ae.clientX - A.current.x;
    Math.abs(oe) > ad && (A.current.moved = !0, D());
    const Se = v.direction === "rtl" ? -oe : oe, Ce = Math.min(Math.max(Se, 0), v.max);
    g(Ce);
  }, T = (ae, oe) => {
    if (!f || (ae.currentTarget.releasePointerCapture?.(ae.pointerId), b(!1), D(), N)) return;
    const Se = v.max > 0 ? u / v.max : 0;
    oe && Se >= Dn ? (g(v.max), E()) : (oe || (A.current.moved = !1), g(0));
  }, $ = () => {
    if (A.current.moved) {
      A.current.moved = !1;
      return;
    }
    a || r !== "idle" || f || N || (D(), x(!0));
  }, Y = (ae) => {
    h.current = ae, typeof c == "function" ? c(ae) : c && (c.current = ae);
  }, q = j || N ? v.max : u, G = v.max > 0 ? q / v.max : 0, re = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    f ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !j && !N && G >= Dn && v.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), se = {
    transform: `translateX(${(v.direction === "rtl" ? -1 : 1) * q}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: f || rd() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ d(
      "button",
      {
        ref: Y,
        type: "button",
        id: s,
        style: l,
        className: re,
        disabled: a,
        "aria-disabled": j || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": o("slide.srName", { label: t }),
        onClick: $,
        "data-ds-check": "slide-to-confirm",
        ...m,
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - G, 0)) },
              children: t
            }
          ),
          /* @__PURE__ */ d(
            "span",
            {
              ref: p,
              className: "mds-slide-confirm-handle",
              style: se,
              onPointerDown: z,
              onPointerMove: Z,
              onPointerUp: (ae) => T(ae, !0),
              onPointerCancel: (ae) => T(ae, !1),
              children: [
                k ? /* @__PURE__ */ e("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ e("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 24 }) }) : /* @__PURE__ */ e(Xe, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    w ? /* @__PURE__ */ e(
      wn,
      {
        label: t,
        caption: o("slide.confirmCaption"),
        value: o("slide.confirmValue"),
        onPress: E,
        onDismiss: () => x(!1)
      }
    ) : null
  ] });
}
const bm = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function Ne({
  children: t,
  label: n,
  trailing: a,
  focus: r = !1,
  density: i = "regular",
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    i === "list" ? "mds-surface--list" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: m, id: l, style: c, className: p, "data-ds-check": "surface", ...h, children: [
    n || a ? /* @__PURE__ */ d("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ e("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ e("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    t
  ] });
}
const km = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function pt({
  label: t,
  caption: n,
  value: a,
  onChange: r,
  placeholder: i,
  state: s = "idle",
  disabled: l = !1,
  optional: c = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    l ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), b = h ? `${h}-input` : void 0;
  return /* @__PURE__ */ d("span", { ref: u, id: h, style: p, className: f, "data-ds-check": "text-field", ...g, children: [
    /* @__PURE__ */ d("label", { className: "mds-text-field-label mds-type-label", htmlFor: b, children: [
      t,
      c ? /* @__PURE__ */ e("span", { className: "mds-text-field-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "input",
      {
        id: b,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: l,
        placeholder: i,
        "aria-label": h ? void 0 : t,
        "aria-invalid": s === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ d("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ e(bn, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const vm = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Xt(t) {
  let n = 0;
  return t.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const sd = /\D+/g;
function od(t) {
  const n = t.replace(sd, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function xm({
  label: t,
  unit: n,
  items: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const u = Xt(a), [g, f] = C(null), [b, k] = C(!1), [y, w] = C(""), [x, v] = C(""), [S, N] = C(void 0), [B, A] = C(!1), M = H(0), P = g === "new" || typeof g == "number" && g === u.length - 1, j = g === "new" ? u.length > 0 && u[u.length - 1]?.to !== void 0 ? u[u.length - 1]?.to + 1 : 1 : typeof g == "number" ? u[g]?.from ?? 1 : 1, _ = (q) => {
    const G = typeof q == "number" ? u[q] : void 0;
    w(G?.to !== void 0 ? String(G.to) : ""), v(G && G.price !== null && G.price !== void 0 ? String(G.price) : ""), N(void 0), A(!1), k(!1), f(q);
  }, V = () => {
    f(null), k(!1);
  }, E = o(g === "new" ? "tier.addRow" : "tier.editRow"), R = () => {
    const q = od(y);
    return q === void 0 ? (N(P ? void 0 : o("tier.errorNeedEnd")), A(x === "" || Number(x) <= 0), { ok: !1 }) : q <= j ? (N(o("tier.errorBelow", { min: j })), A(x === "" || Number(x) <= 0), { ok: !1 }) : x === "" || Number(x) <= 0 ? (N(void 0), A(!0), { ok: !1 }) : (N(void 0), A(!1), { to: q, ok: !0 });
  }, D = () => {
    const { to: q, ok: G } = R();
    if (!G || g === null) return;
    const re = Number(x);
    let ce;
    g === "new" ? (M.current += 1, ce = [
      ...u,
      { value: `tier-${M.current}`, from: 1, to: q, price: re }
    ]) : ce = u.map((se, ae) => ae === g ? { ...se, to: q, price: re } : se), r?.(Xt(ce)), V();
  }, z = () => {
    if (g === null || g === "new") return;
    const q = u.filter((G, re) => re !== g);
    r?.(Xt(q)), V();
  }, Z = (q) => q.to === void 0 ? o("tier.rangeUp", { from: q.from }) : `${o("tier.range", { from: q.from, to: q.to })} ${n}`, T = (q) => {
    const G = q.to === void 0 ? o("tier.srRangeUp", { from: q.from }) : `${o("tier.srRange", { from: q.from, to: q.to })} ${n}`, re = Be(q.price, { texts: ge() }).aria;
    return o("tier.srRow", { range: G, price: re });
  }, $ = u.length > 0 && u[u.length - 1]?.to === void 0, Y = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    i ? "mds-price-tier--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: h,
      id: c,
      style: m,
      className: Y,
      role: "group",
      "aria-label": t,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...p,
      children: [
        /* @__PURE__ */ e(nn, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ e("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((q) => /* @__PURE__ */ d("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] }, q)) }) : u.length === 0 ? /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i,
            "aria-label": o("tier.addFirst"),
            onClick: () => _("new"),
            children: [
              /* @__PURE__ */ e(jt, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body", children: o("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ e(Ne, { children: u.map((q, G) => /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: i,
            "aria-label": T(q),
            "data-ds-check": G === 0 ? "price-tier-row" : void 0,
            onClick: () => _(G),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: Z(q) }),
              /* @__PURE__ */ e(de, { value: q.price })
            ]
          },
          q.value
        )) }) }),
        s === "idle" && u.length > 0 && !$ ? /* @__PURE__ */ e(
          be,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ e(jt, { size: 20 }),
            onPress: () => _("new"),
            children: o("tier.addRow")
          }
        ) : null,
        g !== null ? /* @__PURE__ */ e(
          ke,
          {
            variant: "form",
            label: E,
            headerActions: g !== "new" ? /* @__PURE__ */ e(
              we,
              {
                label: o("tier.deleteRow"),
                onPress: () => k(!0),
                children: /* @__PURE__ */ e(Xi, { size: 24 })
              }
            ) : void 0,
            onDismiss: V,
            children: /* @__PURE__ */ d("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ e(
                xa,
                {
                  label: o("tier.price"),
                  value: x,
                  state: B ? "error" : "idle",
                  onChange: (q) => {
                    v(q), A(!1);
                  }
                }
              ),
              /* @__PURE__ */ e(
                pt,
                {
                  label: o("tier.from"),
                  value: String(j),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ e(
                pt,
                {
                  label: o("tier.to"),
                  value: y,
                  state: S ? "error" : "idle",
                  caption: S ?? (P ? o("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: (q) => {
                    w(q), N(void 0);
                  }
                }
              ),
              /* @__PURE__ */ e(ze, { label: o("tier.saveRow"), onPress: D })
            ] })
          }
        ) : null,
        b ? /* @__PURE__ */ e(
          wn,
          {
            label: o("tier.confirmTitle"),
            caption: o("tier.confirmCaption"),
            value: o("tier.deleteRow"),
            onPress: z,
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
const ym = [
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
], ld = "—", dd = 3;
function cd({ item: t }) {
  if (t.value === void 0 || t.value === null || t.value === "")
    return /* @__PURE__ */ d("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: [
      ld,
      t.trailing ? /* @__PURE__ */ e("span", { className: "mds-key-value-trailing", children: t.trailing }) : null
    ] });
  const n = typeof t.value == "string" || typeof t.value == "number" ? (
    // §1.15-2: the TEXT rides dir="auto" inside a bdi — the block keeps
    // the container's start alignment (a left-hugging phone broke the
    // value column), while the digits' own order stays LTR.
    /* @__PURE__ */ e("bdi", { dir: "auto", children: t.value })
  ) : t.value;
  return /* @__PURE__ */ d("dd", { className: "mds-key-value-value mds-type-body", children: [
    n,
    t.trailing ? /* @__PURE__ */ e("span", { className: "mds-key-value-trailing", children: t.trailing }) : null
  ] });
}
function md({
  items: t,
  variant: n = "default",
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const m = [
    "mds-key-value",
    n === "icon" ? "mds-key-value--icon" : "",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    a !== "idle" ? `mds-key-value--${a}` : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "dl",
    {
      ref: l,
      id: i,
      style: s,
      className: m,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...c,
      children: a === "loading" ? Array.from({ length: dd }, (h, p) => /* @__PURE__ */ d("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ e(F, { variant: "caption" }) }),
        /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ e(F, { variant: "body" }) })
      ] }, p)) : t.map((h, p) => /* @__PURE__ */ d(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": p === 0 ? "key-value-pair" : void 0,
          children: [
            n === "icon" && h.icon ? (
              /* §2.1.5: الأيقونة مكان المفتاح المرئي — المفتاح نفسه
               * يبقى كلمة قارئ الشاشة، والأيقونة زخرفة دلالية مخفاة. */
              /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption mds-visually-hidden", children: h.label })
            ) : /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", children: h.label }),
            n === "icon" && h.icon ? /* @__PURE__ */ e("span", { className: "mds-key-value-icon", "aria-hidden": "true", children: h.icon }) : null,
            /* @__PURE__ */ e(cd, { item: h })
          ]
        },
        h.label
      ))
    }
  );
}
const wm = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], ja = "—", ud = 3;
function Ta(t) {
  return typeof t == "number" ? !0 : aa(t) && t.type === de;
}
function hd(t) {
  const n = t.reduce((r, i) => Math.max(r, i.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let i = !0;
    for (const s of t) {
      const l = s[r];
      if (!(l == null || l === "") && !Ta(l)) {
        i = !1;
        break;
      }
    }
    a.push(i);
  }
  return a;
}
function pd({ cell: t, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return t == null || t === "" ? /* @__PURE__ */ e("td", { className: `${a} mds-data-table-cell--missing`, children: ja }) : typeof t == "number" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: t }) }) : typeof t == "string" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "auto", className: "mds-data-table-text", children: t }) }) : /* @__PURE__ */ e("td", { className: a, children: t });
}
function Nm({
  label: t,
  items: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const [m, h] = C(!1), p = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), u = n.length > 0, g = u ? n[0] : [], f = a === "loading" || a === "empty" ? [] : n.slice(1), b = hd(f), k = a === "empty" || a === "idle" && n.length <= 1, y = Math.max(g.length, 3), w = g.length > 0 ? g.length : 1, x = f.length > 0 && f[0].every((v) => Ta(v));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: p,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...c,
      children: /* @__PURE__ */ e(Ne, { className: "mds-data-table-surface", children: /* @__PURE__ */ e(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (v) => h(v.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ d("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ e("caption", { className: "mds-visually-hidden", children: t }),
            u ? /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: g.map((v) => /* @__PURE__ */ e("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: String(v) }) }, String(v))) }) }) : null,
            /* @__PURE__ */ e("tbody", { children: a === "loading" ? Array.from({ length: ud }, (v, S) => /* @__PURE__ */ e("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: y }, (N, B) => /* @__PURE__ */ e("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ e(F, { variant: "body" }) }, B)) }, S)) : k ? /* @__PURE__ */ e("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ e(
              "td",
              {
                colSpan: w,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: ja
              }
            ) }) : f.map((v, S) => /* @__PURE__ */ e(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": S === 0 && x ? "data-table-row" : void 0,
                children: v.map((N, B) => /* @__PURE__ */ e(pd, { cell: N, numeric: b[B] ?? !1 }, B))
              },
              `${S}-${v.map((N) => typeof N == "object" ? "" : String(N)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const Am = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function fd({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: i,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = Je(), u = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: m, id: l, style: c, className: u, "data-ds-check": "disclosure", ...h, children: [
    /* @__PURE__ */ d(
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
          /* @__PURE__ */ e("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Rt, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ e("div", { className: "mds-disclosure-content", id: p, children: i }) : null
  ] });
}
const Sm = [
  "default",
  "closed",
  "open",
  "open-with-count"
], Fn = 5, gd = 3;
function Za() {
  return /* @__PURE__ */ e("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function qn({ events: t, keyPrefix: n }) {
  const a = [];
  let r;
  for (const i of t)
    a.push(i.day !== void 0 && i.day !== r), r = i.day;
  return /* @__PURE__ */ e(ee, { children: t.map((i, s) => /* @__PURE__ */ d(ra, { children: [
    a[s] ? /* @__PURE__ */ e("li", { className: "mds-activity-day mds-type-label-strong", children: i.day }) : null,
    /* @__PURE__ */ d(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ e(Za, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text mds-type-body", children: i.text }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time mds-type-caption", children: i.time })
        ]
      }
    )
  ] }, `${n}-${s}-${i.day ?? ""}`)) });
}
function Pm({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const [c, m] = C(!1);
  if (n === "empty" || n === "idle" && t.length === 0)
    return null;
  const h = ["mds-activity-log", a].filter(Boolean).join(" "), p = n === "loading" ? [] : t.slice(0, Fn), u = n === "loading" ? [] : t.slice(Fn);
  return /* @__PURE__ */ d(
    "ol",
    {
      ref: s,
      id: r,
      style: i,
      className: h,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...l,
      children: [
        n === "loading" ? Array.from({ length: gd }, (g, f) => /* @__PURE__ */ d("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ e(Za, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text", children: /* @__PURE__ */ e(F, { variant: "body" }) }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
        ] }, f)) : /* @__PURE__ */ e(qn, { events: p, keyPrefix: "top" }),
        u.length > 0 ? /* @__PURE__ */ e("li", { className: "mds-activity-more", children: /* @__PURE__ */ e(
          fd,
          {
            label: o("activity.fullLog"),
            caption: String(u.length),
            selected: c,
            onChange: m,
            children: /* @__PURE__ */ e("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ e(qn, { events: u, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const Bm = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function La({
  label: t,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  children: i,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = i == null, { isPressed: u, pressProps: g } = U({ onPress: () => r?.(), disabled: p }), f = !p && r !== void 0, b = ["mds-section", s].filter(Boolean).join(" "), k = ["mds-section-count", a === "waiting" ? "mds-section-count--waiting" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("section", { ref: m, id: l, style: c, className: b, "data-ds-check": "section", ...h, children: [
    /* @__PURE__ */ d("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ e("h2", { className: "mds-section-title mds-type-title-section", children: t }),
      n !== void 0 ? /* @__PURE__ */ e("span", { className: k, children: n }) : null,
      f ? /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", u ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...g,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-section-see-all-label", children: o("button.all") }),
            /* @__PURE__ */ e(Xe, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    i
  ] });
}
const Cm = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "empty"
];
function nt(t) {
  return t == null || typeof t == "boolean" ? "" : typeof t == "string" || typeof t == "number" ? String(t) : Array.isArray(t) ? t.map(nt).join(" ") : aa(t) ? nt(t.props.children) : "";
}
function bd({
  item: t,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: () => a?.(t), disabled: n }), l = ["mds-linked-chip", i ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "link",
      className: l,
      "aria-label": nt(t.label),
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
function kd({
  item: t,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: i, pressProps: s } = U({
    onPress: () => a?.(t),
    onLongPress: () => r?.(t),
    disabled: n
  }), l = ["mds-linked-row", i ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: l,
      "aria-label": nt(t.label),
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
function vd({
  types: t,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: i
}) {
  const [s, l] = C(t[0]?.value ?? ""), [c, m] = C(""), h = c.trim().toLowerCase(), p = n.filter((u) => t.length > 0 && s !== "" && u.mode !== void 0 && u.mode !== s ? !1 : h === "" || nt(u.label).toLowerCase().includes(h));
  return /* @__PURE__ */ e(ke, { label: o("linked.add"), onDismiss: r, children: /* @__PURE__ */ d("div", { className: "mds-linked-sheet", children: [
    t.length > 0 ? /* @__PURE__ */ e(
      Ot,
      {
        leading: t.map((u) => ({ value: u.value, label: u.label })),
        value: s,
        onChange: l,
        label: o("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ e(
      va,
      {
        label: o("linked.add"),
        placeholder: o("search.in", { area: o("linked.section") }),
        value: c,
        onChange: m
      }
    ) : null,
    p.length === 0 ? /* @__PURE__ */ e("p", { className: "mds-linked-empty mds-type-body", children: o("linked.nothing") }) : /* @__PURE__ */ e("div", { className: "mds-linked-candidates", role: "list", "aria-label": o("linked.add"), children: p.map((u) => /* @__PURE__ */ e(ra, { children: /* @__PURE__ */ e(
      xd,
      {
        item: u,
        linked: a.some((g) => g.value === u.value),
        onPick: () => i(u)
      }
    ) }, u.value)) })
  ] }) });
}
function xd({
  item: t,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: a }), s = [
    "mds-linked-row",
    "mds-linked-candidate",
    r ? "mds-linked-row--pressed" : "",
    n ? "mds-linked-candidate--linked" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: s,
      "aria-label": nt(t.label),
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
function yd({
  item: t,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ e(ke, { label: nt(t.label), onDismiss: n, children: /* @__PURE__ */ e("div", { className: "mds-linked-menu", role: "menu", "aria-label": o("linked.unlink"), children: /* @__PURE__ */ e(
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
function Mm({
  items: t,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: i,
  onChange: s,
  disabled: l,
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = C(!1), [b, k] = C(null);
  if (n === "sm" && t.length === 0)
    return null;
  const y = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    c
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
        bd,
        {
          item: w,
          disabled: l,
          onPress: i,
          probe: x === 0
        },
        w.value
      )) })
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: y,
      "data-ds-check": "linked-objects",
      ...u,
      children: [
        t.length > 0 ? /* @__PURE__ */ e(La, { label: o("linked.section"), caption: t.length, children: /* @__PURE__ */ e(Ne, { children: t.map((w) => /* @__PURE__ */ e(
          kd,
          {
            item: w,
            disabled: l,
            onPress: i,
            onLongPress: k
          },
          w.value
        )) }) }) : null,
        /* @__PURE__ */ e("div", { className: "mds-linked-add", children: /* @__PURE__ */ e(
          be,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ e(bs, { size: 20 }),
            disabled: l,
            "data-ds-exempt": l ? void 0 : "",
            onPress: () => f(!0),
            children: o("linked.add")
          }
        ) }),
        g ? /* @__PURE__ */ e(
          vd,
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
        b ? /* @__PURE__ */ e(
          yd,
          {
            item: b,
            onDismiss: () => k(null),
            onUnlink: () => {
              k(null), s?.(t.filter((w) => w.value !== b.value));
            }
          }
        ) : null
      ]
    }
  );
}
const Hm = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], wd = {
  offline: pa,
  locked: Ht,
  info: fa,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: Dt,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: kn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function $a({
  tone: t,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: i,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = wd[t];
  let u = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), u = r.slice(0, 2));
  const g = [
    "mds-inline-banner",
    `mds-inline-banner--${t}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    u && u.length > 0 ? "mds-inline-banner--actions" : "",
    s
  ].filter(Boolean).join(" "), f = p ? /* @__PURE__ */ e(p, {}) : null, b = /* @__PURE__ */ e("span", { className: "mds-inline-banner-text", children: n });
  return !u || u.length === 0 ? /* @__PURE__ */ d(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: g,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        f,
        b,
        i ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: i }) : null
      ]
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: g,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-inline-banner-row", children: [
          f,
          b,
          i ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: i }) : null
        ] }),
        /* @__PURE__ */ e("div", { className: "mds-inline-banner-actions", children: u.map((k, y) => /* @__PURE__ */ e(
          be,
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
const jm = [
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
function Nd({
  label: t,
  caption: n,
  leading: a,
  onRetry: r,
  state: i = "idle",
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: p,
      "data-ds-check": "error-state",
      ...h,
      children: /* @__PURE__ */ e(
        $a,
        {
          tone: "locked",
          label: `${o("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ e(
            be,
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
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: p,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...h,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ e(pa, { size: 24 }) }),
        /* @__PURE__ */ e("p", { className: "mds-error-sentence", children: t ?? o("errorState.offline") }),
        r ? /* @__PURE__ */ e("div", { className: "mds-error-action", children: /* @__PURE__ */ e(
          be,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ e(ha, { size: 20 }),
            loading: i === "loading",
            onPress: r,
            children: o("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const Tm = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function Ad({
  label: t,
  leading: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ e(Ht, { size: 20 }) }),
        /* @__PURE__ */ e("p", { className: "mds-permission-sentence", children: t ?? o("permissionNotice.sentence") })
      ]
    }
  );
}
const Zm = [
  "default",
  "inSurface"
];
function Lm({
  label: t,
  leading: n,
  value: a,
  trailing: r,
  state: i = "idle",
  onRetry: s,
  headerActions: l,
  onDismiss: c,
  onClosed: m,
  children: h,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const k = H(null);
  X(() => {
    if (i !== "idle") return;
    const x = k.current;
    if (!x || typeof document > "u" || typeof x.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const N = document.activeElement?.querySelector(".mds-entity-mark");
    if (!N || N === x) return;
    const B = N.getBoundingClientRect(), A = x.getBoundingClientRect();
    if (B.width < 1 || B.height < 1 || A.width < 1 || A.height < 1) return;
    const M = B.left + B.width / 2 - (A.left + A.width / 2), P = B.top + B.height / 2 - (A.top + A.height / 2), j = B.width / A.width, _ = B.height / A.height;
    if (Math.abs(M) < 1 && Math.abs(P) < 1 && Math.abs(j - 1) < 0.02) return;
    const V = getComputedStyle(document.documentElement), E = parseFloat(V.getPropertyValue("--mds-motion-emphasized-ms")) || 360, R = V.getPropertyValue("--mds-motion-emphasized-ease").trim() || "ease";
    x.animate(
      [
        { transform: `translate(${M}px, ${P}px) scale(${j}, ${_})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: E, easing: R, fill: "backwards" }
    );
  }, [i]);
  const y = ["mds-object-sheet", p].filter(Boolean).join(" ");
  return i === "error" ? /* @__PURE__ */ e(
    ke,
    {
      label: t,
      onDismiss: c,
      onClosed: m,
      className: y,
      id: u,
      style: g,
      ref: f,
      "data-ds-check": "object-sheet",
      ...b,
      children: /* @__PURE__ */ e(Nd, { onRetry: s })
    }
  ) : i === "loading" ? /* @__PURE__ */ d(
    ke,
    {
      label: t,
      onDismiss: c,
      onClosed: m,
      className: y,
      id: u,
      style: g,
      ref: f,
      "data-ds-check": "object-sheet",
      ...b,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ e(F, { variant: "mark" }),
          /* @__PURE__ */ d("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ e(F, { variant: "body" }),
            /* @__PURE__ */ e(F, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ e(Ne, { "aria-busy": "true", children: /* @__PURE__ */ d("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ e(Ne, { "aria-busy": "true", children: /* @__PURE__ */ d("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ e(
    ke,
    {
      label: t,
      header: /* @__PURE__ */ d("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ e("span", { className: "mds-object-header-mark", ref: k, children: n }),
        /* @__PURE__ */ e("h2", { className: "mds-object-header-title mds-type-title-section", children: t }),
        /* @__PURE__ */ d("div", { className: "mds-object-header-meta", children: [
          a,
          r
        ] })
      ] }),
      headerActions: l,
      onDismiss: c,
      onClosed: m,
      className: y,
      id: u,
      style: g,
      ref: f,
      "data-ds-check": "object-sheet",
      ...b,
      children: i === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ e(Ne, { children: /* @__PURE__ */ e(Ad, {}) })
      ) : h
    }
  );
}
const $m = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function Va({
  size: t = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const m = [
    "mds-google-slot",
    t === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: m,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...c,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-google-slot-box", children: [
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
          a ? /* @__PURE__ */ d("button", { type: "button", className: "mds-google-slot-error mds-google-slot-error--button", role: "alert", onClick: a, children: [
            /* @__PURE__ */ e(Ke, { size: 16 }),
            /* @__PURE__ */ e("span", { children: o("googleSlot.error") })
          ] }) : /* @__PURE__ */ d("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ e(Ke, { size: 16 }),
            /* @__PURE__ */ e("span", { children: o("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const Vm = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function Im({
  size: t = "md",
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = [
    "mds-locked",
    t === "sm" ? "mds-locked--sm" : "mds-locked--md",
    n
  ].filter(Boolean).join(" ");
  return t === "sm" ? /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: l,
      role: "img",
      "aria-label": o("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ e(Ht, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: l,
      "data-ds-check": "locked-details",
      ...s,
      children: [
        /* @__PURE__ */ d("div", { className: "mds-locked-shapes", "aria-hidden": "true", children: [
          /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--price" }),
          /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--row" }),
          /* @__PURE__ */ d("span", { className: "mds-locked-buttons", children: [
            /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--button" }),
            /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--button" })
          ] })
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-locked-over", children: [
          /* @__PURE__ */ e(Ht, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ e("p", { className: "mds-locked-sentence", children: o("lockedDetails.sentence") }),
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("lockedDetails.srFull") }),
          /* @__PURE__ */ e("div", { className: "mds-locked-slot", children: /* @__PURE__ */ e(Va, {}) })
        ] })
      ]
    }
  );
}
const Em = [
  "default",
  "compact"
], On = ["today", "earlier"];
function zn() {
  return /* @__PURE__ */ d("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ e(F, { variant: "mark" }),
    /* @__PURE__ */ d("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ e(F, { variant: "body" }),
      /* @__PURE__ */ e(F, { variant: "caption" })
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
  ] });
}
function Rm({
  items: t,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const [h, p] = C(() => /* @__PURE__ */ new Set()), [u, g] = C(() => /* @__PURE__ */ new Set()), f = H(/* @__PURE__ */ new Set());
  X(
    () => () => {
      for (const x of f.current) clearTimeout(x);
    },
    []
  );
  const b = (x) => {
    if (x.unread === !0 && !h.has(x.value)) {
      const v = new Set(h);
      if (v.add(x.value), p(v), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        const N = new Set(u);
        N.add(x.value), g(N);
        const B = typeof document < "u" && parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-quick-ms")
        ) || 160, A = setTimeout(() => {
          f.current.delete(A), g((M) => {
            const P = new Set(M);
            return P.delete(x.value), P;
          });
        }, B);
        f.current.add(A);
      }
    }
    a?.(x);
  }, k = H(null);
  X(() => {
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
      ke,
      {
        label: o("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: y,
        id: s,
        style: l,
        ref: c,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e(kt, { label: o("notify.empty") })
      }
    );
  if (n === "loading")
    return /* @__PURE__ */ e(
      ke,
      {
        label: o("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: y,
        id: s,
        style: l,
        ref: c,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e("div", { "aria-busy": "true", className: "mds-notification-center-content", children: On.map((x) => /* @__PURE__ */ d("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ e("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ e(F, { variant: "caption" }) }),
          /* @__PURE__ */ d(Ne, { "aria-hidden": "true", children: [
            /* @__PURE__ */ e(zn, {}),
            /* @__PURE__ */ e(zn, {})
          ] })
        ] }, x)) })
      }
    );
  const w = On.map((x) => ({
    key: x,
    items: t.filter((v) => (v.mode ?? "today") === x)
  })).filter((x) => x.items.length > 0);
  return /* @__PURE__ */ e(
    ke,
    {
      label: o("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: s,
      style: l,
      ref: c,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ e("div", { className: "mds-notification-center-content", ref: k, children: w.map((x) => /* @__PURE__ */ d("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ d("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-notification-head-title mds-type-label-strong", children: o(x.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ e("span", { className: "mds-notification-head-count mds-type-amount-row", children: x.items.length })
        ] }),
        /* @__PURE__ */ e(Ne, { children: x.items.map((v) => {
          const S = v.unread === !0 && !h.has(v.value), N = u.has(v.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ e(
              Ge,
              {
                leading: v.leading,
                label: S ? /* @__PURE__ */ d(ee, { children: [
                  /* @__PURE__ */ d("span", { className: "mds-visually-hidden", children: [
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
                onPress: () => b(v)
              },
              v.value
            )
          );
        }) })
      ] }, x.key)) })
    }
  );
}
const _m = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], yt = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function Sd() {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ d("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ e("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { d: yt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { d: yt, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { d: yt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { d: yt, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Dm({
  children: t,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = H(null), [c, m] = C(!1);
  X(() => {
    const p = l.current;
    if (!p) return;
    const u = () => m(p.scrollTop > 0);
    return u(), p.addEventListener("scroll", u, { passive: !0 }), () => p.removeEventListener("scroll", u);
  }, []);
  const h = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: h,
      "data-ds-check": "guest-shell",
      ...s,
      children: [
        /* @__PURE__ */ d(
          "header",
          {
            className: "mds-guest-bar" + (c ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ e(Sd, {}),
              /* @__PURE__ */ e(Va, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "mds-guest-content", ref: l, children: t })
      ]
    }
  );
}
const Fm = [
  "default",
  "scrolled"
];
function Ia({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = (u) => {
    const g = n.includes(u) ? n.filter((f) => f !== u) : [...n, u];
    a(g);
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: ["mds-filter-chips", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "filter-chips",
      ...h,
      children: t.map((u) => /* @__PURE__ */ e(
        Pd,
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
function Pd({
  chip: t,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: i, pressProps: s } = U({ onPress: () => r(t.value), disabled: a }), l = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      className: l,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...s,
      children: [
        n ? /* @__PURE__ */ e(Te, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
      ]
    }
  );
}
const qm = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function ft({ children: t, className: n, id: a, style: r, ref: i, ...s }) {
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
const Om = [
  "default",
  "inSurface"
], $t = 80, Ea = je.size["dot-signal"] / 2, Bd = je.border["signal-line"], dt = Ea + Bd / 2;
function Cd(t, n) {
  const a = t.length, r = Math.min(...t), s = Math.max(...t) - r, l = (h) => a === 1 ? $t - dt : dt + h / (a - 1) * ($t - 2 * dt), c = (h) => s === 0 ? n / 2 : dt + (1 - (h - r) / s) * (n - 2 * dt);
  return { points: t.map((h, p) => `${l(p).toFixed(2)},${c(h).toFixed(2)}`).join(" "), endX: l(a - 1), endY: c(t[a - 1]) };
}
function Ra({
  values: t,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1,
  dotSize: l
}) {
  const c = i ?? je.size["sparkline-height"], m = !r && t.length >= 1 ? Cd(t, c) : null;
  return /* @__PURE__ */ d(
    "svg",
    {
      viewBox: `0 0 ${$t} ${c}`,
      width: s ? "100%" : $t,
      height: c,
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
              strokeWidth: l ?? je.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ e("circle", { className: a, cx: m.endX, cy: m.endY, r: Ea }) : null
      ]
    }
  );
}
function zm({
  leading: t,
  label: n,
  state: a = !1,
  caption: r,
  value: i,
  trailing: s,
  draft: l,
  tone: c = "start",
  onPress: m,
  disabled: h = !1,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: y } = U({ onPress: () => m?.(), disabled: h }), { hidden: w } = qe(), x = l !== void 0, v = i != null && typeof i != "string", S = i === void 0 ? ge().missingGlyph : v ? i : w && x ? ge().hiddenGlyph : i, N = [
    "mds-tile",
    `mds-tile--${c}`,
    k ? "mds-tile--pressed" : "",
    h ? "mds-tile--disabled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: f,
      id: u,
      style: g,
      type: "button",
      className: N,
      disabled: h,
      "data-ds-exempt": h ? void 0 : "",
      ...y,
      "data-ds-check": "tile",
      ...b,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-tile-header", children: [
          t ? /* @__PURE__ */ e("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ e("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ d("span", { className: "mds-tile-content", children: [
          l ? /* @__PURE__ */ e("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
            Ra,
            {
              values: l,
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
const Wm = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Md(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function Hd({ value: t }) {
  const { hidden: n } = qe(), r = t === void 0 ? ge().missingGlyph : n ? ge().hiddenGlyph : null, { whole: i, cents: s } = Md(t ?? ge().missingGlyph), l = (t ?? "").length > 9, [c, m] = C(!1), h = H(null);
  return De(() => {
    const g = h.current, f = g?.closest(".mds-hero-amount") ?? g?.parentElement;
    if (!f || !g) return;
    const b = document.createElement("span");
    b.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", b.setAttribute("aria-hidden", "true"), b.dir = "ltr", b.textContent = r !== null ? r : `${i}${s}`;
    const k = g.parentElement?.querySelector(":scope > .mds-hero-unit");
    k && b.appendChild(k.cloneNode(!0)), g.appendChild(b);
    const y = b.offsetWidth > f.clientWidth + 1;
    b.remove(), m((w) => w === y ? w : y);
  }), /* @__PURE__ */ e("span", { ref: h, className: `mds-hero-value ${l || c ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ e("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ e("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ e("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function jd({ values: t }) {
  const { hidden: n } = qe();
  return /* @__PURE__ */ e("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
    Ra,
    {
      values: t,
      hidden: n,
      height: je.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot",
      dotSize: je.size["chart-now-point"]
    }
  ) });
}
function Um({
  label: t,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: i,
  direction: s,
  debt: l,
  draft: c,
  onDismiss: m,
  onChange: h,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: y } = U({ onPress: () => m?.() }), { hidden: w } = qe(), x = a === "status", v = w && n !== void 0 && !x, S = [
    "mds-hero-surface",
    x ? "mds-hero-surface--status" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "section",
    {
      ref: f,
      id: u,
      style: g,
      className: S,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...b,
      children: [
        /* @__PURE__ */ d("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-hero-label", children: t }),
          x ? null : /* @__PURE__ */ e(Fo, { className: "mds-hero-toggle", onChange: h })
        ] }),
        r ? (
          /* §2.2's states (ج5): the SAME surface, with a skeleton for the
              value (size.skeleton-hero) and for one line — the real value
              never joins the page while loading, and the region is
              aria-busy (23.17). */
          /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ e("p", { className: "mds-hero-amount", children: /* @__PURE__ */ e(F, { variant: "hero" }) }),
            /* @__PURE__ */ e("p", { className: "mds-hero-line", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
          ] })
        ) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ d("p", { className: "mds-hero-amount", children: [
            x ? (
              /* ج5 (§2.2): the status words at title-screen (28/36/600) in
                  on-anchor — words, no cents split, no glyph, no drop. */
              /* @__PURE__ */ e("span", { className: "mds-hero-visual", children: /* @__PURE__ */ e("span", { className: "mds-hero-value mds-hero-value--status", children: n }) }, "status")
            ) : /* @__PURE__ */ d("span", { className: "mds-hero-visual", "aria-hidden": v || void 0, children: [
              /* @__PURE__ */ e(Hd, { value: n }),
              i && n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-hero-unit", children: i }) : null
            ] }, v ? "hidden" : "shown"),
            v ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: ge().hidden }) : null
          ] }),
          s || l ? (
            /* 1.7 ت2.3 + §2.2.3 (ج5): ONE line — the diff (caption 13/20/400
                on-anchor-secondary), then « · », then the source link
                (caption-strong 13/20/600 on-anchor, underline) at the line's
                end. */
            /* @__PURE__ */ d("p", { className: "mds-hero-line", children: [
              s ? /* @__PURE__ */ e("span", { className: "mds-hero-diff", children: s }) : null,
              s && l ? /* @__PURE__ */ e("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
              l ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: ["mds-hero-source", k ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
                  "data-ds-exempt": "",
                  ...y,
                  children: l
                }
              ) : null
            ] })
          ) : null,
          c ? /* @__PURE__ */ e(jd, { values: c }) : null
        ] })
      ]
    }
  );
}
const Ym = [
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
function Gm({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: l,
  children: c,
  onPress: m,
  disabled: h = !1,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: y } = U({ onPress: () => m?.(), disabled: h }), w = m !== void 0 || l !== void 0, x = c != null, v = l ? "a" : w ? "button" : "div", S = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    h ? "mds-object-card--disabled" : "",
    x ? "mds-object-card--with-action" : "",
    w ? "" : "mds-object-card--passive",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: f, id: u, style: g, className: ["mds-object-card-wrap", h ? "mds-object-card-wrap--disabled" : "", p].filter(Boolean).join(" "), "data-ds-check": "object-card", ...b, children: [
    /* @__PURE__ */ d(
      v,
      {
        className: S,
        href: l,
        type: v === "button" ? "button" : void 0,
        disabled: v === "button" ? h : void 0,
        ...w ? y : {},
        children: [
          /* @__PURE__ */ d("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ e(xe, { size: "lg", tone: n, value: typeof t == "string" ? t : a, children: typeof t == "string" ? void 0 : t }),
            s ? /* @__PURE__ */ e("span", { className: "mds-object-card-state", children: s }) : null
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-object-card-body", children: [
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
    x ? /* @__PURE__ */ e("span", { className: "mds-object-card-action", children: c }) : null
  ] });
}
const Xm = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Td(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function Zd({
  label: t,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: l,
  loading: c = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const { isPressed: f, pressProps: b } = U({ onPress: () => l?.() }), { hidden: k } = qe(), y = k && a !== void 0 && a !== null && !c, { whole: w, cents: x } = Td(y ? "—" : a ?? "—"), v = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("div", { ref: u, id: h, style: p, className: v, "data-ds-check": "metric", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-metric-label mds-type-label", children: t }),
    /* @__PURE__ */ e("p", { className: "mds-metric-amount", children: c ? /* @__PURE__ */ e("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : y ? /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ d(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero mds-metric-value--hidden",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          "data-ds-check": "amount-hidden",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e("bdi", { dir: "ltr", children: /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: ge().hiddenGlyph }) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: ge().hidden })
    ] }) : /* @__PURE__ */ d(ee, { children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ d("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: w }),
            x ? /* @__PURE__ */ e("span", { className: "mds-metric-value-cents", children: x }) : null
          ] })
        }
      ),
      r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    i && !c ? /* @__PURE__ */ e("p", { className: "mds-metric-diff", children: i }) : null,
    s && !c ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", f ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...b,
        children: s
      }
    ) : null
  ] });
}
const Qm = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Ld({ size: t, ...n }) {
  return /* @__PURE__ */ e(
    Zd,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const Km = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], Qt = /* @__PURE__ */ new Set(), _a = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    _a.seen = !0;
  },
  !0
);
const $d = Ze("motion.press-cancel-px"), wt = { current: null };
function Jm({
  open: t,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: i,
  children: s,
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const u = H(null), g = H(null), f = H(null), [b, k] = C(t ? "shown" : "hidden"), [y, w] = C(t);
  t !== y && (w(t), t && b !== "shown" ? k("shown") : !t && b === "shown" && k("closing"));
  const x = b !== "hidden", v = b === "closing", [S, N] = C(!1), [B, A] = C(!1), [M, P] = C(!1), [j, _] = C(0), V = H(a);
  X(() => {
    V.current = a;
  }, [a]);
  const E = H(r);
  X(() => {
    E.current = r;
  }, [r]);
  const R = H(null), D = H(0), z = H(0), Z = H(!1), T = H(!1), [$] = C(() => /* @__PURE__ */ Symbol("side-panel")), Y = he(() => {
    const O = g.current;
    return !O || typeof window > "u" ? 1 : window.getComputedStyle(O).direction === "ltr" ? -1 : 1;
  }, []), q = he((O) => {
    k("hidden"), N(!1), _(0), A(!1), P(!1), Z.current = !1, R.current?.focus?.(), O && V.current?.(), E.current?.();
  }, []), G = H(!1), re = he(() => {
    T.current || (G.current = !0, k((O) => O === "shown" ? "closing" : O));
  }, []), ce = H(() => {
  });
  X(() => {
    ce.current = re;
  }, [re]);
  const se = H(Y);
  X(() => {
    se.current = Y;
  }, [Y]), X(() => {
    if (b !== "closing") return;
    const O = G.current;
    G.current = !1;
    const pe = g.current, ie = f.current;
    pe && (pe.style.transform = `translateX(${100 * se.current()}%)`), ie && (ie.style.opacity = "0");
    let te = !1, K = null, me = null, fe = null;
    const ue = () => {
      te || W || (W = !0, K && me && K.removeEventListener("transitionend", me), fe !== null && clearTimeout(fe), q(O));
    };
    let W = !1;
    const Q = typeof requestAnimationFrame == "function" ? (le) => requestAnimationFrame(le) : (le) => setTimeout(le, 0), L = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-ms") ?? "", J = parseFloat(L), ne = Number.isNaN(J) ? 0 : Math.ceil((L.includes("ms") ? J : J * 1e3) * 4) + 120;
    return fe = setTimeout(ue, ne), Q(() => {
      if (te) return;
      if (K = g.current, !K) {
        ue();
        return;
      }
      const Ae = (typeof getComputedStyle == "function" ? getComputedStyle(K) : null)?.transitionDuration ?? "";
      if (!(Ae && Ae !== "0s" && Ae !== "")) {
        ue();
        return;
      }
      const We = String(Ae).split(",");
      let $e = 0;
      for (const Ue of We) {
        const Ve = parseFloat(Ue);
        Number.isNaN(Ve) || ($e = Math.max($e, Ue.includes("ms") ? Ve : Ve * 1e3));
      }
      me = (Ue) => {
        Ue.target === K && ue();
      }, fe !== null && clearTimeout(fe), fe = setTimeout(ue, Math.ceil($e * 1.25) + 40), K.addEventListener("transitionend", me);
    }), () => {
      te = !0, K && me && K.removeEventListener("transitionend", me), fe !== null && clearTimeout(fe);
    };
  }, [b, q]), X(() => {
    if (!x) return;
    if (T.current = n, Qt.add($), n || Qo($), D.current = performance.now(), typeof document < "u") {
      const te = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-sheet-open-settle-ms"
      ) ?? "", K = parseFloat(te);
      z.current = Number.isNaN(K) ? 0 : te.includes("ms") ? K : K * 1e3;
    }
    let O = null;
    const pe = u.current;
    if (!n && pe && typeof window < "u" && typeof document < "u" && window.getComputedStyle(pe).position === "fixed") {
      O = [];
      let ie = pe.parentElement;
      for (; ie; ) {
        for (const te of Array.from(ie.parentElement?.children ?? []))
          te !== ie && te instanceof HTMLElement && !te.contains(pe) && (te.setAttribute("inert", ""), O.push(te));
        ie = ie.parentElement;
      }
    }
    return () => {
      if (Qt.delete($), n || Ko($), O) for (const ie of O) ie.removeAttribute("inert");
    };
  }, [x, $]), X(() => {
    if (!x || !t || b === "closing") return;
    const O = document.activeElement ?? null;
    O && u.current && !u.current.contains(O) && (R.current = O);
  }, [x]), X(() => {
    if (!x || b === "closing") return;
    const O = g.current, pe = f.current;
    O && (O.style.transform = ""), pe && (pe.style.opacity = "");
    const ie = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (K) => setTimeout(() => K(performance.now()), 0), te = ie(() => {
      ie(() => N(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(te);
    };
  }, [x, b]), X(() => {
    if (!S || !x || b === "closing" || T.current) return;
    const O = g.current;
    if (!O) return;
    const ie = (i ? O.querySelector(
      `#${typeof CSS < "u" && CSS.escape ? CSS.escape(i) : i}`
    ) ?? document.getElementById?.(i) ?? null : null) ?? O;
    let te = !1;
    const K = () => {
      te || (te = !0, O.removeEventListener("transitionend", me), clearTimeout(Q), ie.focus?.());
    }, me = (L) => {
      L.target === O && K();
    }, ue = (typeof getComputedStyle == "function" ? getComputedStyle(O) : null)?.transitionDuration ?? "", W = ue && ue !== "0s" && ue !== "";
    let Q = setTimeout(() => {
    }, 0);
    if (!W)
      return K(), clearTimeout(Q), () => {
      };
    let I = 0;
    for (const L of String(ue).split(",")) {
      const J = parseFloat(L);
      Number.isNaN(J) || (I = Math.max(I, L.includes("ms") ? J : J * 1e3));
    }
    return Q = setTimeout(K, Math.ceil(I * 1.25) + 40), O.addEventListener("transitionend", me), () => {
      te = !0, O.removeEventListener("transitionend", me), clearTimeout(Q);
    };
  }, [S, v, x]), X(() => {
    if (!x || b === "closing") return;
    const O = g.current;
    if (!O) return;
    const pe = (ie) => {
      if (ie.key !== "Tab") return;
      const te = Array.from(
        O.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (W) => W.getAttribute("aria-hidden") !== "true" && !W.hasAttribute("inert") && window.getComputedStyle(W).visibility !== "hidden"
      );
      if (!te.length) return;
      const K = te[0], me = te[te.length - 1], fe = document.activeElement, ue = fe !== null && O.contains(fe);
      ie.shiftKey && (!ue || fe === K) ? (ie.preventDefault(), me.focus()) : !ie.shiftKey && (!ue || fe === me) && (ie.preventDefault(), K.focus());
    };
    return O.addEventListener("keydown", pe), () => O.removeEventListener("keydown", pe);
  }, [x, b]), X(() => {
    const O = (pe) => {
      if (pe.key !== "Escape" || !x || b === "closing" || T.current) return;
      const ie = g.current;
      if (!ie) return;
      let te = null;
      for (const me of Qt) te = me;
      if (te !== $) return;
      const K = ie.getBoundingClientRect();
      if (K.width > 0 && typeof document.elementFromPoint == "function") {
        const me = K.left + K.width / 2, fe = K.top + Math.min(K.height / 2, 400), ue = document.elementFromPoint(me, fe);
        if (ue && !ie.contains(ue) && !(u.current?.contains(ue) ?? !1)) return;
      }
      re();
    };
    return window.addEventListener("keydown", O), () => window.removeEventListener("keydown", O);
  }, [x, b, $, re]);
  const ae = H(null), oe = () => g.current?.getBoundingClientRect().width ?? 0, Se = (O) => {
    if (!T.current && !(O.pointerType === "mouse" && O.button !== 0) && (ae.current = {
      id: O.pointerId,
      startX: O.clientX,
      startY: O.clientY,
      lastX: O.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, b === "closing")) {
      const pe = g.current;
      pe && (pe.style.transform = j ? `translateX(${j}px)` : "");
      const ie = f.current;
      ie && (ie.style.opacity = ""), G.current = !1, k("shown"), N(!0);
    }
  };
  X(() => {
    const O = (te) => {
      const K = ae.current;
      if (!K || K.id !== te.pointerId || b === "closing") return;
      const me = te.clientX - K.startX, fe = te.clientY - K.startY, ue = Y();
      if (!K.locked)
        if (S && Math.abs(me) >= $d && Math.abs(me) > Math.abs(fe))
          K.locked = !0, Z.current = !0, A(!0);
        else
          return;
      const W = performance.now(), Q = W - K.lastT;
      Q > 0 && (K.velocity = ue * (te.clientX - K.lastX) / Q), K.lastX = te.clientX, K.lastT = W;
      const I = ue * me;
      let L;
      I >= 0 ? L = I : L = Math.max(-24, I * 0.25), _(L);
      const J = oe(), ne = f.current;
      ne && J > 0 && (ne.style.opacity = String(Math.max(0, Math.min(1, 1 - L / J))));
    }, pe = () => {
      const te = ae.current;
      if (!te || (ae.current = null, !te.locked)) return;
      A(!1);
      const K = oe(), me = j, fe = K > 0 && me > K * 0.3, ue = te.velocity > 0.6;
      if (fe || ue)
        re();
      else {
        _(0), P(!0);
        const W = f.current;
        W && (W.style.opacity = "");
        const Q = g.current, I = () => {
          P(!1), Q && Q.removeEventListener("transitionend", L);
        }, L = (J) => {
          J.target === Q && I();
        };
        Q && typeof Q.addEventListener == "function" && (Q.addEventListener("transitionend", L), setTimeout(I, 400));
      }
    }, ie = () => {
      const te = ae.current;
      if (!te || (ae.current = null, !te.locked)) return;
      A(!1), _(0), P(!0);
      const K = f.current;
      K && (K.style.opacity = ""), setTimeout(() => P(!1), 400);
    };
    return window.addEventListener("pointermove", O), window.addEventListener("pointerup", pe), window.addEventListener("pointercancel", ie), () => {
      window.removeEventListener("pointermove", O), window.removeEventListener("pointerup", pe), window.removeEventListener("pointercancel", ie);
    };
  }, [b, S, j, Y, re]);
  const Ce = (O) => {
    Z.current && (O.preventDefault(), O.stopPropagation(), Z.current = !1);
  }, { density: Me } = pn(), He = [
    "mds-side-panel",
    Me === "large" ? "mds-side-panel--driver" : "",
    S && !v ? "mds-side-panel--open" : "",
    v ? "mds-side-panel--closing" : "",
    B ? "mds-side-panel--dragging" : "",
    M ? "mds-side-panel--returning" : "",
    l
  ].filter(Boolean).join(" ");
  return x ? /* @__PURE__ */ d(
    "div",
    {
      ref: (O) => {
        u.current = O, O && (O.close = () => ce.current()), typeof h == "function" ? h(O) : h && (h.current = O);
      },
      id: c,
      style: m,
      className: He,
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
            onPointerDown: (O) => {
              wt.current = O.pointerId;
            },
            onPointerUp: (O) => {
              wt.current === O.pointerId && (wt.current = null, !(performance.now() - D.current < z.current) && re());
            },
            onPointerCancel: () => {
              wt.current = null;
            },
            onClick: () => {
              _a.seen || performance.now() - D.current < z.current || re();
            }
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            ref: g,
            className: "mds-side-panel-panel",
            tabIndex: -1,
            style: j !== 0 ? { transform: `translateX(${j}px)` } : void 0,
            onPointerDown: Se,
            onClickCapture: Ce,
            children: s
          }
        )
      ]
    }
  ) : null;
}
const eu = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion",
  "driverMotion"
], Fe = {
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
}, Mt = 120;
function Vd() {
  return {
    "--ds-motion-invite-idle": `${Fe.idle}ms`,
    "--ds-motion-invite-max-wait": `${Fe["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${Fe.ms}ms`,
    "--ds-motion-invite-signal-extra": `${Fe["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${Fe.offset}px`,
    "--ds-motion-exit-sm": `${Mt}ms`
  };
}
const Id = Ze("motion.brand.invite.tip-ms"), Ed = Ze("quality.invite-tip-tap-guard-ms"), Rd = Ze("motion.press-cancel-px"), _d = [
  ".mds-sheet",
  ".mds-side-panel",
  ".mds-toast",
  '[role="dialog"]'
];
function Wn() {
  if (typeof document > "u") return !1;
  const t = document.activeElement;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable) || typeof window < "u" && window.scrollY > 8 || typeof navigator < "u" && navigator.onLine === !1) return !0;
  for (const n of document.querySelectorAll(".mds-context-bar--searching"))
    if (n.getClientRects().length > 0) return !0;
  for (const n of _d)
    for (const a of document.querySelectorAll(n))
      if (!a.closest("[data-ds-ask-tip]") && a.getClientRects().length && getComputedStyle(a).position === "fixed")
        return !0;
  return !1;
}
function Dd(t, n) {
  if (typeof document > "u" || typeof document.elementsFromPoint != "function") return !1;
  const a = [
    [t.left + 1, t.top + 1],
    [t.left + t.width - 1, t.top + 1],
    [t.left + 1, t.top + t.height - 1],
    [t.left + t.width - 1, t.top + t.height - 1],
    [t.left + t.width / 2, t.top + t.height / 2]
  ];
  for (const [r, i] of a)
    for (const s of document.elementsFromPoint(r, i)) {
      const l = s;
      if (!(n && (s === n || n.contains(l))) && l.closest("[data-ds-ask-tip]") === null && (l.closest('button, a, input, textarea, select, [role="button"], [tabindex]') !== null || l.closest(".mds-money, .mds-metric, [data-ds-value]") !== null))
        return !0;
    }
  return !1;
}
function tu({
  selected: t = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: i = !1,
  onInviteEnd: s,
  inviteAllowed: l,
  inviteTip: c,
  inviteTipAllowed: m,
  onInviteTipEnd: h,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const k = H(null), [y, w] = C("idle"), [x, v] = C(null), S = H(null), N = H({ inviteTip: c, inviteTipAllowed: m, onInviteTipEnd: h, onPress: n });
  X(() => {
    N.current = { inviteTip: c, inviteTipAllowed: m, onInviteTipEnd: h, onPress: n };
  });
  const B = H([]), A = H(0), M = H(!0), P = H(!1), j = H(null), _ = he(() => {
    B.current.forEach((W) => window.clearTimeout(W)), B.current = [];
  }, []), V = he(
    (W) => {
      if (!(!P.current && W !== "blocked") && (_(), !M.current)) {
        if (M.current = !0, P.current = !1, N.current.onInviteTipEnd?.(W), W === "opened" && N.current.onPress?.(), W === "blocked") {
          w("idle"), v(null);
          return;
        }
        w((Q) => Q === "idle" ? Q : "leaving"), B.current.push(window.setTimeout(() => {
          w("idle"), v(null);
        }, Mt + 60));
      }
    },
    [_]
  ), E = he(() => {
    const W = N.current;
    if (W.inviteTip && W.inviteTipAllowed !== !1) {
      if (Wn()) {
        W.onInviteTipEnd?.("blocked");
        return;
      }
      M.current = !1, P.current = !0, v(null), w("measuring");
    }
  }, []);
  X(() => _, [_]);
  const [R, D] = C(!0);
  X(() => {
    const W = () => {
      const Q = k.current?.closest(".mds-context-bar"), I = Q ? Q.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      D((L) => L === I >= 360 ? L : I >= 360);
    };
    return W(), window.addEventListener("resize", W), () => window.removeEventListener("resize", W);
  }, []);
  const [z, Z] = C(!1), T = H(r);
  X(() => {
    const W = T.current;
    if (T.current = r, !W || r) return;
    Z(!0);
    const Q = window.setTimeout(() => Z(!1), Mt);
    return () => window.clearTimeout(Q);
  }, [r]);
  const $ = R && (r || z), [Y, q] = C(!1), G = H(!1);
  X(() => {
    G.current = Y;
  });
  const [re, ce] = C(!1), [se, ae] = C(i);
  se !== i && (ae(i), i || ce(!1));
  const oe = H(!1), Se = !i || re ? "idle" : Y ? "playing" : "waiting", Ce = H([]), Me = he(() => {
    Ce.current.forEach((W) => window.clearTimeout(W)), Ce.current = [];
  }, []), He = he(
    (W) => {
      Me();
      const Q = k.current?.querySelector("svg");
      if (Q)
        if (W)
          Q.style.transition = "none", Q.style.transform = "";
        else {
          const I = getComputedStyle(Q).transform;
          Q.style.transition = "none", Q.style.transform = I === "none" ? "" : I, Q.getBoundingClientRect(), Q.style.transition = `transform ${Mt}ms var(--ds-motion-ease-move, ease)`, Q.style.transform = "rotate(0deg)";
        }
      q(!1), G.current = !1, oe.current = !1, ce(!0), s?.(W), W && E();
    },
    [Me, s, E]
  );
  X(() => {
    if (!i) return;
    oe.current = !0;
    let W = 0;
    const Q = () => (W = window.setTimeout(() => {
      if (l && !l()) {
        Ce.current.push(Q());
        return;
      }
      I();
    }, Fe.idle), W), I = () => {
      q(!0), G.current = !0;
      const ne = k.current?.querySelector("svg");
      ne && (ne.style.transition = `transform ${Fe.ms}ms var(--ds-motion-ease-move, ease)`, ne.style.transform = `rotate(${Fe.turn}deg)`);
      const le = Fe.ms + Fe["signal-extra"];
      Ce.current.push(window.setTimeout(() => He(!0), le + 20));
    }, L = () => {
      !oe.current || G.current || (window.clearTimeout(W), Ce.current.push(Q()));
    }, J = () => {
      oe.current && document.hidden && He(!1);
    };
    return Ce.current.push(Q()), Ce.current.push(
      window.setTimeout(() => {
        oe.current && !G.current && He(!1);
      }, Fe["max-wait"])
    ), window.addEventListener("pointerdown", L, !0), window.addEventListener("scroll", L, !0), window.addEventListener("keydown", L, !0), document.addEventListener("visibilitychange", J), () => {
      window.removeEventListener("pointerdown", L, !0), window.removeEventListener("scroll", L, !0), window.removeEventListener("keydown", L, !0), document.removeEventListener("visibilitychange", J), Me(), oe.current = !1, G.current = !1;
    };
  }, [i]), De(() => {
    if (y !== "measuring") return;
    const W = k.current, Q = S.current, I = Q?.querySelector(".mds-ask-tip-body");
    if (!W || !Q || !I) {
      M.current = !0, P.current = !1, w("idle");
      return;
    }
    const L = W.querySelector(".mds-ask-symbol"), ne = (W.querySelector(".mds-ask-face") ?? W).getBoundingClientRect(), le = L ? L.getBoundingClientRect() : ne, Ae = document.documentElement.clientWidth || ne.right, Le = getComputedStyle(W), We = parseFloat(Le.getPropertyValue("--mds-layout-screen-margin-phone")) || 16, $e = I.offsetWidth, Ue = le.left + le.width / 2, Ve = Math.max(We, Math.min(Ue - $e / 2, Ae - We - $e)), at = ne.bottom, qa = Math.max(0, Ue - Ve), Oa = Q.offsetHeight || 24;
    if (Dd({ left: Ve, top: at + 4, width: Math.max($e, 1), height: Math.max(Oa - 4, 1) }, Q)) {
      V("blocked");
      return;
    }
    v({ left: Ve, top: at, arrowX: qa }), w("showing"), A.current = performance.now(), B.current.push(window.setTimeout(() => V("timeout"), Id));
  }, [y, V]), X(() => {
    if (y !== "showing") return;
    const W = (ne) => {
      const le = ne.target;
      if (!le) return;
      const Le = S.current?.querySelector(".mds-ask-tip-body");
      Le instanceof Node && (Le === le || Le.contains(le)) || k.current?.contains(le) || V("dismissed");
    }, Q = () => V("dismissed"), I = () => V("dismissed"), L = (ne) => {
      const le = ne.target;
      le && (le.tagName === "INPUT" || le.tagName === "TEXTAREA" || le.tagName === "SELECT" || le.isContentEditable) && V("interrupted");
    }, J = window.setInterval(() => {
      Wn() && V("interrupted");
    }, 250);
    return window.addEventListener("pointerdown", W, !0), window.addEventListener("scroll", Q, !0), window.addEventListener("keydown", I, !0), document.addEventListener("focusin", L, !0), () => {
      window.clearInterval(J), window.removeEventListener("pointerdown", W, !0), window.removeEventListener("scroll", Q, !0), window.removeEventListener("keydown", I, !0), document.removeEventListener("focusin", L, !0);
    };
  }, [y, V]);
  const O = (W) => {
    if (W.stopPropagation(), j.current = { x: W.clientX, y: W.clientY }, performance.now() - A.current < Ed) {
      V("dismissed");
      return;
    }
  }, pe = (W) => {
    W.stopPropagation();
    const Q = j.current;
    if (j.current = null, !Q) return;
    Math.hypot(W.clientX - Q.x, W.clientY - Q.y) < Rd ? V("opened") : V("dismissed");
  }, ie = he(() => {
    if (P.current) {
      V("opened");
      return;
    }
    G.current && He(!1), n?.();
  }, [He, n, V]), { isPressed: te, pressProps: K } = U({ onPress: ie, onLongPress: a }), me = he(
    (W) => {
      W.key !== "Enter" && W.key !== " " || (W.preventDefault(), G.current && He(!1), n?.());
    },
    [He, n]
  ), fe = o(t ? "sr.askUnread" : "sr.ask"), ue = he(
    (W) => {
      k.current = W, typeof f == "function" ? f(W) : f && (f.current = W);
    },
    [f]
  );
  return /* @__PURE__ */ d(
    "button",
    {
      ref: ue,
      id: u,
      type: "button",
      className: ["mds-ask-button", p].filter(Boolean).join(" "),
      "aria-label": fe,
      "data-ds-check": "ask-button",
      "data-pressed": te ? "" : void 0,
      "data-ds-invite": Se === "idle" ? void 0 : Se,
      "data-ds-ask-labeled": $ ? "" : void 0,
      "data-ds-ask-label-fold": z ? "true" : void 0,
      style: { ...Vd(), ...g },
      onKeyDown: me,
      ...K,
      ...b,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-ask-face", children: [
          /* @__PURE__ */ d("span", { className: "mds-ask-symbol", children: [
            /* @__PURE__ */ e(Et, { size: 24 }),
            t ? /* @__PURE__ */ e("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
          ] }),
          $ ? /* @__PURE__ */ e("span", { className: "mds-ask-label", children: o("ask.label") }) : null
        ] }),
        y !== "idle" ? /* @__PURE__ */ d(
          "span",
          {
            ref: S,
            "data-ds-ask-tip": "",
            "aria-hidden": "true",
            className: [
              "mds-ask-tip",
              y === "showing" ? "mds-ask-tip--in" : "",
              y === "leaving" ? "mds-ask-tip--out" : ""
            ].filter(Boolean).join(" "),
            style: x ? { left: `${x.left}px`, top: `${x.top}px` } : { visibility: "hidden", left: "0px", top: "0px" },
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: "mds-ask-tip-arrow",
                  "aria-hidden": "true",
                  style: x ? { insetInlineStart: `${x.arrowX - 4}px` } : void 0
                }
              ),
              /* @__PURE__ */ e("span", { className: "mds-ask-tip-shim", "aria-hidden": "true" }),
              /* @__PURE__ */ e(
                "span",
                {
                  className: "mds-ask-tip-body mds-type-micro",
                  onPointerDown: O,
                  onPointerUp: pe,
                  children: c
                }
              )
            ]
          }
        ) : null
      ]
    }
  );
}
const nu = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "labeled",
  "labelFold",
  "inviteWaiting",
  "invitePlaying",
  "inviteTip",
  "longPressRecording"
];
function au({
  value: t = 0,
  label: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const { isPressed: m, pressProps: h } = U({ onPress: a }), p = hn(t, ia.unread), u = n ?? (t > 0 ? o("sr.notificationsCount", { counted: p }) : o("sr.notifications")), g = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    t > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: l,
      id: i,
      style: s,
      type: "button",
      className: g,
      "aria-label": u,
      "data-ds-check": "notifications-button",
      ...c,
      ...h,
      children: [
        /* @__PURE__ */ e(Cr, {}),
        t > 0 ? /* @__PURE__ */ e("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const ru = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
], Fd = Ze("size.bar-button");
function iu({
  label: t,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: i,
  target: s = "sheet",
  appearance: l = "default",
  unread: c = !1,
  expanded: m,
  onPress: h,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: y } = U({ onPress: h }), w = l === "bar", x = l === "panel", [v, S] = C(!1), N = H(null);
  De(() => {
    if (!w) return;
    const P = N.current;
    if (!P) return;
    const j = document.createElement("span");
    j.className = "mds-project-switcher-measure mds-project-switcher-text", j.setAttribute("aria-hidden", "true");
    const _ = document.createElement("span");
    _.className = "mds-project-switcher-name mds-type-label-strong", _.textContent = t;
    const V = document.createElement("span");
    V.className = "mds-project-switcher-role", V.textContent = n ?? "", j.append(_, V), P.appendChild(j);
    const E = j.offsetHeight > Fd + 1;
    j.remove(), S((R) => R === E ? R : E);
  });
  const B = [
    "mds-project-switcher",
    w ? "mds-project-switcher--bar" : "",
    x ? "mds-project-switcher--panel" : "",
    k ? "mds-project-switcher--pressed" : "",
    p
  ].filter(Boolean).join(" "), A = w ? !1 : s === "panel" || x ? !0 : !a, M = w ? c ? o("account.entryNameUnread", {
    name: o("account.entryName", { line1: t, line2: n ?? "" })
  }) : o("account.entryName", { line1: t, line2: n ?? "" }) : void 0;
  return /* @__PURE__ */ d(
    "button",
    {
      ref: f,
      id: u,
      style: g,
      type: "button",
      className: B,
      "data-ds-check": "project-switcher",
      "aria-label": M,
      "aria-haspopup": w || s === "panel" ? "dialog" : void 0,
      "aria-expanded": m,
      ...b,
      ...y,
      children: [
        w ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-tile", "aria-hidden": "true", "data-ds-check": "project-switcher-bar" }) : null,
        /* @__PURE__ */ d("span", { className: "mds-project-switcher-mark", children: [
          /* @__PURE__ */ e(
            xe,
            {
              size: "sm",
              variant: w ? "surface" : "canvas",
              value: t,
              src: r === "person" ? i : void 0
            }
          ),
          w && c ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-dot", "aria-hidden": "true", "data-ds-check": "project-switcher-bar-dot" }) : null
        ] }),
        /* @__PURE__ */ d("span", { className: "mds-project-switcher-text", ref: w ? N : void 0, children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-project-switcher-name",
                w ? "mds-type-label-strong" : x ? "mds-type-title-card" : "mds-type-body-strong"
              ].join(" "),
              children: t
            }
          ),
          n ? /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-project-switcher-role",
                w && v ? "mds-project-switcher-role--bar-compact" : ""
              ].filter(Boolean).join(" "),
              children: n
            }
          ) : null
        ] }),
        A ? /* @__PURE__ */ e(
          Rt,
          {
            className: [
              "mds-project-switcher-caret",
              /* K4: the caret rotates 180° while the list under the panel
               * header is open (motion.duration.xs — the quick token today;
               * A8's ladder renames it). */
              x && m ? "mds-project-switcher-caret--open" : ""
            ].filter(Boolean).join(" ")
          }
        ) : null
      ]
    }
  );
}
const su = [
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
], qd = Ze("quality.search-debounce-ms"), Od = Ze("motion.exit.ms");
function ou({
  leading: t,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: i,
  search: s,
  query: l,
  results: c,
  recent: m,
  onRecentPress: h,
  onRecentRemove: p,
  searchState: u = "idle",
  applied: g,
  onClearApplied: f,
  onMore: b,
  className: k,
  id: y,
  style: w,
  ref: x,
  children: v,
  ...S
}) {
  const [N, B] = C(!1), [A, M] = C(""), [P, j] = C(null), _ = H(null), V = H(null), E = H(null), R = H(null), D = H(null), z = H(null), Z = H({ L: 0, R: 0 }), T = H(null), $ = H(!0), Y = Je(), [q, G] = C(!1);
  De(() => {
    const L = V.current;
    if (!L || typeof ResizeObserver > "u") return;
    const J = Ze("size.row-text-min-width"), ne = () => G(L.getBoundingClientRect().width < J);
    ne();
    const le = new ResizeObserver(ne);
    return le.observe(L), () => le.disconnect();
  }, [N, i]);
  const re = he(
    (L) => {
      B(!1), j(null), M(""), z.current !== null && clearTimeout(z.current), L && s?.onCancel?.();
    },
    [s]
  ), ce = he(() => {
    T.current !== null && (window.clearTimeout(T.current), T.current = null), re($.current);
  }, [re]), se = he(
    (L) => {
      if (!N) return;
      if ($.current = L, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        re(L);
        return;
      }
      const { L: ne, R: le } = Z.current;
      j({ mode: "closing", L: ne, R: le }), T.current !== null && window.clearTimeout(T.current), T.current = window.setTimeout(ce, Od + 120);
    },
    [N, re, ce]
  );
  X(
    () => () => {
      T.current !== null && window.clearTimeout(T.current);
    },
    []
  ), X(() => {
    if (!N) return;
    const L = (J) => {
      J.key === "Escape" && se(!0);
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [N, se]);
  const ae = () => {
    A && (z.current !== null && clearTimeout(z.current), s?.onQueryChange?.(A), s?.onSubmit?.(A));
  }, oe = () => {
    if (N) return;
    let L = 0, J = 0;
    const ne = E.current?.getBoundingClientRect(), le = D.current;
    if (ne && le) {
      const Ae = window.getComputedStyle(le), Le = le.getBoundingClientRect(), We = parseFloat(Ae.paddingLeft) || 0, $e = parseFloat(Ae.paddingRight) || 0;
      L = Math.max(0, ne.left - (Le.left + We)), J = Math.max(0, Le.right - $e - ne.right);
    }
    Z.current = { L, R: J }, M(l ?? ""), Ua(() => {
      B(!0), j({ mode: "from", L, R: J });
    }), s?.onOpen?.(), _.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        j((Ae) => Ae && Ae.mode === "from" ? { ...Ae, mode: "open" } : Ae);
      });
    });
  }, Se = (L) => {
    M(L), z.current !== null && clearTimeout(z.current), z.current = setTimeout(() => s?.onQueryChange?.(L), qd);
  }, { isPressed: Ce, pressProps: Me } = U({ onPress: oe }), { isPressed: He, pressProps: O } = U({ onPress: () => se(!0) }), { isPressed: pe, pressProps: ie } = U({ onPress: b }), { pressProps: te } = U({ onPress: () => se(!0) }), { isPressed: K, pressProps: me } = U({
    onPress: () => {
      M(""), z.current !== null && clearTimeout(z.current), s?.onQueryChange?.(""), _.current?.focus();
    }
  }), { pressProps: fe } = U({ onPress: () => s?.onQueryChange?.(A) }), { pressProps: ue } = U({ onPress: () => f?.() }), W = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    N ? "mds-context-bar--searching" : "",
    k
  ].filter(Boolean).join(" "), Q = N && (u !== "idle" || !!c), I = N && !A && !!m?.length;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: (L) => {
        D.current = L, typeof x == "function" ? x(L) : x && (x.current = L);
      },
      id: y,
      style: w,
      className: W,
      role: "banner",
      "aria-label": i,
      "data-ds-check": "context-bar",
      ...S,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-context-bar-start", "aria-hidden": N || void 0, children: t ?? v }),
        /* @__PURE__ */ d("div", { className: "mds-context-bar-center", children: [
          s ? /* @__PURE__ */ e(
            "h1",
            {
              className: [
                "mds-context-bar-h1",
                N ? "mds-context-bar-h1--searching" : ""
              ].filter(Boolean).join(" "),
              children: /* @__PURE__ */ d(
                "button",
                {
                  ref: E,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    q ? "mds-context-bar-box--icon-hidden" : "",
                    Ce ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": i,
                  "aria-describedby": Y,
                  "aria-hidden": N || void 0,
                  inert: N || void 0,
                  ...Me,
                  children: [
                    q ? null : /* @__PURE__ */ e(ca, { size: 20 }),
                    /* @__PURE__ */ e("span", { ref: V, className: "mds-context-bar-name", children: i }),
                    /* @__PURE__ */ e("span", { id: Y, className: "mds-context-bar-hint", children: o("search.openHint", { screen: i }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ e("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ e("span", { ref: V, className: "mds-context-bar-name mds-context-bar-name--bare", children: i }) }),
          N ? /* @__PURE__ */ d(
            "div",
            {
              ref: R,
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
              onTransitionEnd: (L) => {
                L.propertyName === "clip-path" && P?.mode === "closing" && ce();
              },
              children: [
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    className: [
                      "mds-context-bar-back",
                      He ? "mds-context-bar-back--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": o("button.back"),
                    ...O,
                    children: /* @__PURE__ */ e(ot, {})
                  }
                ),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: _,
                    className: "mds-context-bar-input mds-type-body-strong",
                    type: "search",
                    enterKeyHint: "search",
                    placeholder: o("search.placeholder", { screen: i }),
                    value: A,
                    onChange: (L) => Se(L.target.value),
                    onKeyDown: (L) => {
                      L.key === "Enter" && ae();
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
                      K ? "mds-context-bar-clear--pressed" : ""
                    ].filter(Boolean).join(" "),
                    "aria-label": o("sr.clearSearch"),
                    ...me,
                    children: /* @__PURE__ */ e(Qe, {})
                  }
                ) : null
              ]
            }
          ) : null
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-context-bar-end", "aria-hidden": N || void 0, children: [
          n,
          a === "sub" && b ? /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                pe ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": o("sr.more"),
              ...ie,
              children: /* @__PURE__ */ e(_t, {})
            }
          ) : null
        ] }),
        N ? /* @__PURE__ */ d("div", { className: "mds-context-bar-below", children: [
          /* @__PURE__ */ e("div", { className: "mds-context-bar-scrim", ...te }),
          I ? /* @__PURE__ */ e("div", { className: "mds-context-bar-recent", children: m.slice(0, 5).map((L) => /* @__PURE__ */ e(zd, { text: L, onPress: h, onRemove: p }, L)) }) : null,
          Q ? /* @__PURE__ */ d("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
            u === "loading" ? /* @__PURE__ */ e("p", { className: "mds-context-bar-state mds-type-caption", children: o("search.searching") }) : null,
            u === "empty" ? /* @__PURE__ */ d("div", { className: "mds-context-bar-state", children: [
              /* @__PURE__ */ e("p", { className: "mds-type-body", children: o("search.empty", { query: A, screen: i }) }),
              /* @__PURE__ */ e("p", { className: "mds-type-caption", children: o("search.emptyHint") })
            ] }) : null,
            u === "error" ? /* @__PURE__ */ d("div", { className: "mds-context-bar-state", children: [
              /* @__PURE__ */ e("p", { className: "mds-type-body", children: o("search.error") }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "mds-context-bar-retry",
                  ...fe,
                  children: o("button.retry")
                }
              )
            ] }) : null,
            c
          ] }) : null
        ] }) : g ? /* @__PURE__ */ d("div", { className: "mds-context-bar-applied", children: [
          /* @__PURE__ */ e("span", { className: "mds-context-bar-applied-text mds-type-caption", children: o("search.applied", { query: g }) }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-context-bar-applied-clear",
              "aria-label": o("sr.clearSearch"),
              ...ue,
              children: /* @__PURE__ */ e(Qe, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function zd({
  text: t,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: i } = U({ onPress: () => n?.(t) }), { pressProps: s } = U({ onPress: () => a?.(t) });
  return /* @__PURE__ */ d("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ d("button", { type: "button", className: "mds-context-bar-recent-hit", ...i, children: [
      /* @__PURE__ */ e("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ka, { size: 20 }) }),
      /* @__PURE__ */ e("span", { className: "mds-context-bar-recent-text", children: t })
    ] }),
    a ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: "mds-context-bar-recent-remove",
        "aria-label": o("sr.clearSearch"),
        ...s,
        children: /* @__PURE__ */ e(Qe, { size: 20 })
      }
    ) : null
  ] });
}
const lu = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function Wd({ value: t }) {
  const n = typeof t == "number" ? t : null, a = n === null ? null : n >= 100 ? "99+" : String(n);
  return /* @__PURE__ */ e("span", { className: "mds-tab-badge", "aria-hidden": "true", children: a === null ? null : /* @__PURE__ */ e("span", { className: "mds-tab-badge-text", children: a }) });
}
function du({
  label: t,
  selected: n = !1,
  icon: a,
  badge: r,
  badgeLabel: i,
  onPress: s,
  className: l,
  ref: c,
  ...m
}) {
  const { isPressed: h, pressProps: p } = U({ onPress: s }), u = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    h ? "mds-tab--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: c,
      type: "button",
      role: "tab",
      className: u,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      "aria-label": r !== void 0 && r !== !1 && i ? i : void 0,
      tabIndex: n ? 0 : -1,
      "data-badge": r !== void 0 && r !== !1 ? typeof r == "number" ? "number" : "dot" : void 0,
      ...m,
      ...p,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-tab-capsule", "aria-hidden": "true", children: [
          r !== void 0 && r !== !1 ? /* @__PURE__ */ e(Wd, { value: r }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tab-icon", children: /* @__PURE__ */ e(a, { size: 24, weight: n ? "fill" : "regular" }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-tab-label", children: t })
      ]
    }
  );
}
function cu({
  children: t,
  value: n,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const m = Wa.toArray(t), h = m.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), p = n ?? 0;
  return /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      "data-ds-check": "tab-bar",
      ...c,
      children: m.map((u, g) => {
        if (u && typeof u == "object" && "props" in u) {
          const f = u.props, b = h ? f.selected === !0 : g === p;
          return {
            ...u,
            props: { ...f, selected: b, onPress: () => {
              f.onPress?.(), a?.(g);
            } }
          };
        }
        return u;
      })
    }
  );
}
const mu = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function uu({
  label: t,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const h = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d("header", { ref: c, id: s, style: l, className: h, "data-ds-check": "page-header", ...m, children: [
    n,
    /* @__PURE__ */ e("h2", { className: "mds-page-header-title", children: t }),
    r ? /* @__PURE__ */ e("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const hu = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], Ud = {
  draft: o("saveState.draft"),
  sending: o("saveState.sending"),
  saved: o("saveState.saved"),
  failed: o("saveState.failed")
};
function pu({
  saveState: t,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = la(t === "sending"), c = [
    "mds-save-state",
    `mds-save-state--${t}`,
    t === "sending" && !l ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      className: c,
      role: t === "failed" ? "alert" : void 0,
      "aria-busy": t === "sending" || void 0,
      "data-ds-check": "save-state",
      ...s,
      children: [
        t === "draft" ? /* @__PURE__ */ e(mi, { size: 14 }) : t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ e(ma, { size: 14 }) }) : t === "failed" ? /* @__PURE__ */ e(bn, { size: 14 }) : null,
        /* @__PURE__ */ e("span", { className: "mds-save-state-text", children: Ud[t] }),
        t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("sr.saveSaved") }) : null,
        t === "failed" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("sr.saveFailed") }) : null
      ]
    }
  );
}
const fu = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function gu({
  label: t,
  trailing: n,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const m = H(null), h = H(0), p = H(0), u = n ? 5e3 : 3e3;
  X(() => (h.current = u, p.current = Date.now(), m.current = window.setTimeout(() => a?.(), u), () => {
    m.current && window.clearTimeout(m.current), m.current = null;
  }), [t, u]);
  const g = () => {
    m.current && (window.clearTimeout(m.current), m.current = null, h.current -= Date.now() - p.current);
  }, f = () => {
    m.current || (p.current = Date.now(), m.current = window.setTimeout(() => a?.(), Math.max(0, h.current)));
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: g,
      onBlur: f,
      "data-ds-check": "toast",
      ...c,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-toast-text", children: t }),
        n ? /* @__PURE__ */ e("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const bu = ["default", "withAction", "focusedPaused"];
function ku({
  label: t,
  caption: n,
  value: a,
  direction: r,
  mark: i,
  draft: s = !1,
  time: l,
  onPress: c,
  onLongPress: m,
  state: h = "idle",
  disabled: p = !1,
  trailing: u,
  className: g,
  id: f,
  style: b,
  ref: k,
  ...y
}) {
  const { isPressed: w, pressProps: x } = U({ onPress: c, onLongPress: m, disabled: p });
  if (h === "loading")
    return /* @__PURE__ */ d("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: f, style: b, ref: k, children: [
      /* @__PURE__ */ e(xe, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
    ] });
  const v = [
    "mds-movement-row",
    "mds-object-row",
    w ? "mds-object-row--pressed" : "",
    p ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    g
  ].filter(Boolean).join(" "), S = [
    o(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    t,
    n,
    a == null ? o("money.ariaMissing") : "",
    s ? o("state.draft") : l ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "button",
    {
      ref: k,
      id: f,
      style: b,
      type: "button",
      className: v,
      disabled: p,
      "aria-label": S,
      "data-ds-check": "movement-row",
      ...x,
      ...y,
      children: [
        /* @__PURE__ */ e(
          xe,
          {
            value: i,
            children: i === void 0 ? r === "in" ? /* @__PURE__ */ e(Ki, { size: 24 }) : /* @__PURE__ */ e(es, { size: 24 }) : null
          }
        ),
        /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ d("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(de, { value: a, flow: r }) }),
          /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ e(ve, { tone: "waiting", label: o("state.draft") }) : u ?? l })
        ] })
      ]
    }
  );
}
const vu = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function xu({
  from: t,
  to: n,
  caption: a,
  value: r,
  mark: i,
  time: s,
  onPress: l,
  onLongPress: c,
  state: m = "idle",
  disabled: h = !1,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: y } = U({ onPress: l, onLongPress: c, disabled: h });
  if (m === "loading")
    return /* @__PURE__ */ d("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: u, style: g, ref: f, children: [
      /* @__PURE__ */ e(xe, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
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
  return /* @__PURE__ */ d(
    "button",
    {
      ref: f,
      type: "button",
      id: u,
      style: g,
      className: w,
      disabled: h,
      "aria-label": x,
      "data-ds-check": "transfer-row",
      ...y,
      ...b,
      children: [
        /* @__PURE__ */ e(xe, { value: i, children: i === void 0 ? /* @__PURE__ */ e(Ci, { size: 24 }) : null }),
        /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ d("span", { className: "mds-transfer-row-route", children: [
            t,
            /* @__PURE__ */ e("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: o("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ d("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(de, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const yu = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], Yd = {
  cash: wi,
  bank: Ai,
  wallet: Pi
};
function wu({
  label: t,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: i = !1,
  onPress: s,
  state: l = "idle",
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const { hidden: g } = qe(), f = l === "loading", b = Yd[n], { isPressed: k, pressProps: y } = U({ onPress: s, disabled: f }), w = [
    t,
    o("fund.balanceWord"),
    i ? o("sr.fundHasDraft") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), x = [
    "mds-card-shell",
    "mds-fund-card",
    k ? "mds-card-shell--pressed" : "",
    f ? "mds-fund-card--loading" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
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
        /* @__PURE__ */ d("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ e(xe, { size: "sm", children: /* @__PURE__ */ e(b, { size: 16 }) }),
          /* @__PURE__ */ e("span", { className: "mds-fund-card-name mds-type-body-strong", children: t }),
          i ? /* @__PURE__ */ e("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-fund-card-balance", children: f ? /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e(F, { variant: "hero" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] }) : g ? /* @__PURE__ */ e(de, { value: a, size: "lg" }) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e(de, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ e("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const Nu = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Un(t) {
  if (t == null) return null;
  const n = String(t).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Gd({
  value: t,
  total: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const { hidden: m } = qe(), h = m && a !== "loading", p = a === "loading", u = Un(t), g = Un(n), f = g !== null && g > 0 && u !== null && u >= 0, b = f ? Math.min(u, g) : 0, k = f ? g : 1, y = Math.round(b / k * 1e3) / 10, w = Math.max(k - b, 0), x = [
    "mds-payment-progress",
    h ? "mds-payment-progress--hidden" : "",
    p ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "payment-progress",
      ref: l,
      id: i,
      style: s,
      className: x,
      role: h || p ? void 0 : "progressbar",
      "aria-label": o("sr.debtProgress", {
        paid: Be(t, { texts: ge() }).aria,
        total: Be(n, { texts: ge() }).aria
      }),
      "aria-valuenow": h || p ? void 0 : y,
      "aria-valuemin": h || p ? void 0 : 0,
      "aria-valuemax": h || p ? void 0 : 100,
      "aria-busy": p || void 0,
      ...c,
      children: h ? /* @__PURE__ */ e("span", { className: "mds-payment-progress-hidden mds-type-caption", children: ge().hidden }) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ e("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ e(
          "span",
          {
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${y}%` }
          }
        ) }),
        /* @__PURE__ */ d("span", { className: "mds-payment-progress-line", children: [
          o("payment.paid"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(de, { value: b / 1e3 }) }),
          " · ",
          o("payment.remaining"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(de, { value: w / 1e3 }) })
        ] })
      ] })
    }
  );
}
const Au = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function Su({
  label: t,
  value: n,
  debt: a,
  caption: r,
  paid: i,
  total: s,
  tone: l,
  markTone: c,
  mark: m = !0,
  action: h,
  onPress: p,
  state: u = "idle",
  className: g,
  id: f,
  style: b,
  ref: k,
  ...y
}) {
  const { hidden: w } = qe(), x = u === "loading", { isPressed: v, pressProps: S } = U({ onPress: p, disabled: x }), N = a === "owed-to-you" ? "forYou" : "againstYou";
  if (x)
    return /* @__PURE__ */ e("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: f, style: b, ref: k, children: /* @__PURE__ */ d("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ e(xe, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
    ] }) });
  const B = [
    t,
    Be(n, { debt: N, texts: ge() }).aria,
    r,
    i !== void 0 && s !== void 0 ? o("sr.debtProgress", {
      paid: Be(i, { texts: ge() }).aria,
      total: Be(s, { texts: ge() }).aria
    }) : "",
    l === "overdue" ? o("debt.overdue") : "",
    l === "done" ? o("debt.settled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), A = [
    "mds-card-shell",
    "mds-debt-card",
    v ? "mds-card-shell--pressed" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: k,
      type: "button",
      id: f,
      style: b,
      className: A,
      "aria-label": B,
      "data-ds-check": "debt-card",
      ...S,
      ...y,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-debt-card-head", children: [
          m ? /* @__PURE__ */ e(xe, { tone: c, value: t }) : null,
          /* @__PURE__ */ d("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(de, { value: n, debt: N }) }),
            l === "overdue" ? /* @__PURE__ */ e(ve, { tone: "waiting", label: o("debt.overdue") }) : null,
            l === "done" ? /* @__PURE__ */ e(ve, { tone: "done", label: o("debt.settled") }) : null
          ] })
        ] }),
        !w && i !== void 0 && s !== void 0 && l !== "done" ? /* @__PURE__ */ e("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ e(Gd, { value: i, total: s }) }) : null,
        l !== "done" && h ? /* @__PURE__ */ e("span", { className: "mds-debt-card-action", children: h }) : null
      ]
    }
  );
}
const Pu = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Yn({
  label: t,
  counted: n,
  value: a,
  loading: r,
  compact: i,
  colRef: s
}) {
  return /* @__PURE__ */ d("span", { ref: s, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ e("span", { className: "mds-debt-summary-label mds-type-label", children: t }),
    r ? /* @__PURE__ */ e(F, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). */
      /* @__PURE__ */ e(de, { value: a, size: i ? "md" : "lg" })
    ),
    r ? /* @__PURE__ */ e(F, { variant: "caption" }) : /* @__PURE__ */ e("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function Bu({
  forYou: t,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const m = a === "loading", [h, p] = C([!1, !1]), u = H([null, null]), g = H(null), f = H(""), b = H(0), k = H(() => {
  }), y = he(() => {
    const v = g.current;
    if (!v || m) return;
    const N = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(v.clientWidth)}`, B = N !== f.current;
    if (f.current = N, B) {
      b.current = 0, p([!1, !1]), b.current < 4 && (b.current += 1, requestAnimationFrame(() => k.current()));
      return;
    }
    let A = !1;
    const M = [!1, !1];
    u.current.forEach((P, j) => {
      P && P.getBoundingClientRect().width > v.clientWidth + 1 && (M[j] = !0, A = !0);
    }), p((P) => {
      const j = [P[0] || M[0], P[1] || M[1]];
      return j[0] === P[0] && j[1] === P[1] ? P : j;
    }), A && b.current < 4 ? (b.current += 1, requestAnimationFrame(() => k.current())) : b.current = 0;
  }, [m]);
  De(() => {
    k.current = y;
  }, [y]), De(() => {
    if (y(), typeof MutationObserver > "u") return;
    const v = new MutationObserver(() => k.current());
    return v.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => v.disconnect();
  }, [y]);
  const w = [
    o("debt.forYou"),
    Be(t.value, { texts: ge() }).aria,
    t.counted
  ].join(" "), x = [
    o("debt.againstYou"),
    Be(n.value, { texts: ge() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ d(
    "div",
    {
      ref: (v) => {
        g.current = v, typeof l == "function" ? l(v) : l && typeof l == "object" && (l.current = v);
      },
      id: i,
      style: s,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${w}. ${x}.`,
      "data-ds-check": "debt-summary",
      ...c,
      children: [
        /* @__PURE__ */ e(
          Yn,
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
          Yn,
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
const Cu = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Xd(t) {
  return o(`badge.${t}`);
}
function Mu({
  label: t,
  caption: n,
  value: a,
  time: r,
  tone: i,
  badge: s,
  cancelled: l = !1,
  action: c,
  onPress: m,
  state: h = "idle",
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const k = h === "loading", y = k || l, { isPressed: w, pressProps: x } = U({ onPress: m, disabled: y });
  if (k)
    return /* @__PURE__ */ e("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: u, style: g, ref: f, children: /* @__PURE__ */ d("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ e(xe, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-order-card-head", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
    ] }) });
  const v = [
    t,
    n,
    a != null ? Be(a, { texts: ge() }).aria : "",
    r,
    s ? s.props.label ?? "" : i ? Xd(i) : "",
    l ? o("badge.cancelled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), S = [
    "mds-card-shell",
    "mds-order-card",
    w ? "mds-card-shell--pressed" : "",
    l ? "mds-order-card--cancelled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ d(
    "button",
    {
      ref: f,
      type: "button",
      id: u,
      style: g,
      className: S,
      "aria-label": v,
      "data-ds-check": "order-card",
      disabled: y || void 0,
      ...x,
      ...b,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ e(xe, { value: t }),
          /* @__PURE__ */ d("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-order-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(de, { value: a }) }) : null
        ] }),
        r || i || s ? /* @__PURE__ */ d("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Dt, { size: 16 }) }) : null,
          /* @__PURE__ */ e("span", { children: r }),
          s ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: s }) : i ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ e(ve, { tone: i }) }) : null
        ] }) : null,
        !l && c ? /* @__PURE__ */ e("span", { className: "mds-order-card-action", children: c }) : null
      ]
    }
  );
}
const Hu = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function Qd(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Kd(t, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], i = n < 3 ? t - 1 : t;
  return (i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + r[n - 1] + a) % 7;
}
function ju({
  items: t,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: i,
  header: s,
  state: l = "idle",
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const g = l === "loading";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      role: "radiogroup",
      className: ["mds-week-strip", s ? "mds-week-strip--manage" : "", c].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...u,
      children: [
        s ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ d("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ e(
              we,
              {
                label: o("manage.srPrevWeek"),
                onPress: s.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ e(ot, { size: 20 })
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
              we,
              {
                label: o("manage.srNextWeek"),
                onPress: s.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ e(Xe, { size: 20 })
              }
            )
          ] })
        ) : null,
        t.map((f) => {
          const b = Qd(f.date);
          if (!b) return null;
          const k = Kd(b.y, b.m, b.d), y = n === f.date, w = a === f.date, x = f.items ?? 0, v = o(`day.${k}`) ?? String(k), S = o(`month.${b.m}`) ?? String(b.m), N = [
            `${v} ${b.d} ${S}`,
            w ? o("sr.weekStripToday") : "",
            x > 0 ? o("sr.weekStripItems", { counted: x }) : ""
          ].filter(Boolean).join(o("sr.listSeparator"));
          return /* @__PURE__ */ d(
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
              disabled: g || void 0,
              onClick: () => i?.(f.date),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-week-strip-name mds-type-micro", children: v }),
                /* @__PURE__ */ e("span", { className: "mds-week-strip-mark", children: b.d }),
                !g && x > 0 ? /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: s ? (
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
const Tu = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Jd(t) {
  const n = `badge.${t}`;
  return o(n);
}
const rt = 64;
function ec(t) {
  return nr({ h: t, m: 0 });
}
function Zu({
  items: t,
  min: n = 8,
  max: a = 20,
  now: r,
  state: i = "idle",
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = i === "loading", u = Array.from({ length: Math.max(0, a - n) }, (k, y) => n + y), g = (k) => (k / 60 - n) * rt;
  if (!p && t.length === 0)
    return /* @__PURE__ */ e(kt, { label: o("agenda.emptyDay") });
  const f = [...t].sort((k, y) => k.hour * 60 + (k.startMinutes ?? 0) - (y.hour * 60 + (y.startMinutes ?? 0))), b = [];
  return f.forEach((k, y) => {
    const w = k.hour * 60 + (k.startMinutes ?? 0), x = k.minutes ? w + k.minutes : w, v = b.find((S) => w < S.end && x > S.start);
    v ? (v.items.push(y), v.end = Math.max(v.end, x)) : b.push({ start: w, end: x, items: [y] });
  }), /* @__PURE__ */ d(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: ["mds-day-timeline", p ? "mds-day-timeline--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: u.map((k) => /* @__PURE__ */ e("div", { className: "mds-day-timeline-hour", children: ec(k) }, k)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": o("sr.timelineItems"),
            style: { height: u.length * rt },
            children: p ? /* @__PURE__ */ e("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: rt, insetInline: 0, height: rt * 1.5 }, children: /* @__PURE__ */ e(F, { variant: "body" }) }) : /* @__PURE__ */ d(ee, { children: [
              b.map((k) => {
                const y = 100 / k.items.length;
                return /* @__PURE__ */ e(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: g(k.start),
                      height: Math.max(k.end - k.start, 0) * (rt / 60)
                    },
                    children: k.items.map((w, x) => {
                      const v = f[w], S = v.hour * 60 + (v.startMinutes ?? 0), N = v.minutes ? S + v.minutes : S, B = [
                        v.time,
                        v.label,
                        v.tone && v.tone !== "neutral" ? Jd(v.tone) : ""
                      ].filter(Boolean).join(o("sr.listSeparator"));
                      return v.minutes ? /* @__PURE__ */ d(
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
                            top: g(S) - g(k.start),
                            insetInlineStart: `${x * y}%`,
                            width: `calc(${y}% - ${x === 0 ? 0 : 4}px)`,
                            height: Math.max((N - S) * (rt / 60), 32)
                          },
                          onClick: () => v.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: v.label }),
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-time", children: v.time })
                          ]
                        },
                        w
                      ) : /* @__PURE__ */ d(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": B,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: g(S) - g(k.start),
                            insetInlineStart: `${x * y}%`,
                            maxWidth: `${y}%`
                          },
                          onClick: () => v.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ d("span", { className: "mds-day-timeline-moment-chip", children: [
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
              r !== void 0 && r >= n * 60 && r <= a * 60 ? /* @__PURE__ */ e("div", { className: "mds-day-timeline-now", style: { top: g(r) }, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-day-timeline-now-dot" }) }) : null
            ] })
          }
        )
      ]
    }
  );
}
const Lu = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function $u({
  items: t,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: i,
  mark: s = !0,
  state: l = "idle",
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const g = l === "loading", f = t.filter((x) => x.rows.length > 0), b = H(null), [k, y] = C(!1);
  De(() => {
    const x = b.current;
    if (!x) return;
    const v = () => {
      const N = x.scrollHeight > x.clientHeight + 1;
      y((B) => B === N ? B : N);
    };
    if (v(), typeof ResizeObserver > "u") return;
    const S = new ResizeObserver(v);
    return S.observe(x), Array.from(x.children).forEach((N) => S.observe(N)), () => S.disconnect();
  }, [f.length, g]), X(() => {
    if (!r || !b.current) return;
    const x = b.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    x instanceof HTMLElement && (b.current.scrollTop = x.offsetTop);
  }, [r]);
  const w = () => {
    !i || !b.current || b.current.scrollTop < b.current.clientHeight && i();
  };
  return g ? /* @__PURE__ */ e("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: m, style: h, ref: p, ...u, children: [0, 1].map((x) => /* @__PURE__ */ d("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "caption" }) }),
    /* @__PURE__ */ d(Ne, { children: [
      /* @__PURE__ */ e(Ge, { label: "…", leading: /* @__PURE__ */ e(F, { variant: "mark" }), value: /* @__PURE__ */ e(F, { variant: "caption" }) }),
      /* @__PURE__ */ e(Ge, { label: "…", leading: /* @__PURE__ */ e(F, { variant: "mark" }), value: /* @__PURE__ */ e(F, { variant: "caption" }) })
    ] })
  ] }, x)) }) : f.length === 0 ? /* @__PURE__ */ e(kt, { label: o("agenda.emptyAll") }) : /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", c].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...u,
      children: [
        a,
        /* @__PURE__ */ e(
          "div",
          {
            className: ["mds-agenda-list-scroll", k ? "mds-agenda-list-scroll--scrolls" : ""].filter(Boolean).join(" "),
            ref: b,
            onScroll: w,
            children: f.map((x) => /* @__PURE__ */ d("div", { className: "mds-agenda-list-group", "data-agenda-date": x.label, children: [
              /* @__PURE__ */ d("h4", { className: "mds-agenda-list-heading", children: [
                /* @__PURE__ */ e("span", { children: x.label }),
                /* @__PURE__ */ d("span", { className: "mds-agenda-list-count", children: [
                  o("sr.listSeparator"),
                  x.rows.length
                ] })
              ] }),
              /* @__PURE__ */ e(Ne, { children: x.rows.map((v) => /* @__PURE__ */ e(
                Ge,
                {
                  label: v.label,
                  caption: v.caption,
                  value: /* @__PURE__ */ e("bdi", { dir: "ltr", children: v.time }),
                  trailing: v.badge ?? (v.tone ? /* @__PURE__ */ e(ve, { tone: v.tone }) : void 0),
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
const Vu = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function Iu({
  items: t,
  value: n,
  step: a,
  onChange: r,
  state: i = "idle",
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = i === "loading", u = t.some((g) => g.slots.length > 0);
  return !p && !u ? /* @__PURE__ */ e(kt, { label: o("slot.empty") }) : /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: ["mds-slot-picker", s].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...h,
      children: t.map((g) => /* @__PURE__ */ d("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ e("p", { className: "mds-slot-picker-group-label", children: g.label }),
        p ? /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (f, b) => /* @__PURE__ */ e(F, { variant: "caption" }, b)) }) : /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": g.label, children: g.slots.map((f) => {
          const b = g.disabled?.includes(f) ?? !1, k = n === f;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": k,
              "aria-label": b ? `${f} ${o("sr.slotUnavailable")}` : f,
              disabled: b,
              className: ["mds-slot-picker-slot", k ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(f),
              children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: f })
            },
            f
          );
        }) })
      ] }, g.label))
    }
  );
}
const Eu = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function tc({
  items: t,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const c = Math.max(0, Math.min(n, t.length - 1)), m = t[c]?.label ?? "", h = [
    o("sr.statusTrackStages"),
    o("sr.statusTrackStep", { n: c + 1, m: t.length }),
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
      ...l,
      children: /* @__PURE__ */ e("div", { className: "mds-status-track-row", "aria-hidden": "true", children: t.map((p, u) => {
        const g = u === c ? "current" : u < c ? "done" : "", f = u === c && p.tone === "problem";
        return /* @__PURE__ */ d(
          "div",
          {
            className: [
              "mds-status-track-step",
              g ? `mds-status-track-step--${g}` : "",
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
const Ru = ["early", "mid", "last", "problem"];
function nc(t) {
  const n = `badge.${t}`;
  return o(n);
}
function _u({
  label: t,
  caption: n,
  time: a,
  tone: r,
  badge: i,
  driver: s,
  action: l,
  onPress: c,
  state: m = "idle",
  className: h,
  id: p,
  style: u,
  ref: g,
  ...f
}) {
  const b = m === "loading", { isPressed: k, pressProps: y } = U({ onPress: c, disabled: b });
  if (b)
    return /* @__PURE__ */ e("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: p, style: u, ref: g, children: /* @__PURE__ */ d("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ e(xe, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] })
    ] }) });
  const w = [
    `${o("delivery.to")} ${t}`,
    n,
    a,
    i ? i.props.label ?? "" : "",
    r && r !== "neutral" ? nc(r) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "button",
    {
      ref: g,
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
        /* @__PURE__ */ d("span", { className: "mds-delivery-request-card-head", children: [
          s ? /* @__PURE__ */ e(xe, { value: s }) : /* @__PURE__ */ e(xe, { children: /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ e(Sr, { size: 24 }) }) }),
          /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: `${o("delivery.to")} ${t}` }),
            n ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          i || (r ? /* @__PURE__ */ e(ve, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ d("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Dt, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: a })
        ] }) : null,
        l ? /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-action", children: l }) : null
      ]
    }
  );
}
const Du = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function Fu({
  label: t,
  caption: n,
  value: a,
  inList: r = !0,
  result: i,
  accept: s,
  reject: l,
  state: c = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = c === "rejected", b = c === "accepting", k = c === "loading", y = [
    o("quote.offerFrom", { label: t }),
    o("quote.approved"),
    Be(a, { texts: ge() }).aria,
    o("quote.resultSentence"),
    f ? o("quote.rejected") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ d(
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
      ...g,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ e(xe, { tone: "done", value: t }),
          /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-quote-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            f ? /* @__PURE__ */ e(ve, { tone: "neutral", label: o("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ d("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ e(de, { value: a, size: "lg" }),
          /* @__PURE__ */ e("span", { className: "mds-quote-card-result mds-type-caption", children: i ?? o("quote.resultSentence") })
        ] }),
        r && !f ? /* @__PURE__ */ d("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ e("span", { "aria-hidden": b || void 0, className: b ? "mds-quote-card--await" : "", children: s }),
          l
        ] }) : null
      ]
    }
  );
}
const qu = ["inList", "inSheet", "accepting", "rejected"];
function ac({ className: t, ...n }) {
  return /* @__PURE__ */ e(
    tc,
    {
      className: ["mds-job-track", t].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const Ou = ["running", "problem"];
function zu({
  label: t,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: i,
  result: s,
  decided: l,
  state: c = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = c === "loading", b = t ?? o("issue.title"), k = [
    b,
    ...n.map((y) => `${y.key}: ${y.value}`),
    a === "driver" ? o("issue.awaitingOwner") : ""
  ].join(o("sr.listSeparator") + " ");
  return /* @__PURE__ */ e(
    Ne,
    {
      ref: u,
      id: h,
      style: p,
      role: "group",
      "aria-label": k,
      className: ["mds-issue-proposal-card", f ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...g,
      children: f ? /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "body" }) }),
        /* @__PURE__ */ d(ft, { children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ d("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Ti, { size: 20 }) }),
          /* @__PURE__ */ e("span", { children: b })
        ] }),
        /* @__PURE__ */ e(ft, { children: /* @__PURE__ */ e("dl", { className: "mds-issue-proposal-card-list", children: n.map((y) => /* @__PURE__ */ d("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ e("dt", { className: "mds-type-caption", children: y.key }),
          /* @__PURE__ */ e("dd", { className: "mds-type-body", children: y.value })
        ] }, y.key)) }) }),
        a === "owner" ? l !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: l }) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ d("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            i
          ] }),
          s ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: s }) : null
        ] }) : /* @__PURE__ */ e(ve, { tone: "waiting", label: o("issue.awaitingOwner") })
      ] })
    }
  );
}
const Wu = ["owner", "driver", "decided", "loading"];
function Nt(t) {
  return `+962${t.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Gn(t, n) {
  const a = `https://wa.me/${t.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function Da({
  value: t,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: i = !1,
  showNumber: s = !1,
  message: l,
  whatsAppLabel: c,
  channels: m = "both",
  canCall: h = !0,
  placement: p = "inline",
  primaryChannel: u,
  status: g,
  disabled: f = !1,
  numberLine: b = "top",
  onBeforeOpen: k,
  className: y,
  id: w,
  style: x,
  ref: v,
  ...S
}) {
  const N = Nt(t), [B, A] = C(!1), [M, P] = C(!1), [j, _] = C(null), [V, E] = C(null), [R, D] = C(!1), z = async () => {
    try {
      await navigator.clipboard.writeText(t.replace(/[^\d]/g, ""));
    } catch {
    }
    A(!0), window.setTimeout(() => A(!1), 2e3);
  };
  if (i)
    return /* @__PURE__ */ d(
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
          /* @__PURE__ */ d("div", { className: "mds-contact-bar-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
            /* @__PURE__ */ e("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
          ] }),
          r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null
        ]
      }
    );
  const Z = V ? Nt(V) : N, T = j !== null, $ = R ? { text: o("contact.numberError"), icon: null } : g ?? null, Y = (re) => (ce) => {
    !k || V || (ce.preventDefault(), _(re), D(!1), k().then((se) => {
      E(se), _(null);
      const ae = re === "call" ? `tel:${Nt(se)}` : Gn(Nt(se), l);
      window.open(ae, re === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      _(null), D(!0);
    }));
  }, q = /* @__PURE__ */ d(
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
      onClick: h ? Y("call") : (re) => {
        re.preventDefault(), P(!0);
      },
      "aria-disabled": f || T ? "true" : void 0,
      "aria-busy": j === "call" ? "true" : void 0,
      "aria-label": o("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ns, { size: 20 }) }),
        o("contact.call")
      ]
    }
  ), G = /* @__PURE__ */ d(
    "a",
    {
      className: [
        "mds-button",
        u === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: Gn(Z, l),
      target: "_blank",
      rel: "noreferrer",
      onClick: Y("whatsapp"),
      "aria-disabled": f || T ? "true" : void 0,
      "aria-busy": j === "whatsapp" ? "true" : void 0,
      "aria-label": o("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(rs, { size: 20 }) }),
        c || o("contact.whatsapp")
      ]
    }
  );
  return /* @__PURE__ */ d(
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
        $ ? (
          /* 2.1.7: the status line above the buttons — icon 16
              text-secondary, 4, caption ≤2 lines, then space-8. The
              fetch-error sentence replaces the app's line (the buttons
              returned, the reason rides the same line). */
          /* @__PURE__ */ d("p", { className: "mds-contact-bar-status", children: [
            $.icon ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: $.icon }) : null,
            /* @__PURE__ */ e("span", { className: "mds-type-caption", children: $.text })
          ] })
        ) : null,
        s && b === "top" ? /* @__PURE__ */ d("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ e("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: t }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: z,
              "aria-label": o("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: B ? /* @__PURE__ */ e(Te, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ e(Sn, { size: 20, "aria-hidden": "true" })
            }
          ),
          B ? /* @__PURE__ */ e("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: o("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ e("div", { className: "mds-contact-bar-row", children: m === "call" ? q : u === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ d(ee, { children: [
            G,
            q
          ] })
        ) : u === "call" ? /* @__PURE__ */ d(ee, { children: [
          q,
          G
        ] }) : c ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ d(ee, { children: [
            G,
            q
          ] })
        ) : /* @__PURE__ */ d(ee, { children: [
          q,
          G
        ] }) }),
        s && b === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ d("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ e("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: V ?? t }),
            /* @__PURE__ */ d(
              be,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": o("contact.copyNumber", { name: n }),
                onPress: z,
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: B ? /* @__PURE__ */ e(Te, { size: 16 }) : /* @__PURE__ */ e(Sn, { size: 16 }) }),
                  o("contact.copyNumberAction")
                ]
              }
            ),
            B ? /* @__PURE__ */ e("span", { role: "status", className: "mds-visually-hidden", children: o("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null,
        M ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ d(
            ke,
            {
              label: o("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => P(!1),
              children: [
                /* @__PURE__ */ e("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: t }),
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: o("contact.cannotCallHere") }),
                /* @__PURE__ */ d("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ e(
                    be,
                    {
                      variant: "primary",
                      onPress: z,
                      children: o(B ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ e(
                    be,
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
const Uu = ["plain", "market", "driver", "locked"];
function Yu({
  mode: t,
  value: n,
  onChange: a,
  error: r,
  readOnly: i = !1,
  density: s = "regular",
  action: l,
  state: c = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = c === "loading", b = !!n, k = [
    o("evidence.title"),
    t === "photo" ? o(b ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    t === "code" ? o(n ? "evidence.entered" : "evidence.codeLabel") : "",
    t === "owner" ? o("evidence.ownerSentence") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ d(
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
      ...g,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-evidence-slot-title", children: o("evidence.title") }),
        f ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ e(F, { variant: "body" }) }) : t === "photo" ? b ? /* @__PURE__ */ d("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ e("img", { className: "mds-media-fill", src: n, alt: o("evidence.photoTaken") }),
          i ? null : /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": o("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ e(_t, { size: 20 })
            }
          )
        ] }) : i ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: o("evidence.photoMissing") }) }) : /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": o("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Ft, { size: 24 }) }),
              /* @__PURE__ */ e("span", { children: o("evidence.takePhoto") })
            ]
          }
        ) : t === "code" ? i ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? o("evidence.entered") : "—" }) : /* @__PURE__ */ e(
          pt,
          {
            label: o("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (y) => a?.(y)
          }
        ) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e("span", { className: "mds-evidence-slot-owner mds-type-body", children: o("evidence.ownerSentence") }),
          !i && l ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-action", children: l }) : null
        ] })
      ]
    }
  );
}
const Gu = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function Xn({
  label: t,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const c = !!(n && n.trim()), m = c ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-location-slot", a].filter(Boolean).join(" "),
      "data-ds-check": "location-slot",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ss, { size: 20 }) }),
        /* @__PURE__ */ d("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-location-slot-key mds-type-label", children: t }),
          /* @__PURE__ */ e("span", { className: "mds-location-slot-address", children: c ? n : "—" })
        ] }),
        m ? /* @__PURE__ */ d(
          "a",
          {
            className: "mds-location-slot-link",
            href: m,
            target: "_blank",
            rel: "noreferrer",
            "aria-label": o("sr.openMaps"),
            children: [
              o("location.openMaps"),
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Xe, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const Xu = ["origin", "destination", "empty"];
function Qu({
  label: t,
  origin: n,
  destination: a,
  owner: r,
  phone: i,
  items: s,
  value: l,
  stage: c = "active",
  evidence: m = !1,
  action: h,
  quote: p,
  proposal: u,
  state: g = "idle",
  className: f,
  id: b,
  style: k,
  ref: y,
  ...w
}) {
  return g === "loading" ? /* @__PURE__ */ d("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: b, style: k, ref: y, ...w, children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "body" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "caption" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "body" }) })
  ] }) : /* @__PURE__ */ d(
    "div",
    {
      ref: y,
      id: b,
      style: k,
      className: ["mds-driver-job", f].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...w,
      children: [
        /* @__PURE__ */ e("h3", { className: "mds-driver-job-title", children: `${o("delivery.to")} ${t}` }),
        /* @__PURE__ */ e(Xn, { label: o("delivery.fromWord"), value: n }),
        /* @__PURE__ */ e(Xn, { label: o("delivery.to"), value: a }),
        /* @__PURE__ */ e(Da, { value: i, label: r, density: "large" }),
        /* @__PURE__ */ e(ac, { items: s, value: l }),
        c === "awaiting-owner" && u ? /* @__PURE__ */ e("div", { className: "mds-driver-job-action", children: u }) : /* @__PURE__ */ d("div", { className: "mds-driver-job-action", children: [
          c === "quoting" ? p : null,
          c === "active" && m ? m : null,
          h
        ] })
      ]
    }
  );
}
const Ku = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], rc = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, ic = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function Ju({
  tone: t,
  caption: n,
  children: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const m = o(rc[t]), h = a ?? (t === "waiting" ? o("driver.pendingSentence") : null);
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      role: "group",
      "aria-label": [m, h ?? "", t === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...c,
      children: [
        /* @__PURE__ */ e(ve, { tone: ic[t], label: m }),
        h ? /* @__PURE__ */ e("p", { className: "mds-driver-approval-sentence mds-type-body", children: h }) : null,
        t === "rejected" ? /* @__PURE__ */ e(ft, { children: /* @__PURE__ */ e("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const eh = ["waiting", "approved", "rejected"];
function sc(t) {
  return t.byRequest || t.amount === void 0 ? o("listing.priceOnRequest") : Be(t.amount, { texts: ge() }).aria;
}
function th({
  label: t,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: i,
  image: s,
  icon: l,
  unavailable: c = !1,
  locked: m = !1,
  onPress: h,
  state: p = "idle",
  aspect: u = "4:3",
  price: g,
  saved: f,
  onSave: b,
  verified: k = !1,
  tag: y,
  lines: w,
  postedAt: x,
  delivers: v = !1,
  stale: S = !1,
  notice: N,
  size: B = "md",
  onRemove: A,
  className: M,
  id: P,
  style: j,
  ref: _,
  ...V
}) {
  const E = p === "loading", R = p === "unavailable", D = p === "preview", z = B === "mini", Z = f ?? !1, T = !!(g || y || N || f !== void 0 || b || k || w !== void 0 || x !== void 0 || v || S || z || R || D), { isPressed: $, pressProps: Y } = U({
    onPress: () => h?.(),
    disabled: E || D || R
  });
  if (E && !T)
    return /* @__PURE__ */ d("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: P, style: j, children: [
      /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ e(F, { variant: "body" }) }),
      /* @__PURE__ */ d("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] })
    ] });
  if (T) {
    const G = [
      "mds-listing-card",
      "mds-listing-card--market",
      u === "square" || z ? "mds-listing-card--square" : "",
      z ? "mds-listing-card--mini" : "",
      R ? "mds-listing-card--unavailable" : "",
      D ? "mds-listing-card--preview" : "",
      $ ? "mds-listing-card--pressed" : "",
      M
    ].filter(Boolean).join(" ");
    if (E)
      return /* @__PURE__ */ d("div", { className: G, "aria-busy": "true", id: P, style: j, "data-ds-check": "listing-card", ...V, children: [
        /* @__PURE__ */ e("span", { className: "mds-listing-card-figure mds-listing-card-figure--square", children: /* @__PURE__ */ e(F, { variant: "body", className: "mds-listing-card-figure-filler" }) }),
        /* @__PURE__ */ d("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] })
      ] });
    const re = [
      t,
      R ? o("listing.noLonger") : g ? sc(g) : "",
      ...R ? [] : w ?? [],
      R ? "" : x ?? "",
      y && !R ? y.fullLabel ?? y.label : "",
      k ? o("listing.verifiedWord") : "",
      v && !R ? o("listing.deliversWord") : ""
    ].filter(Boolean).join(o("sr.listSeparator")), ce = !D && !z && !R && (b || Z) ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ["mds-listing-card-save", Z ? "mds-listing-card-save--saved" : ""].filter(Boolean).join(" "),
        "aria-pressed": Z,
        "aria-label": o("listing.saveOf", { name: t }),
        onClick: (se) => {
          se.stopPropagation(), b?.();
        },
        onPointerDown: (se) => se.stopPropagation(),
        onPointerUp: (se) => se.stopPropagation(),
        children: /* @__PURE__ */ d("span", { className: "mds-listing-card-save-icons", "aria-hidden": "true", children: [
          /* @__PURE__ */ e(Pn, { size: 20, className: "mds-listing-card-save-icon-regular" }),
          /* @__PURE__ */ e(Pn, { size: 20, weight: "fill", className: "mds-listing-card-save-icon-filled" })
        ] })
      }
    ) : null;
    return /* @__PURE__ */ e(
      "div",
      {
        ref: _,
        id: P,
        style: j,
        className: G,
        "data-ds-check": "listing-card",
        ...h && !R && !D ? {
          role: "link",
          tabIndex: 0,
          "aria-label": re
        } : {},
        ...Y,
        onKeyDown: (se) => {
          se.key === "Enter" && h && !R && !D && (se.preventDefault(), h?.());
        },
        ...V,
        children: /* @__PURE__ */ d("span", { className: "mds-listing-card-stack", children: [
          /* @__PURE__ */ d("span", { className: ["mds-listing-card-figure", u === "square" || z ? "mds-listing-card-figure--square" : ""].filter(Boolean).join(" "), children: [
            /* @__PURE__ */ e(oc, { image: s, categoryIcon: l }),
            ce,
            k && !R && !D && !z ? (
              /* The entity-approved badge — the EntityMark badge shape
                 (white circle + Fill 14 + surface ring), not a button. */
              /* @__PURE__ */ e("span", { className: "mds-listing-card-verified", "aria-hidden": "true", children: /* @__PURE__ */ e(ga, { size: 14, weight: "fill" }) })
            ) : null,
            (y || R) && !D && !z ? /* @__PURE__ */ e("span", { className: "mds-listing-card-tag", children: /* @__PURE__ */ e(
              ve,
              {
                tone: "neutral",
                label: R ? o("listing.noLonger") : y.label,
                icon: R ? /* @__PURE__ */ e(Rs, { size: 14 }) : y.icon
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-listing-card-body", children: [
            y && !R && !D && !z ? /* @__PURE__ */ e("span", { className: "mds-listing-card-tag-inline", children: /* @__PURE__ */ e(ve, { tone: "neutral", label: y.label, icon: y.icon }) }) : null,
            /* @__PURE__ */ e("span", { className: "mds-listing-card-title", children: t }),
            z ? (
              /* Mini: the prefix + amount alone (no unit) in label-strong. */
              /* @__PURE__ */ d("span", { className: "mds-listing-card-price mds-listing-card-price--mini", children: [
                g?.prefix ? /* @__PURE__ */ e("span", { className: "mds-listing-card-price-prefix mds-type-label-strong", children: g.prefix }) : null,
                g?.amount !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-listing-card-price-amount mds-type-label-strong", dir: "ltr", children: Be(g.amount, { texts: ge() }).display }) : null
              ] })
            ) : R ? (
              /* The saved listing that is gone: the price/lines/time rows
                 disappear and «أزل» takes their place (concept §13.1) —
                 only with the app's action (#39). */
              A ? /* @__PURE__ */ e(be, { variant: "text", size: "sm", className: "mds-listing-card-remove", onPress: A, children: o("listing.remove") }) : null
            ) : g ? /* @__PURE__ */ e("span", { className: "mds-listing-card-price mds-listing-card-price--market", children: g.byRequest || g.amount === void 0 ? (
              /* «السعر عند التواصل» replaces the whole line. */
              /* @__PURE__ */ e("span", { className: "mds-listing-card-price-onrequest mds-type-label-strong", children: o("listing.priceOnRequest") })
            ) : /* @__PURE__ */ d(ee, { children: [
              g.prefix ? /* @__PURE__ */ e("span", { className: "mds-listing-card-price-prefix mds-type-caption", children: g.prefix }) : null,
              /* @__PURE__ */ e(nn, { hidden: !1, children: /* @__PURE__ */ e(de, { value: g.amount, mode: "detailed", size: "md" }) }),
              g.unit ? /* @__PURE__ */ e("span", { className: "mds-listing-card-price-unit mds-type-caption", children: o("listing.perUnit", { unit: g.unit }) }) : null
            ] }) }) : null,
            !z && !R && w ? w.map((se, ae) => /* @__PURE__ */ e("span", { className: "mds-listing-card-line mds-type-caption", children: se }, ae)) : null,
            !z && !R && x ? /* @__PURE__ */ d("span", { className: "mds-listing-card-time mds-type-caption", children: [
              x,
              v ? /* @__PURE__ */ e(Ks, { size: 16, className: "mds-listing-card-time-icon", "aria-hidden": "true" }) : null
            ] }) : null,
            !z && !R && S ? /* @__PURE__ */ d("span", { className: "mds-listing-card-stale mds-type-caption", children: [
              /* @__PURE__ */ e(ua, { size: 14, className: "mds-listing-card-stale-icon", "aria-hidden": "true" }),
              o("listing.staleHint")
            ] }) : null,
            !z && !R && N ? /* @__PURE__ */ e("span", { className: "mds-listing-card-notice", children: /* @__PURE__ */ e(ve, { tone: N.tone, label: N.label, icon: N.icon }) }) : null
          ] })
        ] })
      }
    );
  }
  const q = [
    t,
    c ? o("listing.unavailable") : m ? "" : n !== void 0 ? Be(n, { texts: ge() }).aria : "",
    c || m || n !== void 0 ? `${a ?? ""}` : "",
    i ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "button",
    {
      ref: _,
      type: "button",
      id: P,
      style: j,
      className: [
        "mds-listing-card",
        $ ? "mds-listing-card--pressed" : "",
        M
      ].filter(Boolean).join(" "),
      "aria-label": q,
      "data-ds-check": "listing-card",
      ...Y,
      ...V,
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
        ) : /* @__PURE__ */ e(Ft, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ d("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-listing-card-title", children: t }),
          c ? /* @__PURE__ */ e(ve, { tone: "neutral", label: o("listing.unavailable") }) : m ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ d("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: o("listing.from") }) : null,
            /* @__PURE__ */ e(nn, { hidden: !1, children: /* @__PURE__ */ e(de, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: o("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          i ? /* @__PURE__ */ d("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ e(xe, { value: i, size: "sm" }),
            /* @__PURE__ */ e("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: i })
          ] }) : null
        ] })
      ]
    }
  );
}
function oc({ image: t, categoryIcon: n }) {
  const [a, r] = C(
    t ? "loading" : "failed"
  ), [i, s] = C(t);
  return i !== t && (s(t), r(t ? "loading" : "failed")), t && a !== "failed" ? /* @__PURE__ */ e(
    "img",
    {
      className: "mds-media-fill",
      src: t,
      alt: "",
      "aria-hidden": "true",
      loading: "lazy",
      onLoad: () => r("loaded"),
      onError: () => r("failed")
    }
  ) : /* @__PURE__ */ e("span", { className: "mds-listing-card-figure-fallback", "aria-hidden": "true", children: n ? /* @__PURE__ */ e("span", { className: "mds-listing-card-figure-category", children: n }) : /* @__PURE__ */ e(Ft, { size: 24, className: "mds-listing-card-figure-empty" }) });
}
const nh = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading",
  "market",
  "marketUnsaved",
  "marketSaved",
  "marketUnavailable",
  "marketPreview",
  "marketLoading",
  "marketStale",
  "marketByRequest",
  "mini"
], Re = 1, Kt = 4, At = 1.5, lc = 2, dc = 8, St = (t, n, a) => Math.min(a, Math.max(n, t));
function ah({
  items: t,
  value: n,
  onChange: a,
  mode: r = "inline",
  bleed: i = !1,
  overlays: s,
  onDismiss: l,
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const g = H(null), f = Math.max(0, Math.min(n ?? 0, t.length - 1)), b = t.length <= 1, k = H(!1);
  X(() => {
    const x = g.current;
    if (!x) return;
    const v = x.children[f];
    if (v && typeof x.scrollTo == "function") {
      k.current = !0;
      const S = x.children[0].offsetLeft;
      x.scrollTo({ left: v.offsetLeft - S, behavior: "smooth" }), window.setTimeout(() => {
        k.current = !1;
      }, 420);
    }
  }, [f]);
  const y = () => {
    const x = g.current;
    if (!x || !a || k.current) return;
    const v = Math.round(Math.abs(x.scrollLeft) / Math.max(x.clientWidth, 1));
    v !== f && v >= 0 && v < t.length && a(v);
  }, w = (x) => {
    const v = t.length, S = ((f + x) % v + v) % v;
    a?.(S);
  };
  return r === "viewer" ? /* @__PURE__ */ e(
    cc,
    {
      items: t,
      current: f,
      onChange: a,
      onDismiss: l,
      className: c,
      id: m,
      style: h,
      ref: p,
      ...u
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      role: "region",
      "aria-roledescription": o("sr.galleryRegion"),
      className: [
        "mds-gallery",
        b ? "mds-gallery--single" : "",
        i ? "mds-gallery--bleed" : "",
        c
      ].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...u,
      children: [
        s && (s.start || s.end) ? (
          /* §2.1.3: أزرار فوق الصورة — تتحرك معها (لا تثبت)؛ الأزرار
           * قبل الصور في ترتيب التركيز (المكوّن يركّبها المضيف). */
          /* @__PURE__ */ d("div", { className: "mds-gallery-overlays", children: [
            /* @__PURE__ */ e("span", { className: "mds-gallery-overlay mds-gallery-overlay--start", children: s.start }),
            /* @__PURE__ */ e("span", { className: "mds-gallery-overlay mds-gallery-overlay--end", children: s.end })
          ] })
        ) : null,
        /* @__PURE__ */ e("div", { className: "mds-gallery-strip", ref: g, onScroll: b ? void 0 : y, children: t.map((x, v) => /* @__PURE__ */ e(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": o("gallery.imageOf", { current: v + 1, total: t.length }) + (x.caption ? `${o("sr.listSeparator")}${x.caption}` : ""),
            children: /* @__PURE__ */ e("img", { className: "mds-gallery-photo", src: x.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${x.value}-${v}`
        )) }),
        b ? null : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: t.map((x, v) => /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-gallery-dot", v === f ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${x.value}-dot-${v}`
          )) }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => w(-1), children: o("gallery.prev") }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => w(1), children: o("gallery.next") })
        ] })
      ]
    }
  );
}
function cc({
  items: t,
  current: n,
  onChange: a,
  onDismiss: r,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const [h, p] = C(Re), [u, g] = C({ x: 0, y: 0 }), [f, b] = C("loading"), [k, y] = C(0), [w, x] = C(!1), v = H(null), S = H(null), N = H(/* @__PURE__ */ new Map()), B = H(0), A = H(Re), M = H(0), P = H(null);
  X(() => (S.current = document.activeElement, v.current?.focus(), () => {
    const T = S.current;
    T instanceof HTMLElement && T.focus();
  }), []);
  const j = (T) => {
    if (h !== Re) return;
    const $ = n + T;
    $ >= 0 && $ < t.length && (a?.($), b("loading"));
  }, _ = (T) => {
    p(($) => {
      const Y = St($ * T, Re, Kt);
      return Y === Re && g({ x: 0, y: 0 }), Y;
    });
  }, V = () => {
    w || (x(!0), window.setTimeout(() => r?.(), 200));
  };
  X(() => {
    const T = ($) => {
      $.key === "Escape" ? ($.stopPropagation(), V()) : $.key === "+" || $.key === "=" ? _(At) : $.key === "-" ? _(1 / At) : $.key === "ArrowLeft" ? j(1) : $.key === "ArrowRight" && j(-1);
    };
    return window.addEventListener("keydown", T), () => window.removeEventListener("keydown", T);
  }, [h, n]);
  const E = (T) => {
    if (N.current.set(T.pointerId, { x: T.clientX, y: T.clientY }), N.current.size === 2) {
      const [$, Y] = Array.from(N.current.values());
      B.current = Math.hypot($.x - Y.x, $.y - Y.y), A.current = h, P.current = null;
    } else
      P.current = { x: T.clientX, y: T.clientY, zoom: h, pan: u, t: performance.now() };
  }, R = (T) => {
    if (!N.current.has(T.pointerId)) return;
    if (N.current.set(T.pointerId, { x: T.clientX, y: T.clientY }), N.current.size >= 2 && B.current > dc) {
      const [G, re] = Array.from(N.current.values()), ce = Math.hypot(G.x - re.x, G.y - re.y);
      p(St(A.current * ce / B.current, Re, Kt));
      return;
    }
    const $ = P.current;
    if (!$) return;
    const Y = T.clientX - $.x, q = T.clientY - $.y;
    if ($.zoom > Re) {
      const G = ($.zoom - 1) * 160, re = ($.zoom - 1) * 120;
      g({ x: St($.pan.x + Y, -G, G), y: St($.pan.y + q, -re, re) });
      return;
    }
    Math.abs(q) > Math.abs(Y) && y(Math.max(0, q));
  }, D = (T) => {
    const $ = N.current.delete(T.pointerId);
    if (N.current.size > 0) return;
    const Y = P.current;
    if (P.current = null, !$ || !Y) return;
    const q = T.clientX - Y.x, G = T.clientY - Y.y;
    if (Y.zoom > Re) return;
    if (Math.abs(G) > Math.abs(q)) {
      const ce = Math.max(1, performance.now() - Y.t), se = G > 0 && G / ce >= 0.6;
      G > 0 && (G > 234 || se) && V(), y(0);
      return;
    }
    if (Math.abs(q) > 40) {
      j(q > 0 ? 1 : -1);
      return;
    }
    const re = performance.now();
    if (re - M.current < 300) {
      const ce = h === Re ? lc : Re;
      p(ce), g(ce === Re ? { x: 0, y: 0 } : u), M.current = 0;
    } else
      M.current = re;
  }, z = t[n], Z = k > 0 ? `translateY(${k}px)` : "";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: s,
      style: l,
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
        /* @__PURE__ */ d(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: Z },
            onPointerDown: E,
            onPointerMove: R,
            onPointerUp: D,
            onPointerCancel: D,
            children: [
              f === "failed" ? /* @__PURE__ */ d("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ e(kn, { size: 24 }),
                /* @__PURE__ */ e("span", { className: "mds-type-caption", children: o("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ e(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: z?.value,
                  alt: o("gallery.imageOf", { current: n + 1, total: t.length }) + (z?.caption ? `${o("sr.listSeparator")}${z.caption}` : ""),
                  style: { transform: `translate(${u.x}px, ${u.y}px) scale(${h})` },
                  onLoad: () => b("loaded"),
                  onError: () => b("failed")
                }
              ),
              f === "loading" ? /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ d("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ e("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${t.length}` }),
          /* @__PURE__ */ e(we, { label: o("gallery.close"), onPress: V, className: "mds-gallery-viewer-close", ref: v, children: /* @__PURE__ */ e(gn, { size: 20 }) })
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ e(
            we,
            {
              label: o("gallery.zoomOut"),
              disabled: h <= Re,
              onPress: () => _(1 / At),
              children: /* @__PURE__ */ e(ps, { size: 24 })
            }
          ),
          /* @__PURE__ */ e(
            we,
            {
              label: o("gallery.zoomIn"),
              disabled: h >= Kt,
              onPress: () => _(At),
              children: /* @__PURE__ */ e(us, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const rh = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function ih({
  items: t,
  columns: n = "range",
  unit: a,
  highlight: r,
  locked: i = !1,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  return i ? /* @__PURE__ */ d(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      "aria-label": o("tier.tableName"),
      className: ["mds-price-tier-table-locked", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...h,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ d(
    "table",
    {
      ref: m,
      id: l,
      style: c,
      className: ["mds-price-tier-table", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...h,
      children: [
        /* @__PURE__ */ e("caption", { children: o("tier.tableName") }),
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: n === "from" ? /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.quantity") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.unitPrice") })
        ] }) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.from") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.to") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.pricePerUnit") })
        ] }) }) }),
        /* @__PURE__ */ e("tbody", { children: t.map((p, u) => {
          const g = u === t.length - 1, f = r === u;
          return /* @__PURE__ */ e(
            "tr",
            {
              className: f ? "mds-price-tier-table-row--yours" : void 0,
              "aria-label": f ? o("tier.highlightSr") : void 0,
              children: n === "from" ? /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ d("span", { className: "mds-price-tier-table-qty", children: [
                  f ? /* @__PURE__ */ e("span", { className: "mds-price-tier-table-yours", children: o("tier.yours") }) : null,
                  /* @__PURE__ */ e("span", { children: o("tier.fromQty", { n: p.from, unit: a ?? "" }) })
                ] }) }),
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(de, { value: p.price, mode: "detailed" }) })
              ] }) : /* @__PURE__ */ d(ee, { children: [
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ d("span", { className: "mds-price-tier-table-qty", children: [
                  f ? /* @__PURE__ */ e("span", { className: "mds-price-tier-table-yours", children: o("tier.yours") }) : null,
                  /* @__PURE__ */ e("span", { children: p.from })
                ] }) }),
                /* @__PURE__ */ e("td", { children: g || p.to === void 0 ? o("tier.andAbove") : p.to }),
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(de, { value: p.price }) })
              ] })
            },
            `${p.from}-${u}`
          );
        }) })
      ]
    }
  );
}
const sh = ["plain", "locked"];
function Jt(t) {
  return t === 1 ? o("supplier.oneOffer") : t === 2 ? o("supplier.twoOffers") : t >= 3 && t <= 10 ? o("supplier.offers", { n: t }) : o("supplier.offersMany", { n: t });
}
function oh({
  label: t,
  caption: n,
  items: a,
  approved: r = !1,
  src: i,
  size: s = "md",
  link: l,
  state: c = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = c === "loading", b = [
    t,
    r ? o("quote.approved") : "",
    n ?? "",
    a !== void 0 ? Jt(a) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      "aria-label": b,
      className: [
        "mds-supplier-header",
        s === "sm" ? "mds-supplier-header--sm" : "",
        f ? "mds-supplier-header--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...g,
      children: f ? /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ e(xe, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
        /* @__PURE__ */ d("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ e(ee, { children: s === "sm" ? (
        /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
         * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
         * يُضغط (يفتح M-04 لا صفحة متجر). */
        /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e(xe, { value: t, src: i, size: "md", tone: r ? "done" : void 0 }),
          /* @__PURE__ */ d("span", { className: "mds-supplier-header-id", children: [
            /* @__PURE__ */ d("span", { className: "mds-supplier-header-name mds-type-body-strong", children: [
              t,
              r ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-verified", children: o("supplier.verified") }) : null
            ] }),
            n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? Jt(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `) }) : null,
            l ? /* @__PURE__ */ d("a", { className: "mds-supplier-header-link", href: l.href, children: [
              l.label,
              /* @__PURE__ */ e(Xe, { size: 16 })
            ] }) : null
          ] })
        ] })
      ) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ e(xe, { value: t, src: i, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ d("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e("h1", { className: "mds-supplier-header-name", children: t }),
          n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? Jt(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `) }) : null,
          l ? /* @__PURE__ */ d("a", { className: "mds-supplier-header-link", href: l.href, children: [
            l.label,
            /* @__PURE__ */ e(Xe, { size: 16 })
          ] }) : null
        ] })
      ] }) })
    }
  );
}
const lh = ["plain", "approved", "loading"];
function dh({
  items: t,
  value: n,
  caption: a,
  successMode: r = "toast",
  detailsRequiredFor: i,
  onDismiss: s,
  onChange: l,
  save: c,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, b] = C(n ?? -1), [k, y] = C(a ?? ""), [w, x] = C(!1), [v, S] = C(!1), [N, B] = C("idle"), A = i !== void 0 && f >= 0 && t[f] === i, M = () => {
    if (f < 0) {
      x(!0);
      return;
    }
    if (A && k.trim() === "") {
      S(!0);
      return;
    }
    if (r === "button") {
      l?.(f, k), B("saved");
      return;
    }
    l?.(f, k);
  };
  return /* @__PURE__ */ e(
    ke,
    {
      label: o("report.title"),
      onDismiss: s,
      className: m,
      id: h,
      style: p,
      ref: u,
      "data-ds-check": "report-sheet",
      ...g,
      children: /* @__PURE__ */ d("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": o("report.title"),
            children: t.map((P, j) => /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": f === j,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  b(j), x(!1);
                },
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-label mds-type-body", children: P }),
                  f === j ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 20 }) }) : null
                ]
              },
              P
            ))
          }
        ),
        w ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: o("report.chooseReason") }) : null,
        /* @__PURE__ */ e(
          gt,
          {
            label: o("report.details"),
            caption: v ? o("report.detailsRequired") : A ? void 0 : o("report.detailsOptional"),
            value: k,
            state: v ? "error" : void 0,
            onChange: (P) => {
              y(P), v && P.trim() !== "" && S(!1);
            }
          }
        ),
        c,
        /* @__PURE__ */ e(
          ze,
          {
            label: o("report.send"),
            onPress: M,
            saveState: N,
            onSaveShown: r === "button" ? s : void 0
          }
        )
      ] })
    }
  );
}
const ch = ["idle", "chosen", "error"];
function mh({
  editing: t = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: i,
  tiers: s,
  save: l,
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = C(n?.label ?? ""), [b, k] = C(n?.unit ?? ""), [y, w] = C(String(n?.price ?? "")), [x, v] = C(n?.mode ?? "single"), [S, N] = C(n?.available ?? !0), [B, A] = C(n?.caption ?? ""), [M, P] = C({}), j = H(null), _ = () => {
    const V = {};
    if (g.trim() || (V.name = o("editor.nameRequired")), b.trim() || (V.unit = o("editor.unitRequired")), x === "single" && !y.trim() && (V.price = o("editor.priceRequired")), P(V), Object.keys(V).length > 0) {
      j.current?.focus();
      return;
    }
    r?.({
      label: g.trim(),
      unit: b.trim(),
      mode: x,
      price: x === "single" ? Number(y) : void 0,
      items: n?.items,
      available: S,
      caption: B
    });
  };
  return /* @__PURE__ */ e(
    ke,
    {
      label: o(t ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: c,
      id: m,
      style: h,
      ref: p,
      "data-ds-check": "listing-editor",
      ...u,
      children: /* @__PURE__ */ d("div", { className: "mds-sheet-body", children: [
        i,
        /* @__PURE__ */ e(
          pt,
          {
            label: o("editor.listingName"),
            value: g,
            state: M.name ? "error" : "idle",
            caption: M.name,
            onChange: f
          }
        ),
        /* @__PURE__ */ e(
          pt,
          {
            label: o("editor.unit"),
            value: b,
            placeholder: o("editor.unitHint"),
            state: M.unit ? "error" : "idle",
            caption: M.unit,
            onChange: k
          }
        ),
        /* @__PURE__ */ e(
          Ot,
          {
            label: o("editor.priceMode"),
            leading: [
              { value: "single", label: o("editor.singlePrice") },
              { value: "tiers", label: o("editor.tiers") }
            ],
            value: x,
            onChange: (V) => v(V)
          }
        ),
        x === "single" ? /* @__PURE__ */ e(
          xa,
          {
            label: o("editor.pricePerUnit"),
            value: y,
            state: M.price ? "error" : "idle",
            caption: M.price,
            onChange: w
          }
        ) : s,
        /* @__PURE__ */ e(qo, { label: o("editor.available"), selected: S, onChange: N }),
        /* @__PURE__ */ e(
          gt,
          {
            label: o("editor.description"),
            caption: o("report.detailsOptional"),
            value: B,
            onChange: A
          }
        ),
        l,
        /* @__PURE__ */ e(
          ze,
          {
            label: o(t ? "editor.sendEdit" : "editor.sendReview"),
            onPress: _
          }
        )
      ] })
    }
  );
}
const uh = ["new", "editing", "tiers", "errors"], mc = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, uc = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
}, Qn = {
  draft: { tone: "neutral", icon: So },
  inReview: { tone: "info", icon: Bo },
  needsEdits: { tone: "waiting", icon: Mo },
  rejected: { tone: "problem", icon: jo },
  published: { tone: "done", icon: Zo },
  needsAvailability: { tone: "waiting", icon: $o },
  hiddenUnconfirmed: { tone: "waiting", icon: Io },
  paused: { tone: "neutral", icon: Ro },
  pausedByAdmin: { tone: "problem", icon: Do }
}, hc = /* @__PURE__ */ new Set(["needsEdits", "rejected", "pausedByAdmin"]);
function hh({
  tone: t,
  state: n,
  label: a,
  caption: r,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  if (!n && !t)
    throw new Error("ListingStatusBadge: pass tone or state (one of the two is required)");
  if (n ? hc.has(n) && !r : t === "rejected" && !r)
    throw new Error("ListingStatusBadge: this state requires its reason caption (rule Q1)");
  const h = n ? a ?? "" : o(mc[t]), p = n ? Qn[n].tone : uc[t], u = n || t === "rejected" ? r : void 0;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: s,
      style: l,
      role: "status",
      "aria-label": [h, u ?? ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-listing-status", i].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...m,
      children: [
        n ? /* @__PURE__ */ e(ve, { tone: p, label: h, icon: (() => {
          const g = Qn[n].icon;
          return /* @__PURE__ */ e(g, {});
        })() }) : /* @__PURE__ */ e(ve, { tone: p, label: h }),
        u ? /* @__PURE__ */ e("span", { className: "mds-listing-status-reason mds-type-caption", children: u }) : null
      ]
    }
  );
}
const ph = ["waiting", "done", "rejected"];
function fh({
  label: t,
  caption: n,
  age: a,
  unread: r = !1,
  leading: i,
  onPress: s,
  disabled: l,
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const g = [
    r ? o("sr.unread") : "",
    t,
    n,
    a ? o("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ge,
    {
      label: t,
      caption: n,
      leading: i,
      trailing: /* @__PURE__ */ d("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-age mds-type-caption", children: o("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: s,
      disabled: l,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", c].filter(Boolean).join(" "),
      id: m,
      style: h,
      ref: p,
      "data-ds-check": "review-queue-item",
      "aria-label": g,
      ...u
    }
  );
}
const gh = ["unread", "opened", "no-age"];
function bh({
  items: t,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: i,
  onChange: s,
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const [u, g] = C(() => t.checks.map(() => !1)), [f, b] = C("review"), [k, y] = C([]), [w, x] = C(""), [v, S] = C(!1), N = Je(), B = u.length > 0 && u.every(Boolean), A = () => {
    s?.("approve", { reasons: [], text: "" });
  }, M = () => {
    if (k.length === 0 && !w.trim()) {
      S(!0);
      return;
    }
    S(!1), s?.("reject", { reasons: k, text: w });
  };
  return /* @__PURE__ */ e(
    ke,
    {
      label: o("decision.title"),
      onDismiss: r,
      className: l,
      id: c,
      style: m,
      ref: h,
      "data-ds-check": "decision-card",
      ...p,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: f === "review" ? /* @__PURE__ */ d("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ e("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ e(La, { label: o("decision.before"), children: /* @__PURE__ */ e(Ne, { children: t.checks.map((P, j) => /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": u[j] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              g((_) => _.map((V, E) => E === j ? !V : V));
            },
            children: [
              /* @__PURE__ */ e("span", { className: "mds-decision-card-check-label mds-type-body", children: P }),
              u[j] ? /* @__PURE__ */ e("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 20 }) }) : null
            ]
          },
          P
        )) }) }),
        B ? null : /* @__PURE__ */ e("span", { id: N, className: "mds-decision-card-reason mds-type-caption", children: o("review.tickAllFirst") }),
        /* @__PURE__ */ e(
          ze,
          {
            label: o("review.approve"),
            onPress: A,
            disabled: !B,
            loading: a === "sending",
            describedBy: B ? void 0 : N,
            caption: o("review.reject"),
            onRetry: () => {
              i?.(), b("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ d("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ e(
          Ia,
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
          gt,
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
          ze,
          {
            label: o("review.sendRejection"),
            onPress: M,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const kh = ["fresh", "all-checked", "reject", "reject-error"];
function vh({
  items: t,
  label: n,
  caption: a,
  details: r,
  leading: i,
  state: s = "idle",
  onDismiss: l,
  onRetry: c,
  onChange: m,
  className: h,
  id: p,
  style: u,
  ref: g,
  ...f
}) {
  const [b, k] = C("review"), [y, w] = C([]), [x, v] = C(""), [S, N] = C(!1), B = () => {
    m?.("approve", { reasons: [], text: "" });
  }, A = () => {
    if (y.length === 0 && !x.trim()) {
      N(!0);
      return;
    }
    N(!1), m?.("reject", { reasons: y, text: x });
  };
  return /* @__PURE__ */ e(
    ke,
    {
      label: o("driver.title"),
      onDismiss: l,
      className: h,
      id: p,
      style: u,
      ref: g,
      "data-ds-check": "driver-approval-card",
      ...f,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: b === "review" ? /* @__PURE__ */ d("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ d("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ e(xe, { size: "lg", value: typeof i == "string" ? i : void 0, children: typeof i == "string" ? void 0 : i }),
          /* @__PURE__ */ d("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ e(Ne, { children: r }) : null,
        /* @__PURE__ */ e(
          ze,
          {
            label: o("driverReview.approve"),
            onPress: B,
            loading: s === "sending",
            caption: o("driverReview.reject"),
            onRetry: () => {
              c?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ d("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ e(
          Ia,
          {
            label: o("review.reject"),
            leading: t.reasons.map((M) => ({ value: M, label: M })),
            value: y,
            onChange: (M) => {
              w(M), N(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          gt,
          {
            label: o("decision.reason"),
            caption: o(S ? "review.writeReason" : "decision.reasonOptional"),
            value: x,
            state: S ? "error" : "idle",
            onChange: (M) => {
              v(M), M.trim() && N(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          ze,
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
const xh = ["review", "reject"];
function yh({
  label: t,
  caption: n,
  value: a,
  leading: r,
  onPress: i,
  disabled: s,
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const u = hn(a, Ga.reports), g = a >= 3 ? /* @__PURE__ */ e(ve, { tone: "waiting" }) : null, f = [t, `${o("report.reasonPrefix")}${n}`, u].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ge,
    {
      label: t,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ e("span", { className: "mds-report-item-count mds-type-amount-row", children: u }),
      trailing: g,
      onPress: i,
      disabled: s,
      className: ["mds-report-item", l].filter(Boolean).join(" "),
      id: c,
      style: m,
      ref: h,
      "data-ds-check": "report-item",
      "aria-label": f,
      ...p
    }
  );
}
const wh = ["one", "two", "three"];
function pc({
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
const Nh = ["idle"];
function Ah({
  label: t,
  value: n,
  state: a = "idle",
  busy: r = !1,
  onHistory: i,
  children: s,
  onChange: l,
  onSend: c,
  onDismiss: m,
  onClosed: h,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const [k, y] = C(n ?? ""), w = H(n ?? ""), x = H(null);
  X(() => {
    const N = n ?? "";
    N !== w.current && (w.current = N, y(N));
  }, [n]), X(() => {
    x.current?.focus();
  }, []);
  const v = (N) => {
    w.current = N, y(N), l?.(N);
  }, S = () => {
    !k.trim() || a === "offline" || (c?.(k), y(""), w.current = "", l?.(""));
  };
  return /* @__PURE__ */ e(
    ke,
    {
      label: o("ask.title"),
      hideClose: !0,
      onDismiss: m,
      onClosed: h,
      className: p,
      id: u,
      style: g,
      ref: f,
      "data-ds-check": "ask-panel",
      ...b,
      children: /* @__PURE__ */ d("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ d("div", { className: ["mds-ask-panel-header", r ? "mds-ask-panel-header--busy" : ""].filter(Boolean).join(" "), children: [
          /* @__PURE__ */ e(pc, { label: t }),
          i ? /* @__PURE__ */ e(we, { label: o("ask.historyTitle"), onPress: i, className: "mds-ask-panel-history", children: /* @__PURE__ */ e(ka, { size: 20 }) }) : null,
          /* @__PURE__ */ e(we, { label: o("ask.close"), onPress: m, className: "mds-ask-panel-close", children: /* @__PURE__ */ e(gn, { size: 20 }) })
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-ask-panel-conversation", children: [
          a === "offline" ? /* @__PURE__ */ e($a, { tone: "offline", label: o("ask.offline") }) : null,
          s
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-ask-panel-writing", children: [
          /* @__PURE__ */ e(
            "textarea",
            {
              ref: x,
              className: "mds-ask-panel-field mds-text-field-input mds-type-body",
              "aria-label": o("ask.askMicro"),
              placeholder: o("ask.askMicro"),
              value: k,
              enterKeyHint: "send",
              rows: 1,
              onChange: (N) => v(N.target.value)
            }
          ),
          /* @__PURE__ */ e("div", { className: "mds-ask-panel-actions", children: k.trim() === "" ? /* @__PURE__ */ e(td, { value: void 0, onChange: v }) : /* @__PURE__ */ e(
            we,
            {
              label: o("ask.send"),
              onPress: S,
              disabled: a === "offline",
              className: "mds-ask-panel-send",
              children: /* @__PURE__ */ e(ls, { size: 24 })
            }
          ) })
        ] })
      ] })
    }
  );
}
const Sh = ["first-open", "conversation", "offline"];
function Ph({
  label: t,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: s,
      style: l,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", i].filter(Boolean).join(" "),
      "aria-label": `${o("ask.you")} ${t}`,
      "data-ds-check": "ask-user-message",
      ...m,
      children: [
        /* @__PURE__ */ e(ft, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ d("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ e("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ e(ba, { size: 16 }) }) : null,
          t
        ] }) }),
        n === "error" ? /* @__PURE__ */ d("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: o("ask.notSent") }),
          /* @__PURE__ */ e(be, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: o("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const Bh = ["sent", "voice", "error"];
function fc({ ref: t }) {
  return /* @__PURE__ */ e(
    "span",
    {
      ref: t,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": o("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: /* @__PURE__ */ e("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Et, { size: 16 }) })
    }
  );
}
const Ch = ["idle"];
function Mh({
  children: t,
  state: n = "idle",
  suggestions: a,
  onSuggestion: r,
  onRetry: i,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  const p = Je();
  return /* @__PURE__ */ d(
    "div",
    {
      ref: m,
      id: l,
      style: c,
      className: ["mds-ask-answer", `mds-ask-answer--${n}`, s].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...h,
      children: [
        n === "loading" ? /* @__PURE__ */ e(fc, {}) : /* @__PURE__ */ d(ee, { children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ e("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Et, { size: 16 }) }) }),
          /* @__PURE__ */ e("span", { id: p, className: "mds-ask-answer-body", children: t }),
          n === "error" ? /* @__PURE__ */ d("span", { className: "mds-error-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-ask-answer-error-text mds-type-caption", children: o("ask.incomplete") }),
            /* @__PURE__ */ e(be, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: i, children: o("ask.retry") })
          ] }) : null
        ] }),
        n !== "loading" && a && a.length ? /* @__PURE__ */ e("div", { className: "mds-ask-suggestions", role: "group", "aria-label": "اقتراحات", children: a.slice(0, 3).map((u) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: "mds-ask-suggestion mds-button mds-button--secondary mds-button--sm",
            onClick: () => r?.(u),
            children: u
          },
          u
        )) }) : null
      ]
    }
  );
}
const Hh = ["idle", "loading", "error"];
function jh({
  label: t,
  value: n,
  items: a,
  trailing: r,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const [h, p] = C(!1);
  return a ? /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ d(
      Ne,
      {
        ref: c,
        id: s,
        style: l,
        className: ["mds-ask-computed", i].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...m,
        children: [
          /* @__PURE__ */ e(Ld, { label: t, value: n, trailing: r }),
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
    h ? /* @__PURE__ */ e(ke, { label: o("ask.numberSource"), onDismiss: () => p(!1), children: /* @__PURE__ */ d("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ e("span", { className: "mds-ask-computed-way mds-type-caption", children: a.caption }),
      /* @__PURE__ */ e(Ne, { children: a.rows })
    ] }) }) : null
  ] }) : null;
}
const Th = ["idle", "source-open"];
function Zh({
  label: t,
  children: n,
  gone: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const { isPressed: h, pressProps: p } = U({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: s,
      style: l,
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
const Lh = ["live", "gone"];
function $h({
  tone: t = "neutral",
  label: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-ask-limit", `mds-ask-limit--${t}`, a].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${o("ask.microPrefix")} ${n}`,
      "data-ds-check": "ask-limit",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(fa, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const Vh = ["permission", "data"];
function gc({
  label: t,
  value: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  return /* @__PURE__ */ e(
    we,
    {
      ref: l,
      id: i,
      style: s,
      label: o("sr.askAbout", { label: t }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...c,
      children: /* @__PURE__ */ e(Et, { size: 16 })
    }
  );
}
const Ih = ["idle"];
function Eh({
  label: t,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: i,
  className: s,
  id: l,
  style: c,
  ref: m,
  ...h
}) {
  return /* @__PURE__ */ d(
    Ne,
    {
      ref: m,
      id: l,
      style: c,
      className: ["mds-chart-card", `mds-chart-card--${a}`, s].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...h,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-card-summary mds-type-title-card", children: t }),
          r ? /* @__PURE__ */ e(gc, { label: i ?? (typeof t == "string" ? t : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ e(F, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-empty mds-type-body", children: o("chart.empty") }) : n })
      ]
    }
  );
}
const Rh = ["idle", "loading", "empty"];
function Kn(t, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(t) / r * 100).toFixed(2)}%`;
}
function _h({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const c = H(null), [m, h] = C(null), [p, u] = C("all"), g = H(() => {
  }), f = t.map((A) => A.value), b = Math.min(0, ...f), k = Math.max(0, ...f), y = Math.max(k - b, 1), w = b < 0 ? `${(k - 0) / y * 100}%` : "100%", x = b < 0, v = t.length - 1, S = t.some((A) => A.incomplete);
  De(() => {
    const A = c.current;
    if (!A || t.length < 2 || A.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const P = () => {
      const _ = c.current;
      if (!_) return;
      const E = _.querySelectorAll(".mds-chart-bars-label")[0], R = E?.querySelector(".mds-chart-bars-label-text");
      !E || !R || u(R.scrollWidth > E.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = P, P(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const j = new MutationObserver(P);
    return j.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => j.disconnect();
  }, [t]);
  const N = (A) => {
    g.current();
    const M = c.current;
    if (!M) return;
    const P = M.getBoundingClientRect(), j = (A - P.left) / P.width, _ = Math.min(t.length - 1, Math.max(0, Math.floor(j * t.length)));
    h(_);
  }, B = t.map(
    (A) => [A.label, String(A.value), A.incomplete ? o("chart.incompleteSr") : ""].filter(Boolean).join(o("sr.listSeparator"))
  ).join(o("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-bars", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": B,
      "data-ds-check": "chart-bars",
      ...l,
      children: [
        /* @__PURE__ */ d(
          "div",
          {
            ref: c,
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
              t.map((A, M) => /* @__PURE__ */ d("span", { className: "mds-chart-bars-slot", "data-ds-scrub": m === M || void 0, children: [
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
                        M === v ? "mds-chart-bars-bar--latest-negative" : "",
                        m === M ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: Kn(A.value, b, k), insetBlockStart: w }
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
                        M === v ? x ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        A.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        m === M ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: Kn(A.value, b, k),
                        insetBlockEnd: x ? `calc(100% - ${w})` : "0%"
                      }
                    }
                  ) })
                ),
                m === M && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-badge", children: /* @__PURE__ */ e(de, { value: Math.abs(A.value), flow: A.value < 0 ? "out" : "in", size: "md" }) }) : null,
                A.value < 0 && !n ? /* @__PURE__ */ d(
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
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-label", children: p === "ends" && M !== 0 && M !== v ? null : /* @__PURE__ */ e("span", { className: "mds-chart-bars-label-text mds-type-caption", children: A.label }) })
              ] }, A.label))
            ]
          }
        ),
        S ? /* @__PURE__ */ d("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: o("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const Dh = ["positive", "negative", "incomplete"], bc = 5;
function Fh({
  items: t,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...c
}) {
  const m = t.slice(0, bc), h = t.length - m.length, p = Math.max(...t.map((g) => g.value), 1), u = t.map((g) => [g.label, String(g.value)].filter(Boolean).join(o("sr.listSeparator"))).join(o("sr.listSeparator"));
  return /* @__PURE__ */ d(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": u,
      "data-ds-check": "chart-ranked",
      ...c,
      children: [
        m.map((g, f) => /* @__PURE__ */ d("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ d("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-ranked-name mds-type-label", children: g.label }),
            n ? null : /* @__PURE__ */ e("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ e(de, { value: g.value }) })
          ] }),
          g.caption ? /* @__PURE__ */ e("span", { className: "mds-chart-ranked-caption mds-type-caption", children: g.caption }) : null,
          /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-chart-ranked-bar",
                f === 0 ? "mds-chart-ranked-bar--first" : ""
              ].filter(Boolean).join(" "),
              style: { inlineSize: `${Math.max(g.value / p * 100, 2).toFixed(2)}%` }
            }
          )
        ] }, g.label)),
        h > 0 && a ? /* @__PURE__ */ e("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: o("chart.all") }) : null
      ]
    }
  );
}
const qh = ["plain", "captions"], ct = 320, Pt = 160, cn = je.size["dot-signal"] / 2, kc = je.border["signal-line"], it = cn + kc;
function Oh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const c = H(null), [m, h] = C(null);
  if (t.length < 12) return null;
  const p = t.map((A) => A.value), u = t.length, g = Math.min(...p), f = Math.max(...p), b = Math.max(f - g, 1), k = (A) => ct - it - A / (u - 1) * (ct - 2 * it), y = (A) => it + (1 - (A - g) / b) * (Pt - 2 * it), w = t.map((A, M) => `${k(M).toFixed(2)},${y(A.value).toFixed(2)}`).join(" "), x = `M ${k(u - 1).toFixed(2)},${(Pt - it).toFixed(2)} L ${t.map((A, M) => `${k(M).toFixed(2)},${y(A.value).toFixed(2)}`).join(" L ")} L ${k(0).toFixed(2)},${(Pt - it).toFixed(2)} Z`, v = Math.round((u - 1) / 2), S = (u > 7 ? [u - 1, v, 0] : [u - 1, u - 1 - Math.round((u - 1) / 3), u - 1 - Math.round(2 * (u - 1) / 3), 0]).filter((A) => A >= 0 && A < u).filter((A, M, P) => P.indexOf(A) === M), N = (A) => {
    const M = c.current;
    if (!M) return;
    const P = M.getBoundingClientRect(), j = 1 - (A - P.left) / P.width, _ = Math.min(u - 1, Math.max(0, Math.round(j * (u - 1))));
    h(_);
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
      ...l,
      children: /* @__PURE__ */ d(
        "div",
        {
          ref: c,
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
            /* @__PURE__ */ d("svg", { viewBox: `0 0 ${ct} ${Pt}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ e("path", { className: "mds-chart-line-area", d: x }),
              /* @__PURE__ */ e("polyline", { className: "mds-chart-line-stroke", points: w }),
              /* @__PURE__ */ e("circle", { className: "mds-chart-line-dot", cx: k(u - 1), cy: y(p[u - 1]), r: cn }),
              m !== null ? /* @__PURE__ */ e("circle", { className: "mds-chart-line-scrub-dot", cx: k(m), cy: y(p[m]), r: cn }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${k(m) / ct * 100}%` }, children: /* @__PURE__ */ e(de, { value: p[m], size: "md" }) }) : null,
            /* @__PURE__ */ e("span", { className: "mds-chart-line-labels", children: S.map((A) => /* @__PURE__ */ e(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  A === 0 ? "mds-chart-line-label--start" : "",
                  A === u - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: A === 0 ? { insetInlineStart: "0" } : A === u - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${k(A) / ct * 100}%` },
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
const zh = ["year", "scrub"], vc = 4;
function Wh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const c = t.slice(0, vc), m = Math.max(c.reduce((p, u) => p + u.value, 0), 1), h = c.map((p) => `${p.label} ${p.percent}%`).join(o("manage.arrowSr"));
  return /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-stacked",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-bar", children: c.map((p, u) => /* @__PURE__ */ e(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${u + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(p.value / m * 100).toFixed(2)}%` }
          },
          p.label
        )) }),
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-legend", children: c.map((p) => /* @__PURE__ */ d("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${c.indexOf(p) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-chart-stacked-name mds-type-label", children: p.label }),
          n ? null : /* @__PURE__ */ d("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ e(de, { value: p.value }),
            " · ",
            p.percent,
            "%"
          ] })
        ] }, p.label)) })
      ]
    }
  );
}
const Uh = ["idle", "hidden"];
function Yh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const c = H(null), [m, h] = C(null), p = t.flatMap((k) => [k.value, k.previous]), u = Math.max(...p, 1), g = t.length - 1, f = (k) => {
    const y = c.current;
    if (!y) return;
    const w = y.getBoundingClientRect(), x = (k - w.left) / w.width, v = Math.min(t.length - 1, Math.max(0, Math.floor(x * t.length)));
    h(v);
  }, b = t.map((k) => o("manage.compareSlot", {
    label: k.label,
    current: o("chart.thisWeek"),
    value: String(k.value),
    previous: o("chart.lastWeek"),
    prev: String(k.previous)
  })).join(o("manage.arrowSr"));
  return /* @__PURE__ */ d(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": b,
      "data-ds-check": "chart-compare",
      ...l,
      children: [
        /* @__PURE__ */ d("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ d("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: o("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ d("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--previous", "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: o("chart.lastWeek") })
          ] })
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            ref: c,
            className: "mds-chart-compare-plot",
            onPointerDown: (k) => {
              k.currentTarget.setPointerCapture?.(k.pointerId), f(k.clientX);
            },
            onPointerMove: (k) => {
              m !== null && f(k.clientX);
            },
            onPointerUp: () => h(null),
            onPointerCancel: () => h(null),
            children: t.map((k, y) => /* @__PURE__ */ d("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ d("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      y === g ? "mds-chart-compare-bar--latest" : "",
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
              m === y && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ e(de, { value: k.value, size: "md" }) }) : null,
              /* @__PURE__ */ e("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ e("span", { className: "mds-chart-compare-label-text mds-type-caption", children: k.label }) })
            ] }, k.label))
          }
        )
      ]
    }
  );
}
const Gh = ["idle", "scrub"], xc = "https://www.google.com/maps/search/?api=1&query=", yc = "https://www.google.com/maps/search/?api=1&query=";
function mn(t) {
  return typeof t == "string" ? { title: t } : t;
}
function st(t) {
  return t ? mn(t).title : "";
}
function wc(t) {
  if (t.mapLocation) {
    const { lat: n, lng: a } = t.mapLocation;
    return `${yc}${n},${a}`;
  }
  return `${xc}${encodeURIComponent(t.mapQuery || t.title)}`;
}
function Nc({
  variant: t = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: i,
  driver: s = !1,
  fullDayLabel: l,
  className: c,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const g = mn(n), f = a ? mn(a) : void 0;
  if (t === "fullDay")
    return /* @__PURE__ */ d(
      "div",
      {
        ref: p,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--fullday", c].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...u,
        children: [
          /* @__PURE__ */ e("span", { className: "mds-route-line-dot mds-route-line-dot--filled", "aria-hidden": "true" }),
          /* @__PURE__ */ e("span", { className: "mds-route-line-fullday-label mds-type-body", children: l || o("route.fullDay") })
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
        className: ["mds-route-line", "mds-route-line--provinces", c].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...u,
        children: /* @__PURE__ */ d("span", { className: "mds-route-line-provinces mds-type-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-route-line-province-from mds-one-line", children: st(n) }),
          /* @__PURE__ */ e("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
          /* @__PURE__ */ e("span", { className: "mds-route-line-province-to mds-one-line", children: st(a) })
        ] })
      }
    );
  if (t === "compact")
    return /* @__PURE__ */ d(
      "div",
      {
        ref: p,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--compact", c].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...u,
        children: [
          /* @__PURE__ */ d("span", { className: "mds-route-line-compact mds-type-label", children: [
            /* @__PURE__ */ e("span", { className: "mds-route-line-side", children: st(n) }),
            /* @__PURE__ */ e("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
            /* @__PURE__ */ e("span", { className: "mds-route-line-side", children: st(a) })
          ] }),
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: `${o("route.srFrom")} ${st(n)} ${o("route.srTo")} ${st(a)}` })
        ]
      }
    );
  const b = i === "problem", k = r === "carrying" || r === "delivered", y = r === "delivered", w = r === "before" ? "mds-route-line-dot--ring-draft" : b ? "mds-route-line-dot--ring-problem" : "mds-route-line-dot--ring-draft", x = o("common.comma"), v = [
    `${o("route.srFrom")} ${g.title}${g.address ? `${x} ${g.address}` : ""}`,
    f ? `${o("route.srTo")} ${f.title}${f.address ? `${x} ${f.address}` : ""}` : "",
    o(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(x), S = (N, B) => /* @__PURE__ */ d("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ e("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: N.title }),
    N.address ? /* @__PURE__ */ e("span", { className: "mds-route-line-stop-address mds-type-caption", children: N.address }) : null,
    N.contactLabel ? /* @__PURE__ */ e("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: N.contactLabel }) : null,
    N.contact && N.phone && N.name ? /* @__PURE__ */ e(Da, { value: N.phone, label: N.name, ...N.contact }) : null,
    s && (N.mapQuery || N.mapLocation) ? /* @__PURE__ */ e(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: wc(N),
        target: "_blank",
        rel: "noopener noreferrer",
        children: o("route.openMaps", { area: N.title })
      }
    ) : null,
    null
  ] });
  return /* @__PURE__ */ d(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: ["mds-route-line", "mds-route-line--full", c].filter(Boolean).join(" "),
      "data-ds-check": "route-line",
      ...u,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: v }),
        /* @__PURE__ */ d("div", { className: "mds-route-line-body", children: [
          /* @__PURE__ */ d("div", { className: "mds-route-line-column", "aria-hidden": "true", children: [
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
          /* @__PURE__ */ d("div", { className: "mds-route-line-stops", children: [
            S(g, !1),
            f ? S(f, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const mt = 96, Ac = 0.5, en = /* @__PURE__ */ new Set();
function Xh({
  label: t,
  caption: n,
  route: a,
  attention: r = !1,
  status: i,
  leading: s,
  meta: l,
  more: c,
  extraStatus: m,
  action: h,
  swipeAction: p,
  mode: u = "compact",
  onPress: g,
  className: f,
  id: b,
  style: k,
  ref: y,
  ...w
}) {
  const { isPressed: x, pressProps: v } = U({ onPress: () => g?.(), disabled: !1 }), [S, N] = C(0), [B, A] = C(!1), M = H(() => A(!1));
  X(() => {
    const Z = () => A(!1);
    return M.current = Z, en.add(Z), () => {
      en.delete(Z);
    };
  }, []);
  const P = H(null), j = H(null), _ = H(!1), V = (Z) => {
    p && (P.current = Z.clientX, j.current = Z.clientY, _.current = !1);
  }, E = (Z) => {
    if (P.current === null || j.current === null) return;
    const T = P.current - Z.clientX, $ = Z.clientY - j.current;
    if (!_.current && Math.abs(T) > 8 && Math.abs(T) >= 1.5 * Math.abs($)) {
      _.current = !0;
      try {
        Z.currentTarget.setPointerCapture?.(Z.pointerId);
      } catch {
      }
    }
    _.current && N(Math.max(0, Math.min(mt, (B ? mt : 0) + T)));
  }, R = (Z) => {
    if (!_.current) {
      P.current = null;
      return;
    }
    _.current = !1, P.current = null;
    const T = S >= mt * Ac;
    if (T && !B)
      for (const $ of en)
        $ !== M.current && $();
    A(T), N(0);
  }, D = [
    r ? o("order.attentionSr") : "",
    t,
    i?.label,
    a ? `${a.from} ${o("order.routeArrow")} ${a.to}` : "",
    n.map(Pc).filter(Boolean).join(" · ")
  ].filter(Boolean).join(o("manage.arrowSr")), z = B ? mt : S;
  return /* @__PURE__ */ d(
    "div",
    {
      ref: y,
      id: b,
      style: k,
      className: ["mds-order-row", x ? "mds-order-row--pressed" : "", f].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      ...w,
      children: [
        r ? /* @__PURE__ */ e("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ d(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${z}px)` },
            onPointerDown: (Z) => {
              V(Z), v.onPointerDown(Z);
            },
            onPointerMove: (Z) => {
              E(Z), v.onPointerMove(Z);
            },
            onPointerUp: (Z) => {
              R(), v.onPointerUp(Z);
            },
            onPointerCancel: (Z) => {
              R(), v.onPointerCancel(Z);
            },
            children: [
              s ? /* @__PURE__ */ e("span", { className: "mds-order-row-leading", children: s }) : null,
              /* @__PURE__ */ d("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ d("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ e("span", { className: "mds-order-row-name mds-type-body-strong", children: t }),
                  i ? /* @__PURE__ */ e(ve, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  m ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ e("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ e(ve, { tone: m.tone, label: m.label, icon: m.icon }) })
                  ) : null
                ] }),
                a ? /* @__PURE__ */ e(Nc, { variant: "compact", from: a.from, to: a.to }) : null,
                /* @__PURE__ */ e("span", { className: "mds-order-row-caption mds-type-caption", children: n.map((Z, T) => /* @__PURE__ */ d("span", { className: "mds-order-row-caption-part", children: [
                  T > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
                  Sc(Z, u)
                ] }, T)) }),
                l && l.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp (the app's own words decide where it wraps). */
                  /* @__PURE__ */ e("span", { className: "mds-order-row-meta", children: l.map((Z, T) => /* @__PURE__ */ e("span", { className: "mds-order-row-meta-line mds-type-caption", children: Z }, T)) })
                ) : null
              ] }),
              h || c ? (
                /* An ISOLATING wrapper (q1, 2.6 item 5): the action's own
                   press events stop HERE, never reaching the row's pressProps
                   above it — the action never fires the row's onPress. */
                /* @__PURE__ */ d(
                  "span",
                  {
                    className: "mds-order-row-action-wrap",
                    onClick: (Z) => Z.stopPropagation(),
                    onPointerDown: (Z) => Z.stopPropagation(),
                    onPointerUp: (Z) => Z.stopPropagation(),
                    onPointerCancel: (Z) => Z.stopPropagation(),
                    children: [
                      h ? /* @__PURE__ */ e(
                        be,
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
                      c ? (
                        /* MARKET 2.1.9: the «⋯» options at the action line's END —
                            the row is its 48 zone as the sm button's own note
                            above (the same documented exemption). */
                        /* @__PURE__ */ e(
                          be,
                          {
                            variant: "text",
                            "data-ds-exempt": "",
                            size: "sm",
                            className: "mds-order-row-more",
                            "aria-label": o("manage.morePair", { action: c.label, name: t }),
                            onPress: c.onPress,
                            children: /* @__PURE__ */ e(_t, { size: 20 })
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
        p && (B || S > 0) ? /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${mt}px` },
            "aria-label": o("manage.actionPair", { action: p.label, name: t }),
            tabIndex: -1,
            onClick: () => p.onPress(),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: p.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: D })
      ]
    }
  );
}
function Sc(t, n) {
  return typeof t == "string" ? t : /* @__PURE__ */ d(ee, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(de, { value: t.money, size: "md", state: n === "detailed" ? "idle" : void 0 })
  ] });
}
function Pc(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const Qh = ["now", "tracker", "cancelled"];
function Jn(t, n) {
  return t[`w${n}`] ?? "";
}
const Bc = {
  w1: o("rating.w1"),
  w2: o("rating.w2"),
  w3: o("rating.w3"),
  w4: o("rating.w4"),
  w5: o("rating.w5")
};
function Kh({
  mode: t = "display",
  value: n = 0,
  onChange: a,
  labels: r = Bc,
  className: i,
  id: s,
  style: l,
  ref: c,
  ...m
}) {
  const { isPressed: h, pressProps: p } = U({ onPress: () => {
  }, disabled: !1 }), u = [1, 2, 3, 4, 5];
  if (t === "display")
    return /* @__PURE__ */ e(
      "div",
      {
        ref: c,
        id: s,
        style: l,
        className: ["mds-rating-stars", "mds-rating-stars--display", i].filter(Boolean).join(" "),
        "data-ds-check": "rating-stars",
        role: "img",
        "aria-label": o("rating.displayOf", { value: String(n) }),
        ...m,
        children: u.map((f) => /* @__PURE__ */ e(on, { size: 14, weight: f <= n ? "fill" : "bold", "aria-hidden": "true" }, f))
      }
    );
  const g = n >= 1 && n <= 5 ? Jn(r, n) : "";
  return /* @__PURE__ */ d(
    "div",
    {
      ref: c,
      id: s,
      style: l,
      className: ["mds-rating-stars", "mds-rating-stars--input", i].filter(Boolean).join(" "),
      "data-ds-check": "rating-stars",
      role: "radiogroup",
      "aria-label": o("rating.groupName"),
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-rating-stars-row", children: u.map((f) => {
          const b = f <= n;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": n === f,
              className: ["mds-rating-stars-star", h ? "mds-rating-stars-star--pressed" : ""].filter(Boolean).join(" "),
              "aria-label": o("rating.starOf", { value: String(f), label: Jn(r, f) }),
              onClick: () => a?.(f),
              ...p,
              children: /* @__PURE__ */ e(
                on,
                {
                  size: 32,
                  weight: b ? "fill" : "regular",
                  "aria-hidden": "true"
                }
              )
            },
            f
          );
        }) }),
        /* @__PURE__ */ e("span", { className: "mds-rating-stars-word mds-type-label-strong", role: "status", children: g || "‏" })
      ]
    }
  );
}
function Jh({
  name: t,
  photo: n,
  initial: a,
  rating: r,
  meta: i,
  routeHint: s,
  favorite: l = !1,
  onFavorite: c,
  isSelf: m = !1,
  preview: h = !1,
  onPress: p,
  className: u,
  id: g,
  style: f,
  ref: b,
  ...k
}) {
  const { isPressed: y, pressProps: w } = U({ onPress: () => p?.(), disabled: h }), [x, v] = C(
    n ? "loading" : "failed"
  ), S = /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", l ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": l,
      "aria-label": o("driver.favoriteOf", { name: t }),
      onClick: (N) => {
        N.stopPropagation(), c?.();
      },
      ...c ? {
        onPointerDown: (N) => N.stopPropagation(),
        onPointerUp: (N) => N.stopPropagation()
      } : {},
      children: /* @__PURE__ */ e(ws, { size: 20, weight: l ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ d(
    "div",
    {
      ref: b,
      id: g,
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
        /* @__PURE__ */ d("div", { className: "mds-driver-card-photo", role: n ? "img" : void 0, "aria-label": n ? t : void 0, children: [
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
          m ? /* @__PURE__ */ e("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ e(ve, { tone: "neutral", label: o("driver.self") }) }) : !h && (c || l) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            S
          ) : null
        ] }),
        /* @__PURE__ */ d("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ e("span", { className: "mds-driver-card-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ e("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ e(ve, { tone: "info", label: o("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ d(ee, { children: [
            /* @__PURE__ */ e(on, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ d("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          i ? /* @__PURE__ */ e("span", { className: "mds-driver-card-meta mds-type-caption", children: i }) : null,
          s ? /* @__PURE__ */ d("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ e(ve, { tone: "info", label: o("driver.fixedRoute"), icon: /* @__PURE__ */ e(Ps, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
            /* @__PURE__ */ d("span", { className: "mds-driver-card-route-time mds-type-caption", children: [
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
function tn(t, n, a = !1) {
  const r = t.variant || "primary";
  return /* @__PURE__ */ e(
    be,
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
function e2({
  status: t,
  label: n,
  sentence: a,
  explanation: r,
  children: i,
  primary: s,
  secondary: l,
  deadline: c,
  density: m = "regular",
  saving: h = !1,
  loading: p = !1,
  className: u,
  id: g,
  style: f,
  ref: b,
  ...k
}) {
  return p ? /* @__PURE__ */ d(
    "section",
    {
      ref: b,
      id: g,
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
  ) : /* @__PURE__ */ d(
    "section",
    {
      ref: b,
      id: g,
      style: f,
      role: "region",
      "aria-label": o("nextAction.region"),
      className: ["mds-next-action-card", m === "large" ? "mds-next-action-card--large" : "", u].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...k,
      children: [
        n ? /* @__PURE__ */ e("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ e(ve, { tone: t.tone, label: t.label, icon: t.icon }),
        /* @__PURE__ */ e("h3", { className: "mds-next-action-sentence mds-type-title-section", children: a }),
        r ? /* @__PURE__ */ e("p", { className: "mds-next-action-explanation mds-type-body", children: r }) : null,
        i,
        s ? /* @__PURE__ */ d("div", { className: "mds-next-action-buttons", children: [
          tn(s, m, h),
          l ? tn(l, m) : null
        ] }) : l ? /* @__PURE__ */ e("div", { className: "mds-next-action-buttons", children: tn(l, m) }) : null,
        c ? /* @__PURE__ */ e("span", { className: "mds-next-action-deadline mds-type-caption", children: c }) : null
      ]
    }
  );
}
function t2({ section: t }) {
  return /* @__PURE__ */ d(ft, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ e("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: t.sentence }),
    t.rows && t.rows.length ? /* @__PURE__ */ e(
      md,
      {
        items: t.rows.map((n) => ({ label: n.label, value: n.value }))
      }
    ) : null,
    t.approve ? /* @__PURE__ */ e(
      be,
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
function n2({
  label: t,
  caption: n,
  amount: a,
  mark: r,
  cancelled: i,
  onPress: s,
  className: l,
  id: c,
  style: m,
  ref: h,
  ...p
}) {
  const { isPressed: u, pressProps: g } = U({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ d(
    "div",
    {
      ref: h,
      id: c,
      style: m,
      className: [
        "mds-ledger-row",
        r !== void 0 ? "mds-ledger-row--with-mark" : "",
        u ? "mds-ledger-row--pressed" : "",
        l
      ].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      ...p,
      ...g,
      children: [
        r !== void 0 ? /* @__PURE__ */ e(xe, { value: r }) : null,
        /* @__PURE__ */ d("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ d("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ e("span", { className: "mds-ledger-row-title mds-type-body-strong", children: t }),
            i ? /* @__PURE__ */ e(ve, { tone: "neutral", label: i.label }) : null
          ] }),
          /* @__PURE__ */ e("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((f, b) => /* @__PURE__ */ d("span", { className: "mds-ledger-row-caption-part", children: [
            b > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
            Cc(f)
          ] }, b)) })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(
          de,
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
function Cc(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ d(ee, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(de, { value: t.money })
  ] });
}
const a2 = ["active", "cancelled", "reversal"];
function Mc(t) {
  return t <= 0 ? o("manage.ageToday") : t === 1 ? o("manage.ageYesterday") : t === 2 ? o("manage.ageTwoDays") : t < 11 ? o("manage.ageDays", { days: String(t) }) : o("manage.ageDaysAcc", { days: String(t) });
}
function Hc(t) {
  return t <= 0 ? o("manage.ageToday") : t === 1 ? o("manage.ageYesterday") : t === 2 ? o("manage.ageBeforeTwoDays") : t < 11 ? o("manage.ageBeforeDays", { days: String(t) }) : o("manage.ageBeforeDaysAcc", { days: String(t) });
}
function r2({
  label: t,
  caption: n,
  amount: a,
  ageDays: r,
  mode: i = "compact",
  layout: s = "row",
  mark: l,
  onPress: c,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const { isPressed: f, pressProps: b } = U({ onPress: () => c?.(), disabled: !1 });
  return s === "sentence" ? /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      className: ["mds-balance-row", "mds-balance-row--sentence", f ? "mds-balance-row--pressed" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...g,
      ...b,
      children: /* @__PURE__ */ d("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        t,
        ": ",
        /* @__PURE__ */ e(de, { value: a }),
        " ",
        r !== void 0 ? Hc(r) : ""
      ] })
    }
  ) : /* @__PURE__ */ d(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      className: [
        "mds-balance-row",
        s === "row" && l !== void 0 ? "mds-balance-row--with-mark" : "",
        f ? "mds-balance-row--pressed" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...g,
      ...b,
      children: [
        s === "row" && l !== void 0 ? /* @__PURE__ */ e(xe, { value: l }) : null,
        /* @__PURE__ */ d("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-balance-row-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ d("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            n,
            n && r !== void 0 ? " · " : "",
            r !== void 0 ? Mc(r) : ""
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(de, { value: a, size: i === "detailed" ? "lg" : "md" }) })
      ]
    }
  );
}
const i2 = ["row", "sentence", "hidden"];
function s2({
  title: t,
  note: n,
  sentence: a,
  lines: r,
  expandable: i = "none",
  expanded: s,
  onToggle: l,
  onNavigate: c,
  children: m,
  state: h = "idle",
  className: p,
  id: u,
  style: g,
  ref: f,
  ...b
}) {
  const [k, y] = C(!1), w = s ?? k, x = i === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": w,
    "aria-label": [t, a.map(jc).join("")].filter(Boolean).join(o("manage.arrowSr")),
    onClick: () => {
      l?.(), y((v) => !v);
    }
  } : i === "navigate" ? {
    role: "link",
    tabIndex: 0,
    "aria-label": t,
    onClick: c
  } : {};
  return /* @__PURE__ */ e(
    "div",
    {
      ref: f,
      id: u,
      style: g,
      className: ["mds-insight-card-wrap", p].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...x,
      ...b,
      children: /* @__PURE__ */ d(
        Ne,
        {
          className: [
            "mds-insight-card",
            `mds-insight-card--${i}`,
            i !== "none" ? "mds-surface--pressable" : ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ d("span", { className: "mds-insight-card-head", children: [
              /* @__PURE__ */ e("span", { className: "mds-insight-card-title mds-type-label", children: t }),
              i === "inline" ? /* @__PURE__ */ e(
                "span",
                {
                  className: ["mds-insight-card-indicator", w ? "mds-insight-card-indicator--open" : ""].filter(Boolean).join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(ot, { size: 20 })
                }
              ) : i === "navigate" ? /* @__PURE__ */ e("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ e(Xe, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ e("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ e("span", { className: "mds-insight-card-sentence mds-type-title-card", children: h === "loading" ? /* @__PURE__ */ d("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ e(F, { variant: "body" }),
              /* @__PURE__ */ e(F, { variant: "caption" })
            ] }) : a.map((v, S) => /* @__PURE__ */ e("span", { children: ea(v) }, S)) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-insight-card-lines", children: r.map((v, S) => /* @__PURE__ */ d("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${v.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              v.tone === "waiting" && v.icon ? /* @__PURE__ */ e("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: v.icon }) : null,
              v.parts.map((N, B) => /* @__PURE__ */ e("span", { children: typeof N == "string" ? N : ea(N) }, B))
            ] }, S)) }) : null,
            i === "inline" && w ? /* @__PURE__ */ e("span", { className: "mds-insight-card-content", children: m }) : null
          ]
        }
      )
    }
  );
}
function ea(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ d(ee, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(de, { value: t.money })
  ] });
}
function jc(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const o2 = ["plain", "expandable", "loading"];
function l2({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return n === "loading" ? /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-statement", "mds-statement--loading", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...l,
      children: /* @__PURE__ */ e(Ne, { children: /* @__PURE__ */ d("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "body" })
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
      ...l,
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
      ...l,
      children: t.map((c, m) => /* @__PURE__ */ e("div", { className: "mds-statement-section", role: "table", "aria-label": c.title, children: /* @__PURE__ */ d(Ne, { children: [
        c.title ? /* @__PURE__ */ e("span", { className: "mds-statement-title mds-type-title-card", children: c.title }) : null,
        c.rows.map((h, p) => /* @__PURE__ */ e(Tc, { row: h }, p))
      ] }) }, m))
    }
  );
}
function Tc({ row: t }) {
  if (t.mode === "note")
    return /* @__PURE__ */ e("span", { className: "mds-statement-note mds-type-caption", children: t.label });
  const n = t.mode === "total";
  return /* @__PURE__ */ d(
    "span",
    {
      className: [
        "mds-statement-row",
        `mds-statement-row--${t.mode}`,
        t.indent ? "mds-statement-row--indent" : ""
      ].filter(Boolean).join(" "),
      role: "row",
      children: [
        /* @__PURE__ */ d(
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
        /* @__PURE__ */ e("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: t.amount?.unknown ? /* @__PURE__ */ e("span", { className: "mds-statement-unknown mds-type-caption", children: o("manage.unknownBalance") }) : /* @__PURE__ */ e(de, { value: t.amount?.value ?? 0 }) })
      ]
    }
  );
}
const d2 = ["income", "loading", "empty"];
function Zc(t) {
  if (t.key !== "ArrowLeft" && t.key !== "ArrowRight") return;
  const n = t.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((l) => !l.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), i = t.key === "ArrowLeft" ? 1 : -1;
  a[(r + i + a.length) % a.length]?.focus(), t.preventDefault();
}
function Lc({ item: t, onPress: n }) {
  const { pressProps: a } = U({ disabled: t.disabled });
  return /* @__PURE__ */ d(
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
function ta({
  item: t,
  onPress: n,
  more: a,
  moreHref: r
}) {
  const { pressProps: i } = U({ disabled: t.disabled }), s = a ? r ? o("qa.all_categories_count", { count: a.count }) : o("qa.all_operations_count", { label: o("qa.all_operations"), count: a.count }) : t.fullLabel ?? t.label, l = [
    "mds-quick-actions-tile",
    t.featured ? "mds-quick-actions-tile--featured" : "",
    t.disabled ? "mds-quick-actions-tile--disabled" : "",
    a ? "mds-quick-actions-tile--more" : ""
  ].filter(Boolean).join(" "), c = /* @__PURE__ */ d(ee, { children: [
    t.icon ? /* @__PURE__ */ e("span", { className: "mds-quick-actions-tile-icon", "aria-hidden": "true", children: t.icon }) : null,
    /* @__PURE__ */ e("span", { className: "mds-quick-actions-tile-label mds-type-label-strong", children: a ? a.label : t.label })
  ] });
  return a && r ? /* @__PURE__ */ e(
    "a",
    {
      href: r,
      role: "link",
      className: l,
      "aria-label": s,
      children: c
    }
  ) : /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: l,
      "aria-label": s,
      disabled: t.disabled,
      onClick: t.disabled ? void 0 : () => n?.(t.value),
      ...i,
      children: c
    }
  );
}
function $c({
  items: t,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: i = 1,
  moreHref: s,
  onPress: l,
  className: c,
  id: m,
  style: h,
  ref: p
}) {
  const u = t.findIndex((M) => M.featured), g = u >= 0 ? [
    t[u],
    ...t.filter((M, P) => P !== u).map((M) => ({ ...M, featured: !1 }))
  ] : t, f = i === 2 ? 8 : a, b = g.length > f, k = b ? f - 1 : g.length, y = b ? g.slice(0, k) : g, [w, x] = C(!1), v = r ?? o("qa.more"), S = H(null), [N, B] = C(!1);
  De(() => {
    const M = S.current;
    if (!M || typeof ResizeObserver > "u") return;
    const P = 8, j = b ? y.length + 1 : y.length, _ = () => {
      const R = M.querySelector(".mds-quick-actions-grid-track"), D = M.querySelector(".mds-quick-actions-tile-label");
      if (!R) return;
      const z = R.parentElement?.clientWidth ?? R.clientWidth, T = 4.5 * parseFloat(getComputedStyle(D ?? R).fontSize), $ = (q) => (z - (q - 1) * P) / q;
      let Y;
      j <= 2 ? Y = !1 : Y = $(j) < T, B(Y);
    }, V = new ResizeObserver(_);
    V.observe(M);
    const E = M.querySelector(".mds-quick-actions-grid-track");
    return E && V.observe(E), window.addEventListener("resize", _), _(), () => {
      V.disconnect(), window.removeEventListener("resize", _);
    };
  }, [y.length, b]);
  const A = N ? 2 : y.length + (b ? 1 : 0);
  return /* @__PURE__ */ d(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (M) => {
        S.current = M, typeof p == "function" ? p(M) : p && typeof p == "object" && (p.current = M);
      },
      id: m,
      style: h,
      className: [
        "mds-quick-actions-grid",
        i === 2 ? "mds-quick-actions-grid--rows-2" : "",
        c
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ d(
          "div",
          {
            className: "mds-quick-actions-grid-track",
            role: "group",
            "aria-label": n,
            style: { gridTemplateColumns: `repeat(${A}, minmax(0, 1fr))` },
            children: [
              y.map((M) => /* @__PURE__ */ e(ta, { item: M, onPress: l }, M.value)),
              b ? /* @__PURE__ */ e(
                ta,
                {
                  item: { value: "__more", label: v, icon: null },
                  more: { count: g.length, label: v },
                  moreHref: s,
                  onPress: () => x(!0)
                }
              ) : null
            ]
          }
        ),
        w && !s ? /* @__PURE__ */ e(ke, { label: o("qa.all_operations"), size: "auto", onDismiss: () => x(!1), children: /* @__PURE__ */ e(Ec, { items: g, layout: "list", label: n, onPress: l }) }) : null
      ]
    }
  );
}
function Vc({
  items: t,
  groupName: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l
}) {
  const c = t[0], m = t[1], { pressProps: h } = U({ disabled: c.disabled }), p = H(null), [u, g] = C(!1);
  return X(() => {
    const f = p.current;
    if (!f || !m || typeof ResizeObserver > "u") return;
    const b = () => {
      const y = f.querySelector(".mds-quick-actions-pair-primary"), w = f.querySelector(".mds-quick-actions-pair-secondary");
      if (!y || !w) return;
      const v = y.offsetWidth >= f.clientWidth / 2 && y.offsetWidth + 8 + w.offsetWidth <= f.clientWidth + 1;
      g(!v);
    }, k = new ResizeObserver(b);
    return k.observe(f), b(), () => k.disconnect();
  }, [m, c.label]), /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: l,
      id: i,
      style: s,
      className: ["mds-quick-actions-pair", r].filter(Boolean).join(" "),
      children: /* @__PURE__ */ d(
        "div",
        {
          ref: p,
          className: ["mds-quick-actions-pair-row", u ? "mds-quick-actions-pair-row--wrapped" : ""].filter(Boolean).join(" "),
          role: "group",
          "aria-label": n,
          children: [
            /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                className: [
                  "mds-quick-actions-pair-primary",
                  c.disabled ? "mds-quick-actions-pair-primary--disabled" : ""
                ].filter(Boolean).join(" "),
                "aria-label": c.fullLabel ?? c.label,
                disabled: c.disabled,
                onClick: c.disabled ? void 0 : () => a?.(c.value),
                ...h,
                children: [
                  c.icon ? /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-primary-icon", "aria-hidden": "true", children: c.icon }) : null,
                  /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-primary-label mds-type-button", children: c.label })
                ]
              }
            ),
            m ? (
              /* ج.end (the union's measured row): the sm visual (44) rides a
                 48 touch zone — م3's own container rule (the lab-touch-row
                 pattern) — vertically centered with the primary (§3.4:
                 «بعرض محتواه، ولمس 48، ومتمركز رأسيًا مع الأساسي»). */
              /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-secondary-zone", children: /* @__PURE__ */ d(
                be,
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
function Ic({ item: t, onPress: n }) {
  const { pressProps: a } = U({ disabled: t.disabled });
  return /* @__PURE__ */ e("li", { role: "listitem", children: /* @__PURE__ */ d(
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
function Ec({
  items: t,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: i,
  rows: s = 1,
  moreHref: l,
  onPress: c,
  className: m,
  id: h,
  style: p,
  ref: u
}) {
  const g = H(null);
  if (!t || t.length === 0)
    return null;
  const f = a ?? o("s.quick_actions");
  return n === "grid" ? /* @__PURE__ */ e(
    $c,
    {
      items: t,
      groupName: f,
      maxVisible: r,
      moreLabel: i,
      rows: s,
      moreHref: l,
      onPress: c,
      className: m,
      id: h,
      style: p,
      ref: u
    }
  ) : n === "pair" ? /* @__PURE__ */ e(
    Vc,
    {
      items: t,
      groupName: f,
      onPress: c,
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
      children: /* @__PURE__ */ e(Ne, { label: f, children: /* @__PURE__ */ e("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": f, children: t.map((b) => /* @__PURE__ */ e(Ic, { item: b, onPress: c }, b.value)) }) })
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
          ref: g,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": f,
          "aria-orientation": "horizontal",
          onKeyDown: Zc,
          children: /* @__PURE__ */ e("div", { className: "mds-quick-actions-chips", children: t.map((b) => /* @__PURE__ */ e(Lc, { item: b, onPress: c }, b.value)) })
        }
      )
    }
  );
}
function Rc({
  item: t,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: i } = U({ disabled: a });
  return /* @__PURE__ */ d(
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
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 14, weight: "bold" }) }),
        t.icon ? /* @__PURE__ */ e("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: t.icon }) : null,
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-label", children: t.label })
      ]
    }
  );
}
function c2({
  label: t,
  items: n,
  value: a = null,
  onChange: r,
  disabled: i = !1,
  error: s,
  className: l,
  id: c,
  style: m,
  ref: h
}) {
  const p = H(null), u = (g) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(g.key)) return;
    const b = Array.from(
      (p.current ?? g.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((x) => !x.disabled);
    if (b.length === 0) return;
    const k = b.indexOf(document.activeElement), y = g.key === "ArrowLeft" || g.key === "ArrowDown" ? 1 : -1;
    b[(k + y + b.length) % b.length]?.focus(), g.preventDefault();
  };
  return /* @__PURE__ */ d(
    "div",
    {
      ref: h,
      id: c,
      style: m,
      className: ["mds-choice-grid", l].filter(Boolean).join(" "),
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
            children: /* @__PURE__ */ e("div", { className: "mds-choice-grid-cells", children: n.map((g) => /* @__PURE__ */ e(
              Rc,
              {
                item: g,
                selected: a === g.value,
                disabled: i || g.disabled === !0,
                onSelect: r
              },
              g.value
            )) })
          }
        ),
        s ? /* @__PURE__ */ d("div", { className: "mds-choice-grid-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null
      ]
    }
  );
}
function _c(t) {
  return t.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function Fa(t, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let s = 0; s < t.length; s++) {
    const l = t[s];
    if (/[\u064B-\u0650\u0670]/.test(l)) continue;
    const c = l.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const m of c)
      r += m, a.push(s);
  }
  const i = r.indexOf(_c(n));
  return i >= 0 ? a[i] ?? -1 : -1;
}
function Dc({
  suggestion: t,
  query: n,
  active: a,
  onPick: r,
  onHover: i
}) {
  const s = Fa(t.value, n);
  let l = t.value;
  return s > 0 ? l = /* @__PURE__ */ d(ee, { children: [
    /* @__PURE__ */ e("span", { children: t.value.slice(0, s) }),
    /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value.slice(s) })
  ] }) : s === 0 && (l = /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value })), /* @__PURE__ */ d(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": a,
      className: [
        "mds-name-field-row",
        a ? "mds-name-field-row--active" : ""
      ].join(" "),
      onMouseDown: (c) => c.preventDefault(),
      onMouseEnter: i,
      onClick: r,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-name-field-row-value mds-type-body", children: l }),
        t.caption ? /* @__PURE__ */ e("span", { className: "mds-name-field-row-caption", children: t.caption }) : null
      ]
    }
  );
}
const Fc = 5;
function m2({
  label: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: i,
  suggestions: s = [],
  onSelect: l,
  className: c,
  id: m,
  style: h,
  ref: p
}) {
  const u = Je(), g = H(null), [f, b] = C(!1), [k, y] = C(0), [w, x] = C(!1), v = f && !i && !r && !w, N = (n ? s.filter((P) => Fa(P.value, n) >= 0) : s).slice(0, Fc), B = v && N.length > 0, A = (P) => {
    a(P.value), l?.(P.value), x(!0), g.current?.focus();
  }, M = (P) => {
    B && (P.key === "ArrowDown" || P.key === "ArrowLeft" ? (y((j) => (j + 1) % N.length), P.preventDefault()) : P.key === "ArrowUp" || P.key === "ArrowRight" ? (y((j) => (j - 1 + N.length) % N.length), P.preventDefault()) : P.key === "Enter" && (A(N[k] ?? N[0]), P.preventDefault()));
  };
  return /* @__PURE__ */ d(
    "div",
    {
      "data-ds-check": "name-field",
      ref: p,
      id: m,
      style: h,
      className: [
        "mds-name-field",
        i ? "mds-name-field--error" : "",
        c ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e("div", { className: "mds-name-field-label", children: t }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: g,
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
            onFocus: () => b(!0),
            onBlur: () => b(!1),
            onKeyDown: M
          }
        ),
        i ? /* @__PURE__ */ d("div", { className: "mds-name-field-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        B ? /* @__PURE__ */ d("div", { className: "mds-name-field-list", id: u, role: "listbox", "aria-label": t, children: [
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: o("sr.suggestions", { n: N.length }) }),
          N.map((P, j) => /* @__PURE__ */ e(
            Dc,
            {
              suggestion: P,
              query: n,
              active: j === k,
              onPick: () => A(P),
              onHover: () => y(j)
            },
            P.value
          ))
        ] }) : null
      ]
    }
  );
}
function na(t) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!n) return;
  const [, a, r, i] = n, s = Number.parseInt(a, 10), l = Number.parseInt(r, 10), c = Number.parseInt(i, 10);
  if (!(!Number.isFinite(s) || !Number.isFinite(l) || !Number.isFinite(c)))
    return { year: s, month: l, day: c };
}
function u2({
  value: t,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: i = !1,
  error: s,
  className: l,
  id: c,
  style: m,
  ref: h
}) {
  const [p, u] = C(!1);
  if (r)
    return null;
  const g = t === n, f = na(t), b = g ? o("t.date_today") : o("t.date_value", { date: f ? ye(f) : t }), k = f ? ye(f) : t, y = (() => {
    const v = na(n);
    return v ? ye(v) : n;
  })(), w = f ? o(`sr.month.${f.month}`) : "", x = f ? `${f.day} ${w} ${f.year}` : t;
  return /* @__PURE__ */ d(
    "div",
    {
      "data-ds-check": "date-line",
      ref: h,
      id: c,
      style: m,
      className: [
        "mds-date-line",
        s ? "mds-date-line--error" : "",
        l ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", i ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": p,
            "aria-label": [b, x].filter(Boolean).join(o("sr.listSeparator")),
            disabled: i,
            onClick: () => !i && u((v) => !v),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(vn, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ e("span", { className: "mds-date-line-text", children: b }),
              /* @__PURE__ */ e(
                "span",
                {
                  className: ["mds-date-line-chevron", p ? "mds-date-line-chevron--open" : ""].join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(Rt, { size: 20, weight: "bold" })
                }
              )
            ]
          }
        ),
        s ? /* @__PURE__ */ d("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        p ? /* @__PURE__ */ e("div", { className: "mds-date-line-grid", children: /* @__PURE__ */ e(
          Ba,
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
function Bt(t) {
  t.stopPropagation();
}
function h2({
  label: t,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: i,
  onEdit: s,
  locked: l = !1,
  onLockedPress: c,
  error: m,
  className: h,
  id: p,
  style: u,
  ref: g
}) {
  const { pressProps: f } = U({
    disabled: l ? !c : !s,
    onPress: l ? c : s
  }), b = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ d(
    "div",
    {
      "data-ds-check": "line-item-row",
      ref: g,
      id: p,
      style: u,
      className: [
        "mds-line-item-row",
        l ? "mds-line-item-row--locked" : "",
        h ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ d("div", { className: "mds-line-item-row-main", ...f, children: [
          /* @__PURE__ */ d("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ e("span", { className: "mds-line-item-row-label", children: t }),
            !l && s ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-edit", onPointerDown: Bt, onClick: Bt, children: /* @__PURE__ */ e(
              we,
              {
                label: [o("manage.aEdit"), t].filter(Boolean).join(o("sr.listSeparator")),
                onPress: s,
                density: "large",
                children: /* @__PURE__ */ e(ni, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ d("div", { className: "mds-line-item-row-line2", children: [
            l ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [t, `${o("lineItem.quantity")} ${b}`, o("sr.read_only")].filter(Boolean).join(o("sr.listSeparator")) }) : /* @__PURE__ */ d("span", { className: "mds-line-item-row-editor", onPointerDown: Bt, onClick: Bt, children: [
              /* @__PURE__ */ e(
                wa,
                {
                  label: o("lineItem.quantity"),
                  value: n,
                  onChange: a
                }
              ),
              r ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-unit", children: r }) : null
            ] }),
            i && !l ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-caption", children: i }) : null
          ] })
        ] }),
        m ? /* @__PURE__ */ d("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: m })
        ] }) : null
      ]
    }
  );
}
function p2({
  label: t,
  caption: n,
  amount: a,
  choices: r,
  value: i = null,
  resultLabel: s,
  onChoose: l,
  onReopen: c,
  saveState: m = "idle",
  className: h,
  id: p,
  style: u,
  ref: g
}) {
  const { pressProps: f } = U({}), b = i !== null, k = m === "sending";
  return /* @__PURE__ */ e(
    "div",
    {
      ref: g,
      id: p,
      style: u,
      className: ["mds-review-card", h ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e("div", { className: "mds-surface mds-review-card-surface", role: "group", "aria-label": t, children: b ? /* @__PURE__ */ d(
        "div",
        {
          className: [
            "mds-review-card-collapsed",
            c ? "mds-review-card-collapsed--pressable" : ""
          ].join(" "),
          role: c ? "button" : void 0,
          "aria-label": [t, s].filter(Boolean).join(o("sr.listSeparator")),
          "aria-disabled": !c || void 0,
          ...c ? f : {},
          onClick: c,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-label", children: t }),
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-result", children: s }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [t, s].filter(Boolean).join(o("sr.listSeparator")) })
          ]
        }
      ) : /* @__PURE__ */ d(ee, { children: [
        /* @__PURE__ */ d("div", { className: "mds-review-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-review-card-title", children: t }),
          a ? /* @__PURE__ */ e(de, { value: a.value, className: "mds-review-card-amount" }) : null
        ] }),
        n ? /* @__PURE__ */ e("div", { className: "mds-review-card-caption", children: n }) : null,
        /* @__PURE__ */ e("div", { className: "mds-review-card-buttons", role: "group", children: r.map((y) => {
          const w = k && y.value === i;
          return /* @__PURE__ */ e(
            be,
            {
              "data-ds-check": "review-card",
              variant: "secondary",
              size: "sm",
              "data-ds-exempt": "",
              className: "mds-review-card-button",
              loading: w || void 0,
              disabled: k || void 0,
              onPress: k ? void 0 : () => l?.(y.value),
              children: y.label
            },
            y.value
          );
        }) }),
        m === "failed" ? /* @__PURE__ */ d("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: o("manage.failedSave") })
        ] }) : null
      ] }) })
    }
  );
}
export {
  ze as ActionBar,
  W1 as ActionBarStates,
  Pm as ActivityLog,
  Bm as ActivityLogStates,
  e1 as AddIcon,
  $u as AgendaList,
  Vu as AgendaListStates,
  xa as AmountField,
  I1 as AmountFieldStates,
  Go as AmountKeypad,
  E1 as AmountKeypadStates,
  nn as AmountVisibilityProvider,
  Fo as AmountVisibilityToggle,
  M1 as AmountVisibilityToggleStates,
  Tr as AmountsHiddenIcon,
  Hr as AmountsShownIcon,
  B0 as AppointmentIcon,
  gc as AskAboutThis,
  Ih as AskAboutThisStates,
  Mh as AskAnswer,
  Hh as AskAnswerStates,
  tu as AskButton,
  nu as AskButtonStates,
  jh as AskComputedResult,
  Th as AskComputedResultStates,
  pc as AskContextChip,
  Nh as AskContextChipStates,
  $h as AskLimit,
  Vh as AskLimitStates,
  Zh as AskNavResult,
  Lh as AskNavResultStates,
  Ah as AskPanel,
  Sh as AskPanelStates,
  Et as AskSymbolIcon,
  fc as AskThinking,
  Ch as AskThinkingStates,
  Ph as AskUserMessage,
  Bh as AskUserMessageStates,
  n1 as AvailabilityIcon,
  ot as BackIcon,
  Ri as BackspaceIcon,
  r2 as BalanceRow,
  i2 as BalanceRowStates,
  be as Button,
  F1 as ButtonStates,
  vn as CalendarIcon,
  Ft as CameraIcon,
  b0 as CatAdsIcon,
  v0 as CatEquipmentIcon,
  p0 as CatGasIcon,
  u0 as CatMaterialsIcon,
  x0 as CatOtherIcon,
  f0 as CatRentIcon,
  k0 as CatToolsIcon,
  g0 as CatTransportIcon,
  h0 as CatUtilitiesIcon,
  S1 as CategoryBusinessIcon,
  p1 as CategoryCleaningIcon,
  u1 as CategoryConstructionIcon,
  A1 as CategoryContractingIcon,
  f1 as CategoryCosmeticsIcon,
  l1 as CategoryFoodIcon,
  k1 as CategoryIndustrialIcon,
  w1 as CategoryMaintenanceIcon,
  P1 as CategoryOtherIcon,
  o1 as CategoryPackagingIcon,
  h1 as CategoryPrintingIcon,
  d1 as CategoryProduceIcon,
  b1 as CategoryRestaurantIcon,
  x1 as CategorySalonIcon,
  v1 as CategoryStoreIcon,
  y1 as CategoryTechIcon,
  c1 as CategoryTextilesIcon,
  g1 as CategoryToolsIcon,
  N1 as CategoryTransportIcon,
  m1 as CategoryWoodIcon,
  _h as ChartBars,
  Dh as ChartBarsStates,
  Eh as ChartCard,
  Rh as ChartCardStates,
  Yh as ChartCompare,
  Gh as ChartCompareStates,
  T0 as ChartIcon,
  Oh as ChartLine,
  zh as ChartLineStates,
  Fh as ChartRanked,
  qh as ChartRankedStates,
  Wh as ChartStacked,
  Uh as ChartStackedStates,
  H1 as Checkbox,
  j1 as CheckboxStates,
  c2 as ChoiceGrid,
  Qe as ClearIcon,
  Dt as ClockIcon,
  gn as CloseIcon,
  wn as ConfirmSheet,
  mm as ConfirmSheetStates,
  Da as ContactBar,
  Uu as ContactBarStates,
  ou as ContextBar,
  lu as ContextBarStates,
  Sn as CopyIcon,
  kn as DangerIcon,
  Nm as DataTable,
  Am as DataTableStates,
  u2 as DateLine,
  G1 as DatePicker,
  X1 as DatePickerStates,
  Q1 as DateQuickChips,
  K1 as DateQuickChipsStates,
  Zu as DayTimeline,
  Lu as DayTimelineStates,
  Su as DebtCard,
  Pu as DebtCardStates,
  A0 as DebtIcon,
  Bu as DebtSummary,
  Cu as DebtSummaryStates,
  bh as DecisionCard,
  kh as DecisionCardStates,
  Ks as DeliveryIcon,
  _u as DeliveryRequestCard,
  Du as DeliveryRequestCardStates,
  N0 as DeltaDownIcon,
  w0 as DeltaUpIcon,
  Gc as DensityProvider,
  fd as Disclosure,
  Sm as DisclosureStates,
  mi as DraftIcon,
  vh as DriverApprovalCard,
  xh as DriverApprovalCardStates,
  Ju as DriverApprovalStatus,
  eh as DriverApprovalStatusStates,
  Jh as DriverCard,
  O0 as DriverIcon,
  Qu as DriverJobCard,
  Ku as DriverJobCardStates,
  tm as DurationPicker,
  nm as DurationPickerStates,
  ni as EditIcon,
  kt as EmptyState,
  am as EmptyStateStates,
  ga as EntityApprovedIcon,
  xe as EntityMark,
  rm as EntityMarkStates,
  vi as EntityPendingIcon,
  Nd as ErrorState,
  Tm as ErrorStatesStates,
  Yu as EvidenceSlot,
  Gu as EvidenceSlotStates,
  Rt as ExpandIcon,
  ws as FavoriteIcon,
  Ke as FieldErrorIcon,
  Z0 as FileIcon,
  Ia as FilterChips,
  qm as FilterChipsStates,
  G0 as FiltersIcon,
  Xe as ForwardIcon,
  Ai as FundBankIcon,
  wu as FundCard,
  Nu as FundCardStates,
  wi as FundCashIcon,
  dm as FundPicker,
  cm as FundPickerStates,
  Pi as FundWalletIcon,
  ah as Gallery,
  rh as GalleryStates,
  Va as GoogleSignInSlot,
  Vm as GoogleSignInSlotStates,
  Dm as GuestShell,
  Fm as GuestShellStates,
  _0 as HelpIcon,
  Um as HeroSurface,
  Ym as HeroSurfaceStates,
  ka as HistoryIcon,
  we as IconButton,
  D1 as IconButtonStates,
  fa as InfoIcon,
  $a as InlineBanner,
  jm as InlineBannerStates,
  s2 as InsightCard,
  o2 as InsightCardStates,
  i1 as InstallIcon,
  zu as IssueProposalCard,
  Wu as IssueProposalCardStates,
  Ti as JobFailedIcon,
  ac as JobTrack,
  Ou as JobTrackStates,
  md as KeyValueList,
  wm as KeyValueListStates,
  or as LONG_PRESS_MS,
  Qc as LayersProvider,
  n2 as LedgerRow,
  a2 as LedgerRowStates,
  h2 as LineItemRow,
  bs as LinkIcon,
  Mm as LinkedObjects,
  Hm as LinkedObjectsStates,
  th as ListingCard,
  nh as ListingCardStates,
  So as ListingDraftIcon,
  mh as ListingEditor,
  uh as ListingEditorStates,
  Io as ListingHiddenIcon,
  Bo as ListingInReviewIcon,
  $o as ListingNeedsAvailabilityIcon,
  Mo as ListingNeedsEditsIcon,
  Do as ListingPausedAdminIcon,
  Ro as ListingPausedIcon,
  Zo as ListingPublishedIcon,
  jo as ListingRejectedIcon,
  hh as ListingStatusBadge,
  ph as ListingStatusBadgeStates,
  W0 as ListingsIcon,
  Xn as LocationSlot,
  Xu as LocationSlotStates,
  Im as LockedDetails,
  Em as LockedDetailsStates,
  Ht as LockedIcon,
  ss as MapPinIcon,
  q0 as MenuIcon,
  Zd as Metric,
  Ld as MetricSmall,
  Km as MetricSmallStates,
  Qm as MetricStates,
  ba as MicIcon,
  t1 as MinOrderIcon,
  Fi as MinusIcon,
  de as Money,
  C1 as MoneyStates,
  Ba as MonthGrid,
  z1 as MonthGridStates,
  Ma as MonthSheet,
  _t as MoreIcon,
  Ki as MovementInIcon,
  es as MovementOutIcon,
  ku as MovementRow,
  vu as MovementRowStates,
  R1 as MovementTypeControl,
  _1 as MovementTypeControlStates,
  m2 as NameField,
  Sr as NavDeliveryIcon,
  i0 as NavFinanceIcon,
  o0 as NavMarketIcon,
  s0 as NavOrdersIcon,
  r0 as NavTodayIcon,
  e2 as NextActionCard,
  L0 as NoteIcon,
  Rm as NotificationCenter,
  _m as NotificationCenterStates,
  au as NotificationsButton,
  ru as NotificationsButtonStates,
  Cr as NotificationsIcon,
  Gm as ObjectCard,
  Xm as ObjectCardStates,
  Ge as ObjectRow,
  im as ObjectRowStates,
  Lm as ObjectSheet,
  $m as ObjectSheetStates,
  pa as OfflineIcon,
  d0 as OpCollectPayIcon,
  c0 as OpExpenseIcon,
  m0 as OpOwnerIcon,
  l0 as OpSaleIcon,
  Mu as OrderCard,
  Hu as OrderCardStates,
  P0 as OrderIcon,
  Xh as OrderRow,
  Qh as OrderRowStates,
  uu as PageHeader,
  hu as PageHeaderStates,
  om as PartyPicker,
  lm as PartyPickerStates,
  V0 as PauseIcon,
  r1 as PaymentIcon,
  Gd as PaymentProgress,
  Au as PaymentProgressStates,
  fl as PeriodSwitcher,
  Y1 as PeriodSwitcherStates,
  Ad as PermissionNotice,
  Zm as PermissionNoticeStates,
  ns as PhoneIcon,
  hm as PhotoUploader,
  pm as PhotoUploaderStates,
  jt as PlusIcon,
  xm as PriceTierBuilder,
  ym as PriceTierBuilderStates,
  C0 as PriceTierIcon,
  ih as PriceTierTable,
  sh as PriceTierTableStates,
  U0 as ProfileIcon,
  Rs as ProhibitIcon,
  iu as ProjectSwitcher,
  su as ProjectSwitcherStates,
  wa as QuantityStepper,
  O1 as QuantityStepperStates,
  Ec as QuickActions,
  Fu as QuoteCard,
  qu as QuoteCardStates,
  S0 as QuoteIcon,
  B1 as RTL_FLIP_ICONS,
  T1 as Radio,
  Z1 as RadioStates,
  on as RatingIcon,
  Kh as RatingStars,
  K0 as RecentSearchIcon,
  H0 as ReportIcon,
  yh as ReportItem,
  wh as ReportItemStates,
  dh as ReportSheet,
  ch as ReportSheetStates,
  ha as RetryIcon,
  p2 as ReviewCard,
  M0 as ReviewIcon,
  fh as ReviewQueueItem,
  gh as ReviewQueueItemStates,
  Ps as RouteIcon,
  Nc as RouteLine,
  Q0 as SafetyIcon,
  Pn as SaveIcon,
  pu as SaveState,
  fu as SaveStateStates,
  va as SearchField,
  $1 as SearchFieldStates,
  ca as SearchIcon,
  La as Section,
  Cm as SectionStates,
  Ot as SegmentedControl,
  U1 as SegmentedControlStates,
  Te as SelectedIcon,
  ls as SendIcon,
  a1 as ServiceAreaIcon,
  R0 as SettingsAccountIcon,
  E0 as SettingsAppIcon,
  I0 as SettingsProjectIcon,
  Y0 as ShareIcon,
  ke as Sheet,
  q1 as SheetStates,
  Jm as SidePanel,
  eu as SidePanelStates,
  D0 as SignOutIcon,
  F as Skeleton,
  sm as SkeletonStates,
  gm as SlideToConfirm,
  bm as SlideToConfirmStates,
  $0 as SlidersIcon,
  Iu as SlotPicker,
  Eu as SlotPickerStates,
  X0 as SortIcon,
  l2 as Statement,
  d2 as StatementStates,
  ve as StatusBadge,
  um as StatusBadgeStates,
  y0 as StatusScheduledIcon,
  tc as StatusTrack,
  Ru as StatusTrackStates,
  Yi as StopIcon,
  t2 as SuggestionWell,
  oh as SupplierHeader,
  lh as SupplierHeaderStates,
  Ne as Surface,
  km as SurfaceStates,
  cu as TabBar,
  mu as TabBarStates,
  du as TabBarTab,
  j0 as TableIcon,
  z0 as TasksIcon,
  gt as TextArea,
  V1 as TextAreaStates,
  pt as TextField,
  vm as TextFieldStates,
  zm as Tile,
  Wm as TileStates,
  J1 as TimePicker,
  em as TimePickerStates,
  gu as Toast,
  bu as ToastStates,
  qo as Toggle,
  L1 as ToggleStates,
  ma as ToneDoneIcon,
  di as ToneInfoIcon,
  bn as ToneProblemIcon,
  ua as ToneWaitingIcon,
  Ci as TransferIcon,
  xu as TransferRow,
  yu as TransferRowStates,
  Xi as TrashIcon,
  J0 as VerifiedIcon,
  F0 as ViewListIcon,
  s1 as ViewsIcon,
  td as VoiceInput,
  fm as VoiceInputStates,
  ju as WeekStrip,
  Tu as WeekStripStates,
  ft as Well,
  Om as WellStates,
  rs as WhatsappIcon,
  us as ZoomInIcon,
  ps as ZoomOutIcon,
  Mc as ageWords,
  Qa as ar,
  Xa as arBase,
  il as currentPeriod,
  _e as dateKey,
  yn as daysInMonth,
  Pe as epochDays,
  ye as formatDateParts,
  dn as formatDuration,
  a0 as formatManageAge,
  An as formatManageDate,
  t0 as formatManageMoney,
  n0 as formatManagePeriod,
  Be as formatMoney,
  Sa as formatPeriod,
  nr as formatTime12,
  Ha as formatTimeValue,
  tt as fromEpochDays,
  ge as getMoneyTexts,
  Ze as getToken,
  sl as isSamePeriod,
  e0 as manageAgeText,
  wc as mapsHref,
  rl as monthEndOf,
  Aa as monthStartOf,
  Uo as normalizeAmount,
  qt as normalizePeriod,
  Jt as offersCountWord,
  Yc as overriddenText,
  Wc as overrideTexts,
  Oe as parseDateParts,
  Tt as periodEnd,
  hn as pluralAr,
  ia as pluralNouns,
  Uc as resetTextOverrides,
  bt as startOfToday,
  Mn as stepPeriod,
  o as t,
  Nt as toInternational,
  je as tokens,
  qe as useAmountVisibility,
  Xc as useCountUp,
  pn as useDensity,
  Jc as useOpenSheetCount,
  la as usePendingDelay,
  U as usePress,
  Kc as useSheetLayer,
  hr as useVisualViewport,
  Na as weekStartOf
};
