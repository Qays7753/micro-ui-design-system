import { jsx as e, jsxs as c, Fragment as ee } from "react/jsx-runtime";
import { useMemo as Ye, useContext as Vt, createContext as cn, useState as B, useRef as H, useCallback as me, useEffect as Y, useReducer as Fa, useId as Je, useLayoutEffect as De, isValidElement as ta, Fragment as na, Children as qa } from "react";
import { flushSync as Oa } from "react-dom";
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
const za = {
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
}, Wa = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, Ua = {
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
}, Ya = { ...Ua, ...za };
let It = {};
function Dc(t) {
  It = { ...t };
}
function Fc() {
  It = {};
}
function qc(t) {
  return It[t];
}
function o(t, n) {
  let a = It[t] ?? Ya[t].text;
  if (n)
    for (const [r, i] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(i));
  return a;
}
const aa = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function fe() {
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
const Ga = new Intl.PluralRules("ar");
function mn(t, n) {
  switch (Ga.select(t)) {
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
const Xa = "ص", Qa = "م";
function wn(t) {
  return `${t < 10 ? "0" : ""}${t}`;
}
function Ka(t) {
  return t instanceof Date ? { h: t.getHours(), m: t.getMinutes() } : t;
}
function Ja(t) {
  const { h: n, m: a } = Ka(t), r = n < 12 ? Xa : Qa, i = n % 12 === 0 ? 12 : n % 12;
  return `${wn(i)}:${wn(a)} ${r}`;
}
const Ot = "−", er = "+", ut = 3;
function tr(t) {
  const n = String(t).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), l = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, ut), m = BigInt(l) * 10n ** BigInt(ut) + BigInt(d || "0");
  return { negative: a, fils: m };
}
function nr(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function ar(t, n = "compact", a = !1) {
  const r = 10n ** BigInt(ut), i = t / r, s = t % r;
  let l = "";
  if (n === "detailed" || s !== 0n) {
    const d = s.toString().padStart(ut, "0");
    l = `.${n === "detailed" || !a ? d : d.replace(/0+$/, "")}`;
  }
  return { int: nr(i.toString()), frac: l };
}
function lt(t, n) {
  const a = 10n ** BigInt(ut), r = t / a, i = t % a;
  let s = `${r.toString()} ${n.dinar}`;
  return i !== 0n && (s += ` ${n.and}${i.toString()} ${n.fils}`), s;
}
function Ce(t, n) {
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
    const g = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", p = g ? `${g} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: g,
      display: p,
      aria: a.hidden
    };
  }
  const { negative: i, fils: s } = tr(t), l = ar(s, n.mode, n.trimZeros ?? !1), d = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = d ? "" : n.flow === "in" ? er : n.flow === "out" ? Ot : n.flow === "transfer" ? "" : i ? Ot : "", h = `${m}${l.int}${l.frac}`, f = d ? `${d} ${h} ${a.unit}` : `${h} ${a.unit}`;
  let u;
  return d ? u = `${d} ${lt(s, a)}` : n.flow === "in" ? u = `${a.inWord} ${lt(s, a)}` : n.flow === "out" ? u = `${a.outWord} ${lt(s, a)}` : m === Ot ? u = `${a.minus} ${lt(s, a)}` : u = lt(s, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: l.int,
    frac: l.frac,
    unit: a.unit,
    debtWord: d,
    display: f,
    aria: u
  };
}
const ra = cn({ hidden: !1 });
function ia({ children: t, hidden: n = !1 }) {
  const a = Ye(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ e(ra.Provider, { value: a, children: t });
}
function qe() {
  const { hidden: t } = Vt(ra);
  return { hidden: t, visible: !t };
}
const sa = cn({ density: "regular" });
function Oc({ children: t, density: n = "regular" }) {
  const a = Ye(() => ({ density: n }), [n]);
  return /* @__PURE__ */ e(sa.Provider, { value: a, children: t });
}
function un() {
  return Vt(sa);
}
const rr = 500, ir = Ze("motion.press-cancel-px");
function O(t = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = t, [i, s] = B(!1), l = H(null), d = H(null), m = H(!1), h = me(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), f = me(() => {
    h(), l.current = null, m.current = !1, s(!1);
  }, [h]), u = me(
    (b) => {
      if (!r && !(b.pointerType === "mouse" && b.button !== 0)) {
        if (b.pointerType !== "touch" && typeof b.currentTarget.setPointerCapture == "function")
          try {
            b.currentTarget.setPointerCapture(b.pointerId);
          } catch {
          }
        l.current = { x: b.clientX, y: b.clientY }, m.current = !1, s(!0), a && (d.current = setTimeout(() => {
          m.current = !0, a();
        }, rr));
      }
    },
    [r, a]
  ), g = me(
    (b) => {
      if (!i || l.current === null) return;
      const k = b.clientX - l.current.x, y = b.clientY - l.current.y;
      Math.hypot(k, y) > ir && f();
    },
    [i, f]
  ), p = me(
    (b) => {
      if (!i) return;
      const k = m.current;
      f(), !k && !r && n?.();
    },
    [i, r, n, f]
  );
  return {
    isPressed: i,
    pressProps: {
      onPointerDown: u,
      onPointerMove: g,
      onPointerUp: p,
      onPointerCancel: f
    }
  };
}
const sr = 3, or = 10, lr = 150, dr = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : tn(window.visualViewport);
function tn(t) {
  const n = t.height, a = t.offsetTop;
  let r = Math.max(0, window.innerHeight - n - a);
  return (r >= window.innerHeight || r >= n) && (r = 0), { height: n, offsetTop: a, scale: t.scale, keyboardHeight: r };
}
function cr() {
  const [t, n] = B(dr);
  return Y(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(tn(a));
    let i = 0, s = 0, l = 0, d = null, m = null;
    const h = () => {
      const f = tn(a);
      (!m || f.height !== m.height || f.offsetTop !== m.offsetTop || f.keyboardHeight !== m.keyboardHeight || f.scale !== m.scale) && (m = f, n(f));
      const u = `${f.height}|${f.offsetTop}|${f.keyboardHeight}`;
      s = u === d ? s + 1 : 0, d = u, l += 1;
      const g = window.innerHeight === f.height + f.offsetTop;
      !(f.keyboardHeight > 0 ? s >= or : g && s >= sr) && l < lr && (i = requestAnimationFrame(h));
    };
    return i = requestAnimationFrame(h), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      cancelAnimationFrame(i), a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), t;
}
function oa(t) {
  const [n, a] = B(!1);
  return Y(() => {
    if (!t) return;
    const r = window.setTimeout(() => a(!0), je.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [t]), t && n;
}
function mr(t) {
  return 1 - Math.pow(1 - t, 3);
}
function ur() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function zc(t, n, a) {
  const [r, i] = B(() => a ? t : n), s = H(0), l = ur();
  return Y(() => {
    if (l || !a || t === n) {
      const u = requestAnimationFrame(() => i(n));
      return () => cancelAnimationFrame(u);
    }
    const m = performance.now(), h = je.motion.count.ms, f = (u) => {
      const g = Math.min(1, (u - m) / h);
      i(t + (n - t) * mr(g)), g < 1 && (s.current = requestAnimationFrame(f));
    };
    return s.current = requestAnimationFrame(f), () => cancelAnimationFrame(s.current);
  }, [a, t, n, l]), Y(() => () => cancelAnimationFrame(s.current), []), a && !l && t !== n && r !== n ? r : n;
}
const hn = cn({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function hr(t, n) {
  switch (n.type) {
    case "register":
      return t.includes(n.id) ? t : [...t, n.id];
    case "unregister":
      return t.includes(n.id) ? t.filter((a) => a !== n.id) : t;
    default:
      return t;
  }
}
function Wc({ children: t }) {
  const [n, a] = Fa(hr, []), r = me((l) => a({ type: "register", id: l }), []), i = me((l) => a({ type: "unregister", id: l }), []), s = Ye(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: i }),
    [n, r, i]
  );
  return /* @__PURE__ */ e(hn.Provider, { value: s, children: t });
}
function Uc() {
  const { sheetIds: t, registerSheet: n, unregisterSheet: a } = Vt(hn), r = Je();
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
function Yc() {
  const { sheetIds: t } = Vt(hn);
  return t.length;
}
function Gc(t) {
  return o(t.key, t.vars);
}
const la = "−", pr = "–";
function fr(t) {
  const n = String(t).trim(), a = n.startsWith("-") || n.startsWith(la), r = a ? n.slice(1) : n, [i = "0", s = ""] = r.split("."), l = i.replace(/[^0-9]/g, "") || "0", d = (s + "000").slice(0, 3), m = BigInt(l) * 10n ** 3n + BigInt(d || "0");
  return { negative: a, thousandths: m };
}
function gr(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Xc(t, n = "compact") {
  const { negative: a, thousandths: r } = fr(t), i = r / 1000n, s = r % 1000n, l = gr(i.toString());
  let d;
  return n === "detailed" ? d = `.${s.toString().padStart(3, "0")}` : d = s === 0n ? "" : `.${s.toString().padStart(3, "0")}`, `${a ? la : ""}${l}${d}`;
}
function nn(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), i = Number(n[3]);
  if (!(r < 1 || r > 12 || i < 1 || i > 31))
    return { year: a, month: r, day: i };
}
const an = (t) => t < 10 ? `0${t}` : String(t);
function Nn(t) {
  const n = nn(t);
  return n ? `${an(n.day)}/${an(n.month)}/${n.year}` : t;
}
function Qc(t) {
  const n = Nn(t.start);
  switch (t.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${pr} ${Nn(t.end ?? t.start)}`;
    case "month": {
      const a = nn(t.start);
      return a ? `${an(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = nn(t.start);
      return a ? String(a.year) : n;
    }
  }
}
function Kc(t) {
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
const br = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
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
      children: br
    }
  );
}
const kr = {
  regular: /* @__PURE__ */ e("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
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
      children: kr[n]
    }
  );
}
const vr = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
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
      children: vr[n]
    }
  );
}
const xr = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function t0({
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
const yr = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function wr({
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
      children: yr[n]
    }
  );
}
const Nr = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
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
      children: Nr[n]
    }
  );
}
const Ar = {
  regular: /* @__PURE__ */ e("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ar[n]
    }
  );
}
const Pr = {
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Br({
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
const Cr = {
  regular: /* @__PURE__ */ e("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Mr({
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
const Hr = {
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
      children: Hr[n]
    }
  );
}
const jr = {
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
      children: jr[n]
    }
  );
}
const Tr = {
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
      children: Tr[n]
    }
  );
}
const Zr = {
  regular: /* @__PURE__ */ e("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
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
      children: Zr[n]
    }
  );
}
const Lr = {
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
      children: Lr[n]
    }
  );
}
const $r = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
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
      children: $r[n]
    }
  );
}
const Vr = {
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
      children: Vr[n]
    }
  );
}
const Ir = {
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
      children: Ir[n]
    }
  );
}
const Er = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" })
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
      children: Er[n]
    }
  );
}
const Rr = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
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
      children: Rr[n]
    }
  );
}
const _r = {
  regular: /* @__PURE__ */ e("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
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
      children: _r[n]
    }
  );
}
const Dr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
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
      children: Dr[n]
    }
  );
}
const Fr = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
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
      children: Fr[n]
    }
  );
}
const qr = {
  regular: /* @__PURE__ */ e("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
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
      children: qr[n]
    }
  );
}
const Or = {
  regular: /* @__PURE__ */ e("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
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
      children: Or[n]
    }
  );
}
const zr = {
  regular: /* @__PURE__ */ e("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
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
      children: zr[n]
    }
  );
}
const Wr = {
  regular: /* @__PURE__ */ e("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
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
      children: Wr[n]
    }
  );
}
const Ur = {
  regular: /* @__PURE__ */ e("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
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
      children: Ur[n]
    }
  );
}
const Yr = {
  regular: /* @__PURE__ */ e("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      children: Yr[n]
    }
  );
}
const Gr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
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
      children: Gr[n]
    }
  );
}
const Xr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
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
      children: Xr[n]
    }
  );
}
const Qr = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function g0({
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
      children: Qr[n]
    }
  );
}
const Kr = {
  regular: /* @__PURE__ */ e("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function Jr({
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
      children: Kr[n]
    }
  );
}
const ei = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function b0({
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
const ti = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function k0({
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
      children: ti[n]
    }
  );
}
const ni = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function ca({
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
const ai = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function ri({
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
const ii = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function fn({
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
  bold: /* @__PURE__ */ e("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function oi({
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
const li = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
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
  regular: /* @__PURE__ */ e("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function ma({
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
      children: ci[n]
    }
  );
}
const mi = {
  regular: /* @__PURE__ */ e("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function ua({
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
      children: mi[n]
    }
  );
}
const ui = {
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
      children: ui[n]
    }
  );
}
const hi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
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
      children: hi[n]
    }
  );
}
const pi = {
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
      children: pi[n]
    }
  );
}
const fi = {
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function gi({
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
      children: fi[n]
    }
  );
}
const bi = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function ki({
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
const vi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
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
      children: vi[n]
    }
  );
}
const xi = {
  regular: /* @__PURE__ */ e("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: xi[n]
    }
  );
}
const wi = {
  regular: /* @__PURE__ */ e("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Ni({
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
const Ai = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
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
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Bi({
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
      children: Pi[n]
    }
  );
}
const Ci = {
  regular: /* @__PURE__ */ e("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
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
      children: Ci[n]
    }
  );
}
const Mi = {
  regular: /* @__PURE__ */ e("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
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
      children: Mi[n]
    }
  );
}
const Hi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function ji({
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
const Ti = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function y0({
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
      children: Ti[n]
    }
  );
}
const Zi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function w0({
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
  regular: /* @__PURE__ */ e("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function N0({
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
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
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
      children: $i[n]
    }
  );
}
const Vi = {
  regular: /* @__PURE__ */ e("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z" })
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
      children: Vi[n]
    }
  );
}
const Ii = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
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
      children: Ii[n]
    }
  );
}
const Ri = {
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
      children: Ri[n]
    }
  );
}
const _i = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Di({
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
const Fi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function bn({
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
      children: Fi[n]
    }
  );
}
const qi = {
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
      children: qi[n]
    }
  );
}
const Oi = {
  regular: /* @__PURE__ */ e("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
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
      children: Oi[n]
    }
  );
}
const zi = {
  regular: /* @__PURE__ */ e("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function pa({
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
  regular: /* @__PURE__ */ e("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Wi[n]
    }
  );
}
const Yi = {
  regular: /* @__PURE__ */ e("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function Gi({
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
      children: Yi[n]
    }
  );
}
const Xi = {
  regular: /* @__PURE__ */ e("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Qi({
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
      children: Xi[n]
    }
  );
}
const Ki = {
  regular: /* @__PURE__ */ e("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Ji({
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
      children: Ki[n]
    }
  );
}
const es = {
  regular: /* @__PURE__ */ e("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function ts({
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
      children: es[n]
    }
  );
}
const ns = {
  regular: /* @__PURE__ */ e("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function as({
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
      children: ns[n]
    }
  );
}
const rs = {
  regular: /* @__PURE__ */ e("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function is({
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
      children: rs[n]
    }
  );
}
const ss = {
  regular: /* @__PURE__ */ e("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: ss[n]
    }
  );
}
const ls = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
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
      children: ls[n]
    }
  );
}
const ds = {
  regular: /* @__PURE__ */ e("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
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
      children: ds[n]
    }
  );
}
const cs = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function ms({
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
const us = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function hs({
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
const ps = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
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
      children: ps[n]
    }
  );
}
const fs = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function gs({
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
      children: fs[n]
    }
  );
}
const bs = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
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
      children: bs[n]
    }
  );
}
const ks = {
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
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
      children: ks[n]
    }
  );
}
const vs = {
  bold: /* @__PURE__ */ e("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function j0({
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
      children: vs[n]
    }
  );
}
const xs = {
  regular: /* @__PURE__ */ e("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function ys({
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
      children: xs[n]
    }
  );
}
const ws = {
  fill: /* @__PURE__ */ e("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ e("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ e("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function rn({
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
      children: ws[n]
    }
  );
}
const Ns = {
  regular: /* @__PURE__ */ e("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function An({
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
  bold: /* @__PURE__ */ e("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function Ss({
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
      children: As[n]
    }
  );
}
const Ps = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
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
      children: Ps[n]
    }
  );
}
const Bs = {
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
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
      children: Bs[n]
    }
  );
}
const Cs = {
  regular: /* @__PURE__ */ e("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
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
      children: Cs[n]
    }
  );
}
const Ms = {
  regular: /* @__PURE__ */ e("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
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
      children: Ms[n]
    }
  );
}
const Hs = {
  regular: /* @__PURE__ */ e("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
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
      children: Hs[n]
    }
  );
}
const js = {
  regular: /* @__PURE__ */ e("path", { d: "M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z" })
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
      children: js[n]
    }
  );
}
const Ts = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" })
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
      children: Ts[n]
    }
  );
}
const Zs = {
  regular: /* @__PURE__ */ e("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z" })
};
function fa({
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
  regular: /* @__PURE__ */ e("path", { d: "M128,152a12,12,0,1,1,12-12A12,12,0,0,1,128,152Zm104-24A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128ZM40,128v.33a135.93,135.93,0,0,1,176,0V128a88,88,0,0,0-176,0Zm67.5,85.58L90.45,168H49.63A88.35,88.35,0,0,0,107.5,213.58ZM128,216c.83,0,1.66,0,2.49,0l20.07-53.57a16.07,16.07,0,0,1,15-10.39h47.12c.38-1.31.72-2.64,1-4a120,120,0,0,0-171.4,0c.31,1.34.65,2.67,1,4H90.45a16.08,16.08,0,0,1,15,10.4l20,53.56C126.31,216,127.15,216,128,216Zm78.37-48H165.55l-17.09,45.59A88.34,88.34,0,0,0,206.37,168Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM49.63,168H90.45l17,45.58A88.35,88.35,0,0,1,49.63,168ZM128,156a16,16,0,1,1,16-16A16,16,0,0,1,128,156Zm20.46,57.59L165.55,168h40.82A88.34,88.34,0,0,1,148.46,213.59ZM128,96a136.38,136.38,0,0,0-88,32.33V128a88,88,0,0,1,176,0v.33A136.38,136.38,0,0,0,128,96Z" })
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
      children: Ls[n]
    }
  );
}
const $s = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: $s[n]
    }
  );
}
const Vs = {
  regular: /* @__PURE__ */ e("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z" })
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
      children: Vs[n]
    }
  );
}
const Is = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm88,104a87.56,87.56,0,0,1-20.41,56.28L71.72,60.4A88,88,0,0,1,216,128ZM40,128A87.56,87.56,0,0,1,60.41,71.72L184.28,195.6A88,88,0,0,1,40,128Z" })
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
      children: Is[n]
    }
  );
}
const Es = {
  regular: /* @__PURE__ */ e("path", { d: "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z" })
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
      children: Es[n]
    }
  );
}
const Rs = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" })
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
      children: Rs[n]
    }
  );
}
const _s = {
  regular: /* @__PURE__ */ e("path", { d: "M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: _s[n]
    }
  );
}
const Ds = {
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function W0({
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
      children: Ds[n]
    }
  );
}
const Fs = {
  regular: /* @__PURE__ */ e("path", { d: "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z" })
};
function U0({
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
      children: Fs[n]
    }
  );
}
const qs = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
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
      children: qs[n]
    }
  );
}
const Os = {
  regular: /* @__PURE__ */ e("path", { d: "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z" })
};
function G0({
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
const zs = {
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function X0({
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
      children: zs[n]
    }
  );
}
const Ws = {
  fill: /* @__PURE__ */ e("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Q0({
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
      children: Ws[n]
    }
  );
}
const Us = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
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
      children: Us[n]
    }
  );
}
const Ys = {
  regular: /* @__PURE__ */ e("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function J0({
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
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" })
};
function e1({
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
      children: Gs[n]
    }
  );
}
const Xs = {
  regular: /* @__PURE__ */ e("path", { d: "M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z" })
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
      children: Xs[n]
    }
  );
}
const Qs = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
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
      children: Qs[n]
    }
  );
}
const Ks = {
  regular: /* @__PURE__ */ e("path", { d: "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z" })
};
function a1({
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
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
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
      children: Js[n]
    }
  );
}
const eo = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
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
      children: eo[n]
    }
  );
}
const to = {
  regular: /* @__PURE__ */ e("path", { d: "M136,120v56a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm36.84-.8-5.6,56A8,8,0,0,0,174.4,184a7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.95-7.2l5.6-56a8,8,0,0,0-15.92-1.6Zm-89.68,0a8,8,0,0,0-15.92,1.6l5.6,56a8,8,0,0,0,8,7.2,7.32,7.32,0,0,0,.81,0,8,8,0,0,0,7.16-8.76ZM239.93,89.06,224.86,202.12A16.06,16.06,0,0,1,209,216H47a16.06,16.06,0,0,1-15.86-13.88L16.07,89.06A8,8,0,0,1,24,80H68.37L122,18.73a8,8,0,0,1,12,0L187.63,80H232a8,8,0,0,1,7.93,9.06ZM89.63,80h76.74L128,36.15ZM222.86,96H33.14L47,200H209Z" })
};
function s1({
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
  regular: /* @__PURE__ */ e("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" })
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
      children: no[n]
    }
  );
}
const ao = {
  regular: /* @__PURE__ */ e("path", { d: "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z" })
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
      children: ao[n]
    }
  );
}
const ro = {
  regular: /* @__PURE__ */ e("path", { d: "M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z" })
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
      children: ro[n]
    }
  );
}
const io = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM88,144V112h80v32Zm-48,0V112H72v32Zm144-32h32v32H184Zm32-16H136V64h80ZM120,64V96H40V64ZM40,160h80v32H40Zm96,32V160h80v32Z" })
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
      children: io[n]
    }
  );
}
const so = {
  regular: /* @__PURE__ */ e("path", { d: "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z" })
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
      children: so[n]
    }
  );
}
const oo = {
  regular: /* @__PURE__ */ e("path", { d: "M235.5,216.81c-22.56-11-35.5-34.58-35.5-64.8V134.73a15.94,15.94,0,0,0-10.09-14.87L165,110a8,8,0,0,1-4.48-10.34l21.32-53a28,28,0,0,0-16.1-37,28.14,28.14,0,0,0-35.82,16,.61.61,0,0,0,0,.12L108.9,79a8,8,0,0,1-10.37,4.49L73.11,73.14A15.89,15.89,0,0,0,55.74,76.8C34.68,98.45,24,123.75,24,152a111.45,111.45,0,0,0,31.18,77.53A8,8,0,0,0,61,232H232a8,8,0,0,0,3.5-15.19ZM67.14,88l25.41,10.3a24,24,0,0,0,31.23-13.45l21-53c2.56-6.11,9.47-9.27,15.43-7a12,12,0,0,1,6.88,15.92L145.69,93.76a24,24,0,0,0,13.43,31.14L184,134.73V152c0,.33,0,.66,0,1L55.77,101.71A108.84,108.84,0,0,1,67.14,88Zm48,128a87.53,87.53,0,0,1-24.34-42,8,8,0,0,0-15.49,4,105.16,105.16,0,0,0,18.36,38H64.44A95.54,95.54,0,0,1,40,152a85.9,85.9,0,0,1,7.73-36.29l137.8,55.12c3,18,10.56,33.48,21.89,45.16Z" })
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
      children: oo[n]
    }
  );
}
const lo = {
  regular: /* @__PURE__ */ e("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" })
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
      children: lo[n]
    }
  );
}
const co = {
  regular: /* @__PURE__ */ e("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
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
      children: co[n]
    }
  );
}
const mo = {
  regular: /* @__PURE__ */ e("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" })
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
      children: mo[n]
    }
  );
}
const uo = {
  regular: /* @__PURE__ */ e("path", { d: "M240,104H227.31L192,68.69A15.86,15.86,0,0,0,180.69,64H140V40h24a8,8,0,0,0,0-16H100a8,8,0,0,0,0,16h24V64H64A16,16,0,0,0,48,80v52H24V108a8,8,0,0,0-16,0v64a8,8,0,0,0,16,0V148H48v20.69A15.86,15.86,0,0,0,52.69,180L92,219.31A15.86,15.86,0,0,0,103.31,224h77.38A15.86,15.86,0,0,0,192,219.31L227.31,184H240a16,16,0,0,0,16-16V120A16,16,0,0,0,240,104Zm0,64H224a8,8,0,0,0-5.66,2.34L180.69,208H103.31L64,168.69V80H180.69l37.65,37.66A8,8,0,0,0,224,120h16Z" })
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
      children: uo[n]
    }
  );
}
const ho = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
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
      children: ho[n]
    }
  );
}
const po = {
  regular: /* @__PURE__ */ e("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z" })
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
      children: po[n]
    }
  );
}
const fo = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z" })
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
      children: fo[n]
    }
  );
}
const go = {
  regular: /* @__PURE__ */ e("path", { d: "M224,64H176V56a24,24,0,0,0-24-24H104A24,24,0,0,0,80,56v8H32A16,16,0,0,0,16,80V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V80A16,16,0,0,0,224,64ZM96,56a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM224,80v32H192v-8a8,8,0,0,0-16,0v8H80v-8a8,8,0,0,0-16,0v8H32V80Zm0,112H32V128H64v8a8,8,0,0,0,16,0v-8h96v8a8,8,0,0,0,16,0v-8h32v64Z" })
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
      children: go[n]
    }
  );
}
const bo = {
  regular: /* @__PURE__ */ e("path", { d: "M224,96.8V96a56.06,56.06,0,0,0-56-56h-8a16,16,0,0,0-16,16V176H128V72a8,8,0,0,0-8-8H16A16,16,0,0,0,0,80V184a32,32,0,0,0,56,21.13A32,32,0,0,0,111,192h82a32,32,0,0,0,63-8V136A40.07,40.07,0,0,0,224,96.8ZM160,56h8a40,40,0,0,1,40,40v8a8,8,0,0,0,8,8,24,24,0,0,1,24,24v20.31A31.71,31.71,0,0,0,224,152a32.06,32.06,0,0,0-31,24H160ZM112,80v96h-1a32,32,0,0,0-55-13.13,31.9,31.9,0,0,0-40-6.56V80ZM32,200a16,16,0,1,1,16-16A16,16,0,0,1,32,200Zm48,0a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm144,0a16,16,0,1,1,16-16A16,16,0,0,1,224,200Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: bo[n]
    }
  );
}
const ko = {
  regular: /* @__PURE__ */ e("path", { d: "M224,152V136a96.37,96.37,0,0,0-64-90.51V40a16,16,0,0,0-16-16H112A16,16,0,0,0,96,40v5.49A96.37,96.37,0,0,0,32,136v16a16,16,0,0,0-16,16v24a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V168A16,16,0,0,0,224,152Zm-16-16v16H160V62.67A80.36,80.36,0,0,1,208,136ZM144,40V152H112V40ZM48,136A80.36,80.36,0,0,1,96,62.67V152H48Zm176,56H32V168H224v24Z" })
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
      children: ko[n]
    }
  );
}
const vo = {
  regular: /* @__PURE__ */ e("path", { d: "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: vo[n]
    }
  );
}
const xo = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm12-88a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,128Zm-88,0a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z" })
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
      children: xo[n]
    }
  );
}
const yo = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function wo({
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
      children: yo[n]
    }
  );
}
const No = {
  bold: /* @__PURE__ */ e("path", { d: "M214,193.68,145.35,128,214,62.32l.18-.18A20,20,0,0,0,200,28H56A20,20,0,0,0,41.87,62.14l.18.18L110.65,128l-68.6,65.68-.18.18A20,20,0,0,0,56,228H200a20,20,0,0,0,14.14-34.14ZM190,52l-62,59.39L66,52ZM66,204l62-59.39L190,204Z" })
};
function Ao({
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
      children: No[n]
    }
  );
}
const So = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,55.51l-32-32a12,12,0,0,0-17,0l-96,96A12,12,0,0,0,84,128v32a12,12,0,0,0,12,12h32a12,12,0,0,0,8.49-3.51l96-96A12,12,0,0,0,232.49,55.51ZM192,49l15,15L196,75,181,60Zm-69,99H108V133l56-56,15,15Zm105-7.43V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28h67.43a12,12,0,0,1,0,24H52V204H204V140.57a12,12,0,0,1,24,0Z" })
};
function Po({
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
      children: So[n]
    }
  );
}
const Bo = {
  bold: /* @__PURE__ */ e("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Co({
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
      children: Bo[n]
    }
  );
}
const Mo = {
  bold: /* @__PURE__ */ e("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" })
};
function Ho({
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
      children: Mo[n]
    }
  );
}
const jo = {
  bold: /* @__PURE__ */ e("path", { d: "M236,137A108.13,108.13,0,1,1,119,20,12,12,0,0,1,121,44,84.12,84.12,0,1,0,212,135,12,12,0,1,1,236,137ZM116,76v52a12,12,0,0,0,12,12h52a12,12,0,0,0,0-24H140V76a12,12,0,0,0-24,0Zm92,20a16,16,0,1,0-16-16A16,16,0,0,0,208,96ZM176,64a16,16,0,1,0-16-16A16,16,0,0,0,176,64Z" })
};
function To({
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
      children: jo[n]
    }
  );
}
const Zo = {
  bold: /* @__PURE__ */ e("path", { d: "M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z" })
};
function Lo({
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
      children: Zo[n]
    }
  );
}
const $o = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM116,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0Z" })
};
function Vo({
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
      children: $o[n]
    }
  );
}
const Io = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm84,108a83.6,83.6,0,0,1-16.75,50.28L77.72,60.75A84,84,0,0,1,212,128ZM44,128A83.6,83.6,0,0,1,60.75,77.72L178.28,195.25A84,84,0,0,1,44,128Z" })
};
function Eo({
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
      children: Io[n]
    }
  );
}
const S1 = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send", "tasks", "delivery", "category-transport"];
function le({
  value: t,
  flow: n,
  debt: a,
  mode: r,
  trimZeros: i = !1,
  direction: s = "none",
  muted: l = !1,
  unknown: d = !1,
  size: m = "md",
  state: h = "idle",
  disabled: f = !1,
  className: u,
  id: g,
  style: p,
  ref: b,
  ...k
}) {
  const { hidden: y } = qe(), w = y && t !== null && t !== void 0, x = typeof t == "number" ? t < 0 : typeof t == "string" ? t.trim().startsWith("-") || t.trim().startsWith("−") : !1;
  let v = s;
  s !== "none" && (x || w) && (x && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders without it (spec 3.1: the value must be >= 0)."), v = "none");
  const N = Ce(t, { flow: v === "in" ? "in" : v === "out" ? "out" : n, debt: a, hidden: w, mode: r, trimZeros: i, texts: fe() }), C = [
    "mds-money",
    `mds-money--${m}`,
    m === "lg" ? "mds-number-lg" : "",
    v === "in" ? "mds-money--in" : "",
    l ? "mds-money--muted" : "",
    d ? "mds-money--unknown" : "",
    f ? "mds-money--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return Y(() => {
    if (v !== "in" || !b || typeof b == "function") return;
    b.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: direction=in is ignored on HeroSurface - the green does not read on brand-anchor (spec 3.1, criterion 2).");
  }, [v, b]), h === "loading" ? /* @__PURE__ */ e("span", { ref: b, id: g, style: p, className: C, "aria-busy": "true", "data-ds-check": "money", ...k, children: /* @__PURE__ */ e("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ c("span", { ref: b, id: g, style: p, className: C, "data-ds-check": "money", ...k, children: [
    /* @__PURE__ */ c("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      N.debtWord ? /* @__PURE__ */ e("span", { className: "mds-money-debt", children: N.debtWord }) : null,
      !w && d ? /* @__PURE__ */ e("span", { className: "mds-money-unknown-text", children: o("l.unknown_balance") }) : N.missing ? /* @__PURE__ */ e("span", { className: "mds-money-missing", children: fe().missingGlyph }) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ e("bdi", { className: "mds-money-value", dir: "ltr", children: N.hidden ? fe().hiddenGlyph : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ c("span", { className: "mds-money-integer", children: [
            N.sign,
            N.int
          ] }),
          N.frac ? /* @__PURE__ */ e("span", { className: "mds-money-fraction", children: N.frac }) : null
        ] }) }),
        /* @__PURE__ */ e("span", { className: "mds-money-unit", children: N.unit })
      ] })
    ] }, w ? "hidden" : "shown"),
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: w || !d ? N.aria : o("l.unknown_balance") })
  ] });
}
const P1 = [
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
function Ro({
  onChange: t,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { hidden: m, visible: h } = qe(), f = m ? Mr : Br, u = o(m ? "button.showAmounts" : "button.hideAmounts"), g = [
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
      ...d,
      type: "button",
      className: g,
      "aria-label": u,
      disabled: n,
      onClick: () => t?.(!h),
      children: /* @__PURE__ */ e(f, { size: 24 })
    }
  );
}
const B1 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function C1({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: d,
  style: m,
  ref: h,
  "aria-label": f,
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
  return /* @__PURE__ */ c("label", { ref: h, id: d, style: m, className: g, "data-ds-check": "checkbox", ...u, children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: i,
        onChange: (p) => r?.(p.target.checked),
        "aria-label": f,
        "aria-invalid": s === "error" || void 0
      }
    ),
    /* @__PURE__ */ e("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 14 }) }),
    /* @__PURE__ */ c("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-checkbox-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    s === "error" ? /* @__PURE__ */ e("span", { className: "mds-checkbox-error mds-type-caption", children: o("checkbox.tickThis") }) : null
  ] });
}
const M1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function H1({
  label: t,
  items: n,
  value: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const u = Je(), g = [
    "mds-radio",
    i ? "mds-radio--disabled" : "",
    s === "error" ? "mds-radio--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: h, id: d, style: m, className: g, "data-ds-check": "radio", ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-radio-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": t, children: n.map((p) => {
      const b = p.value === a;
      return /* @__PURE__ */ c("div", { className: "mds-radio-item", "data-ds-check": "radio", children: [
        /* @__PURE__ */ c("label", { className: "mds-control-row mds-radio-row", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "radio",
              className: "mds-radio-input mds-sr-input",
              name: u,
              checked: b,
              disabled: i || p.disabled,
              onChange: () => r?.(p.value)
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-radio-dot" }) }),
          /* @__PURE__ */ c("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-radio-row-label mds-type-body", children: p.label }),
            p.caption ? /* @__PURE__ */ e("span", { className: "mds-radio-caption mds-type-caption", children: p.caption }) : null
          ] })
        ] }),
        b && p.reveal !== void 0 ? /* @__PURE__ */ e("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ e("div", { className: "mds-radio-reveal-content", children: p.reveal }) }) : null
      ] }, p.value);
    }) }),
    s === "error" ? /* @__PURE__ */ e("span", { className: "mds-radio-error mds-type-caption", children: o("radio.choose").replace("{label}", t) }) : null
  ] });
}
const j1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function _o({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    i ? "mds-toggle--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: l, style: d, className: f, "data-ds-check": "toggle", ...h, children: [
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
    /* @__PURE__ */ e("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-toggle-track", children: /* @__PURE__ */ e("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ e(Te, { size: 14 }) }) }) })
  ] });
}
const T1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function ga({
  label: t,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = a.length > 0, u = [
    "mds-search-field",
    i ? "mds-search-field--disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: l, style: d, className: u, "data-ds-check": "search-field", ...h, children: [
    /* @__PURE__ */ e(da, { size: 20 }),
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
    f ? /* @__PURE__ */ e(
      Do,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Do({ onClear: t }) {
  const { isPressed: n, pressProps: a } = O({ onPress: t });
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
const Z1 = [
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
  optional: d = !1,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = Je(), b = Ye(() => `${p}-error`, [p]), k = [
    "mds-field",
    "mds-text-area",
    s === "error" ? "mds-text-area--error" : "",
    l ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: h, style: f, className: k, "data-ds-check": "text-area", ...g, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: h ?? p, children: [
      t,
      d ? /* @__PURE__ */ e("span", { className: "mds-text-area-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "textarea",
      {
        ref: u,
        id: h ?? p,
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
    s === "error" ? /* @__PURE__ */ c("span", { id: b, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ e(Ke, { size: 16 }),
      /* @__PURE__ */ e("span", { children: n })
    ] }) : n ? /* @__PURE__ */ e("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ e("span", { children: n }) }) : null
  ] });
}
const L1 = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], Sn = 1632, Fo = 1641, qo = 1643;
function Oo(t) {
  let n = "", a = !1;
  for (const i of t) {
    const s = i.codePointAt(0);
    if (s >= Sn && s <= Fo) {
      const l = String(s - Sn);
      n = r(n, l);
      continue;
    }
    if (i >= "0" && i <= "9") {
      n = r(n, i);
      continue;
    }
    if ((s === qo || i === "." || i === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(i, s) {
    return i.includes(".") && i.length - i.indexOf(".") - 1 >= 3 || i === "0" && s === "0" ? i : i === "0" ? s : i + s;
  }
}
function ba({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  draft: l = !1,
  className: d,
  id: m,
  style: h,
  ref: f,
  useSystemKeyboard: u = !0,
  allowZero: g = !1,
  ...p
}) {
  const [b, k] = B(!1), y = [
    "mds-amount-field",
    i ? "mds-amount-field--disabled" : "",
    s === "error" ? "mds-amount-field--error" : "",
    l ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), w = b || a === "" ? a : Ce(a, { mode: "detailed", texts: fe() }).int + Ce(a, { mode: "detailed", texts: fe() }).frac, x = (S) => S === "" || !/^[0.]+$/.test(S) ? !1 : !g, v = (S) => {
    if (S.includes("-") || S.includes("−")) return;
    const N = Oo(S);
    x(N) || r?.(N);
  };
  return /* @__PURE__ */ c("div", { id: m, style: h, className: y, "data-ds-check": "amount-field", ...p, children: [
    /* @__PURE__ */ e("span", { className: "mds-amount-field-label mds-type-label", children: t }),
    /* @__PURE__ */ c("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ e(
        "input",
        {
          ref: f,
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
      /* @__PURE__ */ e("span", { className: "mds-amount-field-unit", children: fe().unit })
    ] }),
    s === "error" && n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const $1 = [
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
  const { isPressed: s, pressProps: l } = O({ onPress: i, disabled: r }), d = [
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
      className: d,
      style: a,
      "aria-label": o(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...l,
      children: /* @__PURE__ */ e("span", { className: "mds-keypad-key-label mds-number-lg", children: t })
    }
  );
}
function zo({ style: t, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: i, pressProps: s } = O({ onPress: a, onLongPress: r, disabled: n }), l = [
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
      children: /* @__PURE__ */ e(Ei, { size: 24 })
    }
  );
}
function Wo({
  value: t = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const h = t.includes("."), f = h ? (t.split(".")[1] ?? "").length : 0, u = h && f >= 3, g = ["mds-keypad", r ? "mds-keypad--disabled" : "", i].filter(Boolean).join(" "), p = (b) => r || b === "." && h || b !== "." && u;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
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
        /* @__PURE__ */ e(Ee, { value: "1", label: Ie[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: p("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ e(Ee, { value: "2", label: Ie[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: p("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ e(Ee, { value: "3", label: Ie[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: p("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ e(
          zo,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ e(Ee, { value: "4", label: Ie[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: p("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ e(Ee, { value: "5", label: Ie[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: p("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ e(Ee, { value: "6", label: Ie[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: p("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ e(Ee, { value: "7", label: Ie[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: p("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ e(Ee, { value: "8", label: Ie[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: p("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ e(Ee, { value: "9", label: Ie[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: p("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ e(Ee, { value: ".", label: Ie["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: p("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ e(Ee, { value: "0", label: Ie[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: p("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ e(Ee, { value: "000", label: Ie["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: p("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const V1 = [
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
function I1({
  value: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const h = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    i
  ].filter(Boolean).join(" "), f = (u, g) => {
    const p = u === void 0 ? -1 : et.findIndex((b) => b.value === u);
    return et[(p + g + et.length) % et.length] ?? et[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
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
          Uo,
          {
            segment: u,
            selected: u.value === t,
            disabled: a,
            onChange: n,
            walk: f
          },
          u.value
        )) }),
        r === "error" ? /* @__PURE__ */ e("span", { className: "mds-movement-type-error mds-type-caption", children: o("movementType.choose") }) : null
      ]
    }
  );
}
function Uo({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r,
  walk: i
}) {
  const { isPressed: s, pressProps: l } = O({ onPress: () => r?.(t.value), disabled: a }), d = [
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
      className: d,
      "aria-checked": n,
      "aria-label": o(t.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const h = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (h === 0) return;
        m.preventDefault();
        const f = i(t.value, h);
        r?.(f.value);
        const u = m.currentTarget.parentElement;
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[et.findIndex((p) => p.value === f.value)]?.focus();
      },
      ...l,
      children: /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: o(t.word) })
    }
  );
}
const E1 = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function ye({
  label: t,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: i,
  variant: s = "plain",
  className: l,
  id: d,
  style: m,
  ref: h,
  children: f,
  ...u
}) {
  const { isPressed: g, pressProps: p } = O({ onPress: n, onLongPress: a, disabled: r }), { density: b } = un(), y = [
    "mds-icon-button",
    (i ?? b) === "large" ? "mds-icon-button--large" : "",
    s === "secondary" ? "mds-icon-button--secondary" : "",
    g ? "mds-icon-button--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: h,
      id: d,
      style: m,
      "data-ds-check": "icon-button",
      ...u,
      ...p,
      type: "button",
      className: y,
      "aria-label": t,
      disabled: r,
      children: [
        s === "secondary" ? /* @__PURE__ */ e("span", { className: "mds-icon-button-tile", "aria-hidden": "true", "data-ds-check": "icon-button-secondary" }) : null,
        f
      ]
    }
  );
}
const R1 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function ge({
  variant: t = "primary",
  mode: n = "surface",
  tone: a,
  size: r = "md",
  density: i,
  loading: s = !1,
  saveState: l = "idle",
  onSaveShown: d,
  leading: m,
  trailing: h,
  onPress: f,
  onLongPress: u,
  disabled: g = !1,
  className: p,
  id: b,
  style: k,
  ref: y,
  children: w,
  ...x
}) {
  const v = l === "sending", S = s || v, { isPressed: N, pressProps: C } = O({
    onPress: f,
    onLongPress: u,
    disabled: g || S
  }), A = oa(S), M = l === "saved", P = H(d);
  Y(() => {
    P.current = d;
  }, [d]);
  const T = H({ timer: null, fired: !0 });
  Y(() => {
    if (!M || T.current.timer !== null && !T.current.fired) return;
    const W = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, z = W ? je.motion["save-hold-reduced"].ms : je.motion["save-hold"].ms, G = W ? z : je.motion["check-draw"].ms + z, Z = { timer: null, fired: !1 };
    Z.timer = window.setTimeout(() => {
      Z.fired = !0, T.current = { timer: null, fired: !0 }, P.current?.();
    }, G), T.current = Z;
  }, [M]), Y(() => {
    l === "failed" && T.current.timer !== null && !T.current.fired && (window.clearTimeout(T.current.timer), T.current = { timer: null, fired: !0 });
  }, [l]);
  const R = un().density, V = i ?? R, E = [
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
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: y,
      id: b,
      style: k,
      "data-ds-check": "button",
      ...x,
      ...C,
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
          /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ e("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 20, className: "mds-button-check" }) }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", role: "status", children: o("sr.saved") })
          ] })
        ) : null
      ]
    }
  );
}
const _1 = [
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
], vn = /* @__PURE__ */ new Set();
function Yo(t) {
  vn.add(t);
}
function Go(t) {
  vn.delete(t);
}
function Xo() {
  return vn.size;
}
const vt = /* @__PURE__ */ new Set(), ka = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    ka.seen = !0;
  },
  !0
);
const Ct = { until: 0 }, Qo = 250;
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
function be({
  label: t,
  variant: n = "detail",
  size: a = "auto",
  children: r,
  pages: i,
  onPageChange: s,
  header: l,
  headerActions: d,
  hideClose: m = !1,
  onDismiss: h,
  onClosed: f,
  className: u,
  id: g,
  style: p,
  ref: b,
  ...k
}) {
  const y = a === "full", w = H(null), x = H(null), [v, S] = B(0), [N, C] = B(!1), [A, M] = B(!1), [P, T] = B(!1), R = H(0), V = H(0), E = H(0), W = H(null), z = H(null), G = H(null), {
    onPointerDownCapture: Z,
    onPointerUpCapture: j,
    ...$
  } = k, U = H(h);
  Y(() => {
    U.current = h;
  }, [h]);
  const D = H(f);
  Y(() => {
    D.current = f;
  }, [f]);
  const X = me(() => {
    W.current?.focus?.(), U.current(), D.current?.();
  }, []), re = me(() => {
    y && (W.current = document.activeElement ?? null);
  }, [y]), [ue] = B(() => /* @__PURE__ */ Symbol("sheet")), [ve] = B(() => (vt.add(ue), vt.size >= 2 || Xo() > 0 ? 2 : 1));
  Y(
    () => () => {
      vt.delete(ue);
    },
    [ue]
  );
  const ae = () => {
    const I = w.current?.querySelector(".mds-sheet-panel");
    return I ? I.getBoundingClientRect().height * 0.3 : 0;
  }, [se, Se] = B(0), Be = H(0), Me = i !== void 0 && i.length > 0;
  Y(() => {
    Be.current = se, s?.(se);
  }, [se, s]);
  const He = me(() => {
    if (A) return;
    y || (W.current = document.activeElement ?? null), M(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (L) => setTimeout(() => L(performance.now()), 0))(() => {
      const L = w.current?.querySelector(".mds-sheet-panel");
      if (!L) {
        X();
        return;
      }
      const J = getComputedStyle(L).transitionDuration, ne = J && J !== "0s" && J !== "";
      if (L.style.transform = "translateY(100%)", !ne) {
        X();
        return;
      }
      const oe = String(J).split(",");
      let Ae = 0;
      for (const Ve of oe) {
        const at = parseFloat(Ve);
        Number.isNaN(at) || (Ae = Math.max(Ae, Ve.includes("ms") ? at : at * 1e3));
      }
      let Le = !1;
      const We = () => {
        Le || (Le = !0, L.removeEventListener("transitionend", $e), clearTimeout(Ue), X());
      }, $e = (Ve) => {
        Ve.target === L && We();
      }, Ue = setTimeout(We, Math.ceil(Ae * 1.25) + 40);
      L.addEventListener("transitionend", $e);
    });
  }, [A, X, y]), _ = me(() => {
    if (Me && Be.current > 0) {
      Se((I) => Math.max(0, I - 1));
      return;
    }
    He();
  }, [Me, He]), he = H(() => {
  });
  Y(() => {
    he.current = _;
  }, [_]);
  const ie = (I) => {
    if (!N) return;
    const L = performance.now(), J = L - E.current;
    J > 0 && (R.current = (I.clientY - V.current) / J), V.current = I.clientY, E.current = L, S(Math.max(0, I.clientY - te.current));
  }, te = H(0), K = (I) => {
    const L = I.target, J = w.current?.querySelector(".mds-sheet-body");
    if (!(J?.contains(L) && J && J.scrollTop > 0)) {
      if (A) {
        const oe = w.current?.querySelector(".mds-sheet-panel");
        oe && (oe.style.transform = v ? `translateY(${v}px)` : ""), M(!1);
      }
      R.current = 0, V.current = I.clientY, E.current = performance.now(), C(!0), I.currentTarget.setPointerCapture?.(I.pointerId);
    }
  }, de = () => {
    if (!N) return;
    C(!1);
    const I = v > ae(), L = R.current > 0.6;
    I || L ? _() : S(0);
  };
  Y(() => {
    const I = (L) => {
      if (L.key !== "Escape") return;
      let J = null;
      for (const ne of vt) J = ne;
      J === ue && _();
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I);
  }, [_, ue]), Y(() => {
    if (!y) return;
    const I = w.current?.querySelector(".mds-sheet-body");
    if (!I) return;
    const L = () => T(I.scrollTop > 0);
    return I.addEventListener("scroll", L, { passive: !0 }), () => I.removeEventListener("scroll", L);
  }, [y]), Y(() => {
    if (!y) return;
    re();
    const I = typeof requestAnimationFrame == "function" ? (ne) => requestAnimationFrame(() => ne()) : (ne) => setTimeout(ne, 0), L = typeof cancelAnimationFrame == "function" ? (ne) => cancelAnimationFrame(ne) : (ne) => clearTimeout(ne), J = I(() => x.current?.focus());
    return () => L(J);
  }, []), Y(() => {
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
  const pe = H(null), ce = H(0), q = H(0);
  Y(() => {
    if (ce.current = performance.now(), typeof document > "u") return;
    const I = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-sheet-open-settle-ms"
    ) ?? "", L = parseFloat(I);
    q.current = Number.isNaN(L) ? 0 : I.includes("ms") ? L : L * 1e3;
  }, []);
  const Q = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    n === "full" ? "mds-sheet--full" : "",
    y ? "mds-sheet--size-full" : "",
    ve === 2 ? "mds-sheet--stacked" : "",
    N ? "mds-sheet--dragging" : "",
    A ? "mds-sheet--closing" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (I) => {
        w.current = I, I && (I.close = () => he.current()), typeof b == "function" ? b(I) : b && (b.current = I);
      },
      id: g,
      style: p,
      className: Q,
      "data-ds-sheet-level": String(ve),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": Me ? i[se].title : t,
      "data-ds-check": "sheet",
      onPointerDownCapture: (I) => {
        z.current = G.current?.contains(I.target) ? I.pointerId : null, Z?.(I);
      },
      onPointerUpCapture: (I) => {
        z.current === I.pointerId && (Ct.until = performance.now() + Qo), z.current = null, j?.(I);
      },
      ...$,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (I) => {
              pe.current = I.pointerId;
            },
            onPointerUp: (I) => {
              pe.current === I.pointerId && (pe.current = null, !(performance.now() - ce.current < q.current) && _());
            },
            onPointerCancel: () => {
              pe.current = null;
            },
            onClick: () => {
              ka.seen || performance.now() - ce.current < q.current || _();
            }
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            ref: G,
            className: "mds-sheet-panel",
            style: v ? { transform: `translateY(${v}px)` } : void 0,
            children: [
              y ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ c("header", { className: P ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ c(ge, { variant: "text", className: "mds-sheet-back", onPress: _, children: [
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
              ) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ c(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (I) => {
                      te.current = I.clientY - v, K(I);
                    },
                    onPointerMove: ie,
                    onPointerUp: de,
                    onPointerCancel: de,
                    children: [
                      /* @__PURE__ */ e("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ c("header", { className: "mds-sheet-header", children: [
                        Me && se > 0 ? (
                          /* §2.1.12: في الصفحة الثانية زر رجوع في البداية —
                           * requestDismiss نفسه يرجع صفحة أولاً ولا يغلق إلا من
                           * الأولى. */
                          /* @__PURE__ */ c(
                            ge,
                            {
                              variant: "text",
                              className: "mds-sheet-page-back",
                              onPress: _,
                              children: [
                                /* @__PURE__ */ e(ot, {}),
                                o("a.back")
                              ]
                            }
                          )
                        ) : null,
                        l !== void 0 ? l : /* @__PURE__ */ e("h2", { className: "mds-sheet-title mds-type-title-section", children: Me ? i[se].title : t })
                      ] })
                    ]
                  }
                ),
                m ? null : /* @__PURE__ */ e("div", { className: "mds-sheet-close", children: /* @__PURE__ */ e(ye, { label: o("sheet.close"), onPress: _, children: /* @__PURE__ */ e(pn, {}) }) }),
                d ? /* @__PURE__ */ e("div", { className: "mds-sheet-actions", children: d }) : null
              ] }),
              /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: Me ? /* @__PURE__ */ e(
                "div",
                {
                  className: "mds-sheet-pages",
                  "data-ds-sheet-page": String(se),
                  children: i.map((I, L) => /* @__PURE__ */ e(
                    "section",
                    {
                      className: [
                        "mds-sheet-page",
                        L === se ? "mds-sheet-page--current" : "",
                        L < se ? "mds-sheet-page--before" : ""
                      ].filter(Boolean).join(" "),
                      style: { "--ds-page-offset": String(L - se) },
                      "aria-label": I.title,
                      "aria-hidden": L === se ? void 0 : !0,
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
const D1 = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Ko = Ze("motion.response-max-ms");
function va({
  label: t,
  value: n,
  onChange: a,
  min: r,
  max: i,
  step: s = 1,
  fractional: l = !1,
  unit: d,
  disabled: m = !1,
  className: h,
  id: f,
  style: u,
  ref: g,
  ...p
}) {
  const b = r ?? (l ? 1 : 0), k = n ?? b, y = m || (l ? k - 1 < b : k <= b), w = m || i !== void 0 && k >= i, x = () => String(l ? parseFloat(k.toFixed(3)) : k), [v, S] = B(!1), [N, C] = B(null), A = (j) => {
    const $ = N ?? String(parseFloat(k.toFixed(3)));
    let U;
    if (j === "backspace")
      U = $.slice(0, -1);
    else {
      U = $ + j;
      const X = U.split(".");
      if (X.length > 2 || X[1] !== void 0 && X[1].length > 3) return;
    }
    C(U);
    const D = Number.parseFloat(U);
    Number.isFinite(D) && (D < b || i !== void 0 && D > i || a?.(parseFloat(D.toFixed(3))));
  }, [M, P] = B(null), T = M ?? String(k), R = H(null), V = H(() => {
  }), E = H(n), W = me(() => {
    R.current !== null && (clearInterval(R.current), R.current = null);
  }, []), z = me(
    (j) => {
      P(null);
      const $ = E.current ?? b, U = l ? $ + j : $ + j * s;
      U < b || i !== void 0 && U > i || a?.(Number.isInteger(U) ? U : Number(U.toFixed(3)));
    },
    [b, i, s, a, l]
  );
  Y(() => {
    V.current = z, E.current = n;
  });
  const G = me((j) => {
    W(), V.current(j), R.current = setInterval(() => V.current(j), Ko);
  }, [W]);
  Y(() => W, [W]);
  const Z = ["mds-quantity-stepper", m ? "mds-quantity-stepper--disabled" : "", h].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: g,
      id: f,
      style: u,
      className: Z,
      dir: "ltr",
      role: "group",
      "aria-label": t,
      "data-value": k,
      "data-ds-check": "quantity-stepper",
      ...p,
      children: [
        /* @__PURE__ */ e(
          Pn,
          {
            icon: /* @__PURE__ */ e(Di, { size: 20 }),
            name: o("quantity.decrease"),
            disabled: y,
            step: () => z(-1),
            startRepeat: () => G(-1),
            stopRepeat: W
          }
        ),
        l ? (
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
                "aria-label": d ? `${t} ${x()} ${d}` : `${t} ${x()}`,
                "data-ds-check": "quantity-value",
                onClick: () => S(!0),
                children: x()
              }
            ),
            d ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
          ] })
        ) : /* @__PURE__ */ c(ee, { children: [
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
              onChange: (j) => {
                const $ = j.currentTarget.value;
                P($);
                const U = Number.parseInt($, 10);
                Number.isFinite(U) && U >= b && (i === void 0 || U <= i) && a?.(U);
              },
              onBlur: () => {
                const j = Number.parseInt(M ?? "", 10), $ = Number.isFinite(j) ? Math.min(Math.max(j, b), i ?? Number.MAX_SAFE_INTEGER) : k, U = Math.round($ / s) * s, D = Math.min(Math.max(U, b), i ?? Number.MAX_SAFE_INTEGER);
                D !== k && a?.(D), P(null);
              }
            }
          ),
          d ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: d }) : null
        ] }),
        /* @__PURE__ */ e(
          Pn,
          {
            icon: /* @__PURE__ */ e(jt, { size: 20 }),
            name: o("quantity.increase"),
            disabled: w,
            step: () => z(1),
            startRepeat: () => G(1),
            stopRepeat: W
          }
        ),
        l && v ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ e(
            be,
            {
              label: t,
              variant: "form",
              onDismiss: () => {
                S(!1), C(null);
              },
              children: /* @__PURE__ */ e(
                Wo,
                {
                  value: N ?? String(parseFloat(k.toFixed(3))),
                  onChange: A,
                  onLongPress: () => {
                    C(null), a?.(b);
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
function Pn({
  icon: t,
  name: n,
  disabled: a,
  step: r,
  startRepeat: i,
  stopRepeat: s
}) {
  const { isPressed: l, pressProps: d } = O({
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
      ...d,
      onPointerUp: (h) => {
        s(), d.onPointerUp(h);
      },
      onPointerCancel: (h) => {
        s(), d.onPointerCancel(h);
      },
      children: t
    }
  );
}
const F1 = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Jo = {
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
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)) && !(r < 1 || r > 12 || a < 1 || a > xn(i, r)))
    return { year: i, month: r, day: a };
}
function xn(t, n) {
  return new Date(Date.UTC(t, n, 0)).getUTCDate();
}
function xe(t) {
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
function el(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function xa(t, n) {
  const a = (el(t) - n + 7) % 7;
  return tt(Pe(t) - a);
}
function ya(t) {
  return { year: t.year, month: t.month, day: 1 };
}
function tl(t) {
  return { year: t.year, month: t.month, day: xn(t.year, t.month) };
}
function Ft(t, n) {
  const a = Oe(t.start);
  if (!a) return t;
  if (t.size === "week")
    return { ...t, start: xe(xa(a, n)) };
  if (t.size === "month")
    return { ...t, start: xe(ya(a)) };
  if (t.size === "custom") {
    const r = Oe(t.end ?? t.start) ?? a, [i, s] = Pe(a) <= Pe(r) ? [a, r] : [r, a];
    return { size: "custom", start: xe(i), end: xe(s) };
  }
  return { ...t, start: xe(a) };
}
function Tt(t) {
  const n = Oe(t.start);
  return n ? t.size === "day" ? n : t.size === "week" ? tt(Pe(n) + 6) : t.size === "month" ? tl(n) : Oe(t.end ?? t.start) ?? n : bt();
}
function Bn(t, n, a) {
  const r = Ft(t, n), i = Oe(r.start);
  if (!i) return r;
  if (r.size === "month") {
    const s = i.month + a, l = s < 1 ? { year: i.year - 1, month: 12, day: 1 } : s > 12 ? { year: i.year + 1, month: 1, day: 1 } : { year: i.year, month: s, day: 1 };
    return { size: "month", start: xe(l) };
  }
  if (r.size === "week")
    return { size: "week", start: xe(tt(Pe(i) + a * 7)) };
  if (r.size === "custom") {
    const s = Pe(Tt(r)) - Pe(i) + 1, l = a * s;
    return {
      size: "custom",
      start: xe(tt(Pe(i) + l)),
      end: xe(tt(Pe(Tt(r)) + l))
    };
  }
  return { size: "day", start: xe(tt(Pe(i) + a)) };
}
function nl(t, n, a) {
  return t === "month" ? { size: "month", start: xe(ya(a)) } : t === "week" ? { size: "week", start: xe(xa(a, n)) } : { size: "day", start: xe(a) };
}
function al(t, n) {
  return _e(t.start) === _e(n.start) && t.size === n.size;
}
function bt() {
  const t = /* @__PURE__ */ new Date();
  return { year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() };
}
function Zt(t) {
  return o(Jo[t]);
}
function Lt(t) {
  return `${t.day} ${Zt(t.month)}`;
}
function wa(t, n, a = bt()) {
  const r = Ft(t, n), i = Oe(r.start);
  if (!i) return { text: "", spoken: "" };
  const s = Tt(r);
  return r.size === "month" ? {
    text: `${ht(i.month)}/${i.year}`,
    spoken: `${Zt(i.month)} ${i.year}`
  } : r.size === "week" ? {
    text: `${Cn(i)} – ${Cn(s)}`,
    spoken: `${Lt(i)} ${o("period.spokenTo")} ${Mn(s, i)}`
  } : r.size === "custom" ? {
    text: `${xe(i)} – ${xe(s)}`,
    spoken: `${Lt(i)} ${o("period.spokenTo")} ${Mn(s, i)}`
  } : {
    text: Pe(i) === Pe(a) ? o("dateWord.today") : xe(i),
    spoken: `${i.day} ${Zt(i.month)} ${i.year}`
  };
}
function Cn(t) {
  return `${ht(t.day)}/${ht(t.month)}`;
}
function Mn(t, n) {
  return t.year !== n.year ? `${Lt(t)} ${t.year} ${n.year}` : t.month !== n.month ? `${Lt(t)} ${t.year}` : `${t.day} ${Zt(t.month)} ${t.year}`;
}
const sn = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Na = {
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
function Hn(t) {
  return t === void 0 ? { count: 0, attention: !1 } : typeof t == "number" ? { count: t, attention: !1 } : { count: 1, attention: t.attention === !0 };
}
function Aa({
  month: t,
  value: n,
  items: a,
  min: r,
  max: i,
  weekStart: s = 0,
  mode: l = "single",
  cellShape: d = "circle",
  today: m,
  collapsible: h = !1,
  collapsed: f,
  onCollapsedChange: u,
  onChange: g,
  className: p,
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
      const j = Number.parseInt(Z[1], 10), $ = Number.parseInt(Z[0], 10);
      if (Number.isFinite(j) && Number.isFinite($) && $ >= 1 && $ <= 12)
        return { year: j, month: $ };
    }
    return { year: x.year, month: x.month };
  }, [t, x.year, x.month]), S = Ye(
    () => sl(v.year, v.month, s),
    [v.year, v.month, s]
  ), N = l === "single" && typeof n == "string" ? n : void 0, C = l === "range" && n !== void 0 && typeof n != "string" ? n : void 0, [A, M] = B(!1), P = f ?? A, T = (Z) => {
    f === void 0 && M(Z), u?.(Z);
  }, R = N ?? C?.start ?? void 0, V = Ye(() => {
    const Z = R ?? xe(x);
    return S.findIndex((j) => j.some(($) => $ !== null && $.date === Z));
  }, [S, R, x]), E = S.flat().find((Z) => Z !== null)?.date, W = [
    "mds-month-grid",
    `mds-month-grid--${l}`,
    `mds-month-grid--${d}`,
    h ? "mds-month-grid--collapsible" : "",
    P ? "mds-month-grid--collapsed" : "",
    p
  ].filter(Boolean).join(" "), z = o("month.srGrid", { month: o(Na[v.month]), year: v.year }), G = (Z) => {
    if (l === "single") {
      g?.(Z.date);
      return;
    }
    if (l === "range") {
      if (C === void 0 || C.start === void 0 || C.end !== void 0) {
        g?.({ start: Z.date });
        return;
      }
      if (_e(Z.date) <= _e(C.start)) {
        g?.({ start: Z.date });
        return;
      }
      g?.({ start: C.start, end: Z.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: y,
      id: b,
      style: k,
      className: W,
      role: "grid",
      "aria-label": z,
      "data-month": `${String(v.month).padStart(2, "0")}/${v.year}`,
      onKeyDown: l === "view" ? void 0 : (Z) => dl(Z),
      "data-ds-check": "month-grid",
      ...w,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-month-days", role: "row", children: sn.map((Z, j) => /* @__PURE__ */ e("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: o(sn[(j + s) % 7]) }, j)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-month-body",
            ...P ? { "data-collapsed-week": V } : {},
            children: (P ? [S[V >= 0 ? V : 0]] : S).map(
              (Z, j) => /* @__PURE__ */ e(
                "div",
                {
                  className: ["mds-month-week", P ? "mds-month-week--collapsed" : ""].filter(Boolean).join(" "),
                  role: "row",
                  style: P && j === 0 && V > 0 ? { transform: "translateY(0)" } : void 0,
                  children: Z.map(($, U) => {
                    if (!$)
                      return /* @__PURE__ */ e("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, U);
                    const D = $.date === E;
                    return /* @__PURE__ */ e(
                      il,
                      {
                        day: $,
                        selected: N === $.date,
                        rangeStart: C?.start === $.date,
                        rangeEnd: C?.end === $.date,
                        inRange: C?.start !== void 0 && C?.end !== void 0 && _e(C.start) <= _e($.date) && _e($.date) <= _e(C.end),
                        count: Hn(a?.[$.date]).count,
                        attention: Hn(a?.[$.date]).attention,
                        cellShape: d,
                        collapsed: P,
                        disabled: r !== void 0 && _e($.date) < _e(r) || i !== void 0 && _e($.date) > _e(i),
                        focusable: D,
                        mode: l,
                        isToday: Pe($) === Pe(x),
                        onPick: G
                      },
                      $.date
                    );
                  })
                },
                j
              )
            )
          }
        ),
        h ? /* @__PURE__ */ e(rl, { collapsed: P, onToggle: () => T(!P) }) : null
      ]
    }
  );
}
function rl({ collapsed: t, onToggle: n }) {
  const { isPressed: a, pressProps: r } = O({ onPress: n }), i = o(t ? "month.expandToMonth" : "month.collapseToWeek");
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
function il({
  day: t,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: i,
  count: s,
  attention: l,
  cellShape: d,
  collapsed: m,
  disabled: h,
  focusable: f,
  mode: u,
  isToday: g,
  onPick: p
}) {
  const b = u !== "view" && !h, { isPressed: k, pressProps: y } = O({
    onPress: () => p(t),
    disabled: !b
  }), w = d === "square", x = d === "plain", v = w ? 1 : s, S = ol(t, g, s, l, w), N = [
    "mds-month-cell-button",
    m ? "mds-month-cell-button--weekstrip" : "",
    n || a || r ? "mds-month-cell-button--selected" : "",
    i ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    g ? "mds-month-cell-button--today" : "",
    k ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), C = x && v < 1 ? null : /* @__PURE__ */ c(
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
  ), A = w ? /* @__PURE__ */ c("span", { className: "mds-month-square", "data-ds-check": "month-grid-day-square", children: [
    /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }),
    C
  ] }) : x ? /* @__PURE__ */ e("span", { className: "mds-month-mark mds-month-mark--plain", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) }) : /* @__PURE__ */ e("span", { className: "mds-month-mark", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) });
  return /* @__PURE__ */ e("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || i ? !0 : void 0, children: u === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": t.date, children: [
    A,
    w ? null : C
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: N,
      "aria-label": S,
      disabled: h,
      tabIndex: f ? 0 : -1,
      "data-day": t.date,
      ...b ? y : {},
      children: [
        A,
        w ? null : C
      ]
    }
  ) });
}
function sl(t, n, a) {
  const r = xn(t, n), i = (new Date(Date.UTC(t, n - 1, 1)).getUTCDay() - a + 7) % 7, s = [];
  for (let d = 0; d < i; d += 1) s.push(null);
  for (let d = 1; d <= r; d += 1)
    s.push({ year: t, month: n, day: d, date: xe({ year: t, month: n, day: d }) });
  for (; s.length % 7 !== 0; ) s.push(null);
  const l = [];
  for (let d = 0; d < s.length; d += 7) l.push(s.slice(d, d + 7));
  return l;
}
function ol(t, n, a, r = !1, i = !1) {
  let s = o("month.srCell", {
    day: t.day,
    month: o(Na[t.month]),
    weekday: o(sn[ll(t)])
  });
  return n && (s = o("month.srCellToday", { name: s, today: o("dateWord.today") })), i && r ? o("month.srCellAttention", { name: s }) : (a > 0 && (s = o("month.srCellCount", { name: s, counted: mn(a, aa.dayItems) })), s);
}
function ll(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function dl(t) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(t.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = cl(n.dataset.day);
  if (!a) return;
  t.preventDefault();
  const r = t.key === "ArrowRight" ? -1 : t.key === "ArrowLeft" ? 1 : t.key === "ArrowUp" ? -7 : 7, i = xe(tt(Pe(a) + r)), s = t.currentTarget.querySelector(`button[data-day="${i}"]`);
  s && !s.disabled && s.focus();
}
function cl(t) {
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i)))
    return { year: i, month: r, day: a };
}
const q1 = [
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
  caption: d,
  onRetry: m,
  leadingContent: h,
  leading: f = !0,
  trailing: u,
  className: g,
  id: p,
  style: b,
  ref: k,
  ...y
}) {
  const w = cr(), x = w.keyboardHeight > 0 ? {
    bottom: `calc(${w.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, v = ["mds-action-bar", f ? "mds-action-bar--more" : "", g].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: k,
      id: p,
      style: { ...x, ...b },
      className: v,
      role: "group",
      "aria-label": t,
      "data-ds-check": "action-bar",
      ...y,
      children: [
        h ? /* @__PURE__ */ e("div", { className: "mds-action-bar-info", children: h }) : null,
        d ? m ? /* @__PURE__ */ e(ge, { variant: "text", onPress: m, className: "mds-action-bar-secondary", children: d }) : (
          /* #40: caption without onRetry is INFORMATION — the text
             Button's own look, but never a focusable dead button
             (the #39 trap). */
          /* @__PURE__ */ e("span", { className: "mds-action-bar-caption", children: d })
        ) : null,
        /* @__PURE__ */ e(
          ge,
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
const O1 = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function qt({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  let f = t;
  return t.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), f = t.slice(0, 4)), /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-segmented", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "segmented-control",
      ...h,
      children: f.map((u) => /* @__PURE__ */ e(
        ml,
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
function ml({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = O({ onPress: () => r(t.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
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
const z1 = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Sa = ["day", "week", "month"];
function ul({
  value: t,
  items: n = Sa,
  max: a,
  weekStart: r = 0,
  today: i,
  trailing: s,
  onChange: l,
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(!1), b = Ft(t, r), k = Ye(() => {
    if (i !== void 0) {
      const A = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i);
      if (A) return { year: +A[1], month: +A[2], day: +A[3] };
    }
    return bt();
  }, [i]), y = wa(b, r, k), w = Bn(b, r, 1), x = Oe(a), v = x !== void 0 && Pe(Tt(w)) > Pe(x), S = b.size === "day" || b.size === "week" || b.size === "month" ? nl(b.size, r, k) : void 0, N = S !== void 0 && !al(b, S), C = ["mds-period-switcher", d].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: f, id: m, style: h, className: C, "data-size": b.size, "data-ds-check": "period-switcher", ...u, children: [
    /* @__PURE__ */ e(
      ye,
      {
        label: o(jn(b.size, -1)),
        onPress: () => l?.(Bn(b, r, -1)),
        children: /* @__PURE__ */ e(ot, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ e(pl, { text: y.text }) : /* @__PURE__ */ e(
      hl,
      {
        name: o("period.srName", { spoken: y.spoken }),
        text: y.text,
        onOpen: () => p(!0)
      }
    ),
    /* @__PURE__ */ e(
      ye,
      {
        label: o(jn(b.size, 1)),
        onPress: () => l?.(w),
        disabled: v,
        children: /* @__PURE__ */ e(Xe, { size: 24 })
      }
    ),
    N && S ? /* @__PURE__ */ e(
      ge,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        "data-ds-exempt": "",
        onPress: () => l?.(S),
        children: o(kl(b.size))
      }
    ) : null,
    s,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: y.spoken }),
    g && n.length > 1 ? /* @__PURE__ */ e(
      fl,
      {
        value: b,
        items: n,
        weekStart: r,
        onResize: (A) => {
          l?.(A), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function hl({
  name: t,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: i } = O({ onPress: a }), s = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: s, "aria-label": t, ...i, children: [
    /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ e(Rt, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function pl({ text: t }) {
  return /* @__PURE__ */ e("span", { className: "mds-period-label", children: /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t) });
}
function fl({
  value: t,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: i
}) {
  const [s, l] = B(!1), d = Sa.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: o(bl(m))
  }));
  return /* @__PURE__ */ c(be, { label: o("period.sheetTitle"), onDismiss: i, children: [
    d.length > 1 ? /* @__PURE__ */ e(
      qt,
      {
        label: o("period.sizeGroup"),
        leading: d,
        value: t.size === "custom" ? "" : t.size,
        onChange: (m) => {
          r(Ft({ size: m, start: t.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ e(gl, { armed: s, onArm: () => l(!0) }) : null,
    s ? /* @__PURE__ */ e(ze, { label: o("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function gl({ armed: t, onArm: n }) {
  const { isPressed: a, pressProps: r } = O({ onPress: n }), i = [
    "mds-period-custom",
    t ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", className: i, "aria-pressed": t, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ e("span", { className: "mds-period-custom-text mds-type-body-strong", children: o("period.custom") }) });
}
function bl(t) {
  return t === "day" ? "period.day" : t === "week" ? "period.week" : t === "month" ? "period.month" : "period.custom";
}
function jn(t, n) {
  return t === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : t === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : t === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function kl(t) {
  return t === "week" ? "period.thisWeek" : t === "month" ? "period.thisMonth" : "period.today";
}
const W1 = [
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
function Pa({ label: t, value: n, min: a, max: r, onChange: i, onDismiss: s }) {
  const [l, d] = B(() => {
    const h = Oe(n) ?? bt();
    return { size: "month", start: `01/${String(h.month).padStart(2, "0")}/${h.year}` };
  }), m = l.start.slice(3);
  return /* @__PURE__ */ c(be, { label: t, onDismiss: s, children: [
    /* @__PURE__ */ e(ul, { items: ["month"], value: l, onChange: d }),
    /* @__PURE__ */ e(
      Aa,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: vl(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (h) => typeof h == "string" && i?.(h)
      },
      m
    )
  ] });
}
function vl(t, n) {
  const a = Oe(t);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function U1({
  label: t,
  value: n,
  min: a,
  max: r,
  onChange: i,
  optional: s = !1,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, b] = B(!1), k = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    l ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), y = n !== void 0 ? wa({ size: "day", start: n }, 0).spoken : void 0, w = y !== void 0 ? o("datePicker.srName", { label: t, date: y }) : t;
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: f, className: k, "data-ds-check": "date-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-date-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      xl,
      {
        name: w,
        text: n,
        disabled: l,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        optional: s,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-field-error mds-type-caption", children: o("dateQuick.choose") }) : null,
    p ? /* @__PURE__ */ e(
      Pa,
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
function xl({
  name: t,
  text: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  optional: l,
  onClearValue: d
}) {
  const { isPressed: m, pressProps: h } = O({ onPress: i, disabled: a }), f = [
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
        className: f,
        "aria-label": t,
        disabled: a,
        ...h,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-date-field-text", children: n }) : /* @__PURE__ */ e("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ e(bn, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    l && s ? /* @__PURE__ */ e(ye, { label: o("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ e(Qe, { size: 20 }) }) : null
  ] });
}
const Y1 = [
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
function zt(t) {
  if (!t) return Number.NaN;
  const n = t.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), i = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(i) ? Number.NaN : i * 1e4 + r * 100 + a;
}
function G1({
  label: t,
  value: n,
  items: a,
  min: r,
  max: i,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, b] = B(!1), k = a.some((v) => v.value === n), y = n !== void 0 && !k ? n : void 0, w = (v) => {
    const S = zt(v), N = zt(r), C = zt(i);
    return !!(Number.isFinite(S) && Number.isFinite(N) && S < N || Number.isFinite(S) && Number.isFinite(C) && S > C);
  }, x = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      className: x,
      role: "radiogroup",
      "aria-label": t,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...g,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((v) => /* @__PURE__ */ e(
            yl,
            {
              item: v,
              selected: v.value === n,
              disabled: l || w(v.value),
              onChange: s
            },
            v.value
          )),
          /* @__PURE__ */ e(
            wl,
            {
              customDate: y,
              disabled: l,
              onChange: s,
              onOpenSheet: () => b(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-quick-error mds-type-caption", children: o("dateQuick.choose") }) : null,
        p ? /* @__PURE__ */ e(
          Pa,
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
function yl({
  item: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: i, pressProps: s } = O({ onPress: () => r?.(t.value), disabled: a }), l = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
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
function wl({
  customDate: t,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const i = t !== void 0, { isPressed: s, pressProps: l } = O({
    onPress: () => i ? a?.(t) : r(),
    disabled: n
  }), d = [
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
      className: d,
      "aria-checked": i,
      "aria-label": i ? t : o("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...l,
      children: i ? /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ e(Te, { size: 16, className: "mds-filter-chip-check" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: t })
      ] }) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ e(bn, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: o("dateQuick.other") })
      ] })
    }
  );
}
const X1 = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Nl(t) {
  return t < 10 ? `0${t}` : String(t);
}
function Ba(t) {
  const n = Math.max(0, Math.min(1439, Math.round(t))), a = Math.floor(n / 60), r = n % 60, i = a < 12, l = `${a % 12 === 0 ? 12 : a % 12}:${Nl(r)}`;
  return {
    text: `${l} ${o(i ? "time.am" : "time.pm")}`,
    spoken: `${l} ${o(i ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Tn = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function Q1({
  label: t,
  value: n,
  step: a = 15,
  min: r,
  max: i,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, b] = B(!1), k = n !== void 0 ? Ba(n) : void 0, y = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    l ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: f, className: y, "data-ds-check": "time-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-time-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Al,
      {
        label: t,
        formatted: k,
        disabled: l,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ e("span", { className: "mds-time-field-error mds-type-caption", children: o("timePicker.choose") }) : null,
    p ? /* @__PURE__ */ e(
      Sl,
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
function Al({
  label: t,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: l
}) {
  const { isPressed: d, pressProps: m } = O({ onPress: i, disabled: a }), h = n ? o("timePicker.srName", { label: t, time: n.spoken }) : t, f = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: f,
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
    s ? /* @__PURE__ */ e(ye, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(Qe, { size: 20 }) }) : null
  ] });
}
function Sl({
  label: t,
  value: n,
  step: a,
  min: r,
  max: i,
  onApply: s,
  onDismiss: l
}) {
  const [d, m] = B(n), [h, f] = B(n !== void 0 && n >= 720 ? "pm" : "am"), u = d !== void 0 ? Ba(d) : void 0, g = h === "am", p = Pl(a), b = (x) => (r === void 0 || x >= r) && (i === void 0 || x <= i), k = (x) => p.some((v) => b(Wt(x, v, g))), y = (x) => Tn.some((v) => b(Wt(v, x, g))), w = () => {
    d !== void 0 && s(d);
  };
  return /* @__PURE__ */ c(be, { variant: "form", label: t, onDismiss: l, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : o("money.missing") }) }),
    /* @__PURE__ */ e(
      qt,
      {
        label: o("time.periodGroup"),
        leading: [
          { value: "am", label: o("time.am") },
          { value: "pm", label: o("time.pm") }
        ],
        value: h,
        onChange: (x) => {
          if (f(x === "pm" ? "pm" : "am"), d === void 0) return;
          const v = Math.floor(d / 60), S = v % 12 === 0 ? 12 : v % 12, N = x === "pm" ? 12 : 0, C = S % 12 + N;
          m(C * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ e(
      Zn,
      {
        title: o("time.hour"),
        options: Tn.map((x) => ({
          value: String(x),
          label: String(x),
          disabled: !k(x)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (x) => {
          const v = Number.parseInt(x, 10), S = d === void 0 ? 0 : d % 60;
          m(Wt(v, S, g));
        }
      }
    ),
    /* @__PURE__ */ e(
      Zn,
      {
        title: o("time.minutes"),
        options: p.map((x) => ({
          value: String(x),
          label: x < 10 ? `0${x}` : String(x),
          disabled: !y(x)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (x) => {
          const v = Number.parseInt(x, 10), S = d === void 0 ? 12 : Math.floor(d / 60);
          m(S * 60 + v);
        }
      }
    ),
    /* @__PURE__ */ e(ze, { label: o("timePicker.apply"), onPress: w, disabled: d === void 0, leading: !0 })
  ] });
}
function Wt(t, n, a) {
  return (t % 12 + (a ? 0 : 12)) * 60 + n;
}
function Pl(t) {
  const n = t > 0 && 60 % t === 0 ? t : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function Zn({
  title: t,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ e("span", { className: "mds-time-slot-title mds-type-label-strong", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": t, children: n.map((i) => /* @__PURE__ */ e(
      Bl,
      {
        option: i,
        selected: i.value === a,
        onChange: r
      },
      i.value
    )) })
  ] });
}
function Bl({
  option: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = O({ onPress: () => a(t.value), disabled: t.disabled }), s = [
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
const K1 = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function Cl(t) {
  return t === 1 ? o("duration.hourOne") : t === 2 ? o("duration.hourTwo") : `${t} ${t >= 3 && t <= 10 ? o("duration.hourFew") : o("duration.hourMany")}`;
}
function Ml(t) {
  return t === 1 ? o("duration.minuteOne") : t === 2 ? o("duration.minuteTwo") : `${t} ${t >= 3 && t <= 10 ? o("duration.minuteFew") : o("duration.minuteMany")}`;
}
function on(t) {
  const n = Math.max(0, Math.min(1440, Math.round(t))), a = Math.floor(n / 60), r = n % 60, i = [];
  return a > 0 && i.push(Cl(a)), r === 30 && a > 0 ? i.push(o("duration.half")) : r > 0 && i.push(`${a > 0 ? o("duration.and") : ""}${Ml(r)}`), i.join(" ");
}
const Hl = [15, 30, 45, 60, 90, 120, 180, 240];
function J1({
  label: t,
  value: n,
  min: a = 15,
  max: r = 720,
  step: i = 15,
  onChange: s,
  disabled: l = !1,
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(!1), b = [
    "mds-duration-field",
    l ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: f, id: m, style: h, className: b, "data-ds-check": "duration-picker", ...u, children: [
    /* @__PURE__ */ e("span", { className: "mds-duration-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      jl,
      {
        label: t,
        text: n !== void 0 ? on(n) : void 0,
        disabled: l,
        onOpen: () => p(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    g ? /* @__PURE__ */ e(
      Tl,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        step: i,
        onApply: (k) => {
          s?.(k), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function jl({
  label: t,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: i,
  onClearValue: s
}) {
  const { isPressed: l, pressProps: d } = O({ onPress: r, disabled: a }), m = n ? o("durationPicker.srName", { label: t, duration: n }) : t, h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : ""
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
        ...d,
        children: /* @__PURE__ */ e("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    i ? /* @__PURE__ */ e(ye, { label: o("sr.clear"), disabled: a, onPress: s, children: /* @__PURE__ */ e(Qe, { size: 20 }) }) : null
  ] });
}
function Tl({
  label: t,
  value: n,
  min: a,
  max: r,
  step: i,
  onApply: s,
  onDismiss: l
}) {
  const [d, m] = B(n), h = d !== void 0 ? on(d) : void 0;
  return /* @__PURE__ */ c(be, { label: t, onDismiss: l, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: h ?? o("money.missing") }) }),
    /* @__PURE__ */ e("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": o("duration.common"), children: Hl.map((f) => /* @__PURE__ */ e(
      Zl,
      {
        label: on(f),
        selected: d === f,
        onChange: () => m(f)
      },
      f
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ e("span", { className: "mds-duration-other-title mds-type-label-strong", children: o("duration.other") }),
      /* @__PURE__ */ e(
        va,
        {
          label: o("duration.other"),
          value: d,
          min: a,
          max: r,
          step: i,
          onChange: (f) => m(Math.min(Math.max(f, a), r))
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: h ?? "" }),
      /* @__PURE__ */ e("span", { className: "mds-duration-other-text mds-type-body", children: h ?? "" })
    ] }),
    /* @__PURE__ */ e(
      ze,
      {
        label: o("durationPicker.apply"),
        onPress: () => d !== void 0 && s(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function Zl({
  label: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: i } = O({ onPress: a }), s = [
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
const em = [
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
  ...d
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-empty-state", r].filter(Boolean).join(" "),
      "data-ds-check": "empty-state",
      ...d,
      children: [
        n ? /* @__PURE__ */ e("span", { className: "mds-empty-state-mark", "aria-hidden": "true", "data-ds-check": "empty-mark", children: n }) : null,
        /* @__PURE__ */ e("p", { className: "mds-empty-state-sentence", children: t }),
        a ? /* @__PURE__ */ e("div", { className: "mds-empty-state-action", children: a }) : null
      ]
    }
  );
}
const tm = ["default", "withIcon", "withAction"], Ll = {
  done: gi,
  waiting: ki
};
function $l(t) {
  let n = t.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function ke({
  size: t = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: i,
  children: s,
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const u = i === "done" || i === "waiting" ? Ll[i] : null, [g, p] = B(
    r ? "loading" : "loaded"
  ), [b, k] = B(r);
  b !== r && (k(r), p(r ? "loading" : "loaded"));
  const y = !!r && g !== "failed", w = s ? void 0 : a ? $l(a) : void 0, x = [
    "mds-entity-mark",
    `mds-entity-mark--${t}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: h, id: d, style: m, className: x, "aria-hidden": "true", "data-ds-check": "entity-mark", ...f, children: [
    y ? /* @__PURE__ */ e(
      "img",
      {
        src: r,
        alt: "",
        draggable: !1,
        className: "mds-entity-mark-image",
        onLoad: () => p("loaded"),
        onError: () => p("failed")
      }
    ) : s ?? (w ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-initial", children: w }) : null),
    u ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ e(u, { size: 14 }) }) : null
  ] });
}
const nm = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function Ln(t) {
  return t != null && typeof t != "string";
}
function Ge({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: i,
  trailing: s,
  selected: l = !1,
  onPress: d,
  landed: m = !1,
  disabled: h = !1,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const { isPressed: k, pressProps: y } = O({ onPress: () => d?.(), disabled: h }), w = d !== void 0, x = [
    "mds-object-row",
    Ln(t) ? "mds-object-row--icon" : "",
    k ? "mds-object-row--pressed" : "",
    m ? "mds-object-row--landed" : "",
    l ? "mds-object-row--current" : "",
    h ? "mds-object-row--disabled" : "",
    w ? "" : "mds-object-row--passive",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    w ? "button" : "div",
    {
      ref: p,
      id: u,
      style: g,
      type: w ? "button" : void 0,
      className: x,
      disabled: w ? h : void 0,
      ...w ? y : {},
      "aria-current": l ? "true" : void 0,
      "data-ds-check": "object-row",
      ...b,
      children: [
        t === !1 ? null : Ln(t) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ e("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: t })
        ) : /* @__PURE__ */ e(
          ke,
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
const am = [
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
const rm = ["body", "caption", "hero", "mark"], Vl = [0, 1, 2];
function im({
  label: t,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: i = !1,
  onChange: s,
  disabled: l = !1,
  state: d = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, b] = B(!1), k = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    l ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), y = n !== void 0 ? o("party.srName", { label: t, name: n.label }) : o("party.srNone", { label: t });
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: f, className: k, "data-ds-check": "party-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-party-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Il,
      {
        name: y,
        party: n,
        disabled: l,
        error: d === "error",
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ e("span", { className: "mds-party-field-error mds-type-caption", children: o("party.choose") }) : null,
    p ? /* @__PURE__ */ e(
      El,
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
function Il({
  name: t,
  party: n,
  disabled: a,
  error: r,
  onOpen: i,
  hasValue: s,
  onClearValue: l
}) {
  const { isPressed: d, pressProps: m } = O({ onPress: i, disabled: a }), h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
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
        children: n ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e(ke, { size: "sm", value: n.label }),
          /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    s ? /* @__PURE__ */ e(ye, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(Qe, { size: 20 }) }) : null
  ] });
}
function El({
  label: t,
  value: n,
  items: a,
  mode: r,
  loading: i,
  onPick: s,
  onDismiss: l
}) {
  const [d, m] = B(""), h = H(null);
  Y(() => {
    h.current?.querySelector("input")?.focus();
  }, []);
  const f = d.trim().toLowerCase(), u = f ? a.filter((k) => k.label.toLowerCase().includes(f)) : a, g = f && a.some((k) => k.label.trim().toLowerCase() === f), p = d.trim(), b = p !== "" && !g;
  return /* @__PURE__ */ e(be, { label: t, onDismiss: l, children: /* @__PURE__ */ c("div", { ref: h, className: "mds-party-sheet", children: [
    /* @__PURE__ */ e(
      ga,
      {
        label: t,
        placeholder: o("search.in", { area: t }),
        value: d,
        onChange: m
      }
    ),
    i ? /* @__PURE__ */ e("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Vl.map((k) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ e(F, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] })
    ] }, k)) }) : u.length === 0 && !b ? a.length === 0 ? /* @__PURE__ */ e(kt, { label: o("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": t, children: [
      b ? /* @__PURE__ */ e(
        _l,
        {
          name: p,
          role: r,
          onPick: () => s({ value: p, label: p })
        }
      ) : null,
      u.map((k) => /* @__PURE__ */ e(
        Rl,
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
function Rl({
  party: t,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = O({ onPress: a }), s = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("div", { className: s, role: "option", "aria-selected": n, children: /* @__PURE__ */ e(
    Ge,
    {
      label: t.label,
      caption: t.caption,
      leading: t.label,
      value: t.debt !== void 0 ? /* @__PURE__ */ e(le, { value: t.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ e(Te, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...i
    }
  ) });
}
function _l({
  name: t,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = O({ onPress: a }), s = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), l = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", d = o("party.add", { name: t, role: o(l) }), m = o("party.srAdd", { name: t, role: o(l) });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: s,
      "aria-label": m,
      ...i,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ e(jt, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const sm = [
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
function om({
  label: t,
  items: n,
  value: a,
  direction: r = "out",
  onChange: i,
  disabled: s = !1,
  state: l = "idle",
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(!1), b = [
    "mds-fund-picker",
    l === "error" ? "mds-fund-picker--error" : "",
    s ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: f, id: m, style: h, className: b, "data-count": n.length, "data-ds-check": "fund-picker", ...u, children: [
    n.length === 1 ? /* @__PURE__ */ e(Dl, { fund: n[0], direction: r, disabled: s, onOpen: () => p(!0) }) : n.length <= 4 ? /* @__PURE__ */ e(
      Fl,
      {
        label: t,
        items: n,
        value: a,
        disabled: s,
        onChange: i
      }
    ) : /* @__PURE__ */ e(ee, { children: /* @__PURE__ */ e(
      Ol,
      {
        label: t,
        fund: n.find((k) => k.value === a),
        disabled: s,
        onOpen: () => p(!0)
      }
    ) }),
    l === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-picker-error mds-type-caption", children: o("fund.choose") }) : null,
    g ? /* @__PURE__ */ e(
      zl,
      {
        label: t,
        items: n,
        value: a,
        onPick: (k) => {
          i?.(k), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function Dl({
  fund: t,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = O({ onPress: r, disabled: a }), l = [
    "mds-fund-single",
    i ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: l, disabled: a, ...s, children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: t.leading }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-prefix mds-type-label", children: o(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-name mds-type-body-strong", children: t.label })
  ] });
}
function Fl({
  label: t,
  items: n,
  value: a,
  disabled: r,
  onChange: i
}) {
  const { hidden: s } = qe();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-chips-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": t, children: n.map((l) => /* @__PURE__ */ e(
      ql,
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
function ql({
  fund: t,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: i
}) {
  const { isPressed: s, pressProps: l } = O({ onPress: i, disabled: r || t.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = t.label;
  if (t.balance !== void 0) {
    const h = Ce(t.balance, { hidden: a, texts: fe() });
    m = o("fund.srChip", { name: m, balance: h.aria });
  }
  return t.disabled && (m = o("fund.srChipDisabled", { name: m })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || t.disabled,
      "data-ds-exempt": "",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: t.leading }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: t.label }),
        t.balance !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ e(le, { value: t.balance }) }) : null
      ]
    }
  );
}
function Ol({
  label: t,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: i, pressProps: s } = O({ onPress: r, disabled: a }), l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    i ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ e("button", { type: "button", className: l, "aria-label": t, disabled: a, ...s, children: n ? /* @__PURE__ */ c(ee, { children: [
      /* @__PURE__ */ e("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function zl({
  label: t,
  items: n,
  value: a,
  onPick: r,
  onDismiss: i
}) {
  return /* @__PURE__ */ e(be, { label: t, onDismiss: i, children: /* @__PURE__ */ e("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": t, children: n.map((s) => {
    const l = s.disabled;
    return /* @__PURE__ */ e(
      Ge,
      {
        label: s.label,
        leading: s.leading,
        value: s.balance !== void 0 ? /* @__PURE__ */ e(le, { value: s.balance }) : void 0,
        trailing: s.value === a ? /* @__PURE__ */ e(Te, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: l,
        onPress: l ? void 0 : () => r(s.value)
      },
      s.value
    );
  }) }) });
}
const lm = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function yn({
  label: t,
  caption: n,
  value: a,
  destructive: r = !0,
  onPress: i,
  onDismiss: s,
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const u = H(null);
  return Y(() => {
    u.current?.focus();
  }, []), /* @__PURE__ */ e(
    "div",
    {
      ref: h,
      id: d,
      style: m,
      className: ["mds-confirm-sheet", l].filter(Boolean).join(" "),
      ...f,
      children: /* @__PURE__ */ c(
        be,
        {
          label: t,
          header: null,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              r ? /* @__PURE__ */ e("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ e(gn, {}) }) : null,
              /* @__PURE__ */ e("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: t }),
              /* @__PURE__ */ e("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ e(
                ge,
                {
                  ref: u,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: o("button.back")
                }
              ),
              /* @__PURE__ */ e(
                ge,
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
const dm = [
  "default",
  "focused",
  "pressed"
], Wl = {
  done: ca,
  waiting: ri,
  problem: fn,
  info: oi
}, Ul = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function we({
  tone: t,
  label: n,
  icon: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = t === "neutral" ? null : Wl[t], h = a !== void 0 ? a : m ? /* @__PURE__ */ e(m, { size: 14 }) : null, f = ["mds-status-badge", `mds-status-badge--${t}`, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { ref: l, id: i, style: s, className: f, "data-ds-check": "status-badge", ...d, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    h,
    /* @__PURE__ */ e("span", { className: "mds-status-badge-label", children: n ?? o(Ul[t]) })
  ] }, t) });
}
const cm = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], Yl = 5 * 1024 * 1024, Ut = "image/jpeg,image/png,image/webp", Gl = ["image/jpeg", "image/png", "image/webp"], $n = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function mm({
  label: t,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: i,
  disabled: s = !1,
  state: l = "idle",
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B([]), [b, k] = B(void 0), [y, w] = B(void 0), [x, v] = B(void 0), S = H(null), N = H(null), C = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", d].filter(Boolean).join(" "), A = H(""), [M, P] = B(""), T = (E) => {
    if (!E || E.length === 0) return;
    const W = [], z = [];
    for (const G of Array.from(E)) {
      if (G.size > Yl) {
        W.includes("photo.tooBig") || W.push("photo.tooBig");
        continue;
      }
      if (!Gl.includes(G.type)) {
        W.includes("photo.badType") || W.push("photo.badType");
        continue;
      }
      if (!r && n.length + z.length >= a) {
        W.includes("photo.tooMany") || W.push("photo.tooMany");
        continue;
      }
      z.push({ value: `${G.name}-${G.size}`, url: URL.createObjectURL(G), state: "uploading" });
    }
    z.length > 0 ? (p(W.filter((G) => G !== "photo.tooMany" || z.length === 0)), A.current = o("photo.srUploading"), P(A.current), i?.(r ? [z[0]] : [...n, ...z]), W.length > 0 && p(W)) : p(W);
  }, R = (E, W) => {
    const z = n.findIndex((j) => j.value === E), G = z + W;
    if (z < 0 || G < 0 || G >= n.length) return n;
    const Z = [...n];
    return [Z[z], Z[G]] = [Z[G], Z[z]], Z;
  }, V = n.find((E) => E.value === b);
  if (r) {
    const E = n[0], W = E && E.state !== "uploading" && E.state !== "failed";
    return /* @__PURE__ */ c("div", { ref: f, id: m, style: h, className: C, ...u, children: [
      /* @__PURE__ */ c("div", { className: "mds-photo-single", children: [
        E ? /* @__PURE__ */ e(
          In,
          {
            item: E,
            index: 0,
            total: 1,
            disabled: s,
            dragging: !1,
            single: !0,
            onMenu: () => k(E.value),
            onRetry: () => i?.(
              n.map((z) => z.value === E.value ? { ...z, state: "uploading" } : z)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ e(Vn, { disabled: s, onOpen: () => S.current?.click(), single: !0 }),
        W ? /* @__PURE__ */ e("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ e(
          ge,
          {
            variant: "secondary",
            size: "sm",
            disabled: s,
            "data-ds-exempt": s ? void 0 : "",
            onPress: () => S.current?.click(),
            children: o("photo.changePhoto")
          }
        ) }) : E ? null : /* @__PURE__ */ c("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ e(
            ge,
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
            ge,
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
      g.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: g.map((z) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: o($n[z]) }, z)) }) : null,
      l === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: S,
          type: "file",
          accept: Ut,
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
          accept: Ut,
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
  return /* @__PURE__ */ c("div", { ref: f, id: m, style: h, className: C, ...u, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": t, children: [
      n.length < a ? /* @__PURE__ */ e(
        Vn,
        {
          disabled: s,
          onOpen: () => S.current?.click()
        }
      ) : null,
      n.map((E, W) => /* @__PURE__ */ e(
        In,
        {
          item: E,
          index: W,
          total: n.length,
          disabled: s,
          dragging: x === E.value,
          onMenu: () => k(E.value),
          onRetry: () => i?.(
            n.map((z) => z.value === E.value ? { ...z, state: "uploading" } : z)
          ),
          onDragStart: () => v(E.value),
          onDragOver: (z) => {
            if (z !== E.value) {
              const G = n.findIndex((j) => j.value === E.value), Z = n.findIndex((j) => j.value === z);
              if (G >= 0 && Z >= 0) {
                const j = [...n];
                [j[G], j[Z]] = [j[Z], j[G]], i?.(j);
              }
            }
          },
          onDragEnd: () => v(void 0)
        },
        E.value
      ))
    ] }),
    g.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: g.map((E) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: o($n[E]) }, E)) }) : null,
    l === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: S,
        type: "file",
        accept: Ut,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (E) => {
          T(E.target.files), E.target.value = "";
        }
      }
    ),
    V ? /* @__PURE__ */ e(be, { label: t, onDismiss: () => k(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": t, children: [
      Yt(V, n) > 0 ? /* @__PURE__ */ e(xt, { label: o("photo.makeCover"), onPress: () => {
        i?.([V, ...n.filter((E) => E.value !== V.value)]), k(void 0);
      } }) : null,
      Yt(V, n) > 0 ? /* @__PURE__ */ e(xt, { label: o("photo.moveEarlier"), onPress: () => {
        i?.(R(V.value, -1)), k(void 0);
      } }) : null,
      Yt(V, n) < n.length - 1 ? /* @__PURE__ */ e(xt, { label: o("photo.moveLater"), onPress: () => {
        i?.(R(V.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ e(xt, { label: o("photo.delete"), danger: !0, onPress: () => {
        w(V.value), k(void 0);
      } })
    ] }) }) : null,
    y ? /* @__PURE__ */ e(
      yn,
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
function Yt(t, n) {
  return n.findIndex((a) => a.value === t.value);
}
function Vn({ disabled: t, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: i } = O({ onPress: n, disabled: t }), s = [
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
        /* @__PURE__ */ e(kn, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-photo-add-label mds-type-caption-strong", children: o("photo.add") })
      ]
    }
  );
}
function In({
  item: t,
  index: n,
  total: a,
  disabled: r,
  dragging: i,
  single: s,
  onMenu: l,
  onRetry: d,
  onDragStart: m,
  onDragOver: h,
  onDragEnd: f
}) {
  const u = n === 0 && !s, g = t.state === "uploading", p = t.state === "failed", b = s ? o("photo.srSingle") : u ? o("photo.srTileCover", { index: n + 1, total: a, cover: o("photo.cover") }) : o("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = O({
    onPress: () => {
    },
    onLongPress: s ? void 0 : m,
    disabled: r || g
  }), y = [
    "mds-photo-tile",
    s ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    g ? "mds-photo-photo--uploading" : "",
    p ? "mds-photo-photo--failed" : "",
    i ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return Y(() => {
    if (p) {
      const w = document.createElement("span");
      w.className = "mds-visually-hidden", w.setAttribute("role", "alert"), w.textContent = o("photo.srFailed"), document.body.appendChild(w);
      const x = window.setTimeout(() => w.remove(), 100);
      return () => {
        window.clearTimeout(x), w.remove();
      };
    }
  }, [p]), /* @__PURE__ */ c(
    "div",
    {
      className: y,
      role: s ? void 0 : "listitem",
      "aria-label": p ? o("photo.srTileFailed", { name: b }) : b,
      onPointerOver: !s && i ? (w) => {
        const x = w.currentTarget.dataset.photo;
        x && h(x);
      } : void 0,
      "data-photo": t.value,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-photo-frame", ...i ? {} : k, onPointerUp: i ? f : void 0, children: t.url ? /* @__PURE__ */ e("img", { src: t.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ e("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        u ? /* @__PURE__ */ e("span", { className: "mds-photo-cover", children: /* @__PURE__ */ e(we, { tone: "neutral", label: o("photo.cover") }) }) : null,
        !g && !p && !s ? /* @__PURE__ */ e("span", { className: "mds-photo-more", children: /* @__PURE__ */ e(ye, { label: o("photo.more"), onPress: l, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(_t, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        p ? /* @__PURE__ */ e("span", { className: "mds-photo-retry", children: /* @__PURE__ */ e(ye, { label: o("photo.retry"), onPress: d, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(ma, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function xt({ label: t, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: i } = O({ onPress: a }), s = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", role: "menuitem", className: s, ...i, children: /* @__PURE__ */ e("span", { className: "mds-photo-menu-label mds-type-body-strong", children: t }) });
}
const um = [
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
], En = 60, Xl = 50, Ql = [0.4, 0.7, 1, 0.6, 0.35];
function Kl({
  value: t,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: i = !1,
  supported: s = !0,
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const [u, g] = B(!1), [p, b] = B(0), [k, y] = B(!0), [w, x] = B(void 0), v = H(null), S = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", l].filter(Boolean).join(" "), [N, C] = B("");
  Y(() => {
    if (!u) return;
    const R = window.setInterval(() => {
      b((V) => V + 1 >= En ? (g(!1), x(o("voice.endedAtMinute")), C(o("voice.endedAtMinute")), En) : V + 1);
    }, 1e3);
    return () => window.clearInterval(R);
  }, [u]), Y(() => {
    !u && p > 0 && v.current?.focus();
  }, [u, p]);
  const A = () => {
    b(0), y(!0), x(void 0), g(!0), C(o("voice.started"));
  }, M = () => {
    g(!1), (t === void 0 || t === "") && y(!1), C(o("voice.ended"));
  }, P = `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")}`, T = p >= Xl;
  return /* @__PURE__ */ c("div", { ref: h, id: d, style: m, className: S, "data-ds-check": "voice-input", ...f, children: [
    u ? /* @__PURE__ */ c("div", { className: "mds-voice-bar", role: "status", "aria-label": o("voice.recording"), children: [
      /* @__PURE__ */ e("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Ql.map((R, V) => /* @__PURE__ */ e("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": R }, V)) }),
      /* @__PURE__ */ e("span", { className: "mds-voice-live mds-type-body", children: o("voice.recordingWord") }),
      /* @__PURE__ */ c("span", { className: T ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        P,
        T ? ` ${o("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ e(ye, { label: o("voice.stop"), onPress: M, children: /* @__PURE__ */ e(Ui, { size: 24 }) })
    ] }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      s ? /* @__PURE__ */ e(ye, { label: o("voice.start"), onPress: A, disabled: r || n === "loading", children: /* @__PURE__ */ e(pa, { size: 24 }) }) : null,
      t !== void 0 || !k || p > 0 ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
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
        /* @__PURE__ */ e(ge, { variant: "primary", onPress: () => {
        }, disabled: t === void 0 || t === "", children: o("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: o("voice.heardNothing") }),
    w ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: w }) : null,
    i ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: o("voice.permission") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: N })
  ] });
}
const hm = [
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
], Rn = Ze("quality.slide-confirm-ratio"), Jl = Ze("motion.hold-confirm.ms"), ed = Ze("motion.press-cancel-px");
function td() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const nd = { max: 0, direction: "rtl" };
function pm({
  label: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const h = H(null), f = H(null), [u, g] = B(0), [p, b] = B(!1), [k, y] = B(!1), [w, x] = B(!1), [v, S] = B(nd), [N, C] = B(!1), A = H({ x: 0, moved: !1 }), M = H(void 0), P = me(() => {
    const ae = h.current?.getBoundingClientRect(), se = f.current?.getBoundingClientRect();
    if (!ae || !se || ae.width <= se.width) return v;
    const Se = {
      max: ae.width - se.width,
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
  const T = r !== "idle", [R, V] = B(T);
  R !== T && (V(T), T || (g(0), C(!1))), Y(
    () => () => window.clearTimeout(M.current),
    []
  );
  const E = () => {
    window.clearTimeout(M.current), y(!1), x(!1), C(!0), A.current.moved = !0;
    const ae = P();
    g(ae.max), n?.();
  }, W = () => {
    y(!0), M.current = window.setTimeout(() => {
      E();
    }, Jl);
  }, z = () => {
    window.clearTimeout(M.current), y(!1);
  }, G = (ae) => {
    a || r !== "idle" || (P(), A.current = { x: ae.clientX, moved: !1 }, C(!1), b(!0), ae.currentTarget.setPointerCapture?.(ae.pointerId), W());
  }, Z = (ae) => {
    if (!p) return;
    const se = ae.clientX - A.current.x;
    Math.abs(se) > ed && (A.current.moved = !0, z());
    const Se = v.direction === "rtl" ? -se : se, Be = Math.min(Math.max(Se, 0), v.max);
    g(Be);
  }, j = (ae, se) => {
    if (!p || (ae.currentTarget.releasePointerCapture?.(ae.pointerId), b(!1), z(), N)) return;
    const Se = v.max > 0 ? u / v.max : 0;
    se && Se >= Rn ? (g(v.max), E()) : (se || (A.current.moved = !1), g(0));
  }, $ = () => {
    if (A.current.moved) {
      A.current.moved = !1;
      return;
    }
    a || r !== "idle" || p || N || (z(), x(!0));
  }, U = (ae) => {
    h.current = ae, typeof d == "function" ? d(ae) : d && (d.current = ae);
  }, D = T || N ? v.max : u, X = v.max > 0 ? D / v.max : 0, re = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    p ? "mds-slide-confirm--dragging" : "",
    k ? "mds-slide-confirm--holding" : "",
    !T && !N && X >= Rn && v.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    i
  ].filter(Boolean).join(" "), ve = {
    transform: `translateX(${(v.direction === "rtl" ? -1 : 1) * D}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: p || td() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: U,
        type: "button",
        id: s,
        style: l,
        className: re,
        disabled: a,
        "aria-disabled": T || void 0,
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
              style: { opacity: String(Math.max(1 - X, 0)) },
              children: t
            }
          ),
          /* @__PURE__ */ c(
            "span",
            {
              ref: f,
              className: "mds-slide-confirm-handle",
              style: ve,
              onPointerDown: G,
              onPointerMove: Z,
              onPointerUp: (ae) => j(ae, !0),
              onPointerCancel: (ae) => j(ae, !1),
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
      yn,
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
const fm = [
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
  style: d,
  ref: m,
  ...h
}) {
  const f = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    i === "list" ? "mds-surface--list" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: l, style: d, className: f, "data-ds-check": "surface", ...h, children: [
    n || a ? /* @__PURE__ */ c("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ e("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ e("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    t
  ] });
}
const gm = [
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
  optional: d = !1,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = [
    "mds-field",
    "mds-text-field",
    s === "error" ? "mds-text-field--error" : "",
    l ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), b = h ? `${h}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: f, className: p, "data-ds-check": "text-field", ...g, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-field-label mds-type-label", htmlFor: b, children: [
      t,
      d ? /* @__PURE__ */ e("span", { className: "mds-text-field-optional mds-type-caption", children: o("field.optional") }) : null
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
    n ? /* @__PURE__ */ c("span", { className: s === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      s === "error" ? /* @__PURE__ */ e(fn, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const bm = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Gt(t) {
  let n = 0;
  return t.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const ad = /\D+/g;
function rd(t) {
  const n = t.replace(ad, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function km({
  label: t,
  unit: n,
  items: a,
  onChange: r,
  disabled: i = !1,
  state: s = "idle",
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const u = Gt(a), [g, p] = B(null), [b, k] = B(!1), [y, w] = B(""), [x, v] = B(""), [S, N] = B(void 0), [C, A] = B(!1), M = H(0), P = g === "new" || typeof g == "number" && g === u.length - 1, T = g === "new" ? u.length > 0 && u[u.length - 1]?.to !== void 0 ? u[u.length - 1]?.to + 1 : 1 : typeof g == "number" ? u[g]?.from ?? 1 : 1, R = (D) => {
    const X = typeof D == "number" ? u[D] : void 0;
    w(X?.to !== void 0 ? String(X.to) : ""), v(X && X.price !== null && X.price !== void 0 ? String(X.price) : ""), N(void 0), A(!1), k(!1), p(D);
  }, V = () => {
    p(null), k(!1);
  }, E = o(g === "new" ? "tier.addRow" : "tier.editRow"), W = () => {
    const D = rd(y);
    return D === void 0 ? (N(P ? void 0 : o("tier.errorNeedEnd")), A(x === "" || Number(x) <= 0), { ok: !1 }) : D <= T ? (N(o("tier.errorBelow", { min: T })), A(x === "" || Number(x) <= 0), { ok: !1 }) : x === "" || Number(x) <= 0 ? (N(void 0), A(!0), { ok: !1 }) : (N(void 0), A(!1), { to: D, ok: !0 });
  }, z = () => {
    const { to: D, ok: X } = W();
    if (!X || g === null) return;
    const re = Number(x);
    let ue;
    g === "new" ? (M.current += 1, ue = [
      ...u,
      { value: `tier-${M.current}`, from: 1, to: D, price: re }
    ]) : ue = u.map((ve, ae) => ae === g ? { ...ve, to: D, price: re } : ve), r?.(Gt(ue)), V();
  }, G = () => {
    if (g === null || g === "new") return;
    const D = u.filter((X, re) => re !== g);
    r?.(Gt(D)), V();
  }, Z = (D) => D.to === void 0 ? o("tier.rangeUp", { from: D.from }) : `${o("tier.range", { from: D.from, to: D.to })} ${n}`, j = (D) => {
    const X = D.to === void 0 ? o("tier.srRangeUp", { from: D.from }) : `${o("tier.srRange", { from: D.from, to: D.to })} ${n}`, re = Ce(D.price, { texts: fe() }).aria;
    return o("tier.srRow", { range: X, price: re });
  }, $ = u.length > 0 && u[u.length - 1]?.to === void 0, U = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    s !== "idle" ? `mds-price-tier--${s}` : "",
    i ? "mds-price-tier--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: d,
      style: m,
      className: U,
      role: "group",
      "aria-label": t,
      "aria-busy": s === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...f,
      children: [
        /* @__PURE__ */ e(ia, { hidden: !1, children: s === "loading" ? /* @__PURE__ */ e("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((D) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] }, D)) }) : u.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: i,
            "aria-label": o("tier.addFirst"),
            onClick: () => R("new"),
            children: [
              /* @__PURE__ */ e(jt, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body", children: o("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ e(Ne, { children: u.map((D, X) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: i,
            "aria-label": j(D),
            "data-ds-check": X === 0 ? "price-tier-row" : void 0,
            onClick: () => R(X),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: Z(D) }),
              /* @__PURE__ */ e(le, { value: D.price })
            ]
          },
          D.value
        )) }) }),
        s === "idle" && u.length > 0 && !$ ? /* @__PURE__ */ e(
          ge,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: i,
            leading: /* @__PURE__ */ e(jt, { size: 20 }),
            onPress: () => R("new"),
            children: o("tier.addRow")
          }
        ) : null,
        g !== null ? /* @__PURE__ */ e(
          be,
          {
            variant: "form",
            label: E,
            headerActions: g !== "new" ? /* @__PURE__ */ e(
              ye,
              {
                label: o("tier.deleteRow"),
                onPress: () => k(!0),
                children: /* @__PURE__ */ e(Gi, { size: 24 })
              }
            ) : void 0,
            onDismiss: V,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ e(
                ba,
                {
                  label: o("tier.price"),
                  value: x,
                  state: C ? "error" : "idle",
                  onChange: (D) => {
                    v(D), A(!1);
                  }
                }
              ),
              /* @__PURE__ */ e(
                pt,
                {
                  label: o("tier.from"),
                  value: String(T),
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
                  onChange: (D) => {
                    w(D), N(void 0);
                  }
                }
              ),
              /* @__PURE__ */ e(ze, { label: o("tier.saveRow"), onPress: z })
            ] })
          }
        ) : null,
        b ? /* @__PURE__ */ e(
          yn,
          {
            label: o("tier.confirmTitle"),
            caption: o("tier.confirmCaption"),
            value: o("tier.deleteRow"),
            onPress: G,
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
const vm = [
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
], id = "—", sd = 3;
function od({ item: t }) {
  if (t.value === void 0 || t.value === null || t.value === "")
    return /* @__PURE__ */ c("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: [
      id,
      t.trailing ? /* @__PURE__ */ e("span", { className: "mds-key-value-trailing", children: t.trailing }) : null
    ] });
  const n = typeof t.value == "string" || typeof t.value == "number" ? (
    // §1.15-2: the TEXT rides dir="auto" inside a bdi — the block keeps
    // the container's start alignment (a left-hugging phone broke the
    // value column), while the digits' own order stays LTR.
    /* @__PURE__ */ e("bdi", { dir: "auto", children: t.value })
  ) : t.value;
  return /* @__PURE__ */ c("dd", { className: "mds-key-value-value mds-type-body", children: [
    n,
    t.trailing ? /* @__PURE__ */ e("span", { className: "mds-key-value-trailing", children: t.trailing }) : null
  ] });
}
function ld({
  items: t,
  variant: n = "default",
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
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
      ...d,
      children: a === "loading" ? Array.from({ length: sd }, (h, f) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ e(F, { variant: "caption" }) }),
        /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ e(F, { variant: "body" }) })
      ] }, f)) : t.map((h, f) => /* @__PURE__ */ c(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": f === 0 ? "key-value-pair" : void 0,
          children: [
            n === "icon" && h.icon ? (
              /* §2.1.5: الأيقونة مكان المفتاح المرئي — المفتاح نفسه
               * يبقى كلمة قارئ الشاشة، والأيقونة زخرفة دلالية مخفاة. */
              /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption mds-visually-hidden", children: h.label })
            ) : /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", children: h.label }),
            n === "icon" && h.icon ? /* @__PURE__ */ e("span", { className: "mds-key-value-icon", "aria-hidden": "true", children: h.icon }) : null,
            /* @__PURE__ */ e(od, { item: h })
          ]
        },
        h.label
      ))
    }
  );
}
const xm = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], Ca = "—", dd = 3;
function Ma(t) {
  return typeof t == "number" ? !0 : ta(t) && t.type === le;
}
function cd(t) {
  const n = t.reduce((r, i) => Math.max(r, i.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let i = !0;
    for (const s of t) {
      const l = s[r];
      if (!(l == null || l === "") && !Ma(l)) {
        i = !1;
        break;
      }
    }
    a.push(i);
  }
  return a;
}
function md({ cell: t, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return t == null || t === "" ? /* @__PURE__ */ e("td", { className: `${a} mds-data-table-cell--missing`, children: Ca }) : typeof t == "number" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: t }) }) : typeof t == "string" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "auto", className: "mds-data-table-text", children: t }) }) : /* @__PURE__ */ e("td", { className: a, children: t });
}
function ym({
  label: t,
  items: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const [m, h] = B(!1), f = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), u = n.length > 0, g = u ? n[0] : [], p = a === "loading" || a === "empty" ? [] : n.slice(1), b = cd(p), k = a === "empty" || a === "idle" && n.length <= 1, y = Math.max(g.length, 3), w = g.length > 0 ? g.length : 1, x = p.length > 0 && p[0].every((v) => Ma(v));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: f,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...d,
      children: /* @__PURE__ */ e(Ne, { className: "mds-data-table-surface", children: /* @__PURE__ */ e(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (v) => h(v.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ e("caption", { className: "mds-visually-hidden", children: t }),
            u ? /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: g.map((v) => /* @__PURE__ */ e("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: String(v) }) }, String(v))) }) }) : null,
            /* @__PURE__ */ e("tbody", { children: a === "loading" ? Array.from({ length: dd }, (v, S) => /* @__PURE__ */ e("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: y }, (N, C) => /* @__PURE__ */ e("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ e(F, { variant: "body" }) }, C)) }, S)) : k ? /* @__PURE__ */ e("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ e(
              "td",
              {
                colSpan: w,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: Ca
              }
            ) }) : p.map((v, S) => /* @__PURE__ */ e(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": S === 0 && x ? "data-table-row" : void 0,
                children: v.map((N, C) => /* @__PURE__ */ e(md, { cell: N, numeric: b[C] ?? !1 }, C))
              },
              `${S}-${v.map((N) => typeof N == "object" ? "" : String(N)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const wm = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function ud({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = Je(), u = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: l, style: d, className: u, "data-ds-check": "disclosure", ...h, children: [
    /* @__PURE__ */ c(
      "button",
      {
        type: "button",
        className: "mds-disclosure-head",
        "aria-expanded": a,
        "aria-controls": f,
        onClick: () => r?.(!a),
        children: [
          /* @__PURE__ */ e("span", { className: "mds-disclosure-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-disclosure-count", children: n }) : null,
          /* @__PURE__ */ e("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Rt, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ e("div", { className: "mds-disclosure-content", id: f, children: i }) : null
  ] });
}
const Nm = [
  "default",
  "closed",
  "open",
  "open-with-count"
], _n = 5, hd = 3;
function Ha() {
  return /* @__PURE__ */ e("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function Dn({ events: t, keyPrefix: n }) {
  const a = [];
  let r;
  for (const i of t)
    a.push(i.day !== void 0 && i.day !== r), r = i.day;
  return /* @__PURE__ */ e(ee, { children: t.map((i, s) => /* @__PURE__ */ c(na, { children: [
    a[s] ? /* @__PURE__ */ e("li", { className: "mds-activity-day mds-type-label-strong", children: i.day }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": s === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ e(Ha, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text mds-type-body", children: i.text }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time mds-type-caption", children: i.time })
        ]
      }
    )
  ] }, `${n}-${s}-${i.day ?? ""}`)) });
}
function Am({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const [d, m] = B(!1);
  if (n === "empty" || n === "idle" && t.length === 0)
    return null;
  const h = ["mds-activity-log", a].filter(Boolean).join(" "), f = n === "loading" ? [] : t.slice(0, _n), u = n === "loading" ? [] : t.slice(_n);
  return /* @__PURE__ */ c(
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
        n === "loading" ? Array.from({ length: hd }, (g, p) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ e(Ha, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text", children: /* @__PURE__ */ e(F, { variant: "body" }) }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
        ] }, p)) : /* @__PURE__ */ e(Dn, { events: f, keyPrefix: "top" }),
        u.length > 0 ? /* @__PURE__ */ e("li", { className: "mds-activity-more", children: /* @__PURE__ */ e(
          ud,
          {
            label: o("activity.fullLog"),
            caption: String(u.length),
            selected: d,
            onChange: m,
            children: /* @__PURE__ */ e("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ e(Dn, { events: u, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const Sm = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function ja({
  label: t,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  children: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = i == null, { isPressed: u, pressProps: g } = O({ onPress: () => r?.(), disabled: f }), p = !f && r !== void 0, b = ["mds-section", s].filter(Boolean).join(" "), k = ["mds-section-count", a === "waiting" ? "mds-section-count--waiting" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: m, id: l, style: d, className: b, "data-ds-check": "section", ...h, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ e("h2", { className: "mds-section-title mds-type-title-section", children: t }),
      n !== void 0 ? /* @__PURE__ */ e("span", { className: k, children: n }) : null,
      p ? /* @__PURE__ */ c(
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
const Pm = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "empty"
];
function nt(t) {
  return t == null || typeof t == "boolean" ? "" : typeof t == "string" || typeof t == "number" ? String(t) : Array.isArray(t) ? t.map(nt).join(" ") : ta(t) ? nt(t.props.children) : "";
}
function pd({
  item: t,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: i, pressProps: s } = O({ onPress: () => a?.(t), disabled: n }), l = ["mds-linked-chip", i ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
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
function fd({
  item: t,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: i, pressProps: s } = O({
    onPress: () => a?.(t),
    onLongPress: () => r?.(t),
    disabled: n
  }), l = ["mds-linked-row", i ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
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
function gd({
  types: t,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: i
}) {
  const [s, l] = B(t[0]?.value ?? ""), [d, m] = B(""), h = d.trim().toLowerCase(), f = n.filter((u) => t.length > 0 && s !== "" && u.mode !== void 0 && u.mode !== s ? !1 : h === "" || nt(u.label).toLowerCase().includes(h));
  return /* @__PURE__ */ e(be, { label: o("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    t.length > 0 ? /* @__PURE__ */ e(
      qt,
      {
        leading: t.map((u) => ({ value: u.value, label: u.label })),
        value: s,
        onChange: l,
        label: o("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ e(
      ga,
      {
        label: o("linked.add"),
        placeholder: o("search.in", { area: o("linked.section") }),
        value: d,
        onChange: m
      }
    ) : null,
    f.length === 0 ? /* @__PURE__ */ e("p", { className: "mds-linked-empty mds-type-body", children: o("linked.nothing") }) : /* @__PURE__ */ e("div", { className: "mds-linked-candidates", role: "list", "aria-label": o("linked.add"), children: f.map((u) => /* @__PURE__ */ e(na, { children: /* @__PURE__ */ e(
      bd,
      {
        item: u,
        linked: a.some((g) => g.value === u.value),
        onPick: () => i(u)
      }
    ) }, u.value)) })
  ] }) });
}
function bd({
  item: t,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: i } = O({ onPress: a }), s = [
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
function kd({
  item: t,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ e(be, { label: nt(t.label), onDismiss: n, children: /* @__PURE__ */ e("div", { className: "mds-linked-menu", role: "menu", "aria-label": o("linked.unlink"), children: /* @__PURE__ */ e(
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
function Bm({
  items: t,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: i,
  onChange: s,
  disabled: l,
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(!1), [b, k] = B(null);
  if (n === "sm" && t.length === 0)
    return null;
  const y = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    d
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ e(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      className: y,
      "data-ds-check": "linked-objects",
      ...u,
      children: /* @__PURE__ */ e("div", { className: "mds-linked-scroll", role: "list", "aria-label": o("linked.section"), children: t.map((w, x) => /* @__PURE__ */ e(
        pd,
        {
          item: w,
          disabled: l,
          onPress: i,
          probe: x === 0
        },
        w.value
      )) })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      className: y,
      "data-ds-check": "linked-objects",
      ...u,
      children: [
        t.length > 0 ? /* @__PURE__ */ e(ja, { label: o("linked.section"), caption: t.length, children: /* @__PURE__ */ e(Ne, { children: t.map((w) => /* @__PURE__ */ e(
          fd,
          {
            item: w,
            disabled: l,
            onPress: i,
            onLongPress: k
          },
          w.value
        )) }) }) : null,
        /* @__PURE__ */ e("div", { className: "mds-linked-add", children: /* @__PURE__ */ e(
          ge,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ e(gs, { size: 20 }),
            disabled: l,
            "data-ds-exempt": l ? void 0 : "",
            onPress: () => p(!0),
            children: o("linked.add")
          }
        ) }),
        g ? /* @__PURE__ */ e(
          gd,
          {
            types: a,
            linkable: r,
            linked: t,
            onDismiss: () => p(!1),
            onLink: (w) => {
              p(!1), s?.([...t, w]);
            }
          }
        ) : null,
        b ? /* @__PURE__ */ e(
          kd,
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
const Cm = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], vd = {
  offline: ua,
  locked: Ht,
  info: ha,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: Dt,
  /* The delivery reference's problem tone (O-16, DIAGNOSIS-PHONE #55):
   * WarningCircle — the tone-problem drawing — at the banner's own
   * Regular 20 register (the waiting-clock precedent; the Bold 14
   * register belongs to the badges' F8). Never the waiting clock for a
   * suspended state. */
  problem: gn
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function Ta({
  tone: t,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = vd[t];
  let u = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), u = r.slice(0, 2));
  const g = [
    "mds-inline-banner",
    `mds-inline-banner--${t}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    u && u.length > 0 ? "mds-inline-banner--actions" : "",
    s
  ].filter(Boolean).join(" "), p = f ? /* @__PURE__ */ e(f, {}) : null, b = /* @__PURE__ */ e("span", { className: "mds-inline-banner-text", children: n });
  return !u || u.length === 0 ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: g,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        p,
        b,
        i ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: i }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: g,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-inline-banner-row", children: [
          p,
          b,
          i ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: i }) : null
        ] }),
        /* @__PURE__ */ e("div", { className: "mds-inline-banner-actions", children: u.map((k, y) => /* @__PURE__ */ e(
          ge,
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
const Mm = [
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
function xd({
  label: t,
  caption: n,
  leading: a,
  onRetry: r,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = ["mds-error", s].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: f,
      "data-ds-check": "error-state",
      ...h,
      children: /* @__PURE__ */ e(
        Ta,
        {
          tone: "locked",
          label: `${o("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ e(
            ge,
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
      id: l,
      style: d,
      className: f,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...h,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ e(ua, { size: 24 }) }),
        /* @__PURE__ */ e("p", { className: "mds-error-sentence", children: t ?? o("errorState.offline") }),
        r ? /* @__PURE__ */ e("div", { className: "mds-error-action", children: /* @__PURE__ */ e(
          ge,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ e(ma, { size: 20 }),
            loading: i === "loading",
            onPress: r,
            children: o("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const Hm = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function yd({
  label: t,
  leading: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  return /* @__PURE__ */ c(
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
const jm = [
  "default",
  "inSurface"
];
function Tm({
  label: t,
  leading: n,
  value: a,
  trailing: r,
  state: i = "idle",
  onRetry: s,
  headerActions: l,
  onDismiss: d,
  onClosed: m,
  children: h,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const k = H(null);
  Y(() => {
    if (i !== "idle") return;
    const x = k.current;
    if (!x || typeof document > "u" || typeof x.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const N = document.activeElement?.querySelector(".mds-entity-mark");
    if (!N || N === x) return;
    const C = N.getBoundingClientRect(), A = x.getBoundingClientRect();
    if (C.width < 1 || C.height < 1 || A.width < 1 || A.height < 1) return;
    const M = C.left + C.width / 2 - (A.left + A.width / 2), P = C.top + C.height / 2 - (A.top + A.height / 2), T = C.width / A.width, R = C.height / A.height;
    if (Math.abs(M) < 1 && Math.abs(P) < 1 && Math.abs(T - 1) < 0.02) return;
    const V = getComputedStyle(document.documentElement), E = parseFloat(V.getPropertyValue("--mds-motion-emphasized-ms")) || 360, W = V.getPropertyValue("--mds-motion-emphasized-ease").trim() || "ease";
    x.animate(
      [
        { transform: `translate(${M}px, ${P}px) scale(${T}, ${R})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: E, easing: W, fill: "backwards" }
    );
  }, [i]);
  const y = ["mds-object-sheet", f].filter(Boolean).join(" ");
  return i === "error" ? /* @__PURE__ */ e(
    be,
    {
      label: t,
      onDismiss: d,
      onClosed: m,
      className: y,
      id: u,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: /* @__PURE__ */ e(xd, { onRetry: s })
    }
  ) : i === "loading" ? /* @__PURE__ */ c(
    be,
    {
      label: t,
      onDismiss: d,
      onClosed: m,
      className: y,
      id: u,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ e(F, { variant: "mark" }),
          /* @__PURE__ */ c("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ e(F, { variant: "body" }),
            /* @__PURE__ */ e(F, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ e(Ne, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ e(Ne, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ e(
    be,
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
      headerActions: l,
      onDismiss: d,
      onClosed: m,
      className: y,
      id: u,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...b,
      children: i === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ e(Ne, { children: /* @__PURE__ */ e(yd, {}) })
      ) : h
    }
  );
}
const Zm = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function Za({
  size: t = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = [
    "mds-google-slot",
    t === "sm" ? "mds-google-slot--sm" : "mds-google-slot--md",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: m,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...d,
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
            /* @__PURE__ */ e(Ke, { size: 16 }),
            /* @__PURE__ */ e("span", { children: o("googleSlot.error") })
          ] }) : /* @__PURE__ */ c("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ e(Ke, { size: 16 }),
            /* @__PURE__ */ e("span", { children: o("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const Lm = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function $m({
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
  return t === "sm" ? /* @__PURE__ */ c(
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
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: a,
      style: r,
      className: l,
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
          /* @__PURE__ */ e(Ht, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ e("p", { className: "mds-locked-sentence", children: o("lockedDetails.sentence") }),
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("lockedDetails.srFull") }),
          /* @__PURE__ */ e("div", { className: "mds-locked-slot", children: /* @__PURE__ */ e(Za, {}) })
        ] })
      ]
    }
  );
}
const Vm = [
  "default",
  "compact"
], Fn = ["today", "earlier"];
function qn() {
  return /* @__PURE__ */ c("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ e(F, { variant: "mark" }),
    /* @__PURE__ */ c("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ e(F, { variant: "body" }),
      /* @__PURE__ */ e(F, { variant: "caption" })
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
  ] });
}
function Im({
  items: t,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const [h, f] = B(() => /* @__PURE__ */ new Set()), [u, g] = B(() => /* @__PURE__ */ new Set()), p = H(/* @__PURE__ */ new Set());
  Y(
    () => () => {
      for (const x of p.current) clearTimeout(x);
    },
    []
  );
  const b = (x) => {
    if (x.unread === !0 && !h.has(x.value)) {
      const v = new Set(h);
      if (v.add(x.value), f(v), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        const N = new Set(u);
        N.add(x.value), g(N);
        const C = typeof document < "u" && parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-quick-ms")
        ) || 160, A = setTimeout(() => {
          p.current.delete(A), g((M) => {
            const P = new Set(M);
            return P.delete(x.value), P;
          });
        }, C);
        p.current.add(A);
      }
    }
    a?.(x);
  }, k = H(null);
  Y(() => {
    if (n === "loading") return;
    const x = k.current;
    if (!x) return;
    const v = x.closest(".mds-sheet-body");
    if (!v) return;
    const S = () => {
      const N = v.getBoundingClientRect().top;
      for (const C of x.querySelectorAll(".mds-notification-head")) {
        const A = v.scrollTop > 0 && C.getBoundingClientRect().top <= N + 1;
        C.classList.toggle("mds-notification-head--stuck", A);
      }
    };
    return S(), v.addEventListener("scroll", S, { passive: !0 }), window.addEventListener("resize", S), () => {
      v.removeEventListener("scroll", S), window.removeEventListener("resize", S);
    };
  }, [n, t]);
  const y = ["mds-notification-center", i].filter(Boolean).join(" ");
  if (n === "empty")
    return /* @__PURE__ */ e(
      be,
      {
        label: o("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: y,
        id: s,
        style: l,
        ref: d,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e(kt, { label: o("notify.empty") })
      }
    );
  if (n === "loading")
    return /* @__PURE__ */ e(
      be,
      {
        label: o("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: y,
        id: s,
        style: l,
        ref: d,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e("div", { "aria-busy": "true", className: "mds-notification-center-content", children: Fn.map((x) => /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ e("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ e(F, { variant: "caption" }) }),
          /* @__PURE__ */ c(Ne, { "aria-hidden": "true", children: [
            /* @__PURE__ */ e(qn, {}),
            /* @__PURE__ */ e(qn, {})
          ] })
        ] }, x)) })
      }
    );
  const w = Fn.map((x) => ({
    key: x,
    items: t.filter((v) => (v.mode ?? "today") === x)
  })).filter((x) => x.items.length > 0);
  return /* @__PURE__ */ e(
    be,
    {
      label: o("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: y,
      id: s,
      style: l,
      ref: d,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ e("div", { className: "mds-notification-center-content", ref: k, children: w.map((x) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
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
                label: S ? /* @__PURE__ */ c(ee, { children: [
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
const Em = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], yt = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function wd() {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ c("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ e("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { d: yt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { d: yt, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { d: yt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { d: yt, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Rm({
  children: t,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = H(null), [d, m] = B(!1);
  Y(() => {
    const f = l.current;
    if (!f) return;
    const u = () => m(f.scrollTop > 0);
    return u(), f.addEventListener("scroll", u, { passive: !0 }), () => f.removeEventListener("scroll", u);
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
            className: "mds-guest-bar" + (d ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ e(wd, {}),
              /* @__PURE__ */ e(Za, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "mds-guest-content", ref: l, children: t })
      ]
    }
  );
}
const _m = [
  "default",
  "scrolled"
];
function La({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = (u) => {
    const g = n.includes(u) ? n.filter((p) => p !== u) : [...n, u];
    a(g);
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-filter-chips", s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": i,
      "data-ds-check": "filter-chips",
      ...h,
      children: t.map((u) => /* @__PURE__ */ e(
        Nd,
        {
          chip: u,
          selected: n.includes(u.value),
          disabled: r || u.disabled === !0,
          onToggle: f
        },
        u.value
      ))
    }
  );
}
function Nd({
  chip: t,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: i, pressProps: s } = O({ onPress: () => r(t.value), disabled: a }), l = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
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
const Dm = [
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
const Fm = [
  "default",
  "inSurface"
], $t = 80, $a = je.size["dot-signal"] / 2, Ad = je.border["signal-line"], dt = $a + Ad / 2;
function Sd(t, n) {
  const a = t.length, r = Math.min(...t), s = Math.max(...t) - r, l = (h) => a === 1 ? $t - dt : dt + h / (a - 1) * ($t - 2 * dt), d = (h) => s === 0 ? n / 2 : dt + (1 - (h - r) / s) * (n - 2 * dt);
  return { points: t.map((h, f) => `${l(f).toFixed(2)},${d(h).toFixed(2)}`).join(" "), endX: l(a - 1), endY: d(t[a - 1]) };
}
function Va({
  values: t,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: i,
  fullWidth: s = !1,
  dotSize: l
}) {
  const d = i ?? je.size["sparkline-height"], m = !r && t.length >= 1 ? Sd(t, d) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${$t} ${d}`,
      width: s ? "100%" : $t,
      height: d,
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
        ) : /* @__PURE__ */ e("circle", { className: a, cx: m.endX, cy: m.endY, r: $a }) : null
      ]
    }
  );
}
function qm({
  leading: t,
  label: n,
  state: a = !1,
  caption: r,
  value: i,
  trailing: s,
  draft: l,
  tone: d = "start",
  onPress: m,
  disabled: h = !1,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const { isPressed: k, pressProps: y } = O({ onPress: () => m?.(), disabled: h }), { hidden: w } = qe(), x = l !== void 0, v = i != null && typeof i != "string", S = i === void 0 ? fe().missingGlyph : v ? i : w && x ? fe().hiddenGlyph : i, N = [
    "mds-tile",
    `mds-tile--${d}`,
    k ? "mds-tile--pressed" : "",
    h ? "mds-tile--disabled" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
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
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          t ? /* @__PURE__ */ e("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ e("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          l ? /* @__PURE__ */ e("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
            Va,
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
const Om = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Pd(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function Bd({ value: t }) {
  const { hidden: n } = qe(), r = t === void 0 ? fe().missingGlyph : n ? fe().hiddenGlyph : null, { whole: i, cents: s } = Pd(t ?? fe().missingGlyph), l = (t ?? "").length > 9, [d, m] = B(!1), h = H(null);
  return De(() => {
    const g = h.current, p = g?.closest(".mds-hero-amount") ?? g?.parentElement;
    if (!p || !g) return;
    const b = document.createElement("span");
    b.className = "mds-hero-value-measure mds-hero-value mds-type-display-hero", b.setAttribute("aria-hidden", "true"), b.dir = "ltr", b.textContent = r !== null ? r : `${i}${s}`;
    const k = g.parentElement?.querySelector(":scope > .mds-hero-unit");
    k && b.appendChild(k.cloneNode(!0)), g.appendChild(b);
    const y = b.offsetWidth > p.clientWidth + 1;
    b.remove(), m((w) => w === y ? w : y);
  }), /* @__PURE__ */ e("span", { ref: h, className: `mds-hero-value ${l || d ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero"}`, children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ e("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ e("span", { className: "mds-hero-value-whole", children: i }),
    s ? /* @__PURE__ */ e("span", { className: "mds-hero-value-cents", children: s }) : null
  ] }) }) });
}
function Cd({ values: t }) {
  const { hidden: n } = qe();
  return /* @__PURE__ */ e("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
    Va,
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
function zm({
  label: t,
  value: n,
  variant: a = "number",
  loading: r = !1,
  trailing: i,
  direction: s,
  debt: l,
  draft: d,
  onDismiss: m,
  onChange: h,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const { isPressed: k, pressProps: y } = O({ onPress: () => m?.() }), { hidden: w } = qe(), x = a === "status", v = w && n !== void 0 && !x, S = [
    "mds-hero-surface",
    x ? "mds-hero-surface--status" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "section",
    {
      ref: p,
      id: u,
      style: g,
      className: S,
      "data-ds-check": "hero-surface",
      "aria-busy": r || void 0,
      ...b,
      children: [
        /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-hero-label", children: t }),
          x ? null : /* @__PURE__ */ e(Ro, { className: "mds-hero-toggle", onChange: h })
        ] }),
        r ? (
          /* §2.2's states (ج5): the SAME surface, with a skeleton for the
              value (size.skeleton-hero) and for one line — the real value
              never joins the page while loading, and the region is
              aria-busy (23.17). */
          /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ e("p", { className: "mds-hero-amount", children: /* @__PURE__ */ e(F, { variant: "hero" }) }),
            /* @__PURE__ */ e("p", { className: "mds-hero-line", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
          ] })
        ) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ c("p", { className: "mds-hero-amount", children: [
            x ? (
              /* ج5 (§2.2): the status words at title-screen (28/36/600) in
                  on-anchor — words, no cents split, no glyph, no drop. */
              /* @__PURE__ */ e("span", { className: "mds-hero-visual", children: /* @__PURE__ */ e("span", { className: "mds-hero-value mds-hero-value--status", children: n }) }, "status")
            ) : /* @__PURE__ */ c("span", { className: "mds-hero-visual", "aria-hidden": v || void 0, children: [
              /* @__PURE__ */ e(Bd, { value: n }),
              i && n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-hero-unit", children: i }) : null
            ] }, v ? "hidden" : "shown"),
            v ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: fe().hidden }) : null
          ] }),
          s || l ? (
            /* 1.7 ت2.3 + §2.2.3 (ج5): ONE line — the diff (caption 13/20/400
                on-anchor-secondary), then « · », then the source link
                (caption-strong 13/20/600 on-anchor, underline) at the line's
                end. */
            /* @__PURE__ */ c("p", { className: "mds-hero-line", children: [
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
          d ? /* @__PURE__ */ e(Cd, { values: d }) : null
        ] })
      ]
    }
  );
}
const Wm = [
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
function Um({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: i,
  state: s,
  href: l,
  children: d,
  onPress: m,
  disabled: h = !1,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const { isPressed: k, pressProps: y } = O({ onPress: () => m?.(), disabled: h }), w = m !== void 0 || l !== void 0, x = d != null, v = l ? "a" : w ? "button" : "div", S = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    h ? "mds-object-card--disabled" : "",
    x ? "mds-object-card--with-action" : "",
    w ? "" : "mds-object-card--passive",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: u, style: g, className: ["mds-object-card-wrap", h ? "mds-object-card-wrap--disabled" : "", f].filter(Boolean).join(" "), "data-ds-check": "object-card", ...b, children: [
    /* @__PURE__ */ c(
      v,
      {
        className: S,
        href: l,
        type: v === "button" ? "button" : void 0,
        disabled: v === "button" ? h : void 0,
        ...w ? y : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ e(ke, { size: "lg", tone: n, value: typeof t == "string" ? t : a, children: typeof t == "string" ? void 0 : t }),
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
    x ? /* @__PURE__ */ e("span", { className: "mds-object-card-action", children: d }) : null
  ] });
}
const Ym = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Md(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function Hd({
  label: t,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: i,
  debt: s,
  onDismiss: l,
  loading: d = !1,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const { isPressed: p, pressProps: b } = O({ onPress: () => l?.() }), { hidden: k } = qe(), y = k && a !== void 0 && a !== null && !d, { whole: w, cents: x } = Md(y ? "—" : a ?? "—"), v = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: h, style: f, className: v, "data-ds-check": "metric", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-metric-label mds-type-label", children: t }),
    /* @__PURE__ */ e("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ e("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : y ? /* @__PURE__ */ c(ee, { children: [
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
            /* @__PURE__ */ e("bdi", { dir: "ltr", children: /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: fe().hiddenGlyph }) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: fe().hidden })
    ] }) : /* @__PURE__ */ c(ee, { children: [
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
    i && !d ? /* @__PURE__ */ e("p", { className: "mds-metric-diff", children: i }) : null,
    s && !d ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", p ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...b,
        children: s
      }
    ) : null
  ] });
}
const Gm = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function jd({ size: t, ...n }) {
  return /* @__PURE__ */ e(
    Hd,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const Xm = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], Xt = /* @__PURE__ */ new Set(), Ia = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Ia.seen = !0;
  },
  !0
);
const Td = Ze("motion.press-cancel-px"), wt = { current: null };
function Qm({
  open: t,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: i,
  children: s,
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const u = H(null), g = H(null), p = H(null), [b, k] = B(t ? "shown" : "hidden"), [y, w] = B(t);
  t !== y && (w(t), t && b !== "shown" ? k("shown") : !t && b === "shown" && k("closing"));
  const x = b !== "hidden", v = b === "closing", [S, N] = B(!1), [C, A] = B(!1), [M, P] = B(!1), [T, R] = B(0), V = H(a);
  Y(() => {
    V.current = a;
  }, [a]);
  const E = H(r);
  Y(() => {
    E.current = r;
  }, [r]);
  const W = H(null), z = H(0), G = H(0), Z = H(!1), j = H(!1), [$] = B(() => /* @__PURE__ */ Symbol("side-panel")), U = me(() => {
    const _ = g.current;
    return !_ || typeof window > "u" ? 1 : window.getComputedStyle(_).direction === "ltr" ? -1 : 1;
  }, []), D = me((_) => {
    k("hidden"), N(!1), R(0), A(!1), P(!1), Z.current = !1, W.current?.focus?.(), _ && V.current?.(), E.current?.();
  }, []), X = H(!1), re = me(() => {
    j.current || (X.current = !0, k((_) => _ === "shown" ? "closing" : _));
  }, []), ue = H(() => {
  });
  Y(() => {
    ue.current = re;
  }, [re]);
  const ve = H(U);
  Y(() => {
    ve.current = U;
  }, [U]), Y(() => {
    if (b !== "closing") return;
    const _ = X.current;
    X.current = !1;
    const he = g.current, ie = p.current;
    he && (he.style.transform = `translateX(${100 * ve.current()}%)`), ie && (ie.style.opacity = "0");
    let te = !1, K = null, de = null, pe = null;
    const ce = () => {
      te || q || (q = !0, K && de && K.removeEventListener("transitionend", de), pe !== null && clearTimeout(pe), D(_));
    };
    let q = !1;
    const Q = typeof requestAnimationFrame == "function" ? (oe) => requestAnimationFrame(oe) : (oe) => setTimeout(oe, 0), L = (typeof document < "u" && typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.("--mds-motion-exit-ms") ?? "", J = parseFloat(L), ne = Number.isNaN(J) ? 0 : Math.ceil((L.includes("ms") ? J : J * 1e3) * 4) + 120;
    return pe = setTimeout(ce, ne), Q(() => {
      if (te) return;
      if (K = g.current, !K) {
        ce();
        return;
      }
      const Ae = (typeof getComputedStyle == "function" ? getComputedStyle(K) : null)?.transitionDuration ?? "";
      if (!(Ae && Ae !== "0s" && Ae !== "")) {
        ce();
        return;
      }
      const We = String(Ae).split(",");
      let $e = 0;
      for (const Ue of We) {
        const Ve = parseFloat(Ue);
        Number.isNaN(Ve) || ($e = Math.max($e, Ue.includes("ms") ? Ve : Ve * 1e3));
      }
      de = (Ue) => {
        Ue.target === K && ce();
      }, pe !== null && clearTimeout(pe), pe = setTimeout(ce, Math.ceil($e * 1.25) + 40), K.addEventListener("transitionend", de);
    }), () => {
      te = !0, K && de && K.removeEventListener("transitionend", de), pe !== null && clearTimeout(pe);
    };
  }, [b, D]), Y(() => {
    if (!x) return;
    if (j.current = n, Xt.add($), n || Yo($), z.current = performance.now(), typeof document < "u") {
      const te = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-sheet-open-settle-ms"
      ) ?? "", K = parseFloat(te);
      G.current = Number.isNaN(K) ? 0 : te.includes("ms") ? K : K * 1e3;
    }
    let _ = null;
    const he = u.current;
    if (!n && he && typeof window < "u" && typeof document < "u" && window.getComputedStyle(he).position === "fixed") {
      _ = [];
      let ie = he.parentElement;
      for (; ie; ) {
        for (const te of Array.from(ie.parentElement?.children ?? []))
          te !== ie && te instanceof HTMLElement && !te.contains(he) && (te.setAttribute("inert", ""), _.push(te));
        ie = ie.parentElement;
      }
    }
    return () => {
      if (Xt.delete($), n || Go($), _) for (const ie of _) ie.removeAttribute("inert");
    };
  }, [x, $]), Y(() => {
    if (!x || !t || b === "closing") return;
    const _ = document.activeElement ?? null;
    _ && u.current && !u.current.contains(_) && (W.current = _);
  }, [x]), Y(() => {
    if (!x || b === "closing") return;
    const _ = g.current, he = p.current;
    _ && (_.style.transform = ""), he && (he.style.opacity = "");
    const ie = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (K) => setTimeout(() => K(performance.now()), 0), te = ie(() => {
      ie(() => N(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(te);
    };
  }, [x, b]), Y(() => {
    if (!S || !x || b === "closing" || j.current) return;
    const _ = g.current;
    if (!_) return;
    const ie = (i ? _.querySelector(
      `#${typeof CSS < "u" && CSS.escape ? CSS.escape(i) : i}`
    ) ?? document.getElementById?.(i) ?? null : null) ?? _;
    let te = !1;
    const K = () => {
      te || (te = !0, _.removeEventListener("transitionend", de), clearTimeout(Q), ie.focus?.());
    }, de = (L) => {
      L.target === _ && K();
    }, ce = (typeof getComputedStyle == "function" ? getComputedStyle(_) : null)?.transitionDuration ?? "", q = ce && ce !== "0s" && ce !== "";
    let Q = setTimeout(() => {
    }, 0);
    if (!q)
      return K(), clearTimeout(Q), () => {
      };
    let I = 0;
    for (const L of String(ce).split(",")) {
      const J = parseFloat(L);
      Number.isNaN(J) || (I = Math.max(I, L.includes("ms") ? J : J * 1e3));
    }
    return Q = setTimeout(K, Math.ceil(I * 1.25) + 40), _.addEventListener("transitionend", de), () => {
      te = !0, _.removeEventListener("transitionend", de), clearTimeout(Q);
    };
  }, [S, v, x]), Y(() => {
    if (!x || b === "closing") return;
    const _ = g.current;
    if (!_) return;
    const he = (ie) => {
      if (ie.key !== "Tab") return;
      const te = Array.from(
        _.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (q) => q.getAttribute("aria-hidden") !== "true" && !q.hasAttribute("inert") && window.getComputedStyle(q).visibility !== "hidden"
      );
      if (!te.length) return;
      const K = te[0], de = te[te.length - 1], pe = document.activeElement, ce = pe !== null && _.contains(pe);
      ie.shiftKey && (!ce || pe === K) ? (ie.preventDefault(), de.focus()) : !ie.shiftKey && (!ce || pe === de) && (ie.preventDefault(), K.focus());
    };
    return _.addEventListener("keydown", he), () => _.removeEventListener("keydown", he);
  }, [x, b]), Y(() => {
    const _ = (he) => {
      if (he.key !== "Escape" || !x || b === "closing" || j.current) return;
      const ie = g.current;
      if (!ie) return;
      let te = null;
      for (const de of Xt) te = de;
      if (te !== $) return;
      const K = ie.getBoundingClientRect();
      if (K.width > 0 && typeof document.elementFromPoint == "function") {
        const de = K.left + K.width / 2, pe = K.top + Math.min(K.height / 2, 400), ce = document.elementFromPoint(de, pe);
        if (ce && !ie.contains(ce) && !(u.current?.contains(ce) ?? !1)) return;
      }
      re();
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [x, b, $, re]);
  const ae = H(null), se = () => g.current?.getBoundingClientRect().width ?? 0, Se = (_) => {
    if (!j.current && !(_.pointerType === "mouse" && _.button !== 0) && (ae.current = {
      id: _.pointerId,
      startX: _.clientX,
      startY: _.clientY,
      lastX: _.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, b === "closing")) {
      const he = g.current;
      he && (he.style.transform = T ? `translateX(${T}px)` : "");
      const ie = p.current;
      ie && (ie.style.opacity = ""), X.current = !1, k("shown"), N(!0);
    }
  };
  Y(() => {
    const _ = (te) => {
      const K = ae.current;
      if (!K || K.id !== te.pointerId || b === "closing") return;
      const de = te.clientX - K.startX, pe = te.clientY - K.startY, ce = U();
      if (!K.locked)
        if (S && Math.abs(de) >= Td && Math.abs(de) > Math.abs(pe))
          K.locked = !0, Z.current = !0, A(!0);
        else
          return;
      const q = performance.now(), Q = q - K.lastT;
      Q > 0 && (K.velocity = ce * (te.clientX - K.lastX) / Q), K.lastX = te.clientX, K.lastT = q;
      const I = ce * de;
      let L;
      I >= 0 ? L = I : L = Math.max(-24, I * 0.25), R(L);
      const J = se(), ne = p.current;
      ne && J > 0 && (ne.style.opacity = String(Math.max(0, Math.min(1, 1 - L / J))));
    }, he = () => {
      const te = ae.current;
      if (!te || (ae.current = null, !te.locked)) return;
      A(!1);
      const K = se(), de = T, pe = K > 0 && de > K * 0.3, ce = te.velocity > 0.6;
      if (pe || ce)
        re();
      else {
        R(0), P(!0);
        const q = p.current;
        q && (q.style.opacity = "");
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
      A(!1), R(0), P(!0);
      const K = p.current;
      K && (K.style.opacity = ""), setTimeout(() => P(!1), 400);
    };
    return window.addEventListener("pointermove", _), window.addEventListener("pointerup", he), window.addEventListener("pointercancel", ie), () => {
      window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", he), window.removeEventListener("pointercancel", ie);
    };
  }, [b, S, T, U, re]);
  const Be = (_) => {
    Z.current && (_.preventDefault(), _.stopPropagation(), Z.current = !1);
  }, { density: Me } = un(), He = [
    "mds-side-panel",
    Me === "large" ? "mds-side-panel--driver" : "",
    S && !v ? "mds-side-panel--open" : "",
    v ? "mds-side-panel--closing" : "",
    C ? "mds-side-panel--dragging" : "",
    M ? "mds-side-panel--returning" : "",
    l
  ].filter(Boolean).join(" ");
  return x ? /* @__PURE__ */ c(
    "div",
    {
      ref: (_) => {
        u.current = _, _ && (_.close = () => ue.current()), typeof h == "function" ? h(_) : h && (h.current = _);
      },
      id: d,
      style: m,
      className: He,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": i,
      "data-ds-check": "side-panel",
      ...f,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            ref: p,
            className: "mds-side-panel-scrim",
            "aria-hidden": "true",
            onPointerDown: (_) => {
              wt.current = _.pointerId;
            },
            onPointerUp: (_) => {
              wt.current === _.pointerId && (wt.current = null, !(performance.now() - z.current < G.current) && re());
            },
            onPointerCancel: () => {
              wt.current = null;
            },
            onClick: () => {
              Ia.seen || performance.now() - z.current < G.current || re();
            }
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            ref: g,
            className: "mds-side-panel-panel",
            tabIndex: -1,
            style: T !== 0 ? { transform: `translateX(${T}px)` } : void 0,
            onPointerDown: Se,
            onClickCapture: Be,
            children: s
          }
        )
      ]
    }
  ) : null;
}
const Km = [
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
function Zd() {
  return {
    "--ds-motion-invite-idle": `${Fe.idle}ms`,
    "--ds-motion-invite-max-wait": `${Fe["max-wait"]}ms`,
    "--ds-motion-invite-ms": `${Fe.ms}ms`,
    "--ds-motion-invite-signal-extra": `${Fe["signal-extra"]}ms`,
    "--ds-motion-invite-offset": `${Fe.offset}px`,
    "--ds-motion-exit-sm": `${Mt}ms`
  };
}
const Ld = Ze("motion.brand.invite.tip-ms"), $d = Ze("quality.invite-tip-tap-guard-ms"), Vd = Ze("motion.press-cancel-px"), Id = [
  ".mds-sheet",
  ".mds-side-panel",
  ".mds-toast",
  '[role="dialog"]'
];
function On() {
  if (typeof document > "u") return !1;
  const t = document.activeElement;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable) || typeof window < "u" && window.scrollY > 8 || typeof navigator < "u" && navigator.onLine === !1) return !0;
  for (const n of document.querySelectorAll(".mds-context-bar--searching"))
    if (n.getClientRects().length > 0) return !0;
  for (const n of Id)
    for (const a of document.querySelectorAll(n))
      if (!a.closest("[data-ds-ask-tip]") && a.getClientRects().length && getComputedStyle(a).position === "fixed")
        return !0;
  return !1;
}
function Ed(t, n) {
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
function Jm({
  selected: t = !1,
  onPress: n,
  onLongPress: a,
  showLabel: r = !1,
  invite: i = !1,
  onInviteEnd: s,
  inviteAllowed: l,
  inviteTip: d,
  inviteTipAllowed: m,
  onInviteTipEnd: h,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const k = H(null), [y, w] = B("idle"), [x, v] = B(null), S = H(null), N = H({ inviteTip: d, inviteTipAllowed: m, onInviteTipEnd: h, onPress: n });
  Y(() => {
    N.current = { inviteTip: d, inviteTipAllowed: m, onInviteTipEnd: h, onPress: n };
  });
  const C = H([]), A = H(0), M = H(!0), P = H(!1), T = H(null), R = me(() => {
    C.current.forEach((q) => window.clearTimeout(q)), C.current = [];
  }, []), V = me(
    (q) => {
      if (!(!P.current && q !== "blocked") && (R(), !M.current)) {
        if (M.current = !0, P.current = !1, N.current.onInviteTipEnd?.(q), q === "opened" && N.current.onPress?.(), q === "blocked") {
          w("idle"), v(null);
          return;
        }
        w((Q) => Q === "idle" ? Q : "leaving"), C.current.push(window.setTimeout(() => {
          w("idle"), v(null);
        }, Mt + 60));
      }
    },
    [R]
  ), E = me(() => {
    const q = N.current;
    if (q.inviteTip && q.inviteTipAllowed !== !1) {
      if (On()) {
        q.onInviteTipEnd?.("blocked");
        return;
      }
      M.current = !1, P.current = !0, v(null), w("measuring");
    }
  }, []);
  Y(() => R, [R]);
  const [W, z] = B(!0);
  Y(() => {
    const q = () => {
      const Q = k.current?.closest(".mds-context-bar"), I = Q ? Q.getBoundingClientRect().width : document.documentElement.clientWidth || 390;
      z((L) => L === I >= 360 ? L : I >= 360);
    };
    return q(), window.addEventListener("resize", q), () => window.removeEventListener("resize", q);
  }, []);
  const [G, Z] = B(!1), j = H(r);
  Y(() => {
    const q = j.current;
    if (j.current = r, !q || r) return;
    Z(!0);
    const Q = window.setTimeout(() => Z(!1), Mt);
    return () => window.clearTimeout(Q);
  }, [r]);
  const $ = W && (r || G), [U, D] = B(!1), X = H(!1);
  Y(() => {
    X.current = U;
  });
  const [re, ue] = B(!1), [ve, ae] = B(i);
  ve !== i && (ae(i), i || ue(!1));
  const se = H(!1), Se = !i || re ? "idle" : U ? "playing" : "waiting", Be = H([]), Me = me(() => {
    Be.current.forEach((q) => window.clearTimeout(q)), Be.current = [];
  }, []), He = me(
    (q) => {
      Me();
      const Q = k.current?.querySelector("svg");
      if (Q)
        if (q)
          Q.style.transition = "none", Q.style.transform = "";
        else {
          const I = getComputedStyle(Q).transform;
          Q.style.transition = "none", Q.style.transform = I === "none" ? "" : I, Q.getBoundingClientRect(), Q.style.transition = `transform ${Mt}ms var(--ds-motion-ease-move, ease)`, Q.style.transform = "rotate(0deg)";
        }
      D(!1), X.current = !1, se.current = !1, ue(!0), s?.(q), q && E();
    },
    [Me, s, E]
  );
  Y(() => {
    if (!i) return;
    se.current = !0;
    let q = 0;
    const Q = () => (q = window.setTimeout(() => {
      if (l && !l()) {
        Be.current.push(Q());
        return;
      }
      I();
    }, Fe.idle), q), I = () => {
      D(!0), X.current = !0;
      const ne = k.current?.querySelector("svg");
      ne && (ne.style.transition = `transform ${Fe.ms}ms var(--ds-motion-ease-move, ease)`, ne.style.transform = `rotate(${Fe.turn}deg)`);
      const oe = Fe.ms + Fe["signal-extra"];
      Be.current.push(window.setTimeout(() => He(!0), oe + 20));
    }, L = () => {
      !se.current || X.current || (window.clearTimeout(q), Be.current.push(Q()));
    }, J = () => {
      se.current && document.hidden && He(!1);
    };
    return Be.current.push(Q()), Be.current.push(
      window.setTimeout(() => {
        se.current && !X.current && He(!1);
      }, Fe["max-wait"])
    ), window.addEventListener("pointerdown", L, !0), window.addEventListener("scroll", L, !0), window.addEventListener("keydown", L, !0), document.addEventListener("visibilitychange", J), () => {
      window.removeEventListener("pointerdown", L, !0), window.removeEventListener("scroll", L, !0), window.removeEventListener("keydown", L, !0), document.removeEventListener("visibilitychange", J), Me(), se.current = !1, X.current = !1;
    };
  }, [i]), De(() => {
    if (y !== "measuring") return;
    const q = k.current, Q = S.current, I = Q?.querySelector(".mds-ask-tip-body");
    if (!q || !Q || !I) {
      M.current = !0, P.current = !1, w("idle");
      return;
    }
    const L = q.querySelector(".mds-ask-symbol"), ne = (q.querySelector(".mds-ask-face") ?? q).getBoundingClientRect(), oe = L ? L.getBoundingClientRect() : ne, Ae = document.documentElement.clientWidth || ne.right, Le = getComputedStyle(q), We = parseFloat(Le.getPropertyValue("--mds-layout-screen-margin-phone")) || 16, $e = I.offsetWidth, Ue = oe.left + oe.width / 2, Ve = Math.max(We, Math.min(Ue - $e / 2, Ae - We - $e)), at = ne.bottom, _a = Math.max(0, Ue - Ve), Da = Q.offsetHeight || 24;
    if (Ed({ left: Ve, top: at + 4, width: Math.max($e, 1), height: Math.max(Da - 4, 1) }, Q)) {
      V("blocked");
      return;
    }
    v({ left: Ve, top: at, arrowX: _a }), w("showing"), A.current = performance.now(), C.current.push(window.setTimeout(() => V("timeout"), Ld));
  }, [y, V]), Y(() => {
    if (y !== "showing") return;
    const q = (ne) => {
      const oe = ne.target;
      if (!oe) return;
      const Le = S.current?.querySelector(".mds-ask-tip-body");
      Le instanceof Node && (Le === oe || Le.contains(oe)) || k.current?.contains(oe) || V("dismissed");
    }, Q = () => V("dismissed"), I = () => V("dismissed"), L = (ne) => {
      const oe = ne.target;
      oe && (oe.tagName === "INPUT" || oe.tagName === "TEXTAREA" || oe.tagName === "SELECT" || oe.isContentEditable) && V("interrupted");
    }, J = window.setInterval(() => {
      On() && V("interrupted");
    }, 250);
    return window.addEventListener("pointerdown", q, !0), window.addEventListener("scroll", Q, !0), window.addEventListener("keydown", I, !0), document.addEventListener("focusin", L, !0), () => {
      window.clearInterval(J), window.removeEventListener("pointerdown", q, !0), window.removeEventListener("scroll", Q, !0), window.removeEventListener("keydown", I, !0), document.removeEventListener("focusin", L, !0);
    };
  }, [y, V]);
  const _ = (q) => {
    if (q.stopPropagation(), T.current = { x: q.clientX, y: q.clientY }, performance.now() - A.current < $d) {
      V("dismissed");
      return;
    }
  }, he = (q) => {
    q.stopPropagation();
    const Q = T.current;
    if (T.current = null, !Q) return;
    Math.hypot(q.clientX - Q.x, q.clientY - Q.y) < Vd ? V("opened") : V("dismissed");
  }, ie = me(() => {
    if (P.current) {
      V("opened");
      return;
    }
    X.current && He(!1), n?.();
  }, [He, n, V]), { isPressed: te, pressProps: K } = O({ onPress: ie, onLongPress: a }), de = me(
    (q) => {
      q.key !== "Enter" && q.key !== " " || (q.preventDefault(), X.current && He(!1), n?.());
    },
    [He, n]
  ), pe = o(t ? "sr.askUnread" : "sr.ask"), ce = me(
    (q) => {
      k.current = q, typeof p == "function" ? p(q) : p && (p.current = q);
    },
    [p]
  );
  return /* @__PURE__ */ c(
    "button",
    {
      ref: ce,
      id: u,
      type: "button",
      className: ["mds-ask-button", f].filter(Boolean).join(" "),
      "aria-label": pe,
      "data-ds-check": "ask-button",
      "data-pressed": te ? "" : void 0,
      "data-ds-invite": Se === "idle" ? void 0 : Se,
      "data-ds-ask-labeled": $ ? "" : void 0,
      "data-ds-ask-label-fold": G ? "true" : void 0,
      style: { ...Zd(), ...g },
      onKeyDown: de,
      ...K,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ask-face", children: [
          /* @__PURE__ */ c("span", { className: "mds-ask-symbol", children: [
            /* @__PURE__ */ e(Et, { size: 24 }),
            t ? /* @__PURE__ */ e("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
          ] }),
          $ ? /* @__PURE__ */ e("span", { className: "mds-ask-label", children: o("ask.label") }) : null
        ] }),
        y !== "idle" ? /* @__PURE__ */ c(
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
                  onPointerDown: _,
                  onPointerUp: he,
                  children: d
                }
              )
            ]
          }
        ) : null
      ]
    }
  );
}
const eu = [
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
function tu({
  value: t = 0,
  label: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { isPressed: m, pressProps: h } = O({ onPress: a }), f = mn(t, aa.unread), u = n ?? (t > 0 ? o("sr.notificationsCount", { counted: f }) : o("sr.notifications")), g = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    t > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: l,
      id: i,
      style: s,
      type: "button",
      className: g,
      "aria-label": u,
      "data-ds-check": "notifications-button",
      ...d,
      ...h,
      children: [
        /* @__PURE__ */ e(Sr, {}),
        t > 0 ? /* @__PURE__ */ e("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const nu = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
], Rd = Ze("size.bar-button");
function au({
  label: t,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: i,
  target: s = "sheet",
  appearance: l = "default",
  unread: d = !1,
  expanded: m,
  onPress: h,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const { isPressed: k, pressProps: y } = O({ onPress: h }), w = l === "bar", x = l === "panel", [v, S] = B(!1), N = H(null);
  De(() => {
    if (!w) return;
    const P = N.current;
    if (!P) return;
    const T = document.createElement("span");
    T.className = "mds-project-switcher-measure mds-project-switcher-text", T.setAttribute("aria-hidden", "true");
    const R = document.createElement("span");
    R.className = "mds-project-switcher-name mds-type-label-strong", R.textContent = t;
    const V = document.createElement("span");
    V.className = "mds-project-switcher-role", V.textContent = n ?? "", T.append(R, V), P.appendChild(T);
    const E = T.offsetHeight > Rd + 1;
    T.remove(), S((W) => W === E ? W : E);
  });
  const C = [
    "mds-project-switcher",
    w ? "mds-project-switcher--bar" : "",
    x ? "mds-project-switcher--panel" : "",
    k ? "mds-project-switcher--pressed" : "",
    f
  ].filter(Boolean).join(" "), A = w ? !1 : s === "panel" || x ? !0 : !a, M = w ? d ? o("account.entryNameUnread", {
    name: o("account.entryName", { line1: t, line2: n ?? "" })
  }) : o("account.entryName", { line1: t, line2: n ?? "" }) : void 0;
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
      id: u,
      style: g,
      type: "button",
      className: C,
      "data-ds-check": "project-switcher",
      "aria-label": M,
      "aria-haspopup": w || s === "panel" ? "dialog" : void 0,
      "aria-expanded": m,
      ...b,
      ...y,
      children: [
        w ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-tile", "aria-hidden": "true", "data-ds-check": "project-switcher-bar" }) : null,
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-mark", children: [
          /* @__PURE__ */ e(
            ke,
            {
              size: "sm",
              variant: w ? "surface" : "canvas",
              value: t,
              src: r === "person" ? i : void 0
            }
          ),
          w && d ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-dot", "aria-hidden": "true", "data-ds-check": "project-switcher-bar-dot" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-text", ref: w ? N : void 0, children: [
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
const ru = [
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
], _d = Ze("quality.search-debounce-ms"), Dd = Ze("motion.exit.ms");
function iu({
  leading: t,
  trailing: n,
  variant: a = "sub",
  caption: r = !1,
  label: i,
  search: s,
  query: l,
  results: d,
  recent: m,
  onRecentPress: h,
  onRecentRemove: f,
  searchState: u = "idle",
  applied: g,
  onClearApplied: p,
  onMore: b,
  className: k,
  id: y,
  style: w,
  ref: x,
  children: v,
  ...S
}) {
  const [N, C] = B(!1), [A, M] = B(""), [P, T] = B(null), R = H(null), V = H(null), E = H(null), W = H(null), z = H(null), G = H(null), Z = H({ L: 0, R: 0 }), j = H(null), $ = H(!0), U = Je(), [D, X] = B(!1);
  De(() => {
    const L = V.current;
    if (!L || typeof ResizeObserver > "u") return;
    const J = Ze("size.row-text-min-width"), ne = () => X(L.getBoundingClientRect().width < J);
    ne();
    const oe = new ResizeObserver(ne);
    return oe.observe(L), () => oe.disconnect();
  }, [N, i]);
  const re = me(
    (L) => {
      C(!1), T(null), M(""), G.current !== null && clearTimeout(G.current), L && s?.onCancel?.();
    },
    [s]
  ), ue = me(() => {
    j.current !== null && (window.clearTimeout(j.current), j.current = null), re($.current);
  }, [re]), ve = me(
    (L) => {
      if (!N) return;
      if ($.current = L, typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        re(L);
        return;
      }
      const { L: ne, R: oe } = Z.current;
      T({ mode: "closing", L: ne, R: oe }), j.current !== null && window.clearTimeout(j.current), j.current = window.setTimeout(ue, Dd + 120);
    },
    [N, re, ue]
  );
  Y(
    () => () => {
      j.current !== null && window.clearTimeout(j.current);
    },
    []
  ), Y(() => {
    if (!N) return;
    const L = (J) => {
      J.key === "Escape" && ve(!0);
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [N, ve]);
  const ae = () => {
    A && (G.current !== null && clearTimeout(G.current), s?.onQueryChange?.(A), s?.onSubmit?.(A));
  }, se = () => {
    if (N) return;
    let L = 0, J = 0;
    const ne = E.current?.getBoundingClientRect(), oe = z.current;
    if (ne && oe) {
      const Ae = window.getComputedStyle(oe), Le = oe.getBoundingClientRect(), We = parseFloat(Ae.paddingLeft) || 0, $e = parseFloat(Ae.paddingRight) || 0;
      L = Math.max(0, ne.left - (Le.left + We)), J = Math.max(0, Le.right - $e - ne.right);
    }
    Z.current = { L, R: J }, M(l ?? ""), Oa(() => {
      C(!0), T({ mode: "from", L, R: J });
    }), s?.onOpen?.(), R.current?.focus(), requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        T((Ae) => Ae && Ae.mode === "from" ? { ...Ae, mode: "open" } : Ae);
      });
    });
  }, Se = (L) => {
    M(L), G.current !== null && clearTimeout(G.current), G.current = setTimeout(() => s?.onQueryChange?.(L), _d);
  }, { isPressed: Be, pressProps: Me } = O({ onPress: se }), { isPressed: He, pressProps: _ } = O({ onPress: () => ve(!0) }), { isPressed: he, pressProps: ie } = O({ onPress: b }), { pressProps: te } = O({ onPress: () => ve(!0) }), { isPressed: K, pressProps: de } = O({
    onPress: () => {
      M(""), G.current !== null && clearTimeout(G.current), s?.onQueryChange?.(""), R.current?.focus();
    }
  }), { pressProps: pe } = O({ onPress: () => s?.onQueryChange?.(A) }), { pressProps: ce } = O({ onPress: () => p?.() }), q = [
    "mds-context-bar",
    a === "main" ? "mds-context-bar--main" : "",
    r ? "mds-context-bar--scrolled" : "",
    N ? "mds-context-bar--searching" : "",
    k
  ].filter(Boolean).join(" "), Q = N && (u !== "idle" || !!d), I = N && !A && !!m?.length;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (L) => {
        z.current = L, typeof x == "function" ? x(L) : x && (x.current = L);
      },
      id: y,
      style: w,
      className: q,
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
                  ref: E,
                  type: "button",
                  className: [
                    "mds-context-bar-box",
                    "mds-context-bar-box--search",
                    D ? "mds-context-bar-box--icon-hidden" : "",
                    Be ? "mds-context-bar-box--pressed" : ""
                  ].filter(Boolean).join(" "),
                  "aria-label": i,
                  "aria-describedby": U,
                  "aria-hidden": N || void 0,
                  inert: N || void 0,
                  ...Me,
                  children: [
                    D ? null : /* @__PURE__ */ e(da, { size: 20 }),
                    /* @__PURE__ */ e("span", { ref: V, className: "mds-context-bar-name", children: i }),
                    /* @__PURE__ */ e("span", { id: U, className: "mds-context-bar-hint", children: o("search.openHint", { screen: i }) })
                  ]
                }
              )
            }
          ) : /* @__PURE__ */ e("h1", { className: "mds-context-bar-h1", children: /* @__PURE__ */ e("span", { ref: V, className: "mds-context-bar-name mds-context-bar-name--bare", children: i }) }),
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
              onTransitionEnd: (L) => {
                L.propertyName === "clip-path" && P?.mode === "closing" && ue();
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
                    ..._,
                    children: /* @__PURE__ */ e(ot, {})
                  }
                ),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: R,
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
                    ...de,
                    children: /* @__PURE__ */ e(Qe, {})
                  }
                ) : null
              ]
            }
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-context-bar-end", "aria-hidden": N || void 0, children: [
          n,
          a === "sub" && b ? /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: [
                "mds-context-bar-more",
                he ? "mds-context-bar-more--pressed" : ""
              ].filter(Boolean).join(" "),
              "aria-label": o("sr.more"),
              ...ie,
              children: /* @__PURE__ */ e(_t, {})
            }
          ) : null
        ] }),
        N ? /* @__PURE__ */ c("div", { className: "mds-context-bar-below", children: [
          /* @__PURE__ */ e("div", { className: "mds-context-bar-scrim", ...te }),
          I ? /* @__PURE__ */ e("div", { className: "mds-context-bar-recent", children: m.slice(0, 5).map((L) => /* @__PURE__ */ e(Fd, { text: L, onPress: h, onRemove: f }, L)) }) : null,
          Q ? /* @__PURE__ */ c("div", { className: "mds-context-bar-panel", "aria-live": "polite", children: [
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
                  ...pe,
                  children: o("button.retry")
                }
              )
            ] }) : null,
            d
          ] }) : null
        ] }) : g ? /* @__PURE__ */ c("div", { className: "mds-context-bar-applied", children: [
          /* @__PURE__ */ e("span", { className: "mds-context-bar-applied-text mds-type-caption", children: o("search.applied", { query: g }) }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-context-bar-applied-clear",
              "aria-label": o("sr.clearSearch"),
              ...ce,
              children: /* @__PURE__ */ e(Qe, { size: 20 })
            }
          )
        ] }) : null
      ]
    }
  );
}
function Fd({
  text: t,
  onPress: n,
  onRemove: a
}) {
  const { isPressed: r, pressProps: i } = O({ onPress: () => n?.(t) }), { pressProps: s } = O({ onPress: () => a?.(t) });
  return /* @__PURE__ */ c("div", { className: ["mds-context-bar-recent-row", r ? "mds-context-bar-recent-row--pressed" : ""].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ c("button", { type: "button", className: "mds-context-bar-recent-hit", ...i, children: [
      /* @__PURE__ */ e("span", { className: "mds-context-bar-recent-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(fa, { size: 20 }) }),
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
const su = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled",
  "mainVariant",
  "mainTabletMargin",
  "mainFlushPair"
];
function qd({ value: t }) {
  const n = typeof t == "number" ? t : null, a = n === null ? null : n >= 100 ? "99+" : String(n);
  return /* @__PURE__ */ e("span", { className: "mds-tab-badge", "aria-hidden": "true", children: a === null ? null : /* @__PURE__ */ e("span", { className: "mds-tab-badge-text", children: a }) });
}
function ou({
  label: t,
  selected: n = !1,
  icon: a,
  badge: r,
  badgeLabel: i,
  onPress: s,
  className: l,
  ref: d,
  ...m
}) {
  const { isPressed: h, pressProps: f } = O({ onPress: s }), u = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    h ? "mds-tab--pressed" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: d,
      type: "button",
      role: "tab",
      className: u,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      "aria-label": r !== void 0 && r !== !1 && i ? i : void 0,
      tabIndex: n ? 0 : -1,
      "data-badge": r !== void 0 && r !== !1 ? typeof r == "number" ? "number" : "dot" : void 0,
      ...m,
      ...f,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tab-capsule", "aria-hidden": "true", children: [
          r !== void 0 && r !== !1 ? /* @__PURE__ */ e(qd, { value: r }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tab-icon", children: /* @__PURE__ */ e(a, { size: 24, weight: n ? "fill" : "regular" }) })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-tab-label", children: t })
      ]
    }
  );
}
function lu({
  children: t,
  value: n,
  onChange: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = qa.toArray(t), h = m.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), f = n ?? 0;
  return /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      "data-ds-check": "tab-bar",
      ...d,
      children: m.map((u, g) => {
        if (u && typeof u == "object" && "props" in u) {
          const p = u.props, b = h ? p.selected === !0 : g === f;
          return {
            ...u,
            props: { ...p, selected: b, onPress: () => {
              p.onPress?.(), a?.(g);
            } }
          };
        }
        return u;
      })
    }
  );
}
const du = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function cu({
  label: t,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const h = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: d, id: s, style: l, className: h, "data-ds-check": "page-header", ...m, children: [
    n,
    /* @__PURE__ */ e("h2", { className: "mds-page-header-title", children: t }),
    r ? /* @__PURE__ */ e("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const mu = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], Od = {
  draft: o("saveState.draft"),
  sending: o("saveState.sending"),
  saved: o("saveState.saved"),
  failed: o("saveState.failed")
};
function uu({
  saveState: t,
  className: n,
  id: a,
  style: r,
  ref: i,
  ...s
}) {
  const l = oa(t === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${t}`,
    t === "sending" && !l ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "span",
    {
      ref: i,
      id: a,
      style: r,
      className: d,
      role: t === "failed" ? "alert" : void 0,
      "aria-busy": t === "sending" || void 0,
      "data-ds-check": "save-state",
      ...s,
      children: [
        t === "draft" ? /* @__PURE__ */ e(di, { size: 14 }) : t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ e(ca, { size: 14 }) }) : t === "failed" ? /* @__PURE__ */ e(fn, { size: 14 }) : null,
        /* @__PURE__ */ e("span", { className: "mds-save-state-text", children: Od[t] }),
        t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("sr.saveSaved") }) : null,
        t === "failed" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("sr.saveFailed") }) : null
      ]
    }
  );
}
const hu = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function pu({
  label: t,
  trailing: n,
  onDismiss: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = H(null), h = H(0), f = H(0), u = n ? 5e3 : 3e3;
  Y(() => (h.current = u, f.current = Date.now(), m.current = window.setTimeout(() => a?.(), u), () => {
    m.current && window.clearTimeout(m.current), m.current = null;
  }), [t, u]);
  const g = () => {
    m.current && (window.clearTimeout(m.current), m.current = null, h.current -= Date.now() - f.current);
  }, p = () => {
    m.current || (f.current = Date.now(), m.current = window.setTimeout(() => a?.(), Math.max(0, h.current)));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: g,
      onBlur: p,
      "data-ds-check": "toast",
      ...d,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-toast-text", children: t }),
        n ? /* @__PURE__ */ e("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const fu = ["default", "withAction", "focusedPaused"];
function gu({
  label: t,
  caption: n,
  value: a,
  direction: r,
  mark: i,
  draft: s = !1,
  time: l,
  onPress: d,
  onLongPress: m,
  state: h = "idle",
  disabled: f = !1,
  trailing: u,
  className: g,
  id: p,
  style: b,
  ref: k,
  ...y
}) {
  const { isPressed: w, pressProps: x } = O({ onPress: d, onLongPress: m, disabled: f });
  if (h === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: p, style: b, ref: k, children: [
      /* @__PURE__ */ e(ke, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
    ] });
  const v = [
    "mds-movement-row",
    "mds-object-row",
    w ? "mds-object-row--pressed" : "",
    f ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    g
  ].filter(Boolean).join(" "), S = [
    o(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    t,
    n,
    a == null ? o("money.ariaMissing") : "",
    s ? o("state.draft") : l ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      id: p,
      style: b,
      type: "button",
      className: v,
      disabled: f,
      "aria-label": S,
      "data-ds-check": "movement-row",
      ...x,
      ...y,
      children: [
        /* @__PURE__ */ e(
          ke,
          {
            value: i,
            children: i === void 0 ? r === "in" ? /* @__PURE__ */ e(Qi, { size: 24 }) : /* @__PURE__ */ e(Ji, { size: 24 }) : null
          }
        ),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(le, { value: a, flow: r }) }),
          /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ e(we, { tone: "waiting", label: o("state.draft") }) : u ?? l })
        ] })
      ]
    }
  );
}
const bu = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function ku({
  from: t,
  to: n,
  caption: a,
  value: r,
  mark: i,
  time: s,
  onPress: l,
  onLongPress: d,
  state: m = "idle",
  disabled: h = !1,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const { isPressed: k, pressProps: y } = O({ onPress: l, onLongPress: d, disabled: h });
  if (m === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: u, style: g, ref: p, children: [
      /* @__PURE__ */ e(ke, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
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
    f
  ].filter(Boolean).join(" "), x = [
    o("sr.transferFrom", { from: t, to: n }),
    a,
    r == null ? o("money.ariaMissing") : "",
    s ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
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
        /* @__PURE__ */ e(ke, { value: i, children: i === void 0 ? /* @__PURE__ */ e(Bi, { size: 24 }) : null }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            t,
            /* @__PURE__ */ e("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: o("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(le, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const vu = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], zd = {
  cash: yi,
  bank: Ni,
  wallet: Si
};
function xu({
  label: t,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: i = !1,
  onPress: s,
  state: l = "idle",
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const { hidden: g } = qe(), p = l === "loading", b = zd[n], { isPressed: k, pressProps: y } = O({ onPress: s, disabled: p }), w = [
    t,
    o("fund.balanceWord"),
    i ? o("sr.fundHasDraft") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), x = [
    "mds-card-shell",
    "mds-fund-card",
    k ? "mds-card-shell--pressed" : "",
    p ? "mds-fund-card--loading" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: m,
      style: h,
      className: x,
      "aria-label": w,
      disabled: p,
      "data-ds-check": "fund-card",
      ...y,
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ e(ke, { size: "sm", children: /* @__PURE__ */ e(b, { size: 16 }) }),
          /* @__PURE__ */ e("span", { className: "mds-fund-card-name mds-type-body-strong", children: t }),
          i ? /* @__PURE__ */ e("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-fund-card-balance", children: p ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e(F, { variant: "hero" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] }) : g ? /* @__PURE__ */ e(le, { value: a, size: "lg" }) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e(le, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ e("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const yu = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function zn(t) {
  if (t == null) return null;
  const n = String(t).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Wd({
  value: t,
  total: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const { hidden: m } = qe(), h = m && a !== "loading", f = a === "loading", u = zn(t), g = zn(n), p = g !== null && g > 0 && u !== null && u >= 0, b = p ? Math.min(u, g) : 0, k = p ? g : 1, y = Math.round(b / k * 1e3) / 10, w = Math.max(k - b, 0), x = [
    "mds-payment-progress",
    h ? "mds-payment-progress--hidden" : "",
    f ? "mds-payment-progress--loading" : "",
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
      role: h || f ? void 0 : "progressbar",
      "aria-label": o("sr.debtProgress", {
        paid: Ce(t, { texts: fe() }).aria,
        total: Ce(n, { texts: fe() }).aria
      }),
      "aria-valuenow": h || f ? void 0 : y,
      "aria-valuemin": h || f ? void 0 : 0,
      "aria-valuemax": h || f ? void 0 : 100,
      "aria-busy": f || void 0,
      ...d,
      children: h ? /* @__PURE__ */ e("span", { className: "mds-payment-progress-hidden mds-type-caption", children: fe().hidden }) : /* @__PURE__ */ c(ee, { children: [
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
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(le, { value: b / 1e3 }) }),
          " · ",
          o("payment.remaining"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(le, { value: w / 1e3 }) })
        ] })
      ] })
    }
  );
}
const wu = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function Nu({
  label: t,
  value: n,
  debt: a,
  caption: r,
  paid: i,
  total: s,
  tone: l,
  markTone: d,
  mark: m = !0,
  action: h,
  onPress: f,
  state: u = "idle",
  className: g,
  id: p,
  style: b,
  ref: k,
  ...y
}) {
  const { hidden: w } = qe(), x = u === "loading", { isPressed: v, pressProps: S } = O({ onPress: f, disabled: x }), N = a === "owed-to-you" ? "forYou" : "againstYou";
  if (x)
    return /* @__PURE__ */ e("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: p, style: b, ref: k, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ e(ke, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
    ] }) });
  const C = [
    t,
    Ce(n, { debt: N, texts: fe() }).aria,
    r,
    i !== void 0 && s !== void 0 ? o("sr.debtProgress", {
      paid: Ce(i, { texts: fe() }).aria,
      total: Ce(s, { texts: fe() }).aria
    }) : "",
    l === "overdue" ? o("debt.overdue") : "",
    l === "done" ? o("debt.settled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), A = [
    "mds-card-shell",
    "mds-debt-card",
    v ? "mds-card-shell--pressed" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      type: "button",
      id: p,
      style: b,
      className: A,
      "aria-label": C,
      "data-ds-check": "debt-card",
      ...S,
      ...y,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          m ? /* @__PURE__ */ e(ke, { tone: d, value: t }) : null,
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(le, { value: n, debt: N }) }),
            l === "overdue" ? /* @__PURE__ */ e(we, { tone: "waiting", label: o("debt.overdue") }) : null,
            l === "done" ? /* @__PURE__ */ e(we, { tone: "done", label: o("debt.settled") }) : null
          ] })
        ] }),
        !w && i !== void 0 && s !== void 0 && l !== "done" ? /* @__PURE__ */ e("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ e(Wd, { value: i, total: s }) }) : null,
        l !== "done" && h ? /* @__PURE__ */ e("span", { className: "mds-debt-card-action", children: h }) : null
      ]
    }
  );
}
const Au = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Wn({
  label: t,
  counted: n,
  value: a,
  loading: r,
  compact: i,
  colRef: s
}) {
  return /* @__PURE__ */ c("span", { ref: s, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ e("span", { className: "mds-debt-summary-label mds-type-label", children: t }),
    r ? /* @__PURE__ */ e(F, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). */
      /* @__PURE__ */ e(le, { value: a, size: i ? "md" : "lg" })
    ),
    r ? /* @__PURE__ */ e(F, { variant: "caption" }) : /* @__PURE__ */ e("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function Su({
  forYou: t,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = a === "loading", [h, f] = B([!1, !1]), u = H([null, null]), g = H(null), p = H(""), b = H(0), k = H(() => {
  }), y = me(() => {
    const v = g.current;
    if (!v || m) return;
    const N = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(v.clientWidth)}`, C = N !== p.current;
    if (p.current = N, C) {
      b.current = 0, f([!1, !1]), b.current < 4 && (b.current += 1, requestAnimationFrame(() => k.current()));
      return;
    }
    let A = !1;
    const M = [!1, !1];
    u.current.forEach((P, T) => {
      P && P.getBoundingClientRect().width > v.clientWidth + 1 && (M[T] = !0, A = !0);
    }), f((P) => {
      const T = [P[0] || M[0], P[1] || M[1]];
      return T[0] === P[0] && T[1] === P[1] ? P : T;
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
    Ce(t.value, { texts: fe() }).aria,
    t.counted
  ].join(" "), x = [
    o("debt.againstYou"),
    Ce(n.value, { texts: fe() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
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
      ...d,
      children: [
        /* @__PURE__ */ e(
          Wn,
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
          Wn,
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
const Pu = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Ud(t) {
  return o(`badge.${t}`);
}
function Bu({
  label: t,
  caption: n,
  value: a,
  time: r,
  tone: i,
  badge: s,
  cancelled: l = !1,
  action: d,
  onPress: m,
  state: h = "idle",
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const k = h === "loading", y = k || l, { isPressed: w, pressProps: x } = O({ onPress: m, disabled: y });
  if (k)
    return /* @__PURE__ */ e("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: u, style: g, ref: p, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ e(ke, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-order-card-head", children: /* @__PURE__ */ e(F, { variant: "caption" }) })
    ] }) });
  const v = [
    t,
    n,
    a != null ? Ce(a, { texts: fe() }).aria : "",
    r,
    s ? s.props.label ?? "" : i ? Ud(i) : "",
    l ? o("badge.cancelled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), S = [
    "mds-card-shell",
    "mds-order-card",
    w ? "mds-card-shell--pressed" : "",
    l ? "mds-order-card--cancelled" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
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
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ e(ke, { value: t }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-order-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(le, { value: a }) }) : null
        ] }),
        r || i || s ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Dt, { size: 16 }) }) : null,
          /* @__PURE__ */ e("span", { children: r }),
          s ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: s }) : i ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ e(we, { tone: i }) }) : null
        ] }) : null,
        !l && d ? /* @__PURE__ */ e("span", { className: "mds-order-card-action", children: d }) : null
      ]
    }
  );
}
const Cu = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function Yd(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Gd(t, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], i = n < 3 ? t - 1 : t;
  return (i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + r[n - 1] + a) % 7;
}
function Mu({
  items: t,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: i,
  header: s,
  state: l = "idle",
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const g = l === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      role: "radiogroup",
      className: ["mds-week-strip", s ? "mds-week-strip--manage" : "", d].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...u,
      children: [
        s ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ c("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ e(
              ye,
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
              ye,
              {
                label: o("manage.srNextWeek"),
                onPress: s.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ e(Xe, { size: 20 })
              }
            )
          ] })
        ) : null,
        t.map((p) => {
          const b = Yd(p.date);
          if (!b) return null;
          const k = Gd(b.y, b.m, b.d), y = n === p.date, w = a === p.date, x = p.items ?? 0, v = o(`day.${k}`) ?? String(k), S = o(`month.${b.m}`) ?? String(b.m), N = [
            `${v} ${b.d} ${S}`,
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
              disabled: g || void 0,
              onClick: () => i?.(p.date),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-week-strip-name mds-type-micro", children: v }),
                /* @__PURE__ */ e("span", { className: "mds-week-strip-mark", children: b.d }),
                !g && x > 0 ? /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: s ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" })
                ) : x <= 3 ? Array.from({ length: x }, (C, A) => /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" }, A)) : /* @__PURE__ */ e("span", { className: "mds-week-strip-count mds-type-micro", children: x }) }) : /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            p.date
          );
        })
      ]
    }
  );
}
const Hu = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Xd(t) {
  const n = `badge.${t}`;
  return o(n);
}
const rt = 64;
function Qd(t) {
  return Ja({ h: t, m: 0 });
}
function ju({
  items: t,
  min: n = 8,
  max: a = 20,
  now: r,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = i === "loading", u = Array.from({ length: Math.max(0, a - n) }, (k, y) => n + y), g = (k) => (k / 60 - n) * rt;
  if (!f && t.length === 0)
    return /* @__PURE__ */ e(kt, { label: o("agenda.emptyDay") });
  const p = [...t].sort((k, y) => k.hour * 60 + (k.startMinutes ?? 0) - (y.hour * 60 + (y.startMinutes ?? 0))), b = [];
  return p.forEach((k, y) => {
    const w = k.hour * 60 + (k.startMinutes ?? 0), x = k.minutes ? w + k.minutes : w, v = b.find((S) => w < S.end && x > S.start);
    v ? (v.items.push(y), v.end = Math.max(v.end, x)) : b.push({ start: w, end: x, items: [y] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-day-timeline", f ? "mds-day-timeline--loading" : "", s].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: u.map((k) => /* @__PURE__ */ e("div", { className: "mds-day-timeline-hour", children: Qd(k) }, k)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": o("sr.timelineItems"),
            style: { height: u.length * rt },
            children: f ? /* @__PURE__ */ e("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: rt, insetInline: 0, height: rt * 1.5 }, children: /* @__PURE__ */ e(F, { variant: "body" }) }) : /* @__PURE__ */ c(ee, { children: [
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
                      const v = p[w], S = v.hour * 60 + (v.startMinutes ?? 0), N = v.minutes ? S + v.minutes : S, C = [
                        v.time,
                        v.label,
                        v.tone && v.tone !== "neutral" ? Xd(v.tone) : ""
                      ].filter(Boolean).join(o("sr.listSeparator"));
                      return v.minutes ? /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": C,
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
                      ) : /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": C,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: g(S) - g(k.start),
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
              r !== void 0 && r >= n * 60 && r <= a * 60 ? /* @__PURE__ */ e("div", { className: "mds-day-timeline-now", style: { top: g(r) }, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-day-timeline-now-dot" }) }) : null
            ] })
          }
        )
      ]
    }
  );
}
const Tu = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function Zu({
  items: t,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: i,
  mark: s = !0,
  state: l = "idle",
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const g = l === "loading", p = t.filter((x) => x.rows.length > 0), b = H(null), [k, y] = B(!1);
  De(() => {
    const x = b.current;
    if (!x) return;
    const v = () => {
      const N = x.scrollHeight > x.clientHeight + 1;
      y((C) => C === N ? C : N);
    };
    if (v(), typeof ResizeObserver > "u") return;
    const S = new ResizeObserver(v);
    return S.observe(x), Array.from(x.children).forEach((N) => S.observe(N)), () => S.disconnect();
  }, [p.length, g]), Y(() => {
    if (!r || !b.current) return;
    const x = b.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    x instanceof HTMLElement && (b.current.scrollTop = x.offsetTop);
  }, [r]);
  const w = () => {
    !i || !b.current || b.current.scrollTop < b.current.clientHeight && i();
  };
  return g ? /* @__PURE__ */ e("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: m, style: h, ref: f, ...u, children: [0, 1].map((x) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "caption" }) }),
    /* @__PURE__ */ c(Ne, { children: [
      /* @__PURE__ */ e(Ge, { label: "…", leading: /* @__PURE__ */ e(F, { variant: "mark" }), value: /* @__PURE__ */ e(F, { variant: "caption" }) }),
      /* @__PURE__ */ e(Ge, { label: "…", leading: /* @__PURE__ */ e(F, { variant: "mark" }), value: /* @__PURE__ */ e(F, { variant: "caption" }) })
    ] })
  ] }, x)) }) : p.length === 0 ? /* @__PURE__ */ e(kt, { label: o("agenda.emptyAll") }) : /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", d].filter(Boolean).join(" "),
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
            children: p.map((x) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": x.label, children: [
              /* @__PURE__ */ c("h4", { className: "mds-agenda-list-heading", children: [
                /* @__PURE__ */ e("span", { children: x.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count", children: [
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
                  trailing: v.badge ?? (v.tone ? /* @__PURE__ */ e(we, { tone: v.tone }) : void 0),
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
const Lu = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function $u({
  items: t,
  value: n,
  step: a,
  onChange: r,
  state: i = "idle",
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = i === "loading", u = t.some((g) => g.slots.length > 0);
  return !f && !u ? /* @__PURE__ */ e(kt, { label: o("slot.empty") }) : /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-slot-picker", s].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...h,
      children: t.map((g) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ e("p", { className: "mds-slot-picker-group-label", children: g.label }),
        f ? /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (p, b) => /* @__PURE__ */ e(F, { variant: "caption" }, b)) }) : /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": g.label, children: g.slots.map((p) => {
          const b = g.disabled?.includes(p) ?? !1, k = n === p;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": k,
              "aria-label": b ? `${p} ${o("sr.slotUnavailable")}` : p,
              disabled: b,
              className: ["mds-slot-picker-slot", k ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(p),
              children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: p })
            },
            p
          );
        }) })
      ] }, g.label))
    }
  );
}
const Vu = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function Kd({
  items: t,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = Math.max(0, Math.min(n, t.length - 1)), m = t[d]?.label ?? "", h = [
    o("sr.statusTrackStages"),
    o("sr.statusTrackStep", { n: d + 1, m: t.length }),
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
      children: /* @__PURE__ */ e("div", { className: "mds-status-track-row", "aria-hidden": "true", children: t.map((f, u) => {
        const g = u === d ? "current" : u < d ? "done" : "", p = u === d && f.tone === "problem";
        return /* @__PURE__ */ c(
          "div",
          {
            className: [
              "mds-status-track-step",
              g ? `mds-status-track-step--${g}` : "",
              p ? "mds-status-track-step--problem" : ""
            ].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-status-track-dot-row", children: /* @__PURE__ */ e("span", { className: "mds-status-track-dot" }) }),
              /* @__PURE__ */ e("span", { className: "mds-status-track-label mds-type-micro", children: f.label })
            ]
          },
          `${f.label}-${u}`
        );
      }) })
    }
  );
}
const Iu = ["early", "mid", "last", "problem"];
function Jd(t) {
  const n = `badge.${t}`;
  return o(n);
}
function Eu({
  label: t,
  caption: n,
  time: a,
  tone: r,
  badge: i,
  driver: s,
  action: l,
  onPress: d,
  state: m = "idle",
  className: h,
  id: f,
  style: u,
  ref: g,
  ...p
}) {
  const b = m === "loading", { isPressed: k, pressProps: y } = O({ onPress: d, disabled: b });
  if (b)
    return /* @__PURE__ */ e("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: f, style: u, ref: g, children: /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ e(ke, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] })
    ] }) });
  const w = [
    `${o("delivery.to")} ${t}`,
    n,
    a,
    i ? i.props.label ?? "" : "",
    r && r !== "neutral" ? Jd(r) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: g,
      type: "button",
      id: f,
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
      ...p,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
          s ? /* @__PURE__ */ e(ke, { value: s }) : /* @__PURE__ */ e(ke, { children: /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ e(wr, { size: 24 }) }) }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: `${o("delivery.to")} ${t}` }),
            n ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          i || (r ? /* @__PURE__ */ e(we, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Dt, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: a })
        ] }) : null,
        l ? /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-action", children: l }) : null
      ]
    }
  );
}
const Ru = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function _u({
  label: t,
  caption: n,
  value: a,
  inList: r = !0,
  result: i,
  accept: s,
  reject: l,
  state: d = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = d === "rejected", b = d === "accepting", k = d === "loading", y = [
    o("quote.offerFrom", { label: t }),
    o("quote.approved"),
    Ce(a, { texts: fe() }).aria,
    o("quote.resultSentence"),
    p ? o("quote.rejected") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      role: "group",
      "aria-label": y,
      className: [
        "mds-card-shell",
        "mds-quote-card",
        p ? "mds-quote-card--rejected" : "",
        k ? "mds-quote-card--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "quote-card",
      ...g,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ e(ke, { tone: "done", value: t }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-quote-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            p ? /* @__PURE__ */ e(we, { tone: "neutral", label: o("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ e(le, { value: a, size: "lg" }),
          /* @__PURE__ */ e("span", { className: "mds-quote-card-result mds-type-caption", children: i ?? o("quote.resultSentence") })
        ] }),
        r && !p ? /* @__PURE__ */ c("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ e("span", { "aria-hidden": b || void 0, className: b ? "mds-quote-card--await" : "", children: s }),
          l
        ] }) : null
      ]
    }
  );
}
const Du = ["inList", "inSheet", "accepting", "rejected"];
function ec({ className: t, ...n }) {
  return /* @__PURE__ */ e(
    Kd,
    {
      className: ["mds-job-track", t].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const Fu = ["running", "problem"];
function qu({
  label: t,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: i,
  result: s,
  decided: l,
  state: d = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = d === "loading", b = t ?? o("issue.title"), k = [
    b,
    ...n.map((y) => `${y.key}: ${y.value}`),
    a === "driver" ? o("issue.awaitingOwner") : ""
  ].join(o("sr.listSeparator") + " ");
  return /* @__PURE__ */ e(
    Ne,
    {
      ref: u,
      id: h,
      style: f,
      role: "group",
      "aria-label": k,
      className: ["mds-issue-proposal-card", p ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...g,
      children: p ? /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "body" }) }),
        /* @__PURE__ */ c(ft, { children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ji, { size: 20 }) }),
          /* @__PURE__ */ e("span", { children: b })
        ] }),
        /* @__PURE__ */ e(ft, { children: /* @__PURE__ */ e("dl", { className: "mds-issue-proposal-card-list", children: n.map((y) => /* @__PURE__ */ c("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ e("dt", { className: "mds-type-caption", children: y.key }),
          /* @__PURE__ */ e("dd", { className: "mds-type-body", children: y.value })
        ] }, y.key)) }) }),
        a === "owner" ? l !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: l }) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            i
          ] }),
          s ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: s }) : null
        ] }) : /* @__PURE__ */ e(we, { tone: "waiting", label: o("issue.awaitingOwner") })
      ] })
    }
  );
}
const Ou = ["owner", "driver", "decided", "loading"];
function Nt(t) {
  return `+962${t.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Un(t, n) {
  const a = `https://wa.me/${t.replace("+", "")}`;
  if (!n) return a;
  const r = encodeURIComponent(n).slice(0, 1e3);
  return `${a}?text=${r}`;
}
function Ea({
  value: t,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: i = !1,
  showNumber: s = !1,
  message: l,
  whatsAppLabel: d,
  channels: m = "both",
  canCall: h = !0,
  placement: f = "inline",
  primaryChannel: u,
  status: g,
  disabled: p = !1,
  numberLine: b = "top",
  onBeforeOpen: k,
  className: y,
  id: w,
  style: x,
  ref: v,
  ...S
}) {
  const N = Nt(t), [C, A] = B(!1), [M, P] = B(!1), [T, R] = B(null), [V, E] = B(null), [W, z] = B(!1), G = async () => {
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
  const Z = V ? Nt(V) : N, j = T !== null, $ = W ? { text: o("contact.numberError"), icon: null } : g ?? null, U = (re) => (ue) => {
    !k || V || (ue.preventDefault(), R(re), z(!1), k().then((ve) => {
      E(ve), R(null);
      const ae = re === "call" ? `tel:${Nt(ve)}` : Un(Nt(ve), l);
      window.open(ae, re === "whatsapp" ? "_blank" : "_self");
    }).catch(() => {
      R(null), z(!0);
    }));
  }, D = /* @__PURE__ */ c(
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
      onClick: h ? U("call") : (re) => {
        re.preventDefault(), P(!0);
      },
      "aria-disabled": p || j ? "true" : void 0,
      "aria-busy": T === "call" ? "true" : void 0,
      "aria-label": o("sr.contactCall", { name: n }),
      children: [
        /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ts, { size: 20 }) }),
        o("contact.call")
      ]
    }
  ), X = /* @__PURE__ */ c(
    "a",
    {
      className: [
        "mds-button",
        u === "whatsapp" ? "mds-button--primary" : "mds-button--secondary",
        "mds-button--sm",
        "mds-contact-bar-link"
      ].join(" "),
      href: Un(Z, l),
      target: "_blank",
      rel: "noreferrer",
      onClick: U("whatsapp"),
      "aria-disabled": p || j ? "true" : void 0,
      "aria-busy": T === "whatsapp" ? "true" : void 0,
      "aria-label": o("sr.contactWhatsapp", { name: n }),
      children: [
        /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(as, { size: 20 }) }),
        d || o("contact.whatsapp")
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
        f === "sticky" ? "mds-contact-bar--sticky" : "",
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
          /* @__PURE__ */ c("p", { className: "mds-contact-bar-status", children: [
            $.icon ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: $.icon }) : null,
            /* @__PURE__ */ e("span", { className: "mds-type-caption", children: $.text })
          ] })
        ) : null,
        s && b === "top" ? /* @__PURE__ */ c("div", { className: "mds-contact-bar-number", children: [
          /* @__PURE__ */ e("span", { className: "mds-contact-bar-number-text mds-type-body-strong", children: t }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-contact-bar-copy",
              onClick: G,
              "aria-label": o("contact.copyNumber", { name: n }),
              "data-ds-check": "contact-copy",
              children: C ? /* @__PURE__ */ e(Te, { size: 20, "aria-hidden": "true" }) : /* @__PURE__ */ e(An, { size: 20, "aria-hidden": "true" })
            }
          ),
          C ? /* @__PURE__ */ e("span", { role: "status", className: "mds-contact-bar-copied mds-type-caption", children: o("contact.copied") }) : null
        ] }) : null,
        /* @__PURE__ */ e("div", { className: "mds-contact-bar-row", children: m === "call" ? D : u === "whatsapp" ? (
          /* 2.1.7 ق2: the primary channel's button is first and filled */
          /* @__PURE__ */ c(ee, { children: [
            X,
            D
          ] })
        ) : u === "call" ? /* @__PURE__ */ c(ee, { children: [
          D,
          X
        ] }) : d ? (
          /* 2.3.1 order rule: a custom WhatsApp label comes FIRST */
          /* @__PURE__ */ c(ee, { children: [
            X,
            D
          ] })
        ) : /* @__PURE__ */ c(ee, { children: [
          D,
          X
        ] }) }),
        s && b === "bottom" ? (
          /* 2.1.7 (M-09): the compact number line UNDER the pair —
              space-12 above it; a 24-visible row (the number
              caption-strong bdi + the copy text button (sm) with copy 16); the
              copy button's 48 touch extends 12 above and below the row,
              touching neither the buttons nor the TabBar (ق5). After
              copying: SelectedIcon (check-draw), no Toast, «نُسخ الرقم»
              announced politely. */
          /* @__PURE__ */ c("div", { className: "mds-contact-bar-number mds-contact-bar-number--bottom", children: [
            /* @__PURE__ */ e("span", { className: "mds-contact-bar-number-text mds-type-caption-strong", dir: "ltr", children: V ?? t }),
            /* @__PURE__ */ c(
              ge,
              {
                variant: "text",
                size: "sm",
                className: "mds-contact-bar-number-copy",
                "aria-label": o("contact.copyNumber", { name: n }),
                onPress: G,
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-contact-bar-status-icon", "aria-hidden": "true", children: C ? /* @__PURE__ */ e(Te, { size: 16 }) : /* @__PURE__ */ e(An, { size: 16 }) }),
                  o("contact.copyNumberAction")
                ]
              }
            ),
            C ? /* @__PURE__ */ e("span", { role: "status", className: "mds-visually-hidden", children: o("contact.copiedSr") }) : null
          ] })
        ) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null,
        M ? (
          /* 2.3.1 ق4: a real Sheet (the house pattern — Escape and the
             backdrop close it THE USER'S WAY, 23.11); the copy button
             keeps the sheet open (the user may still read the number). */
          /* @__PURE__ */ c(
            be,
            {
              label: o("contact.callSheetTitle", { name: n }),
              variant: "detail",
              onDismiss: () => P(!1),
              children: [
                /* @__PURE__ */ e("bdi", { className: "mds-contact-bar-sheet-number mds-type-number-lg", children: t }),
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-sheet-hint mds-type-body", children: o("contact.cannotCallHere") }),
                /* @__PURE__ */ c("div", { className: "mds-contact-bar-sheet-actions", children: [
                  /* @__PURE__ */ e(
                    ge,
                    {
                      variant: "primary",
                      onPress: G,
                      children: o(C ? "contact.copied" : "contact.copyNumberAction")
                    }
                  ),
                  /* @__PURE__ */ e(
                    ge,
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
const zu = ["plain", "market", "driver", "locked"];
function Wu({
  mode: t,
  value: n,
  onChange: a,
  error: r,
  readOnly: i = !1,
  density: s = "regular",
  action: l,
  state: d = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = d === "loading", b = !!n, k = [
    o("evidence.title"),
    t === "photo" ? o(b ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    t === "code" ? o(n ? "evidence.entered" : "evidence.codeLabel") : "",
    t === "owner" ? o("evidence.ownerSentence") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      role: "group",
      "aria-label": k,
      className: [
        "mds-evidence-slot",
        s === "large" ? "mds-evidence-slot--large" : "",
        p ? "mds-evidence-slot--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...g,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-evidence-slot-title", children: o("evidence.title") }),
        p ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ e(F, { variant: "body" }) }) : t === "photo" ? b ? /* @__PURE__ */ c("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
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
        ] }) : i ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: o("evidence.photoMissing") }) }) : /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": o("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(kn, { size: 24 }) }),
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
        ) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e("span", { className: "mds-evidence-slot-owner mds-type-body", children: o("evidence.ownerSentence") }),
          !i && l ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-action", children: l }) : null
        ] })
      ]
    }
  );
}
const Uu = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function Yn({
  label: t,
  value: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = !!(n && n.trim()), m = d ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-location-slot", a].filter(Boolean).join(" "),
      "data-ds-check": "location-slot",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(is, { size: 20 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-location-slot-key mds-type-label", children: t }),
          /* @__PURE__ */ e("span", { className: "mds-location-slot-address", children: d ? n : "—" })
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
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Xe, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const Yu = ["origin", "destination", "empty"];
function Gu({
  label: t,
  origin: n,
  destination: a,
  owner: r,
  phone: i,
  items: s,
  value: l,
  stage: d = "active",
  evidence: m = !1,
  action: h,
  quote: f,
  proposal: u,
  state: g = "idle",
  className: p,
  id: b,
  style: k,
  ref: y,
  ...w
}) {
  return g === "loading" ? /* @__PURE__ */ c("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: b, style: k, ref: y, ...w, children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "body" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "caption" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(F, { variant: "body" }) })
  ] }) : /* @__PURE__ */ c(
    "div",
    {
      ref: y,
      id: b,
      style: k,
      className: ["mds-driver-job", p].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...w,
      children: [
        /* @__PURE__ */ e("h3", { className: "mds-driver-job-title", children: `${o("delivery.to")} ${t}` }),
        /* @__PURE__ */ e(Yn, { label: o("delivery.fromWord"), value: n }),
        /* @__PURE__ */ e(Yn, { label: o("delivery.to"), value: a }),
        /* @__PURE__ */ e(Ea, { value: i, label: r, density: "large" }),
        /* @__PURE__ */ e(ec, { items: s, value: l }),
        d === "awaiting-owner" && u ? /* @__PURE__ */ e("div", { className: "mds-driver-job-action", children: u }) : /* @__PURE__ */ c("div", { className: "mds-driver-job-action", children: [
          d === "quoting" ? f : null,
          d === "active" && m ? m : null,
          h
        ] })
      ]
    }
  );
}
const Xu = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], tc = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, nc = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function Qu({
  tone: t,
  caption: n,
  children: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = o(tc[t]), h = a ?? (t === "waiting" ? o("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      role: "group",
      "aria-label": [m, h ?? "", t === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...d,
      children: [
        /* @__PURE__ */ e(we, { tone: nc[t], label: m }),
        h ? /* @__PURE__ */ e("p", { className: "mds-driver-approval-sentence mds-type-body", children: h }) : null,
        t === "rejected" ? /* @__PURE__ */ e(ft, { children: /* @__PURE__ */ e("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const Ku = ["waiting", "approved", "rejected"];
function Ju({
  label: t,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: i,
  image: s,
  unavailable: l = !1,
  locked: d = !1,
  onPress: m,
  state: h = "idle",
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const k = h === "loading", { isPressed: y, pressProps: w } = O({ onPress: m, disabled: k });
  if (k)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: u, style: g, children: [
      /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ e(F, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ e(F, { variant: "body" }),
        /* @__PURE__ */ e(F, { variant: "caption" })
      ] })
    ] });
  const x = [
    t,
    l ? o("listing.unavailable") : d ? "" : n !== void 0 ? Ce(n, { texts: fe() }).aria : "",
    l || d || n !== void 0 ? `${a ?? ""}` : "",
    i ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
      type: "button",
      id: u,
      style: g,
      className: [
        "mds-listing-card",
        y ? "mds-listing-card--pressed" : "",
        f
      ].filter(Boolean).join(" "),
      "aria-label": x,
      "data-ds-check": "listing-card",
      ...w,
      ...b,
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
        ) : /* @__PURE__ */ e(kn, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-listing-card-title", children: t }),
          l ? /* @__PURE__ */ e(we, { tone: "neutral", label: o("listing.unavailable") }) : d ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: o("listing.from") }) : null,
            /* @__PURE__ */ e(ia, { hidden: !1, children: /* @__PURE__ */ e(le, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: o("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          i ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ e(ke, { value: i, size: "sm" }),
            /* @__PURE__ */ e("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: i })
          ] }) : null
        ] })
      ]
    }
  );
}
const eh = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], Re = 1, Qt = 4, At = 1.5, ac = 2, rc = 8, St = (t, n, a) => Math.min(a, Math.max(n, t));
function th({
  items: t,
  value: n,
  onChange: a,
  mode: r = "inline",
  bleed: i = !1,
  overlays: s,
  onDismiss: l,
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const g = H(null), p = Math.max(0, Math.min(n ?? 0, t.length - 1)), b = t.length <= 1, k = H(!1);
  Y(() => {
    const x = g.current;
    if (!x) return;
    const v = x.children[p];
    if (v && typeof x.scrollTo == "function") {
      k.current = !0;
      const S = x.children[0].offsetLeft;
      x.scrollTo({ left: v.offsetLeft - S, behavior: "smooth" }), window.setTimeout(() => {
        k.current = !1;
      }, 420);
    }
  }, [p]);
  const y = () => {
    const x = g.current;
    if (!x || !a || k.current) return;
    const v = Math.round(Math.abs(x.scrollLeft) / Math.max(x.clientWidth, 1));
    v !== p && v >= 0 && v < t.length && a(v);
  }, w = (x) => {
    const v = t.length, S = ((p + x) % v + v) % v;
    a?.(S);
  };
  return r === "viewer" ? /* @__PURE__ */ e(
    ic,
    {
      items: t,
      current: p,
      onChange: a,
      onDismiss: l,
      className: d,
      id: m,
      style: h,
      ref: f,
      ...u
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      role: "region",
      "aria-roledescription": o("sr.galleryRegion"),
      className: [
        "mds-gallery",
        b ? "mds-gallery--single" : "",
        i ? "mds-gallery--bleed" : "",
        d
      ].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...u,
      children: [
        s && (s.start || s.end) ? (
          /* §2.1.3: أزرار فوق الصورة — تتحرك معها (لا تثبت)؛ الأزرار
           * قبل الصور في ترتيب التركيز (المكوّن يركّبها المضيف). */
          /* @__PURE__ */ c("div", { className: "mds-gallery-overlays", children: [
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
        b ? null : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: t.map((x, v) => /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-gallery-dot", v === p ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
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
function ic({
  items: t,
  current: n,
  onChange: a,
  onDismiss: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const [h, f] = B(Re), [u, g] = B({ x: 0, y: 0 }), [p, b] = B("loading"), [k, y] = B(0), [w, x] = B(!1), v = H(null), S = H(null), N = H(/* @__PURE__ */ new Map()), C = H(0), A = H(Re), M = H(0), P = H(null);
  Y(() => (S.current = document.activeElement, v.current?.focus(), () => {
    const j = S.current;
    j instanceof HTMLElement && j.focus();
  }), []);
  const T = (j) => {
    if (h !== Re) return;
    const $ = n + j;
    $ >= 0 && $ < t.length && (a?.($), b("loading"));
  }, R = (j) => {
    f(($) => {
      const U = St($ * j, Re, Qt);
      return U === Re && g({ x: 0, y: 0 }), U;
    });
  }, V = () => {
    w || (x(!0), window.setTimeout(() => r?.(), 200));
  };
  Y(() => {
    const j = ($) => {
      $.key === "Escape" ? ($.stopPropagation(), V()) : $.key === "+" || $.key === "=" ? R(At) : $.key === "-" ? R(1 / At) : $.key === "ArrowLeft" ? T(1) : $.key === "ArrowRight" && T(-1);
    };
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j);
  }, [h, n]);
  const E = (j) => {
    if (N.current.set(j.pointerId, { x: j.clientX, y: j.clientY }), N.current.size === 2) {
      const [$, U] = Array.from(N.current.values());
      C.current = Math.hypot($.x - U.x, $.y - U.y), A.current = h, P.current = null;
    } else
      P.current = { x: j.clientX, y: j.clientY, zoom: h, pan: u, t: performance.now() };
  }, W = (j) => {
    if (!N.current.has(j.pointerId)) return;
    if (N.current.set(j.pointerId, { x: j.clientX, y: j.clientY }), N.current.size >= 2 && C.current > rc) {
      const [X, re] = Array.from(N.current.values()), ue = Math.hypot(X.x - re.x, X.y - re.y);
      f(St(A.current * ue / C.current, Re, Qt));
      return;
    }
    const $ = P.current;
    if (!$) return;
    const U = j.clientX - $.x, D = j.clientY - $.y;
    if ($.zoom > Re) {
      const X = ($.zoom - 1) * 160, re = ($.zoom - 1) * 120;
      g({ x: St($.pan.x + U, -X, X), y: St($.pan.y + D, -re, re) });
      return;
    }
    Math.abs(D) > Math.abs(U) && y(Math.max(0, D));
  }, z = (j) => {
    const $ = N.current.delete(j.pointerId);
    if (N.current.size > 0) return;
    const U = P.current;
    if (P.current = null, !$ || !U) return;
    const D = j.clientX - U.x, X = j.clientY - U.y;
    if (U.zoom > Re) return;
    if (Math.abs(X) > Math.abs(D)) {
      const ue = Math.max(1, performance.now() - U.t), ve = X > 0 && X / ue >= 0.6;
      X > 0 && (X > 234 || ve) && V(), y(0);
      return;
    }
    if (Math.abs(D) > 40) {
      T(D > 0 ? 1 : -1);
      return;
    }
    const re = performance.now();
    if (re - M.current < 300) {
      const ue = h === Re ? ac : Re;
      f(ue), g(ue === Re ? { x: 0, y: 0 } : u), M.current = 0;
    } else
      M.current = re;
  }, G = t[n], Z = k > 0 ? `translateY(${k}px)` : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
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
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: Z },
            onPointerDown: E,
            onPointerMove: W,
            onPointerUp: z,
            onPointerCancel: z,
            children: [
              p === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ e(gn, { size: 24 }),
                /* @__PURE__ */ e("span", { className: "mds-type-caption", children: o("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ e(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: G?.value,
                  alt: o("gallery.imageOf", { current: n + 1, total: t.length }) + (G?.caption ? `${o("sr.listSeparator")}${G.caption}` : ""),
                  style: { transform: `translate(${u.x}px, ${u.y}px) scale(${h})` },
                  onLoad: () => b("loaded"),
                  onError: () => b("failed")
                }
              ),
              p === "loading" ? /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ e("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${t.length}` }),
          /* @__PURE__ */ e(ye, { label: o("gallery.close"), onPress: V, className: "mds-gallery-viewer-close", ref: v, children: /* @__PURE__ */ e(pn, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ e(
            ye,
            {
              label: o("gallery.zoomOut"),
              disabled: h <= Re,
              onPress: () => R(1 / At),
              children: /* @__PURE__ */ e(hs, { size: 24 })
            }
          ),
          /* @__PURE__ */ e(
            ye,
            {
              label: o("gallery.zoomIn"),
              disabled: h >= Qt,
              onPress: () => R(At),
              children: /* @__PURE__ */ e(ms, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const nh = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function ah({
  items: t,
  columns: n = "range",
  unit: a,
  highlight: r,
  locked: i = !1,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  return i ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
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
  ) : /* @__PURE__ */ c(
    "table",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-price-tier-table", s].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...h,
      children: [
        /* @__PURE__ */ e("caption", { children: o("tier.tableName") }),
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: n === "from" ? /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.quantity") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.unitPrice") })
        ] }) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.from") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.to") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.pricePerUnit") })
        ] }) }) }),
        /* @__PURE__ */ e("tbody", { children: t.map((f, u) => {
          const g = u === t.length - 1, p = r === u;
          return /* @__PURE__ */ e(
            "tr",
            {
              className: p ? "mds-price-tier-table-row--yours" : void 0,
              "aria-label": p ? o("tier.highlightSr") : void 0,
              children: n === "from" ? /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  p ? /* @__PURE__ */ e("span", { className: "mds-price-tier-table-yours", children: o("tier.yours") }) : null,
                  /* @__PURE__ */ e("span", { children: o("tier.fromQty", { n: f.from, unit: a ?? "" }) })
                ] }) }),
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(le, { value: f.price, mode: "detailed" }) })
              ] }) : /* @__PURE__ */ c(ee, { children: [
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ c("span", { className: "mds-price-tier-table-qty", children: [
                  p ? /* @__PURE__ */ e("span", { className: "mds-price-tier-table-yours", children: o("tier.yours") }) : null,
                  /* @__PURE__ */ e("span", { children: f.from })
                ] }) }),
                /* @__PURE__ */ e("td", { children: g || f.to === void 0 ? o("tier.andAbove") : f.to }),
                /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(le, { value: f.price }) })
              ] })
            },
            `${f.from}-${u}`
          );
        }) })
      ]
    }
  );
}
const rh = ["plain", "locked"];
function Kt(t) {
  return t === 1 ? o("supplier.oneOffer") : t === 2 ? o("supplier.twoOffers") : t >= 3 && t <= 10 ? o("supplier.offers", { n: t }) : o("supplier.offersMany", { n: t });
}
function ih({
  label: t,
  caption: n,
  items: a,
  approved: r = !1,
  src: i,
  size: s = "md",
  link: l,
  state: d = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = d === "loading", b = [
    t,
    r ? o("quote.approved") : "",
    n ?? "",
    a !== void 0 ? Kt(a) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      "aria-label": b,
      className: [
        "mds-supplier-header",
        s === "sm" ? "mds-supplier-header--sm" : "",
        p ? "mds-supplier-header--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...g,
      children: p ? /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ e(ke, { children: /* @__PURE__ */ e(F, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e(F, { variant: "body" }),
          /* @__PURE__ */ e(F, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ e(ee, { children: s === "sm" ? (
        /* §2.1.6: سطر المورد داخل التفاصيل — علامة 44 بصورة أو حرف،
         * والاسم body-strong بسطرين، والشارة بجانبه، والرابط وحده
         * يُضغط (يفتح M-04 لا صفحة متجر). */
        /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e(ke, { value: t, src: i, size: "md", tone: r ? "done" : void 0 }),
          /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
            /* @__PURE__ */ c("span", { className: "mds-supplier-header-name mds-type-body-strong", children: [
              t,
              r ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-verified", children: o("supplier.verified") }) : null
            ] }),
            n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? Kt(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `) }) : null,
            l ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: l.href, children: [
              l.label,
              /* @__PURE__ */ e(Xe, { size: 16 })
            ] }) : null
          ] })
        ] })
      ) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ e(ke, { value: t, src: i, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e("h1", { className: "mds-supplier-header-name", children: t }),
          n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? Kt(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `) }) : null,
          l ? /* @__PURE__ */ c("a", { className: "mds-supplier-header-link", href: l.href, children: [
            l.label,
            /* @__PURE__ */ e(Xe, { size: 16 })
          ] }) : null
        ] })
      ] }) })
    }
  );
}
const sh = ["plain", "approved", "loading"];
function oh({
  items: t,
  value: n,
  caption: a,
  successMode: r = "toast",
  detailsRequiredFor: i,
  onDismiss: s,
  onChange: l,
  save: d,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, b] = B(n ?? -1), [k, y] = B(a ?? ""), [w, x] = B(!1), [v, S] = B(!1), [N, C] = B("idle"), A = i !== void 0 && p >= 0 && t[p] === i, M = () => {
    if (p < 0) {
      x(!0);
      return;
    }
    if (A && k.trim() === "") {
      S(!0);
      return;
    }
    if (r === "button") {
      l?.(p, k), C("saved");
      return;
    }
    l?.(p, k);
  };
  return /* @__PURE__ */ e(
    be,
    {
      label: o("report.title"),
      onDismiss: s,
      className: m,
      id: h,
      style: f,
      ref: u,
      "data-ds-check": "report-sheet",
      ...g,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": o("report.title"),
            children: t.map((P, T) => /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": p === T,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  b(T), x(!1);
                },
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-label mds-type-body", children: P }),
                  p === T ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 20 }) }) : null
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
        d,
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
const lh = ["idle", "chosen", "error"];
function dh({
  editing: t = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: i,
  tiers: s,
  save: l,
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(n?.label ?? ""), [b, k] = B(n?.unit ?? ""), [y, w] = B(String(n?.price ?? "")), [x, v] = B(n?.mode ?? "single"), [S, N] = B(n?.available ?? !0), [C, A] = B(n?.caption ?? ""), [M, P] = B({}), T = H(null), R = () => {
    const V = {};
    if (g.trim() || (V.name = o("editor.nameRequired")), b.trim() || (V.unit = o("editor.unitRequired")), x === "single" && !y.trim() && (V.price = o("editor.priceRequired")), P(V), Object.keys(V).length > 0) {
      T.current?.focus();
      return;
    }
    r?.({
      label: g.trim(),
      unit: b.trim(),
      mode: x,
      price: x === "single" ? Number(y) : void 0,
      items: n?.items,
      available: S,
      caption: C
    });
  };
  return /* @__PURE__ */ e(
    be,
    {
      label: o(t ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: d,
      id: m,
      style: h,
      ref: f,
      "data-ds-check": "listing-editor",
      ...u,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        i,
        /* @__PURE__ */ e(
          pt,
          {
            label: o("editor.listingName"),
            value: g,
            state: M.name ? "error" : "idle",
            caption: M.name,
            onChange: p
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
          qt,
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
          ba,
          {
            label: o("editor.pricePerUnit"),
            value: y,
            state: M.price ? "error" : "idle",
            caption: M.price,
            onChange: w
          }
        ) : s,
        /* @__PURE__ */ e(_o, { label: o("editor.available"), selected: S, onChange: N }),
        /* @__PURE__ */ e(
          gt,
          {
            label: o("editor.description"),
            caption: o("report.detailsOptional"),
            value: C,
            onChange: A
          }
        ),
        l,
        /* @__PURE__ */ e(
          ze,
          {
            label: o(t ? "editor.sendEdit" : "editor.sendReview"),
            onPress: R
          }
        )
      ] })
    }
  );
}
const ch = ["new", "editing", "tiers", "errors"], sc = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, oc = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
}, Gn = {
  draft: { tone: "neutral", icon: wo },
  inReview: { tone: "info", icon: Ao },
  needsEdits: { tone: "waiting", icon: Po },
  rejected: { tone: "problem", icon: Co },
  published: { tone: "done", icon: Ho },
  needsAvailability: { tone: "waiting", icon: To },
  hiddenUnconfirmed: { tone: "waiting", icon: Lo },
  paused: { tone: "neutral", icon: Vo },
  pausedByAdmin: { tone: "problem", icon: Eo }
}, lc = /* @__PURE__ */ new Set(["needsEdits", "rejected", "pausedByAdmin"]);
function mh({
  tone: t,
  state: n,
  label: a,
  caption: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  if (!n && !t)
    throw new Error("ListingStatusBadge: pass tone or state (one of the two is required)");
  if (n ? lc.has(n) && !r : t === "rejected" && !r)
    throw new Error("ListingStatusBadge: this state requires its reason caption (rule Q1)");
  const h = n ? a ?? "" : o(sc[t]), f = n ? Gn[n].tone : oc[t], u = n || t === "rejected" ? r : void 0;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      role: "status",
      "aria-label": [h, u ?? ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-listing-status", i].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...m,
      children: [
        n ? /* @__PURE__ */ e(we, { tone: f, label: h, icon: (() => {
          const g = Gn[n].icon;
          return /* @__PURE__ */ e(g, {});
        })() }) : /* @__PURE__ */ e(we, { tone: f, label: h }),
        u ? /* @__PURE__ */ e("span", { className: "mds-listing-status-reason mds-type-caption", children: u }) : null
      ]
    }
  );
}
const uh = ["waiting", "done", "rejected"];
function hh({
  label: t,
  caption: n,
  age: a,
  unread: r = !1,
  leading: i,
  onPress: s,
  disabled: l,
  className: d,
  id: m,
  style: h,
  ref: f,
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
      trailing: /* @__PURE__ */ c("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-age mds-type-caption", children: o("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: s,
      disabled: l,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", d].filter(Boolean).join(" "),
      id: m,
      style: h,
      ref: f,
      "data-ds-check": "review-queue-item",
      "aria-label": g,
      ...u
    }
  );
}
const ph = ["unread", "opened", "no-age"];
function fh({
  items: t,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: i,
  onChange: s,
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const [u, g] = B(() => t.checks.map(() => !1)), [p, b] = B("review"), [k, y] = B([]), [w, x] = B(""), [v, S] = B(!1), N = Je(), C = u.length > 0 && u.every(Boolean), A = () => {
    s?.("approve", { reasons: [], text: "" });
  }, M = () => {
    if (k.length === 0 && !w.trim()) {
      S(!0);
      return;
    }
    S(!1), s?.("reject", { reasons: k, text: w });
  };
  return /* @__PURE__ */ e(
    be,
    {
      label: o("decision.title"),
      onDismiss: r,
      className: l,
      id: d,
      style: m,
      ref: h,
      "data-ds-check": "decision-card",
      ...f,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: p === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ e("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ e(ja, { label: o("decision.before"), children: /* @__PURE__ */ e(Ne, { children: t.checks.map((P, T) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": u[T] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              g((R) => R.map((V, E) => E === T ? !V : V));
            },
            children: [
              /* @__PURE__ */ e("span", { className: "mds-decision-card-check-label mds-type-body", children: P }),
              u[T] ? /* @__PURE__ */ e("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 20 }) }) : null
            ]
          },
          P
        )) }) }),
        C ? null : /* @__PURE__ */ e("span", { id: N, className: "mds-decision-card-reason mds-type-caption", children: o("review.tickAllFirst") }),
        /* @__PURE__ */ e(
          ze,
          {
            label: o("review.approve"),
            onPress: A,
            disabled: !C,
            loading: a === "sending",
            describedBy: C ? void 0 : N,
            caption: o("review.reject"),
            onRetry: () => {
              i?.(), b("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ e(
          La,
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
const gh = ["fresh", "all-checked", "reject", "reject-error"];
function bh({
  items: t,
  label: n,
  caption: a,
  details: r,
  leading: i,
  state: s = "idle",
  onDismiss: l,
  onRetry: d,
  onChange: m,
  className: h,
  id: f,
  style: u,
  ref: g,
  ...p
}) {
  const [b, k] = B("review"), [y, w] = B([]), [x, v] = B(""), [S, N] = B(!1), C = () => {
    m?.("approve", { reasons: [], text: "" });
  }, A = () => {
    if (y.length === 0 && !x.trim()) {
      N(!0);
      return;
    }
    N(!1), m?.("reject", { reasons: y, text: x });
  };
  return /* @__PURE__ */ e(
    be,
    {
      label: o("driver.title"),
      onDismiss: l,
      className: h,
      id: f,
      style: u,
      ref: g,
      "data-ds-check": "driver-approval-card",
      ...p,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: b === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ e(ke, { size: "lg", value: typeof i == "string" ? i : void 0, children: typeof i == "string" ? void 0 : i }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ e(Ne, { children: r }) : null,
        /* @__PURE__ */ e(
          ze,
          {
            label: o("driverReview.approve"),
            onPress: C,
            loading: s === "sending",
            caption: o("driverReview.reject"),
            onRetry: () => {
              d?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ e(
          La,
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
const kh = ["review", "reject"];
function vh({
  label: t,
  caption: n,
  value: a,
  leading: r,
  onPress: i,
  disabled: s,
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const u = mn(a, Wa.reports), g = a >= 3 ? /* @__PURE__ */ e(we, { tone: "waiting" }) : null, p = [t, `${o("report.reasonPrefix")}${n}`, u].filter(Boolean).join(o("sr.listSeparator"));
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
      id: d,
      style: m,
      ref: h,
      "data-ds-check": "report-item",
      "aria-label": p,
      ...f
    }
  );
}
const xh = ["one", "two", "three"];
function dc({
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
const yh = ["idle"];
function wh({
  label: t,
  value: n,
  state: a = "idle",
  busy: r = !1,
  onHistory: i,
  children: s,
  onChange: l,
  onSend: d,
  onDismiss: m,
  onClosed: h,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const [k, y] = B(n ?? ""), w = H(n ?? ""), x = H(null);
  Y(() => {
    const N = n ?? "";
    N !== w.current && (w.current = N, y(N));
  }, [n]), Y(() => {
    x.current?.focus();
  }, []);
  const v = (N) => {
    w.current = N, y(N), l?.(N);
  }, S = () => {
    !k.trim() || a === "offline" || (d?.(k), y(""), w.current = "", l?.(""));
  };
  return /* @__PURE__ */ e(
    be,
    {
      label: o("ask.title"),
      hideClose: !0,
      onDismiss: m,
      onClosed: h,
      className: f,
      id: u,
      style: g,
      ref: p,
      "data-ds-check": "ask-panel",
      ...b,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: ["mds-ask-panel-header", r ? "mds-ask-panel-header--busy" : ""].filter(Boolean).join(" "), children: [
          /* @__PURE__ */ e(dc, { label: t }),
          i ? /* @__PURE__ */ e(ye, { label: o("ask.historyTitle"), onPress: i, className: "mds-ask-panel-history", children: /* @__PURE__ */ e(fa, { size: 20 }) }) : null,
          /* @__PURE__ */ e(ye, { label: o("ask.close"), onPress: m, className: "mds-ask-panel-close", children: /* @__PURE__ */ e(pn, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-conversation", children: [
          a === "offline" ? /* @__PURE__ */ e(Ta, { tone: "offline", label: o("ask.offline") }) : null,
          s
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-writing", children: [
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
          /* @__PURE__ */ e("div", { className: "mds-ask-panel-actions", children: k.trim() === "" ? /* @__PURE__ */ e(Kl, { value: void 0, onChange: v }) : /* @__PURE__ */ e(
            ye,
            {
              label: o("ask.send"),
              onPress: S,
              disabled: a === "offline",
              className: "mds-ask-panel-send",
              children: /* @__PURE__ */ e(os, { size: 24 })
            }
          ) })
        ] })
      ] })
    }
  );
}
const Nh = ["first-open", "conversation", "offline"];
function Ah({
  label: t,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", i].filter(Boolean).join(" "),
      "aria-label": `${o("ask.you")} ${t}`,
      "data-ds-check": "ask-user-message",
      ...m,
      children: [
        /* @__PURE__ */ e(ft, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ e("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ e(pa, { size: 16 }) }) : null,
          t
        ] }) }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: o("ask.notSent") }),
          /* @__PURE__ */ e(ge, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: o("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const Sh = ["sent", "voice", "error"];
function cc({ ref: t }) {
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
const Ph = ["idle"];
function Bh({
  children: t,
  state: n = "idle",
  suggestions: a,
  onSuggestion: r,
  onRetry: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  const f = Je();
  return /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-ask-answer", `mds-ask-answer--${n}`, s].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...h,
      children: [
        n === "loading" ? /* @__PURE__ */ e(cc, {}) : /* @__PURE__ */ c(ee, { children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ e("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Et, { size: 16 }) }) }),
          /* @__PURE__ */ e("span", { id: f, className: "mds-ask-answer-body", children: t }),
          n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-ask-answer-error-text mds-type-caption", children: o("ask.incomplete") }),
            /* @__PURE__ */ e(ge, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: i, children: o("ask.retry") })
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
const Ch = ["idle", "loading", "error"];
function Mh({
  label: t,
  value: n,
  items: a,
  trailing: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const [h, f] = B(!1);
  return a ? /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ c(
      Ne,
      {
        ref: d,
        id: s,
        style: l,
        className: ["mds-ask-computed", i].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...m,
        children: [
          /* @__PURE__ */ e(jd, { label: t, value: n, trailing: r }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-ask-computed-link mds-type-caption-strong",
              "aria-label": o("sr.howCalculated", { label: t }),
              onClick: () => f(!0),
              children: o("ask.howCalculated")
            }
          )
        ]
      }
    ),
    h ? /* @__PURE__ */ e(be, { label: o("ask.numberSource"), onDismiss: () => f(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ e("span", { className: "mds-ask-computed-way mds-type-caption", children: a.caption }),
      /* @__PURE__ */ e(Ne, { children: a.rows })
    ] }) }) : null
  ] }) : null;
}
const Hh = ["idle", "source-open"];
function jh({
  label: t,
  children: n,
  gone: a = !1,
  onPress: r,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const { isPressed: h, pressProps: f } = O({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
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
      ...f,
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ e("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: o("ask.gone") }) : null
      ]
    }
  );
}
const Th = ["live", "gone"];
function Zh({
  tone: t = "neutral",
  label: n,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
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
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ha, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const Lh = ["permission", "data"];
function mc({
  label: t,
  value: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  return /* @__PURE__ */ e(
    ye,
    {
      ref: l,
      id: i,
      style: s,
      label: o("sr.askAbout", { label: t }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...d,
      children: /* @__PURE__ */ e(Et, { size: 16 })
    }
  );
}
const $h = ["idle"];
function Vh({
  label: t,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: i,
  className: s,
  id: l,
  style: d,
  ref: m,
  ...h
}) {
  return /* @__PURE__ */ c(
    Ne,
    {
      ref: m,
      id: l,
      style: d,
      className: ["mds-chart-card", `mds-chart-card--${a}`, s].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-card-summary mds-type-title-card", children: t }),
          r ? /* @__PURE__ */ e(mc, { label: i ?? (typeof t == "string" ? t : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ e(F, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-empty mds-type-body", children: o("chart.empty") }) : n })
      ]
    }
  );
}
const Ih = ["idle", "loading", "empty"];
function Xn(t, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(t) / r * 100).toFixed(2)}%`;
}
function Eh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = H(null), [m, h] = B(null), [f, u] = B("all"), g = H(() => {
  }), p = t.map((A) => A.value), b = Math.min(0, ...p), k = Math.max(0, ...p), y = Math.max(k - b, 1), w = b < 0 ? `${(k - 0) / y * 100}%` : "100%", x = b < 0, v = t.length - 1, S = t.some((A) => A.incomplete);
  De(() => {
    const A = d.current;
    if (!A || t.length < 2 || A.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const P = () => {
      const R = d.current;
      if (!R) return;
      const E = R.querySelectorAll(".mds-chart-bars-label")[0], W = E?.querySelector(".mds-chart-bars-label-text");
      !E || !W || u(W.scrollWidth > E.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = P, P(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const T = new MutationObserver(P);
    return T.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => T.disconnect();
  }, [t]);
  const N = (A) => {
    g.current();
    const M = d.current;
    if (!M) return;
    const P = M.getBoundingClientRect(), T = (A - P.left) / P.width, R = Math.min(t.length - 1, Math.max(0, Math.floor(T * t.length)));
    h(R);
  }, C = t.map(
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
      "aria-label": C,
      "data-ds-check": "chart-bars",
      ...l,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: d,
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
              t.map((A, M) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": m === M || void 0, children: [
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
                      style: { blockSize: Xn(A.value, b, k), insetBlockStart: w }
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
                        blockSize: Xn(A.value, b, k),
                        insetBlockEnd: x ? `calc(100% - ${w})` : "0%"
                      }
                    }
                  ) })
                ),
                m === M && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-badge", children: /* @__PURE__ */ e(le, { value: Math.abs(A.value), flow: A.value < 0 ? "out" : "in", size: "md" }) }) : null,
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
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-label", children: f === "ends" && M !== 0 && M !== v ? null : /* @__PURE__ */ e("span", { className: "mds-chart-bars-label-text mds-type-caption", children: A.label }) })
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
const Rh = ["positive", "negative", "incomplete"], uc = 5;
function _h({
  items: t,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l,
  ...d
}) {
  const m = t.slice(0, uc), h = t.length - m.length, f = Math.max(...t.map((g) => g.value), 1), u = t.map((g) => [g.label, String(g.value)].filter(Boolean).join(o("sr.listSeparator"))).join(o("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: s,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": u,
      "data-ds-check": "chart-ranked",
      ...d,
      children: [
        m.map((g, p) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-ranked-name mds-type-label", children: g.label }),
            n ? null : /* @__PURE__ */ e("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ e(le, { value: g.value }) })
          ] }),
          g.caption ? /* @__PURE__ */ e("span", { className: "mds-chart-ranked-caption mds-type-caption", children: g.caption }) : null,
          /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-chart-ranked-bar",
                p === 0 ? "mds-chart-ranked-bar--first" : ""
              ].filter(Boolean).join(" "),
              style: { inlineSize: `${Math.max(g.value / f * 100, 2).toFixed(2)}%` }
            }
          )
        ] }, g.label)),
        h > 0 && a ? /* @__PURE__ */ e("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: o("chart.all") }) : null
      ]
    }
  );
}
const Dh = ["plain", "captions"], ct = 320, Pt = 160, ln = je.size["dot-signal"] / 2, hc = je.border["signal-line"], it = ln + hc;
function Fh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = H(null), [m, h] = B(null);
  if (t.length < 12) return null;
  const f = t.map((A) => A.value), u = t.length, g = Math.min(...f), p = Math.max(...f), b = Math.max(p - g, 1), k = (A) => ct - it - A / (u - 1) * (ct - 2 * it), y = (A) => it + (1 - (A - g) / b) * (Pt - 2 * it), w = t.map((A, M) => `${k(M).toFixed(2)},${y(A.value).toFixed(2)}`).join(" "), x = `M ${k(u - 1).toFixed(2)},${(Pt - it).toFixed(2)} L ${t.map((A, M) => `${k(M).toFixed(2)},${y(A.value).toFixed(2)}`).join(" L ")} L ${k(0).toFixed(2)},${(Pt - it).toFixed(2)} Z`, v = Math.round((u - 1) / 2), S = (u > 7 ? [u - 1, v, 0] : [u - 1, u - 1 - Math.round((u - 1) / 3), u - 1 - Math.round(2 * (u - 1) / 3), 0]).filter((A) => A >= 0 && A < u).filter((A, M, P) => P.indexOf(A) === M), N = (A) => {
    const M = d.current;
    if (!M) return;
    const P = M.getBoundingClientRect(), T = 1 - (A - P.left) / P.width, R = Math.min(u - 1, Math.max(0, Math.round(T * (u - 1))));
    h(R);
  }, C = [t[u - 1].label, String(t[u - 1].value), "…", t[0].label, String(t[0].value)].join(o("manage.arrowSr"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: r,
      style: i,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": C,
      "data-ds-check": "chart-line",
      ...l,
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: d,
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
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${ct} ${Pt}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ e("path", { className: "mds-chart-line-area", d: x }),
              /* @__PURE__ */ e("polyline", { className: "mds-chart-line-stroke", points: w }),
              /* @__PURE__ */ e("circle", { className: "mds-chart-line-dot", cx: k(u - 1), cy: y(f[u - 1]), r: ln }),
              m !== null ? /* @__PURE__ */ e("circle", { className: "mds-chart-line-scrub-dot", cx: k(m), cy: y(f[m]), r: ln }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${k(m) / ct * 100}%` }, children: /* @__PURE__ */ e(le, { value: f[m], size: "md" }) }) : null,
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
const qh = ["year", "scrub"], pc = 4;
function Oh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = t.slice(0, pc), m = Math.max(d.reduce((f, u) => f + u.value, 0), 1), h = d.map((f) => `${f.label} ${f.percent}%`).join(o("manage.arrowSr"));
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
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-bar", children: d.map((f, u) => /* @__PURE__ */ e(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${u + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(f.value / m * 100).toFixed(2)}%` }
          },
          f.label
        )) }),
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-legend", children: d.map((f) => /* @__PURE__ */ c("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${d.indexOf(f) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-chart-stacked-name mds-type-label", children: f.label }),
          n ? null : /* @__PURE__ */ c("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ e(le, { value: f.value }),
            " · ",
            f.percent,
            "%"
          ] })
        ] }, f.label)) })
      ]
    }
  );
}
const zh = ["idle", "hidden"];
function Wh({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: i,
  ref: s,
  ...l
}) {
  const d = H(null), [m, h] = B(null), f = t.flatMap((k) => [k.value, k.previous]), u = Math.max(...f, 1), g = t.length - 1, p = (k) => {
    const y = d.current;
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
  return /* @__PURE__ */ c(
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
            ref: d,
            className: "mds-chart-compare-plot",
            onPointerDown: (k) => {
              k.currentTarget.setPointerCapture?.(k.pointerId), p(k.clientX);
            },
            onPointerMove: (k) => {
              m !== null && p(k.clientX);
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
              m === y && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ e(le, { value: k.value, size: "md" }) }) : null,
              /* @__PURE__ */ e("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ e("span", { className: "mds-chart-compare-label-text mds-type-caption", children: k.label }) })
            ] }, k.label))
          }
        )
      ]
    }
  );
}
const Uh = ["idle", "scrub"], fc = "https://www.google.com/maps/search/?api=1&query=", gc = "https://www.google.com/maps/search/?api=1&query=";
function dn(t) {
  return typeof t == "string" ? { title: t } : t;
}
function st(t) {
  return t ? dn(t).title : "";
}
function bc(t) {
  if (t.mapLocation) {
    const { lat: n, lng: a } = t.mapLocation;
    return `${gc}${n},${a}`;
  }
  return `${fc}${encodeURIComponent(t.mapQuery || t.title)}`;
}
function kc({
  variant: t = "full",
  from: n,
  to: a,
  progress: r = "before",
  tone: i,
  driver: s = !1,
  fullDayLabel: l,
  className: d,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const g = dn(n), p = a ? dn(a) : void 0;
  if (t === "fullDay")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: f,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--fullday", d].filter(Boolean).join(" "),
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
        ref: f,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--provinces", d].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...u,
        children: /* @__PURE__ */ c("span", { className: "mds-route-line-provinces mds-type-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-route-line-province-from mds-one-line", children: st(n) }),
          /* @__PURE__ */ e("span", { className: "mds-route-line-arrow", "aria-hidden": "true", children: "←" }),
          /* @__PURE__ */ e("span", { className: "mds-route-line-province-to mds-one-line", children: st(a) })
        ] })
      }
    );
  if (t === "compact")
    return /* @__PURE__ */ c(
      "div",
      {
        ref: f,
        id: m,
        style: h,
        className: ["mds-route-line", "mds-route-line--compact", d].filter(Boolean).join(" "),
        "data-ds-check": "route-line",
        ...u,
        children: [
          /* @__PURE__ */ c("span", { className: "mds-route-line-compact mds-type-label", children: [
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
    p ? `${o("route.srTo")} ${p.title}${p.address ? `${x} ${p.address}` : ""}` : "",
    o(r === "before" ? "route.srBefore" : r === "carrying" ? "route.srCarrying" : "route.srDelivered")
  ].filter(Boolean).join(x), S = (N, C) => /* @__PURE__ */ c("div", { className: "mds-route-line-stop", children: [
    /* @__PURE__ */ e("span", { className: "mds-route-line-stop-title mds-type-body-strong", children: N.title }),
    N.address ? /* @__PURE__ */ e("span", { className: "mds-route-line-stop-address mds-type-caption", children: N.address }) : null,
    N.contactLabel ? /* @__PURE__ */ e("span", { className: "mds-route-line-stop-contact-label mds-type-caption", children: N.contactLabel }) : null,
    N.contact && N.phone && N.name ? /* @__PURE__ */ e(Ea, { value: N.phone, label: N.name, ...N.contact }) : null,
    s && (N.mapQuery || N.mapLocation) ? /* @__PURE__ */ e(
      "a",
      {
        className: "mds-route-line-maps mds-type-caption",
        href: bc(N),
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
      ref: f,
      id: m,
      style: h,
      className: ["mds-route-line", "mds-route-line--full", d].filter(Boolean).join(" "),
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
            p ? /* @__PURE__ */ e(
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
            S(g, !1),
            p ? S(p, !0) : null
          ] })
        ] })
      ]
    }
  );
}
const mt = 96, vc = 0.5, Jt = /* @__PURE__ */ new Set();
function Yh({
  label: t,
  caption: n,
  route: a,
  attention: r = !1,
  status: i,
  leading: s,
  meta: l,
  more: d,
  extraStatus: m,
  action: h,
  swipeAction: f,
  mode: u = "compact",
  onPress: g,
  className: p,
  id: b,
  style: k,
  ref: y,
  ...w
}) {
  const { isPressed: x, pressProps: v } = O({ onPress: () => g?.(), disabled: !1 }), [S, N] = B(0), [C, A] = B(!1), M = H(() => A(!1));
  Y(() => {
    const Z = () => A(!1);
    return M.current = Z, Jt.add(Z), () => {
      Jt.delete(Z);
    };
  }, []);
  const P = H(null), T = H(null), R = H(!1), V = (Z) => {
    f && (P.current = Z.clientX, T.current = Z.clientY, R.current = !1);
  }, E = (Z) => {
    if (P.current === null || T.current === null) return;
    const j = P.current - Z.clientX, $ = Z.clientY - T.current;
    if (!R.current && Math.abs(j) > 8 && Math.abs(j) >= 1.5 * Math.abs($)) {
      R.current = !0;
      try {
        Z.currentTarget.setPointerCapture?.(Z.pointerId);
      } catch {
      }
    }
    R.current && N(Math.max(0, Math.min(mt, (C ? mt : 0) + j)));
  }, W = (Z) => {
    if (!R.current) {
      P.current = null;
      return;
    }
    R.current = !1, P.current = null;
    const j = S >= mt * vc;
    if (j && !C)
      for (const $ of Jt)
        $ !== M.current && $();
    A(j), N(0);
  }, z = [
    r ? o("order.attentionSr") : "",
    t,
    i?.label,
    a ? `${a.from} ${o("order.routeArrow")} ${a.to}` : "",
    n.map(yc).filter(Boolean).join(" · ")
  ].filter(Boolean).join(o("manage.arrowSr")), G = C ? mt : S;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: y,
      id: b,
      style: k,
      className: ["mds-order-row", x ? "mds-order-row--pressed" : "", p].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      ...w,
      children: [
        r ? /* @__PURE__ */ e("span", { className: "mds-order-row-attention", "aria-hidden": "true", "data-ds-exempt": "" }) : null,
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${G}px)` },
            onPointerDown: (Z) => {
              V(Z), v.onPointerDown(Z);
            },
            onPointerMove: (Z) => {
              E(Z), v.onPointerMove(Z);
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
                  i ? /* @__PURE__ */ e(we, { tone: i.tone, label: i.label, icon: i.icon }) : null,
                  m ? (
                    /* 2.1.9: the second badge beside the first, chip-gap apart */
                    /* @__PURE__ */ e("span", { className: "mds-order-row-extra-status", children: /* @__PURE__ */ e(we, { tone: m.tone, label: m.label, icon: m.icon }) })
                  ) : null
                ] }),
                a ? /* @__PURE__ */ e(kc, { variant: "compact", from: a.from, to: a.to }) : null,
                /* @__PURE__ */ e("span", { className: "mds-order-row-caption mds-type-caption", children: n.map((Z, j) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                  j > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
                  xc(Z, u)
                ] }, j)) }),
                l && l.length > 0 ? (
                  /* 2.1.9: extra caption lines after the badge line — each
                      caption text-secondary; the reason line carries no
                      clamp (the app's own words decide where it wraps). */
                  /* @__PURE__ */ e("span", { className: "mds-order-row-meta", children: l.map((Z, j) => /* @__PURE__ */ e("span", { className: "mds-order-row-meta-line mds-type-caption", children: Z }, j)) })
                ) : null
              ] }),
              h || d ? (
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
                        ge,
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
                      d ? (
                        /* MARKET 2.1.9: the «⋯» options at the action line's END —
                            the row is its 48 zone as the sm button's own note
                            above (the same documented exemption). */
                        /* @__PURE__ */ e(
                          ge,
                          {
                            variant: "text",
                            "data-ds-exempt": "",
                            size: "sm",
                            className: "mds-order-row-more",
                            "aria-label": o("manage.morePair", { action: d.label, name: t }),
                            onPress: d.onPress,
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
        f && (C || S > 0) ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${mt}px` },
            "aria-label": o("manage.actionPair", { action: f.label, name: t }),
            tabIndex: -1,
            onClick: () => f.onPress(),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: f.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: z })
      ]
    }
  );
}
function xc(t, n) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(ee, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(le, { value: t.money, size: "md", state: n === "detailed" ? "idle" : void 0 })
  ] });
}
function yc(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const Gh = ["now", "tracker", "cancelled"];
function Qn(t, n) {
  return t[`w${n}`] ?? "";
}
const wc = {
  w1: o("rating.w1"),
  w2: o("rating.w2"),
  w3: o("rating.w3"),
  w4: o("rating.w4"),
  w5: o("rating.w5")
};
function Xh({
  mode: t = "display",
  value: n = 0,
  onChange: a,
  labels: r = wc,
  className: i,
  id: s,
  style: l,
  ref: d,
  ...m
}) {
  const { isPressed: h, pressProps: f } = O({ onPress: () => {
  }, disabled: !1 }), u = [1, 2, 3, 4, 5];
  if (t === "display")
    return /* @__PURE__ */ e(
      "div",
      {
        ref: d,
        id: s,
        style: l,
        className: ["mds-rating-stars", "mds-rating-stars--display", i].filter(Boolean).join(" "),
        "data-ds-check": "rating-stars",
        role: "img",
        "aria-label": o("rating.displayOf", { value: String(n) }),
        ...m,
        children: u.map((p) => /* @__PURE__ */ e(rn, { size: 14, weight: p <= n ? "fill" : "bold", "aria-hidden": "true" }, p))
      }
    );
  const g = n >= 1 && n <= 5 ? Qn(r, n) : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: d,
      id: s,
      style: l,
      className: ["mds-rating-stars", "mds-rating-stars--input", i].filter(Boolean).join(" "),
      "data-ds-check": "rating-stars",
      role: "radiogroup",
      "aria-label": o("rating.groupName"),
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-rating-stars-row", children: u.map((p) => {
          const b = p <= n;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": n === p,
              className: ["mds-rating-stars-star", h ? "mds-rating-stars-star--pressed" : ""].filter(Boolean).join(" "),
              "aria-label": o("rating.starOf", { value: String(p), label: Qn(r, p) }),
              onClick: () => a?.(p),
              ...f,
              children: /* @__PURE__ */ e(
                rn,
                {
                  size: 32,
                  weight: b ? "fill" : "regular",
                  "aria-hidden": "true"
                }
              )
            },
            p
          );
        }) }),
        /* @__PURE__ */ e("span", { className: "mds-rating-stars-word mds-type-label-strong", role: "status", children: g || "‏" })
      ]
    }
  );
}
function Qh({
  name: t,
  photo: n,
  initial: a,
  rating: r,
  meta: i,
  routeHint: s,
  favorite: l = !1,
  onFavorite: d,
  isSelf: m = !1,
  preview: h = !1,
  onPress: f,
  className: u,
  id: g,
  style: p,
  ref: b,
  ...k
}) {
  const { isPressed: y, pressProps: w } = O({ onPress: () => f?.(), disabled: h }), [x, v] = B(
    n ? "loading" : "failed"
  ), S = /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: ["mds-driver-card-favorite", l ? "mds-driver-card-favorite--selected" : ""].filter(Boolean).join(" "),
      "aria-pressed": l,
      "aria-label": o("driver.favoriteOf", { name: t }),
      onClick: (N) => {
        N.stopPropagation(), d?.();
      },
      ...d ? {
        onPointerDown: (N) => N.stopPropagation(),
        onPointerUp: (N) => N.stopPropagation()
      } : {},
      children: /* @__PURE__ */ e(ys, { size: 20, weight: l ? "fill" : "regular", "aria-hidden": "true" })
    }
  );
  return /* @__PURE__ */ c(
    "div",
    {
      ref: b,
      id: g,
      style: p,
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
          m ? /* @__PURE__ */ e("span", { className: "mds-driver-card-self", children: /* @__PURE__ */ e(we, { tone: "neutral", label: o("driver.self") }) }) : !h && (d || l) ? (
            /* #39: no onFavorite (and no favorite) → no heart at all — never
               a dead focusable button. The card itself stays pressable. */
            S
          ) : null
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-driver-card-content", children: [
          /* @__PURE__ */ e("span", { className: "mds-driver-card-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ e("span", { className: "mds-driver-card-reputation", children: r && "isNew" in r && r.isNew ? /* @__PURE__ */ e(we, { tone: "info", label: o("driver.newDriver") }) : r && !("isNew" in r) ? /* @__PURE__ */ c(ee, { children: [
            /* @__PURE__ */ e(rn, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-driver-card-rating mds-type-label-strong", children: r.value }),
            /* @__PURE__ */ c("span", { className: "mds-driver-card-count mds-type-caption", children: [
              "(",
              r.count,
              ")"
            ] })
          ] }) : null }),
          i ? /* @__PURE__ */ e("span", { className: "mds-driver-card-meta mds-type-caption", children: i }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-driver-card-route-hint", children: [
            /* @__PURE__ */ e(we, { tone: "info", label: o("driver.fixedRoute"), icon: /* @__PURE__ */ e(Ss, { size: 14, weight: "bold", "aria-hidden": "true" }) }),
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
function en(t, n, a = !1) {
  const r = t.variant || "primary";
  return /* @__PURE__ */ e(
    ge,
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
function Kh({
  status: t,
  label: n,
  sentence: a,
  explanation: r,
  children: i,
  primary: s,
  secondary: l,
  deadline: d,
  density: m = "regular",
  saving: h = !1,
  loading: f = !1,
  className: u,
  id: g,
  style: p,
  ref: b,
  ...k
}) {
  return f ? /* @__PURE__ */ c(
    "section",
    {
      ref: b,
      id: g,
      style: p,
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
      ref: b,
      id: g,
      style: p,
      role: "region",
      "aria-label": o("nextAction.region"),
      className: ["mds-next-action-card", m === "large" ? "mds-next-action-card--large" : "", u].filter(Boolean).join(" "),
      "data-ds-check": "next-action-card",
      ...k,
      children: [
        n ? /* @__PURE__ */ e("span", { className: "mds-next-action-label mds-type-caption-strong", children: n }) : null,
        /* @__PURE__ */ e(we, { tone: t.tone, label: t.label, icon: t.icon }),
        /* @__PURE__ */ e("h3", { className: "mds-next-action-sentence mds-type-title-section", children: a }),
        r ? /* @__PURE__ */ e("p", { className: "mds-next-action-explanation mds-type-body", children: r }) : null,
        i,
        s ? /* @__PURE__ */ c("div", { className: "mds-next-action-buttons", children: [
          en(s, m, h),
          l ? en(l, m) : null
        ] }) : l ? /* @__PURE__ */ e("div", { className: "mds-next-action-buttons", children: en(l, m) }) : null,
        d ? /* @__PURE__ */ e("span", { className: "mds-next-action-deadline mds-type-caption", children: d }) : null
      ]
    }
  );
}
function Jh({ section: t }) {
  return /* @__PURE__ */ c(ft, { className: "mds-next-action-suggestion", children: [
    /* @__PURE__ */ e("span", { className: "mds-next-action-suggestion-sentence mds-type-body-strong", children: t.sentence }),
    t.rows && t.rows.length ? /* @__PURE__ */ e(
      ld,
      {
        items: t.rows.map((n) => ({ label: n.label, value: n.value }))
      }
    ) : null,
    t.approve ? /* @__PURE__ */ e(
      ge,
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
function e2({
  label: t,
  caption: n,
  amount: a,
  mark: r,
  cancelled: i,
  onPress: s,
  className: l,
  id: d,
  style: m,
  ref: h,
  ...f
}) {
  const { isPressed: u, pressProps: g } = O({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: d,
      style: m,
      className: [
        "mds-ledger-row",
        r !== void 0 ? "mds-ledger-row--with-mark" : "",
        u ? "mds-ledger-row--pressed" : "",
        l
      ].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      ...f,
      ...g,
      children: [
        r !== void 0 ? /* @__PURE__ */ e(ke, { value: r }) : null,
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ e("span", { className: "mds-ledger-row-title mds-type-body-strong", children: t }),
            i ? /* @__PURE__ */ e(we, { tone: "neutral", label: i.label }) : null
          ] }),
          /* @__PURE__ */ e("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((p, b) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            b > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
            Nc(p)
          ] }, b)) })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(
          le,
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
function Nc(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(ee, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(le, { value: t.money })
  ] });
}
const t2 = ["active", "cancelled", "reversal"];
function Ac(t) {
  return t <= 0 ? o("manage.ageToday") : t === 1 ? o("manage.ageYesterday") : t === 2 ? o("manage.ageTwoDays") : t < 11 ? o("manage.ageDays", { days: String(t) }) : o("manage.ageDaysAcc", { days: String(t) });
}
function Sc(t) {
  return t <= 0 ? o("manage.ageToday") : t === 1 ? o("manage.ageYesterday") : t === 2 ? o("manage.ageBeforeTwoDays") : t < 11 ? o("manage.ageBeforeDays", { days: String(t) }) : o("manage.ageBeforeDaysAcc", { days: String(t) });
}
function n2({
  label: t,
  caption: n,
  amount: a,
  ageDays: r,
  mode: i = "compact",
  layout: s = "row",
  mark: l,
  onPress: d,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const { isPressed: p, pressProps: b } = O({ onPress: () => d?.(), disabled: !1 });
  return s === "sentence" ? /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      className: ["mds-balance-row", "mds-balance-row--sentence", p ? "mds-balance-row--pressed" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...g,
      ...b,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        t,
        ": ",
        /* @__PURE__ */ e(le, { value: a }),
        " ",
        r !== void 0 ? Sc(r) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      className: [
        "mds-balance-row",
        s === "row" && l !== void 0 ? "mds-balance-row--with-mark" : "",
        p ? "mds-balance-row--pressed" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...g,
      ...b,
      children: [
        s === "row" && l !== void 0 ? /* @__PURE__ */ e(ke, { value: l }) : null,
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-balance-row-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            n,
            n && r !== void 0 ? " · " : "",
            r !== void 0 ? Ac(r) : ""
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(le, { value: a, size: i === "detailed" ? "lg" : "md" }) })
      ]
    }
  );
}
const a2 = ["row", "sentence", "hidden"];
function r2({
  title: t,
  note: n,
  sentence: a,
  lines: r,
  expandable: i = "none",
  expanded: s,
  onToggle: l,
  onNavigate: d,
  children: m,
  state: h = "idle",
  className: f,
  id: u,
  style: g,
  ref: p,
  ...b
}) {
  const [k, y] = B(!1), w = s ?? k, x = i === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": w,
    "aria-label": [t, a.map(Pc).join("")].filter(Boolean).join(o("manage.arrowSr")),
    onClick: () => {
      l?.(), y((v) => !v);
    }
  } : i === "navigate" ? {
    role: "link",
    tabIndex: 0,
    "aria-label": t,
    onClick: d
  } : {};
  return /* @__PURE__ */ e(
    "div",
    {
      ref: p,
      id: u,
      style: g,
      className: ["mds-insight-card-wrap", f].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...x,
      ...b,
      children: /* @__PURE__ */ c(
        Ne,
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
                  children: /* @__PURE__ */ e(ot, { size: 20 })
                }
              ) : i === "navigate" ? /* @__PURE__ */ e("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ e(Xe, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ e("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ e("span", { className: "mds-insight-card-sentence mds-type-title-card", children: h === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ e(F, { variant: "body" }),
              /* @__PURE__ */ e(F, { variant: "caption" })
            ] }) : a.map((v, S) => /* @__PURE__ */ e("span", { children: Kn(v) }, S)) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-insight-card-lines", children: r.map((v, S) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${v.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              v.tone === "waiting" && v.icon ? /* @__PURE__ */ e("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: v.icon }) : null,
              v.parts.map((N, C) => /* @__PURE__ */ e("span", { children: typeof N == "string" ? N : Kn(N) }, C))
            ] }, S)) }) : null,
            i === "inline" && w ? /* @__PURE__ */ e("span", { className: "mds-insight-card-content", children: m }) : null
          ]
        }
      )
    }
  );
}
function Kn(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(ee, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(le, { value: t.money })
  ] });
}
function Pc(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const i2 = ["plain", "expandable", "loading"];
function s2({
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
      children: /* @__PURE__ */ e(Ne, { children: /* @__PURE__ */ c("span", { className: "mds-statement-skeleton", children: [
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
      children: t.map((d, m) => /* @__PURE__ */ e("div", { className: "mds-statement-section", role: "table", "aria-label": d.title, children: /* @__PURE__ */ c(Ne, { children: [
        d.title ? /* @__PURE__ */ e("span", { className: "mds-statement-title mds-type-title-card", children: d.title }) : null,
        d.rows.map((h, f) => /* @__PURE__ */ e(Bc, { row: h }, f))
      ] }) }, m))
    }
  );
}
function Bc({ row: t }) {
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
        /* @__PURE__ */ e("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: t.amount?.unknown ? /* @__PURE__ */ e("span", { className: "mds-statement-unknown mds-type-caption", children: o("manage.unknownBalance") }) : /* @__PURE__ */ e(le, { value: t.amount?.value ?? 0 }) })
      ]
    }
  );
}
const o2 = ["income", "loading", "empty"];
function Cc(t) {
  if (t.key !== "ArrowLeft" && t.key !== "ArrowRight") return;
  const n = t.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((l) => !l.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), i = t.key === "ArrowLeft" ? 1 : -1;
  a[(r + i + a.length) % a.length]?.focus(), t.preventDefault();
}
function Mc({ item: t, onPress: n }) {
  const { pressProps: a } = O({ disabled: t.disabled });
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
function Jn({
  item: t,
  onPress: n,
  more: a,
  moreHref: r
}) {
  const { pressProps: i } = O({ disabled: t.disabled }), s = a ? r ? o("qa.all_categories_count", { count: a.count }) : o("qa.all_operations_count", { label: o("qa.all_operations"), count: a.count }) : t.fullLabel ?? t.label, l = [
    "mds-quick-actions-tile",
    t.featured ? "mds-quick-actions-tile--featured" : "",
    t.disabled ? "mds-quick-actions-tile--disabled" : "",
    a ? "mds-quick-actions-tile--more" : ""
  ].filter(Boolean).join(" "), d = /* @__PURE__ */ c(ee, { children: [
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
      children: d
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
      children: d
    }
  );
}
function Hc({
  items: t,
  groupName: n,
  maxVisible: a,
  moreLabel: r,
  rows: i = 1,
  moreHref: s,
  onPress: l,
  className: d,
  id: m,
  style: h,
  ref: f
}) {
  const u = t.findIndex((M) => M.featured), g = u >= 0 ? [
    t[u],
    ...t.filter((M, P) => P !== u).map((M) => ({ ...M, featured: !1 }))
  ] : t, p = i === 2 ? 8 : a, b = g.length > p, k = b ? p - 1 : g.length, y = b ? g.slice(0, k) : g, [w, x] = B(!1), v = r ?? o("qa.more"), S = H(null), [N, C] = B(!1);
  De(() => {
    const M = S.current;
    if (!M || typeof ResizeObserver > "u") return;
    const P = 8, T = b ? y.length + 1 : y.length, R = () => {
      const W = M.querySelector(".mds-quick-actions-grid-track"), z = M.querySelector(".mds-quick-actions-tile-label");
      if (!W) return;
      const G = W.parentElement?.clientWidth ?? W.clientWidth, j = 4.5 * parseFloat(getComputedStyle(z ?? W).fontSize), $ = (D) => (G - (D - 1) * P) / D;
      let U;
      T <= 2 ? U = !1 : U = $(T) < j, C(U);
    }, V = new ResizeObserver(R);
    V.observe(M);
    const E = M.querySelector(".mds-quick-actions-grid-track");
    return E && V.observe(E), window.addEventListener("resize", R), R(), () => {
      V.disconnect(), window.removeEventListener("resize", R);
    };
  }, [y.length, b]);
  const A = N ? 2 : y.length + (b ? 1 : 0);
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: (M) => {
        S.current = M, typeof f == "function" ? f(M) : f && typeof f == "object" && (f.current = M);
      },
      id: m,
      style: h,
      className: [
        "mds-quick-actions-grid",
        i === 2 ? "mds-quick-actions-grid--rows-2" : "",
        d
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
              y.map((M) => /* @__PURE__ */ e(Jn, { item: M, onPress: l }, M.value)),
              b ? /* @__PURE__ */ e(
                Jn,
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
        w && !s ? /* @__PURE__ */ e(be, { label: o("qa.all_operations"), size: "auto", onDismiss: () => x(!1), children: /* @__PURE__ */ e(Zc, { items: g, layout: "list", label: n, onPress: l }) }) : null
      ]
    }
  );
}
function jc({
  items: t,
  groupName: n,
  onPress: a,
  className: r,
  id: i,
  style: s,
  ref: l
}) {
  const d = t[0], m = t[1], { pressProps: h } = O({ disabled: d.disabled }), f = H(null), [u, g] = B(!1);
  return Y(() => {
    const p = f.current;
    if (!p || !m || typeof ResizeObserver > "u") return;
    const b = () => {
      const y = p.querySelector(".mds-quick-actions-pair-primary"), w = p.querySelector(".mds-quick-actions-pair-secondary");
      if (!y || !w) return;
      const v = y.offsetWidth >= p.clientWidth / 2 && y.offsetWidth + 8 + w.offsetWidth <= p.clientWidth + 1;
      g(!v);
    }, k = new ResizeObserver(b);
    return k.observe(p), b(), () => k.disconnect();
  }, [m, d.label]), /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: l,
      id: i,
      style: s,
      className: ["mds-quick-actions-pair", r].filter(Boolean).join(" "),
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: f,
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
                  d.disabled ? "mds-quick-actions-pair-primary--disabled" : ""
                ].filter(Boolean).join(" "),
                "aria-label": d.fullLabel ?? d.label,
                disabled: d.disabled,
                onClick: d.disabled ? void 0 : () => a?.(d.value),
                ...h,
                children: [
                  d.icon ? /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-primary-icon", "aria-hidden": "true", children: d.icon }) : null,
                  /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-primary-label mds-type-button", children: d.label })
                ]
              }
            ),
            m ? (
              /* ج.end (the union's measured row): the sm visual (44) rides a
                 48 touch zone — م3's own container rule (the lab-touch-row
                 pattern) — vertically centered with the primary (§3.4:
                 «بعرض محتواه، ولمس 48، ومتمركز رأسيًا مع الأساسي»). */
              /* @__PURE__ */ e("span", { className: "mds-quick-actions-pair-secondary-zone", children: /* @__PURE__ */ c(
                ge,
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
function Tc({ item: t, onPress: n }) {
  const { pressProps: a } = O({ disabled: t.disabled });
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
function Zc({
  items: t,
  layout: n = "row",
  label: a,
  maxVisible: r = 4,
  moreLabel: i,
  rows: s = 1,
  moreHref: l,
  onPress: d,
  className: m,
  id: h,
  style: f,
  ref: u
}) {
  const g = H(null);
  if (!t || t.length === 0)
    return null;
  const p = a ?? o("s.quick_actions");
  return n === "grid" ? /* @__PURE__ */ e(
    Hc,
    {
      items: t,
      groupName: p,
      maxVisible: r,
      moreLabel: i,
      rows: s,
      moreHref: l,
      onPress: d,
      className: m,
      id: h,
      style: f,
      ref: u
    }
  ) : n === "pair" ? /* @__PURE__ */ e(
    jc,
    {
      items: t,
      groupName: p,
      onPress: d,
      className: m,
      id: h,
      style: f,
      ref: u
    }
  ) : n === "list" ? /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      className: ["mds-quick-actions-list", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e(Ne, { label: p, children: /* @__PURE__ */ e("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": p, children: t.map((b) => /* @__PURE__ */ e(Tc, { item: b, onPress: d }, b.value)) }) })
    }
  ) : /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: u,
      id: h,
      style: f,
      className: ["mds-quick-actions", m].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e(
        "div",
        {
          ref: g,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": p,
          "aria-orientation": "horizontal",
          onKeyDown: Cc,
          children: /* @__PURE__ */ e("div", { className: "mds-quick-actions-chips", children: t.map((b) => /* @__PURE__ */ e(Mc, { item: b, onPress: d }, b.value)) })
        }
      )
    }
  );
}
function Lc({
  item: t,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: i } = O({ disabled: a });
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
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Te, { size: 14, weight: "bold" }) }),
        t.icon ? /* @__PURE__ */ e("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: t.icon }) : null,
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-label", children: t.label })
      ]
    }
  );
}
function l2({
  label: t,
  items: n,
  value: a = null,
  onChange: r,
  disabled: i = !1,
  error: s,
  className: l,
  id: d,
  style: m,
  ref: h
}) {
  const f = H(null), u = (g) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(g.key)) return;
    const b = Array.from(
      (f.current ?? g.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((x) => !x.disabled);
    if (b.length === 0) return;
    const k = b.indexOf(document.activeElement), y = g.key === "ArrowLeft" || g.key === "ArrowDown" ? 1 : -1;
    b[(k + y + b.length) % b.length]?.focus(), g.preventDefault();
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: d,
      style: m,
      className: ["mds-choice-grid", l].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e("div", { className: "mds-choice-grid-label", children: t }),
        /* @__PURE__ */ e(
          "div",
          {
            ref: f,
            className: "mds-choice-grid-frame",
            role: "radiogroup",
            "aria-label": t,
            onKeyDown: u,
            children: /* @__PURE__ */ e("div", { className: "mds-choice-grid-cells", children: n.map((g) => /* @__PURE__ */ e(
              Lc,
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
        s ? /* @__PURE__ */ c("div", { className: "mds-choice-grid-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null
      ]
    }
  );
}
function $c(t) {
  return t.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function Ra(t, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let s = 0; s < t.length; s++) {
    const l = t[s];
    if (/[\u064B-\u0650\u0670]/.test(l)) continue;
    const d = l.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const m of d)
      r += m, a.push(s);
  }
  const i = r.indexOf($c(n));
  return i >= 0 ? a[i] ?? -1 : -1;
}
function Vc({
  suggestion: t,
  query: n,
  active: a,
  onPick: r,
  onHover: i
}) {
  const s = Ra(t.value, n);
  let l = t.value;
  return s > 0 ? l = /* @__PURE__ */ c(ee, { children: [
    /* @__PURE__ */ e("span", { children: t.value.slice(0, s) }),
    /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value.slice(s) })
  ] }) : s === 0 && (l = /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": a,
      className: [
        "mds-name-field-row",
        a ? "mds-name-field-row--active" : ""
      ].join(" "),
      onMouseDown: (d) => d.preventDefault(),
      onMouseEnter: i,
      onClick: r,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-name-field-row-value mds-type-body", children: l }),
        t.caption ? /* @__PURE__ */ e("span", { className: "mds-name-field-row-caption", children: t.caption }) : null
      ]
    }
  );
}
const Ic = 5;
function d2({
  label: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: i,
  suggestions: s = [],
  onSelect: l,
  className: d,
  id: m,
  style: h,
  ref: f
}) {
  const u = Je(), g = H(null), [p, b] = B(!1), [k, y] = B(0), [w, x] = B(!1), v = p && !i && !r && !w, N = (n ? s.filter((P) => Ra(P.value, n) >= 0) : s).slice(0, Ic), C = v && N.length > 0, A = (P) => {
    a(P.value), l?.(P.value), x(!0), g.current?.focus();
  }, M = (P) => {
    C && (P.key === "ArrowDown" || P.key === "ArrowLeft" ? (y((T) => (T + 1) % N.length), P.preventDefault()) : P.key === "ArrowUp" || P.key === "ArrowRight" ? (y((T) => (T - 1 + N.length) % N.length), P.preventDefault()) : P.key === "Enter" && (A(N[k] ?? N[0]), P.preventDefault()));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "name-field",
      ref: f,
      id: m,
      style: h,
      className: [
        "mds-name-field",
        i ? "mds-name-field--error" : "",
        d ?? ""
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
            "aria-expanded": C,
            "aria-controls": C ? u : void 0,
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
        i ? /* @__PURE__ */ c("div", { className: "mds-name-field-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        C ? /* @__PURE__ */ c("div", { className: "mds-name-field-list", id: u, role: "listbox", "aria-label": t, children: [
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: o("sr.suggestions", { n: N.length }) }),
          N.map((P, T) => /* @__PURE__ */ e(
            Vc,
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
function ea(t) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!n) return;
  const [, a, r, i] = n, s = Number.parseInt(a, 10), l = Number.parseInt(r, 10), d = Number.parseInt(i, 10);
  if (!(!Number.isFinite(s) || !Number.isFinite(l) || !Number.isFinite(d)))
    return { year: s, month: l, day: d };
}
function c2({
  value: t,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: i = !1,
  error: s,
  className: l,
  id: d,
  style: m,
  ref: h
}) {
  const [f, u] = B(!1);
  if (r)
    return null;
  const g = t === n, p = ea(t), b = g ? o("t.date_today") : o("t.date_value", { date: p ? xe(p) : t }), k = p ? xe(p) : t, y = (() => {
    const v = ea(n);
    return v ? xe(v) : n;
  })(), w = p ? o(`sr.month.${p.month}`) : "", x = p ? `${p.day} ${w} ${p.year}` : t;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "date-line",
      ref: h,
      id: d,
      style: m,
      className: [
        "mds-date-line",
        s ? "mds-date-line--error" : "",
        l ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", i ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": f,
            "aria-label": [b, x].filter(Boolean).join(o("sr.listSeparator")),
            disabled: i,
            onClick: () => !i && u((v) => !v),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(bn, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ e("span", { className: "mds-date-line-text", children: b }),
              /* @__PURE__ */ e(
                "span",
                {
                  className: ["mds-date-line-chevron", f ? "mds-date-line-chevron--open" : ""].join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(Rt, { size: 20, weight: "bold" })
                }
              )
            ]
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        f ? /* @__PURE__ */ e("div", { className: "mds-date-line-grid", children: /* @__PURE__ */ e(
          Aa,
          {
            mode: "single",
            month: p ? `${String(p.month).padStart(2, "0")}/${p.year}` : `${t.slice(5, 7)}/${t.slice(0, 4)}`,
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
function m2({
  label: t,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: i,
  onEdit: s,
  locked: l = !1,
  onLockedPress: d,
  error: m,
  className: h,
  id: f,
  style: u,
  ref: g
}) {
  const { pressProps: p } = O({
    disabled: l ? !d : !s,
    onPress: l ? d : s
  }), b = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "line-item-row",
      ref: g,
      id: f,
      style: u,
      className: [
        "mds-line-item-row",
        l ? "mds-line-item-row--locked" : "",
        h ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c("div", { className: "mds-line-item-row-main", ...p, children: [
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ e("span", { className: "mds-line-item-row-label", children: t }),
            !l && s ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-edit", onPointerDown: Bt, onClick: Bt, children: /* @__PURE__ */ e(
              ye,
              {
                label: [o("manage.aEdit"), t].filter(Boolean).join(o("sr.listSeparator")),
                onPress: s,
                density: "large",
                children: /* @__PURE__ */ e(Jr, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line2", children: [
            l ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [t, `${o("lineItem.quantity")} ${b}`, o("sr.read_only")].filter(Boolean).join(o("sr.listSeparator")) }) : /* @__PURE__ */ c("span", { className: "mds-line-item-row-editor", onPointerDown: Bt, onClick: Bt, children: [
              /* @__PURE__ */ e(
                va,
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
        m ? /* @__PURE__ */ c("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: m })
        ] }) : null
      ]
    }
  );
}
function u2({
  label: t,
  caption: n,
  amount: a,
  choices: r,
  value: i = null,
  resultLabel: s,
  onChoose: l,
  onReopen: d,
  saveState: m = "idle",
  className: h,
  id: f,
  style: u,
  ref: g
}) {
  const { pressProps: p } = O({}), b = i !== null, k = m === "sending";
  return /* @__PURE__ */ e(
    "div",
    {
      ref: g,
      id: f,
      style: u,
      className: ["mds-review-card", h ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e("div", { className: "mds-surface mds-review-card-surface", role: "group", "aria-label": t, children: b ? /* @__PURE__ */ c(
        "div",
        {
          className: [
            "mds-review-card-collapsed",
            d ? "mds-review-card-collapsed--pressable" : ""
          ].join(" "),
          role: d ? "button" : void 0,
          "aria-label": [t, s].filter(Boolean).join(o("sr.listSeparator")),
          "aria-disabled": !d || void 0,
          ...d ? p : {},
          onClick: d,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-label", children: t }),
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-result", children: s }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [t, s].filter(Boolean).join(o("sr.listSeparator")) })
          ]
        }
      ) : /* @__PURE__ */ c(ee, { children: [
        /* @__PURE__ */ c("div", { className: "mds-review-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-review-card-title", children: t }),
          a ? /* @__PURE__ */ e(le, { value: a.value, className: "mds-review-card-amount" }) : null
        ] }),
        n ? /* @__PURE__ */ e("div", { className: "mds-review-card-caption", children: n }) : null,
        /* @__PURE__ */ e("div", { className: "mds-review-card-buttons", role: "group", children: r.map((y) => {
          const w = k && y.value === i;
          return /* @__PURE__ */ e(
            ge,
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
        m === "failed" ? /* @__PURE__ */ c("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Ke, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: o("manage.failedSave") })
        ] }) : null
      ] }) })
    }
  );
}
export {
  ze as ActionBar,
  O1 as ActionBarStates,
  Am as ActivityLog,
  Sm as ActivityLogStates,
  Q0 as AddIcon,
  Zu as AgendaList,
  Lu as AgendaListStates,
  ba as AmountField,
  $1 as AmountFieldStates,
  Wo as AmountKeypad,
  V1 as AmountKeypadStates,
  ia as AmountVisibilityProvider,
  Ro as AmountVisibilityToggle,
  B1 as AmountVisibilityToggleStates,
  Mr as AmountsHiddenIcon,
  Br as AmountsShownIcon,
  w0 as AppointmentIcon,
  mc as AskAboutThis,
  $h as AskAboutThisStates,
  Bh as AskAnswer,
  Ch as AskAnswerStates,
  Jm as AskButton,
  eu as AskButtonStates,
  Mh as AskComputedResult,
  Hh as AskComputedResultStates,
  dc as AskContextChip,
  yh as AskContextChipStates,
  Zh as AskLimit,
  Lh as AskLimitStates,
  jh as AskNavResult,
  Th as AskNavResultStates,
  wh as AskPanel,
  Nh as AskPanelStates,
  Et as AskSymbolIcon,
  cc as AskThinking,
  Ph as AskThinkingStates,
  Ah as AskUserMessage,
  Sh as AskUserMessageStates,
  J0 as AvailabilityIcon,
  ot as BackIcon,
  Ei as BackspaceIcon,
  n2 as BalanceRow,
  a2 as BalanceRowStates,
  ge as Button,
  _1 as ButtonStates,
  bn as CalendarIcon,
  kn as CameraIcon,
  u0 as CatAdsIcon,
  p0 as CatEquipmentIcon,
  d0 as CatGasIcon,
  o0 as CatMaterialsIcon,
  f0 as CatOtherIcon,
  c0 as CatRentIcon,
  h0 as CatToolsIcon,
  m0 as CatTransportIcon,
  l0 as CatUtilitiesIcon,
  N1 as CategoryBusinessIcon,
  u1 as CategoryCleaningIcon,
  c1 as CategoryConstructionIcon,
  w1 as CategoryContractingIcon,
  h1 as CategoryCosmeticsIcon,
  s1 as CategoryFoodIcon,
  g1 as CategoryIndustrialIcon,
  x1 as CategoryMaintenanceIcon,
  A1 as CategoryOtherIcon,
  i1 as CategoryPackagingIcon,
  m1 as CategoryPrintingIcon,
  o1 as CategoryProduceIcon,
  f1 as CategoryRestaurantIcon,
  k1 as CategorySalonIcon,
  b1 as CategoryStoreIcon,
  v1 as CategoryTechIcon,
  l1 as CategoryTextilesIcon,
  p1 as CategoryToolsIcon,
  y1 as CategoryTransportIcon,
  d1 as CategoryWoodIcon,
  Eh as ChartBars,
  Rh as ChartBarsStates,
  Vh as ChartCard,
  Ih as ChartCardStates,
  Wh as ChartCompare,
  Uh as ChartCompareStates,
  B0 as ChartIcon,
  Fh as ChartLine,
  qh as ChartLineStates,
  _h as ChartRanked,
  Dh as ChartRankedStates,
  Oh as ChartStacked,
  zh as ChartStackedStates,
  C1 as Checkbox,
  M1 as CheckboxStates,
  l2 as ChoiceGrid,
  Qe as ClearIcon,
  Dt as ClockIcon,
  pn as CloseIcon,
  yn as ConfirmSheet,
  dm as ConfirmSheetStates,
  Ea as ContactBar,
  zu as ContactBarStates,
  iu as ContextBar,
  su as ContextBarStates,
  An as CopyIcon,
  gn as DangerIcon,
  ym as DataTable,
  wm as DataTableStates,
  c2 as DateLine,
  U1 as DatePicker,
  Y1 as DatePickerStates,
  G1 as DateQuickChips,
  X1 as DateQuickChipsStates,
  ju as DayTimeline,
  Tu as DayTimelineStates,
  Nu as DebtCard,
  Au as DebtCardStates,
  v0 as DebtIcon,
  Su as DebtSummary,
  Pu as DebtSummaryStates,
  fh as DecisionCard,
  gh as DecisionCardStates,
  e1 as DeliveryIcon,
  Eu as DeliveryRequestCard,
  Ru as DeliveryRequestCardStates,
  k0 as DeltaDownIcon,
  b0 as DeltaUpIcon,
  Oc as DensityProvider,
  ud as Disclosure,
  Nm as DisclosureStates,
  di as DraftIcon,
  bh as DriverApprovalCard,
  kh as DriverApprovalCardStates,
  Qu as DriverApprovalStatus,
  Ku as DriverApprovalStatusStates,
  Qh as DriverCard,
  R0 as DriverIcon,
  Gu as DriverJobCard,
  Xu as DriverJobCardStates,
  J1 as DurationPicker,
  em as DurationPickerStates,
  Jr as EditIcon,
  kt as EmptyState,
  tm as EmptyStateStates,
  gi as EntityApprovedIcon,
  ke as EntityMark,
  nm as EntityMarkStates,
  ki as EntityPendingIcon,
  xd as ErrorState,
  Hm as ErrorStatesStates,
  Wu as EvidenceSlot,
  Uu as EvidenceSlotStates,
  Rt as ExpandIcon,
  ys as FavoriteIcon,
  Ke as FieldErrorIcon,
  C0 as FileIcon,
  La as FilterChips,
  Dm as FilterChipsStates,
  W0 as FiltersIcon,
  Xe as ForwardIcon,
  Ni as FundBankIcon,
  xu as FundCard,
  yu as FundCardStates,
  yi as FundCashIcon,
  om as FundPicker,
  lm as FundPickerStates,
  Si as FundWalletIcon,
  th as Gallery,
  nh as GalleryStates,
  Za as GoogleSignInSlot,
  Lm as GoogleSignInSlotStates,
  Rm as GuestShell,
  _m as GuestShellStates,
  $0 as HelpIcon,
  zm as HeroSurface,
  Wm as HeroSurfaceStates,
  fa as HistoryIcon,
  ye as IconButton,
  R1 as IconButtonStates,
  ha as InfoIcon,
  Ta as InlineBanner,
  Mm as InlineBannerStates,
  r2 as InsightCard,
  i2 as InsightCardStates,
  a1 as InstallIcon,
  qu as IssueProposalCard,
  Ou as IssueProposalCardStates,
  ji as JobFailedIcon,
  ec as JobTrack,
  Fu as JobTrackStates,
  ld as KeyValueList,
  xm as KeyValueListStates,
  rr as LONG_PRESS_MS,
  Wc as LayersProvider,
  e2 as LedgerRow,
  t2 as LedgerRowStates,
  m2 as LineItemRow,
  gs as LinkIcon,
  Bm as LinkedObjects,
  Cm as LinkedObjectsStates,
  Ju as ListingCard,
  eh as ListingCardStates,
  wo as ListingDraftIcon,
  dh as ListingEditor,
  ch as ListingEditorStates,
  Lo as ListingHiddenIcon,
  Ao as ListingInReviewIcon,
  To as ListingNeedsAvailabilityIcon,
  Po as ListingNeedsEditsIcon,
  Eo as ListingPausedAdminIcon,
  Vo as ListingPausedIcon,
  Ho as ListingPublishedIcon,
  Co as ListingRejectedIcon,
  mh as ListingStatusBadge,
  uh as ListingStatusBadgeStates,
  q0 as ListingsIcon,
  Yn as LocationSlot,
  Yu as LocationSlotStates,
  $m as LockedDetails,
  Vm as LockedDetailsStates,
  Ht as LockedIcon,
  is as MapPinIcon,
  E0 as MenuIcon,
  Hd as Metric,
  jd as MetricSmall,
  Xm as MetricSmallStates,
  Gm as MetricStates,
  pa as MicIcon,
  K0 as MinOrderIcon,
  Di as MinusIcon,
  le as Money,
  P1 as MoneyStates,
  Aa as MonthGrid,
  q1 as MonthGridStates,
  Pa as MonthSheet,
  _t as MoreIcon,
  Qi as MovementInIcon,
  Ji as MovementOutIcon,
  gu as MovementRow,
  bu as MovementRowStates,
  I1 as MovementTypeControl,
  E1 as MovementTypeControlStates,
  d2 as NameField,
  wr as NavDeliveryIcon,
  e0 as NavFinanceIcon,
  n0 as NavMarketIcon,
  t0 as NavOrdersIcon,
  Jc as NavTodayIcon,
  Kh as NextActionCard,
  M0 as NoteIcon,
  Im as NotificationCenter,
  Em as NotificationCenterStates,
  tu as NotificationsButton,
  nu as NotificationsButtonStates,
  Sr as NotificationsIcon,
  Um as ObjectCard,
  Ym as ObjectCardStates,
  Ge as ObjectRow,
  am as ObjectRowStates,
  Tm as ObjectSheet,
  Zm as ObjectSheetStates,
  ua as OfflineIcon,
  r0 as OpCollectPayIcon,
  i0 as OpExpenseIcon,
  s0 as OpOwnerIcon,
  a0 as OpSaleIcon,
  Bu as OrderCard,
  Cu as OrderCardStates,
  y0 as OrderIcon,
  Yh as OrderRow,
  Gh as OrderRowStates,
  cu as PageHeader,
  mu as PageHeaderStates,
  im as PartyPicker,
  sm as PartyPickerStates,
  j0 as PauseIcon,
  n1 as PaymentIcon,
  Wd as PaymentProgress,
  wu as PaymentProgressStates,
  ul as PeriodSwitcher,
  W1 as PeriodSwitcherStates,
  yd as PermissionNotice,
  jm as PermissionNoticeStates,
  ts as PhoneIcon,
  mm as PhotoUploader,
  um as PhotoUploaderStates,
  jt as PlusIcon,
  km as PriceTierBuilder,
  vm as PriceTierBuilderStates,
  N0 as PriceTierIcon,
  ah as PriceTierTable,
  rh as PriceTierTableStates,
  O0 as ProfileIcon,
  F0 as ProhibitIcon,
  au as ProjectSwitcher,
  ru as ProjectSwitcherStates,
  va as QuantityStepper,
  F1 as QuantityStepperStates,
  Zc as QuickActions,
  _u as QuoteCard,
  Du as QuoteCardStates,
  x0 as QuoteIcon,
  S1 as RTL_FLIP_ICONS,
  H1 as Radio,
  j1 as RadioStates,
  rn as RatingIcon,
  Xh as RatingStars,
  G0 as RecentSearchIcon,
  S0 as ReportIcon,
  vh as ReportItem,
  xh as ReportItemStates,
  oh as ReportSheet,
  lh as ReportSheetStates,
  ma as RetryIcon,
  u2 as ReviewCard,
  A0 as ReviewIcon,
  hh as ReviewQueueItem,
  ph as ReviewQueueItemStates,
  Ss as RouteIcon,
  kc as RouteLine,
  Y0 as SafetyIcon,
  D0 as SaveIcon,
  uu as SaveState,
  hu as SaveStateStates,
  ga as SearchField,
  Z1 as SearchFieldStates,
  da as SearchIcon,
  ja as Section,
  Pm as SectionStates,
  qt as SegmentedControl,
  z1 as SegmentedControlStates,
  Te as SelectedIcon,
  os as SendIcon,
  t1 as ServiceAreaIcon,
  L0 as SettingsAccountIcon,
  Z0 as SettingsAppIcon,
  T0 as SettingsProjectIcon,
  z0 as ShareIcon,
  be as Sheet,
  D1 as SheetStates,
  Qm as SidePanel,
  Km as SidePanelStates,
  V0 as SignOutIcon,
  F as Skeleton,
  rm as SkeletonStates,
  pm as SlideToConfirm,
  fm as SlideToConfirmStates,
  H0 as SlidersIcon,
  $u as SlotPicker,
  Vu as SlotPickerStates,
  U0 as SortIcon,
  s2 as Statement,
  o2 as StatementStates,
  we as StatusBadge,
  cm as StatusBadgeStates,
  g0 as StatusScheduledIcon,
  Kd as StatusTrack,
  Iu as StatusTrackStates,
  Ui as StopIcon,
  Jh as SuggestionWell,
  ih as SupplierHeader,
  sh as SupplierHeaderStates,
  Ne as Surface,
  gm as SurfaceStates,
  lu as TabBar,
  du as TabBarStates,
  ou as TabBarTab,
  P0 as TableIcon,
  _0 as TasksIcon,
  gt as TextArea,
  L1 as TextAreaStates,
  pt as TextField,
  bm as TextFieldStates,
  qm as Tile,
  Om as TileStates,
  Q1 as TimePicker,
  K1 as TimePickerStates,
  pu as Toast,
  fu as ToastStates,
  _o as Toggle,
  T1 as ToggleStates,
  ca as ToneDoneIcon,
  oi as ToneInfoIcon,
  fn as ToneProblemIcon,
  ri as ToneWaitingIcon,
  Bi as TransferIcon,
  ku as TransferRow,
  vu as TransferRowStates,
  Gi as TrashIcon,
  X0 as VerifiedIcon,
  I0 as ViewListIcon,
  r1 as ViewsIcon,
  Kl as VoiceInput,
  hm as VoiceInputStates,
  Mu as WeekStrip,
  Hu as WeekStripStates,
  ft as Well,
  Fm as WellStates,
  as as WhatsappIcon,
  ms as ZoomInIcon,
  hs as ZoomOutIcon,
  Ac as ageWords,
  Ya as ar,
  Ua as arBase,
  nl as currentPeriod,
  _e as dateKey,
  xn as daysInMonth,
  Pe as epochDays,
  xe as formatDateParts,
  on as formatDuration,
  Kc as formatManageAge,
  Nn as formatManageDate,
  Xc as formatManageMoney,
  Qc as formatManagePeriod,
  Ce as formatMoney,
  wa as formatPeriod,
  Ja as formatTime12,
  Ba as formatTimeValue,
  tt as fromEpochDays,
  fe as getMoneyTexts,
  Ze as getToken,
  al as isSamePeriod,
  Gc as manageAgeText,
  bc as mapsHref,
  tl as monthEndOf,
  ya as monthStartOf,
  Oo as normalizeAmount,
  Ft as normalizePeriod,
  Kt as offersCountWord,
  qc as overriddenText,
  Dc as overrideTexts,
  Oe as parseDateParts,
  Tt as periodEnd,
  mn as pluralAr,
  aa as pluralNouns,
  Fc as resetTextOverrides,
  bt as startOfToday,
  Bn as stepPeriod,
  o as t,
  Nt as toInternational,
  je as tokens,
  qe as useAmountVisibility,
  zc as useCountUp,
  un as useDensity,
  Yc as useOpenSheetCount,
  oa as usePendingDelay,
  O as usePress,
  Uc as useSheetLayer,
  cr as useVisualViewport,
  xa as weekStartOf
};
