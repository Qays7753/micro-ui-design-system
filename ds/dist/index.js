import { jsx as e, jsxs as c, Fragment as J } from "react/jsx-runtime";
import { useMemo as qe, useContext as wt, createContext as Wt, useState as B, useRef as T, useCallback as ge, useEffect as q, useReducer as ga, useId as Fe, useLayoutEffect as ze, isValidElement as jn, Fragment as Tn, Children as ba } from "react";
const Ae = {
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
    "hero-sparkline": "on-anchor-secondary",
    "voice-wave": "brand-signal",
    placeholder: "text-secondary",
    "theme-color": "canvas",
    "money-in": "status-done-fg",
    "surface-focus": "brand-selected-bg",
    "surface-focus-pressed": "brand-selected-pressed",
    "chart-now-point": "brand-signal"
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
    button: 52,
    "button-compact": 44,
    "button-compact-large": 48,
    "button-min-width": 96,
    "icon-button": 48,
    "overlay-button": 32,
    field: 56,
    "amount-field": 72,
    search: 52,
    chip: 40,
    "chip-max-width": 200,
    segmented: 48,
    "segment-min-width": 72,
    "context-bar": 56,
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
    "row-min-width": 288,
    "row-trailing-max-ratio": 0.5,
    "tile-min-width": 158,
    "tile-max-width": 354,
    "textfield-min-width": 160,
    "switcher-min-width": 120,
    "tab-item-max-width": 120,
    "entity-badge": 18,
    "entity-badge-overlap": 4,
    "choice-cell": 72,
    "choice-grid-2col-max": 279,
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
    "dot-event": 6,
    "textarea-max-lines": 6,
    "ask-input-max-lines": 4,
    checkbox: 20,
    "incomplete-stroke": 1.5,
    swatch: 12,
    "row-action-max": 120,
    "swipe-action": 96,
    "statement-row": 40,
    "google-button-max": 400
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
      from: "brand-selected-bg",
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
    "max-signal-per-screen": 3,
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
    "voice-warning-seconds": 50
  }
};
function We(t) {
  let n = Ae;
  for (const a of t.split("."))
    n = n[a];
  return n;
}
const ka = {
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
}, xa = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, va = {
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
  "account.subjectPerson": { kind: "badge", text: "بصفتك شخصًا" },
  "account.subjectProject": { kind: "badge", text: "بصفتك مشروعًا" },
  "account.state.open": { kind: "badge", text: "مفتوح" },
  "account.state.noPhoto": { kind: "badge", text: "بلا صورة" },
  "account.state.driverRole": { kind: "badge", text: "دور شخصي (سائق)" },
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
  "sr.askUnread": { kind: "screen-reader", text: "Ask Micro، جواب غير مقروء" },
  "sr.financeNeedsYou": { kind: "screen-reader", text: "المالية، يحتاجك" },
  "sr.askThinking": { kind: "screen-reader", text: "يعمل Micro على الجواب" },
  "sr.askAnswered": { kind: "screen-reader", text: "وصل الجواب" },
  "sr.quoteArrived": { kind: "screen-reader", text: "وصل عرض سعر من {name}" },
  "sr.searchResults": { kind: "screen-reader", text: "{counted}" },
  "sr.ask": { kind: "screen-reader", text: "Ask Micro" },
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
}, ya = { ...va, ...ka };
let Nt = {};
function Zo(t) {
  Nt = { ...t };
}
function Io() {
  Nt = {};
}
function _o(t) {
  return Nt[t];
}
function d(t, n) {
  let a = Nt[t] ?? ya[t].text;
  if (n)
    for (const [r, s] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(s));
  return a;
}
const Hn = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function ae() {
  return {
    unit: d("money.unit"),
    minus: d("money.ariaMinus"),
    dinar: d("money.ariaDinar"),
    fils: d("money.ariaFils"),
    and: d("money.ariaAnd"),
    forYou: d("money.forYou"),
    againstYou: d("money.againstYou"),
    hidden: d("money.ariaHidden"),
    missing: d("money.ariaMissing"),
    inWord: d("sr.in"),
    outWord: d("sr.out"),
    hiddenGlyph: d("money.hiddenGlyph"),
    missingGlyph: d("money.missing")
  };
}
const wa = new Intl.PluralRules("ar");
function Ut(t, n) {
  switch (wa.select(t)) {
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
const Na = "ص", Sa = "م";
function nn(t) {
  return `${t < 10 ? "0" : ""}${t}`;
}
function Aa(t) {
  return t instanceof Date ? { h: t.getHours(), m: t.getMinutes() } : t;
}
function Pa(t) {
  const { h: n, m: a } = Aa(t), r = n < 12 ? Na : Sa, s = n % 12 === 0 ? 12 : n % 12;
  return `${nn(s)}:${nn(a)} ${r}`;
}
const Ht = "−", Ba = "+", Qe = 3;
function Ma(t) {
  const n = String(t).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), o = s.replace(/[^0-9]/g, "") || "0", l = (i + "000").slice(0, Qe), m = BigInt(o) * 10n ** BigInt(Qe) + BigInt(l || "0");
  return { negative: a, fils: m };
}
function Ca(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function ja(t, n = "compact", a = !1) {
  const r = 10n ** BigInt(Qe), s = t / r, i = t % r;
  let o = "";
  if (n === "detailed" || i !== 0n) {
    const l = i.toString().padStart(Qe, "0");
    o = `.${n === "detailed" || !a ? l : l.replace(/0+$/, "")}`;
  }
  return { int: Ca(s.toString()), frac: o };
}
function Ye(t, n) {
  const a = 10n ** BigInt(Qe), r = t / a, s = t % a;
  let i = `${r.toString()} ${n.dinar}`;
  return s !== 0n && (i += ` ${n.and}${s.toString()} ${n.fils}`), i;
}
function we(t, n) {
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
  const { negative: s, fils: i } = Ma(t), o = ja(i, n.mode, n.trimZeros ?? !1), l = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = l ? "" : n.flow === "in" ? Ba : n.flow === "out" ? Ht : n.flow === "transfer" ? "" : s ? Ht : "", h = `${m}${o.int}${o.frac}`, f = l ? `${l} ${h} ${a.unit}` : `${h} ${a.unit}`;
  let u;
  return l ? u = `${l} ${Ye(i, a)}` : n.flow === "in" ? u = `${a.inWord} ${Ye(i, a)}` : n.flow === "out" ? u = `${a.outWord} ${Ye(i, a)}` : m === Ht ? u = `${a.minus} ${Ye(i, a)}` : u = Ye(i, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: l,
    display: f,
    aria: u
  };
}
const $n = Wt({ hidden: !1 });
function Ln({ children: t, hidden: n = !1 }) {
  const a = qe(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ e($n.Provider, { value: a, children: t });
}
function Te() {
  const { hidden: t } = wt($n);
  return { hidden: t, visible: !t };
}
const Zn = Wt({ density: "regular" });
function Do({ children: t, density: n = "regular" }) {
  const a = qe(() => ({ density: n }), [n]);
  return /* @__PURE__ */ e(Zn.Provider, { value: a, children: t });
}
function In() {
  return wt(Zn);
}
const Ta = 500, Ha = We("motion.press-cancel-px");
function E(t = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = t, [s, i] = B(!1), o = T(null), l = T(null), m = T(!1), h = ge(() => {
    l.current !== null && (clearTimeout(l.current), l.current = null);
  }, []), f = ge(() => {
    h(), o.current = null, m.current = !1, i(!1);
  }, [h]), u = ge(
    (k) => {
      if (!r && !(k.pointerType === "mouse" && k.button !== 0)) {
        if (typeof k.currentTarget.setPointerCapture == "function")
          try {
            k.currentTarget.setPointerCapture(k.pointerId);
          } catch {
          }
        o.current = { x: k.clientX, y: k.clientY }, m.current = !1, i(!0), a && (l.current = setTimeout(() => {
          m.current = !0, a();
        }, Ta));
      }
    },
    [r, a]
  ), g = ge(
    (k) => {
      if (!s || o.current === null) return;
      const b = k.clientX - o.current.x, x = k.clientY - o.current.y;
      Math.hypot(b, x) > Ha && f();
    },
    [s, f]
  ), p = ge(
    (k) => {
      if (!s) return;
      const b = m.current;
      f(), !b && !r && n?.();
    },
    [s, r, n, f]
  );
  return {
    isPressed: s,
    pressProps: {
      onPointerDown: u,
      onPointerMove: g,
      onPointerUp: p,
      onPointerCancel: f
    }
  };
}
const $a = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : _n(window.visualViewport);
function _n(t) {
  const n = t.height, a = t.offsetTop, r = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: t.scale, keyboardHeight: r };
}
function La() {
  const [t, n] = B($a);
  return q(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(_n(a));
    return r(), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), t;
}
function Dn(t) {
  const [n, a] = B(!1);
  return q(() => {
    if (!t) return;
    const r = window.setTimeout(() => a(!0), Ae.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [t]), t && n;
}
function Za(t) {
  return 1 - Math.pow(1 - t, 3);
}
function Ia() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Vo(t, n, a) {
  const [r, s] = B(() => a ? t : n), i = T(0), o = Ia();
  return q(() => {
    if (o || !a || t === n) {
      const u = requestAnimationFrame(() => s(n));
      return () => cancelAnimationFrame(u);
    }
    const m = performance.now(), h = Ae.motion.count.ms, f = (u) => {
      const g = Math.min(1, (u - m) / h);
      s(t + (n - t) * Za(g)), g < 1 && (i.current = requestAnimationFrame(f));
    };
    return i.current = requestAnimationFrame(f), () => cancelAnimationFrame(i.current);
  }, [a, t, n, o]), q(() => () => cancelAnimationFrame(i.current), []), a && !o && t !== n && r !== n ? r : n;
}
const Yt = Wt({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function _a(t, n) {
  switch (n.type) {
    case "register":
      return t.includes(n.id) ? t : [...t, n.id];
    case "unregister":
      return t.includes(n.id) ? t.filter((a) => a !== n.id) : t;
    default:
      return t;
  }
}
function Eo({ children: t }) {
  const [n, a] = ga(_a, []), r = ge((o) => a({ type: "register", id: o }), []), s = ge((o) => a({ type: "unregister", id: o }), []), i = qe(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: s }),
    [n, r, s]
  );
  return /* @__PURE__ */ e(Yt.Provider, { value: i, children: t });
}
function Fo() {
  const { sheetIds: t, registerSheet: n, unregisterSheet: a } = wt(Yt), r = Fe();
  ze(() => (n(r), () => a(r)), [r, n, a]);
  const s = t.indexOf(r) + 1 || t.length + 1, i = Math.min(s, 2), o = s === t.length;
  return {
    level: i,
    overLimit: s > 2,
    sheetZ: i === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: i === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function Ro() {
  const { sheetIds: t } = wt(Yt);
  return t.length;
}
function Oo(t) {
  return d(t.key, t.vars);
}
const Vn = "−", Da = "–";
function Va(t) {
  const n = String(t).trim(), a = n.startsWith("-") || n.startsWith(Vn), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), o = s.replace(/[^0-9]/g, "") || "0", l = (i + "000").slice(0, 3), m = BigInt(o) * 10n ** 3n + BigInt(l || "0");
  return { negative: a, thousandths: m };
}
function Ea(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function qo(t, n = "compact") {
  const { negative: a, thousandths: r } = Va(t), s = r / 1000n, i = r % 1000n, o = Ea(s.toString());
  let l;
  return n === "detailed" ? l = `.${i.toString().padStart(3, "0")}` : l = i === 0n ? "" : `.${i.toString().padStart(3, "0")}`, `${a ? Vn : ""}${o}${l}`;
}
function Ft(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), s = Number(n[3]);
  if (!(r < 1 || r > 12 || s < 1 || s > 31))
    return { year: a, month: r, day: s };
}
const Rt = (t) => t < 10 ? `0${t}` : String(t);
function an(t) {
  const n = Ft(t);
  return n ? `${Rt(n.day)}/${Rt(n.month)}/${n.year}` : t;
}
function zo(t) {
  const n = an(t.start);
  switch (t.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${Da} ${an(t.end ?? t.start)}`;
    case "month": {
      const a = Ft(t.start);
      return a ? `${Rt(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = Ft(t.start);
      return a ? String(a.year) : n;
    }
  }
}
function Wo(t) {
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
const Fa = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ e("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ e("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function St({ size: t = 28, className: n, ...a }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: Fa
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ e("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function Uo({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ra[n]
    }
  );
}
const Oa = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function Yo({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Oa[n]
    }
  );
}
const qa = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function Go({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: qa[n]
    }
  );
}
const za = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function Wa({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: za[n]
    }
  );
}
const Ua = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function Xo({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ua[n]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ e("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Ga({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ya[n]
    }
  );
}
const Xa = {
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Ka({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Xa[n]
    }
  );
}
const Qa = {
  regular: /* @__PURE__ */ e("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Ja({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Qa[n]
    }
  );
}
const er = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function At({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: er[n]
    }
  );
}
const tr = {
  bold: /* @__PURE__ */ e("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Ue({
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
      children: tr[n]
    }
  );
}
const nr = {
  bold: /* @__PURE__ */ e("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function Pt({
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
      children: nr[n]
    }
  );
}
const ar = {
  regular: /* @__PURE__ */ e("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Gt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ar[n]
    }
  );
}
const rr = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Le({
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
      children: rr[n]
    }
  );
}
const sr = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function ir({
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
      children: sr[n]
    }
  );
}
const dr = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function tt({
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
      children: dr[n]
    }
  );
}
const or = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function _e({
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
      children: or[n]
    }
  );
}
const lr = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" })
};
function Ko({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: lr[n]
    }
  );
}
const cr = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Qo({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: cr[n]
    }
  );
}
const mr = {
  regular: /* @__PURE__ */ e("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
};
function Jo({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: mr[n]
    }
  );
}
const ur = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
};
function el({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
};
function tl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
};
function nl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
};
function al({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: fr[n]
    }
  );
}
const gr = {
  regular: /* @__PURE__ */ e("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
};
function rl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: gr[n]
    }
  );
}
const br = {
  regular: /* @__PURE__ */ e("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
};
function sl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
};
function il({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function dl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const vr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
};
function ol({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const yr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
};
function ll({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function cl({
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
      children: wr[n]
    }
  );
}
const Nr = {
  regular: /* @__PURE__ */ e("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function Sr({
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
      children: Nr[n]
    }
  );
}
const Ar = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function ml({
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
      children: Ar[n]
    }
  );
}
const Pr = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function ul({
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
      children: Pr[n]
    }
  );
}
const Br = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function En({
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
      children: Br[n]
    }
  );
}
const Mr = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function Cr({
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
      children: Mr[n]
    }
  );
}
const jr = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Xt({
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
      children: jr[n]
    }
  );
}
const Tr = {
  bold: /* @__PURE__ */ e("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function Hr({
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
      children: Tr[n]
    }
  );
}
const $r = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Lr({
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
      children: $r[n]
    }
  );
}
const Zr = {
  regular: /* @__PURE__ */ e("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Fn({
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
      children: Zr[n]
    }
  );
}
const Ir = {
  regular: /* @__PURE__ */ e("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function Rn({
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
      children: Ir[n]
    }
  );
}
const _r = {
  regular: /* @__PURE__ */ e("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function ft({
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
      children: _r[n]
    }
  );
}
const Dr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function On({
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
      children: Dr[n]
    }
  );
}
const Vr = {
  regular: /* @__PURE__ */ e("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function qn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Er = {
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Fr({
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
      children: Er[n]
    }
  );
}
const Rr = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Or({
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
      children: Rr[n]
    }
  );
}
const qr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function zn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function Wr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Ur = {
  regular: /* @__PURE__ */ e("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Yr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Gr = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Xr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Kr = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Qr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Kr[n]
    }
  );
}
const Jr = {
  regular: /* @__PURE__ */ e("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function hl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const es = {
  regular: /* @__PURE__ */ e("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function pl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const ts = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function ns({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function fl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function gl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function bl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const is = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function kl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const ds = {
  regular: /* @__PURE__ */ e("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function xl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const os = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: os[n]
    }
  );
}
const cs = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function gt({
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
      children: cs[n]
    }
  );
}
const ms = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function us({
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
      children: ms[n]
    }
  );
}
const hs = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Kt({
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
      children: hs[n]
    }
  );
}
const ps = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Bt({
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
const fs = {
  regular: /* @__PURE__ */ e("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Qt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Wn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function ks({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const xs = {
  regular: /* @__PURE__ */ e("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function vs({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function ws({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: ys[n]
    }
  );
}
const Ns = {
  regular: /* @__PURE__ */ e("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Ss({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Ns[n]
    }
  );
}
const As = {
  regular: /* @__PURE__ */ e("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function Ps({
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
      children: As[n]
    }
  );
}
const Bs = {
  regular: /* @__PURE__ */ e("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function Ms({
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
      children: Bs[n]
    }
  );
}
const Cs = {
  regular: /* @__PURE__ */ e("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function js({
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
      children: Cs[n]
    }
  );
}
const Ts = {
  regular: /* @__PURE__ */ e("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function Hs({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Ts[n]
    }
  );
}
const $s = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function vl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function yl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Zs = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Is({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const _s = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Ds({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Vs = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function wl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Es = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Fs({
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
      children: Es[n]
    }
  );
}
const Rs = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Nl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Os = {
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Sl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  bold: /* @__PURE__ */ e("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function Al({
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
      children: qs[n]
    }
  );
}
const zs = {
  regular: /* @__PURE__ */ e("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function Pl({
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
  fill: /* @__PURE__ */ e("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ e("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ e("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function Bl({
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
      children: Ws[n]
    }
  );
}
const Us = {
  regular: /* @__PURE__ */ e("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function Ml({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  bold: /* @__PURE__ */ e("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function Cl({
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
      children: Ys[n]
    }
  );
}
const Gs = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" })
};
function jl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" })
};
function Tl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Ks = {
  regular: /* @__PURE__ */ e("path", { d: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" })
};
function Hl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Qs = {
  regular: /* @__PURE__ */ e("path", { d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" })
};
function $l({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Js = {
  regular: /* @__PURE__ */ e("path", { d: "M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z" })
};
function Ll({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Zl = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function te({
  value: t,
  flow: n,
  debt: a,
  mode: r,
  trimZeros: s = !1,
  direction: i = "none",
  muted: o = !1,
  unknown: l = !1,
  size: m = "md",
  state: h = "idle",
  disabled: f = !1,
  className: u,
  id: g,
  style: p,
  ref: k,
  ...b
}) {
  const { hidden: x } = Te(), w = x && t !== null && t !== void 0, y = typeof t == "number" ? t < 0 : typeof t == "string" ? t.trim().startsWith("-") || t.trim().startsWith("−") : !1;
  let v = i;
  i !== "none" && (y || w) && (y && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders without it (spec 3.1: the value must be >= 0)."), v = "none");
  const S = we(t, { flow: v === "in" ? "in" : v === "out" ? "out" : n, debt: a, hidden: w, mode: r, trimZeros: s, texts: ae() }), M = [
    "mds-money",
    `mds-money--${m}`,
    m === "lg" ? "mds-number-lg" : "",
    v === "in" ? "mds-money--in" : "",
    o ? "mds-money--muted" : "",
    l ? "mds-money--unknown" : "",
    f ? "mds-money--disabled" : "",
    u
  ].filter(Boolean).join(" ");
  return q(() => {
    if (v !== "in" || !k || typeof k == "function") return;
    k.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: direction=in is ignored on HeroSurface - the green does not read on brand-anchor (spec 3.1, criterion 2).");
  }, [v, k]), h === "loading" ? /* @__PURE__ */ e("span", { ref: k, id: g, style: p, className: M, "aria-busy": "true", "data-ds-check": "money", ...b, children: /* @__PURE__ */ e("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ c("span", { ref: k, id: g, style: p, className: M, "data-ds-check": "money", ...b, children: [
    /* @__PURE__ */ c("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      S.debtWord ? /* @__PURE__ */ e("span", { className: "mds-money-debt", children: S.debtWord }) : null,
      !w && l ? /* @__PURE__ */ e("span", { className: "mds-money-unknown-text", children: d("l.unknown_balance") }) : S.missing ? /* @__PURE__ */ e("span", { className: "mds-money-missing", children: ae().missingGlyph }) : /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ e("bdi", { className: "mds-money-value", dir: "ltr", children: S.hidden ? ae().hiddenGlyph : /* @__PURE__ */ c(J, { children: [
          /* @__PURE__ */ c("span", { className: "mds-money-integer", children: [
            S.sign,
            S.int
          ] }),
          S.frac ? /* @__PURE__ */ e("span", { className: "mds-money-fraction", children: S.frac }) : null
        ] }) }),
        /* @__PURE__ */ e("span", { className: "mds-money-unit", children: S.unit })
      ] })
    ] }, w ? "hidden" : "shown"),
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: w || !l ? S.aria : d("l.unknown_balance") })
  ] });
}
const Il = [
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
function ei({
  onChange: t,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { hidden: m, visible: h } = Te(), f = m ? Ja : Ka, u = d(m ? "button.showAmounts" : "button.hideAmounts"), g = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: o,
      id: s,
      style: i,
      "data-ds-check": "amount-visibility-toggle",
      ...l,
      type: "button",
      className: g,
      "aria-label": u,
      disabled: n,
      onClick: () => t?.(!h),
      children: /* @__PURE__ */ e(f, { size: 24 })
    }
  );
}
const _l = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function Dl({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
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
    s ? "mds-checkbox--disabled" : "",
    i === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: h, id: l, style: m, className: g, "data-ds-check": "checkbox", ...u, children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: s,
        onChange: (p) => r?.(p.target.checked),
        "aria-label": f,
        "aria-invalid": i === "error" || void 0
      }
    ),
    /* @__PURE__ */ e("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ e(Le, { size: 14 }) }),
    /* @__PURE__ */ c("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-checkbox-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    i === "error" ? /* @__PURE__ */ e("span", { className: "mds-checkbox-error mds-type-caption", children: d("checkbox.tickThis") }) : null
  ] });
}
const Vl = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function El({
  label: t,
  items: n,
  value: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const u = Fe(), g = [
    "mds-radio",
    s ? "mds-radio--disabled" : "",
    i === "error" ? "mds-radio--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: h, id: l, style: m, className: g, "data-ds-check": "radio", ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-radio-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": t, children: n.map((p) => {
      const k = p.value === a;
      return /* @__PURE__ */ c("div", { className: "mds-radio-item", children: [
        /* @__PURE__ */ c("label", { className: "mds-control-row mds-radio-row", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "radio",
              className: "mds-radio-input mds-sr-input",
              name: u,
              checked: k,
              disabled: s || p.disabled,
              onChange: () => r?.(p.value)
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-radio-dot" }) }),
          /* @__PURE__ */ c("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-radio-row-label mds-type-body", children: p.label }),
            p.caption ? /* @__PURE__ */ e("span", { className: "mds-radio-caption mds-type-caption", children: p.caption }) : null
          ] })
        ] }),
        k && p.reveal !== void 0 ? /* @__PURE__ */ e("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ e("div", { className: "mds-radio-reveal-content", children: p.reveal }) }) : null
      ] }, p.value);
    }) }),
    i === "error" ? /* @__PURE__ */ e("span", { className: "mds-radio-error mds-type-caption", children: d("radio.choose").replace("{label}", t) }) : null
  ] });
}
const Fl = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function ti({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    s ? "mds-toggle--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: o, style: l, className: f, "data-ds-check": "toggle", ...h, children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: s,
        onChange: (u) => r?.(u.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ c("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-toggle-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-toggle-track", children: /* @__PURE__ */ e("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ e(Le, { size: 14 }) }) }) })
  ] });
}
const Rl = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Un({
  label: t,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = a.length > 0, u = [
    "mds-search-field",
    s ? "mds-search-field--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: u, "data-ds-check": "search-field", ...h, children: [
    /* @__PURE__ */ e(ir, { size: 20 }),
    /* @__PURE__ */ e(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": t,
        placeholder: n,
        value: a,
        disabled: s,
        enterKeyHint: "search",
        onChange: (g) => r?.(g.target.value)
      }
    ),
    f ? /* @__PURE__ */ e(
      ni,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function ni({ onClear: t }) {
  const { isPressed: n, pressProps: a } = E({ onPress: t });
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": d("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ e(tt, { size: 20 })
    }
  );
}
const Ol = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function nt({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: o = !1,
  optional: l = !1,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = Fe(), k = qe(() => `${p}-error`, [p]), b = [
    "mds-field",
    "mds-text-area",
    i === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: h, style: f, className: b, "data-ds-check": "text-area", ...g, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: h ?? p, children: [
      t,
      l ? /* @__PURE__ */ e("span", { className: "mds-text-area-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "textarea",
      {
        ref: u,
        id: h ?? p,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: s,
        "aria-multiline": "true",
        "aria-invalid": i === "error" || void 0,
        "aria-describedby": i === "error" ? k : void 0,
        enterKeyHint: "enter",
        onChange: (x) => r?.(x.target.value),
        onInput: (x) => {
          const w = x.currentTarget;
          w.style.height = "auto", w.style.height = `${w.scrollHeight}px`;
        }
      }
    ),
    i === "error" ? /* @__PURE__ */ c("span", { id: k, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ e(_e, { size: 16 }),
      /* @__PURE__ */ e("span", { children: n })
    ] }) : n ? /* @__PURE__ */ e("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ e("span", { children: n }) }) : null
  ] });
}
const ql = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], rn = 1632, ai = 1641, ri = 1643;
function si(t) {
  let n = "", a = !1;
  for (const s of t) {
    const i = s.codePointAt(0);
    if (i >= rn && i <= ai) {
      const o = String(i - rn);
      n = r(n, o);
      continue;
    }
    if (s >= "0" && s <= "9") {
      n = r(n, s);
      continue;
    }
    if ((i === ri || s === "." || s === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(s, i) {
    return s.includes(".") && s.length - s.indexOf(".") - 1 >= 3 || s === "0" && i === "0" ? s : s === "0" ? i : s + i;
  }
}
function Yn({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  draft: o = !1,
  className: l,
  id: m,
  style: h,
  ref: f,
  useSystemKeyboard: u = !0,
  allowZero: g = !1,
  ...p
}) {
  const [k, b] = B(!1), x = [
    "mds-amount-field",
    s ? "mds-amount-field--disabled" : "",
    i === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    l
  ].filter(Boolean).join(" "), w = k || a === "" ? a : we(a, { mode: "detailed", texts: ae() }).int + we(a, { mode: "detailed", texts: ae() }).frac, y = (A) => A === "" || !/^[0.]+$/.test(A) ? !1 : !g, v = (A) => {
    if (A.includes("-") || A.includes("−")) return;
    const S = si(A);
    y(S) || r?.(S);
  };
  return /* @__PURE__ */ c("div", { id: m, style: h, className: x, "data-ds-check": "amount-field", ...p, children: [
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
          disabled: s,
          "aria-label": t,
          "aria-invalid": i === "error" || void 0,
          onFocus: () => b(!0),
          onBlur: () => b(!1),
          "data-long": w.length > 13 ? "true" : void 0,
          onChange: (A) => v(A.target.value)
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-amount-field-unit", children: ae().unit })
    ] }),
    i === "error" && n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const zl = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], Be = {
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
function Me({ value: t, label: n, style: a, disabled: r, onPress: s }) {
  const { isPressed: i, pressProps: o } = E({ onPress: s, disabled: r }), l = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    i ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: l,
      style: a,
      "aria-label": d(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...o,
      children: /* @__PURE__ */ e("span", { className: "mds-keypad-key-label mds-number-lg", children: t })
    }
  );
}
function ii({ style: t, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: s, pressProps: i } = E({ onPress: a, onLongPress: r, disabled: n }), o = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    s ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: o,
      style: t,
      "aria-label": d("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...i,
      children: /* @__PURE__ */ e(ls, { size: 24 })
    }
  );
}
function di({
  value: t = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const h = t.includes("."), f = h ? (t.split(".")[1] ?? "").length : 0, u = h && f >= 3, g = ["mds-keypad", r ? "mds-keypad--disabled" : "", s].filter(Boolean).join(" "), p = (k) => r || k === "." && h || k !== "." && u;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: g,
      dir: "ltr",
      role: "group",
      "aria-label": d("keypad.srGroup"),
      "data-value": t,
      "data-ds-check": "amount-keypad",
      ...m,
      children: [
        /* @__PURE__ */ e(Me, { value: "1", label: Be[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: p("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ e(Me, { value: "2", label: Be[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: p("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ e(Me, { value: "3", label: Be[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: p("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ e(
          ii,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ e(Me, { value: "4", label: Be[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: p("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ e(Me, { value: "5", label: Be[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: p("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ e(Me, { value: "6", label: Be[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: p("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ e(Me, { value: "7", label: Be[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: p("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ e(Me, { value: "8", label: Be[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: p("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ e(Me, { value: "9", label: Be[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: p("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ e(Me, { value: ".", label: Be["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: p("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ e(Me, { value: "0", label: Be[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: p("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ e(Me, { value: "000", label: Be["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: p("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const Wl = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], De = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function Ul({
  value: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const h = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    s
  ].filter(Boolean).join(" "), f = (u, g) => {
    const p = u === void 0 ? -1 : De.findIndex((k) => k.value === u);
    return De[(p + g + De.length) % De.length] ?? De[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: h,
      role: "radiogroup",
      "aria-label": d("movementType.srGroup"),
      "data-value": t ?? "",
      "data-ds-check": "movement-type-control",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-segmented", children: De.map((u) => /* @__PURE__ */ e(
          oi,
          {
            segment: u,
            selected: u.value === t,
            disabled: a,
            onChange: n,
            walk: f
          },
          u.value
        )) }),
        r === "error" ? /* @__PURE__ */ e("span", { className: "mds-movement-type-error mds-type-caption", children: d("movementType.choose") }) : null
      ]
    }
  );
}
function oi({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r,
  walk: s
}) {
  const { isPressed: i, pressProps: o } = E({ onPress: () => r?.(t.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": d(t.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const h = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (h === 0) return;
        m.preventDefault();
        const f = s(t.value, h);
        r?.(f.value);
        const u = m.currentTarget.parentElement;
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[De.findIndex((p) => p.value === f.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: d(t.word) })
    }
  );
}
const Yl = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function le({
  label: t,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  children: h,
  ...f
}) {
  const { isPressed: u, pressProps: g } = E({ onPress: n, onLongPress: a, disabled: r }), { density: p } = In(), b = [
    "mds-icon-button",
    (s ?? p) === "large" ? "mds-icon-button--large" : "",
    u ? "mds-icon-button--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: m,
      id: o,
      style: l,
      "data-ds-check": "icon-button",
      ...f,
      ...g,
      type: "button",
      className: b,
      "aria-label": t,
      disabled: r,
      children: h
    }
  );
}
const Gl = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function fe({
  variant: t = "primary",
  mode: n = "surface",
  size: a = "md",
  density: r,
  loading: s = !1,
  saveState: i = "idle",
  onSaveShown: o,
  leading: l,
  trailing: m,
  onPress: h,
  onLongPress: f,
  disabled: u = !1,
  className: g,
  id: p,
  style: k,
  ref: b,
  children: x,
  ...w
}) {
  const y = i === "sending", v = s || y, { isPressed: A, pressProps: S } = E({
    onPress: h,
    onLongPress: f,
    disabled: u || v
  }), M = Dn(v), N = i === "saved", C = T(o);
  q(() => {
    C.current = o;
  }, [o]);
  const P = T({ timer: null, fired: !0 });
  q(() => {
    if (!N || P.current.timer !== null && !P.current.fired) return;
    const Z = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, z = Z ? Ae.motion["save-hold-reduced"].ms : Ae.motion["save-hold"].ms, F = Z ? z : Ae.motion["check-draw"].ms + z, G = { timer: null, fired: !1 };
    G.timer = window.setTimeout(() => {
      G.fired = !0, P.current = { timer: null, fired: !0 }, C.current?.();
    }, F), P.current = G;
  }, [N]), q(() => {
    i === "failed" && P.current.timer !== null && !P.current.fired && (window.clearTimeout(P.current.timer), P.current = { timer: null, fired: !0 });
  }, [i]);
  const L = In().density, H = r ?? L, _ = [
    "mds-button",
    `mds-button--${t}`,
    `mds-button--${a}`,
    H === "large" ? "mds-button--large" : "",
    n === "canvas" ? "mds-button--on-canvas" : "",
    n === "focus" ? "mds-button--on-focus" : "",
    A ? "mds-button--pressed" : "",
    y ? "mds-button--saving" : "",
    N ? "mds-button--saved" : "",
    g
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: b,
      id: p,
      style: k,
      "data-ds-check": "button",
      ...w,
      ...S,
      type: "button",
      className: _,
      disabled: u,
      "aria-busy": v || void 0,
      children: [
        M && !y ? /* @__PURE__ */ e("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : l ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: l }) : null,
        /* @__PURE__ */ e("span", { className: "mds-button-label", children: x }),
        m ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: m }) : null,
        y && M ? (
          /* ح24: the spinner replaces the LABEL — the label keeps its box
              (hidden) so the width never moves (criterion 1). */
          /* @__PURE__ */ e("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-button-spinner" }) })
        ) : null,
        N ? (
          /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
              revealed by the check-draw clip — left to right, never
              mirrored; reduced motion lands it complete. The polite
              announcement rides sr.saved. */
          /* @__PURE__ */ c(J, { children: [
            /* @__PURE__ */ e("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ e(Le, { size: 20, className: "mds-button-check" }) }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", role: "status", children: d("sr.saved") })
          ] })
        ) : null
      ]
    }
  );
}
const Xl = [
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
], Jt = /* @__PURE__ */ new Set();
function li(t) {
  Jt.add(t);
}
function ci(t) {
  Jt.delete(t);
}
function mi() {
  return Jt.size;
}
const dt = /* @__PURE__ */ new Set(), Gn = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Gn.seen = !0;
  },
  !0
);
function ie({
  label: t,
  variant: n = "detail",
  size: a = "auto",
  children: r,
  header: s,
  headerActions: i,
  onDismiss: o,
  onClosed: l,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = a === "full", k = T(null), b = T(null), [x, w] = B(0), [y, v] = B(!1), [A, S] = B(!1), [M, N] = B(!1), C = T(0), P = T(0), L = T(0), H = T(null), _ = T(o);
  q(() => {
    _.current = o;
  }, [o]);
  const Z = T(l);
  q(() => {
    Z.current = l;
  }, [l]);
  const z = ge(() => {
    H.current?.focus?.(), _.current(), Z.current?.();
  }, []), F = ge(() => {
    p && (H.current = document.activeElement ?? null);
  }, [p]), [G] = B(() => /* @__PURE__ */ Symbol("sheet")), [se] = B(() => (dt.add(G), dt.size >= 2 || mi() > 0 ? 2 : 1));
  q(
    () => () => {
      dt.delete(G);
    },
    [G]
  );
  const I = () => {
    const R = k.current?.querySelector(".mds-sheet-panel");
    return R ? R.getBoundingClientRect().height * 0.3 : 0;
  }, D = ge(() => {
    if (A) return;
    p || (H.current = document.activeElement ?? null), S(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (ee) => setTimeout(() => ee(performance.now()), 0))(() => {
      const ee = k.current?.querySelector(".mds-sheet-panel");
      if (!ee) {
        z();
        return;
      }
      const j = getComputedStyle(ee).transitionDuration, U = j && j !== "0s" && j !== "";
      if (ee.style.transform = "translateY(100%)", !U) {
        z();
        return;
      }
      const Q = String(j).split(",");
      let Y = 0;
      for (const he of Q) {
        const pe = parseFloat(he);
        Number.isNaN(pe) || (Y = Math.max(Y, he.includes("ms") ? pe : pe * 1e3));
      }
      let O = !1;
      const re = () => {
        O || (O = !0, ee.removeEventListener("transitionend", me), clearTimeout(de), z());
      }, me = (he) => {
        he.target === ee && re();
      }, de = setTimeout(re, Math.ceil(Y * 1.25) + 40);
      ee.addEventListener("transitionend", me);
    });
  }, [A, z, p]), W = T(() => {
  });
  q(() => {
    W.current = D;
  }, [D]);
  const V = (R) => {
    if (!y) return;
    const ee = performance.now(), j = ee - L.current;
    j > 0 && (C.current = (R.clientY - P.current) / j), P.current = R.clientY, L.current = ee, w(Math.max(0, R.clientY - X.current));
  }, X = T(0), ne = (R) => {
    const ee = R.target, j = k.current?.querySelector(".mds-sheet-body");
    if (!(j?.contains(ee) && j && j.scrollTop > 0)) {
      if (A) {
        const Q = k.current?.querySelector(".mds-sheet-panel");
        Q && (Q.style.transform = x ? `translateY(${x}px)` : ""), S(!1);
      }
      C.current = 0, P.current = R.clientY, L.current = performance.now(), v(!0), R.currentTarget.setPointerCapture?.(R.pointerId);
    }
  }, be = () => {
    if (!y) return;
    v(!1);
    const R = x > I(), ee = C.current > 0.6;
    R || ee ? D() : w(0);
  };
  q(() => {
    const R = (ee) => {
      if (ee.key !== "Escape") return;
      let j = null;
      for (const U of dt) j = U;
      j === G && D();
    };
    return window.addEventListener("keydown", R), () => window.removeEventListener("keydown", R);
  }, [D, G]), q(() => {
    if (!p) return;
    const R = k.current?.querySelector(".mds-sheet-body");
    if (!R) return;
    const ee = () => N(R.scrollTop > 0);
    return R.addEventListener("scroll", ee, { passive: !0 }), () => R.removeEventListener("scroll", ee);
  }, [p]), q(() => {
    if (!p) return;
    F();
    const R = typeof requestAnimationFrame == "function" ? (U) => requestAnimationFrame(() => U()) : (U) => setTimeout(U, 0), ee = typeof cancelAnimationFrame == "function" ? (U) => cancelAnimationFrame(U) : (U) => clearTimeout(U), j = R(() => b.current?.focus());
    return () => ee(j);
  }, []), q(() => {
    if (!p) return;
    const R = k.current;
    if (!R || typeof window > "u" || typeof document > "u" || getComputedStyle(R).position !== "fixed") return;
    const ee = [];
    let j = R.parentElement;
    for (; j; ) {
      for (const U of Array.from(j.parentElement?.children ?? []))
        U !== j && U instanceof HTMLElement && !U.contains(R) && (U.setAttribute("inert", ""), ee.push(U));
      j = j.parentElement;
    }
    return () => {
      for (const U of ee) U.removeAttribute("inert");
    };
  }, []);
  const Se = T(null), K = T(0), ke = T(0);
  q(() => {
    if (K.current = performance.now(), typeof document > "u") return;
    const R = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-sheet-open-settle-ms"
    ) ?? "", ee = parseFloat(R);
    ke.current = Number.isNaN(ee) ? 0 : R.includes("ms") ? ee : ee * 1e3;
  }, []);
  const Pe = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    n === "full" ? "mds-sheet--full" : "",
    p ? "mds-sheet--size-full" : "",
    se === 2 ? "mds-sheet--stacked" : "",
    y ? "mds-sheet--dragging" : "",
    A ? "mds-sheet--closing" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (R) => {
        k.current = R, R && (R.close = () => W.current()), typeof u == "function" ? u(R) : u && (u.current = R);
      },
      id: h,
      style: f,
      className: Pe,
      "data-ds-sheet-level": String(se),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t,
      "data-ds-check": "sheet",
      ...g,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (R) => {
              Se.current = R.pointerId;
            },
            onPointerUp: (R) => {
              Se.current === R.pointerId && (Se.current = null, !(performance.now() - K.current < ke.current) && D());
            },
            onPointerCancel: () => {
              Se.current = null;
            },
            onClick: () => {
              Gn.seen || performance.now() - K.current < ke.current || D();
            }
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-sheet-panel",
            style: x ? { transform: `translateY(${x}px)` } : void 0,
            children: [
              p ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ c("header", { className: M ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ c(fe, { variant: "text", className: "mds-sheet-back", onPress: D, children: [
                    /* @__PURE__ */ e(At, {}),
                    d("a.back")
                  ] }),
                  /* @__PURE__ */ e(
                    "h2",
                    {
                      ref: b,
                      className: "mds-sheet-title-full mds-type-label-strong",
                      tabIndex: -1,
                      children: t
                    }
                  )
                ] })
              ) : /* @__PURE__ */ c(J, { children: [
                /* @__PURE__ */ c(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (R) => {
                      X.current = R.clientY - x, ne(R);
                    },
                    onPointerMove: V,
                    onPointerUp: be,
                    onPointerCancel: be,
                    children: [
                      /* @__PURE__ */ e("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ e("header", { className: "mds-sheet-header", children: s !== void 0 ? s : /* @__PURE__ */ e("h2", { className: "mds-sheet-title mds-type-title-section", children: t }) })
                    ]
                  }
                ),
                /* @__PURE__ */ e("div", { className: "mds-sheet-close", children: /* @__PURE__ */ e(le, { label: t, onPress: D, children: /* @__PURE__ */ e(Gt, {}) }) }),
                i ? /* @__PURE__ */ e("div", { className: "mds-sheet-actions", children: i }) : null
              ] }),
              /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: r })
            ]
          }
        )
      ]
    }
  );
}
const Kl = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], ui = We("motion.response-max-ms");
function Xn({
  label: t,
  value: n,
  onChange: a,
  min: r,
  max: s,
  step: i = 1,
  fractional: o = !1,
  unit: l,
  disabled: m = !1,
  className: h,
  id: f,
  style: u,
  ref: g,
  ...p
}) {
  const k = r ?? (o ? 1 : 0), b = n ?? k, x = m || (o ? b - 1 < k : b <= k), w = m || s !== void 0 && b >= s, y = () => String(o ? parseFloat(b.toFixed(3)) : b), [v, A] = B(!1), [S, M] = B(null), N = (I) => {
    const D = S ?? String(parseFloat(b.toFixed(3)));
    let W;
    if (I === "backspace")
      W = D.slice(0, -1);
    else {
      W = D + I;
      const X = W.split(".");
      if (X.length > 2 || X[1] !== void 0 && X[1].length > 3) return;
    }
    M(W);
    const V = Number.parseFloat(W);
    Number.isFinite(V) && (V < k || s !== void 0 && V > s || a?.(parseFloat(V.toFixed(3))));
  }, [C, P] = B(null), L = C ?? String(b), H = T(null), _ = T(() => {
  }), Z = T(n), z = ge(() => {
    H.current !== null && (clearInterval(H.current), H.current = null);
  }, []), F = ge(
    (I) => {
      P(null);
      const D = Z.current ?? k, W = o ? D + I : D + I * i;
      W < k || s !== void 0 && W > s || a?.(Number.isInteger(W) ? W : Number(W.toFixed(3)));
    },
    [k, s, i, a, o]
  );
  q(() => {
    _.current = F, Z.current = n;
  });
  const G = ge((I) => {
    z(), _.current(I), H.current = setInterval(() => _.current(I), ui);
  }, [z]);
  q(() => z, [z]);
  const se = ["mds-quantity-stepper", m ? "mds-quantity-stepper--disabled" : "", h].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: g,
      id: f,
      style: u,
      className: se,
      dir: "ltr",
      role: "group",
      "aria-label": t,
      "data-value": b,
      "data-ds-check": "quantity-stepper",
      ...p,
      children: [
        /* @__PURE__ */ e(
          sn,
          {
            icon: /* @__PURE__ */ e(us, { size: 20 }),
            name: d("quantity.decrease"),
            disabled: x,
            step: () => F(-1),
            startRepeat: () => G(-1),
            stopRepeat: z
          }
        ),
        o ? (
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
                "aria-label": l ? `${t} ${y()} ${l}` : `${t} ${y()}`,
                "data-ds-check": "quantity-value",
                onClick: () => A(!0),
                children: y()
              }
            ),
            l ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
          ] })
        ) : /* @__PURE__ */ c(J, { children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": t,
              value: L,
              disabled: m,
              onFocus: () => P(String(b)),
              onChange: (I) => {
                const D = I.currentTarget.value;
                P(D);
                const W = Number.parseInt(D, 10);
                Number.isFinite(W) && W >= k && (s === void 0 || W <= s) && a?.(W);
              },
              onBlur: () => {
                const I = Number.parseInt(C ?? "", 10), D = Number.isFinite(I) ? Math.min(Math.max(I, k), s ?? Number.MAX_SAFE_INTEGER) : b, W = Math.round(D / i) * i, V = Math.min(Math.max(W, k), s ?? Number.MAX_SAFE_INTEGER);
                V !== b && a?.(V), P(null);
              }
            }
          ),
          l ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: l }) : null
        ] }),
        /* @__PURE__ */ e(
          sn,
          {
            icon: /* @__PURE__ */ e(gt, { size: 20 }),
            name: d("quantity.increase"),
            disabled: w,
            step: () => F(1),
            startRepeat: () => G(1),
            stopRepeat: z
          }
        ),
        o && v ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ e(
            ie,
            {
              label: t,
              variant: "form",
              onDismiss: () => {
                A(!1), M(null);
              },
              children: /* @__PURE__ */ e(
                di,
                {
                  value: S ?? String(parseFloat(b.toFixed(3))),
                  onChange: N,
                  onLongPress: () => {
                    M(null), a?.(k);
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
function sn({
  icon: t,
  name: n,
  disabled: a,
  step: r,
  startRepeat: s,
  stopRepeat: i
}) {
  const { isPressed: o, pressProps: l } = E({
    onPress: r,
    onLongPress: s,
    disabled: a
  }), m = [
    "mds-quantity-stepper-button",
    o ? "mds-quantity-stepper-button--pressed" : ""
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
        (h.key === " " || h.key === "Enter") && !h.repeat && (h.preventDefault(), s());
      },
      onKeyUp: (h) => {
        (h.key === " " || h.key === "Enter") && i();
      },
      ...l,
      onPointerUp: (h) => {
        i(), l.onPointerUp(h);
      },
      onPointerCancel: (h) => {
        i(), l.onPointerCancel(h);
      },
      children: t
    }
  );
}
const Ql = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], hi = {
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
function He(t) {
  if (!t) return;
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)) && !(r < 1 || r > 12 || a < 1 || a > en(s, r)))
    return { year: s, month: r, day: a };
}
function en(t, n) {
  return new Date(Date.UTC(t, n, 0)).getUTCDate();
}
function oe(t) {
  return `${Je(t.day)}/${Je(t.month)}/${t.year}`;
}
function ve(t) {
  return Math.floor(Date.UTC(t.year, t.month - 1, t.day) / 864e5);
}
function Ve(t) {
  const n = new Date(t * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function je(t) {
  const n = He(t);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Je(t) {
  return t < 10 ? `0${t}` : String(t);
}
function pi(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function Kn(t, n) {
  const a = (pi(t) - n + 7) % 7;
  return Ve(ve(t) - a);
}
function Qn(t) {
  return { year: t.year, month: t.month, day: 1 };
}
function fi(t) {
  return { year: t.year, month: t.month, day: en(t.year, t.month) };
}
function Mt(t, n) {
  const a = He(t.start);
  if (!a) return t;
  if (t.size === "week")
    return { ...t, start: oe(Kn(a, n)) };
  if (t.size === "month")
    return { ...t, start: oe(Qn(a)) };
  if (t.size === "custom") {
    const r = He(t.end ?? t.start) ?? a, [s, i] = ve(a) <= ve(r) ? [a, r] : [r, a];
    return { size: "custom", start: oe(s), end: oe(i) };
  }
  return { ...t, start: oe(a) };
}
function bt(t) {
  const n = He(t.start);
  return n ? t.size === "day" ? n : t.size === "week" ? Ve(ve(n) + 6) : t.size === "month" ? fi(n) : He(t.end ?? t.start) ?? n : at();
}
function dn(t, n, a) {
  const r = Mt(t, n), s = He(r.start);
  if (!s) return r;
  if (r.size === "month") {
    const i = s.month + a, o = i < 1 ? { year: s.year - 1, month: 12, day: 1 } : i > 12 ? { year: s.year + 1, month: 1, day: 1 } : { year: s.year, month: i, day: 1 };
    return { size: "month", start: oe(o) };
  }
  if (r.size === "week")
    return { size: "week", start: oe(Ve(ve(s) + a * 7)) };
  if (r.size === "custom") {
    const i = ve(bt(r)) - ve(s) + 1, o = a * i;
    return {
      size: "custom",
      start: oe(Ve(ve(s) + o)),
      end: oe(Ve(ve(bt(r)) + o))
    };
  }
  return { size: "day", start: oe(Ve(ve(s) + a)) };
}
function gi(t, n, a) {
  return t === "month" ? { size: "month", start: oe(Qn(a)) } : t === "week" ? { size: "week", start: oe(Kn(a, n)) } : { size: "day", start: oe(a) };
}
function bi(t, n) {
  return je(t.start) === je(n.start) && t.size === n.size;
}
function at() {
  const t = /* @__PURE__ */ new Date();
  return { year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() };
}
function kt(t) {
  return d(hi[t]);
}
function xt(t) {
  return `${t.day} ${kt(t.month)}`;
}
function Jn(t, n, a = at()) {
  const r = Mt(t, n), s = He(r.start);
  if (!s) return { text: "", spoken: "" };
  const i = bt(r);
  return r.size === "month" ? {
    text: `${Je(s.month)}/${s.year}`,
    spoken: `${kt(s.month)} ${s.year}`
  } : r.size === "week" ? {
    text: `${on(s)} – ${on(i)}`,
    spoken: `${xt(s)} ${d("period.spokenTo")} ${ln(i, s)}`
  } : r.size === "custom" ? {
    text: `${oe(s)} – ${oe(i)}`,
    spoken: `${xt(s)} ${d("period.spokenTo")} ${ln(i, s)}`
  } : {
    text: ve(s) === ve(a) ? d("dateWord.today") : oe(s),
    spoken: `${s.day} ${kt(s.month)} ${s.year}`
  };
}
function on(t) {
  return `${Je(t.day)}/${Je(t.month)}`;
}
function ln(t, n) {
  return t.year !== n.year ? `${xt(t)} ${t.year} ${n.year}` : t.month !== n.month ? `${xt(t)} ${t.year}` : `${t.day} ${kt(t.month)} ${t.year}`;
}
const Ot = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], ea = {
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
function ta({
  month: t,
  value: n,
  items: a,
  min: r,
  max: s,
  weekStart: i = 0,
  mode: o = "single",
  onChange: l,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = at(), k = qe(() => {
    const M = t.split("/");
    if (M.length === 2) {
      const N = Number.parseInt(M[1], 10), C = Number.parseInt(M[0], 10);
      if (Number.isFinite(N) && Number.isFinite(C) && C >= 1 && C <= 12)
        return { year: N, month: C };
    }
    return { year: p.year, month: p.month };
  }, [t, p.year, p.month]), b = qe(
    () => xi(k.year, k.month, i),
    [k.year, k.month, i]
  ), x = o === "single" && typeof n == "string" ? n : void 0, w = o === "range" && n !== void 0 && typeof n != "string" ? n : void 0, y = b.flat().find((M) => M !== null)?.date, v = ["mds-month-grid", `mds-month-grid--${o}`, m].filter(Boolean).join(" "), A = d("month.srGrid", { month: d(ea[k.month]), year: k.year }), S = (M) => {
    if (o === "single") {
      l?.(M.date);
      return;
    }
    if (o === "range") {
      if (w === void 0 || w.start === void 0 || w.end !== void 0) {
        l?.({ start: M.date });
        return;
      }
      if (je(M.date) <= je(w.start)) {
        l?.({ start: M.date });
        return;
      }
      l?.({ start: w.start, end: M.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      className: v,
      role: "grid",
      "aria-label": A,
      "data-month": `${String(k.month).padStart(2, "0")}/${k.year}`,
      onKeyDown: o === "view" ? void 0 : (M) => wi(M),
      "data-ds-check": "month-grid",
      ...g,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-month-days", role: "row", children: Ot.map((M, N) => /* @__PURE__ */ e("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: d(Ot[(N + i) % 7]) }, N)) }),
        b.map((M, N) => /* @__PURE__ */ e("div", { className: "mds-month-week", role: "row", children: M.map((C, P) => {
          if (!C)
            return /* @__PURE__ */ e("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, P);
          const L = C.date === y;
          return /* @__PURE__ */ e(
            ki,
            {
              day: C,
              selected: x === C.date,
              rangeStart: w?.start === C.date,
              rangeEnd: w?.end === C.date,
              inRange: w?.start !== void 0 && w?.end !== void 0 && je(w.start) <= je(C.date) && je(C.date) <= je(w.end),
              count: a?.[C.date] ?? 0,
              disabled: r !== void 0 && je(C.date) < je(r) || s !== void 0 && je(C.date) > je(s),
              focusable: L,
              mode: o,
              isToday: ve(C) === ve(p),
              onPick: S
            },
            C.date
          );
        }) }, N))
      ]
    }
  );
}
function ki({
  day: t,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: s,
  count: i,
  disabled: o,
  focusable: l,
  mode: m,
  isToday: h,
  onPick: f
}) {
  const u = m !== "view" && !o, { isPressed: g, pressProps: p } = E({
    onPress: () => f(t),
    disabled: !u
  }), k = vi(t, h, i), b = [
    "mds-month-cell-button",
    n || a || r ? "mds-month-cell-button--selected" : "",
    s ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    h ? "mds-month-cell-button--today" : "",
    g ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), x = /* @__PURE__ */ c("span", { className: i >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    i >= 1 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
    i >= 2 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
    i >= 3 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null
  ] }), w = /* @__PURE__ */ e("span", { className: "mds-month-mark", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) });
  return /* @__PURE__ */ e("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || s ? !0 : void 0, children: m === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": t.date, children: [
    w,
    x
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: b,
      "aria-label": k,
      disabled: o,
      tabIndex: l ? 0 : -1,
      "data-day": t.date,
      ...u ? p : {},
      children: [
        w,
        x
      ]
    }
  ) });
}
function xi(t, n, a) {
  const r = en(t, n), s = (new Date(Date.UTC(t, n - 1, 1)).getUTCDay() - a + 7) % 7, i = [];
  for (let l = 0; l < s; l += 1) i.push(null);
  for (let l = 1; l <= r; l += 1)
    i.push({ year: t, month: n, day: l, date: oe({ year: t, month: n, day: l }) });
  for (; i.length % 7 !== 0; ) i.push(null);
  const o = [];
  for (let l = 0; l < i.length; l += 7) o.push(i.slice(l, l + 7));
  return o;
}
function vi(t, n, a) {
  let r = d("month.srCell", {
    day: t.day,
    month: d(ea[t.month]),
    weekday: d(Ot[yi(t)])
  });
  return n && (r = d("month.srCellToday", { name: r, today: d("dateWord.today") })), a > 0 && (r = d("month.srCellCount", { name: r, counted: Ut(a, Hn.dayItems) })), r;
}
function yi(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function wi(t) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(t.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Ni(n.dataset.day);
  if (!a) return;
  t.preventDefault();
  const r = t.key === "ArrowRight" ? -1 : t.key === "ArrowLeft" ? 1 : t.key === "ArrowUp" ? -7 : 7, s = oe(Ve(ve(a) + r)), i = t.currentTarget.querySelector(`button[data-day="${s}"]`);
  i && !i.disabled && i.focus();
}
function Ni(t) {
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)))
    return { year: s, month: r, day: a };
}
const Jl = [
  "default",
  "month-data",
  "today-ring",
  "items-dots",
  "day-disabled",
  "range-start",
  "range-growing",
  "range-complete",
  "view-mode",
  "month-swap"
];
function $e({
  label: t,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: s,
  disabled: i = !1,
  describedBy: o,
  caption: l,
  onRetry: m,
  leading: h = !0,
  trailing: f,
  className: u,
  id: g,
  style: p,
  ref: k,
  ...b
}) {
  const x = La(), w = x.keyboardHeight > 0 ? {
    bottom: `calc(${x.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, y = ["mds-action-bar", h ? "mds-action-bar--more" : "", u].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: k,
      id: g,
      style: { ...w, ...p },
      className: y,
      role: "group",
      "aria-label": t,
      "data-ds-check": "action-bar",
      ...b,
      children: [
        l ? /* @__PURE__ */ e(fe, { variant: "text", onPress: m, className: "mds-action-bar-secondary", children: l }) : null,
        /* @__PURE__ */ e(
          fe,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            saveState: r,
            onSaveShown: s,
            disabled: i,
            "aria-describedby": o,
            leading: f,
            className: "mds-action-bar-primary",
            children: t
          }
        )
      ]
    }
  );
}
const ec = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function Ct({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  let f = t;
  return t.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), f = t.slice(0, 4)), /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-segmented", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "segmented-control",
      ...h,
      children: f.map((u) => /* @__PURE__ */ e(
        Si,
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
function Si({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = E({ onPress: () => r(t.value), disabled: a }), o = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: t.label })
      ]
    }
  );
}
const tc = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], na = ["day", "week", "month"];
function Ai({
  value: t,
  items: n = na,
  max: a,
  weekStart: r = 0,
  onChange: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const [f, u] = B(!1), g = Mt(t, r), p = at(), k = Jn(g, r, p), b = dn(g, r, 1), x = He(a), w = x !== void 0 && ve(bt(b)) > ve(x), y = g.size === "day" || g.size === "week" || g.size === "month" ? gi(g.size, r, p) : void 0, v = y !== void 0 && !bi(g, y), A = ["mds-period-switcher", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: A, "data-size": g.size, "data-ds-check": "period-switcher", ...h, children: [
    /* @__PURE__ */ e(
      le,
      {
        label: d(cn(g.size, -1)),
        onPress: () => s?.(dn(g, r, -1)),
        children: /* @__PURE__ */ e(At, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ e(Bi, { text: k.text }) : /* @__PURE__ */ e(
      Pi,
      {
        name: d("period.srName", { spoken: k.spoken }),
        text: k.text,
        onOpen: () => u(!0)
      }
    ),
    /* @__PURE__ */ e(
      le,
      {
        label: d(cn(g.size, 1)),
        onPress: () => s?.(b),
        disabled: w,
        children: /* @__PURE__ */ e(Ue, { size: 24 })
      }
    ),
    v && y ? /* @__PURE__ */ e(
      fe,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => s?.(y),
        children: d(Ti(g.size))
      }
    ) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: k.spoken }),
    f && n.length > 1 ? /* @__PURE__ */ e(
      Mi,
      {
        value: g,
        items: n,
        weekStart: r,
        onResize: (S) => {
          s?.(S), u(!1);
        },
        onDismiss: () => u(!1)
      }
    ) : null
  ] });
}
function Pi({
  name: t,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: s } = E({ onPress: a }), i = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: i, "aria-label": t, ...s, children: [
    /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ e(Pt, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function Bi({ text: t }) {
  return /* @__PURE__ */ e("span", { className: "mds-period-label", children: /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t) });
}
function Mi({
  value: t,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: s
}) {
  const [i, o] = B(!1), l = na.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: d(ji(m))
  }));
  return /* @__PURE__ */ c(ie, { label: d("period.sheetTitle"), onDismiss: s, children: [
    l.length > 1 ? /* @__PURE__ */ e(
      Ct,
      {
        label: d("period.sizeGroup"),
        leading: l,
        value: t.size === "custom" ? "" : t.size,
        onChange: (m) => {
          r(Mt({ size: m, start: t.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ e(Ci, { armed: i, onArm: () => o(!0) }) : null,
    i ? /* @__PURE__ */ e($e, { label: d("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function Ci({ armed: t, onArm: n }) {
  const { isPressed: a, pressProps: r } = E({ onPress: n }), s = [
    "mds-period-custom",
    t ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", className: s, "aria-pressed": t, ...r, children: /* @__PURE__ */ e("span", { className: "mds-period-custom-text mds-type-body-strong", children: d("period.custom") }) });
}
function ji(t) {
  return t === "day" ? "period.day" : t === "week" ? "period.week" : t === "month" ? "period.month" : "period.custom";
}
function cn(t, n) {
  return t === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : t === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : t === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function Ti(t) {
  return t === "week" ? "period.thisWeek" : t === "month" ? "period.thisMonth" : "period.today";
}
const nc = [
  "default",
  "month-current",
  "stepped-back",
  "week-past",
  "day-today",
  "sheet-open",
  "custom-armed",
  "next-disabled",
  "month-only"
];
function aa({ label: t, value: n, min: a, max: r, onChange: s, onDismiss: i }) {
  const [o, l] = B(() => {
    const h = He(n) ?? at();
    return { size: "month", start: `01/${String(h.month).padStart(2, "0")}/${h.year}` };
  }), m = o.start.slice(3);
  return /* @__PURE__ */ c(ie, { label: t, onDismiss: i, children: [
    /* @__PURE__ */ e(Ai, { items: ["month"], value: o, onChange: l }),
    /* @__PURE__ */ e(
      ta,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: Hi(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (h) => typeof h == "string" && s?.(h)
      },
      m
    )
  ] });
}
function Hi(t, n) {
  const a = He(t);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function ac({
  label: t,
  value: n,
  min: a,
  max: r,
  onChange: s,
  optional: i = !1,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, k] = B(!1), b = [
    "mds-date-field",
    l === "error" ? "mds-date-field--error" : "",
    o ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), x = n !== void 0 ? Jn({ size: "day", start: n }, 0).spoken : void 0, w = x !== void 0 ? d("datePicker.srName", { label: t, date: x }) : t;
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: f, className: b, "data-ds-check": "date-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-date-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      $i,
      {
        name: w,
        text: n,
        disabled: o,
        error: l === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        optional: i,
        onClearValue: () => s?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-field-error mds-type-caption", children: d("dateQuick.choose") }) : null,
    p ? /* @__PURE__ */ e(
      aa,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        onChange: (y) => {
          s?.(y), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function $i({
  name: t,
  text: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  optional: o,
  onClearValue: l
}) {
  const { isPressed: m, pressProps: h } = E({ onPress: s, disabled: a }), f = [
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
          /* @__PURE__ */ e(Kt, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && i ? /* @__PURE__ */ e(le, { label: d("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(tt, { size: 20 }) }) : null
  ] });
}
const rc = [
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
function $t(t) {
  if (!t) return Number.NaN;
  const n = t.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s) ? Number.NaN : s * 1e4 + r * 100 + a;
}
function sc({
  label: t,
  value: n,
  items: a,
  min: r,
  max: s,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, k] = B(!1), b = a.some((v) => v.value === n), x = n !== void 0 && !b ? n : void 0, w = (v) => {
    const A = $t(v), S = $t(r), M = $t(s);
    return !!(Number.isFinite(A) && Number.isFinite(S) && A < S || Number.isFinite(A) && Number.isFinite(M) && A > M);
  }, y = [
    "mds-date-quick",
    l === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      className: y,
      role: "radiogroup",
      "aria-label": t,
      "data-value": n ?? "",
      "data-ds-check": "date-quick-chips",
      ...g,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((v) => /* @__PURE__ */ e(
            Li,
            {
              item: v,
              selected: v.value === n,
              disabled: o || w(v.value),
              onChange: i
            },
            v.value
          )),
          /* @__PURE__ */ e(
            Zi,
            {
              customDate: x,
              disabled: o,
              onChange: i,
              onOpenSheet: () => k(!0)
            }
          )
        ] }),
        l === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-quick-error mds-type-caption", children: d("dateQuick.choose") }) : null,
        p ? /* @__PURE__ */ e(
          aa,
          {
            label: d("dateQuick.other"),
            value: x,
            min: r,
            max: s,
            onChange: (v) => {
              i?.(v), k(!1);
            },
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
function Li({
  item: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = E({ onPress: () => r?.(t.value), disabled: a }), o = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": d("dateQuick.chipName", { label: t.label, value: t.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
    }
  );
}
function Zi({
  customDate: t,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const s = t !== void 0, { isPressed: i, pressProps: o } = E({
    onPress: () => s ? a?.(t) : r(),
    disabled: n
  }), l = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    s ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": s,
      "aria-label": s ? t : d("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...o,
      children: s ? /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: t }) : /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ e(Kt, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: d("dateQuick.other") })
      ] })
    }
  );
}
const ic = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function Ii(t) {
  return t < 10 ? `0${t}` : String(t);
}
function ra(t) {
  const n = Math.max(0, Math.min(1439, Math.round(t))), a = Math.floor(n / 60), r = n % 60, s = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${Ii(r)}`;
  return {
    text: `${o} ${d(s ? "time.am" : "time.pm")}`,
    spoken: `${o} ${d(s ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const mn = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function dc({
  label: t,
  value: n,
  step: a = 15,
  min: r,
  max: s,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, k] = B(!1), b = n !== void 0 ? ra(n) : void 0, x = [
    "mds-time-field",
    l === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: f, className: x, "data-ds-check": "time-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-time-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      _i,
      {
        label: t,
        formatted: b,
        disabled: o,
        error: l === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ e("span", { className: "mds-time-field-error mds-type-caption", children: d("timePicker.choose") }) : null,
    p ? /* @__PURE__ */ e(
      Di,
      {
        label: t,
        value: n,
        step: a,
        min: r,
        max: s,
        onApply: (w) => {
          i?.(w), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function _i({
  label: t,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: o
}) {
  const { isPressed: l, pressProps: m } = E({ onPress: s, disabled: a }), h = n ? d("timePicker.srName", { label: t, time: n.spoken }) : t, f = [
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
        className: f,
        "aria-label": h,
        disabled: a,
        "data-ds-exempt": "",
        ...m,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ e("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ e(Bt, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    i ? /* @__PURE__ */ e(le, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ e(tt, { size: 20 }) }) : null
  ] });
}
function Di({
  label: t,
  value: n,
  step: a,
  min: r,
  max: s,
  onApply: i,
  onDismiss: o
}) {
  const [l, m] = B(n), [h, f] = B(n !== void 0 && n >= 720 ? "pm" : "am"), u = l !== void 0 ? ra(l) : void 0, g = h === "am", p = Vi(a), k = (y) => (r === void 0 || y >= r) && (s === void 0 || y <= s), b = (y) => p.some((v) => k(Lt(y, v, g))), x = (y) => mn.some((v) => k(Lt(v, y, g))), w = () => {
    l !== void 0 && i(l);
  };
  return /* @__PURE__ */ c(ie, { variant: "form", label: t, onDismiss: o, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : d("money.missing") }) }),
    /* @__PURE__ */ e(
      Ct,
      {
        label: d("time.periodGroup"),
        leading: [
          { value: "am", label: d("time.am") },
          { value: "pm", label: d("time.pm") }
        ],
        value: h,
        onChange: (y) => {
          if (f(y === "pm" ? "pm" : "am"), l === void 0) return;
          const v = Math.floor(l / 60), A = v % 12 === 0 ? 12 : v % 12, S = y === "pm" ? 12 : 0, M = A % 12 + S;
          m(M * 60 + l % 60);
        }
      }
    ),
    /* @__PURE__ */ e(
      un,
      {
        title: d("time.hour"),
        options: mn.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !b(y)
        })),
        selected: l === void 0 ? void 0 : String(Math.floor(l / 60) % 12 === 0 ? 12 : Math.floor(l / 60) % 12),
        onChange: (y) => {
          const v = Number.parseInt(y, 10), A = l === void 0 ? 0 : l % 60;
          m(Lt(v, A, g));
        }
      }
    ),
    /* @__PURE__ */ e(
      un,
      {
        title: d("time.minutes"),
        options: p.map((y) => ({
          value: String(y),
          label: y < 10 ? `0${y}` : String(y),
          disabled: !x(y)
        })),
        selected: l === void 0 ? void 0 : String(l % 60),
        onChange: (y) => {
          const v = Number.parseInt(y, 10), A = l === void 0 ? 12 : Math.floor(l / 60);
          m(A * 60 + v);
        }
      }
    ),
    /* @__PURE__ */ e($e, { label: d("timePicker.apply"), onPress: w, disabled: l === void 0, leading: !0 })
  ] });
}
function Lt(t, n, a) {
  return (t % 12 + (a ? 0 : 12)) * 60 + n;
}
function Vi(t) {
  const n = t > 0 && 60 % t === 0 ? t : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function un({
  title: t,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ e("span", { className: "mds-time-slot-title mds-type-label-strong", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": t, children: n.map((s) => /* @__PURE__ */ e(
      Ei,
      {
        option: s,
        selected: s.value === a,
        onChange: r
      },
      s.value
    )) })
  ] });
}
function Ei({
  option: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = E({ onPress: () => a(t.value), disabled: t.disabled }), i = [
    "mds-filter-chip",
    "mds-time-slot-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      className: i,
      "aria-checked": n,
      "aria-label": t.label,
      disabled: t.disabled,
      "data-ds-exempt": t.disabled ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: t.label })
    }
  );
}
const oc = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function Fi(t) {
  return t === 1 ? d("duration.hourOne") : t === 2 ? d("duration.hourTwo") : `${t} ${t >= 3 && t <= 10 ? d("duration.hourFew") : d("duration.hourMany")}`;
}
function Ri(t) {
  return t === 1 ? d("duration.minuteOne") : t === 2 ? d("duration.minuteTwo") : `${t} ${t >= 3 && t <= 10 ? d("duration.minuteFew") : d("duration.minuteMany")}`;
}
function qt(t) {
  const n = Math.max(0, Math.min(1440, Math.round(t))), a = Math.floor(n / 60), r = n % 60, s = [];
  return a > 0 && s.push(Fi(a)), r === 30 && a > 0 ? s.push(d("duration.half")) : r > 0 && s.push(`${a > 0 ? d("duration.and") : ""}${Ri(r)}`), s.join(" ");
}
const Oi = [15, 30, 45, 60, 90, 120, 180, 240];
function lc({
  label: t,
  value: n,
  min: a = 15,
  max: r = 720,
  step: s = 15,
  onChange: i,
  disabled: o = !1,
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(!1), k = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: f, id: m, style: h, className: k, "data-ds-check": "duration-picker", ...u, children: [
    /* @__PURE__ */ e("span", { className: "mds-duration-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      qi,
      {
        label: t,
        text: n !== void 0 ? qt(n) : void 0,
        disabled: o,
        onOpen: () => p(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    g ? /* @__PURE__ */ e(
      zi,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        step: s,
        onApply: (b) => {
          i?.(b), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function qi({
  label: t,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: s,
  onClearValue: i
}) {
  const { isPressed: o, pressProps: l } = E({ onPress: r, disabled: a }), m = n ? d("durationPicker.srName", { label: t, duration: n }) : t, h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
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
    s ? /* @__PURE__ */ e(le, { label: d("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ e(tt, { size: 20 }) }) : null
  ] });
}
function zi({
  label: t,
  value: n,
  min: a,
  max: r,
  step: s,
  onApply: i,
  onDismiss: o
}) {
  const [l, m] = B(n), h = l !== void 0 ? qt(l) : void 0;
  return /* @__PURE__ */ c(ie, { label: t, onDismiss: o, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: h ?? d("money.missing") }) }),
    /* @__PURE__ */ e("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": d("duration.common"), children: Oi.map((f) => /* @__PURE__ */ e(
      Wi,
      {
        label: qt(f),
        selected: l === f,
        onChange: () => m(f)
      },
      f
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ e("span", { className: "mds-duration-other-title mds-type-label-strong", children: d("duration.other") }),
      /* @__PURE__ */ e(
        Xn,
        {
          label: d("duration.other"),
          value: l,
          min: a,
          max: r,
          step: s,
          onChange: (f) => m(Math.min(Math.max(f, a), r))
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: h ?? "" }),
      /* @__PURE__ */ e("span", { className: "mds-duration-other-text mds-type-body", children: h ?? "" })
    ] }),
    /* @__PURE__ */ e(
      $e,
      {
        label: d("durationPicker.apply"),
        onPress: () => l !== void 0 && i(l),
        disabled: l === void 0,
        leading: !0
      }
    )
  ] });
}
function Wi({
  label: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = E({ onPress: a }), i = [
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
      className: i,
      "aria-checked": n,
      "aria-label": t,
      "data-ds-exempt": "",
      ...s,
      children: /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: t })
    }
  );
}
const cc = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function rt({
  label: t,
  trailing: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-empty-state", a].filter(Boolean).join(" "),
      "data-ds-check": "empty-state",
      ...o,
      children: [
        /* @__PURE__ */ e("p", { className: "mds-empty-state-sentence", children: t }),
        n ? /* @__PURE__ */ e("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const mc = ["default", "withAction"], Ui = {
  done: Fr,
  waiting: Or
};
function Yi(t) {
  let n = t.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function ce({
  size: t = "md",
  variant: n = "surface",
  value: a,
  src: r,
  tone: s,
  children: i,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const u = s === "done" || s === "waiting" ? Ui[s] : null, [g, p] = B(
    r ? "loading" : "loaded"
  ), [k, b] = B(r);
  k !== r && (b(r), p(r ? "loading" : "loaded"));
  const x = !!r && g !== "failed", w = i ? void 0 : a ? Yi(a) : void 0, y = [
    "mds-entity-mark",
    `mds-entity-mark--${t}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: h, id: l, style: m, className: y, "aria-hidden": "true", "data-ds-check": "entity-mark", ...f, children: [
    x ? /* @__PURE__ */ e(
      "img",
      {
        src: r,
        alt: "",
        draggable: !1,
        className: "mds-entity-mark-image",
        onLoad: () => p("loaded"),
        onError: () => p("failed")
      }
    ) : i ?? (w ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-initial", children: w }) : null),
    u ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ e(u, { size: 14 }) }) : null
  ] });
}
const uc = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImage"
];
function hn(t) {
  return t != null && typeof t != "string";
}
function Ie({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: s,
  trailing: i,
  onPress: o,
  landed: l = !1,
  disabled: m = !1,
  className: h,
  id: f,
  style: u,
  ref: g,
  ...p
}) {
  const { isPressed: k, pressProps: b } = E({ onPress: () => o?.(), disabled: m }), x = o !== void 0, w = [
    "mds-object-row",
    hn(t) ? "mds-object-row--icon" : "",
    k ? "mds-object-row--pressed" : "",
    l ? "mds-object-row--landed" : "",
    m ? "mds-object-row--disabled" : "",
    x ? "" : "mds-object-row--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    x ? "button" : "div",
    {
      ref: g,
      id: f,
      style: u,
      type: x ? "button" : void 0,
      className: w,
      disabled: x ? m : void 0,
      ...x ? b : {},
      "data-ds-check": "object-row",
      ...p,
      children: [
        hn(t) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ e("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: t })
        ) : /* @__PURE__ */ e(
          ce,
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
        s !== void 0 || i ? /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          s !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: typeof s == "string" ? /* @__PURE__ */ e("bdi", { dir: "ltr", children: s }) : (
            /* A Money node renders itself (its own LTR isolation, sign,
               unit and hidden-amounts behaviour) — never re-wrapped. */
            s
          ) }) : null,
          i ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: i }) : null
        ] }) : null
      ]
    }
  );
}
const hc = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function $({
  variant: t,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  return /* @__PURE__ */ e(
    "span",
    {
      ref: s,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${t}`, n].filter(Boolean).join(" "),
      "data-ds-check": "skeleton",
      ...i
    }
  );
}
const pc = ["body", "caption", "hero", "mark"], Gi = [0, 1, 2];
function fc({
  label: t,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: s = !1,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, k] = B(!1), b = [
    "mds-party-field",
    l === "error" ? "mds-party-field--error" : "",
    o ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), x = n !== void 0 ? d("party.srName", { label: t, name: n.label }) : d("party.srNone", { label: t });
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: f, className: b, "data-ds-check": "party-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-party-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Xi,
      {
        name: x,
        party: n,
        disabled: o,
        error: l === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ e("span", { className: "mds-party-field-error mds-type-caption", children: d("party.choose") }) : null,
    p ? /* @__PURE__ */ e(
      Ki,
      {
        label: t,
        value: n,
        items: a,
        mode: r,
        loading: s,
        onPick: (w) => {
          i?.(w), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function Xi({
  name: t,
  party: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: o
}) {
  const { isPressed: l, pressProps: m } = E({ onPress: s, disabled: a }), h = [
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
        children: n ? /* @__PURE__ */ c(J, { children: [
          /* @__PURE__ */ e(ce, { size: "sm", value: n.label }),
          /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    i ? /* @__PURE__ */ e(le, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ e(tt, { size: 20 }) }) : null
  ] });
}
function Ki({
  label: t,
  value: n,
  items: a,
  mode: r,
  loading: s,
  onPick: i,
  onDismiss: o
}) {
  const [l, m] = B(""), h = T(null);
  q(() => {
    h.current?.querySelector("input")?.focus();
  }, []);
  const f = l.trim().toLowerCase(), u = f ? a.filter((b) => b.label.toLowerCase().includes(f)) : a, g = f && a.some((b) => b.label.trim().toLowerCase() === f), p = l.trim(), k = p !== "" && !g;
  return /* @__PURE__ */ e(ie, { label: t, onDismiss: o, children: /* @__PURE__ */ c("div", { ref: h, className: "mds-party-sheet", children: [
    /* @__PURE__ */ e(
      Un,
      {
        label: t,
        placeholder: d("search.in", { area: t }),
        value: l,
        onChange: m
      }
    ),
    s ? /* @__PURE__ */ e("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Gi.map((b) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ e($, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "caption" })
      ] })
    ] }, b)) }) : u.length === 0 && !k ? a.length === 0 ? /* @__PURE__ */ e(rt, { label: d("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": t, children: [
      k ? /* @__PURE__ */ e(
        Ji,
        {
          name: p,
          role: r,
          onPick: () => i({ value: p, label: p })
        }
      ) : null,
      u.map((b) => /* @__PURE__ */ e(
        Qi,
        {
          party: b,
          selected: n?.value === b.value,
          onPick: () => i(b)
        },
        b.value
      ))
    ] })
  ] }) });
}
function Qi({
  party: t,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = E({ onPress: a }), i = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("div", { className: i, role: "option", "aria-selected": n, children: /* @__PURE__ */ e(
    Ie,
    {
      label: t.label,
      caption: t.caption,
      leading: t.label,
      value: t.debt !== void 0 ? /* @__PURE__ */ e(te, { value: t.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ e(Le, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...s
    }
  ) });
}
function Ji({
  name: t,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = E({ onPress: a }), i = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), o = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", l = d("party.add", { name: t, role: d(o) }), m = d("party.srAdd", { name: t, role: d(o) });
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": m,
      ...s,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ e(gt, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-party-add-text mds-type-body-strong", children: l })
      ]
    }
  );
}
const gc = [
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
function bc({
  label: t,
  items: n,
  value: a,
  direction: r = "out",
  onChange: s,
  disabled: i = !1,
  state: o = "idle",
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(!1), k = [
    "mds-fund-picker",
    o === "error" ? "mds-fund-picker--error" : "",
    i ? "mds-fund-picker--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: f, id: m, style: h, className: k, "data-count": n.length, "data-ds-check": "fund-picker", ...u, children: [
    n.length === 1 ? /* @__PURE__ */ e(ed, { fund: n[0], direction: r, disabled: i, onOpen: () => p(!0) }) : n.length <= 4 ? /* @__PURE__ */ e(
      td,
      {
        label: t,
        items: n,
        value: a,
        disabled: i,
        onChange: s
      }
    ) : /* @__PURE__ */ e(J, { children: /* @__PURE__ */ e(
      ad,
      {
        label: t,
        fund: n.find((b) => b.value === a),
        disabled: i,
        onOpen: () => p(!0)
      }
    ) }),
    o === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-picker-error mds-type-caption", children: d("fund.choose") }) : null,
    g ? /* @__PURE__ */ e(
      rd,
      {
        label: t,
        items: n,
        value: a,
        onPick: (b) => {
          s?.(b), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function ed({
  fund: t,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = E({ onPress: r, disabled: a }), o = [
    "mds-fund-single",
    s ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: o, disabled: a, ...i, children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: t.leading }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-prefix mds-type-label", children: d(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-name mds-type-body-strong", children: t.label })
  ] });
}
function td({
  label: t,
  items: n,
  value: a,
  disabled: r,
  onChange: s
}) {
  const { hidden: i } = Te();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-chips-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": t, children: n.map((o) => /* @__PURE__ */ e(
      nd,
      {
        fund: o,
        selected: o.value === a,
        hidden: i,
        disabled: r,
        onChange: () => s?.(o.value)
      },
      o.value
    )) })
  ] });
}
function nd({
  fund: t,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: s
}) {
  const { isPressed: i, pressProps: o } = E({ onPress: s, disabled: r || t.disabled }), l = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = t.label;
  if (t.balance !== void 0) {
    const h = we(t.balance, { hidden: a, texts: ae() });
    m = d("fund.srChip", { name: m, balance: h.aria });
  }
  return t.disabled && (m = d("fund.srChipDisabled", { name: m })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || t.disabled,
      "data-ds-exempt": "",
      ...o,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: t.leading }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: t.label }),
        t.balance !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ e(te, { value: t.balance }) }) : null
      ]
    }
  );
}
function ad({
  label: t,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = E({ onPress: r, disabled: a }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    s ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ e("button", { type: "button", className: o, "aria-label": t, disabled: a, ...i, children: n ? /* @__PURE__ */ c(J, { children: [
      /* @__PURE__ */ e("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function rd({
  label: t,
  items: n,
  value: a,
  onPick: r,
  onDismiss: s
}) {
  return /* @__PURE__ */ e(ie, { label: t, onDismiss: s, children: /* @__PURE__ */ e("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": t, children: n.map((i) => {
    const o = i.disabled;
    return /* @__PURE__ */ e(
      Ie,
      {
        label: i.label,
        leading: i.leading,
        value: i.balance !== void 0 ? /* @__PURE__ */ e(te, { value: i.balance }) : void 0,
        trailing: i.value === a ? /* @__PURE__ */ e(Le, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => r(i.value)
      },
      i.value
    );
  }) }) });
}
const kc = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function tn({
  label: t,
  caption: n,
  value: a,
  onPress: r,
  onDismiss: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = T(null);
  return q(() => {
    f.current?.focus();
  }, []), /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-confirm-sheet", i].filter(Boolean).join(" "),
      ...h,
      children: /* @__PURE__ */ c(
        ie,
        {
          label: t,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ e("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ e(zn, {}) }),
              /* @__PURE__ */ e("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: t }),
              /* @__PURE__ */ e("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ e(
                fe,
                {
                  ref: f,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: d("button.back")
                }
              ),
              /* @__PURE__ */ e(fe, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: r, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const xc = [
  "default",
  "focused",
  "pressed"
], sd = {
  done: En,
  waiting: Cr,
  problem: Xt,
  info: Hr
}, id = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function Ne({
  tone: t,
  label: n,
  icon: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = t === "neutral" ? null : sd[t], h = a !== void 0 ? a : m ? /* @__PURE__ */ e(m, { size: 14 }) : null, f = ["mds-status-badge", `mds-status-badge--${t}`, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { ref: o, id: s, style: i, className: f, "data-ds-check": "status-badge", ...l, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    h,
    /* @__PURE__ */ e("span", { className: "mds-status-badge-label", children: n ?? d(id[t]) })
  ] }, t) });
}
const vc = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], dd = 5 * 1024 * 1024, Zt = "image/jpeg,image/png,image/webp", od = ["image/jpeg", "image/png", "image/webp"], pn = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function yc({
  label: t,
  items: n,
  max: a = 6,
  single: r = !1,
  onChange: s,
  disabled: i = !1,
  state: o = "idle",
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B([]), [k, b] = B(void 0), [x, w] = B(void 0), [y, v] = B(void 0), A = T(null), S = T(null), M = ["mds-photo-uploader", i ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), N = T(""), [C, P] = B(""), L = (Z) => {
    if (!Z || Z.length === 0) return;
    const z = [], F = [];
    for (const G of Array.from(Z)) {
      if (G.size > dd) {
        z.includes("photo.tooBig") || z.push("photo.tooBig");
        continue;
      }
      if (!od.includes(G.type)) {
        z.includes("photo.badType") || z.push("photo.badType");
        continue;
      }
      if (!r && n.length + F.length >= a) {
        z.includes("photo.tooMany") || z.push("photo.tooMany");
        continue;
      }
      F.push({ value: `${G.name}-${G.size}`, url: URL.createObjectURL(G), state: "uploading" });
    }
    F.length > 0 ? (p(z.filter((G) => G !== "photo.tooMany" || F.length === 0)), N.current = d("photo.srUploading"), P(N.current), s?.(r ? [F[0]] : [...n, ...F]), z.length > 0 && p(z)) : p(z);
  }, H = (Z, z) => {
    const F = n.findIndex((I) => I.value === Z), G = F + z;
    if (F < 0 || G < 0 || G >= n.length) return n;
    const se = [...n];
    return [se[F], se[G]] = [se[G], se[F]], se;
  }, _ = n.find((Z) => Z.value === k);
  if (r) {
    const Z = n[0], z = Z && Z.state !== "uploading" && Z.state !== "failed";
    return /* @__PURE__ */ c("div", { ref: f, id: m, style: h, className: M, ...u, children: [
      /* @__PURE__ */ c("div", { className: "mds-photo-single", children: [
        Z ? /* @__PURE__ */ e(
          gn,
          {
            item: Z,
            index: 0,
            total: 1,
            disabled: i,
            dragging: !1,
            single: !0,
            onMenu: () => b(Z.value),
            onRetry: () => s?.(
              n.map((F) => F.value === Z.value ? { ...F, state: "uploading" } : F)
            ),
            onDragStart: () => {
            },
            onDragOver: () => {
            },
            onDragEnd: () => {
            }
          }
        ) : /* @__PURE__ */ e(fn, { disabled: i, onOpen: () => A.current?.click(), single: !0 }),
        z ? /* @__PURE__ */ e("div", { className: "mds-photo-single-actions", children: /* @__PURE__ */ e(
          fe,
          {
            variant: "secondary",
            size: "sm",
            disabled: i,
            "data-ds-exempt": i ? void 0 : "",
            onPress: () => A.current?.click(),
            children: d("photo.changePhoto")
          }
        ) }) : Z ? null : /* @__PURE__ */ c("div", { className: "mds-photo-single-actions", children: [
          /* @__PURE__ */ e(
            fe,
            {
              variant: "secondary",
              size: "sm",
              disabled: i,
              "data-ds-exempt": i ? void 0 : "",
              onPress: () => S.current?.click(),
              children: d("photo.shootNow")
            }
          ),
          /* @__PURE__ */ e(
            fe,
            {
              variant: "secondary",
              size: "sm",
              disabled: i,
              "data-ds-exempt": i ? void 0 : "",
              onPress: () => A.current?.click(),
              children: d("photo.pickFromPhone")
            }
          )
        ] })
      ] }),
      g.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: g.map((F) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: d(pn[F]) }, F)) }) : null,
      o === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: C }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: A,
          type: "file",
          accept: Zt,
          className: "mds-photo-input",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: i,
          onChange: (F) => {
            L(F.target.files), F.target.value = "";
          }
        }
      ),
      /* @__PURE__ */ e(
        "input",
        {
          ref: S,
          type: "file",
          accept: Zt,
          capture: "user",
          className: "mds-photo-input mds-photo-input--camera",
          tabIndex: -1,
          "aria-hidden": "true",
          "data-ds-exempt": "",
          disabled: i,
          onChange: (F) => {
            L(F.target.files), F.target.value = "";
          }
        }
      )
    ] });
  }
  return /* @__PURE__ */ c("div", { ref: f, id: m, style: h, className: M, ...u, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": t, children: [
      n.length < a ? /* @__PURE__ */ e(
        fn,
        {
          disabled: i,
          onOpen: () => A.current?.click()
        }
      ) : null,
      n.map((Z, z) => /* @__PURE__ */ e(
        gn,
        {
          item: Z,
          index: z,
          total: n.length,
          disabled: i,
          dragging: y === Z.value,
          onMenu: () => b(Z.value),
          onRetry: () => s?.(
            n.map((F) => F.value === Z.value ? { ...F, state: "uploading" } : F)
          ),
          onDragStart: () => v(Z.value),
          onDragOver: (F) => {
            if (F !== Z.value) {
              const G = n.findIndex((I) => I.value === Z.value), se = n.findIndex((I) => I.value === F);
              if (G >= 0 && se >= 0) {
                const I = [...n];
                [I[G], I[se]] = [I[se], I[G]], s?.(I);
              }
            }
          },
          onDragEnd: () => v(void 0)
        },
        Z.value
      ))
    ] }),
    g.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: g.map((Z) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: d(pn[Z]) }, Z)) }) : null,
    o === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: C }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: A,
        type: "file",
        accept: Zt,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: i,
        onChange: (Z) => {
          L(Z.target.files), Z.target.value = "";
        }
      }
    ),
    _ ? /* @__PURE__ */ e(ie, { label: t, onDismiss: () => b(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": t, children: [
      It(_, n) > 0 ? /* @__PURE__ */ e(ot, { label: d("photo.makeCover"), onPress: () => {
        s?.([_, ...n.filter((Z) => Z.value !== _.value)]), b(void 0);
      } }) : null,
      It(_, n) > 0 ? /* @__PURE__ */ e(ot, { label: d("photo.moveEarlier"), onPress: () => {
        s?.(H(_.value, -1)), b(void 0);
      } }) : null,
      It(_, n) < n.length - 1 ? /* @__PURE__ */ e(ot, { label: d("photo.moveLater"), onPress: () => {
        s?.(H(_.value, 1)), b(void 0);
      } }) : null,
      /* @__PURE__ */ e(ot, { label: d("photo.delete"), danger: !0, onPress: () => {
        w(_.value), b(void 0);
      } })
    ] }) }) : null,
    x ? /* @__PURE__ */ e(
      tn,
      {
        label: d("photo.confirmTitle"),
        caption: d("photo.confirmCaption"),
        value: d("photo.delete"),
        onPress: () => {
          s?.(n.filter((Z) => Z.value !== x)), w(void 0);
        },
        onDismiss: () => w(void 0)
      }
    ) : null
  ] });
}
function It(t, n) {
  return n.findIndex((a) => a.value === t.value);
}
function fn({ disabled: t, onOpen: n, single: a }) {
  const { isPressed: r, pressProps: s } = E({ onPress: n, disabled: t }), i = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-tile--single" : "",
    r ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": d("photo.add"),
      disabled: t,
      "data-ds-check": a ? "photo-single-add" : "photo-uploader",
      ...s,
      children: [
        /* @__PURE__ */ e(Qt, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-photo-add-label mds-type-caption-strong", children: d("photo.add") })
      ]
    }
  );
}
function gn({
  item: t,
  index: n,
  total: a,
  disabled: r,
  dragging: s,
  single: i,
  onMenu: o,
  onRetry: l,
  onDragStart: m,
  onDragOver: h,
  onDragEnd: f
}) {
  const u = n === 0 && !i, g = t.state === "uploading", p = t.state === "failed", k = i ? d("photo.srSingle") : u ? d("photo.srTileCover", { index: n + 1, total: a, cover: d("photo.cover") }) : d("photo.srTile", { index: n + 1, total: a }), { pressProps: b } = E({
    onPress: () => {
    },
    onLongPress: i ? void 0 : m,
    disabled: r || g
  }), x = [
    "mds-photo-tile",
    i ? "mds-photo-tile--single" : "",
    "mds-photo-photo",
    g ? "mds-photo-photo--uploading" : "",
    p ? "mds-photo-photo--failed" : "",
    s ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return q(() => {
    if (p) {
      const w = document.createElement("span");
      w.className = "mds-visually-hidden", w.setAttribute("role", "alert"), w.textContent = d("photo.srFailed"), document.body.appendChild(w);
      const y = window.setTimeout(() => w.remove(), 100);
      return () => {
        window.clearTimeout(y), w.remove();
      };
    }
  }, [p]), /* @__PURE__ */ c(
    "div",
    {
      className: x,
      role: i ? void 0 : "listitem",
      "aria-label": p ? d("photo.srTileFailed", { name: k }) : k,
      onPointerOver: !i && s ? (w) => {
        const y = w.currentTarget.dataset.photo;
        y && h(y);
      } : void 0,
      "data-photo": t.value,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-photo-frame", ...s ? {} : b, onPointerUp: s ? f : void 0, children: t.url ? /* @__PURE__ */ e("img", { src: t.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ e("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        u ? /* @__PURE__ */ e("span", { className: "mds-photo-cover", children: /* @__PURE__ */ e(Ne, { tone: "neutral", label: d("photo.cover") }) }) : null,
        !g && !p && !i ? /* @__PURE__ */ e("span", { className: "mds-photo-more", children: /* @__PURE__ */ e(le, { label: d("photo.more"), onPress: o, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(qn, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        p ? /* @__PURE__ */ e("span", { className: "mds-photo-retry", children: /* @__PURE__ */ e(le, { label: d("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(Fn, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function ot({ label: t, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: s } = E({ onPress: a }), i = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", role: "menuitem", className: i, ...s, children: /* @__PURE__ */ e("span", { className: "mds-photo-menu-label mds-type-body-strong", children: t }) });
}
const wc = [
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
], bn = 60, ld = 50, cd = [0.4, 0.7, 1, 0.6, 0.35];
function md({
  value: t,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: s = !1,
  supported: i = !0,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const [u, g] = B(!1), [p, k] = B(0), [b, x] = B(!0), [w, y] = B(void 0), v = T(null), A = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", o].filter(Boolean).join(" "), [S, M] = B("");
  q(() => {
    if (!u) return;
    const H = window.setInterval(() => {
      k((_) => _ + 1 >= bn ? (g(!1), y(d("voice.endedAtMinute")), M(d("voice.endedAtMinute")), bn) : _ + 1);
    }, 1e3);
    return () => window.clearInterval(H);
  }, [u]), q(() => {
    !u && p > 0 && v.current?.focus();
  }, [u, p]);
  const N = () => {
    k(0), x(!0), y(void 0), g(!0), M(d("voice.started"));
  }, C = () => {
    g(!1), (t === void 0 || t === "") && x(!1), M(d("voice.ended"));
  }, P = `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")}`, L = p >= ld;
  return /* @__PURE__ */ c("div", { ref: h, id: l, style: m, className: A, "data-ds-check": "voice-input", ...f, children: [
    u ? /* @__PURE__ */ c("div", { className: "mds-voice-bar", role: "status", "aria-label": d("voice.recording"), children: [
      /* @__PURE__ */ e("span", { className: "mds-voice-wave", "aria-hidden": "true", children: cd.map((H, _) => /* @__PURE__ */ e("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": H }, _)) }),
      /* @__PURE__ */ e("span", { className: "mds-voice-live mds-type-body", children: d("voice.recordingWord") }),
      /* @__PURE__ */ c("span", { className: L ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        P,
        L ? ` ${d("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ e(le, { label: d("voice.stop"), onPress: C, children: /* @__PURE__ */ e(ks, { size: 24 }) })
    ] }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      i ? /* @__PURE__ */ e(le, { label: d("voice.start"), onPress: N, disabled: r || n === "loading", children: /* @__PURE__ */ e(Wn, { size: 24 }) }) : null,
      t !== void 0 || !b || p > 0 ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ e(
          nt,
          {
            label: d("voice.review"),
            value: t ?? "",
            onChange: a,
            disabled: r,
            ref: v
          }
        ),
        /* @__PURE__ */ e(fe, { variant: "primary", onPress: () => {
        }, disabled: t === void 0 || t === "", children: d("voice.send") })
      ] }) : null
    ] }),
    b ? null : /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: d("voice.heardNothing") }),
    w ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: w }) : null,
    s ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: d("voice.permission") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S })
  ] });
}
const Nc = [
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
], kn = We("quality.slide-confirm-ratio"), ud = We("motion.hold-confirm.ms"), hd = We("motion.press-cancel-px");
function pd() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const fd = { max: 0, direction: "rtl" };
function Sc({
  label: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const h = T(null), f = T(null), [u, g] = B(0), [p, k] = B(!1), [b, x] = B(!1), [w, y] = B(!1), [v, A] = B(fd), [S, M] = B(!1), N = T({ x: 0, moved: !1 }), C = T(void 0), P = ge(() => {
    const K = h.current?.getBoundingClientRect(), ke = f.current?.getBoundingClientRect();
    if (!K || !ke || K.width <= ke.width) return v;
    const Pe = {
      max: K.width - ke.width,
      direction: window.getComputedStyle(h.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (Pe.max !== v.max || Pe.direction !== v.direction) && A(Pe), Pe;
  }, [v]);
  ze(() => {
    P();
  }), ze(() => {
    if (typeof ResizeObserver > "u") return;
    const K = new ResizeObserver(() => P());
    return h.current && K.observe(h.current), () => K.disconnect();
  }, [P]);
  const L = r !== "idle", [H, _] = B(L);
  H !== L && (_(L), L || (g(0), M(!1))), q(
    () => () => window.clearTimeout(C.current),
    []
  );
  const Z = () => {
    window.clearTimeout(C.current), x(!1), y(!1), M(!0), N.current.moved = !0;
    const K = P();
    g(K.max), n?.();
  }, z = () => {
    x(!0), C.current = window.setTimeout(() => {
      Z();
    }, ud);
  }, F = () => {
    window.clearTimeout(C.current), x(!1);
  }, G = (K) => {
    a || r !== "idle" || (P(), N.current = { x: K.clientX, moved: !1 }, M(!1), k(!0), K.currentTarget.setPointerCapture?.(K.pointerId), z());
  }, se = (K) => {
    if (!p) return;
    const ke = K.clientX - N.current.x;
    Math.abs(ke) > hd && (N.current.moved = !0, F());
    const Pe = v.direction === "rtl" ? -ke : ke, R = Math.min(Math.max(Pe, 0), v.max);
    g(R);
  }, I = (K, ke) => {
    if (!p || (K.currentTarget.releasePointerCapture?.(K.pointerId), k(!1), F(), S)) return;
    const Pe = v.max > 0 ? u / v.max : 0;
    ke && Pe >= kn ? (g(v.max), Z()) : (ke || (N.current.moved = !1), g(0));
  }, D = () => {
    if (N.current.moved) {
      N.current.moved = !1;
      return;
    }
    a || r !== "idle" || p || S || (F(), y(!0));
  }, W = (K) => {
    h.current = K, typeof l == "function" ? l(K) : l && (l.current = K);
  }, V = L || S ? v.max : u, X = v.max > 0 ? V / v.max : 0, ne = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    p ? "mds-slide-confirm--dragging" : "",
    b ? "mds-slide-confirm--holding" : "",
    !L && !S && X >= kn && v.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    s
  ].filter(Boolean).join(" "), Se = {
    transform: `translateX(${(v.direction === "rtl" ? -1 : 1) * V}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: p || pd() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ c(J, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: W,
        type: "button",
        id: i,
        style: o,
        className: ne,
        disabled: a,
        "aria-disabled": L || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": d("slide.srName", { label: t }),
        onClick: D,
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
              style: Se,
              onPointerDown: G,
              onPointerMove: se,
              onPointerUp: (K) => I(K, !0),
              onPointerCancel: (K) => I(K, !1),
              children: [
                b ? /* @__PURE__ */ e("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ e("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Le, { size: 24 }) }) : /* @__PURE__ */ e(Ue, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    w ? /* @__PURE__ */ e(
      tn,
      {
        label: t,
        caption: d("slide.confirmCaption"),
        value: d("slide.confirmValue"),
        onPress: Z,
        onDismiss: () => y(!1)
      }
    ) : null
  ] });
}
const Ac = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function ue({
  children: t,
  label: n,
  trailing: a,
  focus: r = !1,
  density: s = "regular",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = [
    "mds-surface",
    r ? "mds-surface--focus" : "",
    s === "list" ? "mds-surface--list" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: f, "data-ds-check": "surface", ...h, children: [
    n || a ? /* @__PURE__ */ c("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ e("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ e("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    t
  ] });
}
const Pc = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list",
  "focus"
];
function et({
  label: t,
  caption: n,
  value: a,
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: o = !1,
  optional: l = !1,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = [
    "mds-field",
    "mds-text-field",
    i === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), k = h ? `${h}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: f, className: p, "data-ds-check": "text-field", ...g, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-field-label mds-type-label", htmlFor: k, children: [
      t,
      l ? /* @__PURE__ */ e("span", { className: "mds-text-field-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "input",
      {
        id: k,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: o,
        placeholder: s,
        "aria-label": h ? void 0 : t,
        "aria-invalid": i === "error" || void 0,
        onChange: (b) => r?.(b.target.value)
      }
    ),
    n ? /* @__PURE__ */ c("span", { className: i === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      i === "error" ? /* @__PURE__ */ e(Xt, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const Bc = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function _t(t) {
  let n = 0;
  return t.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const gd = /\D+/g;
function bd(t) {
  const n = t.replace(gd, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function Mc({
  label: t,
  unit: n,
  items: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const u = _t(a), [g, p] = B(null), [k, b] = B(!1), [x, w] = B(""), [y, v] = B(""), [A, S] = B(void 0), [M, N] = B(!1), C = T(0), P = g === "new" || typeof g == "number" && g === u.length - 1, L = g === "new" ? u.length > 0 && u[u.length - 1]?.to !== void 0 ? u[u.length - 1]?.to + 1 : 1 : typeof g == "number" ? u[g]?.from ?? 1 : 1, H = (V) => {
    const X = typeof V == "number" ? u[V] : void 0;
    w(X?.to !== void 0 ? String(X.to) : ""), v(X && X.price !== null && X.price !== void 0 ? String(X.price) : ""), S(void 0), N(!1), b(!1), p(V);
  }, _ = () => {
    p(null), b(!1);
  }, Z = d(g === "new" ? "tier.addRow" : "tier.editRow"), z = () => {
    const V = bd(x);
    return V === void 0 ? (S(P ? void 0 : d("tier.errorNeedEnd")), N(y === "" || Number(y) <= 0), { ok: !1 }) : V <= L ? (S(d("tier.errorBelow", { min: L })), N(y === "" || Number(y) <= 0), { ok: !1 }) : y === "" || Number(y) <= 0 ? (S(void 0), N(!0), { ok: !1 }) : (S(void 0), N(!1), { to: V, ok: !0 });
  }, F = () => {
    const { to: V, ok: X } = z();
    if (!X || g === null) return;
    const ne = Number(y);
    let be;
    g === "new" ? (C.current += 1, be = [
      ...u,
      { value: `tier-${C.current}`, from: 1, to: V, price: ne }
    ]) : be = u.map((Se, K) => K === g ? { ...Se, to: V, price: ne } : Se), r?.(_t(be)), _();
  }, G = () => {
    if (g === null || g === "new") return;
    const V = u.filter((X, ne) => ne !== g);
    r?.(_t(V)), _();
  }, se = (V) => V.to === void 0 ? d("tier.rangeUp", { from: V.from }) : `${d("tier.range", { from: V.from, to: V.to })} ${n}`, I = (V) => {
    const X = V.to === void 0 ? d("tier.srRangeUp", { from: V.from }) : `${d("tier.srRange", { from: V.from, to: V.to })} ${n}`, ne = we(V.price, { texts: ae() }).aria;
    return d("tier.srRow", { range: X, price: ne });
  }, D = u.length > 0 && u[u.length - 1]?.to === void 0, W = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    i !== "idle" ? `mds-price-tier--${i}` : "",
    s ? "mds-price-tier--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: W,
      role: "group",
      "aria-label": t,
      "aria-busy": i === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...f,
      children: [
        /* @__PURE__ */ e(Ln, { hidden: !1, children: i === "loading" ? /* @__PURE__ */ e("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((V) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ e($, { variant: "body" }),
          /* @__PURE__ */ e($, { variant: "caption" })
        ] }, V)) }) : u.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: s,
            "aria-label": d("tier.addFirst"),
            onClick: () => H("new"),
            children: [
              /* @__PURE__ */ e(gt, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body", children: d("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ e(ue, { children: u.map((V, X) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: s,
            "aria-label": I(V),
            "data-ds-check": X === 0 ? "price-tier-row" : void 0,
            onClick: () => H(X),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: se(V) }),
              /* @__PURE__ */ e(te, { value: V.price })
            ]
          },
          V.value
        )) }) }),
        i === "idle" && u.length > 0 && !D ? /* @__PURE__ */ e(
          fe,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: s,
            leading: /* @__PURE__ */ e(gt, { size: 20 }),
            onPress: () => H("new"),
            children: d("tier.addRow")
          }
        ) : null,
        g !== null ? /* @__PURE__ */ e(
          ie,
          {
            variant: "form",
            label: Z,
            headerActions: g !== "new" ? /* @__PURE__ */ e(
              le,
              {
                label: d("tier.deleteRow"),
                onPress: () => b(!0),
                children: /* @__PURE__ */ e(vs, { size: 24 })
              }
            ) : void 0,
            onDismiss: _,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ e(
                Yn,
                {
                  label: d("tier.price"),
                  value: y,
                  state: M ? "error" : "idle",
                  onChange: (V) => {
                    v(V), N(!1);
                  }
                }
              ),
              /* @__PURE__ */ e(
                et,
                {
                  label: d("tier.from"),
                  value: String(L),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ e(
                et,
                {
                  label: d("tier.to"),
                  value: x,
                  state: A ? "error" : "idle",
                  caption: A ?? (P ? d("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: (V) => {
                    w(V), S(void 0);
                  }
                }
              ),
              /* @__PURE__ */ e($e, { label: d("tier.saveRow"), onPress: F })
            ] })
          }
        ) : null,
        k ? /* @__PURE__ */ e(
          tn,
          {
            label: d("tier.confirmTitle"),
            caption: d("tier.confirmCaption"),
            value: d("tier.deleteRow"),
            onPress: G,
            onDismiss: () => b(!1)
          }
        ) : null
      ]
    }
  );
}
const Cc = [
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
], kd = "—", xd = 3;
function vd({ item: t }) {
  return t.value === void 0 || t.value === null || t.value === "" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: kd }) : typeof t.value == "string" || typeof t.value == "number" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: t.value }) }) : /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: t.value });
}
function jc({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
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
      ref: i,
      id: r,
      style: s,
      className: l,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...o,
      children: n === "loading" ? Array.from({ length: xd }, (m, h) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ e($, { variant: "caption" }) }),
        /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ e($, { variant: "body" }) })
      ] }, h)) : t.map((m, h) => /* @__PURE__ */ c(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": h === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", children: m.label }),
            /* @__PURE__ */ e(vd, { item: m })
          ]
        },
        m.label
      ))
    }
  );
}
const Tc = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], sa = "—", yd = 3;
function ia(t) {
  return typeof t == "number" ? !0 : jn(t) && t.type === te;
}
function wd(t) {
  const n = t.reduce((r, s) => Math.max(r, s.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let s = !0;
    for (const i of t) {
      const o = i[r];
      if (!(o == null || o === "") && !ia(o)) {
        s = !1;
        break;
      }
    }
    a.push(s);
  }
  return a;
}
function Nd({ cell: t, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return t == null || t === "" ? /* @__PURE__ */ e("td", { className: `${a} mds-data-table-cell--missing`, children: sa }) : typeof t == "number" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: t }) }) : typeof t == "string" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "auto", className: "mds-data-table-text", children: t }) }) : /* @__PURE__ */ e("td", { className: a, children: t });
}
function Hc({
  label: t,
  items: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const [m, h] = B(!1), f = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), u = n.length > 0, g = u ? n[0] : [], p = a === "loading" || a === "empty" ? [] : n.slice(1), k = wd(p), b = a === "empty" || a === "idle" && n.length <= 1, x = Math.max(g.length, 3), w = g.length > 0 ? g.length : 1, y = p.length > 0 && p[0].every((v) => ia(v));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: f,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...l,
      children: /* @__PURE__ */ e(ue, { className: "mds-data-table-surface", children: /* @__PURE__ */ e(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (v) => h(v.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ e("caption", { className: "mds-visually-hidden", children: t }),
            u ? /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: g.map((v) => /* @__PURE__ */ e("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: String(v) }) }, String(v))) }) }) : null,
            /* @__PURE__ */ e("tbody", { children: a === "loading" ? Array.from({ length: yd }, (v, A) => /* @__PURE__ */ e("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: x }, (S, M) => /* @__PURE__ */ e("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ e($, { variant: "body" }) }, M)) }, A)) : b ? /* @__PURE__ */ e("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ e(
              "td",
              {
                colSpan: w,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: sa
              }
            ) }) : p.map((v, A) => /* @__PURE__ */ e(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": A === 0 && y ? "data-table-row" : void 0,
                children: v.map((S, M) => /* @__PURE__ */ e(Nd, { cell: S, numeric: k[M] ?? !1 }, M))
              },
              `${A}-${v.map((S) => typeof S == "object" ? "" : String(S)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const $c = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function Sd({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = Fe(), u = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: u, "data-ds-check": "disclosure", ...h, children: [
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
          /* @__PURE__ */ e("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Pt, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ e("div", { className: "mds-disclosure-content", id: f, children: s }) : null
  ] });
}
const Lc = [
  "default",
  "closed",
  "open",
  "open-with-count"
], xn = 5, Ad = 3;
function da() {
  return /* @__PURE__ */ e("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function vn({ events: t, keyPrefix: n }) {
  const a = [];
  let r;
  for (const s of t)
    a.push(s.day !== void 0 && s.day !== r), r = s.day;
  return /* @__PURE__ */ e(J, { children: t.map((s, i) => /* @__PURE__ */ c(Tn, { children: [
    a[i] ? /* @__PURE__ */ e("li", { className: "mds-activity-day mds-type-label-strong", children: s.day }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": i === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ e(da, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text mds-type-body", children: s.text }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time mds-type-caption", children: s.time })
        ]
      }
    )
  ] }, `${n}-${i}-${s.day ?? ""}`)) });
}
function Zc({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const [l, m] = B(!1);
  if (n === "empty" || n === "idle" && t.length === 0)
    return null;
  const h = ["mds-activity-log", a].filter(Boolean).join(" "), f = n === "loading" ? [] : t.slice(0, xn), u = n === "loading" ? [] : t.slice(xn);
  return /* @__PURE__ */ c(
    "ol",
    {
      ref: i,
      id: r,
      style: s,
      className: h,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        n === "loading" ? Array.from({ length: Ad }, (g, p) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ e(da, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text", children: /* @__PURE__ */ e($, { variant: "body" }) }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time", children: /* @__PURE__ */ e($, { variant: "caption" }) })
        ] }, p)) : /* @__PURE__ */ e(vn, { events: f, keyPrefix: "top" }),
        u.length > 0 ? /* @__PURE__ */ e("li", { className: "mds-activity-more", children: /* @__PURE__ */ e(
          Sd,
          {
            label: d("activity.fullLog"),
            caption: String(u.length),
            selected: l,
            onChange: m,
            children: /* @__PURE__ */ e("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ e(vn, { events: u, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const Ic = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function oa({
  label: t,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  children: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = s == null, { isPressed: u, pressProps: g } = E({ onPress: () => r?.(), disabled: f }), p = !f && r !== void 0, k = ["mds-section", i].filter(Boolean).join(" "), b = ["mds-section-count", a === "waiting" ? "mds-section-count--waiting" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: m, id: o, style: l, className: k, "data-ds-check": "section", ...h, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ e("h2", { className: "mds-section-title mds-type-title-section", children: t }),
      n !== void 0 ? /* @__PURE__ */ e("span", { className: b, children: n }) : null,
      p ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", u ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...g,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-section-see-all-label", children: d("button.all") }),
            /* @__PURE__ */ e(Ue, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    s
  ] });
}
const _c = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "empty"
];
function Ee(t) {
  return t == null || typeof t == "boolean" ? "" : typeof t == "string" || typeof t == "number" ? String(t) : Array.isArray(t) ? t.map(Ee).join(" ") : jn(t) ? Ee(t.props.children) : "";
}
function Pd({
  item: t,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: s, pressProps: i } = E({ onPress: () => a?.(t), disabled: n }), o = ["mds-linked-chip", s ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "link",
      className: o,
      "aria-label": Ee(t.label),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      "data-ds-check": r ? "linked-chip" : void 0,
      ...i,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-linked-chip-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-linked-chip-label mds-type-label", children: t.label })
      ]
    }
  );
}
function Bd({
  item: t,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: s, pressProps: i } = E({
    onPress: () => a?.(t),
    onLongPress: () => r?.(t),
    disabled: n
  }), o = ["mds-linked-row", s ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: o,
      "aria-label": Ee(t.label),
      "data-ds-exempt": n ? void 0 : "",
      ...i,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-linked-row-label mds-type-body", children: t.label }),
        t.trailing ? /* @__PURE__ */ e("span", { className: "mds-linked-row-status", children: t.trailing }) : null
      ]
    }
  );
}
function Md({
  types: t,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: s
}) {
  const [i, o] = B(t[0]?.value ?? ""), [l, m] = B(""), h = l.trim().toLowerCase(), f = n.filter((u) => t.length > 0 && i !== "" && u.mode !== void 0 && u.mode !== i ? !1 : h === "" || Ee(u.label).toLowerCase().includes(h));
  return /* @__PURE__ */ e(ie, { label: d("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    t.length > 0 ? /* @__PURE__ */ e(
      Ct,
      {
        leading: t.map((u) => ({ value: u.value, label: u.label })),
        value: i,
        onChange: o,
        label: d("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ e(
      Un,
      {
        label: d("linked.add"),
        placeholder: d("search.in", { area: d("linked.section") }),
        value: l,
        onChange: m
      }
    ) : null,
    f.length === 0 ? /* @__PURE__ */ e("p", { className: "mds-linked-empty mds-type-body", children: d("linked.nothing") }) : /* @__PURE__ */ e("div", { className: "mds-linked-candidates", role: "list", "aria-label": d("linked.add"), children: f.map((u) => /* @__PURE__ */ e(Tn, { children: /* @__PURE__ */ e(
      Cd,
      {
        item: u,
        linked: a.some((g) => g.value === u.value),
        onPick: () => s(u)
      }
    ) }, u.value)) })
  ] }) });
}
function Cd({
  item: t,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = E({ onPress: a }), i = [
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
      className: i,
      "aria-label": Ee(t.label),
      "aria-disabled": n || void 0,
      "data-ds-exempt": n ? void 0 : "",
      ...s,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-linked-row-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-linked-row-label mds-type-body", children: t.label }),
        n ? /* @__PURE__ */ e("span", { className: "mds-linked-candidate-mark mds-type-caption", children: d("linked.linked") }) : null
      ]
    }
  );
}
function jd({
  item: t,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ e(ie, { label: Ee(t.label), onDismiss: n, children: /* @__PURE__ */ e("div", { className: "mds-linked-menu", role: "menu", "aria-label": d("linked.unlink"), children: /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "menuitem",
      className: "mds-linked-menu-row mds-type-body",
      onClick: a,
      children: d("linked.unlink")
    }
  ) }) });
}
function Dc({
  items: t,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: s,
  onChange: i,
  disabled: o,
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(!1), [k, b] = B(null);
  if (n === "sm" && t.length === 0)
    return null;
  const x = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    l
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ e(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      className: x,
      "data-ds-check": "linked-objects",
      ...u,
      children: /* @__PURE__ */ e("div", { className: "mds-linked-scroll", role: "list", "aria-label": d("linked.section"), children: t.map((w, y) => /* @__PURE__ */ e(
        Pd,
        {
          item: w,
          disabled: o,
          onPress: s,
          probe: y === 0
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
      className: x,
      "data-ds-check": "linked-objects",
      ...u,
      children: [
        t.length > 0 ? /* @__PURE__ */ e(oa, { label: d("linked.section"), caption: t.length, children: /* @__PURE__ */ e(ue, { children: t.map((w) => /* @__PURE__ */ e(
          Bd,
          {
            item: w,
            disabled: o,
            onPress: s,
            onLongPress: b
          },
          w.value
        )) }) }) : null,
        /* @__PURE__ */ e("div", { className: "mds-linked-add", children: /* @__PURE__ */ e(
          fe,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ e(Fs, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => p(!0),
            children: d("linked.add")
          }
        ) }),
        g ? /* @__PURE__ */ e(
          Md,
          {
            types: a,
            linkable: r,
            linked: t,
            onDismiss: () => p(!1),
            onLink: (w) => {
              p(!1), i?.([...t, w]);
            }
          }
        ) : null,
        k ? /* @__PURE__ */ e(
          jd,
          {
            item: k,
            onDismiss: () => b(null),
            onUnlink: () => {
              b(null), i?.(t.filter((w) => w.value !== k.value));
            }
          }
        ) : null
      ]
    }
  );
}
const Vc = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], Td = {
  offline: Rn,
  locked: ft,
  info: On,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: Bt
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function la({
  tone: t,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = Td[t];
  let u = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), u = r.slice(0, 2));
  const g = [
    "mds-inline-banner",
    `mds-inline-banner--${t}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    u && u.length > 0 ? "mds-inline-banner--actions" : "",
    i
  ].filter(Boolean).join(" "), p = f ? /* @__PURE__ */ e(f, {}) : null, k = /* @__PURE__ */ e("span", { className: "mds-inline-banner-text", children: n });
  return !u || u.length === 0 ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: g,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        p,
        k,
        s ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: s }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: g,
      role: "status",
      "data-ds-check": "inline-banner",
      ...h,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-inline-banner-row", children: [
          p,
          k,
          s ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: s }) : null
        ] }),
        /* @__PURE__ */ e("div", { className: "mds-inline-banner-actions", children: u.map((b, x) => /* @__PURE__ */ e(
          fe,
          {
            variant: x === 0 ? "secondary" : "text",
            size: "sm",
            onPress: b.onPress,
            "data-ds-exempt": "",
            children: b.label
          },
          b.label
        )) })
      ]
    }
  );
}
const Ec = [
  "offline",
  "locked",
  "info",
  "withAction",
  "waiting",
  "neutral",
  "inline",
  "withActions"
];
function Hd({
  label: t,
  caption: n,
  leading: a,
  onRetry: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = ["mds-error", i].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: f,
      "data-ds-check": "error-state",
      ...h,
      children: /* @__PURE__ */ e(
        la,
        {
          tone: "locked",
          label: `${d("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ e(
            fe,
            {
              variant: "text",
              size: "sm",
              loading: s === "loading",
              "data-ds-exempt": "",
              onPress: r,
              children: d("errorState.retry")
            }
          ) : void 0
        }
      )
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: f,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...h,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ e(Rn, { size: 24 }) }),
        /* @__PURE__ */ e("p", { className: "mds-error-sentence", children: t ?? d("errorState.offline") }),
        r ? /* @__PURE__ */ e("div", { className: "mds-error-action", children: /* @__PURE__ */ e(
          fe,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ e(Fn, { size: 20 }),
            loading: s === "loading",
            onPress: r,
            children: d("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const Fc = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function $d({
  label: t,
  leading: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...o,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ e(ft, { size: 20 }) }),
        /* @__PURE__ */ e("p", { className: "mds-permission-sentence", children: t ?? d("permissionNotice.sentence") })
      ]
    }
  );
}
const Rc = [
  "default",
  "inSurface"
];
function Oc({
  label: t,
  leading: n,
  value: a,
  trailing: r,
  state: s = "idle",
  onRetry: i,
  headerActions: o,
  onDismiss: l,
  onClosed: m,
  children: h,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...k
}) {
  const b = T(null);
  q(() => {
    if (s !== "idle") return;
    const y = b.current;
    if (!y || typeof document > "u" || typeof y.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const S = document.activeElement?.querySelector(".mds-entity-mark");
    if (!S || S === y) return;
    const M = S.getBoundingClientRect(), N = y.getBoundingClientRect();
    if (M.width < 1 || M.height < 1 || N.width < 1 || N.height < 1) return;
    const C = M.left + M.width / 2 - (N.left + N.width / 2), P = M.top + M.height / 2 - (N.top + N.height / 2), L = M.width / N.width, H = M.height / N.height;
    if (Math.abs(C) < 1 && Math.abs(P) < 1 && Math.abs(L - 1) < 0.02) return;
    const _ = getComputedStyle(document.documentElement), Z = parseFloat(_.getPropertyValue("--mds-motion-emphasized-ms")) || 360, z = _.getPropertyValue("--mds-motion-emphasized-ease").trim() || "ease";
    y.animate(
      [
        { transform: `translate(${C}px, ${P}px) scale(${L}, ${H})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: Z, easing: z, fill: "backwards" }
    );
  }, [s]);
  const x = ["mds-object-sheet", f].filter(Boolean).join(" ");
  return s === "error" ? /* @__PURE__ */ e(
    ie,
    {
      label: t,
      onDismiss: l,
      onClosed: m,
      className: x,
      id: u,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...k,
      children: /* @__PURE__ */ e(Hd, { onRetry: i })
    }
  ) : s === "loading" ? /* @__PURE__ */ c(
    ie,
    {
      label: t,
      onDismiss: l,
      onClosed: m,
      className: x,
      id: u,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...k,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ e($, { variant: "mark" }),
          /* @__PURE__ */ c("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ e($, { variant: "body" }),
            /* @__PURE__ */ e($, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ e(ue, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e($, { variant: "body" }),
          /* @__PURE__ */ e($, { variant: "body" }),
          /* @__PURE__ */ e($, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ e(ue, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e($, { variant: "body" }),
          /* @__PURE__ */ e($, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ e(
    ie,
    {
      label: t,
      header: /* @__PURE__ */ c("div", { className: "mds-object-header", children: [
        /* @__PURE__ */ e("span", { className: "mds-object-header-mark", ref: b, children: n }),
        /* @__PURE__ */ e("h2", { className: "mds-object-header-title mds-type-title-section", children: t }),
        /* @__PURE__ */ c("div", { className: "mds-object-header-meta", children: [
          a,
          r
        ] })
      ] }),
      headerActions: o,
      onDismiss: l,
      onClosed: m,
      className: x,
      id: u,
      style: g,
      ref: p,
      "data-ds-check": "object-sheet",
      ...k,
      children: s === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ e(ue, { children: /* @__PURE__ */ e($d, {}) })
      ) : h
    }
  );
}
const qc = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function ca({
  size: t = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: s,
  style: i,
  ref: o,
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
      ref: o,
      id: s,
      style: i,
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
            /* @__PURE__ */ e(_e, { size: 16 }),
            /* @__PURE__ */ e("span", { children: d("googleSlot.error") })
          ] }) : /* @__PURE__ */ c("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ e(_e, { size: 16 }),
            /* @__PURE__ */ e("span", { children: d("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const zc = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function Wc({
  size: t = "md",
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const o = [
    "mds-locked",
    t === "sm" ? "mds-locked--sm" : "mds-locked--md",
    n
  ].filter(Boolean).join(" ");
  return t === "sm" ? /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: o,
      role: "img",
      "aria-label": d("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...i,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ e(ft, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: o,
      "data-ds-check": "locked-details",
      ...i,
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
          /* @__PURE__ */ e(ft, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ e("p", { className: "mds-locked-sentence", children: d("lockedDetails.sentence") }),
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("lockedDetails.srFull") }),
          /* @__PURE__ */ e("div", { className: "mds-locked-slot", children: /* @__PURE__ */ e(ca, {}) })
        ] })
      ]
    }
  );
}
const Uc = [
  "default",
  "compact"
], yn = ["today", "earlier"];
function wn() {
  return /* @__PURE__ */ c("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ e($, { variant: "mark" }),
    /* @__PURE__ */ c("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ e($, { variant: "body" }),
      /* @__PURE__ */ e($, { variant: "caption" })
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ e($, { variant: "caption" }) })
  ] });
}
function Yc({
  items: t,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const [h, f] = B(() => /* @__PURE__ */ new Set()), [u, g] = B(() => /* @__PURE__ */ new Set()), p = T(/* @__PURE__ */ new Set());
  q(
    () => () => {
      for (const y of p.current) clearTimeout(y);
    },
    []
  );
  const k = (y) => {
    if (y.unread === !0 && !h.has(y.value)) {
      const v = new Set(h);
      if (v.add(y.value), f(v), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        const S = new Set(u);
        S.add(y.value), g(S);
        const M = typeof document < "u" && parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-quick-ms")
        ) || 160, N = setTimeout(() => {
          p.current.delete(N), g((C) => {
            const P = new Set(C);
            return P.delete(y.value), P;
          });
        }, M);
        p.current.add(N);
      }
    }
    a?.(y);
  }, b = T(null);
  q(() => {
    if (n === "loading") return;
    const y = b.current;
    if (!y) return;
    const v = y.closest(".mds-sheet-body");
    if (!v) return;
    const A = () => {
      const S = v.getBoundingClientRect().top;
      for (const M of y.querySelectorAll(".mds-notification-head")) {
        const N = v.scrollTop > 0 && M.getBoundingClientRect().top <= S + 1;
        M.classList.toggle("mds-notification-head--stuck", N);
      }
    };
    return A(), v.addEventListener("scroll", A, { passive: !0 }), window.addEventListener("resize", A), () => {
      v.removeEventListener("scroll", A), window.removeEventListener("resize", A);
    };
  }, [n, t]);
  const x = ["mds-notification-center", s].filter(Boolean).join(" ");
  if (n === "empty")
    return /* @__PURE__ */ e(
      ie,
      {
        label: d("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: x,
        id: i,
        style: o,
        ref: l,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e(rt, { label: d("notify.empty") })
      }
    );
  if (n === "loading")
    return /* @__PURE__ */ e(
      ie,
      {
        label: d("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: x,
        id: i,
        style: o,
        ref: l,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e("div", { "aria-busy": "true", className: "mds-notification-center-content", children: yn.map((y) => /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ e("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ e($, { variant: "caption" }) }),
          /* @__PURE__ */ c(ue, { "aria-hidden": "true", children: [
            /* @__PURE__ */ e(wn, {}),
            /* @__PURE__ */ e(wn, {})
          ] })
        ] }, y)) })
      }
    );
  const w = yn.map((y) => ({
    key: y,
    items: t.filter((v) => (v.mode ?? "today") === y)
  })).filter((y) => y.items.length > 0);
  return /* @__PURE__ */ e(
    ie,
    {
      label: d("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: x,
      id: i,
      style: o,
      ref: l,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ e("div", { className: "mds-notification-center-content", ref: b, children: w.map((y) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-notification-head-title mds-type-label-strong", children: d(y.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ e("span", { className: "mds-notification-head-count mds-type-amount-row", children: y.items.length })
        ] }),
        /* @__PURE__ */ e(ue, { children: y.items.map((v) => {
          const A = v.unread === !0 && !h.has(v.value), S = u.has(v.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ e(
              Ie,
              {
                leading: v.leading,
                label: A ? /* @__PURE__ */ c(J, { children: [
                  /* @__PURE__ */ c("span", { className: "mds-visually-hidden", children: [
                    d("sr.unread"),
                    "، "
                  ] }),
                  v.label
                ] }) : v.label,
                value: A || S ? /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-notification-dot" + (S ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: v.time,
                className: "mds-notification-row" + (A ? "" : " mds-notification-row--read"),
                onPress: () => k(v)
              },
              v.value
            )
          );
        }) })
      ] }, y.key)) })
    }
  );
}
const Gc = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], lt = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function Ld() {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ c("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ e("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { d: lt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { d: lt, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { d: lt, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { d: lt, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Xc({
  children: t,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const o = T(null), [l, m] = B(!1);
  q(() => {
    const f = o.current;
    if (!f) return;
    const u = () => m(f.scrollTop > 0);
    return u(), f.addEventListener("scroll", u, { passive: !0 }), () => f.removeEventListener("scroll", u);
  }, []);
  const h = ["mds-guest-shell", n].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: h,
      "data-ds-check": "guest-shell",
      ...i,
      children: [
        /* @__PURE__ */ c(
          "header",
          {
            className: "mds-guest-bar" + (l ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ e(Ld, {}),
              /* @__PURE__ */ e(ca, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "mds-guest-content", ref: o, children: t })
      ]
    }
  );
}
const Kc = [
  "default",
  "scrolled"
];
function ma({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: o,
  style: l,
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
      id: o,
      style: l,
      className: ["mds-filter-chips", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      "data-ds-check": "filter-chips",
      ...h,
      children: t.map((u) => /* @__PURE__ */ e(
        Zd,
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
function Zd({
  chip: t,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: s, pressProps: i } = E({ onPress: () => r(t.value), disabled: a }), o = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: o,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: [
        n ? /* @__PURE__ */ e(Le, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
      ]
    }
  );
}
const Qc = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function vt({ children: t, className: n, id: a, style: r, ref: s, ...i }) {
  return /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      "data-ds-check": "well",
      ...i,
      children: t
    }
  );
}
const Jc = [
  "default",
  "inSurface"
], yt = 80, ua = Ae.size["dot-signal"] / 2, Id = Ae.border["signal-line"], Ge = ua + Id / 2;
function _d(t, n) {
  const a = t.length, r = Math.min(...t), i = Math.max(...t) - r, o = (h) => a === 1 ? yt - Ge : Ge + h / (a - 1) * (yt - 2 * Ge), l = (h) => i === 0 ? n / 2 : Ge + (1 - (h - r) / i) * (n - 2 * Ge);
  return { points: t.map((h, f) => `${o(f).toFixed(2)},${l(h).toFixed(2)}`).join(" "), endX: o(a - 1), endY: l(t[a - 1]) };
}
function ha({
  values: t,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: s,
  fullWidth: i = !1,
  dotSize: o
}) {
  const l = s ?? Ae.size["sparkline-height"], m = !r && t.length >= 1 ? _d(t, l) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${yt} ${l}`,
      width: i ? "100%" : yt,
      height: l,
      preserveAspectRatio: i ? "none" : void 0,
      focusable: "false",
      children: [
        m && t.length >= 2 ? /* @__PURE__ */ e(
          "polyline",
          {
            className: n,
            points: m.points,
            vectorEffect: i ? "non-scaling-stroke" : void 0
          }
        ) : null,
        m ? i ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ e(
            "path",
            {
              className: a,
              d: `M ${m.endX.toFixed(2)} ${m.endY.toFixed(2)} L ${m.endX.toFixed(2)} ${m.endY.toFixed(2)}`,
              strokeWidth: o ?? Ae.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ e("circle", { className: a, cx: m.endX, cy: m.endY, r: ua }) : null
      ]
    }
  );
}
function em({
  leading: t,
  label: n,
  state: a = !1,
  caption: r,
  value: s,
  trailing: i,
  draft: o,
  tone: l = "start",
  onPress: m,
  disabled: h = !1,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...k
}) {
  const { isPressed: b, pressProps: x } = E({ onPress: () => m?.(), disabled: h }), { hidden: w } = Te(), y = o !== void 0, v = s != null && typeof s != "string", A = s === void 0 ? ae().missingGlyph : v ? s : w && y ? ae().hiddenGlyph : s, S = [
    "mds-tile",
    `mds-tile--${l}`,
    b ? "mds-tile--pressed" : "",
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
      className: S,
      disabled: h,
      "data-ds-exempt": h ? void 0 : "",
      ...x,
      "data-ds-check": "tile",
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          t ? /* @__PURE__ */ e("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ e("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          o ? /* @__PURE__ */ e("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
            ha,
            {
              values: o,
              hidden: w,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-value", children: v ? A : /* @__PURE__ */ e("bdi", { dir: "ltr", children: A }) }),
          i ? /* @__PURE__ */ e("span", { className: "mds-tile-line mds-type-caption", children: i }) : null
        ] })
      ]
    }
  );
}
const tm = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Dd(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function Vd({ value: t }) {
  const { hidden: n } = Te(), r = t === void 0 ? ae().missingGlyph : n ? ae().hiddenGlyph : null, { whole: s, cents: i } = Dd(t ?? ae().missingGlyph), l = (t ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ e("span", { className: `mds-hero-value ${l}`, children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ e("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(J, { children: [
    /* @__PURE__ */ e("span", { className: "mds-hero-value-whole", children: s }),
    i ? /* @__PURE__ */ e("span", { className: "mds-hero-value-cents", children: i }) : null
  ] }) }) });
}
function Ed({ values: t }) {
  const { hidden: n } = Te();
  return /* @__PURE__ */ e("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
    ha,
    {
      values: t,
      hidden: n,
      height: Ae.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot",
      dotSize: Ae.size["chart-now-point"]
    }
  ) });
}
function nm({
  label: t,
  value: n,
  trailing: a,
  direction: r,
  debt: s,
  draft: i,
  onDismiss: o,
  onChange: l,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const { isPressed: p, pressProps: k } = E({ onPress: () => o?.() }), { hidden: b } = Te(), x = b && n !== void 0, w = ["mds-hero-surface", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: u, id: h, style: f, className: w, "data-ds-check": "hero-surface", ...g, children: [
    /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ e("span", { className: "mds-hero-label", children: t }),
      /* @__PURE__ */ e(ei, { className: "mds-hero-toggle", onChange: l })
    ] }),
    /* @__PURE__ */ c("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ c("span", { className: "mds-hero-visual", "aria-hidden": x || void 0, children: [
        /* @__PURE__ */ e(Vd, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-hero-unit", children: a }) : null
      ] }, x ? "hidden" : "shown"),
      x ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: ae().hidden }) : null
    ] }),
    r || s ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ c("p", { className: "mds-hero-line", children: [
        r ? /* @__PURE__ */ e("span", { className: "mds-hero-diff", children: r }) : null,
        r && s ? /* @__PURE__ */ e("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
        s ? /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: ["mds-hero-source", p ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...k,
            children: s
          }
        ) : null
      ] })
    ) : null,
    i ? /* @__PURE__ */ e(Ed, { values: i }) : null
  ] });
}
const am = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function rm({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: s,
  state: i,
  href: o,
  children: l,
  onPress: m,
  disabled: h = !1,
  className: f,
  id: u,
  style: g,
  ref: p,
  ...k
}) {
  const { isPressed: b, pressProps: x } = E({ onPress: () => m?.(), disabled: h }), w = m !== void 0 || o !== void 0, y = l != null, v = o ? "a" : w ? "button" : "div", A = [
    "mds-object-card",
    b ? "mds-object-card--pressed" : "",
    h ? "mds-object-card--disabled" : "",
    y ? "mds-object-card--with-action" : "",
    w ? "" : "mds-object-card--passive",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: u, style: g, className: ["mds-object-card-wrap", h ? "mds-object-card-wrap--disabled" : "", f].filter(Boolean).join(" "), "data-ds-check": "object-card", ...k, children: [
    /* @__PURE__ */ c(
      v,
      {
        className: A,
        href: o,
        type: v === "button" ? "button" : void 0,
        disabled: v === "button" ? h : void 0,
        ...w ? x : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ e(ce, { size: "lg", tone: n, value: typeof t == "string" ? t : a, children: typeof t == "string" ? void 0 : t }),
            i ? /* @__PURE__ */ e("span", { className: "mds-object-card-state", children: i }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ e("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ e("span", { className: "mds-object-card-caption mds-type-caption", children: r }) : null,
            s !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof s == "string" ? /* @__PURE__ */ e("bdi", { dir: "ltr", children: s }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              s
            ) }) : null
          ] })
        ]
      }
    ),
    y ? /* @__PURE__ */ e("span", { className: "mds-object-card-action", children: l }) : null
  ] });
}
const sm = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Fd(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function Rd({
  label: t,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: s,
  debt: i,
  onDismiss: o,
  loading: l = !1,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const { isPressed: p, pressProps: k } = E({ onPress: () => o?.() }), { hidden: b } = Te(), x = b && a !== void 0 && a !== null && !l, { whole: w, cents: y } = Fd(x ? "—" : a ?? "—"), v = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: h, style: f, className: v, "data-ds-check": "metric", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-metric-label mds-type-label", children: t }),
    /* @__PURE__ */ e("p", { className: "mds-metric-amount", children: l ? /* @__PURE__ */ e("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : x ? /* @__PURE__ */ c(J, { children: [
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
            /* @__PURE__ */ e("bdi", { dir: "ltr", children: /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: ae().hiddenGlyph }) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: ae().hidden })
    ] }) : /* @__PURE__ */ c(J, { children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: w }),
            y ? /* @__PURE__ */ e("span", { className: "mds-metric-value-cents", children: y }) : null
          ] })
        }
      ),
      r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    s && !l ? /* @__PURE__ */ e("p", { className: "mds-metric-diff", children: s }) : null,
    i && !l ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", p ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...k,
        children: i
      }
    ) : null
  ] });
}
const im = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Od({ size: t, ...n }) {
  return /* @__PURE__ */ e(
    Rd,
    {
      "data-ds-check": "metric-small",
      ...n,
      size: "sm",
      className: ["mds-metric-small", n.className].filter(Boolean).join(" ")
    }
  );
}
const dm = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
], Dt = /* @__PURE__ */ new Set(), pa = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    pa.seen = !0;
  },
  !0
);
const qd = We("motion.press-cancel-px"), ct = { current: null };
function om({
  open: t,
  presentation: n = !1,
  onDismiss: a,
  onClosed: r,
  labelledBy: s,
  children: i,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const u = T(null), g = T(null), p = T(null), [k, b] = B(t ? "shown" : "hidden"), [x, w] = B(t);
  t !== x && (w(t), t && k !== "shown" ? b("shown") : !t && k === "shown" && b("closing"));
  const y = k !== "hidden", v = k === "closing", [A, S] = B(!1), [M, N] = B(!1), [C, P] = B(!1), [L, H] = B(0), _ = T(a);
  q(() => {
    _.current = a;
  }, [a]);
  const Z = T(r);
  q(() => {
    Z.current = r;
  }, [r]);
  const z = T(null), F = T(0), G = T(0), se = T(!1), I = T(!1), [D] = B(() => /* @__PURE__ */ Symbol("side-panel")), W = ge(() => {
    const j = g.current;
    return !j || typeof window > "u" ? 1 : window.getComputedStyle(j).direction === "ltr" ? -1 : 1;
  }, []), V = ge((j) => {
    b("hidden"), S(!1), H(0), N(!1), P(!1), se.current = !1, z.current?.focus?.(), j && _.current?.(), Z.current?.();
  }, []), X = T(!1), ne = ge(() => {
    I.current || (X.current = !0, b((j) => j === "closing" ? j : "closing"));
  }, []), be = T(() => {
  });
  q(() => {
    be.current = ne;
  }, [ne]);
  const Se = T(W);
  q(() => {
    Se.current = W;
  }, [W]), q(() => {
    if (k !== "closing") return;
    const j = X.current;
    X.current = !1;
    const U = g.current, Q = p.current;
    U && (U.style.transform = `translateX(${100 * Se.current()}%)`), Q && (Q.style.opacity = "0");
    let Y = !1, O = null, re = null, me = null;
    const de = () => {
      Y || he || (he = !0, O && re && O.removeEventListener("transitionend", re), me !== null && clearTimeout(me), V(j));
    };
    let he = !1;
    return (typeof requestAnimationFrame == "function" ? (ye) => requestAnimationFrame(ye) : (ye) => setTimeout(ye, 0))(() => {
      if (Y) return;
      if (O = g.current, !O) {
        de();
        return;
      }
      const xe = (typeof getComputedStyle == "function" ? getComputedStyle(O) : null)?.transitionDuration ?? "";
      if (!(xe && xe !== "0s" && xe !== "")) {
        de();
        return;
      }
      const st = String(xe).split(",");
      let jt = 0;
      for (const it of st) {
        const Tt = parseFloat(it);
        Number.isNaN(Tt) || (jt = Math.max(jt, it.includes("ms") ? Tt : Tt * 1e3));
      }
      re = (it) => {
        it.target === O && de();
      }, me = setTimeout(de, Math.ceil(jt * 1.25) + 40), O.addEventListener("transitionend", re);
    }), () => {
      Y = !0, O && re && O.removeEventListener("transitionend", re), me !== null && clearTimeout(me);
    };
  }, [k, V]), q(() => {
    if (!y) return;
    if (I.current = n, Dt.add(D), n || li(D), F.current = performance.now(), typeof document < "u") {
      const Y = (typeof getComputedStyle == "function" ? getComputedStyle(document.documentElement) : null)?.getPropertyValue?.(
        "--mds-motion-sheet-open-settle-ms"
      ) ?? "", O = parseFloat(Y);
      G.current = Number.isNaN(O) ? 0 : Y.includes("ms") ? O : O * 1e3;
    }
    let j = null;
    const U = u.current;
    if (!n && U && typeof window < "u" && typeof document < "u" && window.getComputedStyle(U).position === "fixed") {
      j = [];
      let Q = U.parentElement;
      for (; Q; ) {
        for (const Y of Array.from(Q.parentElement?.children ?? []))
          Y !== Q && Y instanceof HTMLElement && !Y.contains(U) && (Y.setAttribute("inert", ""), j.push(Y));
        Q = Q.parentElement;
      }
    }
    return () => {
      if (Dt.delete(D), n || ci(D), j) for (const Q of j) Q.removeAttribute("inert");
    };
  }, [y, D]), q(() => {
    if (!y || !t || k === "closing") return;
    const j = document.activeElement ?? null;
    j && u.current && !u.current.contains(j) && (z.current = j);
  }, [y]), q(() => {
    if (!y || k === "closing") return;
    const j = g.current, U = p.current;
    j && (j.style.transform = ""), U && (U.style.opacity = "");
    const Q = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (O) => setTimeout(() => O(performance.now()), 0), Y = Q(() => {
      Q(() => S(!0));
    });
    return () => {
      typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Y);
    };
  }, [y, k]), q(() => {
    if (!A || !y || k === "closing" || I.current) return;
    const j = g.current;
    if (!j) return;
    const Q = (s ? j.querySelector(
      `#${typeof CSS < "u" && CSS.escape ? CSS.escape(s) : s}`
    ) ?? document.getElementById?.(s) ?? null : null) ?? j;
    let Y = !1;
    const O = () => {
      Y || (Y = !0, j.removeEventListener("transitionend", re), clearTimeout(pe), Q.focus?.());
    }, re = (xe) => {
      xe.target === j && O();
    }, de = (typeof getComputedStyle == "function" ? getComputedStyle(j) : null)?.transitionDuration ?? "", he = de && de !== "0s" && de !== "";
    let pe = setTimeout(() => {
    }, 0);
    if (!he)
      return O(), clearTimeout(pe), () => {
      };
    let ye = 0;
    for (const xe of String(de).split(",")) {
      const Ze = parseFloat(xe);
      Number.isNaN(Ze) || (ye = Math.max(ye, xe.includes("ms") ? Ze : Ze * 1e3));
    }
    return pe = setTimeout(O, Math.ceil(ye * 1.25) + 40), j.addEventListener("transitionend", re), () => {
      Y = !0, j.removeEventListener("transitionend", re), clearTimeout(pe);
    };
  }, [A, v, y]), q(() => {
    if (!y || k === "closing") return;
    const j = g.current;
    if (!j) return;
    const U = (Q) => {
      if (Q.key !== "Tab") return;
      const Y = Array.from(
        j.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (he) => he.getAttribute("aria-hidden") !== "true" && !he.hasAttribute("inert") && window.getComputedStyle(he).visibility !== "hidden"
      );
      if (!Y.length) return;
      const O = Y[0], re = Y[Y.length - 1], me = document.activeElement, de = me !== null && j.contains(me);
      Q.shiftKey && (!de || me === O) ? (Q.preventDefault(), re.focus()) : !Q.shiftKey && (!de || me === re) && (Q.preventDefault(), O.focus());
    };
    return j.addEventListener("keydown", U), () => j.removeEventListener("keydown", U);
  }, [y, k]), q(() => {
    const j = (U) => {
      if (U.key !== "Escape" || !y || k === "closing" || I.current) return;
      const Q = g.current;
      if (!Q) return;
      let Y = null;
      for (const re of Dt) Y = re;
      if (Y !== D) return;
      const O = Q.getBoundingClientRect();
      if (O.width > 0 && typeof document.elementFromPoint == "function") {
        const re = O.left + O.width / 2, me = O.top + Math.min(O.height / 2, 400), de = document.elementFromPoint(re, me);
        if (de && !Q.contains(de) && !(u.current?.contains(de) ?? !1)) return;
      }
      ne();
    };
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j);
  }, [y, k, D, ne]);
  const K = T(null), ke = () => g.current?.getBoundingClientRect().width ?? 0, Pe = (j) => {
    if (!I.current && !(j.pointerType === "mouse" && j.button !== 0) && (K.current = {
      id: j.pointerId,
      startX: j.clientX,
      startY: j.clientY,
      lastX: j.clientX,
      lastT: performance.now(),
      locked: !1,
      velocity: 0
    }, k === "closing")) {
      const U = g.current;
      U && (U.style.transform = L ? `translateX(${L}px)` : "");
      const Q = p.current;
      Q && (Q.style.opacity = ""), X.current = !1, b("shown"), S(!0);
    }
  };
  q(() => {
    const j = (Y) => {
      const O = K.current;
      if (!O || O.id !== Y.pointerId || k === "closing") return;
      const re = Y.clientX - O.startX, me = Y.clientY - O.startY, de = W();
      if (!O.locked)
        if (A && Math.abs(re) >= qd && Math.abs(re) > Math.abs(me))
          O.locked = !0, se.current = !0, N(!0);
        else
          return;
      const he = performance.now(), pe = he - O.lastT;
      pe > 0 && (O.velocity = de * (Y.clientX - O.lastX) / pe), O.lastX = Y.clientX, O.lastT = he;
      const ye = de * re;
      let xe;
      ye >= 0 ? xe = ye : xe = Math.max(-24, ye * 0.25), H(xe);
      const Ze = ke(), st = p.current;
      st && Ze > 0 && (st.style.opacity = String(Math.max(0, Math.min(1, 1 - xe / Ze))));
    }, U = () => {
      const Y = K.current;
      if (!Y || (K.current = null, !Y.locked)) return;
      N(!1);
      const O = ke(), re = L, me = O > 0 && re > O * 0.3, de = Y.velocity > 0.6;
      if (me || de)
        ne();
      else {
        H(0), P(!0);
        const he = p.current;
        he && (he.style.opacity = "");
        const pe = g.current, ye = () => {
          P(!1), pe && pe.removeEventListener("transitionend", xe);
        }, xe = (Ze) => {
          Ze.target === pe && ye();
        };
        pe && typeof pe.addEventListener == "function" && (pe.addEventListener("transitionend", xe), setTimeout(ye, 400));
      }
    }, Q = () => {
      const Y = K.current;
      if (!Y || (K.current = null, !Y.locked)) return;
      N(!1), H(0), P(!0);
      const O = p.current;
      O && (O.style.opacity = ""), setTimeout(() => P(!1), 400);
    };
    return window.addEventListener("pointermove", j), window.addEventListener("pointerup", U), window.addEventListener("pointercancel", Q), () => {
      window.removeEventListener("pointermove", j), window.removeEventListener("pointerup", U), window.removeEventListener("pointercancel", Q);
    };
  }, [k, A, L, W, ne]);
  const R = (j) => {
    se.current && (j.preventDefault(), j.stopPropagation(), se.current = !1);
  }, ee = [
    "mds-side-panel",
    A && !v ? "mds-side-panel--open" : "",
    v ? "mds-side-panel--closing" : "",
    M ? "mds-side-panel--dragging" : "",
    C ? "mds-side-panel--returning" : "",
    o
  ].filter(Boolean).join(" ");
  return y ? /* @__PURE__ */ c(
    "div",
    {
      ref: (j) => {
        u.current = j, j && (j.close = () => be.current()), typeof h == "function" ? h(j) : h && (h.current = j);
      },
      id: l,
      style: m,
      className: ee,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": s,
      "data-ds-check": "side-panel",
      ...f,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            ref: p,
            className: "mds-side-panel-scrim",
            "aria-hidden": "true",
            onPointerDown: (j) => {
              ct.current = j.pointerId;
            },
            onPointerUp: (j) => {
              ct.current === j.pointerId && (ct.current = null, !(performance.now() - F.current < G.current) && ne());
            },
            onPointerCancel: () => {
              ct.current = null;
            },
            onClick: () => {
              pa.seen || performance.now() - F.current < G.current || ne();
            }
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            ref: g,
            className: "mds-side-panel-panel",
            tabIndex: -1,
            style: L !== 0 ? { transform: `translateX(${L}px)` } : void 0,
            onPointerDown: Pe,
            onClickCapture: R,
            children: i
          }
        )
      ]
    }
  ) : null;
}
const lm = [
  "default",
  "opening",
  "open",
  "dragging",
  "pastThreshold",
  "closing",
  "reducedMotion"
];
function cm({
  selected: t = !1,
  onPress: n,
  onLongPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { isPressed: m, pressProps: h } = E({ onPress: n, onLongPress: a }), f = d(t ? "sr.askUnread" : "sr.ask"), u = ["mds-ask-button", m ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: o,
      id: s,
      style: i,
      type: "button",
      className: u,
      "aria-label": f,
      "data-ds-check": "ask-button",
      ...l,
      ...h,
      children: [
        /* @__PURE__ */ e(St, { size: 28 }),
        t ? /* @__PURE__ */ e("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const mm = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function um({
  value: t = 0,
  label: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { isPressed: m, pressProps: h } = E({ onPress: a }), f = Ut(t, Hn.unread), u = n ?? (t > 0 ? d("sr.notificationsCount", { counted: f }) : d("sr.notifications")), g = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    t > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: o,
      id: s,
      style: i,
      type: "button",
      className: g,
      "aria-label": u,
      "data-ds-check": "notifications-button",
      ...l,
      ...h,
      children: [
        /* @__PURE__ */ e(Ga, {}),
        t > 0 ? /* @__PURE__ */ e("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const hm = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function pm({
  label: t,
  caption: n,
  locked: a = !1,
  subject: r = "project",
  src: s,
  target: i = "sheet",
  expanded: o,
  onPress: l,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const { isPressed: p, pressProps: k } = E({ onPress: l }), b = [
    "mds-project-switcher",
    p ? "mds-project-switcher--pressed" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: u,
      id: h,
      style: f,
      type: "button",
      className: b,
      "data-ds-check": "project-switcher",
      "aria-haspopup": i === "panel" ? "dialog" : void 0,
      "aria-expanded": o,
      ...g,
      ...k,
      children: [
        /* @__PURE__ */ e(
          ce,
          {
            size: "sm",
            variant: "canvas",
            value: t,
            src: r === "person" ? s : void 0
          }
        ),
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-project-switcher-name mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-role", children: n }) : null
        ] }),
        (i === "panel" ? !0 : !a) ? /* @__PURE__ */ e(Pt, { className: "mds-project-switcher-caret" }) : null
      ]
    }
  );
}
const fm = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret",
  "subjectPerson",
  "targetPanel"
];
function gm({
  leading: t,
  trailing: n,
  caption: a = !1,
  label: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  children: m,
  ...h
}) {
  const f = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: f,
      role: "banner",
      "aria-label": r,
      "data-ds-check": "context-bar",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-context-bar-start", children: t ?? m }),
        /* @__PURE__ */ e("div", { className: "mds-context-bar-end", children: n })
      ]
    }
  );
}
const bm = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function km({
  label: t,
  selected: n = !1,
  leading: a,
  onPress: r,
  className: s,
  ref: i,
  ...o
}) {
  const { isPressed: l, pressProps: m } = E({ onPress: r }), h = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    l ? "mds-tab--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: i,
      type: "button",
      role: "tab",
      className: h,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      tabIndex: n ? 0 : -1,
      ...o,
      ...m,
      children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ e("span", { className: "mds-tab-label", children: t })
      ]
    }
  );
}
function xm({
  children: t,
  value: n,
  onChange: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = ba.toArray(t), h = m.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), f = n ?? 0;
  return /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      "data-ds-check": "tab-bar",
      ...l,
      children: m.map((u, g) => {
        if (u && typeof u == "object" && "props" in u) {
          const p = u.props, k = h ? p.selected === !0 : g === f;
          return {
            ...u,
            props: { ...p, selected: k, onPress: () => {
              p.onPress?.(), a?.(g);
            } }
          };
        }
        return u;
      })
    }
  );
}
const vm = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function ym({
  label: t,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const h = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: l, id: i, style: o, className: h, "data-ds-check": "page-header", ...m, children: [
    n,
    /* @__PURE__ */ e("h1", { className: "mds-page-header-title", children: t }),
    r ? /* @__PURE__ */ e("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const wm = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], zd = {
  draft: d("saveState.draft"),
  sending: d("saveState.sending"),
  saved: d("saveState.saved"),
  failed: d("saveState.failed")
};
function Nm({
  saveState: t,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const o = Dn(t === "sending"), l = [
    "mds-save-state",
    `mds-save-state--${t}`,
    t === "sending" && !o ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "span",
    {
      ref: s,
      id: a,
      style: r,
      className: l,
      role: t === "failed" ? "alert" : void 0,
      "aria-busy": t === "sending" || void 0,
      "data-ds-check": "save-state",
      ...i,
      children: [
        t === "draft" ? /* @__PURE__ */ e(Lr, { size: 14 }) : t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ e(En, { size: 14 }) }) : t === "failed" ? /* @__PURE__ */ e(Xt, { size: 14 }) : null,
        /* @__PURE__ */ e("span", { className: "mds-save-state-text", children: zd[t] }),
        t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("sr.saveSaved") }) : null,
        t === "failed" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("sr.saveFailed") }) : null
      ]
    }
  );
}
const Sm = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Am({
  label: t,
  trailing: n,
  onDismiss: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = T(null), h = T(0), f = T(0), u = n ? 5e3 : 3e3;
  q(() => (h.current = u, f.current = Date.now(), m.current = window.setTimeout(() => a?.(), u), () => {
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
      ref: o,
      id: s,
      style: i,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: g,
      onBlur: p,
      "data-ds-check": "toast",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-toast-text", children: t }),
        n ? /* @__PURE__ */ e("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const Pm = ["default", "withAction", "focusedPaused"];
function Bm({
  label: t,
  caption: n,
  value: a,
  direction: r,
  draft: s = !1,
  time: i,
  onPress: o,
  onLongPress: l,
  state: m = "idle",
  disabled: h = !1,
  trailing: f,
  className: u,
  id: g,
  style: p,
  ref: k,
  ...b
}) {
  const { isPressed: x, pressProps: w } = E({ onPress: o, onLongPress: l, disabled: h });
  if (m === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: g, style: p, ref: k, children: [
      /* @__PURE__ */ e(ce, { children: /* @__PURE__ */ e($, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e($, { variant: "caption" }) })
    ] });
  const y = [
    "mds-movement-row",
    "mds-object-row",
    x ? "mds-object-row--pressed" : "",
    h ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    u
  ].filter(Boolean).join(" "), v = [
    d(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    t,
    n,
    a == null ? d("money.ariaMissing") : "",
    s ? d("state.draft") : i ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      id: g,
      style: p,
      type: "button",
      className: y,
      disabled: h,
      "aria-label": v,
      "data-ds-check": "movement-row",
      ...w,
      ...b,
      children: [
        /* @__PURE__ */ e(ce, { children: r === "in" ? /* @__PURE__ */ e(ws, { size: 24 }) : /* @__PURE__ */ e(Ss, { size: 24 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(te, { value: a, flow: r }) }),
          /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ e(Ne, { tone: "waiting", label: d("state.draft") }) : f ?? i })
        ] })
      ]
    }
  );
}
const Mm = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function Cm({
  from: t,
  to: n,
  caption: a,
  value: r,
  time: s,
  onPress: i,
  onLongPress: o,
  state: l = "idle",
  disabled: m = !1,
  className: h,
  id: f,
  style: u,
  ref: g,
  ...p
}) {
  const { isPressed: k, pressProps: b } = E({ onPress: i, onLongPress: o, disabled: m });
  if (l === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: f, style: u, ref: g, children: [
      /* @__PURE__ */ e(ce, { children: /* @__PURE__ */ e($, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e($, { variant: "caption" }) })
    ] });
  const x = [
    "mds-transfer-row",
    "mds-object-row",
    k ? "mds-object-row--pressed" : "",
    m ? "mds-object-row--disabled" : "",
    h
  ].filter(Boolean).join(" "), w = [
    d("sr.transferFrom", { from: t, to: n }),
    a,
    r == null ? d("money.ariaMissing") : "",
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: g,
      type: "button",
      id: f,
      style: u,
      className: x,
      disabled: m,
      "aria-label": w,
      "data-ds-check": "transfer-row",
      ...b,
      ...p,
      children: [
        /* @__PURE__ */ e(ce, { children: /* @__PURE__ */ e(Qr, { size: 24 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            t,
            /* @__PURE__ */ e("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: d("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(te, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const jm = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], Wd = {
  cash: Wr,
  bank: Yr,
  wallet: Xr
};
function Tm({
  label: t,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: s = !1,
  onPress: i,
  state: o = "idle",
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const { hidden: g } = Te(), p = o === "loading", k = Wd[n], { isPressed: b, pressProps: x } = E({ onPress: i, disabled: p }), w = [
    t,
    d("fund.balanceWord"),
    s ? d("sr.fundHasDraft") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), y = [
    "mds-card-shell",
    "mds-fund-card",
    b ? "mds-card-shell--pressed" : "",
    p ? "mds-fund-card--loading" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: m,
      style: h,
      className: y,
      "aria-label": w,
      disabled: p,
      "data-ds-check": "fund-card",
      ...x,
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ e(ce, { size: "sm", children: /* @__PURE__ */ e(k, { size: 16 }) }),
          /* @__PURE__ */ e("span", { className: "mds-fund-card-name mds-type-body-strong", children: t }),
          s ? /* @__PURE__ */ e("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-fund-card-balance", children: p ? /* @__PURE__ */ c(J, { children: [
          /* @__PURE__ */ e($, { variant: "hero" }),
          /* @__PURE__ */ e($, { variant: "caption" })
        ] }) : g ? /* @__PURE__ */ e(te, { value: a, size: "lg" }) : /* @__PURE__ */ c(J, { children: [
          /* @__PURE__ */ e(te, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ e("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const Hm = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Nn(t) {
  if (t == null) return null;
  const n = String(t).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Ud({
  value: t,
  total: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { hidden: m } = Te(), h = m && a !== "loading", f = a === "loading", u = Nn(t), g = Nn(n), p = g !== null && g > 0 && u !== null && u >= 0, k = p ? Math.min(u, g) : 0, b = p ? g : 1, x = Math.round(k / b * 1e3) / 10, w = Math.max(b - k, 0), y = [
    "mds-payment-progress",
    h ? "mds-payment-progress--hidden" : "",
    f ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: y,
      role: h || f ? void 0 : "progressbar",
      "aria-label": d("sr.debtProgress", {
        paid: we(t, { texts: ae() }).aria,
        total: we(n, { texts: ae() }).aria
      }),
      "aria-valuenow": h || f ? void 0 : x,
      "aria-valuemin": h || f ? void 0 : 0,
      "aria-valuemax": h || f ? void 0 : 100,
      "aria-busy": f || void 0,
      ...l,
      children: h ? /* @__PURE__ */ e("span", { className: "mds-payment-progress-hidden mds-type-caption", children: ae().hidden }) : /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ e("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ e(
          "span",
          {
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${x}%` }
          }
        ) }),
        /* @__PURE__ */ c("span", { className: "mds-payment-progress-line", children: [
          d("payment.paid"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(te, { value: k / 1e3 }) }),
          " · ",
          d("payment.remaining"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(te, { value: w / 1e3 }) })
        ] })
      ] })
    }
  );
}
const $m = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function Lm({
  label: t,
  value: n,
  debt: a,
  caption: r,
  paid: s,
  total: i,
  tone: o,
  markTone: l,
  action: m,
  onPress: h,
  state: f = "idle",
  className: u,
  id: g,
  style: p,
  ref: k,
  ...b
}) {
  const { hidden: x } = Te(), w = f === "loading", { isPressed: y, pressProps: v } = E({ onPress: h, disabled: w }), A = a === "owed-to-you" ? "forYou" : "againstYou";
  if (w)
    return /* @__PURE__ */ e("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: g, style: p, ref: k, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ e(ce, { children: /* @__PURE__ */ e($, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ e($, { variant: "caption" }) })
    ] }) });
  const S = [
    t,
    we(n, { debt: A, texts: ae() }).aria,
    r,
    s !== void 0 && i !== void 0 ? d("sr.debtProgress", {
      paid: we(s, { texts: ae() }).aria,
      total: we(i, { texts: ae() }).aria
    }) : "",
    o === "overdue" ? d("debt.overdue") : "",
    o === "done" ? d("debt.settled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), M = [
    "mds-card-shell",
    "mds-debt-card",
    y ? "mds-card-shell--pressed" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      type: "button",
      id: g,
      style: p,
      className: M,
      "aria-label": S,
      "data-ds-check": "debt-card",
      ...v,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          /* @__PURE__ */ e(ce, { tone: l, value: t }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(te, { value: n, debt: A }) }),
            o === "overdue" ? /* @__PURE__ */ e(Ne, { tone: "waiting", label: d("debt.overdue") }) : null,
            o === "done" ? /* @__PURE__ */ e(Ne, { tone: "done", label: d("debt.settled") }) : null
          ] })
        ] }),
        !x && s !== void 0 && i !== void 0 && o !== "done" ? /* @__PURE__ */ e("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ e(Ud, { value: s, total: i }) }) : null,
        o !== "done" && m ? /* @__PURE__ */ e("span", { className: "mds-debt-card-action", children: m }) : null
      ]
    }
  );
}
const Zm = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Sn({
  label: t,
  counted: n,
  value: a,
  loading: r,
  compact: s,
  colRef: i
}) {
  return /* @__PURE__ */ c("span", { ref: i, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ e("span", { className: "mds-debt-summary-label mds-type-label", children: t }),
    r ? /* @__PURE__ */ e($, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). */
      /* @__PURE__ */ e(te, { value: a, size: s ? "md" : "lg" })
    ),
    r ? /* @__PURE__ */ e($, { variant: "caption" }) : /* @__PURE__ */ e("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function Im({
  forYou: t,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = a === "loading", [h, f] = B([!1, !1]), u = T([null, null]), g = T(null), p = T(""), k = T(0), b = T(() => {
  }), x = ge(() => {
    const v = g.current;
    if (!v || m) return;
    const S = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(v.clientWidth)}`, M = S !== p.current;
    if (p.current = S, M) {
      k.current = 0, f([!1, !1]), k.current < 4 && (k.current += 1, requestAnimationFrame(() => b.current()));
      return;
    }
    let N = !1;
    const C = [!1, !1];
    u.current.forEach((P, L) => {
      P && P.getBoundingClientRect().width > v.clientWidth + 1 && (C[L] = !0, N = !0);
    }), f((P) => {
      const L = [P[0] || C[0], P[1] || C[1]];
      return L[0] === P[0] && L[1] === P[1] ? P : L;
    }), N && k.current < 4 ? (k.current += 1, requestAnimationFrame(() => b.current())) : k.current = 0;
  }, [m]);
  ze(() => {
    b.current = x;
  }, [x]), ze(() => {
    if (x(), typeof MutationObserver > "u") return;
    const v = new MutationObserver(() => b.current());
    return v.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => v.disconnect();
  }, [x]);
  const w = [
    d("debt.forYou"),
    we(t.value, { texts: ae() }).aria,
    t.counted
  ].join(" "), y = [
    d("debt.againstYou"),
    we(n.value, { texts: ae() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (v) => {
        g.current = v, typeof o == "function" ? o(v) : o && typeof o == "object" && (o.current = v);
      },
      id: s,
      style: i,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${w}. ${y}.`,
      "data-ds-check": "debt-summary",
      ...l,
      children: [
        /* @__PURE__ */ e(
          Sn,
          {
            label: d("debt.forYou"),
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
          Sn,
          {
            label: d("debt.againstYou"),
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
const _m = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Yd(t) {
  return d(`badge.${t}`);
}
function Dm({
  label: t,
  caption: n,
  value: a,
  time: r,
  tone: s,
  badge: i,
  cancelled: o = !1,
  action: l,
  onPress: m,
  state: h = "idle",
  className: f,
  id: u,
  style: g,
  ref: p,
  ...k
}) {
  const b = h === "loading", x = b || o, { isPressed: w, pressProps: y } = E({ onPress: m, disabled: x });
  if (b)
    return /* @__PURE__ */ e("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: u, style: g, ref: p, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ e(ce, { children: /* @__PURE__ */ e($, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-order-card-head", children: /* @__PURE__ */ e($, { variant: "caption" }) })
    ] }) });
  const v = [
    t,
    n,
    a != null ? we(a, { texts: ae() }).aria : "",
    r,
    i ? i.props.label ?? "" : s ? Yd(s) : "",
    o ? d("badge.cancelled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), A = [
    "mds-card-shell",
    "mds-order-card",
    w ? "mds-card-shell--pressed" : "",
    o ? "mds-order-card--cancelled" : "",
    f
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
      type: "button",
      id: u,
      style: g,
      className: A,
      "aria-label": v,
      "data-ds-check": "order-card",
      disabled: x || void 0,
      ...y,
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ e(ce, { value: t }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-order-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(te, { value: a }) }) : null
        ] }),
        r || s || i ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Bt, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: r }),
          i ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: i }) : s ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ e(Ne, { tone: s }) }) : null
        ] }) : null,
        !o && l ? /* @__PURE__ */ e("span", { className: "mds-order-card-action", children: l }) : null
      ]
    }
  );
}
const Vm = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function Gd(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Xd(t, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], s = n < 3 ? t - 1 : t;
  return (s + Math.floor(s / 4) - Math.floor(s / 100) + Math.floor(s / 400) + r[n - 1] + a) % 7;
}
function Em({
  items: t,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: s,
  header: i,
  state: o = "idle",
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const g = o === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      role: "radiogroup",
      className: ["mds-week-strip", i ? "mds-week-strip--manage" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...u,
      children: [
        i ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ c("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ e(
              le,
              {
                label: d("manage.srPrevWeek"),
                onPress: i.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ e(At, { size: 20 })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-month mds-type-label-strong",
                "aria-label": i.monthSr ?? i.monthLabel,
                onClick: i.onMonthPress,
                children: i.monthLabel
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                className: "mds-week-strip-header-today mds-type-label-strong",
                disabled: i.isCurrentWeek,
                onClick: i.onToday,
                children: d("manage.today")
              }
            ),
            /* @__PURE__ */ e(
              le,
              {
                label: d("manage.srNextWeek"),
                onPress: i.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ e(Ue, { size: 20 })
              }
            )
          ] })
        ) : null,
        t.map((p) => {
          const k = Gd(p.date);
          if (!k) return null;
          const b = Xd(k.y, k.m, k.d), x = n === p.date, w = a === p.date, y = p.items ?? 0, v = d(`day.${b}`) ?? String(b), A = d(`month.${k.m}`) ?? String(k.m), S = [
            `${v} ${k.d} ${A}`,
            w ? d("sr.weekStripToday") : "",
            y > 0 ? d("sr.weekStripItems", { counted: y }) : ""
          ].filter(Boolean).join(d("sr.listSeparator"));
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": x,
              "aria-label": S,
              className: [
                "mds-week-strip-day",
                x ? "mds-week-strip-day--selected" : "",
                w ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: g || void 0,
              onClick: () => s?.(p.date),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-week-strip-name mds-type-micro", children: v }),
                /* @__PURE__ */ e("span", { className: "mds-week-strip-mark", children: k.d }),
                !g && y > 0 ? /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: i ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" })
                ) : y <= 3 ? Array.from({ length: y }, (M, N) => /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" }, N)) : /* @__PURE__ */ e("span", { className: "mds-week-strip-count mds-type-micro", children: y }) }) : /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            p.date
          );
        })
      ]
    }
  );
}
const Fm = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Kd(t) {
  const n = `badge.${t}`;
  return d(n);
}
const Re = 64;
function Qd(t) {
  return Pa({ h: t, m: 0 });
}
function Rm({
  items: t,
  min: n = 8,
  max: a = 20,
  now: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = s === "loading", u = Array.from({ length: Math.max(0, a - n) }, (b, x) => n + x), g = (b) => (b / 60 - n) * Re;
  if (!f && t.length === 0)
    return /* @__PURE__ */ e(rt, { label: d("agenda.emptyDay") });
  const p = [...t].sort((b, x) => b.hour * 60 + (b.startMinutes ?? 0) - (x.hour * 60 + (x.startMinutes ?? 0))), k = [];
  return p.forEach((b, x) => {
    const w = b.hour * 60 + (b.startMinutes ?? 0), y = b.minutes ? w + b.minutes : w, v = k.find((A) => w < A.end && y > A.start);
    v ? (v.items.push(x), v.end = Math.max(v.end, y)) : k.push({ start: w, end: y, items: [x] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-day-timeline", f ? "mds-day-timeline--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: u.map((b) => /* @__PURE__ */ e("div", { className: "mds-day-timeline-hour", children: Qd(b) }, b)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": d("sr.timelineItems"),
            style: { height: u.length * Re },
            children: f ? /* @__PURE__ */ e("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: Re, insetInline: 0, height: Re * 1.5 }, children: /* @__PURE__ */ e($, { variant: "body" }) }) : /* @__PURE__ */ c(J, { children: [
              k.map((b) => {
                const x = 100 / b.items.length;
                return /* @__PURE__ */ e(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: g(b.start),
                      height: Math.max(b.end - b.start, 0) * (Re / 60)
                    },
                    children: b.items.map((w, y) => {
                      const v = p[w], A = v.hour * 60 + (v.startMinutes ?? 0), S = v.minutes ? A + v.minutes : A, M = [
                        v.time,
                        v.label,
                        v.tone && v.tone !== "neutral" ? Kd(v.tone) : ""
                      ].filter(Boolean).join(d("sr.listSeparator"));
                      return v.minutes ? /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": M,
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
                            top: g(A) - g(b.start),
                            insetInlineStart: `${y * x}%`,
                            width: `calc(${x}% - ${y === 0 ? 0 : 4}px)`,
                            height: Math.max((S - A) * (Re / 60), 32)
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
                          "aria-label": M,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: g(A) - g(b.start),
                            insetInlineStart: `${y * x}%`,
                            maxWidth: `${x}%`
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
                  b.start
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
const Om = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function qm({
  items: t,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: s,
  state: i = "idle",
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const u = i === "loading", g = t.filter((b) => b.rows.length > 0), p = T(null);
  q(() => {
    if (!r || !p.current) return;
    const b = p.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    b instanceof HTMLElement && (p.current.scrollTop = b.offsetTop);
  }, [r]);
  const k = () => {
    !s || !p.current || p.current.scrollTop < p.current.clientHeight && s();
  };
  return u ? /* @__PURE__ */ e("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: l, style: m, ref: h, ...f, children: [0, 1].map((b) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e($, { variant: "caption" }) }),
    /* @__PURE__ */ c(ue, { children: [
      /* @__PURE__ */ e(Ie, { label: "…", leading: /* @__PURE__ */ e($, { variant: "mark" }), value: /* @__PURE__ */ e($, { variant: "caption" }) }),
      /* @__PURE__ */ e(Ie, { label: "…", leading: /* @__PURE__ */ e($, { variant: "mark" }), value: /* @__PURE__ */ e($, { variant: "caption" }) })
    ] })
  ] }, b)) }) : g.length === 0 ? /* @__PURE__ */ e(rt, { label: d("agenda.emptyAll") }) : /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", o].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...f,
      children: [
        a,
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-agenda-list-scroll",
            ref: p,
            onScroll: k,
            children: g.map((b) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": b.label, children: [
              /* @__PURE__ */ c("h4", { className: "mds-agenda-list-heading", children: [
                /* @__PURE__ */ e("span", { children: b.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count", children: [
                  d("sr.listSeparator"),
                  b.rows.length
                ] })
              ] }),
              /* @__PURE__ */ e(ue, { children: b.rows.map((x) => /* @__PURE__ */ e(
                Ie,
                {
                  label: x.label,
                  caption: x.caption,
                  value: /* @__PURE__ */ e("bdi", { dir: "ltr", children: x.time }),
                  trailing: x.badge ?? (x.tone ? /* @__PURE__ */ e(Ne, { tone: x.tone }) : void 0),
                  onPress: x.onPress
                },
                `${x.label}-${x.time}`
              )) })
            ] }, b.label))
          }
        )
      ]
    }
  );
}
const zm = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function Wm({
  items: t,
  value: n,
  step: a,
  onChange: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = s === "loading", u = t.some((g) => g.slots.length > 0);
  return !f && !u ? /* @__PURE__ */ e(rt, { label: d("slot.empty") }) : /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-slot-picker", i].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...h,
      children: t.map((g) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ e("p", { className: "mds-slot-picker-group-label", children: g.label }),
        f ? /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (p, k) => /* @__PURE__ */ e($, { variant: "caption" }, k)) }) : /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": g.label, children: g.slots.map((p) => {
          const k = g.disabled?.includes(p) ?? !1, b = n === p;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": b,
              "aria-label": k ? `${p} ${d("sr.slotUnavailable")}` : p,
              disabled: k,
              className: ["mds-slot-picker-slot", b ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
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
const Um = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function Jd({
  items: t,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = Math.max(0, Math.min(n, t.length - 1)), m = t[l]?.label ?? "", h = [
    d("sr.statusTrackStages"),
    d("sr.statusTrackStep", { n: l + 1, m: t.length }),
    m
  ].join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "group",
      "aria-label": h,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      ...o,
      children: /* @__PURE__ */ e("div", { className: "mds-status-track-row", "aria-hidden": "true", children: t.map((f, u) => {
        const g = u === l ? "current" : u < l ? "done" : "", p = u === l && f.tone === "problem";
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
const Ym = ["early", "mid", "last", "problem"];
function eo(t) {
  const n = `badge.${t}`;
  return d(n);
}
function Gm({
  label: t,
  caption: n,
  time: a,
  tone: r,
  badge: s,
  driver: i,
  action: o,
  onPress: l,
  state: m = "idle",
  className: h,
  id: f,
  style: u,
  ref: g,
  ...p
}) {
  const k = m === "loading", { isPressed: b, pressProps: x } = E({ onPress: l, disabled: k });
  if (k)
    return /* @__PURE__ */ e("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: f, style: u, ref: g, children: /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ e(ce, { children: /* @__PURE__ */ e($, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "caption" })
      ] })
    ] }) });
  const w = [
    `${d("delivery.to")} ${t}`,
    n,
    a,
    s ? s.props.label ?? "" : "",
    r && r !== "neutral" ? eo(r) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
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
        b ? "mds-card-shell--pressed" : "",
        h
      ].filter(Boolean).join(" "),
      "aria-label": w,
      "data-ds-check": "delivery-request-card",
      ...x,
      ...p,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
          i ? /* @__PURE__ */ e(ce, { value: i }) : /* @__PURE__ */ e(ce, { children: /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ e(Wa, { size: 24 }) }) }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: `${d("delivery.to")} ${t}` }),
            n ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          s || (r ? /* @__PURE__ */ e(Ne, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Bt, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: a })
        ] }) : null,
        o ? /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-action", children: o }) : null
      ]
    }
  );
}
const Xm = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function Km({
  label: t,
  caption: n,
  value: a,
  inList: r = !0,
  result: s,
  accept: i,
  reject: o,
  state: l = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = l === "rejected", k = l === "accepting", b = l === "loading", x = [
    d("quote.offerFrom", { label: t }),
    d("quote.approved"),
    we(a, { texts: ae() }).aria,
    d("quote.resultSentence"),
    p ? d("quote.rejected") : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      role: "group",
      "aria-label": x,
      className: [
        "mds-card-shell",
        "mds-quote-card",
        p ? "mds-quote-card--rejected" : "",
        b ? "mds-quote-card--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "quote-card",
      ...g,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ e(ce, { tone: "done", value: t }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-quote-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            p ? /* @__PURE__ */ e(Ne, { tone: "neutral", label: d("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ e(te, { value: a, size: "lg" }),
          /* @__PURE__ */ e("span", { className: "mds-quote-card-result mds-type-caption", children: s ?? d("quote.resultSentence") })
        ] }),
        r && !p ? /* @__PURE__ */ c("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ e("span", { "aria-hidden": k || void 0, className: k ? "mds-quote-card--await" : "", children: i }),
          o
        ] }) : null
      ]
    }
  );
}
const Qm = ["inList", "inSheet", "accepting", "rejected"];
function to({ className: t, ...n }) {
  return /* @__PURE__ */ e(
    Jd,
    {
      className: ["mds-job-track", t].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const Jm = ["running", "problem"];
function e0({
  label: t,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: s,
  result: i,
  decided: o,
  state: l = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = l === "loading", k = t ?? d("issue.title"), b = [
    k,
    ...n.map((x) => `${x.key}: ${x.value}`),
    a === "driver" ? d("issue.awaitingOwner") : ""
  ].join(d("sr.listSeparator") + " ");
  return /* @__PURE__ */ e(
    ue,
    {
      ref: u,
      id: h,
      style: f,
      role: "group",
      "aria-label": b,
      className: ["mds-issue-proposal-card", p ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...g,
      children: p ? /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e($, { variant: "body" }) }),
        /* @__PURE__ */ c(vt, { children: [
          /* @__PURE__ */ e($, { variant: "body" }),
          /* @__PURE__ */ e($, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ns, { size: 20 }) }),
          /* @__PURE__ */ e("span", { children: k })
        ] }),
        /* @__PURE__ */ e(vt, { children: /* @__PURE__ */ e("dl", { className: "mds-issue-proposal-card-list", children: n.map((x) => /* @__PURE__ */ c("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ e("dt", { className: "mds-type-caption", children: x.key }),
          /* @__PURE__ */ e("dd", { className: "mds-type-body", children: x.value })
        ] }, x.key)) }) }),
        a === "owner" ? o !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: o }) : /* @__PURE__ */ c(J, { children: [
          /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            s
          ] }),
          i ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: i }) : null
        ] }) : /* @__PURE__ */ e(Ne, { tone: "waiting", label: d("issue.awaitingOwner") })
      ] })
    }
  );
}
const t0 = ["owner", "driver", "decided", "loading"];
function no(t) {
  return `+962${t.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function ao({
  value: t,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: s = !1,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = no(t);
  return s ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-contact-bar", "mds-contact-bar--locked", i].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      "aria-label": d("contact.marketNote"),
      ...h,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
          /* @__PURE__ */ e("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
        ] }),
        r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: d("contact.marketNote") }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...h,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ c(
            "a",
            {
              className: "mds-button mds-button--secondary mds-button--sm mds-contact-bar-link",
              href: `tel:${f}`,
              "aria-label": d("sr.contactCall", { name: n }),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Ps, { size: 20 }) }),
                d("contact.call")
              ]
            }
          ),
          /* @__PURE__ */ c(
            "a",
            {
              className: "mds-button mds-button--secondary mds-button--sm mds-contact-bar-link",
              href: `https://wa.me/${f.replace("+", "")}`,
              target: "_blank",
              rel: "noreferrer",
              "aria-label": d("sr.contactWhatsapp", { name: n }),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Ms, { size: 20 }) }),
                d("contact.whatsapp")
              ]
            }
          )
        ] }),
        r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: d("contact.marketNote") }) : null
      ]
    }
  );
}
const n0 = ["plain", "market", "driver", "locked"];
function a0({
  mode: t,
  value: n,
  onChange: a,
  error: r,
  readOnly: s = !1,
  density: i = "regular",
  action: o,
  state: l = "idle",
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const p = l === "loading", k = !!n, b = [
    d("evidence.title"),
    t === "photo" ? d(k ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    t === "code" ? d(n ? "evidence.entered" : "evidence.codeLabel") : "",
    t === "owner" ? d("evidence.ownerSentence") : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: f,
      role: "group",
      "aria-label": b,
      className: [
        "mds-evidence-slot",
        i === "large" ? "mds-evidence-slot--large" : "",
        p ? "mds-evidence-slot--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...g,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-evidence-slot-title", children: d("evidence.title") }),
        p ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ e($, { variant: "body" }) }) : t === "photo" ? k ? /* @__PURE__ */ c("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ e("img", { className: "mds-media-fill", src: n, alt: d("evidence.photoTaken") }),
          s ? null : /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": d("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ e(qn, { size: 20 })
            }
          )
        ] }) : s ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: d("evidence.photoMissing") }) }) : /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": d("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Qt, { size: 24 }) }),
              /* @__PURE__ */ e("span", { children: d("evidence.takePhoto") })
            ]
          }
        ) : t === "code" ? s ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? d("evidence.entered") : "—" }) : /* @__PURE__ */ e(
          et,
          {
            label: d("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (x) => a?.(x)
          }
        ) : /* @__PURE__ */ c(J, { children: [
          /* @__PURE__ */ e("span", { className: "mds-evidence-slot-owner mds-type-body", children: d("evidence.ownerSentence") }),
          !s && o ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-action", children: o }) : null
        ] })
      ]
    }
  );
}
const r0 = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function An({
  label: t,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = !!(n && n.trim()), m = l ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-location-slot", a].filter(Boolean).join(" "),
      "data-ds-check": "location-slot",
      ...o,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(js, { size: 20 }) }),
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
            "aria-label": d("sr.openMaps"),
            children: [
              d("location.openMaps"),
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Ue, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const s0 = ["origin", "destination", "empty"];
function i0({
  label: t,
  origin: n,
  destination: a,
  owner: r,
  phone: s,
  items: i,
  value: o,
  stage: l = "active",
  evidence: m = !1,
  action: h,
  quote: f,
  proposal: u,
  state: g = "idle",
  className: p,
  id: k,
  style: b,
  ref: x,
  ...w
}) {
  return g === "loading" ? /* @__PURE__ */ c("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: k, style: b, ref: x, ...w, children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e($, { variant: "body" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e($, { variant: "caption" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e($, { variant: "body" }) })
  ] }) : /* @__PURE__ */ c(
    "div",
    {
      ref: x,
      id: k,
      style: b,
      className: ["mds-driver-job", p].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...w,
      children: [
        /* @__PURE__ */ e("h3", { className: "mds-driver-job-title", children: `${d("delivery.to")} ${t}` }),
        /* @__PURE__ */ e(An, { label: d("delivery.fromWord"), value: n }),
        /* @__PURE__ */ e(An, { label: d("delivery.to"), value: a }),
        /* @__PURE__ */ e(ao, { value: s, label: r, density: "large" }),
        /* @__PURE__ */ e(to, { items: i, value: o }),
        l === "awaiting-owner" && u ? /* @__PURE__ */ e("div", { className: "mds-driver-job-action", children: u }) : /* @__PURE__ */ c("div", { className: "mds-driver-job-action", children: [
          l === "quoting" ? f : null,
          l === "active" && m ? m : null,
          h
        ] })
      ]
    }
  );
}
const d0 = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], ro = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, so = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function o0({
  tone: t,
  caption: n,
  children: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = d(ro[t]), h = a ?? (t === "waiting" ? d("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      role: "group",
      "aria-label": [m, h ?? "", t === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...l,
      children: [
        /* @__PURE__ */ e(Ne, { tone: so[t], label: m }),
        h ? /* @__PURE__ */ e("p", { className: "mds-driver-approval-sentence mds-type-body", children: h }) : null,
        t === "rejected" ? /* @__PURE__ */ e(vt, { children: /* @__PURE__ */ e("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const l0 = ["waiting", "approved", "rejected"];
function c0({
  label: t,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: s,
  image: i,
  unavailable: o = !1,
  locked: l = !1,
  onPress: m,
  state: h = "idle",
  className: f,
  id: u,
  style: g,
  ref: p,
  ...k
}) {
  const b = h === "loading", { isPressed: x, pressProps: w } = E({ onPress: m, disabled: b });
  if (b)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: u, style: g, children: [
      /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ e($, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "caption" })
      ] })
    ] });
  const y = [
    t,
    o ? d("listing.unavailable") : l ? "" : n !== void 0 ? we(n, { texts: ae() }).aria : "",
    o || l || n !== void 0 ? `${a ?? ""}` : "",
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
      type: "button",
      id: u,
      style: g,
      className: [
        "mds-listing-card",
        x ? "mds-listing-card--pressed" : "",
        f
      ].filter(Boolean).join(" "),
      "aria-label": y,
      "data-ds-check": "listing-card",
      ...w,
      ...k,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: i ? /* @__PURE__ */ e(
          "img",
          {
            className: [
              "mds-media-fill",
              /* small-image heuristic is the app's */
              ""
            ].filter(Boolean).join(" "),
            src: i,
            alt: "",
            "aria-hidden": "true",
            loading: "lazy"
          }
        ) : /* @__PURE__ */ e(Qt, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-listing-card-title", children: t }),
          o ? /* @__PURE__ */ e(Ne, { tone: "neutral", label: d("listing.unavailable") }) : l ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: d("listing.from") }) : null,
            /* @__PURE__ */ e(Ln, { hidden: !1, children: /* @__PURE__ */ e(te, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: d("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ e(ce, { value: s, size: "sm" }),
            /* @__PURE__ */ e("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: s })
          ] }) : null
        ] })
      ]
    }
  );
}
const m0 = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], Ce = 1, Vt = 4, mt = 1.5, io = 2, oo = 8, ut = (t, n, a) => Math.min(a, Math.max(n, t));
function u0({
  items: t,
  value: n,
  onChange: a,
  mode: r = "inline",
  onDismiss: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = T(null), u = Math.max(0, Math.min(n ?? 0, t.length - 1)), g = t.length <= 1, p = T(!1);
  q(() => {
    const x = f.current;
    if (!x) return;
    const w = x.children[u];
    if (w && typeof x.scrollTo == "function") {
      p.current = !0;
      const y = x.children[0].offsetLeft;
      x.scrollTo({ left: w.offsetLeft - y, behavior: "smooth" }), window.setTimeout(() => {
        p.current = !1;
      }, 420);
    }
  }, [u]);
  const k = () => {
    const x = f.current;
    if (!x || !a || p.current) return;
    const w = Math.round(Math.abs(x.scrollLeft) / Math.max(x.clientWidth, 1));
    w !== u && w >= 0 && w < t.length && a(w);
  }, b = (x) => {
    const w = t.length, y = ((u + x) % w + w) % w;
    a?.(y);
  };
  return r === "viewer" ? /* @__PURE__ */ e(
    lo,
    {
      items: t,
      current: u,
      onChange: a,
      onDismiss: s,
      className: i,
      id: o,
      style: l,
      ref: m,
      ...h
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      role: "region",
      "aria-roledescription": d("sr.galleryRegion"),
      className: ["mds-gallery", g ? "mds-gallery--single" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-strip", ref: f, onScroll: g ? void 0 : k, children: t.map((x, w) => /* @__PURE__ */ e(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": d("gallery.imageOf", { current: w + 1, total: t.length }) + (x.caption ? `${d("sr.listSeparator")}${x.caption}` : ""),
            children: /* @__PURE__ */ e("img", { className: "mds-gallery-photo", src: x.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${x.value}-${w}`
        )) }),
        g ? null : /* @__PURE__ */ c(J, { children: [
          /* @__PURE__ */ e("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: t.map((x, w) => /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-gallery-dot", w === u ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${x.value}-dot-${w}`
          )) }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => b(-1), children: d("gallery.prev") }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => b(1), children: d("gallery.next") })
        ] })
      ]
    }
  );
}
function lo({
  items: t,
  current: n,
  onChange: a,
  onDismiss: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const [h, f] = B(Ce), [u, g] = B({ x: 0, y: 0 }), [p, k] = B("loading"), [b, x] = B(0), [w, y] = B(!1), v = T(null), A = T(null), S = T(/* @__PURE__ */ new Map()), M = T(0), N = T(Ce), C = T(0), P = T(null);
  q(() => (A.current = document.activeElement, v.current?.focus(), () => {
    const I = A.current;
    I instanceof HTMLElement && I.focus();
  }), []);
  const L = (I) => {
    if (h !== Ce) return;
    const D = n + I;
    D >= 0 && D < t.length && (a?.(D), k("loading"));
  }, H = (I) => {
    f((D) => {
      const W = ut(D * I, Ce, Vt);
      return W === Ce && g({ x: 0, y: 0 }), W;
    });
  }, _ = () => {
    w || (y(!0), window.setTimeout(() => r?.(), 200));
  };
  q(() => {
    const I = (D) => {
      D.key === "Escape" ? (D.stopPropagation(), _()) : D.key === "+" || D.key === "=" ? H(mt) : D.key === "-" ? H(1 / mt) : D.key === "ArrowLeft" ? L(1) : D.key === "ArrowRight" && L(-1);
    };
    return window.addEventListener("keydown", I), () => window.removeEventListener("keydown", I);
  }, [h, n]);
  const Z = (I) => {
    if (S.current.set(I.pointerId, { x: I.clientX, y: I.clientY }), S.current.size === 2) {
      const [D, W] = Array.from(S.current.values());
      M.current = Math.hypot(D.x - W.x, D.y - W.y), N.current = h, P.current = null;
    } else
      P.current = { x: I.clientX, y: I.clientY, zoom: h, pan: u, t: performance.now() };
  }, z = (I) => {
    if (!S.current.has(I.pointerId)) return;
    if (S.current.set(I.pointerId, { x: I.clientX, y: I.clientY }), S.current.size >= 2 && M.current > oo) {
      const [X, ne] = Array.from(S.current.values()), be = Math.hypot(X.x - ne.x, X.y - ne.y);
      f(ut(N.current * be / M.current, Ce, Vt));
      return;
    }
    const D = P.current;
    if (!D) return;
    const W = I.clientX - D.x, V = I.clientY - D.y;
    if (D.zoom > Ce) {
      const X = (D.zoom - 1) * 160, ne = (D.zoom - 1) * 120;
      g({ x: ut(D.pan.x + W, -X, X), y: ut(D.pan.y + V, -ne, ne) });
      return;
    }
    Math.abs(V) > Math.abs(W) && x(Math.max(0, V));
  }, F = (I) => {
    const D = S.current.delete(I.pointerId);
    if (S.current.size > 0) return;
    const W = P.current;
    if (P.current = null, !D || !W) return;
    const V = I.clientX - W.x, X = I.clientY - W.y;
    if (W.zoom > Ce) return;
    if (Math.abs(X) > Math.abs(V)) {
      const be = Math.max(1, performance.now() - W.t), Se = X > 0 && X / be >= 0.6;
      X > 0 && (X > 234 || Se) && _(), x(0);
      return;
    }
    if (Math.abs(V) > 40) {
      L(V > 0 ? 1 : -1);
      return;
    }
    const ne = performance.now();
    if (ne - C.current < 300) {
      const be = h === Ce ? io : Ce;
      f(be), g(be === Ce ? { x: 0, y: 0 } : u), C.current = 0;
    } else
      C.current = ne;
  }, G = t[n], se = b > 0 ? `translateY(${b}px)` : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": d("editor.photos"),
      className: [
        "mds-gallery-viewer",
        w ? "mds-gallery-viewer--closing" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(b / 600, 0.8) } }),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: se },
            onPointerDown: Z,
            onPointerMove: z,
            onPointerUp: F,
            onPointerCancel: F,
            children: [
              p === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ e(zn, { size: 24 }),
                /* @__PURE__ */ e("span", { className: "mds-type-caption", children: d("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ e(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: G?.value,
                  alt: d("gallery.imageOf", { current: n + 1, total: t.length }) + (G?.caption ? `${d("sr.listSeparator")}${G.caption}` : ""),
                  style: { transform: `translate(${u.x}px, ${u.y}px) scale(${h})` },
                  onLoad: () => k("loaded"),
                  onError: () => k("failed")
                }
              ),
              p === "loading" ? /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ e("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${t.length}` }),
          /* @__PURE__ */ e(le, { label: d("gallery.close"), onPress: _, className: "mds-gallery-viewer-close", ref: v, children: /* @__PURE__ */ e(Gt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ e(
            le,
            {
              label: d("gallery.zoomOut"),
              disabled: h <= Ce,
              onPress: () => H(1 / mt),
              children: /* @__PURE__ */ e(Ds, { size: 24 })
            }
          ),
          /* @__PURE__ */ e(
            le,
            {
              label: d("gallery.zoomIn"),
              disabled: h >= Vt,
              onPress: () => H(mt),
              children: /* @__PURE__ */ e(Is, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const h0 = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function p0({
  items: t,
  locked: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  return n ? /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      "aria-label": d("tier.tableName"),
      className: ["mds-price-tier-table-locked", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...o,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "table",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-price-tier-table", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...o,
      children: [
        /* @__PURE__ */ e("caption", { children: d("tier.tableName") }),
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ c("tr", { children: [
          /* @__PURE__ */ e("th", { scope: "col", children: d("tier.from") }),
          /* @__PURE__ */ e("th", { scope: "col", children: d("tier.to") }),
          /* @__PURE__ */ e("th", { scope: "col", children: d("tier.pricePerUnit") })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: t.map((l, m) => {
          const h = m === t.length - 1;
          return /* @__PURE__ */ c("tr", { children: [
            /* @__PURE__ */ e("td", { children: l.from }),
            /* @__PURE__ */ e("td", { children: h || l.to === void 0 ? d("tier.andAbove") : l.to }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(te, { value: l.price }) })
          ] }, `${l.from}-${m}`);
        }) })
      ]
    }
  );
}
const f0 = ["plain", "locked"];
function Pn(t) {
  return t === 1 ? d("supplier.oneOffer") : t === 2 ? d("supplier.twoOffers") : t >= 3 && t <= 10 ? d("supplier.offers", { n: t }) : d("supplier.offersMany", { n: t });
}
function g0({
  label: t,
  caption: n,
  items: a,
  approved: r = !1,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const f = s === "loading", u = [
    t,
    r ? d("quote.approved") : "",
    n ?? "",
    a !== void 0 ? Pn(a) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      "aria-label": u,
      className: ["mds-supplier-header", f ? "mds-supplier-header--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...h,
      children: f ? /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ e(ce, { children: /* @__PURE__ */ e($, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e($, { variant: "body" }),
          /* @__PURE__ */ e($, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ e(ce, { value: t, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e("h1", { className: "mds-supplier-header-name", children: t }),
          n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? Pn(a) : ""].filter(Boolean).join(` ${d("sr.listSeparator")} `) }) : null
        ] })
      ] })
    }
  );
}
const b0 = ["plain", "approved", "loading"];
function k0({
  items: t,
  value: n,
  caption: a,
  onDismiss: r,
  onChange: s,
  save: i,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const [u, g] = B(n ?? -1), [p, k] = B(a ?? ""), [b, x] = B(!1), w = () => {
    if (u < 0) {
      x(!0);
      return;
    }
    s?.(u, p);
  };
  return /* @__PURE__ */ e(
    ie,
    {
      label: d("report.title"),
      onDismiss: r,
      className: o,
      id: l,
      style: m,
      ref: h,
      "data-ds-check": "report-sheet",
      ...f,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": d("report.title"),
            children: t.map((y, v) => /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": u === v,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  g(v), x(!1);
                },
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-label mds-type-body", children: y }),
                  u === v ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Le, { size: 20 }) }) : null
                ]
              },
              y
            ))
          }
        ),
        b ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: d("report.chooseReason") }) : null,
        /* @__PURE__ */ e(
          nt,
          {
            label: d("report.details"),
            caption: d("report.detailsOptional"),
            value: p,
            onChange: k
          }
        ),
        i,
        /* @__PURE__ */ e(
          $e,
          {
            label: d("report.send"),
            onPress: w
          }
        )
      ] })
    }
  );
}
const x0 = ["idle", "chosen", "error"];
function v0({
  editing: t = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: s,
  tiers: i,
  save: o,
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const [g, p] = B(n?.label ?? ""), [k, b] = B(n?.unit ?? ""), [x, w] = B(String(n?.price ?? "")), [y, v] = B(n?.mode ?? "single"), [A, S] = B(n?.available ?? !0), [M, N] = B(n?.caption ?? ""), [C, P] = B({}), L = T(null), H = () => {
    const _ = {};
    if (g.trim() || (_.name = d("editor.nameRequired")), k.trim() || (_.unit = d("editor.unitRequired")), y === "single" && !x.trim() && (_.price = d("editor.priceRequired")), P(_), Object.keys(_).length > 0) {
      L.current?.focus();
      return;
    }
    r?.({
      label: g.trim(),
      unit: k.trim(),
      mode: y,
      price: y === "single" ? Number(x) : void 0,
      items: n?.items,
      available: A,
      caption: M
    });
  };
  return /* @__PURE__ */ e(
    ie,
    {
      label: d(t ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: l,
      id: m,
      style: h,
      ref: f,
      "data-ds-check": "listing-editor",
      ...u,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        s,
        /* @__PURE__ */ e(
          et,
          {
            label: d("editor.listingName"),
            value: g,
            state: C.name ? "error" : "idle",
            caption: C.name,
            onChange: p
          }
        ),
        /* @__PURE__ */ e(
          et,
          {
            label: d("editor.unit"),
            value: k,
            placeholder: d("editor.unitHint"),
            state: C.unit ? "error" : "idle",
            caption: C.unit,
            onChange: b
          }
        ),
        /* @__PURE__ */ e(
          Ct,
          {
            label: d("editor.priceMode"),
            leading: [
              { value: "single", label: d("editor.singlePrice") },
              { value: "tiers", label: d("editor.tiers") }
            ],
            value: y,
            onChange: (_) => v(_)
          }
        ),
        y === "single" ? /* @__PURE__ */ e(
          Yn,
          {
            label: d("editor.pricePerUnit"),
            value: x,
            state: C.price ? "error" : "idle",
            caption: C.price,
            onChange: w
          }
        ) : i,
        /* @__PURE__ */ e(ti, { label: d("editor.available"), selected: A, onChange: S }),
        /* @__PURE__ */ e(
          nt,
          {
            label: d("editor.description"),
            caption: d("report.detailsOptional"),
            value: M,
            onChange: N
          }
        ),
        o,
        /* @__PURE__ */ e(
          $e,
          {
            label: d(t ? "editor.sendEdit" : "editor.sendReview"),
            onPress: H
          }
        )
      ] })
    }
  );
}
const y0 = ["new", "editing", "tiers", "errors"], co = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, mo = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
};
function w0({
  tone: t,
  caption: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  if (t === "rejected" && !n)
    throw new Error("ListingStatusBadge: rejected requires its reason caption (rule Q1)");
  const l = d(co[t]);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "status",
      "aria-label": [l, t === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-listing-status", a].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...o,
      children: [
        /* @__PURE__ */ e(Ne, { tone: mo[t], label: l }),
        t === "rejected" && n ? /* @__PURE__ */ e("span", { className: "mds-listing-status-reason mds-type-caption", children: n }) : null
      ]
    }
  );
}
const N0 = ["waiting", "done", "rejected"];
function S0({
  label: t,
  caption: n,
  age: a,
  unread: r = !1,
  leading: s,
  onPress: i,
  disabled: o,
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const g = [
    r ? d("sr.unread") : "",
    t,
    n,
    a ? d("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ie,
    {
      label: t,
      caption: n,
      leading: s,
      trailing: /* @__PURE__ */ c("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-age mds-type-caption", children: d("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: i,
      disabled: o,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", l].filter(Boolean).join(" "),
      id: m,
      style: h,
      ref: f,
      "data-ds-check": "review-queue-item",
      "aria-label": g,
      ...u
    }
  );
}
const A0 = ["unread", "opened", "no-age"];
function P0({
  items: t,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: s,
  onChange: i,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const [u, g] = B(() => t.checks.map(() => !1)), [p, k] = B("review"), [b, x] = B([]), [w, y] = B(""), [v, A] = B(!1), S = Fe(), M = u.length > 0 && u.every(Boolean), N = () => {
    i?.("approve", { reasons: [], text: "" });
  }, C = () => {
    if (b.length === 0 && !w.trim()) {
      A(!0);
      return;
    }
    A(!1), i?.("reject", { reasons: b, text: w });
  };
  return /* @__PURE__ */ e(
    ie,
    {
      label: d("decision.title"),
      onDismiss: r,
      className: o,
      id: l,
      style: m,
      ref: h,
      "data-ds-check": "decision-card",
      ...f,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: p === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ e("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ e(oa, { label: d("decision.before"), children: /* @__PURE__ */ e(ue, { children: t.checks.map((P, L) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": u[L] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              g((H) => H.map((_, Z) => Z === L ? !_ : _));
            },
            children: [
              /* @__PURE__ */ e("span", { className: "mds-decision-card-check-label mds-type-body", children: P }),
              u[L] ? /* @__PURE__ */ e("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Le, { size: 20 }) }) : null
            ]
          },
          P
        )) }) }),
        M ? null : /* @__PURE__ */ e("span", { id: S, className: "mds-decision-card-reason mds-type-caption", children: d("review.tickAllFirst") }),
        /* @__PURE__ */ e(
          $e,
          {
            label: d("review.approve"),
            onPress: N,
            disabled: !M,
            loading: a === "sending",
            describedBy: M ? void 0 : S,
            caption: d("review.reject"),
            onRetry: () => {
              s?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ e(
          ma,
          {
            label: d("review.reject"),
            leading: t.reasons.map((P) => ({ value: P, label: P })),
            value: b,
            onChange: (P) => {
              x(P), A(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          nt,
          {
            label: d("decision.reason"),
            caption: d(v ? "review.writeReason" : "decision.reasonOptional"),
            value: w,
            state: v ? "error" : "idle",
            onChange: (P) => {
              y(P), P.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          $e,
          {
            label: d("review.sendRejection"),
            onPress: C,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const B0 = ["fresh", "all-checked", "reject", "reject-error"];
function M0({
  items: t,
  label: n,
  caption: a,
  details: r,
  leading: s,
  state: i = "idle",
  onDismiss: o,
  onRetry: l,
  onChange: m,
  className: h,
  id: f,
  style: u,
  ref: g,
  ...p
}) {
  const [k, b] = B("review"), [x, w] = B([]), [y, v] = B(""), [A, S] = B(!1), M = () => {
    m?.("approve", { reasons: [], text: "" });
  }, N = () => {
    if (x.length === 0 && !y.trim()) {
      S(!0);
      return;
    }
    S(!1), m?.("reject", { reasons: x, text: y });
  };
  return /* @__PURE__ */ e(
    ie,
    {
      label: d("driver.title"),
      onDismiss: o,
      className: h,
      id: f,
      style: u,
      ref: g,
      "data-ds-check": "driver-approval-card",
      ...p,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: k === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ e(ce, { size: "lg", value: typeof s == "string" ? s : void 0, children: typeof s == "string" ? void 0 : s }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ e(ue, { children: r }) : null,
        /* @__PURE__ */ e(
          $e,
          {
            label: d("driverReview.approve"),
            onPress: M,
            loading: i === "sending",
            caption: d("driverReview.reject"),
            onRetry: () => {
              l?.(), b("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ e(
          ma,
          {
            label: d("review.reject"),
            leading: t.reasons.map((C) => ({ value: C, label: C })),
            value: x,
            onChange: (C) => {
              w(C), S(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          nt,
          {
            label: d("decision.reason"),
            caption: d(A ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: A ? "error" : "idle",
            onChange: (C) => {
              v(C), C.trim() && S(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          $e,
          {
            label: d("review.sendRejection"),
            onPress: N,
            loading: i === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const C0 = ["review", "reject"];
function j0({
  label: t,
  caption: n,
  value: a,
  leading: r,
  onPress: s,
  disabled: i,
  className: o,
  id: l,
  style: m,
  ref: h,
  ...f
}) {
  const u = Ut(a, xa.reports), g = a >= 3 ? /* @__PURE__ */ e(Ne, { tone: "waiting" }) : null, p = [t, `${d("report.reasonPrefix")}${n}`, u].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ie,
    {
      label: t,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ e("span", { className: "mds-report-item-count mds-type-amount-row", children: u }),
      trailing: g,
      onPress: s,
      disabled: i,
      className: ["mds-report-item", o].filter(Boolean).join(" "),
      id: l,
      style: m,
      ref: h,
      "data-ds-check": "report-item",
      "aria-label": p,
      ...f
    }
  );
}
const T0 = ["one", "two", "three"];
function uo({
  label: t,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: ["mds-ask-context-chip", n].filter(Boolean).join(" "),
      "data-ds-check": "ask-context-chip",
      ...i,
      children: /* @__PURE__ */ e("span", { className: "mds-ask-context-chip-text mds-type-caption-strong", children: d("ask.contextPrefix", { context: t }) })
    }
  );
}
const H0 = ["idle"];
function $0({
  label: t,
  value: n,
  state: a = "idle",
  children: r,
  onChange: s,
  onSend: i,
  onDismiss: o,
  onClosed: l,
  className: m,
  id: h,
  style: f,
  ref: u,
  ...g
}) {
  const [p, k] = B(n ?? ""), b = T(n ?? ""), x = T(null);
  q(() => {
    const v = n ?? "";
    v !== b.current && (b.current = v, k(v));
  }, [n]), q(() => {
    x.current?.focus();
  }, []);
  const w = (v) => {
    b.current = v, k(v), s?.(v);
  }, y = () => {
    !p.trim() || a === "offline" || (i?.(p), k(""), b.current = "", s?.(""));
  };
  return /* @__PURE__ */ e(
    ie,
    {
      label: d("ask.title"),
      onDismiss: o,
      onClosed: l,
      className: m,
      id: h,
      style: f,
      ref: u,
      "data-ds-check": "ask-panel",
      ...g,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ e(uo, { label: t }),
          /* @__PURE__ */ e(le, { label: d("ask.close"), onPress: o, className: "mds-ask-panel-close", children: /* @__PURE__ */ e(Gt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-conversation", children: [
          a === "offline" ? /* @__PURE__ */ e(la, { tone: "offline", label: d("ask.offline") }) : null,
          r
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-writing", children: [
          /* @__PURE__ */ e(
            "textarea",
            {
              ref: x,
              className: "mds-ask-panel-field mds-text-field-input mds-type-body",
              "aria-label": d("ask.askMicro"),
              placeholder: d("ask.askMicro"),
              value: p,
              enterKeyHint: "send",
              rows: 1,
              onChange: (v) => w(v.target.value)
            }
          ),
          /* @__PURE__ */ e("div", { className: "mds-ask-panel-actions", children: p.trim() === "" ? /* @__PURE__ */ e(md, { value: void 0, onChange: w }) : /* @__PURE__ */ e(
            le,
            {
              label: d("ask.send"),
              onPress: y,
              disabled: a === "offline",
              className: "mds-ask-panel-send",
              children: /* @__PURE__ */ e(Hs, { size: 24 })
            }
          ) })
        ] })
      ] })
    }
  );
}
const L0 = ["first-open", "conversation", "offline"];
function Z0({
  label: t,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", s].filter(Boolean).join(" "),
      "aria-label": `${d("ask.you")} ${t}`,
      "data-ds-check": "ask-user-message",
      ...m,
      children: [
        /* @__PURE__ */ e(vt, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ e("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ e(Wn, { size: 16 }) }) : null,
          t
        ] }) }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: d("ask.notSent") }),
          /* @__PURE__ */ e(fe, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: d("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const I0 = ["sent", "voice", "error"];
function ho({ ref: t }) {
  return /* @__PURE__ */ e(
    "span",
    {
      ref: t,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": d("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: /* @__PURE__ */ e("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(St, { size: 16 }) })
    }
  );
}
const _0 = ["idle"];
function D0({
  children: t,
  state: n = "idle",
  onRetry: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = Fe();
  return /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-ask-answer", `mds-ask-answer--${n}`, r].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...l,
      children: n === "loading" ? /* @__PURE__ */ e(ho, {}) : /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ e("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(St, { size: 16 }) }) }),
        /* @__PURE__ */ e("span", { id: m, className: "mds-ask-answer-body", children: t }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-answer-error-text mds-type-caption", children: d("ask.incomplete") }),
          /* @__PURE__ */ e(fe, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: a, children: d("ask.retry") })
        ] }) : null
      ] })
    }
  );
}
const V0 = ["idle", "loading", "error"];
function E0({
  label: t,
  value: n,
  items: a,
  trailing: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const [h, f] = B(!1);
  return a ? /* @__PURE__ */ c(J, { children: [
    /* @__PURE__ */ c(
      ue,
      {
        ref: l,
        id: i,
        style: o,
        className: ["mds-ask-computed", s].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...m,
        children: [
          /* @__PURE__ */ e(Od, { label: t, value: n, trailing: r }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-ask-computed-link mds-type-caption-strong",
              "aria-label": d("sr.howCalculated", { label: t }),
              onClick: () => f(!0),
              children: d("ask.howCalculated")
            }
          )
        ]
      }
    ),
    h ? /* @__PURE__ */ e(ie, { label: d("ask.numberSource"), onDismiss: () => f(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ e("span", { className: "mds-ask-computed-way mds-type-caption", children: a.caption }),
      /* @__PURE__ */ e(ue, { children: a.rows })
    ] }) }) : null
  ] }) : null;
}
const F0 = ["idle", "source-open"];
function R0({
  label: t,
  children: n,
  gone: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const { isPressed: h, pressProps: f } = E({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      role: "link",
      tabIndex: a ? -1 : 0,
      "aria-label": a ? d("manage.gonePair", { label: t, gone: d("ask.gone") }) : t,
      className: [
        "mds-ask-nav-result",
        a ? "mds-ask-nav-result--gone" : "",
        h ? "mds-ask-nav-result--pressed" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...f,
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ e("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: d("ask.gone") }) : null
      ]
    }
  );
}
const O0 = ["live", "gone"];
function q0({
  tone: t = "neutral",
  label: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-ask-limit", `mds-ask-limit--${t}`, a].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${d("ask.microPrefix")} ${n}`,
      "data-ds-check": "ask-limit",
      ...o,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(On, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const z0 = ["permission", "data"];
function po({
  label: t,
  value: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  return /* @__PURE__ */ e(
    le,
    {
      ref: o,
      id: s,
      style: i,
      label: d("sr.askAbout", { label: t }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...l,
      children: /* @__PURE__ */ e(St, { size: 16 })
    }
  );
}
const W0 = ["idle"];
function U0({
  label: t,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  return /* @__PURE__ */ c(
    ue,
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-chart-card", `mds-chart-card--${a}`, i].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-card-summary mds-type-title-card", children: t }),
          r ? /* @__PURE__ */ e(po, { label: s ?? (typeof t == "string" ? t : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ e($, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-empty mds-type-body", children: d("chart.empty") }) : n })
      ]
    }
  );
}
const Y0 = ["idle", "loading", "empty"];
function Bn(t, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(t) / r * 100).toFixed(2)}%`;
}
function G0({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = T(null), [m, h] = B(null), [f, u] = B("all"), g = T(() => {
  }), p = t.map((N) => N.value), k = Math.min(0, ...p), b = Math.max(0, ...p), x = Math.max(b - k, 1), w = k < 0 ? `${(b - 0) / x * 100}%` : "100%", y = k < 0, v = t.length - 1, A = t.some((N) => N.incomplete);
  ze(() => {
    const N = l.current;
    if (!N || t.length < 2 || N.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const P = () => {
      const H = l.current;
      if (!H) return;
      const Z = H.querySelectorAll(".mds-chart-bars-label")[0], z = Z?.querySelector(".mds-chart-bars-label-text");
      !Z || !z || u(z.scrollWidth > Z.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = P, P(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const L = new MutationObserver(P);
    return L.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => L.disconnect();
  }, [t]);
  const S = (N) => {
    g.current();
    const C = l.current;
    if (!C) return;
    const P = C.getBoundingClientRect(), L = (N - P.left) / P.width, H = Math.min(t.length - 1, Math.max(0, Math.floor(L * t.length)));
    h(H);
  }, M = t.map(
    (N) => [N.label, String(N.value), N.incomplete ? d("chart.incompleteSr") : ""].filter(Boolean).join(d("sr.listSeparator"))
  ).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-bars", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": M,
      "data-ds-check": "chart-bars",
      ...o,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: l,
            className: "mds-chart-bars-plot",
            onPointerDown: (N) => {
              N.currentTarget.setPointerCapture?.(N.pointerId), S(N.clientX);
            },
            onPointerMove: (N) => {
              m !== null && S(N.clientX);
            },
            onPointerUp: () => h(null),
            onPointerCancel: () => h(null),
            children: [
              y ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: w }, "aria-hidden": "true" }) : null,
              t.map((N, C) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": m === C || void 0, children: [
                N.value < 0 ? (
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
                        C === v ? "mds-chart-bars-bar--latest-negative" : "",
                        m === C ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: Bn(N.value, k, b), insetBlockStart: w }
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
                        C === v ? y ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        N.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        m === C ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: Bn(N.value, k, b),
                        insetBlockEnd: y ? `calc(100% - ${w})` : "0%"
                      }
                    }
                  ) })
                ),
                m === C && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-badge", children: /* @__PURE__ */ e(te, { value: Math.abs(N.value), flow: N.value < 0 ? "out" : "in", size: "md" }) }) : null,
                N.value < 0 && !n ? /* @__PURE__ */ c(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value mds-type-caption",
                    style: { insetBlockEnd: `calc(100% - ${w} + var(--mds-space-4))` },
                    children: [
                      "−",
                      Math.abs(N.value)
                    ]
                  }
                ) : null,
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-label", children: f === "ends" && C !== 0 && C !== v ? null : /* @__PURE__ */ e("span", { className: "mds-chart-bars-label-text mds-type-caption", children: N.label }) })
              ] }, N.label))
            ]
          }
        ),
        A ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: d("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const X0 = ["positive", "negative", "incomplete"], fo = 5;
function K0({
  items: t,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = t.slice(0, fo), h = t.length - m.length, f = Math.max(...t.map((g) => g.value), 1), u = t.map((g) => [g.label, String(g.value)].filter(Boolean).join(d("sr.listSeparator"))).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": u,
      "data-ds-check": "chart-ranked",
      ...l,
      children: [
        m.map((g, p) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-ranked-name mds-type-label", children: g.label }),
            n ? null : /* @__PURE__ */ e("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ e(te, { value: g.value }) })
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
        h > 0 && a ? /* @__PURE__ */ e("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: d("chart.all") }) : null
      ]
    }
  );
}
const Q0 = ["plain", "captions"], Xe = 320, ht = 160, zt = Ae.size["dot-signal"] / 2, go = Ae.border["signal-line"], Oe = zt + go;
function J0({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = T(null), [m, h] = B(null);
  if (t.length < 12) return null;
  const f = t.map((N) => N.value), u = t.length, g = Math.min(...f), p = Math.max(...f), k = Math.max(p - g, 1), b = (N) => Xe - Oe - N / (u - 1) * (Xe - 2 * Oe), x = (N) => Oe + (1 - (N - g) / k) * (ht - 2 * Oe), w = t.map((N, C) => `${b(C).toFixed(2)},${x(N.value).toFixed(2)}`).join(" "), y = `M ${b(u - 1).toFixed(2)},${(ht - Oe).toFixed(2)} L ${t.map((N, C) => `${b(C).toFixed(2)},${x(N.value).toFixed(2)}`).join(" L ")} L ${b(0).toFixed(2)},${(ht - Oe).toFixed(2)} Z`, v = Math.round((u - 1) / 2), A = (u > 7 ? [u - 1, v, 0] : [u - 1, u - 1 - Math.round((u - 1) / 3), u - 1 - Math.round(2 * (u - 1) / 3), 0]).filter((N) => N >= 0 && N < u).filter((N, C, P) => P.indexOf(N) === C), S = (N) => {
    const C = l.current;
    if (!C) return;
    const P = C.getBoundingClientRect(), L = 1 - (N - P.left) / P.width, H = Math.min(u - 1, Math.max(0, Math.round(L * (u - 1))));
    h(H);
  }, M = [t[u - 1].label, String(t[u - 1].value), "…", t[0].label, String(t[0].value)].join(d("manage.arrowSr"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": M,
      "data-ds-check": "chart-line",
      ...o,
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: l,
          className: "mds-chart-line-plot",
          onPointerDown: (N) => {
            N.currentTarget.setPointerCapture?.(N.pointerId), S(N.clientX);
          },
          onPointerMove: (N) => {
            m !== null && S(N.clientX);
          },
          onPointerUp: () => h(null),
          onPointerCancel: () => h(null),
          children: [
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${Xe} ${ht}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ e("path", { className: "mds-chart-line-area", d: y }),
              /* @__PURE__ */ e("polyline", { className: "mds-chart-line-stroke", points: w }),
              /* @__PURE__ */ e("circle", { className: "mds-chart-line-dot", cx: b(u - 1), cy: x(f[u - 1]), r: zt }),
              m !== null ? /* @__PURE__ */ e("circle", { className: "mds-chart-line-scrub-dot", cx: b(m), cy: x(f[m]), r: zt }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${b(m) / Xe * 100}%` }, children: /* @__PURE__ */ e(te, { value: f[m], size: "md" }) }) : null,
            /* @__PURE__ */ e("span", { className: "mds-chart-line-labels", children: A.map((N) => /* @__PURE__ */ e(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  N === 0 ? "mds-chart-line-label--start" : "",
                  N === u - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: N === 0 ? { insetInlineStart: "0" } : N === u - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${b(N) / Xe * 100}%` },
                children: t[N].label
              },
              N
            )) })
          ]
        }
      )
    }
  );
}
const eu = ["year", "scrub"], bo = 4;
function tu({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = t.slice(0, bo), m = Math.max(l.reduce((f, u) => f + u.value, 0), 1), h = l.map((f) => `${f.label} ${f.percent}%`).join(d("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-stacked",
      ...o,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-bar", children: l.map((f, u) => /* @__PURE__ */ e(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${u + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(f.value / m * 100).toFixed(2)}%` }
          },
          f.label
        )) }),
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-legend", children: l.map((f) => /* @__PURE__ */ c("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${l.indexOf(f) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-chart-stacked-name mds-type-label", children: f.label }),
          n ? null : /* @__PURE__ */ c("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ e(te, { value: f.value }),
            " · ",
            f.percent,
            "%"
          ] })
        ] }, f.label)) })
      ]
    }
  );
}
const nu = ["idle", "hidden"];
function au({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = T(null), [m, h] = B(null), f = t.flatMap((b) => [b.value, b.previous]), u = Math.max(...f, 1), g = t.length - 1, p = (b) => {
    const x = l.current;
    if (!x) return;
    const w = x.getBoundingClientRect(), y = (b - w.left) / w.width, v = Math.min(t.length - 1, Math.max(0, Math.floor(y * t.length)));
    h(v);
  }, k = t.map((b) => d("manage.compareSlot", {
    label: b.label,
    current: d("chart.thisWeek"),
    value: String(b.value),
    previous: d("chart.lastWeek"),
    prev: String(b.previous)
  })).join(d("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-compare", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": k,
      "data-ds-check": "chart-compare",
      ...o,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: d("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--previous", "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: d("chart.lastWeek") })
          ] })
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            ref: l,
            className: "mds-chart-compare-plot",
            onPointerDown: (b) => {
              b.currentTarget.setPointerCapture?.(b.pointerId), p(b.clientX);
            },
            onPointerMove: (b) => {
              m !== null && p(b.clientX);
            },
            onPointerUp: () => h(null),
            onPointerCancel: () => h(null),
            children: t.map((b, x) => /* @__PURE__ */ c("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ c("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      x === g ? "mds-chart-compare-bar--latest" : "",
                      m === x ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { transform: `scaleY(${(b.value / u).toFixed(3)})` }
                  }
                ),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { transform: `scaleY(${(b.previous / u).toFixed(3)})` }
                  }
                )
              ] }),
              m === x && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ e(te, { value: b.value, size: "md" }) }) : null,
              /* @__PURE__ */ e("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ e("span", { className: "mds-chart-compare-label-text mds-type-caption", children: b.label }) })
            ] }, b.label))
          }
        )
      ]
    }
  );
}
const ru = ["idle", "scrub"], Ke = 96, ko = 0.5, Et = /* @__PURE__ */ new Set();
function su({
  label: t,
  caption: n,
  status: a,
  action: r,
  swipeAction: s,
  mode: i = "compact",
  onPress: o,
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const { isPressed: g, pressProps: p } = E({ onPress: () => o?.(), disabled: !1 }), [k, b] = B(0), [x, w] = B(!1), y = T(() => w(!1));
  q(() => {
    const H = () => w(!1);
    return y.current = H, Et.add(H), () => {
      Et.delete(H);
    };
  }, []);
  const v = T(null), A = T(null), S = T(!1), M = (H) => {
    s && (v.current = H.clientX, A.current = H.clientY, S.current = !1);
  }, N = (H) => {
    if (v.current === null || A.current === null) return;
    const _ = v.current - H.clientX, Z = H.clientY - A.current;
    if (!S.current && Math.abs(_) > 8 && Math.abs(_) >= 1.5 * Math.abs(Z)) {
      S.current = !0;
      try {
        H.currentTarget.setPointerCapture?.(H.pointerId);
      } catch {
      }
    }
    S.current && b(Math.max(0, Math.min(Ke, (x ? Ke : 0) + _)));
  }, C = (H) => {
    if (!S.current) {
      v.current = null;
      return;
    }
    S.current = !1, v.current = null;
    const _ = k >= Ke * ko;
    if (_ && !x)
      for (const Z of Et)
        Z !== y.current && Z();
    w(_), b(0);
  }, P = [t, a?.label, n.map(vo).filter(Boolean).join(" · ")].filter(Boolean).join(d("manage.arrowSr")), L = x ? Ke : k;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      className: ["mds-order-row", g ? "mds-order-row--pressed" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      ...u,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${L}px)` },
            onPointerDown: (H) => {
              M(H), p.onPointerDown(H);
            },
            onPointerMove: (H) => {
              N(H), p.onPointerMove(H);
            },
            onPointerUp: (H) => {
              C(), p.onPointerUp(H);
            },
            onPointerCancel: (H) => {
              C(), p.onPointerCancel(H);
            },
            children: [
              /* @__PURE__ */ c("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ c("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ e("span", { className: "mds-order-row-name mds-type-body-strong", children: t }),
                  a ? /* @__PURE__ */ e(Ne, { tone: a.tone, label: a.label, icon: a.icon }) : null
                ] }),
                /* @__PURE__ */ e("span", { className: "mds-order-row-caption mds-type-caption", children: n.map((H, _) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                  _ > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
                  xo(H, i)
                ] }, _)) })
              ] }),
              r ? (
                /* An ISOLATING wrapper (q1, 2.6 item 5): the action's own
                   press events stop HERE, never reaching the row's pressProps
                   above it — the action never fires the row's onPress. */
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-order-row-action-wrap",
                    onClick: (H) => H.stopPropagation(),
                    onPointerDown: (H) => H.stopPropagation(),
                    onPointerUp: (H) => H.stopPropagation(),
                    onPointerCancel: (H) => H.stopPropagation(),
                    children: /* @__PURE__ */ e(
                      fe,
                      {
                        variant: "secondary",
                        "data-ds-exempt": "",
                        size: "sm",
                        className: "mds-order-row-action",
                        "aria-label": d("manage.actionPair", { action: r.label, name: t }),
                        onPress: r.onPress,
                        children: r.label
                      }
                    )
                  }
                )
              ) : null
            ]
          }
        ),
        s ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-order-row-swipe",
            style: { inlineSize: `${Ke}px` },
            "aria-label": d("manage.actionPair", { action: s.label, name: t }),
            tabIndex: -1,
            onClick: () => s.onPress(),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: s.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: P })
      ]
    }
  );
}
function xo(t, n) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(J, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(te, { value: t.money, size: "md", state: n === "detailed" ? "idle" : void 0 })
  ] });
}
function vo(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const iu = ["now", "tracker", "cancelled"];
function du({
  label: t,
  caption: n,
  amount: a,
  cancelled: r,
  onPress: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...h
}) {
  const { isPressed: f, pressProps: u } = E({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-ledger-row", f ? "mds-ledger-row--pressed" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      ...h,
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ e("span", { className: "mds-ledger-row-title mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e(Ne, { tone: "neutral", label: r.label }) : null
          ] }),
          /* @__PURE__ */ e("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((g, p) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            p > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
            yo(g)
          ] }, p)) })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(
          te,
          {
            value: a.value,
            flow: a.direction === "in" ? "in" : a.direction === "out" ? "out" : void 0,
            disabled: a.muted || r !== void 0
          }
        ) })
      ]
    }
  );
}
function yo(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(J, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(te, { value: t.money })
  ] });
}
const ou = ["active", "cancelled", "reversal"];
function wo(t) {
  return t <= 0 ? d("manage.ageToday") : t === 1 ? d("manage.ageYesterday") : t === 2 ? d("manage.ageTwoDays") : t < 11 ? d("manage.ageDays", { days: String(t) }) : d("manage.ageDaysAcc", { days: String(t) });
}
function No(t) {
  return t <= 0 ? d("manage.ageToday") : t === 1 ? d("manage.ageYesterday") : t === 2 ? d("manage.ageBeforeTwoDays") : t < 11 ? d("manage.ageBeforeDays", { days: String(t) }) : d("manage.ageBeforeDaysAcc", { days: String(t) });
}
function lu({
  label: t,
  caption: n,
  amount: a,
  ageDays: r,
  mode: s = "compact",
  layout: i = "row",
  onPress: o,
  className: l,
  id: m,
  style: h,
  ref: f,
  ...u
}) {
  const { isPressed: g, pressProps: p } = E({ onPress: () => o?.(), disabled: !1 });
  return i === "sentence" ? /* @__PURE__ */ e(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      className: ["mds-balance-row", "mds-balance-row--sentence", g ? "mds-balance-row--pressed" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...u,
      ...p,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        t,
        ": ",
        /* @__PURE__ */ e(te, { value: a }),
        " ",
        r !== void 0 ? No(r) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      className: ["mds-balance-row", g ? "mds-balance-row--pressed" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...u,
      ...p,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-balance-row-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            n,
            n && r !== void 0 ? " · " : "",
            r !== void 0 ? wo(r) : ""
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(te, { value: a, size: s === "detailed" ? "lg" : "md" }) })
      ]
    }
  );
}
const cu = ["row", "sentence", "hidden"];
function mu({
  title: t,
  note: n,
  sentence: a,
  lines: r,
  expandable: s = "none",
  expanded: i,
  onToggle: o,
  onNavigate: l,
  children: m,
  state: h = "idle",
  className: f,
  id: u,
  style: g,
  ref: p,
  ...k
}) {
  const [b, x] = B(!1), w = i ?? b, y = s === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": w,
    "aria-label": [t, a.map(So).join("")].filter(Boolean).join(d("manage.arrowSr")),
    onClick: () => {
      o?.(), x((v) => !v);
    }
  } : s === "navigate" ? {
    role: "link",
    tabIndex: 0,
    "aria-label": t,
    onClick: l
  } : {};
  return /* @__PURE__ */ e(
    "div",
    {
      ref: p,
      id: u,
      style: g,
      className: ["mds-insight-card-wrap", f].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...y,
      ...k,
      children: /* @__PURE__ */ c(
        ue,
        {
          className: [
            "mds-insight-card",
            `mds-insight-card--${s}`,
            s !== "none" ? "mds-surface--pressable" : ""
          ].filter(Boolean).join(" "),
          children: [
            /* @__PURE__ */ c("span", { className: "mds-insight-card-head", children: [
              /* @__PURE__ */ e("span", { className: "mds-insight-card-title mds-type-label", children: t }),
              s === "inline" ? /* @__PURE__ */ e(
                "span",
                {
                  className: ["mds-insight-card-indicator", w ? "mds-insight-card-indicator--open" : ""].filter(Boolean).join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(At, { size: 20 })
                }
              ) : s === "navigate" ? /* @__PURE__ */ e("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ e(Ue, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ e("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ e("span", { className: "mds-insight-card-sentence mds-type-title-card", children: h === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ e($, { variant: "body" }),
              /* @__PURE__ */ e($, { variant: "caption" })
            ] }) : a.map((v, A) => /* @__PURE__ */ e("span", { children: Mn(v) }, A)) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-insight-card-lines", children: r.map((v, A) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${v.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              v.tone === "waiting" && v.icon ? /* @__PURE__ */ e("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: v.icon }) : null,
              v.parts.map((S, M) => /* @__PURE__ */ e("span", { children: typeof S == "string" ? S : Mn(S) }, M))
            ] }, A)) }) : null,
            s === "inline" && w ? /* @__PURE__ */ e("span", { className: "mds-insight-card-content", children: m }) : null
          ]
        }
      )
    }
  );
}
function Mn(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(J, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(te, { value: t.money })
  ] });
}
function So(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const uu = ["plain", "expandable", "loading"];
function hu({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  return n === "loading" ? /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-statement", "mds-statement--loading", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: /* @__PURE__ */ e(ue, { children: /* @__PURE__ */ c("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "body" }),
        /* @__PURE__ */ e($, { variant: "body" })
      ] }) })
    }
  ) : n === "empty" ? /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-statement", "mds-statement--empty", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: /* @__PURE__ */ e("span", { className: "mds-statement-empty mds-type-body", children: d("manage.emptyPeriod") })
    }
  ) : /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-statement", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...o,
      children: t.map((l, m) => /* @__PURE__ */ e("div", { className: "mds-statement-section", role: "table", "aria-label": l.title, children: /* @__PURE__ */ c(ue, { children: [
        l.title ? /* @__PURE__ */ e("span", { className: "mds-statement-title mds-type-title-card", children: l.title }) : null,
        l.rows.map((h, f) => /* @__PURE__ */ e(Ao, { row: h }, f))
      ] }) }, m))
    }
  );
}
function Ao({ row: t }) {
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
              n ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("manage.srTotal") }) : null,
              t.label
            ]
          }
        ),
        /* @__PURE__ */ e("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: t.amount?.unknown ? /* @__PURE__ */ e("span", { className: "mds-statement-unknown mds-type-caption", children: d("manage.unknownBalance") }) : /* @__PURE__ */ e(te, { value: t.amount?.value ?? 0 }) })
      ]
    }
  );
}
const pu = ["income", "loading", "empty"];
function Po(t) {
  if (t.key !== "ArrowLeft" && t.key !== "ArrowRight") return;
  const n = t.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((o) => !o.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), s = t.key === "ArrowLeft" ? 1 : -1;
  a[(r + s + a.length) % a.length]?.focus(), t.preventDefault();
}
function Bo({ item: t, onPress: n }) {
  const { pressProps: a } = E({ disabled: t.disabled });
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
function Mo({ item: t, onPress: n }) {
  const { pressProps: a } = E({ disabled: t.disabled });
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
function fu({
  items: t,
  layout: n = "row",
  label: a,
  onPress: r,
  className: s,
  id: i,
  style: o,
  ref: l
}) {
  const m = T(null);
  if (!t || t.length === 0)
    return null;
  const h = a ?? d("s.quick_actions");
  return n === "list" ? /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: ["mds-quick-actions-list", s].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e(ue, { label: h, children: /* @__PURE__ */ e("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": h, children: t.map((f) => /* @__PURE__ */ e(Mo, { item: f, onPress: r }, f.value)) }) })
    }
  ) : /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: ["mds-quick-actions", s].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e(
        "div",
        {
          ref: m,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": h,
          "aria-orientation": "horizontal",
          onKeyDown: Po,
          children: /* @__PURE__ */ e("div", { className: "mds-quick-actions-chips", children: t.map((f) => /* @__PURE__ */ e(Bo, { item: f, onPress: r }, f.value)) })
        }
      )
    }
  );
}
function Co({
  item: t,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: s } = E({ disabled: a });
  return /* @__PURE__ */ c(
    "button",
    {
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
      ...s,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Le, { size: 14, weight: "bold" }) }),
        t.icon ? /* @__PURE__ */ e("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: t.icon }) : null,
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-label", children: t.label })
      ]
    }
  );
}
function gu({
  label: t,
  items: n,
  value: a = null,
  onChange: r,
  disabled: s = !1,
  error: i,
  className: o,
  id: l,
  style: m,
  ref: h
}) {
  const f = T(null), u = (g) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(g.key)) return;
    const k = Array.from(
      (f.current ?? g.currentTarget).querySelectorAll(
        ".mds-choice-cell"
      )
    ).filter((y) => !y.disabled);
    if (k.length === 0) return;
    const b = k.indexOf(document.activeElement), x = g.key === "ArrowLeft" || g.key === "ArrowDown" ? 1 : -1;
    k[(b + x + k.length) % k.length]?.focus(), g.preventDefault();
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: ["mds-choice-grid", o].filter(Boolean).join(" "),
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
              Co,
              {
                item: g,
                selected: a === g.value,
                disabled: s || g.disabled === !0,
                onSelect: r
              },
              g.value
            )) })
          }
        ),
        i ? /* @__PURE__ */ c("div", { className: "mds-choice-grid-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(_e, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null
      ]
    }
  );
}
function jo(t) {
  return t.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function fa(t, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let i = 0; i < t.length; i++) {
    const o = t[i];
    if (/[\u064B-\u0650\u0670]/.test(o)) continue;
    const l = o.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const m of l)
      r += m, a.push(i);
  }
  const s = r.indexOf(jo(n));
  return s >= 0 ? a[s] ?? -1 : -1;
}
function To({
  suggestion: t,
  query: n,
  active: a,
  onPick: r,
  onHover: s
}) {
  const i = fa(t.value, n);
  let o = t.value;
  return i > 0 ? o = /* @__PURE__ */ c(J, { children: [
    /* @__PURE__ */ e("span", { children: t.value.slice(0, i) }),
    /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value.slice(i) })
  ] }) : i === 0 && (o = /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value })), /* @__PURE__ */ c(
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
      onMouseEnter: s,
      onClick: r,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-name-field-row-value mds-type-body", children: o }),
        t.caption ? /* @__PURE__ */ e("span", { className: "mds-name-field-row-caption", children: t.caption }) : null
      ]
    }
  );
}
const Ho = 5;
function bu({
  label: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: s,
  suggestions: i = [],
  onSelect: o,
  className: l,
  id: m,
  style: h,
  ref: f
}) {
  const u = Fe(), g = T(null), [p, k] = B(!1), [b, x] = B(0), [w, y] = B(!1), v = p && !s && !r && !w, S = (n ? i.filter((P) => fa(P.value, n) >= 0) : i).slice(0, Ho), M = v && S.length > 0, N = (P) => {
    a(P.value), o?.(P.value), y(!0), g.current?.focus();
  }, C = (P) => {
    M && (P.key === "ArrowDown" || P.key === "ArrowLeft" ? (x((L) => (L + 1) % S.length), P.preventDefault()) : P.key === "ArrowUp" || P.key === "ArrowRight" ? (x((L) => (L - 1 + S.length) % S.length), P.preventDefault()) : P.key === "Enter" && (N(S[b] ?? S[0]), P.preventDefault()));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: m,
      style: h,
      className: [
        "mds-name-field",
        s ? "mds-name-field--error" : "",
        l ?? ""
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
            "aria-expanded": M,
            "aria-controls": M ? u : void 0,
            "aria-autocomplete": "list",
            "aria-label": t,
            "aria-invalid": s ? !0 : void 0,
            onChange: (P) => {
              a(P.target.value), x(0), y(!1);
            },
            onFocus: () => k(!0),
            onBlur: () => k(!1),
            onKeyDown: C
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-name-field-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(_e, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        M ? /* @__PURE__ */ c("div", { className: "mds-name-field-list", id: u, role: "listbox", "aria-label": t, children: [
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: d("sr.suggestions", { n: S.length }) }),
          S.map((P, L) => /* @__PURE__ */ e(
            To,
            {
              suggestion: P,
              query: n,
              active: L === b,
              onPick: () => N(P),
              onHover: () => x(L)
            },
            P.value
          ))
        ] }) : null
      ]
    }
  );
}
function Cn(t) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!n) return;
  const [, a, r, s] = n, i = Number.parseInt(a, 10), o = Number.parseInt(r, 10), l = Number.parseInt(s, 10);
  if (!(!Number.isFinite(i) || !Number.isFinite(o) || !Number.isFinite(l)))
    return { year: i, month: o, day: l };
}
function ku({
  value: t,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: s = !1,
  error: i,
  className: o,
  id: l,
  style: m,
  ref: h
}) {
  const [f, u] = B(!1);
  if (r)
    return null;
  const g = t === n, p = Cn(t), k = g ? d("t.date_today") : d("t.date_value", { date: p ? oe(p) : t }), b = p ? oe(p) : t, x = (() => {
    const v = Cn(n);
    return v ? oe(v) : n;
  })(), w = p ? d(`sr.month.${p.month}`) : "", y = p ? `${p.day} ${w} ${p.year}` : t;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: l,
      style: m,
      className: [
        "mds-date-line",
        i ? "mds-date-line--error" : "",
        o ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", s ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": f,
            "aria-label": [k, y].filter(Boolean).join(d("sr.listSeparator")),
            disabled: s,
            onClick: () => !s && u((v) => !v),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Kt, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ e("span", { className: "mds-date-line-text", children: k }),
              /* @__PURE__ */ e(
                "span",
                {
                  className: ["mds-date-line-chevron", f ? "mds-date-line-chevron--open" : ""].join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(Pt, { size: 20, weight: "bold" })
                }
              )
            ]
          }
        ),
        i ? /* @__PURE__ */ c("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(_e, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        f ? /* @__PURE__ */ e("div", { className: "mds-date-line-grid", children: /* @__PURE__ */ e(
          ta,
          {
            mode: "single",
            month: p ? `${String(p.month).padStart(2, "0")}/${p.year}` : `${t.slice(5, 7)}/${t.slice(0, 4)}`,
            value: b,
            max: x,
            onChange: (v) => {
              typeof v == "string" && (a?.(v), u(!1));
            }
          }
        ) }) : null
      ]
    }
  );
}
function pt(t) {
  t.stopPropagation();
}
function xu({
  label: t,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: s,
  onEdit: i,
  locked: o = !1,
  onLockedPress: l,
  error: m,
  className: h,
  id: f,
  style: u,
  ref: g
}) {
  const { pressProps: p } = E({
    disabled: o ? !l : !i,
    onPress: o ? l : i
  }), k = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: g,
      id: f,
      style: u,
      className: [
        "mds-line-item-row",
        o ? "mds-line-item-row--locked" : "",
        h ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c("div", { className: "mds-line-item-row-main", ...p, children: [
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ e("span", { className: "mds-line-item-row-label", children: t }),
            !o && i ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-edit", onPointerDown: pt, onClick: pt, children: /* @__PURE__ */ e(
              le,
              {
                label: [d("manage.aEdit"), t].filter(Boolean).join(d("sr.listSeparator")),
                onPress: i,
                density: "large",
                children: /* @__PURE__ */ e(Sr, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line2", children: [
            o ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [t, `${d("lineItem.quantity")} ${k}`, d("sr.read_only")].filter(Boolean).join(d("sr.listSeparator")) }) : /* @__PURE__ */ c("span", { className: "mds-line-item-row-editor", onPointerDown: pt, onClick: pt, children: [
              /* @__PURE__ */ e(
                Xn,
                {
                  label: d("lineItem.quantity"),
                  value: n,
                  onChange: a
                }
              ),
              r ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-unit", children: r }) : null
            ] }),
            s && !o ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-caption", children: s }) : null
          ] })
        ] }),
        m ? /* @__PURE__ */ c("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(_e, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: m })
        ] }) : null
      ]
    }
  );
}
function vu({
  label: t,
  caption: n,
  amount: a,
  choices: r,
  value: s = null,
  resultLabel: i,
  onChoose: o,
  onReopen: l,
  saveState: m = "idle",
  className: h,
  id: f,
  style: u,
  ref: g
}) {
  const { pressProps: p } = E({}), k = s !== null, b = m === "sending";
  return /* @__PURE__ */ e(
    "div",
    {
      ref: g,
      id: f,
      style: u,
      className: ["mds-review-card", h ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e("div", { className: "mds-surface mds-review-card-surface", role: "group", "aria-label": t, children: k ? /* @__PURE__ */ c(
        "div",
        {
          className: [
            "mds-review-card-collapsed",
            l ? "mds-review-card-collapsed--pressable" : ""
          ].join(" "),
          role: l ? "button" : void 0,
          "aria-label": [t, i].filter(Boolean).join(d("sr.listSeparator")),
          "aria-disabled": !l || void 0,
          ...l ? p : {},
          onClick: l,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-label", children: t }),
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-result", children: i }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [t, i].filter(Boolean).join(d("sr.listSeparator")) })
          ]
        }
      ) : /* @__PURE__ */ c(J, { children: [
        /* @__PURE__ */ c("div", { className: "mds-review-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-review-card-title", children: t }),
          a ? /* @__PURE__ */ e(te, { value: a.value, className: "mds-review-card-amount" }) : null
        ] }),
        n ? /* @__PURE__ */ e("div", { className: "mds-review-card-caption", children: n }) : null,
        /* @__PURE__ */ e("div", { className: "mds-review-card-buttons", role: "group", children: r.map((x) => {
          const w = b && x.value === s;
          return /* @__PURE__ */ e(
            fe,
            {
              variant: "secondary",
              size: "sm",
              "data-ds-exempt": "",
              className: "mds-review-card-button",
              loading: w || void 0,
              disabled: b || void 0,
              onPress: b ? void 0 : () => o?.(x.value),
              children: x.label
            },
            x.value
          );
        }) }),
        m === "failed" ? /* @__PURE__ */ c("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(_e, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: d("manage.failedSave") })
        ] }) : null
      ] }) })
    }
  );
}
export {
  $e as ActionBar,
  ec as ActionBarStates,
  Zc as ActivityLog,
  Ic as ActivityLogStates,
  qm as AgendaList,
  zm as AgendaListStates,
  Yn as AmountField,
  zl as AmountFieldStates,
  di as AmountKeypad,
  Wl as AmountKeypadStates,
  Ln as AmountVisibilityProvider,
  ei as AmountVisibilityToggle,
  _l as AmountVisibilityToggleStates,
  Ja as AmountsHiddenIcon,
  Ka as AmountsShownIcon,
  gl as AppointmentIcon,
  po as AskAboutThis,
  W0 as AskAboutThisStates,
  D0 as AskAnswer,
  V0 as AskAnswerStates,
  cm as AskButton,
  mm as AskButtonStates,
  E0 as AskComputedResult,
  F0 as AskComputedResultStates,
  uo as AskContextChip,
  H0 as AskContextChipStates,
  q0 as AskLimit,
  z0 as AskLimitStates,
  R0 as AskNavResult,
  O0 as AskNavResultStates,
  $0 as AskPanel,
  L0 as AskPanelStates,
  St as AskSymbolIcon,
  ho as AskThinking,
  _0 as AskThinkingStates,
  Z0 as AskUserMessage,
  I0 as AskUserMessageStates,
  At as BackIcon,
  ls as BackspaceIcon,
  lu as BalanceRow,
  cu as BalanceRowStates,
  fe as Button,
  Xl as ButtonStates,
  Kt as CalendarIcon,
  Qt as CameraIcon,
  il as CatAdsIcon,
  ol as CatEquipmentIcon,
  al as CatGasIcon,
  tl as CatMaterialsIcon,
  ll as CatOtherIcon,
  rl as CatRentIcon,
  dl as CatToolsIcon,
  sl as CatTransportIcon,
  nl as CatUtilitiesIcon,
  G0 as ChartBars,
  X0 as ChartBarsStates,
  U0 as ChartCard,
  Y0 as ChartCardStates,
  au as ChartCompare,
  ru as ChartCompareStates,
  yl as ChartIcon,
  J0 as ChartLine,
  eu as ChartLineStates,
  K0 as ChartRanked,
  Q0 as ChartRankedStates,
  tu as ChartStacked,
  nu as ChartStackedStates,
  Dl as Checkbox,
  Vl as CheckboxStates,
  gu as ChoiceGrid,
  tt as ClearIcon,
  Bt as ClockIcon,
  Gt as CloseIcon,
  tn as ConfirmSheet,
  xc as ConfirmSheetStates,
  ao as ContactBar,
  n0 as ContactBarStates,
  gm as ContextBar,
  bm as ContextBarStates,
  Ml as CopyIcon,
  zn as DangerIcon,
  Hc as DataTable,
  $c as DataTableStates,
  ku as DateLine,
  ac as DatePicker,
  rc as DatePickerStates,
  sc as DateQuickChips,
  ic as DateQuickChipsStates,
  Rm as DayTimeline,
  Om as DayTimelineStates,
  Lm as DebtCard,
  Zm as DebtCardStates,
  hl as DebtIcon,
  Im as DebtSummary,
  _m as DebtSummaryStates,
  P0 as DecisionCard,
  B0 as DecisionCardStates,
  Gm as DeliveryRequestCard,
  Xm as DeliveryRequestCardStates,
  ul as DeltaDownIcon,
  ml as DeltaUpIcon,
  Do as DensityProvider,
  Sd as Disclosure,
  Lc as DisclosureStates,
  Lr as DraftIcon,
  M0 as DriverApprovalCard,
  C0 as DriverApprovalCardStates,
  o0 as DriverApprovalStatus,
  l0 as DriverApprovalStatusStates,
  i0 as DriverJobCard,
  d0 as DriverJobCardStates,
  lc as DurationPicker,
  cc as DurationPickerStates,
  Sr as EditIcon,
  rt as EmptyState,
  mc as EmptyStateStates,
  Fr as EntityApprovedIcon,
  ce as EntityMark,
  uc as EntityMarkStates,
  Or as EntityPendingIcon,
  Hd as ErrorState,
  Fc as ErrorStatesStates,
  a0 as EvidenceSlot,
  r0 as EvidenceSlotStates,
  Pt as ExpandIcon,
  Pl as FavoriteIcon,
  _e as FieldErrorIcon,
  wl as FileIcon,
  ma as FilterChips,
  Qc as FilterChipsStates,
  Ue as ForwardIcon,
  Yr as FundBankIcon,
  Tm as FundCard,
  Hm as FundCardStates,
  Wr as FundCashIcon,
  bc as FundPicker,
  kc as FundPickerStates,
  Xr as FundWalletIcon,
  u0 as Gallery,
  h0 as GalleryStates,
  ca as GoogleSignInSlot,
  zc as GoogleSignInSlotStates,
  Xc as GuestShell,
  Kc as GuestShellStates,
  $l as HelpIcon,
  nm as HeroSurface,
  am as HeroSurfaceStates,
  le as IconButton,
  Gl as IconButtonStates,
  On as InfoIcon,
  la as InlineBanner,
  Ec as InlineBannerStates,
  mu as InsightCard,
  uu as InsightCardStates,
  e0 as IssueProposalCard,
  t0 as IssueProposalCardStates,
  ns as JobFailedIcon,
  to as JobTrack,
  Jm as JobTrackStates,
  jc as KeyValueList,
  Tc as KeyValueListStates,
  Ta as LONG_PRESS_MS,
  Eo as LayersProvider,
  du as LedgerRow,
  ou as LedgerRowStates,
  xu as LineItemRow,
  Fs as LinkIcon,
  Dc as LinkedObjects,
  Vc as LinkedObjectsStates,
  c0 as ListingCard,
  m0 as ListingCardStates,
  v0 as ListingEditor,
  y0 as ListingEditorStates,
  w0 as ListingStatusBadge,
  N0 as ListingStatusBadgeStates,
  An as LocationSlot,
  s0 as LocationSlotStates,
  Wc as LockedDetails,
  Uc as LockedDetailsStates,
  ft as LockedIcon,
  js as MapPinIcon,
  Rd as Metric,
  Od as MetricSmall,
  dm as MetricSmallStates,
  im as MetricStates,
  Wn as MicIcon,
  us as MinusIcon,
  te as Money,
  Il as MoneyStates,
  ta as MonthGrid,
  Jl as MonthGridStates,
  aa as MonthSheet,
  qn as MoreIcon,
  ws as MovementInIcon,
  Ss as MovementOutIcon,
  Bm as MovementRow,
  Mm as MovementRowStates,
  Ul as MovementTypeControl,
  Yl as MovementTypeControlStates,
  bu as NameField,
  Wa as NavDeliveryIcon,
  Yo as NavFinanceIcon,
  Xo as NavMarketIcon,
  Go as NavOrdersIcon,
  Uo as NavTodayIcon,
  Nl as NoteIcon,
  Yc as NotificationCenter,
  Gc as NotificationCenterStates,
  um as NotificationsButton,
  hm as NotificationsButtonStates,
  Ga as NotificationsIcon,
  rm as ObjectCard,
  sm as ObjectCardStates,
  Ie as ObjectRow,
  hc as ObjectRowStates,
  Oc as ObjectSheet,
  qc as ObjectSheetStates,
  Rn as OfflineIcon,
  Qo as OpCollectPayIcon,
  Jo as OpExpenseIcon,
  el as OpOwnerIcon,
  Ko as OpSaleIcon,
  Dm as OrderCard,
  Vm as OrderCardStates,
  fl as OrderIcon,
  su as OrderRow,
  iu as OrderRowStates,
  ym as PageHeader,
  wm as PageHeaderStates,
  fc as PartyPicker,
  gc as PartyPickerStates,
  Al as PauseIcon,
  Ud as PaymentProgress,
  $m as PaymentProgressStates,
  Ai as PeriodSwitcher,
  nc as PeriodSwitcherStates,
  $d as PermissionNotice,
  Rc as PermissionNoticeStates,
  Ps as PhoneIcon,
  yc as PhotoUploader,
  wc as PhotoUploaderStates,
  gt as PlusIcon,
  Mc as PriceTierBuilder,
  Cc as PriceTierBuilderStates,
  bl as PriceTierIcon,
  p0 as PriceTierTable,
  f0 as PriceTierTableStates,
  pm as ProjectSwitcher,
  fm as ProjectSwitcherStates,
  Xn as QuantityStepper,
  Ql as QuantityStepperStates,
  fu as QuickActions,
  Km as QuoteCard,
  Qm as QuoteCardStates,
  pl as QuoteIcon,
  Zl as RTL_FLIP_ICONS,
  El as Radio,
  Fl as RadioStates,
  Bl as RatingIcon,
  xl as ReportIcon,
  j0 as ReportItem,
  T0 as ReportItemStates,
  k0 as ReportSheet,
  x0 as ReportSheetStates,
  Fn as RetryIcon,
  vu as ReviewCard,
  kl as ReviewIcon,
  S0 as ReviewQueueItem,
  A0 as ReviewQueueItemStates,
  Cl as RouteIcon,
  Nm as SaveState,
  Sm as SaveStateStates,
  Un as SearchField,
  Ol as SearchFieldStates,
  ir as SearchIcon,
  oa as Section,
  _c as SectionStates,
  Ct as SegmentedControl,
  tc as SegmentedControlStates,
  Le as SelectedIcon,
  Hs as SendIcon,
  Hl as SettingsAccountIcon,
  Tl as SettingsAppIcon,
  jl as SettingsProjectIcon,
  ie as Sheet,
  Kl as SheetStates,
  om as SidePanel,
  lm as SidePanelStates,
  Ll as SignOutIcon,
  $ as Skeleton,
  pc as SkeletonStates,
  Sc as SlideToConfirm,
  Ac as SlideToConfirmStates,
  Sl as SlidersIcon,
  Wm as SlotPicker,
  Um as SlotPickerStates,
  hu as Statement,
  pu as StatementStates,
  Ne as StatusBadge,
  vc as StatusBadgeStates,
  cl as StatusScheduledIcon,
  Jd as StatusTrack,
  Ym as StatusTrackStates,
  ks as StopIcon,
  g0 as SupplierHeader,
  b0 as SupplierHeaderStates,
  ue as Surface,
  Pc as SurfaceStates,
  xm as TabBar,
  vm as TabBarStates,
  km as TabBarTab,
  vl as TableIcon,
  nt as TextArea,
  ql as TextAreaStates,
  et as TextField,
  Bc as TextFieldStates,
  em as Tile,
  tm as TileStates,
  dc as TimePicker,
  oc as TimePickerStates,
  Am as Toast,
  Pm as ToastStates,
  ti as Toggle,
  Rl as ToggleStates,
  En as ToneDoneIcon,
  Hr as ToneInfoIcon,
  Xt as ToneProblemIcon,
  Cr as ToneWaitingIcon,
  Qr as TransferIcon,
  Cm as TransferRow,
  jm as TransferRowStates,
  vs as TrashIcon,
  md as VoiceInput,
  Nc as VoiceInputStates,
  Em as WeekStrip,
  Fm as WeekStripStates,
  vt as Well,
  Jc as WellStates,
  Ms as WhatsappIcon,
  Is as ZoomInIcon,
  Ds as ZoomOutIcon,
  wo as ageWords,
  ya as ar,
  va as arBase,
  gi as currentPeriod,
  je as dateKey,
  en as daysInMonth,
  ve as epochDays,
  oe as formatDateParts,
  qt as formatDuration,
  Wo as formatManageAge,
  an as formatManageDate,
  qo as formatManageMoney,
  zo as formatManagePeriod,
  we as formatMoney,
  Jn as formatPeriod,
  Pa as formatTime12,
  ra as formatTimeValue,
  Ve as fromEpochDays,
  ae as getMoneyTexts,
  We as getToken,
  bi as isSamePeriod,
  Oo as manageAgeText,
  fi as monthEndOf,
  Qn as monthStartOf,
  si as normalizeAmount,
  Mt as normalizePeriod,
  Pn as offersCountWord,
  _o as overriddenText,
  Zo as overrideTexts,
  He as parseDateParts,
  bt as periodEnd,
  Ut as pluralAr,
  Hn as pluralNouns,
  Io as resetTextOverrides,
  at as startOfToday,
  dn as stepPeriod,
  d as t,
  no as toInternational,
  Ae as tokens,
  Te as useAmountVisibility,
  Vo as useCountUp,
  In as useDensity,
  Ro as useOpenSheetCount,
  Dn as usePendingDelay,
  E as usePress,
  Fo as useSheetLayer,
  La as useVisualViewport,
  Kn as weekStartOf
};
