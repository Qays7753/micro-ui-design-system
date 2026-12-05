import { jsx as e, jsxs as c, Fragment as z } from "react/jsx-runtime";
import { useMemo as De, useContext as Ht, createContext as pn, useState as j, useRef as $, useCallback as le, useEffect as O, useReducer as Jn, useId as Ce, useLayoutEffect as $e, isValidElement as fn, Fragment as gn, Children as ea } from "react";
const he = {
  color: {
    canvas: "#E8ECEF",
    surface: "#FFFFFF",
    "surface-edge": "#D5DCE0",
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
    "hero-sparkline": "brand-signal",
    "voice-wave": "brand-signal",
    placeholder: "text-secondary",
    "theme-color": "canvas",
    "money-in": "status-done-fg"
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
    "choice-cell": 72,
    "choice-grid-2col-max": 279,
    segmented: 48,
    "segment-min-width": 72,
    "context-bar": 56,
    "tab-bar": 64,
    "row-with-mark": 72,
    "row-plain": 56,
    "dot-signal": 6,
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
    "row-min-width": 288,
    "row-trailing-max-ratio": 0.5,
    "tile-min-width": 158,
    "tile-max-width": 354,
    "textfield-min-width": 160,
    "switcher-min-width": 120,
    "tab-item-max-width": 120,
    "entity-badge": 18,
    "entity-badge-overlap": 4,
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
function Oe(t) {
  let n = he;
  for (const a of t.split("."))
    n = n[a];
  return n;
}
const ta = {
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
}, na = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, aa = {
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
}, ra = { ...aa, ...ta };
let ct = {};
function ul(t) {
  ct = { ...t };
}
function hl() {
  ct = {};
}
function pl(t) {
  return ct[t];
}
function d(t, n) {
  let a = ct[t] ?? ra[t].text;
  if (n)
    for (const [r, s] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(s));
  return a;
}
const bn = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function Q() {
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
const sa = new Intl.PluralRules("ar");
function Tt(t, n) {
  switch (sa.select(t)) {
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
const ia = "ص", da = "م";
function Ot(t) {
  return `${t < 10 ? "0" : ""}${t}`;
}
function la(t) {
  return t instanceof Date ? { h: t.getHours(), m: t.getMinutes() } : t;
}
function oa(t) {
  const { h: n, m: a } = la(t), r = n < 12 ? ia : da, s = n % 12 === 0 ? 12 : n % 12;
  return `${Ot(s)}:${Ot(a)} ${r}`;
}
const xt = "−", ca = "+", Fe = 3;
function ma(t) {
  const n = String(t).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), l = s.replace(/[^0-9]/g, "") || "0", o = (i + "000").slice(0, Fe), m = BigInt(l) * 10n ** BigInt(Fe) + BigInt(o || "0");
  return { negative: a, fils: m };
}
function ua(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function ha(t, n = "compact") {
  const a = 10n ** BigInt(Fe), r = t / a, s = t % a;
  return {
    int: ua(r.toString()),
    // detailed: 3 decimals ALWAYS («1,250.000» — spec §3.1 ن-خ12);
    // compact (default): only when non-zero (the brief's own rule).
    frac: n === "detailed" || s !== 0n ? `.${s.toString().padStart(Fe, "0")}` : ""
  };
}
function Ze(t, n) {
  const a = 10n ** BigInt(Fe), r = t / a, s = t % a;
  let i = `${r.toString()} ${n.dinar}`;
  return s !== 0n && (i += ` ${n.and}${s.toString()} ${n.fils}`), i;
}
function oe(t, n) {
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
  const { negative: s, fils: i } = ma(t), l = ha(i, n.mode), o = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = o ? "" : n.flow === "in" ? ca : n.flow === "out" ? xt : n.flow === "transfer" ? "" : s ? xt : "", h = `${m}${l.int}${l.frac}`, p = o ? `${o} ${h} ${a.unit}` : `${h} ${a.unit}`;
  let u;
  return o ? u = `${o} ${Ze(i, a)}` : n.flow === "in" ? u = `${a.inWord} ${Ze(i, a)}` : n.flow === "out" ? u = `${a.outWord} ${Ze(i, a)}` : m === xt ? u = `${a.minus} ${Ze(i, a)}` : u = Ze(i, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: l.int,
    frac: l.frac,
    unit: a.unit,
    debtWord: o,
    display: p,
    aria: u
  };
}
const kn = pn({ hidden: !1 });
function xn({ children: t, hidden: n = !1 }) {
  const a = De(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ e(kn.Provider, { value: a, children: t });
}
function xe() {
  const { hidden: t } = Ht(kn);
  return { hidden: t, visible: !t };
}
const pa = 500, fa = Oe("motion.press-cancel-px");
function Z(t = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = t, [s, i] = j(!1), l = $(null), o = $(null), m = $(!1), h = le(() => {
    o.current !== null && (clearTimeout(o.current), o.current = null);
  }, []), p = le(() => {
    h(), l.current = null, m.current = !1, i(!1);
  }, [h]), u = le(
    (k) => {
      if (!r && !(k.pointerType === "mouse" && k.button !== 0)) {
        if (typeof k.currentTarget.setPointerCapture == "function")
          try {
            k.currentTarget.setPointerCapture(k.pointerId);
          } catch {
          }
        l.current = { x: k.clientX, y: k.clientY }, m.current = !1, i(!0), a && (o.current = setTimeout(() => {
          m.current = !0, a();
        }, pa));
      }
    },
    [r, a]
  ), g = le(
    (k) => {
      if (!s || l.current === null) return;
      const b = k.clientX - l.current.x, x = k.clientY - l.current.y;
      Math.hypot(b, x) > fa && p();
    },
    [s, p]
  ), f = le(
    (k) => {
      if (!s) return;
      const b = m.current;
      p(), !b && !r && n?.();
    },
    [s, r, n, p]
  );
  return {
    isPressed: s,
    pressProps: {
      onPointerDown: u,
      onPointerMove: g,
      onPointerUp: f,
      onPointerCancel: p
    }
  };
}
const ga = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : vn(window.visualViewport);
function vn(t) {
  const n = t.height, a = t.offsetTop, r = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: t.scale, keyboardHeight: r };
}
function ba() {
  const [t, n] = j(ga);
  return O(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(vn(a));
    return r(), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), t;
}
function yn(t) {
  const [n, a] = j(!1);
  return O(() => {
    if (!t) return;
    const r = window.setTimeout(() => a(!0), he.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [t]), t && n;
}
function ka(t) {
  return 1 - Math.pow(1 - t, 3);
}
function xa() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function fl(t, n, a) {
  const [r, s] = j(() => a ? t : n), i = $(0), l = xa();
  return O(() => {
    if (l || !a || t === n) {
      const u = requestAnimationFrame(() => s(n));
      return () => cancelAnimationFrame(u);
    }
    const m = performance.now(), h = he.motion.count.ms, p = (u) => {
      const g = Math.min(1, (u - m) / h);
      s(t + (n - t) * ka(g)), g < 1 && (i.current = requestAnimationFrame(p));
    };
    return i.current = requestAnimationFrame(p), () => cancelAnimationFrame(i.current);
  }, [a, t, n, l]), O(() => () => cancelAnimationFrame(i.current), []), a && !l && t !== n && r !== n ? r : n;
}
const $t = pn({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function va(t, n) {
  switch (n.type) {
    case "register":
      return t.includes(n.id) ? t : [...t, n.id];
    case "unregister":
      return t.includes(n.id) ? t.filter((a) => a !== n.id) : t;
    default:
      return t;
  }
}
function gl({ children: t }) {
  const [n, a] = Jn(va, []), r = le((l) => a({ type: "register", id: l }), []), s = le((l) => a({ type: "unregister", id: l }), []), i = De(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: s }),
    [n, r, s]
  );
  return /* @__PURE__ */ e($t.Provider, { value: i, children: t });
}
function bl() {
  const { sheetIds: t, registerSheet: n, unregisterSheet: a } = Ht($t), r = Ce();
  $e(() => (n(r), () => a(r)), [r, n, a]);
  const s = t.indexOf(r) + 1 || t.length + 1, i = Math.min(s, 2), l = s === t.length;
  return {
    level: i,
    overLimit: s > 2,
    sheetZ: i === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: i === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: l
  };
}
function kl() {
  const { sheetIds: t } = Ht($t);
  return t.length;
}
function xl(t) {
  return d(t.key, t.vars);
}
const Nn = "−", ya = "–";
function Na(t) {
  const n = String(t).trim(), a = n.startsWith("-") || n.startsWith(Nn), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), l = s.replace(/[^0-9]/g, "") || "0", o = (i + "000").slice(0, 3), m = BigInt(l) * 10n ** 3n + BigInt(o || "0");
  return { negative: a, thousandths: m };
}
function wa(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function vl(t, n = "compact") {
  const { negative: a, thousandths: r } = Na(t), s = r / 1000n, i = r % 1000n, l = wa(s.toString());
  let o;
  return n === "detailed" ? o = `.${i.toString().padStart(3, "0")}` : o = i === 0n ? "" : `.${i.toString().padStart(3, "0")}`, `${a ? Nn : ""}${l}${o}`;
}
function Pt(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.trim());
  if (!n) return;
  const a = Number(n[1]), r = Number(n[2]), s = Number(n[3]);
  if (!(r < 1 || r > 12 || s < 1 || s > 31))
    return { year: a, month: r, day: s };
}
const Bt = (t) => t < 10 ? `0${t}` : String(t);
function qt(t) {
  const n = Pt(t);
  return n ? `${Bt(n.day)}/${Bt(n.month)}/${n.year}` : t;
}
function yl(t) {
  const n = qt(t.start);
  switch (t.kind) {
    case "day":
      return n;
    case "week":
      return `${n} ${ya} ${qt(t.end ?? t.start)}`;
    case "month": {
      const a = Pt(t.start);
      return a ? `${Bt(a.month)}/${a.year}` : n;
    }
    case "year": {
      const a = Pt(t.start);
      return a ? String(a.year) : n;
    }
  }
}
function Nl(t) {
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
const Sa = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ e("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ e("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function mt({ size: t = 28, className: n, ...a }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: Sa
    }
  );
}
const Aa = {
  regular: /* @__PURE__ */ e("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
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
      children: Aa[n]
    }
  );
}
const Pa = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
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
      children: Pa[n]
    }
  );
}
const Ba = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function Al({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ba[n]
    }
  );
}
const Ma = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function ja({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Ma[n]
    }
  );
}
const Ca = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function Pl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ca[n]
    }
  );
}
const Ha = {
  regular: /* @__PURE__ */ e("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Ta({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ha[n]
    }
  );
}
const $a = {
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function La({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: $a[n]
    }
  );
}
const Za = {
  regular: /* @__PURE__ */ e("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Ia({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Za[n]
    }
  );
}
const _a = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function ut({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: _a[n]
    }
  );
}
const Va = {
  bold: /* @__PURE__ */ e("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Va[n]
    }
  );
}
const Da = {
  bold: /* @__PURE__ */ e("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function ht({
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
      children: Da[n]
    }
  );
}
const Fa = {
  regular: /* @__PURE__ */ e("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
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
      children: Fa[n]
    }
  );
}
const Ra = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Se({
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
      children: Ra[n]
    }
  );
}
const Ea = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function Oa({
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
      children: Ea[n]
    }
  );
}
const qa = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function qe({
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
      children: qa[n]
    }
  );
}
const za = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Pe({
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
      children: za[n]
    }
  );
}
const Wa = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V72H40V56Zm0,144H40V88H216V200Zm-40-88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z" })
};
function Bl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Wa[n]
    }
  );
}
const Ua = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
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
      children: Ua[n]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ e("path", { d: "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z" })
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
      children: Ya[n]
    }
  );
}
const Ga = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" })
};
function Cl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ga[n]
    }
  );
}
const Qa = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z" })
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
      children: Qa[n]
    }
  );
}
const Ka = {
  regular: /* @__PURE__ */ e("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" })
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
      children: Ka[n]
    }
  );
}
const Xa = {
  regular: /* @__PURE__ */ e("path", { d: "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z" })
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
      children: Xa[n]
    }
  );
}
const Ja = {
  regular: /* @__PURE__ */ e("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" })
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
      children: Ja[n]
    }
  );
}
const er = {
  regular: /* @__PURE__ */ e("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" })
};
function Zl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: er[n]
    }
  );
}
const tr = {
  regular: /* @__PURE__ */ e("path", { d: "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z" })
};
function Il({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: tr[n]
    }
  );
}
const nr = {
  regular: /* @__PURE__ */ e("path", { d: "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z" })
};
function _l({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" })
};
function Vl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M128,96a32,32,0,1,0,32,32A32,32,0,0,0,128,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,144ZM48,96a32,32,0,1,0,32,32A32,32,0,0,0,48,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,48,144ZM208,96a32,32,0,1,0,32,32A32,32,0,0,0,208,96Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,208,144Z" })
};
function Dl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Fl({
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
const ir = {
  regular: /* @__PURE__ */ e("path", { d: "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" })
};
function dr({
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
      children: ir[n]
    }
  );
}
const lr = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function Rl({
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
      children: lr[n]
    }
  );
}
const or = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function El({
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
      children: or[n]
    }
  );
}
const cr = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function wn({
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
      children: cr[n]
    }
  );
}
const mr = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function ur({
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
      children: mr[n]
    }
  );
}
const hr = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Zt({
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
      children: hr[n]
    }
  );
}
const pr = {
  bold: /* @__PURE__ */ e("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function fr({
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
      children: pr[n]
    }
  );
}
const gr = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function br({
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
      children: gr[n]
    }
  );
}
const kr = {
  regular: /* @__PURE__ */ e("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Sn({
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
      children: kr[n]
    }
  );
}
const xr = {
  regular: /* @__PURE__ */ e("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function An({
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
      children: xr[n]
    }
  );
}
const vr = {
  regular: /* @__PURE__ */ e("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function at({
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
      children: vr[n]
    }
  );
}
const yr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function Pn({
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
      children: yr[n]
    }
  );
}
const Nr = {
  regular: /* @__PURE__ */ e("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function Bn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const wr = {
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Sr({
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
      children: wr[n]
    }
  );
}
const Ar = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Pr({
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
      children: Ar[n]
    }
  );
}
const Br = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Mn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function jr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Cr = {
  regular: /* @__PURE__ */ e("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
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
      children: Cr[n]
    }
  );
}
const Tr = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function $r({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Lr = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Zr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
const Ir = {
  regular: /* @__PURE__ */ e("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function Ol({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function ql({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Vr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Dr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Fr = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function zl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Rr = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Wl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Er = {
  regular: /* @__PURE__ */ e("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function Ul({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Or = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function Yl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function Gl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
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
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function rt({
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
      children: Ur[n]
    }
  );
}
const Yr = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Gr({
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
      children: Yr[n]
    }
  );
}
const Qr = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function It({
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
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function pt({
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
const Xr = {
  regular: /* @__PURE__ */ e("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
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
      children: Xr[n]
    }
  );
}
const Jr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function jn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: es[n]
    }
  );
}
const ns = {
  regular: /* @__PURE__ */ e("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function as({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function ss({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: rs[n]
    }
  );
}
const is = {
  regular: /* @__PURE__ */ e("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function ds({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: is[n]
    }
  );
}
const ls = {
  regular: /* @__PURE__ */ e("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function os({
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
const cs = {
  regular: /* @__PURE__ */ e("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function ms({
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
const us = {
  regular: /* @__PURE__ */ e("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function hs({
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
      children: us[n]
    }
  );
}
const ps = {
  regular: /* @__PURE__ */ e("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function fs({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: ps[n]
    }
  );
}
const gs = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Ql({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Kl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function xs({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function ys({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Ns = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Xl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const ws = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Ss({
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
      children: ws[n]
    }
  );
}
const As = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Jl({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function eo({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  bold: /* @__PURE__ */ e("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function to({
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
      children: Bs[n]
    }
  );
}
const Ms = {
  regular: /* @__PURE__ */ e("path", { d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z" })
};
function no({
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
      children: Ms[n]
    }
  );
}
const js = {
  fill: /* @__PURE__ */ e("path", { d: "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" }),
  bold: /* @__PURE__ */ e("path", { d: "M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z" }),
  regular: /* @__PURE__ */ e("path", { d: "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z" })
};
function ao({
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
      children: js[n]
    }
  );
}
const Cs = {
  regular: /* @__PURE__ */ e("path", { d: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" })
};
function ro({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  bold: /* @__PURE__ */ e("path", { d: "M200,164a36.07,36.07,0,0,0-33.94,24H72a28,28,0,0,1,0-56h96a44,44,0,0,0,0-88H72a12,12,0,0,0,0,24h96a20,20,0,0,1,0,40H72a52,52,0,0,0,0,104h94.06A36,36,0,1,0,200,164Zm0,48a12,12,0,1,1,12-12A12,12,0,0,1,200,212Z" })
};
function so({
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
      children: Hs[n]
    }
  );
}
const io = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function U({
  value: t,
  flow: n,
  debt: a,
  mode: r,
  direction: s = "none",
  muted: i = !1,
  unknown: l = !1,
  size: o = "md",
  state: m = "idle",
  disabled: h = !1,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...k
}) {
  const { hidden: b } = xe(), x = b && t !== null && t !== void 0, N = typeof t == "number" ? t < 0 : typeof t == "string" ? t.trim().startsWith("-") || t.trim().startsWith("−") : !1;
  let y = s;
  s !== "none" && (N || x) && (N && process.env.NODE_ENV !== "production" && console.warn("Money: a negative value with direction renders without it (spec 3.1: the value must be >= 0)."), y = "none");
  const S = oe(t, { flow: y === "in" ? "in" : y === "out" ? "out" : n, debt: a, hidden: x, mode: r, texts: Q() }), A = [
    "mds-money",
    `mds-money--${o}`,
    o === "lg" ? "mds-number-lg" : "",
    y === "in" ? "mds-money--in" : "",
    i ? "mds-money--muted" : "",
    l ? "mds-money--unknown" : "",
    h ? "mds-money--disabled" : "",
    p
  ].filter(Boolean).join(" ");
  return O(() => {
    if (y !== "in" || !f || typeof f == "function") return;
    f.current?.closest(".mds-hero-surface") && process.env.NODE_ENV !== "production" && console.warn("Money: direction=in is ignored on HeroSurface - the green does not read on brand-anchor (spec 3.1, criterion 2).");
  }, [y, f]), m === "loading" ? /* @__PURE__ */ e("span", { ref: f, id: u, style: g, className: A, "aria-busy": "true", ...k, children: /* @__PURE__ */ e("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ c("span", { ref: f, id: u, style: g, className: A, "data-ds-check": "money", ...k, children: [
    /* @__PURE__ */ c("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      S.debtWord ? /* @__PURE__ */ e("span", { className: "mds-money-debt", children: S.debtWord }) : null,
      !x && l ? /* @__PURE__ */ e("span", { className: "mds-money-unknown-text", children: d("l.unknown_balance") }) : S.missing ? /* @__PURE__ */ e("span", { className: "mds-money-missing", children: Q().missingGlyph }) : /* @__PURE__ */ c(z, { children: [
        /* @__PURE__ */ e("bdi", { className: "mds-money-value", dir: "ltr", children: S.hidden ? Q().hiddenGlyph : /* @__PURE__ */ c(z, { children: [
          /* @__PURE__ */ c("span", { className: "mds-money-integer", children: [
            S.sign,
            S.int
          ] }),
          S.frac ? /* @__PURE__ */ e("span", { className: "mds-money-fraction", children: S.frac }) : null
        ] }) }),
        /* @__PURE__ */ e("span", { className: "mds-money-unit", children: S.unit })
      ] })
    ] }, x ? "hidden" : "shown"),
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: x || !l ? S.aria : d("l.unknown_balance") })
  ] });
}
const lo = [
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
  "sizes"
];
function Ts({
  onChange: t,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const { hidden: m, visible: h } = xe(), p = m ? Ia : La, u = d(m ? "button.showAmounts" : "button.hideAmounts"), g = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "amount-visibility-toggle",
      ref: l,
      id: s,
      style: i,
      ...o,
      type: "button",
      className: g,
      "aria-label": u,
      disabled: n,
      onClick: () => t?.(!h),
      children: /* @__PURE__ */ e(p, { size: 24 })
    }
  );
}
const oo = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function co({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: o,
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
    s ? "mds-checkbox--disabled" : "",
    i === "error" ? "mds-checkbox--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: h, id: o, style: m, className: g, "data-ds-check": "checkbox", ...u, children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: s,
        onChange: (f) => r?.(f.target.checked),
        "aria-label": p,
        "aria-invalid": i === "error" || void 0
      }
    ),
    /* @__PURE__ */ e("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ e(Se, { size: 14 }) }),
    /* @__PURE__ */ c("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-checkbox-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    i === "error" ? /* @__PURE__ */ e("span", { className: "mds-checkbox-error mds-type-caption", children: d("checkbox.tickThis") }) : null
  ] });
}
const mo = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function uo({
  label: t,
  items: n,
  value: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: o,
  style: m,
  ref: h,
  ...p
}) {
  const u = Ce(), g = [
    "mds-radio",
    s ? "mds-radio--disabled" : "",
    i === "error" ? "mds-radio--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: h, id: o, style: m, className: g, ...p, children: [
    /* @__PURE__ */ e("span", { className: "mds-radio-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": t, children: n.map((f) => {
      const k = f.value === a;
      return /* @__PURE__ */ c("div", { className: "mds-radio-item", "data-ds-check": "radio", children: [
        /* @__PURE__ */ c("label", { className: "mds-control-row mds-radio-row", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "radio",
              className: "mds-radio-input mds-sr-input",
              name: u,
              checked: k,
              disabled: s || f.disabled,
              onChange: () => r?.(f.value)
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-radio-dot" }) }),
          /* @__PURE__ */ c("span", { className: "mds-radio-text mds-control-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-radio-row-label mds-type-body", children: f.label }),
            f.caption ? /* @__PURE__ */ e("span", { className: "mds-radio-caption mds-type-caption", children: f.caption }) : null
          ] })
        ] }),
        k && f.reveal !== void 0 ? /* @__PURE__ */ e("div", { className: "mds-radio-reveal", children: /* @__PURE__ */ e("div", { className: "mds-radio-reveal-content", children: f.reveal }) }) : null
      ] }, f.value);
    }) }),
    i === "error" ? /* @__PURE__ */ e("span", { className: "mds-radio-error mds-type-caption", children: d("radio.choose").replace("{label}", t) }) : null
  ] });
}
const ho = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error",
  "revealed"
];
function $s({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    s ? "mds-toggle--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: l, style: o, className: p, "data-ds-check": "toggle", ...h, children: [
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
    /* @__PURE__ */ e("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-toggle-track", children: /* @__PURE__ */ e("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ e(Se, { size: 14 }) }) }) })
  ] });
}
const po = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Cn({
  label: t,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = a.length > 0, u = [
    "mds-search-field",
    s ? "mds-search-field--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: l, style: o, className: u, ...h, children: [
    /* @__PURE__ */ e(Oa, { size: 20 }),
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
    p ? /* @__PURE__ */ e(
      Ls,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Ls({ onClear: t }) {
  const { isPressed: n, pressProps: a } = Z({ onPress: t });
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "search-field",
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": d("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ e(qe, { size: 20 })
    }
  );
}
const fo = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function ze({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: l = !1,
  optional: o = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = Ce(), k = De(() => `${f}-error`, [f]), b = [
    "mds-field",
    "mds-text-area",
    i === "error" ? "mds-text-area--error" : "",
    l ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: h, style: p, className: b, "data-ds-check": "text-area", ...g, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: h ?? f, children: [
      t,
      o ? /* @__PURE__ */ e("span", { className: "mds-text-area-optional mds-type-caption", children: d("field.optional") }) : null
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
        placeholder: s,
        "aria-multiline": "true",
        "aria-invalid": i === "error" || void 0,
        "aria-describedby": i === "error" ? k : void 0,
        enterKeyHint: "enter",
        onChange: (x) => r?.(x.target.value),
        onInput: (x) => {
          const N = x.currentTarget;
          N.style.height = "auto", N.style.height = `${N.scrollHeight}px`;
        }
      }
    ),
    i === "error" ? /* @__PURE__ */ c("span", { id: k, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ e(Pe, { size: 16 }),
      /* @__PURE__ */ e("span", { children: n })
    ] }) : n ? /* @__PURE__ */ e("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ e("span", { children: n }) }) : null
  ] });
}
const go = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], zt = 1632, Zs = 1641, Is = 1643;
function _s(t) {
  let n = "", a = !1;
  for (const s of t) {
    const i = s.codePointAt(0);
    if (i >= zt && i <= Zs) {
      const l = String(i - zt);
      n = r(n, l);
      continue;
    }
    if (s >= "0" && s <= "9") {
      n = r(n, s);
      continue;
    }
    if ((i === Is || s === "." || s === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(s, i) {
    return s.includes(".") && s.length - s.indexOf(".") - 1 >= 3 || s === "0" && i === "0" ? s : s === "0" ? i : s + i;
  }
}
function Hn({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  draft: l = !1,
  className: o,
  id: m,
  style: h,
  ref: p,
  useSystemKeyboard: u = !0,
  allowZero: g = !1,
  ...f
}) {
  const [k, b] = j(!1), x = [
    "mds-amount-field",
    s ? "mds-amount-field--disabled" : "",
    i === "error" ? "mds-amount-field--error" : "",
    l ? "mds-amount-field--draft" : "",
    o
  ].filter(Boolean).join(" "), N = k || a === "" ? a : oe(a, { mode: "detailed", texts: Q() }).int + oe(a, { mode: "detailed", texts: Q() }).frac, y = (S) => S === "" || !/^[0.]+$/.test(S) ? !1 : !g, v = (S) => {
    if (S.includes("-") || S.includes("−")) return;
    const A = _s(S);
    y(A) || r?.(A);
  };
  return /* @__PURE__ */ c("div", { id: m, style: h, className: x, "data-ds-check": "amount-field", ...f, children: [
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
            N.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: u ? "decimal" : "none",
          enterKeyHint: "next",
          value: N,
          disabled: s,
          "aria-label": t,
          "aria-invalid": i === "error" || void 0,
          onFocus: () => b(!0),
          onBlur: () => b(!1),
          "data-long": N.length > 13 ? "true" : void 0,
          onChange: (S) => v(S.target.value)
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-amount-field-unit", children: Q().unit })
    ] }),
    i === "error" && n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const bo = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], pe = {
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
function fe({ value: t, label: n, style: a, disabled: r, onPress: s }) {
  const { isPressed: i, pressProps: l } = Z({ onPress: s, disabled: r }), o = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    i ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "amount-keypad",
      type: "button",
      className: o,
      style: a,
      "aria-label": d(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...l,
      children: /* @__PURE__ */ e("span", { className: "mds-keypad-key-label mds-number-lg", children: t })
    }
  );
}
function Vs({ style: t, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: s, pressProps: i } = Z({ onPress: a, onLongPress: r, disabled: n }), l = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    s ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: l,
      style: t,
      "aria-label": d("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...i,
      children: /* @__PURE__ */ e(Wr, { size: 24 })
    }
  );
}
function Ds({
  value: t = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const h = t.includes("."), p = h ? (t.split(".")[1] ?? "").length : 0, u = h && p >= 3, g = ["mds-keypad", r ? "mds-keypad--disabled" : "", s].filter(Boolean).join(" "), f = (k) => r || k === "." && h || k !== "." && u;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: l,
      className: g,
      dir: "ltr",
      role: "group",
      "aria-label": d("keypad.srGroup"),
      "data-value": t,
      ...m,
      children: [
        /* @__PURE__ */ e(fe, { value: "1", label: pe[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: f("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ e(fe, { value: "2", label: pe[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: f("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ e(fe, { value: "3", label: pe[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: f("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ e(
          Vs,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ e(fe, { value: "4", label: pe[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: f("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ e(fe, { value: "5", label: pe[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: f("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ e(fe, { value: "6", label: pe[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: f("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ e(fe, { value: "7", label: pe[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: f("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ e(fe, { value: "8", label: pe[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: f("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ e(fe, { value: "9", label: pe[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: f("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ e(fe, { value: ".", label: pe["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: f("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ e(fe, { value: "0", label: pe[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: f("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ e(fe, { value: "000", label: pe["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: f("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const ko = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], Be = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function xo({
  value: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const h = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    s
  ].filter(Boolean).join(" "), p = (u, g) => {
    const f = u === void 0 ? -1 : Be.findIndex((k) => k.value === u);
    return Be[(f + g + Be.length) % Be.length] ?? Be[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: l,
      className: h,
      role: "radiogroup",
      "aria-label": d("movementType.srGroup"),
      "data-value": t ?? "",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-segmented", children: Be.map((u) => /* @__PURE__ */ e(
          Fs,
          {
            segment: u,
            selected: u.value === t,
            disabled: a,
            onChange: n,
            walk: p
          },
          u.value
        )) }),
        r === "error" ? /* @__PURE__ */ e("span", { className: "mds-movement-type-error mds-type-caption", children: d("movementType.choose") }) : null
      ]
    }
  );
}
function Fs({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r,
  walk: s
}) {
  const { isPressed: i, pressProps: l } = Z({ onPress: () => r?.(t.value), disabled: a }), o = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "movement-type-control",
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": d(t.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const h = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (h === 0) return;
        m.preventDefault();
        const p = s(t.value, h);
        r?.(p.value);
        const u = m.currentTarget.parentElement;
        (u ? Array.from(u.querySelectorAll('[role="radio"]')) : [])[Be.findIndex((f) => f.value === p.value)]?.focus();
      },
      ...l,
      children: /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: d(t.word) })
    }
  );
}
const vo = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
];
function te({
  label: t,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: s = "regular",
  className: i,
  id: l,
  style: o,
  ref: m,
  children: h,
  ...p
}) {
  const { isPressed: u, pressProps: g } = Z({ onPress: n, onLongPress: a, disabled: r }), f = [
    "mds-icon-button",
    s === "large" ? "mds-icon-button--large" : "",
    u ? "mds-icon-button--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      "data-ds-check": "icon-button",
      ref: m,
      id: l,
      style: o,
      ...p,
      ...g,
      type: "button",
      className: f,
      "aria-label": t,
      disabled: r,
      children: h
    }
  );
}
const yo = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
];
function de({
  variant: t = "primary",
  mode: n = "surface",
  size: a = "md",
  loading: r = !1,
  saveState: s = "idle",
  onSaveShown: i,
  leading: l,
  trailing: o,
  onPress: m,
  onLongPress: h,
  disabled: p = !1,
  className: u,
  id: g,
  style: f,
  ref: k,
  children: b,
  ...x
}) {
  const N = s === "sending", y = r || N, { isPressed: v, pressProps: S } = Z({
    onPress: m,
    onLongPress: h,
    disabled: p || y
  }), A = yn(y), M = s === "saved", w = $(i);
  O(() => {
    w.current = i;
  }, [i]);
  const P = $({ timer: null, fired: !0 });
  O(() => {
    if (!M || P.current.timer !== null && !P.current.fired) return;
    const T = typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, B = T ? he.motion["save-hold-reduced"].ms : he.motion["save-hold"].ms, L = T ? B : he.motion["check-draw"].ms + B, V = { timer: null, fired: !1 };
    V.timer = window.setTimeout(() => {
      V.fired = !0, P.current = { timer: null, fired: !0 }, w.current?.();
    }, L), P.current = V;
  }, [M]), O(() => {
    s === "failed" && P.current.timer !== null && !P.current.fired && (window.clearTimeout(P.current.timer), P.current = { timer: null, fired: !0 });
  }, [s]);
  const C = [
    "mds-button",
    `mds-button--${t}`,
    `mds-button--${a}`,
    n === "canvas" ? "mds-button--on-canvas" : "",
    v ? "mds-button--pressed" : "",
    N ? "mds-button--saving" : "",
    M ? "mds-button--saved" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "button",
      ref: k,
      id: g,
      style: f,
      ...x,
      ...S,
      type: "button",
      className: C,
      disabled: p,
      "aria-busy": y || void 0,
      children: [
        A && !N ? /* @__PURE__ */ e("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : l ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: l }) : null,
        /* @__PURE__ */ e("span", { className: "mds-button-label", children: b }),
        o ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: o }) : null,
        N && A ? (
          /* ح24: the spinner replaces the LABEL — the label keeps its box
              (hidden) so the width never moves (criterion 1). */
          /* @__PURE__ */ e("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-button-spinner" }) })
        ) : null,
        M ? (
          /* ح25: ✓ (the selected icon 20 Bold, the button's own text color)
              revealed by the check-draw clip — left to right, never
              mirrored; reduced motion lands it complete. The polite
              announcement rides sr.saved. */
          /* @__PURE__ */ c(z, { children: [
            /* @__PURE__ */ e("span", { className: "mds-button-savefx", "aria-hidden": "true", children: /* @__PURE__ */ e(Se, { size: 20, className: "mds-button-check" }) }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", role: "status", children: d("sr.saved") })
          ] })
        ) : null
      ]
    }
  );
}
const No = [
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
  "withIcon"
], Qe = /* @__PURE__ */ new Set(), Tn = { seen: !1 };
typeof document < "u" && document.addEventListener(
  "pointerdown",
  () => {
    Tn.seen = !0;
  },
  !0
);
function X({
  label: t,
  variant: n = "detail",
  size: a = "auto",
  children: r,
  header: s,
  headerActions: i,
  onDismiss: l,
  onClosed: o,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = a === "full", k = $(null), b = $(null), [x, N] = j(0), [y, v] = j(!1), [S, A] = j(!1), [M, w] = j(!1), P = $(0), C = $(0), T = $(0), B = $(null), L = $(l);
  O(() => {
    L.current = l;
  }, [l]);
  const V = $(o);
  O(() => {
    V.current = o;
  }, [o]);
  const R = le(() => {
    B.current?.focus?.(), L.current(), V.current?.();
  }, []), K = le(() => {
    f && (B.current = document.activeElement ?? null);
  }, [f]), [G] = j(() => /* @__PURE__ */ Symbol("sheet")), [ve] = j(() => (Qe.add(G), Qe.size >= 2 ? 2 : 1));
  O(
    () => () => {
      Qe.delete(G);
    },
    [G]
  );
  const D = () => {
    const F = k.current?.querySelector(".mds-sheet-panel");
    return F ? F.getBoundingClientRect().height * 0.3 : 0;
  }, _ = le(() => {
    if (S) return;
    f || (B.current = document.activeElement ?? null), A(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (Y) => setTimeout(() => Y(performance.now()), 0))(() => {
      const Y = k.current?.querySelector(".mds-sheet-panel");
      if (!Y) {
        R();
        return;
      }
      const J = getComputedStyle(Y).transitionDuration, ae = J && J !== "0s" && J !== "";
      if (Y.style.transform = "translateY(100%)", !ae) {
        R();
        return;
      }
      const Ye = String(J).split(",");
      let bt = 0;
      for (const Ge of Ye) {
        const kt = parseFloat(Ge);
        Number.isNaN(kt) || (bt = Math.max(bt, Ge.includes("ms") ? kt : kt * 1e3));
      }
      let Ft = !1;
      const Rt = () => {
        Ft || (Ft = !0, Y.removeEventListener("transitionend", Et), clearTimeout(Xn), R());
      }, Et = (Ge) => {
        Ge.target === Y && Rt();
      }, Xn = setTimeout(Rt, Math.ceil(bt * 1.25) + 40);
      Y.addEventListener("transitionend", Et);
    });
  }, [S, R, f]), E = $(() => {
  });
  O(() => {
    E.current = _;
  }, [_]);
  const I = (F) => {
    if (!y) return;
    const Y = performance.now(), J = Y - T.current;
    J > 0 && (P.current = (F.clientY - C.current) / J), C.current = F.clientY, T.current = Y, N(Math.max(0, F.clientY - q.current));
  }, q = $(0), se = (F) => {
    const Y = F.target, J = k.current?.querySelector(".mds-sheet-body");
    if (!(J?.contains(Y) && J && J.scrollTop > 0)) {
      if (S) {
        const Ye = k.current?.querySelector(".mds-sheet-panel");
        Ye && (Ye.style.transform = x ? `translateY(${x}px)` : ""), A(!1);
      }
      P.current = 0, C.current = F.clientY, T.current = performance.now(), v(!0), F.currentTarget.setPointerCapture?.(F.pointerId);
    }
  }, me = () => {
    if (!y) return;
    v(!1);
    const F = x > D(), Y = P.current > 0.6;
    F || Y ? _() : N(0);
  };
  O(() => {
    const F = (Y) => {
      if (Y.key !== "Escape") return;
      let J = null;
      for (const ae of Qe) J = ae;
      J === G && _();
    };
    return window.addEventListener("keydown", F), () => window.removeEventListener("keydown", F);
  }, [_, G]), O(() => {
    if (!f) return;
    const F = k.current?.querySelector(".mds-sheet-body");
    if (!F) return;
    const Y = () => w(F.scrollTop > 0);
    return F.addEventListener("scroll", Y, { passive: !0 }), () => F.removeEventListener("scroll", Y);
  }, [f]), O(() => {
    if (!f) return;
    K();
    const F = typeof requestAnimationFrame == "function" ? (ae) => requestAnimationFrame(() => ae()) : (ae) => setTimeout(ae, 0), Y = typeof cancelAnimationFrame == "function" ? (ae) => cancelAnimationFrame(ae) : (ae) => clearTimeout(ae), J = F(() => b.current?.focus());
    return () => Y(J);
  }, []), O(() => {
    if (!f) return;
    const F = k.current;
    if (!F || typeof window > "u" || typeof document > "u" || getComputedStyle(F).position !== "fixed") return;
    const Y = [];
    let J = F.parentElement;
    for (; J; ) {
      for (const ae of Array.from(J.parentElement?.children ?? []))
        ae !== J && ae instanceof HTMLElement && !ae.contains(F) && (ae.setAttribute("inert", ""), Y.push(ae));
      J = J.parentElement;
    }
    return () => {
      for (const ae of Y) ae.removeAttribute("inert");
    };
  }, []);
  const ke = $(null), W = $(0), ue = $(0);
  O(() => {
    if (W.current = performance.now(), typeof document > "u") return;
    const F = getComputedStyle(document.documentElement).getPropertyValue?.(
      "--mds-motion-sheet-open-settle-ms"
    ) ?? "", Y = parseFloat(F);
    ue.current = Number.isNaN(Y) ? 0 : F.includes("ms") ? Y : Y * 1e3;
  }, []);
  const ye = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    n === "full" ? "mds-sheet--full" : "",
    f ? "mds-sheet--size-full" : "",
    ve === 2 ? "mds-sheet--stacked" : "",
    y ? "mds-sheet--dragging" : "",
    S ? "mds-sheet--closing" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "sheet",
      ref: (F) => {
        k.current = F, F && (F.close = () => E.current()), typeof u == "function" ? u(F) : u && (u.current = F);
      },
      id: h,
      style: p,
      className: ye,
      "data-ds-sheet-level": String(ve),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t,
      ...g,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-sheet-scrim",
            "aria-hidden": "true",
            onPointerDown: (F) => {
              ke.current = F.pointerId;
            },
            onPointerUp: (F) => {
              ke.current === F.pointerId && (ke.current = null, !(performance.now() - W.current < ue.current) && _());
            },
            onPointerCancel: () => {
              ke.current = null;
            },
            onClick: () => {
              Tn.seen || performance.now() - W.current < ue.current || _();
            }
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-sheet-panel",
            style: x ? { transform: `translateY(${x}px)` } : void 0,
            children: [
              f ? (
                /* §3.5: the context-bar header — «رجوع» FIRST (a text button
                   with the back icon; «رجوع» = close), then the truncated
                   label-strong title. No handle, no drag zone, no corner
                   close (ق3: the header's first button is «رجوع»). */
                /* @__PURE__ */ c("header", { className: M ? "mds-sheet-contextbar mds-sheet-contextbar--scrolled" : "mds-sheet-contextbar", children: [
                  /* @__PURE__ */ c(de, { variant: "text", className: "mds-sheet-back", onPress: _, children: [
                    /* @__PURE__ */ e(ut, {}),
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
              ) : /* @__PURE__ */ c(z, { children: [
                /* @__PURE__ */ c(
                  "div",
                  {
                    className: "mds-sheet-grab",
                    onPointerDown: (F) => {
                      q.current = F.clientY - x, se(F);
                    },
                    onPointerMove: I,
                    onPointerUp: me,
                    onPointerCancel: me,
                    children: [
                      /* @__PURE__ */ e("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                      /* @__PURE__ */ e("header", { className: "mds-sheet-header", children: s !== void 0 ? s : /* @__PURE__ */ e("h2", { className: "mds-sheet-title mds-type-title-section", children: t }) })
                    ]
                  }
                ),
                /* @__PURE__ */ e("div", { className: "mds-sheet-close", children: /* @__PURE__ */ e(te, { label: t, onPress: _, children: /* @__PURE__ */ e(Lt, {}) }) }),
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
const wo = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked",
  "fullscreen"
], Rs = Oe("motion.response-max-ms");
function $n({
  label: t,
  value: n,
  onChange: a,
  min: r,
  max: s,
  step: i = 1,
  fractional: l = !1,
  unit: o,
  disabled: m = !1,
  className: h,
  id: p,
  style: u,
  ref: g,
  ...f
}) {
  const k = r ?? (l ? 1 : 0), b = n ?? k, x = m || (l ? b - 1 < k : b <= k), N = m || s !== void 0 && b >= s, y = () => String(l ? parseFloat(b.toFixed(3)) : b), [v, S] = j(!1), [A, M] = j(null), w = (D) => {
    const _ = A ?? String(parseFloat(b.toFixed(3)));
    let E;
    if (D === "backspace")
      E = _.slice(0, -1);
    else {
      E = _ + D;
      const q = E.split(".");
      if (q.length > 2 || q[1] !== void 0 && q[1].length > 3) return;
    }
    M(E);
    const I = Number.parseFloat(E);
    Number.isFinite(I) && (I < k || s !== void 0 && I > s || a?.(parseFloat(I.toFixed(3))));
  }, [P, C] = j(null), T = P ?? String(b), B = $(null), L = $(() => {
  }), V = $(n), R = le(() => {
    B.current !== null && (clearInterval(B.current), B.current = null);
  }, []), K = le(
    (D) => {
      C(null);
      const _ = V.current ?? k, E = l ? _ + D : _ + D * i;
      E < k || s !== void 0 && E > s || a?.(Number.isInteger(E) ? E : Number(E.toFixed(3)));
    },
    [k, s, i, a, l]
  );
  O(() => {
    L.current = K, V.current = n;
  });
  const G = le((D) => {
    R(), L.current(D), B.current = setInterval(() => L.current(D), Rs);
  }, [R]);
  O(() => R, [R]);
  const ve = ["mds-quantity-stepper", m ? "mds-quantity-stepper--disabled" : "", h].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: g,
      id: p,
      style: u,
      className: ve,
      dir: "ltr",
      role: "group",
      "aria-label": t,
      "data-value": b,
      ...f,
      children: [
        /* @__PURE__ */ e(
          Wt,
          {
            icon: /* @__PURE__ */ e(Gr, { size: 20 }),
            name: d("quantity.decrease"),
            disabled: x,
            step: () => K(-1),
            startRepeat: () => G(-1),
            stopRepeat: R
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
                "aria-label": o ? `${t} ${y()} ${o}` : `${t} ${y()}`,
                "data-ds-check": "quantity-value",
                onClick: () => S(!0),
                children: y()
              }
            ),
            o ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: o }) : null
          ] })
        ) : /* @__PURE__ */ c(z, { children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              className: "mds-quantity-stepper-input mds-type-amount-row",
              inputMode: "numeric",
              "aria-label": t,
              value: T,
              disabled: m,
              onFocus: () => C(String(b)),
              onChange: (D) => {
                const _ = D.currentTarget.value;
                C(_);
                const E = Number.parseInt(_, 10);
                Number.isFinite(E) && E >= k && (s === void 0 || E <= s) && a?.(E);
              },
              onBlur: () => {
                const D = Number.parseInt(P ?? "", 10), _ = Number.isFinite(D) ? Math.min(Math.max(D, k), s ?? Number.MAX_SAFE_INTEGER) : b, E = Math.round(_ / i) * i, I = Math.min(Math.max(E, k), s ?? Number.MAX_SAFE_INTEGER);
                I !== b && a?.(I), C(null);
              }
            }
          ),
          o ? /* @__PURE__ */ e("span", { className: "mds-quantity-stepper-unit mds-type-body", children: o }) : null
        ] }),
        /* @__PURE__ */ e(
          Wt,
          {
            icon: /* @__PURE__ */ e(rt, { size: 20 }),
            name: d("quantity.increase"),
            disabled: N,
            step: () => K(1),
            startRepeat: () => G(1),
            stopRepeat: R
          }
        ),
        l && v ? (
          /* §3.3: the keypad in a sheet — the live-sheets registry stacks it
              at layer.sheet-2 automatically when the stepper rides a sheet. */
          /* @__PURE__ */ e(
            X,
            {
              label: t,
              variant: "form",
              onDismiss: () => {
                S(!1), M(null);
              },
              children: /* @__PURE__ */ e(
                Ds,
                {
                  value: A ?? String(parseFloat(b.toFixed(3))),
                  onChange: w,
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
function Wt({
  icon: t,
  name: n,
  disabled: a,
  step: r,
  startRepeat: s,
  stopRepeat: i
}) {
  const { isPressed: l, pressProps: o } = Z({
    onPress: r,
    onLongPress: s,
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
        (h.key === " " || h.key === "Enter") && !h.repeat && (h.preventDefault(), s());
      },
      onKeyUp: (h) => {
        (h.key === " " || h.key === "Enter") && i();
      },
      ...o,
      onPointerUp: (h) => {
        i(), o.onPointerUp(h);
      },
      onPointerCancel: (h) => {
        i(), o.onPointerCancel(h);
      },
      children: t
    }
  );
}
const So = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Es = {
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
function Ne(t) {
  if (!t) return;
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)) && !(r < 1 || r > 12 || a < 1 || a > Vt(s, r)))
    return { year: s, month: r, day: a };
}
function Vt(t, n) {
  return new Date(Date.UTC(t, n, 0)).getUTCDate();
}
function ee(t) {
  return `${Re(t.day)}/${Re(t.month)}/${t.year}`;
}
function ie(t) {
  return Math.floor(Date.UTC(t.year, t.month - 1, t.day) / 864e5);
}
function Me(t) {
  const n = new Date(t * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function be(t) {
  const n = Ne(t);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Re(t) {
  return t < 10 ? `0${t}` : String(t);
}
function Os(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function Ln(t, n) {
  const a = (Os(t) - n + 7) % 7;
  return Me(ie(t) - a);
}
function Zn(t) {
  return { year: t.year, month: t.month, day: 1 };
}
function qs(t) {
  return { year: t.year, month: t.month, day: Vt(t.year, t.month) };
}
function ft(t, n) {
  const a = Ne(t.start);
  if (!a) return t;
  if (t.size === "week")
    return { ...t, start: ee(Ln(a, n)) };
  if (t.size === "month")
    return { ...t, start: ee(Zn(a)) };
  if (t.size === "custom") {
    const r = Ne(t.end ?? t.start) ?? a, [s, i] = ie(a) <= ie(r) ? [a, r] : [r, a];
    return { size: "custom", start: ee(s), end: ee(i) };
  }
  return { ...t, start: ee(a) };
}
function st(t) {
  const n = Ne(t.start);
  return n ? t.size === "day" ? n : t.size === "week" ? Me(ie(n) + 6) : t.size === "month" ? qs(n) : Ne(t.end ?? t.start) ?? n : We();
}
function Ut(t, n, a) {
  const r = ft(t, n), s = Ne(r.start);
  if (!s) return r;
  if (r.size === "month") {
    const i = s.month + a, l = i < 1 ? { year: s.year - 1, month: 12, day: 1 } : i > 12 ? { year: s.year + 1, month: 1, day: 1 } : { year: s.year, month: i, day: 1 };
    return { size: "month", start: ee(l) };
  }
  if (r.size === "week")
    return { size: "week", start: ee(Me(ie(s) + a * 7)) };
  if (r.size === "custom") {
    const i = ie(st(r)) - ie(s) + 1, l = a * i;
    return {
      size: "custom",
      start: ee(Me(ie(s) + l)),
      end: ee(Me(ie(st(r)) + l))
    };
  }
  return { size: "day", start: ee(Me(ie(s) + a)) };
}
function zs(t, n, a) {
  return t === "month" ? { size: "month", start: ee(Zn(a)) } : t === "week" ? { size: "week", start: ee(Ln(a, n)) } : { size: "day", start: ee(a) };
}
function Ws(t, n) {
  return be(t.start) === be(n.start) && t.size === n.size;
}
function We() {
  const t = /* @__PURE__ */ new Date();
  return { year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() };
}
function it(t) {
  return d(Es[t]);
}
function dt(t) {
  return `${t.day} ${it(t.month)}`;
}
function In(t, n, a = We()) {
  const r = ft(t, n), s = Ne(r.start);
  if (!s) return { text: "", spoken: "" };
  const i = st(r);
  return r.size === "month" ? {
    text: `${Re(s.month)}/${s.year}`,
    spoken: `${it(s.month)} ${s.year}`
  } : r.size === "week" ? {
    text: `${Yt(s)} – ${Yt(i)}`,
    spoken: `${dt(s)} ${d("period.spokenTo")} ${Gt(i, s)}`
  } : r.size === "custom" ? {
    text: `${ee(s)} – ${ee(i)}`,
    spoken: `${dt(s)} ${d("period.spokenTo")} ${Gt(i, s)}`
  } : {
    text: ie(s) === ie(a) ? d("dateWord.today") : ee(s),
    spoken: `${s.day} ${it(s.month)} ${s.year}`
  };
}
function Yt(t) {
  return `${Re(t.day)}/${Re(t.month)}`;
}
function Gt(t, n) {
  return t.year !== n.year ? `${dt(t)} ${t.year} ${n.year}` : t.month !== n.month ? `${dt(t)} ${t.year}` : `${t.day} ${it(t.month)} ${t.year}`;
}
const Mt = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], _n = {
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
function Vn({
  month: t,
  value: n,
  items: a,
  min: r,
  max: s,
  weekStart: i = 0,
  mode: l = "single",
  onChange: o,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = We(), k = De(() => {
    const M = t.split("/");
    if (M.length === 2) {
      const w = Number.parseInt(M[1], 10), P = Number.parseInt(M[0], 10);
      if (Number.isFinite(w) && Number.isFinite(P) && P >= 1 && P <= 12)
        return { year: w, month: P };
    }
    return { year: f.year, month: f.month };
  }, [t, f.year, f.month]), b = De(
    () => Ys(k.year, k.month, i),
    [k.year, k.month, i]
  ), x = l === "single" && typeof n == "string" ? n : void 0, N = l === "range" && n !== void 0 && typeof n != "string" ? n : void 0, y = b.flat().find((M) => M !== null)?.date, v = ["mds-month-grid", `mds-month-grid--${l}`, m].filter(Boolean).join(" "), S = d("month.srGrid", { month: d(_n[k.month]), year: k.year }), A = (M) => {
    if (l === "single") {
      o?.(M.date);
      return;
    }
    if (l === "range") {
      if (N === void 0 || N.start === void 0 || N.end !== void 0) {
        o?.({ start: M.date });
        return;
      }
      if (be(M.date) <= be(N.start)) {
        o?.({ start: M.date });
        return;
      }
      o?.({ start: N.start, end: M.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      className: v,
      role: "grid",
      "aria-label": S,
      "data-ds-check": "month-grid",
      "data-month": `${String(k.month).padStart(2, "0")}/${k.year}`,
      onKeyDown: l === "view" ? void 0 : (M) => Ks(M),
      ...g,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-month-days", role: "row", children: Mt.map((M, w) => /* @__PURE__ */ e("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: d(Mt[(w + i) % 7]) }, w)) }),
        b.map((M, w) => /* @__PURE__ */ e("div", { className: "mds-month-week", role: "row", children: M.map((P, C) => {
          if (!P)
            return /* @__PURE__ */ e("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, C);
          const T = P.date === y;
          return /* @__PURE__ */ e(
            Us,
            {
              day: P,
              selected: x === P.date,
              rangeStart: N?.start === P.date,
              rangeEnd: N?.end === P.date,
              inRange: N?.start !== void 0 && N?.end !== void 0 && be(N.start) <= be(P.date) && be(P.date) <= be(N.end),
              count: a?.[P.date] ?? 0,
              disabled: r !== void 0 && be(P.date) < be(r) || s !== void 0 && be(P.date) > be(s),
              focusable: T,
              mode: l,
              isToday: ie(P) === ie(f),
              onPick: A
            },
            P.date
          );
        }) }, w))
      ]
    }
  );
}
function Us({
  day: t,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: s,
  count: i,
  disabled: l,
  focusable: o,
  mode: m,
  isToday: h,
  onPick: p
}) {
  const u = m !== "view" && !l, { isPressed: g, pressProps: f } = Z({
    onPress: () => p(t),
    disabled: !u
  }), k = Gs(t, h, i), b = [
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
  ] }), N = /* @__PURE__ */ e("span", { className: "mds-month-mark", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) });
  return /* @__PURE__ */ e("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || s ? !0 : void 0, children: m === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": t.date, children: [
    N,
    x
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: b,
      "aria-label": k,
      disabled: l,
      tabIndex: o ? 0 : -1,
      "data-day": t.date,
      ...u ? f : {},
      children: [
        N,
        x
      ]
    }
  ) });
}
function Ys(t, n, a) {
  const r = Vt(t, n), s = (new Date(Date.UTC(t, n - 1, 1)).getUTCDay() - a + 7) % 7, i = [];
  for (let o = 0; o < s; o += 1) i.push(null);
  for (let o = 1; o <= r; o += 1)
    i.push({ year: t, month: n, day: o, date: ee({ year: t, month: n, day: o }) });
  for (; i.length % 7 !== 0; ) i.push(null);
  const l = [];
  for (let o = 0; o < i.length; o += 7) l.push(i.slice(o, o + 7));
  return l;
}
function Gs(t, n, a) {
  let r = d("month.srCell", {
    day: t.day,
    month: d(_n[t.month]),
    weekday: d(Mt[Qs(t)])
  });
  return n && (r = d("month.srCellToday", { name: r, today: d("dateWord.today") })), a > 0 && (r = d("month.srCellCount", { name: r, counted: Tt(a, bn.dayItems) })), r;
}
function Qs(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function Ks(t) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(t.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Xs(n.dataset.day);
  if (!a) return;
  t.preventDefault();
  const r = t.key === "ArrowRight" ? -1 : t.key === "ArrowLeft" ? 1 : t.key === "ArrowUp" ? -7 : 7, s = ee(Me(ie(a) + r)), i = t.currentTarget.querySelector(`button[data-day="${s}"]`);
  i && !i.disabled && i.focus();
}
function Xs(t) {
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)))
    return { year: s, month: r, day: a };
}
const Ao = [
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
function we({
  label: t,
  onPress: n,
  loading: a = !1,
  saveState: r,
  onSaveShown: s,
  disabled: i = !1,
  describedBy: l,
  caption: o,
  onRetry: m,
  leading: h = !0,
  trailing: p,
  className: u,
  id: g,
  style: f,
  ref: k,
  ...b
}) {
  const x = ba(), N = x.keyboardHeight > 0 ? {
    bottom: `calc(${x.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, y = ["mds-action-bar", h ? "mds-action-bar--more" : "", u].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "action-bar",
      ref: k,
      id: g,
      style: { ...N, ...f },
      className: y,
      role: "group",
      "aria-label": t,
      ...b,
      children: [
        o ? /* @__PURE__ */ e(de, { variant: "text", onPress: m, className: "mds-action-bar-secondary", children: o }) : null,
        /* @__PURE__ */ e(
          de,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            saveState: r,
            onSaveShown: s,
            disabled: i,
            "aria-describedby": l,
            leading: p,
            className: "mds-action-bar-primary",
            children: t
          }
        )
      ]
    }
  );
}
const Po = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function gt({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  let p = t;
  return t.length > 4 && (process.env.NODE_ENV !== "production" && console.warn("SegmentedControl: at most four segments render (MANAGE 3.8) — the rest are cut. Long or field-revealing choices belong to Radio."), p = t.slice(0, 4)), /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-segmented", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...h,
      children: p.map((u) => /* @__PURE__ */ e(
        Js,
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
function Js({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = Z({ onPress: () => r(t.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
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
      ...i,
      children: [
        t.leading ? /* @__PURE__ */ e("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: t.leading }) : null,
        /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: t.label })
      ]
    }
  );
}
const Bo = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Dn = ["day", "week", "month"];
function ei({
  value: t,
  items: n = Dn,
  max: a,
  weekStart: r = 0,
  onChange: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const [p, u] = j(!1), g = ft(t, r), f = We(), k = In(g, r, f), b = Ut(g, r, 1), x = Ne(a), N = x !== void 0 && ie(st(b)) > ie(x), y = g.size === "day" || g.size === "week" || g.size === "month" ? zs(g.size, r, f) : void 0, v = y !== void 0 && !Ws(g, y), S = ["mds-period-switcher", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: l, style: o, className: S, "data-size": g.size, ...h, children: [
    /* @__PURE__ */ e(
      te,
      {
        label: d(Qt(g.size, -1)),
        onPress: () => s?.(Ut(g, r, -1)),
        children: /* @__PURE__ */ e(ut, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ e(ni, { text: k.text }) : /* @__PURE__ */ e(
      ti,
      {
        name: d("period.srName", { spoken: k.spoken }),
        text: k.text,
        onOpen: () => u(!0)
      }
    ),
    /* @__PURE__ */ e(
      te,
      {
        label: d(Qt(g.size, 1)),
        onPress: () => s?.(b),
        disabled: N,
        children: /* @__PURE__ */ e(Le, { size: 24 })
      }
    ),
    v && y ? /* @__PURE__ */ e(
      de,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => s?.(y),
        children: d(ii(g.size))
      }
    ) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: k.spoken }),
    p && n.length > 1 ? /* @__PURE__ */ e(
      ai,
      {
        value: g,
        items: n,
        weekStart: r,
        onResize: (A) => {
          s?.(A), u(!1);
        },
        onDismiss: () => u(!1)
      }
    ) : null
  ] });
}
function ti({
  name: t,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: s } = Z({ onPress: a }), i = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: i, "aria-label": t, ...s, children: [
    /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ e(ht, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function ni({ text: t }) {
  return /* @__PURE__ */ e("span", { className: "mds-period-label", children: /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t) });
}
function ai({
  value: t,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: s
}) {
  const [i, l] = j(!1), o = Dn.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: d(si(m))
  }));
  return /* @__PURE__ */ c(X, { label: d("period.sheetTitle"), onDismiss: s, children: [
    o.length > 1 ? /* @__PURE__ */ e(
      gt,
      {
        label: d("period.sizeGroup"),
        leading: o,
        value: t.size === "custom" ? "" : t.size,
        onChange: (m) => {
          r(ft({ size: m, start: t.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ e(ri, { armed: i, onArm: () => l(!0) }) : null,
    i ? /* @__PURE__ */ e(we, { label: d("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function ri({ armed: t, onArm: n }) {
  const { isPressed: a, pressProps: r } = Z({ onPress: n }), s = [
    "mds-period-custom",
    t ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", className: s, "aria-pressed": t, "data-ds-check": "period-switcher", ...r, children: /* @__PURE__ */ e("span", { className: "mds-period-custom-text mds-type-body-strong", children: d("period.custom") }) });
}
function si(t) {
  return t === "day" ? "period.day" : t === "week" ? "period.week" : t === "month" ? "period.month" : "period.custom";
}
function Qt(t, n) {
  return t === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : t === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : t === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function ii(t) {
  return t === "week" ? "period.thisWeek" : t === "month" ? "period.thisMonth" : "period.today";
}
const Mo = [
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
function Fn({ label: t, value: n, min: a, max: r, onChange: s, onDismiss: i }) {
  const [l, o] = j(() => {
    const h = Ne(n) ?? We();
    return { size: "month", start: `01/${String(h.month).padStart(2, "0")}/${h.year}` };
  }), m = l.start.slice(3);
  return /* @__PURE__ */ c(X, { label: t, onDismiss: i, children: [
    /* @__PURE__ */ e(ei, { items: ["month"], value: l, onChange: o }),
    /* @__PURE__ */ e(
      Vn,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: di(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (h) => typeof h == "string" && s?.(h)
      },
      m
    )
  ] });
}
function di(t, n) {
  const a = Ne(t);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function jo({
  label: t,
  value: n,
  min: a,
  max: r,
  onChange: s,
  optional: i = !1,
  disabled: l = !1,
  state: o = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, k] = j(!1), b = [
    "mds-date-field",
    o === "error" ? "mds-date-field--error" : "",
    l ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), x = n !== void 0 ? In({ size: "day", start: n }, 0).spoken : void 0, N = x !== void 0 ? d("datePicker.srName", { label: t, date: x }) : t;
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: p, className: b, "data-ds-check": "date-picker", ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-date-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      li,
      {
        name: N,
        text: n,
        disabled: l,
        error: o === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        optional: i,
        onClearValue: () => s?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-field-error mds-type-caption", children: d("dateQuick.choose") }) : null,
    f ? /* @__PURE__ */ e(
      Fn,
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
function li({
  name: t,
  text: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  optional: l,
  onClearValue: o
}) {
  const { isPressed: m, pressProps: h } = Z({ onPress: s, disabled: a }), p = [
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
          /* @__PURE__ */ e(It, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    l && i ? /* @__PURE__ */ e(te, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ e(qe, { size: 20 }) }) : null
  ] });
}
const Co = [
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
function vt(t) {
  if (!t) return Number.NaN;
  const n = t.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s) ? Number.NaN : s * 1e4 + r * 100 + a;
}
function Ho({
  label: t,
  value: n,
  items: a,
  min: r,
  max: s,
  onChange: i,
  disabled: l = !1,
  state: o = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, k] = j(!1), b = a.some((v) => v.value === n), x = n !== void 0 && !b ? n : void 0, N = (v) => {
    const S = vt(v), A = vt(r), M = vt(s);
    return !!(Number.isFinite(S) && Number.isFinite(A) && S < A || Number.isFinite(S) && Number.isFinite(M) && S > M);
  }, y = [
    "mds-date-quick",
    o === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "date-quick-chips",
      ref: u,
      id: h,
      style: p,
      className: y,
      role: "radiogroup",
      "aria-label": t,
      "data-value": n ?? "",
      ...g,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((v) => /* @__PURE__ */ e(
            oi,
            {
              item: v,
              selected: v.value === n,
              disabled: l || N(v.value),
              onChange: i
            },
            v.value
          )),
          /* @__PURE__ */ e(
            ci,
            {
              customDate: x,
              disabled: l,
              onChange: i,
              onOpenSheet: () => k(!0)
            }
          )
        ] }),
        o === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-quick-error mds-type-caption", children: d("dateQuick.choose") }) : null,
        f ? /* @__PURE__ */ e(
          Fn,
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
function oi({
  item: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = Z({ onPress: () => r?.(t.value), disabled: a }), l = [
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
      className: l,
      "aria-checked": n,
      "aria-label": d("dateQuick.chipName", { label: t.label, value: t.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
    }
  );
}
function ci({
  customDate: t,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const s = t !== void 0, { isPressed: i, pressProps: l } = Z({
    onPress: () => s ? a?.(t) : r(),
    disabled: n
  }), o = [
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
      className: o,
      "aria-checked": s,
      "aria-label": s ? t : d("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...l,
      children: s ? /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: t }) : /* @__PURE__ */ c(z, { children: [
        /* @__PURE__ */ e(It, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: d("dateQuick.other") })
      ] })
    }
  );
}
const To = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function mi(t) {
  return t < 10 ? `0${t}` : String(t);
}
function Rn(t) {
  const n = Math.max(0, Math.min(1439, Math.round(t))), a = Math.floor(n / 60), r = n % 60, s = a < 12, l = `${a % 12 === 0 ? 12 : a % 12}:${mi(r)}`;
  return {
    text: `${l} ${d(s ? "time.am" : "time.pm")}`,
    spoken: `${l} ${d(s ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Kt = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function $o({
  label: t,
  value: n,
  step: a = 15,
  min: r,
  max: s,
  onChange: i,
  disabled: l = !1,
  state: o = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, k] = j(!1), b = n !== void 0 ? Rn(n) : void 0, x = [
    "mds-time-field",
    o === "error" ? "mds-time-field--error" : "",
    l ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: p, className: x, ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-time-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      ui,
      {
        label: t,
        formatted: b,
        disabled: l,
        error: o === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ e("span", { className: "mds-time-field-error mds-type-caption", children: d("timePicker.choose") }) : null,
    f ? /* @__PURE__ */ e(
      hi,
      {
        label: t,
        value: n,
        step: a,
        min: r,
        max: s,
        onApply: (N) => {
          i?.(N), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function ui({
  label: t,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: l
}) {
  const { isPressed: o, pressProps: m } = Z({ onPress: s, disabled: a }), h = n ? d("timePicker.srName", { label: t, time: n.spoken }) : t, p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : "",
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
          /* @__PURE__ */ e(pt, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    i ? /* @__PURE__ */ e(te, { label: d("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(qe, { size: 20 }) }) : null
  ] });
}
function hi({
  label: t,
  value: n,
  step: a,
  min: r,
  max: s,
  onApply: i,
  onDismiss: l
}) {
  const [o, m] = j(n), [h, p] = j(n !== void 0 && n >= 720 ? "pm" : "am"), u = o !== void 0 ? Rn(o) : void 0, g = h === "am", f = pi(a), k = (y) => (r === void 0 || y >= r) && (s === void 0 || y <= s), b = (y) => f.some((v) => k(yt(y, v, g))), x = (y) => Kt.some((v) => k(yt(v, y, g))), N = () => {
    o !== void 0 && i(o);
  };
  return /* @__PURE__ */ c(X, { variant: "form", label: t, onDismiss: l, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-time-sheet-value mds-type-number-lg", children: u ? u.text : d("money.missing") }) }),
    /* @__PURE__ */ e(
      gt,
      {
        label: d("time.periodGroup"),
        leading: [
          { value: "am", label: d("time.am") },
          { value: "pm", label: d("time.pm") }
        ],
        value: h,
        onChange: (y) => {
          if (p(y === "pm" ? "pm" : "am"), o === void 0) return;
          const v = Math.floor(o / 60), S = v % 12 === 0 ? 12 : v % 12, A = y === "pm" ? 12 : 0, M = S % 12 + A;
          m(M * 60 + o % 60);
        }
      }
    ),
    /* @__PURE__ */ e(
      Xt,
      {
        title: d("time.hour"),
        options: Kt.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !b(y)
        })),
        selected: o === void 0 ? void 0 : String(Math.floor(o / 60) % 12 === 0 ? 12 : Math.floor(o / 60) % 12),
        onChange: (y) => {
          const v = Number.parseInt(y, 10), S = o === void 0 ? 0 : o % 60;
          m(yt(v, S, g));
        }
      }
    ),
    /* @__PURE__ */ e(
      Xt,
      {
        title: d("time.minutes"),
        options: f.map((y) => ({
          value: String(y),
          label: y < 10 ? `0${y}` : String(y),
          disabled: !x(y)
        })),
        selected: o === void 0 ? void 0 : String(o % 60),
        onChange: (y) => {
          const v = Number.parseInt(y, 10), S = o === void 0 ? 12 : Math.floor(o / 60);
          m(S * 60 + v);
        }
      }
    ),
    /* @__PURE__ */ e(we, { label: d("timePicker.apply"), onPress: N, disabled: o === void 0, leading: !0 })
  ] });
}
function yt(t, n, a) {
  return (t % 12 + (a ? 0 : 12)) * 60 + n;
}
function pi(t) {
  const n = t > 0 && 60 % t === 0 ? t : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function Xt({
  title: t,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ e("span", { className: "mds-time-slot-title mds-type-label-strong", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": t, children: n.map((s) => /* @__PURE__ */ e(
      fi,
      {
        option: s,
        selected: s.value === a,
        onChange: r
      },
      s.value
    )) })
  ] });
}
function fi({
  option: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = Z({ onPress: () => a(t.value), disabled: t.disabled }), i = [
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
const Lo = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function gi(t) {
  return t === 1 ? d("duration.hourOne") : t === 2 ? d("duration.hourTwo") : `${t} ${t >= 3 && t <= 10 ? d("duration.hourFew") : d("duration.hourMany")}`;
}
function bi(t) {
  return t === 1 ? d("duration.minuteOne") : t === 2 ? d("duration.minuteTwo") : `${t} ${t >= 3 && t <= 10 ? d("duration.minuteFew") : d("duration.minuteMany")}`;
}
function jt(t) {
  const n = Math.max(0, Math.min(1440, Math.round(t))), a = Math.floor(n / 60), r = n % 60, s = [];
  return a > 0 && s.push(gi(a)), r === 30 && a > 0 ? s.push(d("duration.half")) : r > 0 && s.push(`${a > 0 ? d("duration.and") : ""}${bi(r)}`), s.join(" ");
}
const ki = [15, 30, 45, 60, 90, 120, 180, 240];
function Zo({
  label: t,
  value: n,
  min: a = 15,
  max: r = 720,
  step: s = 15,
  onChange: i,
  disabled: l = !1,
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = j(!1), k = [
    "mds-duration-field",
    l ? "mds-duration-field--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: p, id: m, style: h, className: k, "data-ds-check": "duration-picker", ...u, children: [
    /* @__PURE__ */ e("span", { className: "mds-duration-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      xi,
      {
        label: t,
        text: n !== void 0 ? jt(n) : void 0,
        disabled: l,
        onOpen: () => f(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    g ? /* @__PURE__ */ e(
      vi,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        step: s,
        onApply: (b) => {
          i?.(b), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function xi({
  label: t,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: s,
  onClearValue: i
}) {
  const { isPressed: l, pressProps: o } = Z({ onPress: r, disabled: a }), m = n ? d("durationPicker.srName", { label: t, duration: n }) : t, h = [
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
        ...o,
        children: /* @__PURE__ */ e("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    s ? /* @__PURE__ */ e(te, { label: d("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ e(qe, { size: 20 }) }) : null
  ] });
}
function vi({
  label: t,
  value: n,
  min: a,
  max: r,
  step: s,
  onApply: i,
  onDismiss: l
}) {
  const [o, m] = j(n), h = o !== void 0 ? jt(o) : void 0;
  return /* @__PURE__ */ c(X, { label: t, onDismiss: l, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: h ?? d("money.missing") }) }),
    /* @__PURE__ */ e("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": d("duration.common"), children: ki.map((p) => /* @__PURE__ */ e(
      yi,
      {
        label: jt(p),
        selected: o === p,
        onChange: () => m(p)
      },
      p
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ e("span", { className: "mds-duration-other-title mds-type-label-strong", children: d("duration.other") }),
      /* @__PURE__ */ e(
        $n,
        {
          label: d("duration.other"),
          value: o,
          min: a,
          max: r,
          step: s,
          onChange: (p) => m(Math.min(Math.max(p, a), r))
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: h ?? "" }),
      /* @__PURE__ */ e("span", { className: "mds-duration-other-text mds-type-body", children: h ?? "" })
    ] }),
    /* @__PURE__ */ e(
      we,
      {
        label: d("durationPicker.apply"),
        onPress: () => o !== void 0 && i(o),
        disabled: o === void 0,
        leading: !0
      }
    )
  ] });
}
function yi({
  label: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = Z({ onPress: a }), i = [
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
const Io = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function Ue({
  label: t,
  trailing: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "empty-state",
      ref: i,
      id: r,
      style: s,
      className: ["mds-empty-state", a].filter(Boolean).join(" "),
      ...l,
      children: [
        /* @__PURE__ */ e("p", { className: "mds-empty-state-sentence", children: t }),
        n ? /* @__PURE__ */ e("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const _o = ["default", "withAction"], Ni = {
  done: Sr,
  waiting: Pr
};
function wi(t) {
  let n = t.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function ne({
  size: t = "md",
  variant: n = "surface",
  value: a,
  tone: r,
  children: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = r === "done" || r === "waiting" ? Ni[r] : null, u = s ? void 0 : a ? wi(a) : void 0, g = [
    "mds-entity-mark",
    `mds-entity-mark--${t}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: m, id: l, style: o, className: g, "aria-hidden": "true", "data-ds-check": "entity-mark", ...h, children: [
    s ?? (u ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-initial", children: u }) : null),
    p ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ e(p, { size: 14 }) }) : null
  ] });
}
const Vo = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function Jt(t) {
  return t != null && typeof t != "string";
}
function Ae({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: s,
  trailing: i,
  onPress: l,
  landed: o = !1,
  disabled: m = !1,
  className: h,
  id: p,
  style: u,
  ref: g,
  ...f
}) {
  const { isPressed: k, pressProps: b } = Z({ onPress: () => l?.(), disabled: m }), x = l !== void 0, N = [
    "mds-object-row",
    Jt(t) ? "mds-object-row--icon" : "",
    k ? "mds-object-row--pressed" : "",
    o ? "mds-object-row--landed" : "",
    m ? "mds-object-row--disabled" : "",
    x ? "" : "mds-object-row--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    x ? "button" : "div",
    {
      "data-ds-check": "object-row",
      ref: g,
      id: p,
      style: u,
      type: x ? "button" : void 0,
      className: N,
      disabled: x ? m : void 0,
      ...x ? b : {},
      ...f,
      children: [
        Jt(t) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ e("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: t })
        ) : /* @__PURE__ */ e(
          ne,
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
const Do = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function H({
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
      "data-ds-check": "skeleton",
      ref: s,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${t}`, n].filter(Boolean).join(" "),
      ...i
    }
  );
}
const Fo = ["body", "caption", "hero", "mark"], Si = [0, 1, 2];
function Ro({
  label: t,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: s = !1,
  onChange: i,
  disabled: l = !1,
  state: o = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, k] = j(!1), b = [
    "mds-party-field",
    o === "error" ? "mds-party-field--error" : "",
    l ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), x = n !== void 0 ? d("party.srName", { label: t, name: n.label }) : d("party.srNone", { label: t });
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: p, className: b, ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-party-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Ai,
      {
        name: x,
        party: n,
        disabled: l,
        error: o === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ e("span", { className: "mds-party-field-error mds-type-caption", children: d("party.choose") }) : null,
    f ? /* @__PURE__ */ e(
      Pi,
      {
        label: t,
        value: n,
        items: a,
        mode: r,
        loading: s,
        onPick: (N) => {
          i?.(N), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function Ai({
  name: t,
  party: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: l
}) {
  const { isPressed: o, pressProps: m } = Z({ onPress: s, disabled: a }), h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    o ? "mds-picker-field-box--pressed" : "",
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
        children: n ? /* @__PURE__ */ c(z, { children: [
          /* @__PURE__ */ e(ne, { size: "sm", value: n.label }),
          /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    i ? /* @__PURE__ */ e(te, { label: d("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(qe, { size: 20 }) }) : null
  ] });
}
function Pi({
  label: t,
  value: n,
  items: a,
  mode: r,
  loading: s,
  onPick: i,
  onDismiss: l
}) {
  const [o, m] = j(""), h = $(null);
  O(() => {
    h.current?.querySelector("input")?.focus();
  }, []);
  const p = o.trim().toLowerCase(), u = p ? a.filter((b) => b.label.toLowerCase().includes(p)) : a, g = p && a.some((b) => b.label.trim().toLowerCase() === p), f = o.trim(), k = f !== "" && !g;
  return /* @__PURE__ */ e(X, { label: t, onDismiss: l, children: /* @__PURE__ */ c("div", { ref: h, className: "mds-party-sheet", children: [
    /* @__PURE__ */ e(
      Cn,
      {
        label: t,
        placeholder: d("search.in", { area: t }),
        value: o,
        onChange: m
      }
    ),
    s ? /* @__PURE__ */ e("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Si.map((b) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ e(H, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] }, b)) }) : u.length === 0 && !k ? a.length === 0 ? /* @__PURE__ */ e(Ue, { label: d("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": t, children: [
      k ? /* @__PURE__ */ e(
        Mi,
        {
          name: f,
          role: r,
          onPick: () => i({ value: f, label: f })
        }
      ) : null,
      u.map((b) => /* @__PURE__ */ e(
        Bi,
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
function Bi({
  party: t,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = Z({ onPress: a }), i = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("div", { className: i, role: "option", "aria-selected": n, children: /* @__PURE__ */ e(
    Ae,
    {
      label: t.label,
      caption: t.caption,
      leading: t.label,
      value: t.debt !== void 0 ? /* @__PURE__ */ e(U, { value: t.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ e(Se, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...s
    }
  ) });
}
function Mi({
  name: t,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = Z({ onPress: a }), i = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), l = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", o = d("party.add", { name: t, role: d(l) }), m = d("party.srAdd", { name: t, role: d(l) });
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "party-picker",
      type: "button",
      className: i,
      "aria-label": m,
      ...s,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ e(rt, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-party-add-text mds-type-body-strong", children: o })
      ]
    }
  );
}
const Eo = [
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
function Oo({
  label: t,
  items: n,
  value: a,
  direction: r = "out",
  onChange: s,
  disabled: i = !1,
  state: l = "idle",
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = j(!1), k = [
    "mds-fund-picker",
    l === "error" ? "mds-fund-picker--error" : "",
    i ? "mds-fund-picker--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: m, style: h, className: k, "data-count": n.length, "data-ds-check": "fund-picker", ...u, children: [
    n.length === 1 ? /* @__PURE__ */ e(ji, { fund: n[0], direction: r, disabled: i, onOpen: () => f(!0) }) : n.length <= 4 ? /* @__PURE__ */ e(
      Ci,
      {
        label: t,
        items: n,
        value: a,
        disabled: i,
        onChange: s
      }
    ) : /* @__PURE__ */ e(z, { children: /* @__PURE__ */ e(
      Ti,
      {
        label: t,
        fund: n.find((b) => b.value === a),
        disabled: i,
        onOpen: () => f(!0)
      }
    ) }),
    l === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-picker-error mds-type-caption", children: d("fund.choose") }) : null,
    g ? /* @__PURE__ */ e(
      $i,
      {
        label: t,
        items: n,
        value: a,
        onPick: (b) => {
          s?.(b), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function ji({
  fund: t,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = Z({ onPress: r, disabled: a }), l = [
    "mds-fund-single",
    s ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: l, disabled: a, ...i, children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: t.leading }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-prefix mds-type-label", children: d(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-name mds-type-body-strong", children: t.label })
  ] });
}
function Ci({
  label: t,
  items: n,
  value: a,
  disabled: r,
  onChange: s
}) {
  const { hidden: i } = xe();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-chips-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": t, children: n.map((l) => /* @__PURE__ */ e(
      Hi,
      {
        fund: l,
        selected: l.value === a,
        hidden: i,
        disabled: r,
        onChange: () => s?.(l.value)
      },
      l.value
    )) })
  ] });
}
function Hi({
  fund: t,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: s
}) {
  const { isPressed: i, pressProps: l } = Z({ onPress: s, disabled: r || t.disabled }), o = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = t.label;
  if (t.balance !== void 0) {
    const h = oe(t.balance, { hidden: a, texts: Q() });
    m = d("fund.srChip", { name: m, balance: h.aria });
  }
  return t.disabled && (m = d("fund.srChipDisabled", { name: m })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || t.disabled,
      "data-ds-exempt": "",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: t.leading }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: t.label }),
        t.balance !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ e(U, { value: t.balance }) }) : null
      ]
    }
  );
}
function Ti({
  label: t,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = Z({ onPress: r, disabled: a }), l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    s ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ e("button", { type: "button", className: l, "aria-label": t, disabled: a, ...i, children: n ? /* @__PURE__ */ c(z, { children: [
      /* @__PURE__ */ e("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function $i({
  label: t,
  items: n,
  value: a,
  onPick: r,
  onDismiss: s
}) {
  return /* @__PURE__ */ e(X, { label: t, onDismiss: s, children: /* @__PURE__ */ e("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": t, children: n.map((i) => {
    const l = i.disabled;
    return /* @__PURE__ */ e(
      Ae,
      {
        label: i.label,
        leading: i.leading,
        value: i.balance !== void 0 ? /* @__PURE__ */ e(U, { value: i.balance }) : void 0,
        trailing: i.value === a ? /* @__PURE__ */ e(Se, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: l,
        onPress: l ? void 0 : () => r(i.value)
      },
      i.value
    );
  }) }) });
}
const qo = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function Dt({
  label: t,
  caption: n,
  value: a,
  onPress: r,
  onDismiss: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = $(null);
  return O(() => {
    p.current?.focus();
  }, []), /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-confirm-sheet", i].filter(Boolean).join(" "),
      ...h,
      children: /* @__PURE__ */ c(
        X,
        {
          label: t,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ e("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ e(Mn, {}) }),
              /* @__PURE__ */ e("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: t }),
              /* @__PURE__ */ e("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ e(
                de,
                {
                  ref: p,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: d("button.back")
                }
              ),
              /* @__PURE__ */ e(de, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: r, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const zo = [
  "default",
  "focused",
  "pressed"
], Li = {
  done: wn,
  waiting: ur,
  problem: Zt,
  info: fr
}, Zi = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function ce({
  tone: t,
  label: n,
  icon: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = t === "neutral" ? null : Li[t], h = a !== void 0 ? a : m ? /* @__PURE__ */ e(m, { size: 14 }) : null, p = ["mds-status-badge", `mds-status-badge--${t}`, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { ref: l, id: s, style: i, className: p, "data-ds-check": "status-badge", ...o, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    h,
    /* @__PURE__ */ e("span", { className: "mds-status-badge-label", children: n ?? d(Zi[t]) })
  ] }, t) });
}
const Wo = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel",
  "neutralIcon"
], Ii = 5 * 1024 * 1024, _i = "image/jpeg,image/png,image/webp", Vi = ["image/jpeg", "image/png", "image/webp"], Di = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function Uo({
  label: t,
  items: n,
  max: a = 6,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: o,
  style: m,
  ref: h,
  ...p
}) {
  const [u, g] = j([]), [f, k] = j(void 0), [b, x] = j(void 0), [N, y] = j(void 0), v = $(null), S = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), A = $(""), [M, w] = j(""), P = (B) => {
    if (!B || B.length === 0) return;
    const L = [], V = [];
    for (const R of Array.from(B)) {
      if (R.size > Ii) {
        L.includes("photo.tooBig") || L.push("photo.tooBig");
        continue;
      }
      if (!Vi.includes(R.type)) {
        L.includes("photo.badType") || L.push("photo.badType");
        continue;
      }
      if (n.length + V.length >= a) {
        L.includes("photo.tooMany") || L.push("photo.tooMany");
        continue;
      }
      V.push({ value: `${R.name}-${R.size}`, url: URL.createObjectURL(R), state: "uploading" });
    }
    V.length > 0 ? (g(L.filter((R) => R !== "photo.tooMany" || V.length === 0)), A.current = d("photo.srUploading"), w(A.current), r?.([...n, ...V]), L.length > 0 && g(L)) : g(L);
  }, C = (B, L) => {
    const V = n.findIndex((G) => G.value === B), R = V + L;
    if (V < 0 || R < 0 || R >= n.length) return n;
    const K = [...n];
    return [K[V], K[R]] = [K[R], K[V]], K;
  }, T = n.find((B) => B.value === f);
  return /* @__PURE__ */ c("div", { ref: h, id: o, style: m, className: S, ...p, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": t, children: [
      n.length < a ? /* @__PURE__ */ e(
        Fi,
        {
          disabled: s,
          onOpen: () => v.current?.click()
        }
      ) : null,
      n.map((B, L) => /* @__PURE__ */ e(
        Ri,
        {
          item: B,
          index: L,
          total: n.length,
          disabled: s,
          dragging: N === B.value,
          onMenu: () => k(B.value),
          onRetry: () => r?.(
            n.map((V) => V.value === B.value ? { ...V, state: "uploading" } : V)
          ),
          onDragStart: () => y(B.value),
          onDragOver: (V) => {
            if (V !== B.value) {
              const R = n.findIndex((G) => G.value === B.value), K = n.findIndex((G) => G.value === V);
              if (R >= 0 && K >= 0) {
                const G = [...n];
                [G[R], G[K]] = [G[K], G[R]], r?.(G);
              }
            }
          },
          onDragEnd: () => y(void 0)
        },
        B.value
      ))
    ] }),
    u.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: u.map((B) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: d(Di[B]) }, B)) }) : null,
    i === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: v,
        type: "file",
        accept: _i,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (B) => {
          P(B.target.files), B.target.value = "";
        }
      }
    ),
    T ? /* @__PURE__ */ e(X, { label: t, onDismiss: () => k(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": t, children: [
      Nt(T, n) > 0 ? /* @__PURE__ */ e(Ke, { label: d("photo.makeCover"), onPress: () => {
        r?.([T, ...n.filter((B) => B.value !== T.value)]), k(void 0);
      } }) : null,
      Nt(T, n) > 0 ? /* @__PURE__ */ e(Ke, { label: d("photo.moveEarlier"), onPress: () => {
        r?.(C(T.value, -1)), k(void 0);
      } }) : null,
      Nt(T, n) < n.length - 1 ? /* @__PURE__ */ e(Ke, { label: d("photo.moveLater"), onPress: () => {
        r?.(C(T.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ e(Ke, { label: d("photo.delete"), danger: !0, onPress: () => {
        x(T.value), k(void 0);
      } })
    ] }) }) : null,
    b ? /* @__PURE__ */ e(
      Dt,
      {
        label: d("photo.confirmTitle"),
        caption: d("photo.confirmCaption"),
        value: d("photo.delete"),
        onPress: () => {
          r?.(n.filter((B) => B.value !== b)), x(void 0);
        },
        onDismiss: () => x(void 0)
      }
    ) : null
  ] });
}
function Nt(t, n) {
  return n.findIndex((a) => a.value === t.value);
}
function Fi({ disabled: t, onOpen: n }) {
  const { isPressed: a, pressProps: r } = Z({ onPress: n, disabled: t }), s = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": d("photo.add"),
      disabled: t,
      "data-ds-check": "photo-uploader",
      ...r,
      children: [
        /* @__PURE__ */ e(_t, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-photo-add-label mds-type-caption-strong", children: d("photo.add") })
      ]
    }
  );
}
function Ri({
  item: t,
  index: n,
  total: a,
  disabled: r,
  dragging: s,
  onMenu: i,
  onRetry: l,
  onDragStart: o,
  onDragOver: m,
  onDragEnd: h
}) {
  const p = n === 0, u = t.state === "uploading", g = t.state === "failed", f = p ? d("photo.srTileCover", { index: n + 1, total: a, cover: d("photo.cover") }) : d("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = Z({
    onPress: () => {
    },
    onLongPress: o,
    disabled: r || u
  }), b = [
    "mds-photo-tile",
    "mds-photo-photo",
    u ? "mds-photo-photo--uploading" : "",
    g ? "mds-photo-photo--failed" : "",
    s ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return O(() => {
    if (g) {
      const x = document.createElement("span");
      x.className = "mds-visually-hidden", x.setAttribute("role", "alert"), x.textContent = d("photo.srFailed"), document.body.appendChild(x);
      const N = window.setTimeout(() => x.remove(), 100);
      return () => {
        window.clearTimeout(N), x.remove();
      };
    }
  }, [g]), /* @__PURE__ */ c(
    "div",
    {
      className: b,
      role: "listitem",
      "aria-label": g ? d("photo.srTileFailed", { name: f }) : f,
      onPointerOver: s ? (x) => {
        const N = x.currentTarget.dataset.photo;
        N && m(N);
      } : void 0,
      "data-photo": t.value,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-photo-frame", ...s ? {} : k, onPointerUp: s ? h : void 0, children: t.url ? /* @__PURE__ */ e("img", { src: t.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ e("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        p ? /* @__PURE__ */ e("span", { className: "mds-photo-cover", children: /* @__PURE__ */ e(ce, { tone: "neutral", label: d("photo.cover") }) }) : null,
        !u && !g ? /* @__PURE__ */ e("span", { className: "mds-photo-more", children: /* @__PURE__ */ e(te, { label: d("photo.more"), onPress: i, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(Bn, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        g ? /* @__PURE__ */ e("span", { className: "mds-photo-retry", children: /* @__PURE__ */ e(te, { label: d("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(Sn, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Ke({ label: t, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: s } = Z({ onPress: a }), i = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", role: "menuitem", className: i, ...s, children: /* @__PURE__ */ e("span", { className: "mds-photo-menu-label mds-type-body-strong", children: t }) });
}
const Yo = [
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
  "disabled"
], en = 60, Ei = 50, Oi = [0.4, 0.7, 1, 0.6, 0.35];
function qi({
  value: t,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: s = !1,
  supported: i = !0,
  className: l,
  id: o,
  style: m,
  ref: h,
  ...p
}) {
  const [u, g] = j(!1), [f, k] = j(0), [b, x] = j(!0), [N, y] = j(void 0), v = $(null), S = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", l].filter(Boolean).join(" "), [A, M] = j("");
  O(() => {
    if (!u) return;
    const B = window.setInterval(() => {
      k((L) => L + 1 >= en ? (g(!1), y(d("voice.endedAtMinute")), M(d("voice.endedAtMinute")), en) : L + 1);
    }, 1e3);
    return () => window.clearInterval(B);
  }, [u]), O(() => {
    !u && f > 0 && v.current?.focus();
  }, [u, f]);
  const w = () => {
    k(0), x(!0), y(void 0), g(!0), M(d("voice.started"));
  }, P = () => {
    g(!1), (t === void 0 || t === "") && x(!1), M(d("voice.ended"));
  }, C = `${Math.floor(f / 60)}:${String(f % 60).padStart(2, "0")}`, T = f >= Ei;
  return /* @__PURE__ */ c("div", { ref: h, id: o, style: m, className: S, "data-ds-check": "voice-input", ...p, children: [
    u ? /* @__PURE__ */ c("div", { className: "mds-voice-bar", role: "status", "aria-label": d("voice.recording"), children: [
      /* @__PURE__ */ e("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Oi.map((B, L) => /* @__PURE__ */ e("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": B }, L)) }),
      /* @__PURE__ */ e("span", { className: "mds-voice-live mds-type-body", children: d("voice.recordingWord") }),
      /* @__PURE__ */ c("span", { className: T ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        C,
        T ? ` ${d("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ e(te, { label: d("voice.stop"), onPress: P, children: /* @__PURE__ */ e(ts, { size: 24 }) })
    ] }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      i ? /* @__PURE__ */ e(te, { label: d("voice.start"), onPress: w, disabled: r || n === "loading", children: /* @__PURE__ */ e(jn, { size: 24 }) }) : null,
      t !== void 0 || !b || f > 0 ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ e(
          ze,
          {
            label: d("voice.review"),
            value: t ?? "",
            onChange: a,
            disabled: r,
            ref: v
          }
        ),
        /* @__PURE__ */ e(de, { variant: "primary", onPress: () => {
        }, disabled: t === void 0 || t === "", children: d("voice.send") })
      ] }) : null
    ] }),
    b ? null : /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: d("voice.heardNothing") }),
    N ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: N }) : null,
    s ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: d("voice.permission") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: A })
  ] });
}
const Go = [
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
], tn = Oe("quality.slide-confirm-ratio"), zi = Oe("motion.hold-confirm.ms"), Wi = Oe("motion.press-cancel-px");
function Ui() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Yi = { max: 0, direction: "rtl" };
function Qo({
  label: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const h = $(null), p = $(null), [u, g] = j(0), [f, k] = j(!1), [b, x] = j(!1), [N, y] = j(!1), [v, S] = j(Yi), [A, M] = j(!1), w = $({ x: 0, moved: !1 }), P = $(void 0), C = le(() => {
    const W = h.current?.getBoundingClientRect(), ue = p.current?.getBoundingClientRect();
    if (!W || !ue || W.width <= ue.width) return v;
    const ye = {
      max: W.width - ue.width,
      direction: window.getComputedStyle(h.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (ye.max !== v.max || ye.direction !== v.direction) && S(ye), ye;
  }, [v]);
  $e(() => {
    C();
  }), $e(() => {
    if (typeof ResizeObserver > "u") return;
    const W = new ResizeObserver(() => C());
    return h.current && W.observe(h.current), () => W.disconnect();
  }, [C]);
  const T = r !== "idle", [B, L] = j(T);
  B !== T && (L(T), T || (g(0), M(!1))), O(
    () => () => window.clearTimeout(P.current),
    []
  );
  const V = () => {
    window.clearTimeout(P.current), x(!1), y(!1), M(!0), w.current.moved = !0;
    const W = C();
    g(W.max), n?.();
  }, R = () => {
    x(!0), P.current = window.setTimeout(() => {
      V();
    }, zi);
  }, K = () => {
    window.clearTimeout(P.current), x(!1);
  }, G = (W) => {
    a || r !== "idle" || (C(), w.current = { x: W.clientX, moved: !1 }, M(!1), k(!0), W.currentTarget.setPointerCapture?.(W.pointerId), R());
  }, ve = (W) => {
    if (!f) return;
    const ue = W.clientX - w.current.x;
    Math.abs(ue) > Wi && (w.current.moved = !0, K());
    const ye = v.direction === "rtl" ? -ue : ue, F = Math.min(Math.max(ye, 0), v.max);
    g(F);
  }, D = (W, ue) => {
    if (!f || (W.currentTarget.releasePointerCapture?.(W.pointerId), k(!1), K(), A)) return;
    const ye = v.max > 0 ? u / v.max : 0;
    ue && ye >= tn ? (g(v.max), V()) : (ue || (w.current.moved = !1), g(0));
  }, _ = () => {
    if (w.current.moved) {
      w.current.moved = !1;
      return;
    }
    a || r !== "idle" || f || A || (K(), y(!0));
  }, E = (W) => {
    h.current = W, typeof o == "function" ? o(W) : o && (o.current = W);
  }, I = T || A ? v.max : u, q = v.max > 0 ? I / v.max : 0, se = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    f ? "mds-slide-confirm--dragging" : "",
    b ? "mds-slide-confirm--holding" : "",
    !T && !A && q >= tn && v.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    s
  ].filter(Boolean).join(" "), ke = {
    transform: `translateX(${(v.direction === "rtl" ? -1 : 1) * I}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: f || Ui() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ c(z, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: E,
        type: "button",
        id: i,
        style: l,
        className: se,
        disabled: a,
        "aria-disabled": T || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": d("slide.srName", { label: t }),
        onClick: _,
        ...m,
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - q, 0)) },
              children: t
            }
          ),
          /* @__PURE__ */ c(
            "span",
            {
              ref: p,
              className: "mds-slide-confirm-handle",
              style: ke,
              onPointerDown: G,
              onPointerMove: ve,
              onPointerUp: (W) => D(W, !0),
              onPointerCancel: (W) => D(W, !1),
              children: [
                b ? /* @__PURE__ */ e("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ e("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Se, { size: 24 }) }) : /* @__PURE__ */ e(Le, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    N ? /* @__PURE__ */ e(
      Dt,
      {
        label: t,
        caption: d("slide.confirmCaption"),
        value: d("slide.confirmValue"),
        onPress: V,
        onDismiss: () => y(!1)
      }
    ) : null
  ] });
}
const Ko = [
  "default",
  "idle",
  "dragging",
  "past-confirm-ratio",
  "hold-filling",
  "loading",
  "done",
  "disabled"
];
function re({
  children: t,
  label: n,
  trailing: a,
  density: r = "regular",
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const h = [
    "mds-surface",
    r === "list" ? "mds-surface--list" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: o, id: i, style: l, className: h, "data-ds-check": "surface", ...m, children: [
    n || a ? /* @__PURE__ */ c("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ e("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ e("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    t
  ] });
}
const Xo = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function Ee({
  label: t,
  caption: n,
  value: a,
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: l = !1,
  optional: o = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = [
    "mds-field",
    "mds-text-field",
    i === "error" ? "mds-text-field--error" : "",
    l ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), k = h ? `${h}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: u, id: h, style: p, className: f, "data-ds-check": "text-field", ...g, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-field-label mds-type-label", htmlFor: k, children: [
      t,
      o ? /* @__PURE__ */ e("span", { className: "mds-text-field-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "input",
      {
        id: k,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: l,
        placeholder: s,
        "aria-label": h ? void 0 : t,
        "aria-invalid": i === "error" || void 0,
        onChange: (b) => r?.(b.target.value)
      }
    ),
    n ? /* @__PURE__ */ c("span", { className: i === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      i === "error" ? /* @__PURE__ */ e(Zt, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const Jo = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function wt(t) {
  let n = 0;
  return t.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const Gi = /\D+/g;
function Qi(t) {
  const n = t.replace(Gi, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function ec({
  label: t,
  unit: n,
  items: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: o,
  style: m,
  ref: h,
  ...p
}) {
  const u = wt(a), [g, f] = j(null), [k, b] = j(!1), [x, N] = j(""), [y, v] = j(""), [S, A] = j(void 0), [M, w] = j(!1), P = $(0), C = g === "new" || typeof g == "number" && g === u.length - 1, T = g === "new" ? u.length > 0 && u[u.length - 1]?.to !== void 0 ? u[u.length - 1]?.to + 1 : 1 : typeof g == "number" ? u[g]?.from ?? 1 : 1, B = (I) => {
    const q = typeof I == "number" ? u[I] : void 0;
    N(q?.to !== void 0 ? String(q.to) : ""), v(q && q.price !== null && q.price !== void 0 ? String(q.price) : ""), A(void 0), w(!1), b(!1), f(I);
  }, L = () => {
    f(null), b(!1);
  }, V = d(g === "new" ? "tier.addRow" : "tier.editRow"), R = () => {
    const I = Qi(x);
    return I === void 0 ? (A(C ? void 0 : d("tier.errorNeedEnd")), w(y === "" || Number(y) <= 0), { ok: !1 }) : I <= T ? (A(d("tier.errorBelow", { min: T })), w(y === "" || Number(y) <= 0), { ok: !1 }) : y === "" || Number(y) <= 0 ? (A(void 0), w(!0), { ok: !1 }) : (A(void 0), w(!1), { to: I, ok: !0 });
  }, K = () => {
    const { to: I, ok: q } = R();
    if (!q || g === null) return;
    const se = Number(y);
    let me;
    g === "new" ? (P.current += 1, me = [
      ...u,
      { value: `tier-${P.current}`, from: 1, to: I, price: se }
    ]) : me = u.map((ke, W) => W === g ? { ...ke, to: I, price: se } : ke), r?.(wt(me)), L();
  }, G = () => {
    if (g === null || g === "new") return;
    const I = u.filter((q, se) => se !== g);
    r?.(wt(I)), L();
  }, ve = (I) => I.to === void 0 ? d("tier.rangeUp", { from: I.from }) : `${d("tier.range", { from: I.from, to: I.to })} ${n}`, D = (I) => {
    const q = I.to === void 0 ? d("tier.srRangeUp", { from: I.from }) : `${d("tier.srRange", { from: I.from, to: I.to })} ${n}`, se = oe(I.price, { texts: Q() }).aria;
    return d("tier.srRow", { range: q, price: se });
  }, _ = u.length > 0 && u[u.length - 1]?.to === void 0, E = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    i !== "idle" ? `mds-price-tier--${i}` : "",
    s ? "mds-price-tier--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: o,
      style: m,
      className: E,
      role: "group",
      "aria-label": t,
      "aria-busy": i === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...p,
      children: [
        /* @__PURE__ */ e(xn, { hidden: !1, children: i === "loading" ? /* @__PURE__ */ e("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((I) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] }, I)) }) : u.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: s,
            "aria-label": d("tier.addFirst"),
            onClick: () => B("new"),
            children: [
              /* @__PURE__ */ e(rt, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body", children: d("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ e(re, { children: u.map((I, q) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: s,
            "aria-label": D(I),
            "data-ds-check": q === 0 ? "price-tier-row" : void 0,
            onClick: () => B(q),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: ve(I) }),
              /* @__PURE__ */ e(U, { value: I.price })
            ]
          },
          I.value
        )) }) }),
        i === "idle" && u.length > 0 && !_ ? /* @__PURE__ */ e(
          de,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: s,
            leading: /* @__PURE__ */ e(rt, { size: 20 }),
            onPress: () => B("new"),
            children: d("tier.addRow")
          }
        ) : null,
        g !== null ? /* @__PURE__ */ e(
          X,
          {
            variant: "form",
            label: V,
            headerActions: g !== "new" ? /* @__PURE__ */ e(
              te,
              {
                label: d("tier.deleteRow"),
                onPress: () => b(!0),
                children: /* @__PURE__ */ e(as, { size: 24 })
              }
            ) : void 0,
            onDismiss: L,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ e(
                Hn,
                {
                  label: d("tier.price"),
                  value: y,
                  state: M ? "error" : "idle",
                  onChange: (I) => {
                    v(I), w(!1);
                  }
                }
              ),
              /* @__PURE__ */ e(
                Ee,
                {
                  label: d("tier.from"),
                  value: String(T),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ e(
                Ee,
                {
                  label: d("tier.to"),
                  value: x,
                  state: S ? "error" : "idle",
                  caption: S ?? (C ? d("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: (I) => {
                    N(I), A(void 0);
                  }
                }
              ),
              /* @__PURE__ */ e(we, { label: d("tier.saveRow"), onPress: K })
            ] })
          }
        ) : null,
        k ? /* @__PURE__ */ e(
          Dt,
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
const tc = [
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
], Ki = "—", Xi = 3;
function Ji({ item: t }) {
  return t.value === void 0 || t.value === null || t.value === "" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: Ki }) : typeof t.value == "string" || typeof t.value == "number" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: t.value }) }) : /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: t.value });
}
function nc({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = [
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
      className: o,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...l,
      children: n === "loading" ? Array.from({ length: Xi }, (m, h) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
        /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "body" }) })
      ] }, h)) : t.map((m, h) => /* @__PURE__ */ c(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": h === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", children: m.label }),
            /* @__PURE__ */ e(Ji, { item: m })
          ]
        },
        m.label
      ))
    }
  );
}
const ac = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], En = "—", ed = 3;
function On(t) {
  return typeof t == "number" ? !0 : fn(t) && t.type === U;
}
function td(t) {
  const n = t.reduce((r, s) => Math.max(r, s.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let s = !0;
    for (const i of t) {
      const l = i[r];
      if (!(l == null || l === "") && !On(l)) {
        s = !1;
        break;
      }
    }
    a.push(s);
  }
  return a;
}
function nd({ cell: t, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return t == null || t === "" ? /* @__PURE__ */ e("td", { className: `${a} mds-data-table-cell--missing`, children: En }) : typeof t == "number" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: t }) }) : typeof t == "string" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "auto", className: "mds-data-table-text", children: t }) }) : /* @__PURE__ */ e("td", { className: a, children: t });
}
function rc({
  label: t,
  items: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const [m, h] = j(!1), p = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), u = n.length > 0, g = u ? n[0] : [], f = a === "loading" || a === "empty" ? [] : n.slice(1), k = td(f), b = a === "empty" || a === "idle" && n.length <= 1, x = Math.max(g.length, 3), N = g.length > 0 ? g.length : 1, y = f.length > 0 && f[0].every((v) => On(v));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: p,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...o,
      children: /* @__PURE__ */ e(re, { className: "mds-data-table-surface", children: /* @__PURE__ */ e(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (v) => h(v.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ e("caption", { className: "mds-visually-hidden", children: t }),
            u ? /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: g.map((v) => /* @__PURE__ */ e("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: String(v) }) }, String(v))) }) }) : null,
            /* @__PURE__ */ e("tbody", { children: a === "loading" ? Array.from({ length: ed }, (v, S) => /* @__PURE__ */ e("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: x }, (A, M) => /* @__PURE__ */ e("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ e(H, { variant: "body" }) }, M)) }, S)) : b ? /* @__PURE__ */ e("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ e(
              "td",
              {
                colSpan: N,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: En
              }
            ) }) : f.map((v, S) => /* @__PURE__ */ e(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": S === 0 && y ? "data-table-row" : void 0,
                children: v.map((A, M) => /* @__PURE__ */ e(nd, { cell: A, numeric: k[M] ?? !1 }, M))
              },
              `${S}-${v.map((A) => typeof A == "object" ? "" : String(A)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const sc = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function ad({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = Ce(), u = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: l, style: o, className: u, "data-ds-check": "disclosure", ...h, children: [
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
          /* @__PURE__ */ e("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ht, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ e("div", { className: "mds-disclosure-content", id: p, children: s }) : null
  ] });
}
const ic = [
  "default",
  "closed",
  "open",
  "open-with-count"
], nn = 5, rd = 3;
function qn() {
  return /* @__PURE__ */ e("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function an({ events: t, keyPrefix: n }) {
  const a = [];
  let r;
  for (const s of t)
    a.push(s.day !== void 0 && s.day !== r), r = s.day;
  return /* @__PURE__ */ e(z, { children: t.map((s, i) => /* @__PURE__ */ c(gn, { children: [
    a[i] ? /* @__PURE__ */ e("li", { className: "mds-activity-day mds-type-label-strong", children: s.day }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": i === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ e(qn, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text mds-type-body", children: s.text }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time mds-type-caption", children: s.time })
        ]
      }
    )
  ] }, `${n}-${i}-${s.day ?? ""}`)) });
}
function dc({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const [o, m] = j(!1);
  if (n === "empty" || n === "idle" && t.length === 0)
    return null;
  const h = ["mds-activity-log", a].filter(Boolean).join(" "), p = n === "loading" ? [] : t.slice(0, nn), u = n === "loading" ? [] : t.slice(nn);
  return /* @__PURE__ */ c(
    "ol",
    {
      ref: i,
      id: r,
      style: s,
      className: h,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...l,
      children: [
        n === "loading" ? Array.from({ length: rd }, (g, f) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ e(qn, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text", children: /* @__PURE__ */ e(H, { variant: "body" }) }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
        ] }, f)) : /* @__PURE__ */ e(an, { events: p, keyPrefix: "top" }),
        u.length > 0 ? /* @__PURE__ */ e("li", { className: "mds-activity-more", children: /* @__PURE__ */ e(
          ad,
          {
            label: d("activity.fullLog"),
            caption: String(u.length),
            selected: o,
            onChange: m,
            children: /* @__PURE__ */ e("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ e(an, { events: u, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const lc = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function zn({
  label: t,
  caption: n,
  countTone: a = "neutral",
  onPress: r,
  children: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = s == null, { isPressed: u, pressProps: g } = Z({ onPress: () => r?.(), disabled: p }), f = !p && r !== void 0, k = ["mds-section", i].filter(Boolean).join(" "), b = ["mds-section-count", a === "waiting" ? "mds-section-count--waiting" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: m, id: l, style: o, className: k, "data-ds-check": "section", ...h, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ e("h2", { className: "mds-section-title mds-type-title-section", children: t }),
      n !== void 0 ? /* @__PURE__ */ e("span", { className: b, children: n }) : null,
      f ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", u ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...g,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-section-see-all-label", children: d("button.all") }),
            /* @__PURE__ */ e(Le, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    s
  ] });
}
const oc = [
  "default",
  "withCount",
  "waitingCount",
  "withSeeAll",
  "empty"
];
function je(t) {
  return t == null || typeof t == "boolean" ? "" : typeof t == "string" || typeof t == "number" ? String(t) : Array.isArray(t) ? t.map(je).join(" ") : fn(t) ? je(t.props.children) : "";
}
function sd({
  item: t,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: s, pressProps: i } = Z({ onPress: () => a?.(t), disabled: n }), l = ["mds-linked-chip", s ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "link",
      className: l,
      "aria-label": je(t.label),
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
function id({
  item: t,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: s, pressProps: i } = Z({
    onPress: () => a?.(t),
    onLongPress: () => r?.(t),
    disabled: n
  }), l = ["mds-linked-row", s ? "mds-linked-row--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      role: "button",
      tabIndex: 0,
      className: l,
      "aria-label": je(t.label),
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
function dd({
  types: t,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: s
}) {
  const [i, l] = j(t[0]?.value ?? ""), [o, m] = j(""), h = o.trim().toLowerCase(), p = n.filter((u) => t.length > 0 && i !== "" && u.mode !== void 0 && u.mode !== i ? !1 : h === "" || je(u.label).toLowerCase().includes(h));
  return /* @__PURE__ */ e(X, { label: d("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    t.length > 0 ? /* @__PURE__ */ e(
      gt,
      {
        leading: t.map((u) => ({ value: u.value, label: u.label })),
        value: i,
        onChange: l,
        label: d("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ e(
      Cn,
      {
        label: d("linked.add"),
        placeholder: d("search.in", { area: d("linked.section") }),
        value: o,
        onChange: m
      }
    ) : null,
    p.length === 0 ? /* @__PURE__ */ e("p", { className: "mds-linked-empty mds-type-body", children: d("linked.nothing") }) : /* @__PURE__ */ e("div", { className: "mds-linked-candidates", role: "list", "aria-label": d("linked.add"), children: p.map((u) => /* @__PURE__ */ e(gn, { children: /* @__PURE__ */ e(
      ld,
      {
        item: u,
        linked: a.some((g) => g.value === u.value),
        onPick: () => s(u)
      }
    ) }, u.value)) })
  ] }) });
}
function ld({
  item: t,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = Z({ onPress: a }), i = [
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
      "aria-label": je(t.label),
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
function od({
  item: t,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ e(X, { label: je(t.label), onDismiss: n, children: /* @__PURE__ */ e("div", { className: "mds-linked-menu", role: "menu", "aria-label": d("linked.unlink"), children: /* @__PURE__ */ e(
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
function cc({
  items: t,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: s,
  onChange: i,
  disabled: l,
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = j(!1), [k, b] = j(null);
  if (n === "sm" && t.length === 0)
    return null;
  const x = [
    "mds-linked",
    /* Full literals (not a template) so the registry knows both roots. */
    n === "md" ? "mds-linked--md" : "mds-linked--sm",
    o
  ].filter(Boolean).join(" ");
  return n === "sm" ? /* @__PURE__ */ e(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: x,
      "data-ds-check": "linked-objects",
      ...u,
      children: /* @__PURE__ */ e("div", { className: "mds-linked-scroll", role: "list", "aria-label": d("linked.section"), children: t.map((N, y) => /* @__PURE__ */ e(
        sd,
        {
          item: N,
          disabled: l,
          onPress: s,
          probe: y === 0
        },
        N.value
      )) })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: x,
      "data-ds-check": "linked-objects",
      ...u,
      children: [
        t.length > 0 ? /* @__PURE__ */ e(zn, { label: d("linked.section"), caption: t.length, children: /* @__PURE__ */ e(re, { children: t.map((N) => /* @__PURE__ */ e(
          id,
          {
            item: N,
            disabled: l,
            onPress: s,
            onLongPress: b
          },
          N.value
        )) }) }) : null,
        /* @__PURE__ */ e("div", { className: "mds-linked-add", children: /* @__PURE__ */ e(
          de,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ e(Ss, { size: 20 }),
            disabled: l,
            "data-ds-exempt": l ? void 0 : "",
            onPress: () => f(!0),
            children: d("linked.add")
          }
        ) }),
        g ? /* @__PURE__ */ e(
          dd,
          {
            types: a,
            linkable: r,
            linked: t,
            onDismiss: () => f(!1),
            onLink: (N) => {
              f(!1), i?.([...t, N]);
            }
          }
        ) : null,
        k ? /* @__PURE__ */ e(
          od,
          {
            item: k,
            onDismiss: () => b(null),
            onUnlink: () => {
              b(null), i?.(t.filter((N) => N.value !== k.value));
            }
          }
        ) : null
      ]
    }
  );
}
const mc = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], cd = {
  offline: An,
  locked: at,
  info: Pn,
  // The waiting tone's own drawing (23.23's tone-waiting = Clock) at the
  // banner's Regular 20 register.
  waiting: pt
  // neutral carries no icon (23.23's tone-neutral — the StatusBadge
  // precedent): the reminder card's text starts the card.
};
function Wn({
  tone: t,
  label: n,
  placement: a = "pinned",
  actions: r,
  trailing: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = cd[t];
  let u = r;
  r && r.length > 2 && (process.env.NODE_ENV !== "production" && console.warn("InlineBanner: at most two actions render (MANAGE 3.6) — the rest are cut."), u = r.slice(0, 2));
  const g = [
    "mds-inline-banner",
    `mds-inline-banner--${t}`,
    a === "inline" ? "mds-inline-banner--inline" : "",
    u && u.length > 0 ? "mds-inline-banner--actions" : "",
    i
  ].filter(Boolean).join(" "), f = p ? /* @__PURE__ */ e(p, {}) : null, k = /* @__PURE__ */ e("span", { className: "mds-inline-banner-text", children: n });
  return !u || u.length === 0 ? /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "inline-banner",
      ref: m,
      id: l,
      style: o,
      className: g,
      role: "status",
      ...h,
      children: [
        f,
        k,
        s ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: s }) : null
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: g,
      role: "status",
      ...h,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-inline-banner-row", children: [
          f,
          k,
          s ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: s }) : null
        ] }),
        /* @__PURE__ */ e("div", { className: "mds-inline-banner-actions", children: u.map((b, x) => /* @__PURE__ */ e(
          de,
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
const uc = [
  "offline",
  "locked",
  "info",
  "withAction",
  "waiting",
  "neutral",
  "inline",
  "withActions"
];
function md({
  label: t,
  caption: n,
  leading: a,
  onRetry: r,
  state: s = "idle",
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = ["mds-error", i].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: p,
      "data-ds-check": "error-state",
      ...h,
      children: /* @__PURE__ */ e(
        Wn,
        {
          tone: "locked",
          label: `${d("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ e(
            de,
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
      id: l,
      style: o,
      className: p,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...h,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ e(An, { size: 24 }) }),
        /* @__PURE__ */ e("p", { className: "mds-error-sentence", children: t ?? d("errorState.offline") }),
        r ? /* @__PURE__ */ e("div", { className: "mds-error-action", children: /* @__PURE__ */ e(
          de,
          {
            variant: "secondary",
            "data-ds-exempt": "",
            leading: /* @__PURE__ */ e(Sn, { size: 20 }),
            loading: s === "loading",
            onPress: r,
            children: d("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const hc = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function ud({
  label: t,
  leading: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-permission", a].filter(Boolean).join(" "),
      "data-ds-check": "permission-notice",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ e(at, { size: 20 }) }),
        /* @__PURE__ */ e("p", { className: "mds-permission-sentence", children: t ?? d("permissionNotice.sentence") })
      ]
    }
  );
}
const pc = [
  "default",
  "inSurface"
];
function fc({
  label: t,
  leading: n,
  value: a,
  trailing: r,
  state: s = "idle",
  onRetry: i,
  headerActions: l,
  onDismiss: o,
  onClosed: m,
  children: h,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...k
}) {
  const b = $(null);
  O(() => {
    if (s !== "idle") return;
    const y = b.current;
    if (!y || typeof document > "u" || typeof y.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const A = document.activeElement?.querySelector(".mds-entity-mark");
    if (!A || A === y) return;
    const M = A.getBoundingClientRect(), w = y.getBoundingClientRect();
    if (M.width < 1 || M.height < 1 || w.width < 1 || w.height < 1) return;
    const P = M.left + M.width / 2 - (w.left + w.width / 2), C = M.top + M.height / 2 - (w.top + w.height / 2), T = M.width / w.width, B = M.height / w.height;
    if (Math.abs(P) < 1 && Math.abs(C) < 1 && Math.abs(T - 1) < 0.02) return;
    const L = getComputedStyle(document.documentElement), V = parseFloat(L.getPropertyValue("--mds-motion-emphasized-ms")) || 360, R = L.getPropertyValue("--mds-motion-emphasized-ease").trim() || "ease";
    y.animate(
      [
        { transform: `translate(${P}px, ${C}px) scale(${T}, ${B})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: V, easing: R, fill: "backwards" }
    );
  }, [s]);
  const x = ["mds-object-sheet", p].filter(Boolean).join(" ");
  return s === "error" ? /* @__PURE__ */ e(
    X,
    {
      label: t,
      onDismiss: o,
      onClosed: m,
      className: x,
      id: u,
      style: g,
      ref: f,
      "data-ds-check": "object-sheet",
      ...k,
      children: /* @__PURE__ */ e(md, { onRetry: i })
    }
  ) : s === "loading" ? /* @__PURE__ */ c(
    X,
    {
      label: t,
      onDismiss: o,
      onClosed: m,
      className: x,
      id: u,
      style: g,
      ref: f,
      "data-ds-check": "object-sheet",
      ...k,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-object-header mds-object-header--loading", "aria-busy": "true", children: [
          /* @__PURE__ */ e(H, { variant: "mark" }),
          /* @__PURE__ */ c("div", { className: "mds-object-header-main", children: [
            /* @__PURE__ */ e(H, { variant: "body" }),
            /* @__PURE__ */ e(H, { variant: "caption" })
          ] })
        ] }),
        /* @__PURE__ */ e(re, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] }) }),
        /* @__PURE__ */ e(re, { "aria-busy": "true", children: /* @__PURE__ */ c("div", { className: "mds-object-skeleton-lines", children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] }) })
      ]
    }
  ) : /* @__PURE__ */ e(
    X,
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
      headerActions: l,
      onDismiss: o,
      onClosed: m,
      className: x,
      id: u,
      style: g,
      ref: f,
      "data-ds-check": "object-sheet",
      ...k,
      children: s === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ e(re, { children: /* @__PURE__ */ e(ud, {}) })
      ) : h
    }
  );
}
const gc = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function Un({
  size: t = "md",
  state: n = "loading",
  onRetry: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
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
      id: s,
      style: i,
      className: m,
      "data-ds-check": "google-slot",
      "aria-busy": n === "busy" || n === "loading" ? "true" : void 0,
      ...o,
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
            /* @__PURE__ */ e(Pe, { size: 16 }),
            /* @__PURE__ */ e("span", { children: d("googleSlot.error") })
          ] }) : /* @__PURE__ */ c("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ e(Pe, { size: 16 }),
            /* @__PURE__ */ e("span", { children: d("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const bc = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function kc({
  size: t = "md",
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const l = [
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
      className: l,
      role: "img",
      "aria-label": d("lockedDetails.srCompact"),
      "data-ds-check": "locked-details",
      ...i,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-locked-shape mds-locked-shape--price", "aria-hidden": "true" }),
        /* @__PURE__ */ e(at, { size: 16, className: "mds-locked-icon" })
      ]
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: l,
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
          /* @__PURE__ */ e(at, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ e("p", { className: "mds-locked-sentence", children: d("lockedDetails.sentence") }),
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("lockedDetails.srFull") }),
          /* @__PURE__ */ e("div", { className: "mds-locked-slot", children: /* @__PURE__ */ e(Un, {}) })
        ] })
      ]
    }
  );
}
const xc = [
  "default",
  "compact"
], rn = ["today", "earlier"];
function sn() {
  return /* @__PURE__ */ c("div", { className: "mds-notification-skel-row", children: [
    /* @__PURE__ */ e(H, { variant: "mark" }),
    /* @__PURE__ */ c("span", { className: "mds-notification-skel-lines", children: [
      /* @__PURE__ */ e(H, { variant: "body" }),
      /* @__PURE__ */ e(H, { variant: "caption" })
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-notification-skel-time", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
  ] });
}
function vc({
  items: t,
  state: n = "idle",
  onPress: a,
  onDismiss: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const [h, p] = j(() => /* @__PURE__ */ new Set()), [u, g] = j(() => /* @__PURE__ */ new Set()), f = $(/* @__PURE__ */ new Set());
  O(
    () => () => {
      for (const y of f.current) clearTimeout(y);
    },
    []
  );
  const k = (y) => {
    if (y.unread === !0 && !h.has(y.value)) {
      const v = new Set(h);
      if (v.add(y.value), p(v), !(typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        const A = new Set(u);
        A.add(y.value), g(A);
        const M = typeof document < "u" && parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--mds-motion-quick-ms")
        ) || 160, w = setTimeout(() => {
          f.current.delete(w), g((P) => {
            const C = new Set(P);
            return C.delete(y.value), C;
          });
        }, M);
        f.current.add(w);
      }
    }
    a?.(y);
  }, b = $(null);
  O(() => {
    if (n === "loading") return;
    const y = b.current;
    if (!y) return;
    const v = y.closest(".mds-sheet-body");
    if (!v) return;
    const S = () => {
      const A = v.getBoundingClientRect().top;
      for (const M of y.querySelectorAll(".mds-notification-head")) {
        const w = v.scrollTop > 0 && M.getBoundingClientRect().top <= A + 1;
        M.classList.toggle("mds-notification-head--stuck", w);
      }
    };
    return S(), v.addEventListener("scroll", S, { passive: !0 }), window.addEventListener("resize", S), () => {
      v.removeEventListener("scroll", S), window.removeEventListener("resize", S);
    };
  }, [n, t]);
  const x = ["mds-notification-center", s].filter(Boolean).join(" ");
  if (n === "empty")
    return /* @__PURE__ */ e(
      X,
      {
        label: d("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: x,
        id: i,
        style: l,
        ref: o,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e(Ue, { label: d("notify.empty") })
      }
    );
  if (n === "loading")
    return /* @__PURE__ */ e(
      X,
      {
        label: d("sheet.notificationsTitle"),
        variant: "full",
        onDismiss: r,
        className: x,
        id: i,
        style: l,
        ref: o,
        "data-ds-check": "notification-center",
        ...m,
        children: /* @__PURE__ */ e("div", { "aria-busy": "true", className: "mds-notification-center-content", children: rn.map((y) => /* @__PURE__ */ c("div", { className: "mds-notification-group", children: [
          /* @__PURE__ */ e("div", { className: "mds-notification-head mds-notification-head--skeleton", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
          /* @__PURE__ */ c(re, { "aria-hidden": "true", children: [
            /* @__PURE__ */ e(sn, {}),
            /* @__PURE__ */ e(sn, {})
          ] })
        ] }, y)) })
      }
    );
  const N = rn.map((y) => ({
    key: y,
    items: t.filter((v) => (v.mode ?? "today") === y)
  })).filter((y) => y.items.length > 0);
  return /* @__PURE__ */ e(
    X,
    {
      label: d("sheet.notificationsTitle"),
      variant: "full",
      onDismiss: r,
      className: x,
      id: i,
      style: l,
      ref: o,
      "data-ds-check": "notification-center",
      ...m,
      children: /* @__PURE__ */ e("div", { className: "mds-notification-center-content", ref: b, children: N.map((y) => /* @__PURE__ */ c("section", { className: "mds-notification-group", children: [
        /* @__PURE__ */ c("h3", { className: "mds-notification-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-notification-head-title mds-type-label-strong", children: d(y.key === "today" ? "title.today" : "notify.earlier") }),
          /* @__PURE__ */ e("span", { className: "mds-notification-head-count mds-type-amount-row", children: y.items.length })
        ] }),
        /* @__PURE__ */ e(re, { children: y.items.map((v) => {
          const S = v.unread === !0 && !h.has(v.value), A = u.has(v.value);
          return (
            /* §1.23-7: the unread state rides the row's own NAME —
               a visually-hidden prefix inside the title (the
               DataTable caption pattern), so a Money node inside
               the line keeps reading its own words in the name. */
            /* @__PURE__ */ e(
              Ae,
              {
                leading: v.leading,
                label: S ? /* @__PURE__ */ c(z, { children: [
                  /* @__PURE__ */ c("span", { className: "mds-visually-hidden", children: [
                    d("sr.unread"),
                    "، "
                  ] }),
                  v.label
                ] }) : v.label,
                value: S || A ? /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-notification-dot" + (A ? " mds-notification-dot--out" : ""),
                    "aria-hidden": "true"
                  }
                ) : void 0,
                caption: v.time,
                className: "mds-notification-row" + (S ? "" : " mds-notification-row--read"),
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
const yc = [
  "default",
  "loading",
  "empty",
  "pressedRead"
], Xe = "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z";
function hd() {
  return /* @__PURE__ */ e(
    "svg",
    {
      className: "mds-guest-mark",
      viewBox: "0 0 224 224",
      role: "img",
      "aria-label": "Micro",
      "data-ds-check": "guest-mark",
      children: /* @__PURE__ */ c("g", { transform: "translate(16 16)", children: [
        /* @__PURE__ */ e("g", { transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { d: Xe, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { d: Xe, fill: "var(--mds-color-brand-signal)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { d: Xe, fill: "var(--mds-color-brand-logo)" }) }),
        /* @__PURE__ */ e("g", { transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { d: Xe, fill: "var(--mds-color-brand-data)" }) })
      ] })
    }
  );
}
function Nc({
  children: t,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const l = $(null), [o, m] = j(!1);
  O(() => {
    const p = l.current;
    if (!p) return;
    const u = () => m(p.scrollTop > 0);
    return u(), p.addEventListener("scroll", u, { passive: !0 }), () => p.removeEventListener("scroll", u);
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
            className: "mds-guest-bar" + (o ? " mds-guest-bar--scrolled" : ""),
            role: "banner",
            children: [
              /* @__PURE__ */ e(hd, {}),
              /* @__PURE__ */ e(Un, { size: "sm" })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "mds-guest-content", ref: l, children: t })
      ]
    }
  );
}
const wc = [
  "default",
  "scrolled"
];
function Yn({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: l,
  style: o,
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
      "data-ds-check": "filter-chips",
      ref: m,
      id: l,
      style: o,
      className: ["mds-filter-chips", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...h,
      children: t.map((u) => /* @__PURE__ */ e(
        pd,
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
function pd({
  chip: t,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: s, pressProps: i } = Z({ onPress: () => r(t.value), disabled: a }), l = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: l,
      "aria-pressed": n === !0,
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: [
        n ? /* @__PURE__ */ e(Se, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
      ]
    }
  );
}
const Sc = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function lt({ children: t, className: n, id: a, style: r, ref: s, ...i }) {
  return /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "well",
      ref: s,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      ...i,
      children: t
    }
  );
}
const Ac = [
  "default",
  "inSurface"
], ot = 80, Gn = he.size["dot-signal"] / 2, fd = he.border["signal-line"], Ie = Gn + fd / 2;
function gd(t, n) {
  const a = t.length, r = Math.min(...t), i = Math.max(...t) - r, l = (h) => a === 1 ? ot - Ie : Ie + h / (a - 1) * (ot - 2 * Ie), o = (h) => i === 0 ? n / 2 : Ie + (1 - (h - r) / i) * (n - 2 * Ie);
  return { points: t.map((h, p) => `${l(p).toFixed(2)},${o(h).toFixed(2)}`).join(" "), endX: l(a - 1), endY: o(t[a - 1]) };
}
function Qn({
  values: t,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: s,
  fullWidth: i = !1
}) {
  const l = s ?? he.size["sparkline-height"], o = !r && t.length >= 1 ? gd(t, l) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${ot} ${l}`,
      width: i ? "100%" : ot,
      height: l,
      preserveAspectRatio: i ? "none" : void 0,
      focusable: "false",
      children: [
        o && t.length >= 2 ? /* @__PURE__ */ e(
          "polyline",
          {
            className: n,
            points: o.points,
            vectorEffect: i ? "non-scaling-stroke" : void 0
          }
        ) : null,
        o ? i ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ e(
            "path",
            {
              className: a,
              d: `M ${o.endX.toFixed(2)} ${o.endY.toFixed(2)} L ${o.endX.toFixed(2)} ${o.endY.toFixed(2)}`,
              strokeWidth: he.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ e("circle", { className: a, cx: o.endX, cy: o.endY, r: Gn }) : null
      ]
    }
  );
}
function Pc({
  leading: t,
  label: n,
  state: a = !1,
  caption: r,
  value: s,
  trailing: i,
  draft: l,
  tone: o = "start",
  onPress: m,
  disabled: h = !1,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...k
}) {
  const { isPressed: b, pressProps: x } = Z({ onPress: () => m?.(), disabled: h }), { hidden: N } = xe(), y = l !== void 0, v = s != null && typeof s != "string", S = s === void 0 ? Q().missingGlyph : v ? s : N && y ? Q().hiddenGlyph : s, A = [
    "mds-tile",
    `mds-tile--${o}`,
    b ? "mds-tile--pressed" : "",
    h ? "mds-tile--disabled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "tile",
      ref: f,
      id: u,
      style: g,
      type: "button",
      className: A,
      disabled: h,
      "data-ds-exempt": h ? void 0 : "",
      ...x,
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          t ? /* @__PURE__ */ e("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ e("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          l ? /* @__PURE__ */ e("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
            Qn,
            {
              values: l,
              hidden: N,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-value", children: v ? S : /* @__PURE__ */ e("bdi", { dir: "ltr", children: S }) }),
          i ? /* @__PURE__ */ e("span", { className: "mds-tile-line mds-type-caption", children: i }) : null
        ] })
      ]
    }
  );
}
const Bc = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function bd(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function kd({ value: t }) {
  const { hidden: n } = xe(), r = t === void 0 ? Q().missingGlyph : n ? Q().hiddenGlyph : null, { whole: s, cents: i } = bd(t ?? Q().missingGlyph), o = (t ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ e("span", { className: `mds-hero-value ${o}`, "data-ds-check": "hero-surface", children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ e("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(z, { children: [
    /* @__PURE__ */ e("span", { className: "mds-hero-value-whole", children: s }),
    i ? /* @__PURE__ */ e("span", { className: "mds-hero-value-cents", children: i }) : null
  ] }) }) });
}
function xd({ values: t }) {
  const { hidden: n } = xe();
  return /* @__PURE__ */ e("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
    Qn,
    {
      values: t,
      hidden: n,
      height: he.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function Mc({
  label: t,
  value: n,
  trailing: a,
  direction: r,
  debt: s,
  draft: i,
  onDismiss: l,
  onChange: o,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const { isPressed: f, pressProps: k } = Z({ onPress: () => l?.() }), { hidden: b } = xe(), x = b && n !== void 0, N = ["mds-hero-surface", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: u, id: h, style: p, className: N, ...g, children: [
    /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ e("span", { className: "mds-hero-label", children: t }),
      /* @__PURE__ */ e(Ts, { className: "mds-hero-toggle", onChange: o })
    ] }),
    /* @__PURE__ */ c("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ c("span", { className: "mds-hero-visual", "aria-hidden": x || void 0, children: [
        /* @__PURE__ */ e(kd, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-hero-unit", children: a }) : null
      ] }, x ? "hidden" : "shown"),
      x ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: Q().hidden }) : null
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
            className: ["mds-hero-source", f ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...k,
            children: s
          }
        ) : null
      ] })
    ) : null,
    i ? /* @__PURE__ */ e(xd, { values: i }) : null
  ] });
}
const jc = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function Cc({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: s,
  state: i,
  href: l,
  children: o,
  onPress: m,
  disabled: h = !1,
  className: p,
  id: u,
  style: g,
  ref: f,
  ...k
}) {
  const { isPressed: b, pressProps: x } = Z({ onPress: () => m?.(), disabled: h }), N = m !== void 0 || l !== void 0, y = o != null, v = l ? "a" : N ? "button" : "div", S = [
    "mds-object-card",
    b ? "mds-object-card--pressed" : "",
    h ? "mds-object-card--disabled" : "",
    y ? "mds-object-card--with-action" : "",
    N ? "" : "mds-object-card--passive",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: f, id: u, style: g, className: ["mds-object-card-wrap", h ? "mds-object-card-wrap--disabled" : "", p].filter(Boolean).join(" "), ...k, "data-ds-check": "object-card", children: [
    /* @__PURE__ */ c(
      v,
      {
        className: S,
        href: l,
        type: v === "button" ? "button" : void 0,
        disabled: v === "button" ? h : void 0,
        ...N ? x : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ e(ne, { size: "lg", tone: n, value: typeof t == "string" ? t : a, children: typeof t == "string" ? void 0 : t }),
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
    y ? /* @__PURE__ */ e("span", { className: "mds-object-card-action", children: o }) : null
  ] });
}
const Hc = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function vd(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function yd({
  label: t,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: s,
  debt: i,
  onDismiss: l,
  loading: o = !1,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const { isPressed: f, pressProps: k } = Z({ onPress: () => l?.() }), { hidden: b } = xe(), x = b && a !== void 0 && a !== null && !o, { whole: N, cents: y } = vd(x ? "—" : a ?? "—"), v = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: h, style: p, className: v, ...g, children: [
    /* @__PURE__ */ e("span", { className: "mds-metric-label mds-type-label", children: t }),
    /* @__PURE__ */ e("p", { className: "mds-metric-amount", children: o ? /* @__PURE__ */ e("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : x ? /* @__PURE__ */ c(z, { children: [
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
            /* @__PURE__ */ e("bdi", { dir: "ltr", children: /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: Q().hiddenGlyph }) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: Q().hidden })
    ] }) : /* @__PURE__ */ c(z, { children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: N }),
            y ? /* @__PURE__ */ e("span", { className: "mds-metric-value-cents", children: y }) : null
          ] })
        }
      ),
      r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    s && !o ? /* @__PURE__ */ e("p", { className: "mds-metric-diff", children: s }) : null,
    i && !o ? /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", f ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...k,
        children: i
      }
    ) : null
  ] });
}
const Tc = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Nd({ size: t, ...n }) {
  return /* @__PURE__ */ e(yd, { ...n, size: "sm", className: ["mds-metric-small", n.className].filter(Boolean).join(" ") });
}
const $c = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Lc({
  selected: t = !1,
  onPress: n,
  onLongPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const { isPressed: m, pressProps: h } = Z({ onPress: n, onLongPress: a }), p = d(t ? "sr.askUnread" : "sr.ask"), u = ["mds-ask-button", m ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "ask-button",
      ref: l,
      id: s,
      style: i,
      type: "button",
      className: u,
      "aria-label": p,
      ...o,
      ...h,
      children: [
        /* @__PURE__ */ e(mt, { size: 28 }),
        t ? /* @__PURE__ */ e("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Zc = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function Ic({
  value: t = 0,
  label: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const { isPressed: m, pressProps: h } = Z({ onPress: a }), p = Tt(t, bn.unread), u = n ?? (t > 0 ? d("sr.notificationsCount", { counted: p }) : d("sr.notifications")), g = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    t > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "notifications-button",
      ref: l,
      id: s,
      style: i,
      type: "button",
      className: g,
      "aria-label": u,
      ...o,
      ...h,
      children: [
        /* @__PURE__ */ e(Ta, {}),
        t > 0 ? /* @__PURE__ */ e("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const _c = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function Vc({
  label: t,
  caption: n,
  locked: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const { isPressed: h, pressProps: p } = Z({ onPress: r }), u = [
    "mds-project-switcher",
    h ? "mds-project-switcher--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      "data-ds-check": "project-switcher",
      ref: o,
      id: i,
      style: l,
      type: "button",
      className: u,
      ...m,
      ...p,
      children: [
        /* @__PURE__ */ e(ne, { size: "sm", variant: "canvas", value: t }),
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-project-switcher-name mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-role", children: n }) : null
        ] }),
        a ? null : /* @__PURE__ */ e(ht, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const Dc = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function Fc({
  leading: t,
  trailing: n,
  caption: a = !1,
  label: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  children: m,
  ...h
}) {
  const p = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "context-bar",
      ref: o,
      id: i,
      style: l,
      className: p,
      role: "banner",
      "aria-label": r,
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-context-bar-start", children: t ?? m }),
        /* @__PURE__ */ e("div", { className: "mds-context-bar-end", children: n })
      ]
    }
  );
}
const Rc = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function Ec({
  label: t,
  selected: n = !1,
  leading: a,
  onPress: r,
  className: s,
  ref: i,
  ...l
}) {
  const { isPressed: o, pressProps: m } = Z({ onPress: r }), h = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    o ? "mds-tab--pressed" : "",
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
      ...l,
      ...m,
      children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ e("span", { className: "mds-tab-label", children: t })
      ]
    }
  );
}
function Oc({
  children: t,
  value: n,
  onChange: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = ea.toArray(t), h = m.some(
    (u) => u && typeof u == "object" && "props" in u && u.props.selected !== void 0
  ), p = n ?? 0;
  return /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "tab-bar",
      ref: l,
      id: s,
      style: i,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      ...o,
      children: m.map((u, g) => {
        if (u && typeof u == "object" && "props" in u) {
          const f = u.props, k = h ? f.selected === !0 : g === p;
          return {
            ...u,
            props: { ...f, selected: k, onPress: () => {
              f.onPress?.(), a?.(g);
            } }
          };
        }
        return u;
      })
    }
  );
}
const qc = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function zc({
  label: t,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const h = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: o, id: i, style: l, className: h, "data-ds-check": "page-header", ...m, children: [
    n,
    /* @__PURE__ */ e("h1", { className: "mds-page-header-title", children: t }),
    r ? /* @__PURE__ */ e("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const Wc = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], wd = {
  draft: d("saveState.draft"),
  sending: d("saveState.sending"),
  saved: d("saveState.saved"),
  failed: d("saveState.failed")
};
function Uc({
  saveState: t,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const l = yn(t === "sending"), o = [
    "mds-save-state",
    `mds-save-state--${t}`,
    t === "sending" && !l ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "span",
    {
      "data-ds-check": "save-state",
      ref: s,
      id: a,
      style: r,
      className: o,
      role: t === "failed" ? "alert" : void 0,
      "aria-busy": t === "sending" || void 0,
      ...i,
      children: [
        t === "draft" ? /* @__PURE__ */ e(br, { size: 14 }) : t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ e(wn, { size: 14 }) }) : t === "failed" ? /* @__PURE__ */ e(Zt, { size: 14 }) : null,
        /* @__PURE__ */ e("span", { className: "mds-save-state-text", children: wd[t] }),
        t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("sr.saveSaved") }) : null,
        t === "failed" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("sr.saveFailed") }) : null
      ]
    }
  );
}
const Yc = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Gc({
  label: t,
  trailing: n,
  onDismiss: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = $(null), h = $(0), p = $(0), u = n ? 5e3 : 3e3;
  O(() => (h.current = u, p.current = Date.now(), m.current = window.setTimeout(() => a?.(), u), () => {
    m.current && window.clearTimeout(m.current), m.current = null;
  }), [t, u]);
  const g = () => {
    m.current && (window.clearTimeout(m.current), m.current = null, h.current -= Date.now() - p.current);
  }, f = () => {
    m.current || (p.current = Date.now(), m.current = window.setTimeout(() => a?.(), Math.max(0, h.current)));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "toast",
      ref: l,
      id: s,
      style: i,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: g,
      onBlur: f,
      ...o,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-toast-text", children: t }),
        n ? /* @__PURE__ */ e("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const Qc = ["default", "withAction", "focusedPaused"];
function Kc({
  label: t,
  caption: n,
  value: a,
  direction: r,
  draft: s = !1,
  time: i,
  onPress: l,
  onLongPress: o,
  state: m = "idle",
  disabled: h = !1,
  trailing: p,
  className: u,
  id: g,
  style: f,
  ref: k,
  ...b
}) {
  const { isPressed: x, pressProps: N } = Z({ onPress: l, onLongPress: o, disabled: h });
  if (m === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: g, style: f, ref: k, children: [
      /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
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
      style: f,
      type: "button",
      className: y,
      disabled: h,
      "aria-label": v,
      "data-ds-check": "movement-row",
      ...N,
      ...b,
      children: [
        /* @__PURE__ */ e(ne, { children: r === "in" ? /* @__PURE__ */ e(ss, { size: 24 }) : /* @__PURE__ */ e(ds, { size: 24 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(U, { value: a, flow: r }) }),
          /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ e(ce, { tone: "waiting", label: d("state.draft") }) : p ?? i })
        ] })
      ]
    }
  );
}
const Xc = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function Jc({
  from: t,
  to: n,
  caption: a,
  value: r,
  time: s,
  onPress: i,
  onLongPress: l,
  state: o = "idle",
  disabled: m = !1,
  className: h,
  id: p,
  style: u,
  ref: g,
  ...f
}) {
  const { isPressed: k, pressProps: b } = Z({ onPress: i, onLongPress: l, disabled: m });
  if (o === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: p, style: u, ref: g, children: [
      /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] });
  const x = [
    "mds-transfer-row",
    "mds-object-row",
    k ? "mds-object-row--pressed" : "",
    m ? "mds-object-row--disabled" : "",
    h
  ].filter(Boolean).join(" "), N = [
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
      id: p,
      style: u,
      className: x,
      disabled: m,
      "aria-label": N,
      "data-ds-check": "transfer-row",
      ...b,
      ...f,
      children: [
        /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(Zr, { size: 24 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            t,
            /* @__PURE__ */ e("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: d("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(U, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const em = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], Sd = {
  cash: jr,
  bank: Hr,
  wallet: $r
};
function tm({
  label: t,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: s = !1,
  onPress: i,
  state: l = "idle",
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const { hidden: g } = xe(), f = l === "loading", k = Sd[n], { isPressed: b, pressProps: x } = Z({ onPress: i, disabled: f }), N = [
    t,
    d("fund.balanceWord"),
    s ? d("sr.fundHasDraft") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), y = [
    "mds-card-shell",
    "mds-fund-card",
    b ? "mds-card-shell--pressed" : "",
    f ? "mds-fund-card--loading" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
      type: "button",
      id: m,
      style: h,
      className: y,
      "aria-label": N,
      disabled: f,
      "data-ds-check": "fund-card",
      ...x,
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ e(ne, { size: "sm", children: /* @__PURE__ */ e(k, { size: 16 }) }),
          /* @__PURE__ */ e("span", { className: "mds-fund-card-name mds-type-body-strong", children: t }),
          s ? /* @__PURE__ */ e("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-fund-card-balance", children: f ? /* @__PURE__ */ c(z, { children: [
          /* @__PURE__ */ e(H, { variant: "hero" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] }) : g ? /* @__PURE__ */ e(U, { value: a, size: "lg" }) : /* @__PURE__ */ c(z, { children: [
          /* @__PURE__ */ e(U, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ e("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const nm = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function dn(t) {
  if (t == null) return null;
  const n = String(t).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Ad({
  value: t,
  total: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const { hidden: m } = xe(), h = m && a !== "loading", p = a === "loading", u = dn(t), g = dn(n), f = g !== null && g > 0 && u !== null && u >= 0, k = f ? Math.min(u, g) : 0, b = f ? g : 1, x = Math.round(k / b * 1e3) / 10, N = Math.max(b - k, 0), y = [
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
      id: s,
      style: i,
      className: y,
      role: h || p ? void 0 : "progressbar",
      "aria-label": d("sr.debtProgress", {
        paid: oe(t, { texts: Q() }).aria,
        total: oe(n, { texts: Q() }).aria
      }),
      "aria-valuenow": h || p ? void 0 : x,
      "aria-valuemin": h || p ? void 0 : 0,
      "aria-valuemax": h || p ? void 0 : 100,
      "aria-busy": p || void 0,
      ...o,
      children: h ? /* @__PURE__ */ e("span", { className: "mds-payment-progress-hidden mds-type-caption", children: Q().hidden }) : /* @__PURE__ */ c(z, { children: [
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
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(U, { value: k / 1e3 }) }),
          " · ",
          d("payment.remaining"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(U, { value: N / 1e3 }) })
        ] })
      ] })
    }
  );
}
const am = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function rm({
  label: t,
  value: n,
  debt: a,
  caption: r,
  paid: s,
  total: i,
  tone: l,
  markTone: o,
  action: m,
  onPress: h,
  state: p = "idle",
  className: u,
  id: g,
  style: f,
  ref: k,
  ...b
}) {
  const { hidden: x } = xe(), N = p === "loading", { isPressed: y, pressProps: v } = Z({ onPress: h, disabled: N }), S = a === "owed-to-you" ? "forYou" : "againstYou";
  if (N)
    return /* @__PURE__ */ e("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: g, style: f, ref: k, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] }) });
  const A = [
    t,
    oe(n, { debt: S, texts: Q() }).aria,
    r,
    s !== void 0 && i !== void 0 ? d("sr.debtProgress", {
      paid: oe(s, { texts: Q() }).aria,
      total: oe(i, { texts: Q() }).aria
    }) : "",
    l === "overdue" ? d("debt.overdue") : "",
    l === "done" ? d("debt.settled") : ""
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
      style: f,
      className: M,
      "aria-label": A,
      "data-ds-check": "debt-card",
      ...v,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          /* @__PURE__ */ e(ne, { tone: o, value: t }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(U, { value: n, debt: S }) }),
            l === "overdue" ? /* @__PURE__ */ e(ce, { tone: "waiting", label: d("debt.overdue") }) : null,
            l === "done" ? /* @__PURE__ */ e(ce, { tone: "done", label: d("debt.settled") }) : null
          ] })
        ] }),
        !x && s !== void 0 && i !== void 0 && l !== "done" ? /* @__PURE__ */ e("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ e(Ad, { value: s, total: i }) }) : null,
        l !== "done" && m ? /* @__PURE__ */ e("span", { className: "mds-debt-card-action", children: m }) : null
      ]
    }
  );
}
const sm = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function ln({
  label: t,
  counted: n,
  value: a,
  loading: r,
  compact: s,
  colRef: i
}) {
  return /* @__PURE__ */ c("span", { ref: i, className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ e("span", { className: "mds-debt-summary-label mds-type-label", children: t }),
    r ? /* @__PURE__ */ e(H, { variant: "hero" }) : (
      /* Owner decision (REPORT-B, fix round 2): a number that cannot fit
         the card drops ONE size step (money-lg → money-md) — the digits
         themselves never break (§2.5 ق1). */
      /* @__PURE__ */ e(U, { value: a, size: s ? "md" : "lg" })
    ),
    r ? /* @__PURE__ */ e(H, { variant: "caption" }) : /* @__PURE__ */ e("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function im({
  forYou: t,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = a === "loading", [h, p] = j([!1, !1]), u = $([null, null]), g = $(null), f = $(""), k = $(0), b = $(() => {
  }), x = le(() => {
    const v = g.current;
    if (!v || m) return;
    const A = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(v.clientWidth)}`, M = A !== f.current;
    if (f.current = A, M) {
      k.current = 0, p([!1, !1]), k.current < 4 && (k.current += 1, requestAnimationFrame(() => b.current()));
      return;
    }
    let w = !1;
    const P = [!1, !1];
    u.current.forEach((C, T) => {
      C && C.getBoundingClientRect().width > v.clientWidth + 1 && (P[T] = !0, w = !0);
    }), p((C) => {
      const T = [C[0] || P[0], C[1] || P[1]];
      return T[0] === C[0] && T[1] === C[1] ? C : T;
    }), w && k.current < 4 ? (k.current += 1, requestAnimationFrame(() => b.current())) : k.current = 0;
  }, [m]);
  $e(() => {
    b.current = x;
  }, [x]), $e(() => {
    if (x(), typeof MutationObserver > "u") return;
    const v = new MutationObserver(() => b.current());
    return v.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => v.disconnect();
  }, [x]);
  const N = [
    d("debt.forYou"),
    oe(t.value, { texts: Q() }).aria,
    t.counted
  ].join(" "), y = [
    d("debt.againstYou"),
    oe(n.value, { texts: Q() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (v) => {
        g.current = v, typeof l == "function" ? l(v) : l && typeof l == "object" && (l.current = v);
      },
      id: s,
      style: i,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${N}. ${y}.`,
      "data-ds-check": "debt-summary",
      ...o,
      children: [
        /* @__PURE__ */ e(
          ln,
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
          ln,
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
const dm = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Pd(t) {
  return d(`badge.${t}`);
}
function lm({
  label: t,
  caption: n,
  value: a,
  time: r,
  tone: s,
  badge: i,
  cancelled: l = !1,
  action: o,
  onPress: m,
  state: h = "idle",
  className: p,
  id: u,
  style: g,
  ref: f,
  ...k
}) {
  const b = h === "loading", x = b || l, { isPressed: N, pressProps: y } = Z({ onPress: m, disabled: x });
  if (b)
    return /* @__PURE__ */ e("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: u, style: g, ref: f, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-order-card-head", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] }) });
  const v = [
    t,
    n,
    a != null ? oe(a, { texts: Q() }).aria : "",
    r,
    i ? i.props.label ?? "" : s ? Pd(s) : "",
    l ? d("badge.cancelled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), S = [
    "mds-card-shell",
    "mds-order-card",
    N ? "mds-card-shell--pressed" : "",
    l ? "mds-order-card--cancelled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: u,
      style: g,
      className: S,
      "aria-label": v,
      "data-ds-check": "order-card",
      disabled: x || void 0,
      ...y,
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ e(ne, { value: t }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-order-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(U, { value: a }) }) : null
        ] }),
        r || s || i ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          r ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(pt, { size: 16 }) }) : null,
          /* @__PURE__ */ e("span", { children: r }),
          i ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: i }) : s ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ e(ce, { tone: s }) }) : null
        ] }) : null,
        !l && o ? /* @__PURE__ */ e("span", { className: "mds-order-card-action", children: o }) : null
      ]
    }
  );
}
const om = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function Bd(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Md(t, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], s = n < 3 ? t - 1 : t;
  return (s + Math.floor(s / 4) - Math.floor(s / 100) + Math.floor(s / 400) + r[n - 1] + a) % 7;
}
function cm({
  items: t,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: s,
  header: i,
  state: l = "idle",
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const g = l === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      role: "radiogroup",
      className: ["mds-week-strip", i ? "mds-week-strip--manage" : "", o].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...u,
      children: [
        i ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ c("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ e(
              te,
              {
                label: d("manage.srPrevWeek"),
                onPress: i.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ e(ut, { size: 20 })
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
              te,
              {
                label: d("manage.srNextWeek"),
                onPress: i.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ e(Le, { size: 20 })
              }
            )
          ] })
        ) : null,
        t.map((f) => {
          const k = Bd(f.date);
          if (!k) return null;
          const b = Md(k.y, k.m, k.d), x = n === f.date, N = a === f.date, y = f.items ?? 0, v = d(`day.${b}`) ?? String(b), S = d(`month.${k.m}`) ?? String(k.m), A = [
            `${v} ${k.d} ${S}`,
            N ? d("sr.weekStripToday") : "",
            y > 0 ? d("sr.weekStripItems", { counted: y }) : ""
          ].filter(Boolean).join(d("sr.listSeparator"));
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": x,
              "aria-label": A,
              className: [
                "mds-week-strip-day",
                x ? "mds-week-strip-day--selected" : "",
                N ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              disabled: g || void 0,
              onClick: () => s?.(f.date),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-week-strip-name mds-type-micro", children: v }),
                /* @__PURE__ */ e("span", { className: "mds-week-strip-mark", children: k.d }),
                !g && y > 0 ? /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: i ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" })
                ) : y <= 3 ? Array.from({ length: y }, (M, w) => /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" }, w)) : /* @__PURE__ */ e("span", { className: "mds-week-strip-count mds-type-micro", children: y }) }) : /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            f.date
          );
        })
      ]
    }
  );
}
const mm = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function jd(t) {
  const n = `badge.${t}`;
  return d(n);
}
const He = 64;
function Cd(t) {
  return oa({ h: t, m: 0 });
}
function um({
  items: t,
  min: n = 8,
  max: a = 20,
  now: r,
  state: s = "idle",
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = s === "loading", u = Array.from({ length: Math.max(0, a - n) }, (b, x) => n + x), g = (b) => (b / 60 - n) * He;
  if (!p && t.length === 0)
    return /* @__PURE__ */ e(Ue, { label: d("agenda.emptyDay") });
  const f = [...t].sort((b, x) => b.hour * 60 + (b.startMinutes ?? 0) - (x.hour * 60 + (x.startMinutes ?? 0))), k = [];
  return f.forEach((b, x) => {
    const N = b.hour * 60 + (b.startMinutes ?? 0), y = b.minutes ? N + b.minutes : N, v = k.find((S) => N < S.end && y > S.start);
    v ? (v.items.push(x), v.end = Math.max(v.end, y)) : k.push({ start: N, end: y, items: [x] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-day-timeline", p ? "mds-day-timeline--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: u.map((b) => /* @__PURE__ */ e("div", { className: "mds-day-timeline-hour", children: Cd(b) }, b)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": d("sr.timelineItems"),
            style: { height: u.length * He },
            children: p ? /* @__PURE__ */ e("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: He, insetInline: 0, height: He * 1.5 }, children: /* @__PURE__ */ e(H, { variant: "body" }) }) : /* @__PURE__ */ c(z, { children: [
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
                      height: Math.max(b.end - b.start, 0) * (He / 60)
                    },
                    children: b.items.map((N, y) => {
                      const v = f[N], S = v.hour * 60 + (v.startMinutes ?? 0), A = v.minutes ? S + v.minutes : S, M = [
                        v.time,
                        v.label,
                        v.tone && v.tone !== "neutral" ? jd(v.tone) : ""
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
                            top: g(S) - g(b.start),
                            insetInlineStart: `${y * x}%`,
                            width: `calc(${x}% - ${y === 0 ? 0 : 4}px)`,
                            height: Math.max((A - S) * (He / 60), 32)
                          },
                          onClick: () => v.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-title mds-type-label-strong mds-truncate", children: v.label }),
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-time", children: v.time })
                          ]
                        },
                        N
                      ) : /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": M,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: g(S) - g(b.start),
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
                        N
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
const hm = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function pm({
  items: t,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: s,
  state: i = "idle",
  className: l,
  id: o,
  style: m,
  ref: h,
  ...p
}) {
  const u = i === "loading", g = t.filter((b) => b.rows.length > 0), f = $(null);
  O(() => {
    if (!r || !f.current) return;
    const b = f.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    b instanceof HTMLElement && (f.current.scrollTop = b.offsetTop);
  }, [r]);
  const k = () => {
    !s || !f.current || f.current.scrollTop < f.current.clientHeight && s();
  };
  return u ? /* @__PURE__ */ e("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: o, style: m, ref: h, ...p, children: [0, 1].map((b) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
    /* @__PURE__ */ c(re, { children: [
      /* @__PURE__ */ e(Ae, { label: "…", leading: /* @__PURE__ */ e(H, { variant: "mark" }), value: /* @__PURE__ */ e(H, { variant: "caption" }) }),
      /* @__PURE__ */ e(Ae, { label: "…", leading: /* @__PURE__ */ e(H, { variant: "mark" }), value: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] })
  ] }, b)) }) : g.length === 0 ? /* @__PURE__ */ e(Ue, { label: d("agenda.emptyAll") }) : /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: o,
      style: m,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...p,
      children: [
        a,
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-agenda-list-scroll",
            ref: f,
            onScroll: k,
            children: g.map((b) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": b.label, children: [
              /* @__PURE__ */ c("h4", { className: "mds-agenda-list-heading", children: [
                /* @__PURE__ */ e("span", { children: b.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count", children: [
                  d("sr.listSeparator"),
                  b.rows.length
                ] })
              ] }),
              /* @__PURE__ */ e(re, { children: b.rows.map((x) => /* @__PURE__ */ e(
                Ae,
                {
                  label: x.label,
                  caption: x.caption,
                  value: /* @__PURE__ */ e("bdi", { dir: "ltr", children: x.time }),
                  trailing: x.badge ?? (x.tone ? /* @__PURE__ */ e(ce, { tone: x.tone }) : void 0),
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
const fm = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function gm({
  items: t,
  value: n,
  step: a,
  onChange: r,
  state: s = "idle",
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = s === "loading", u = t.some((g) => g.slots.length > 0);
  return !p && !u ? /* @__PURE__ */ e(Ue, { label: d("slot.empty") }) : /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-slot-picker", i].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...h,
      children: t.map((g) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ e("p", { className: "mds-slot-picker-group-label", children: g.label }),
        p ? /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (f, k) => /* @__PURE__ */ e(H, { variant: "caption" }, k)) }) : /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": g.label, children: g.slots.map((f) => {
          const k = g.disabled?.includes(f) ?? !1, b = n === f;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": b,
              "aria-label": k ? `${f} ${d("sr.slotUnavailable")}` : f,
              disabled: k,
              className: ["mds-slot-picker-slot", b ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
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
const bm = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function Hd({
  items: t,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = Math.max(0, Math.min(n, t.length - 1)), m = t[o]?.label ?? "", h = [
    d("sr.statusTrackStages"),
    d("sr.statusTrackStep", { n: o + 1, m: t.length }),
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
      ...l,
      children: /* @__PURE__ */ e("div", { className: "mds-status-track-row", "aria-hidden": "true", children: t.map((p, u) => {
        const g = u === o ? "current" : u < o ? "done" : "", f = u === o && p.tone === "problem";
        return /* @__PURE__ */ c(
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
const km = ["early", "mid", "last", "problem"];
function Td(t) {
  const n = `badge.${t}`;
  return d(n);
}
function xm({
  label: t,
  caption: n,
  time: a,
  tone: r,
  badge: s,
  driver: i,
  action: l,
  onPress: o,
  state: m = "idle",
  className: h,
  id: p,
  style: u,
  ref: g,
  ...f
}) {
  const k = m === "loading", { isPressed: b, pressProps: x } = Z({ onPress: o, disabled: k });
  if (k)
    return /* @__PURE__ */ e("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: p, style: u, ref: g, children: /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] }) });
  const N = [
    `${d("delivery.to")} ${t}`,
    n,
    a,
    s ? s.props.label ?? "" : "",
    r && r !== "neutral" ? Td(r) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: g,
      type: "button",
      id: p,
      style: u,
      className: [
        "mds-card-shell",
        "mds-delivery-request-card",
        b ? "mds-card-shell--pressed" : "",
        h
      ].filter(Boolean).join(" "),
      "aria-label": N,
      "data-ds-check": "delivery-request-card",
      ...x,
      ...f,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
          i ? /* @__PURE__ */ e(ne, { value: i }) : /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ e(ja, { size: 24 }) }) }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: `${d("delivery.to")} ${t}` }),
            n ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          s || (r ? /* @__PURE__ */ e(ce, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(pt, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: a })
        ] }) : null,
        l ? /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-action", children: l }) : null
      ]
    }
  );
}
const vm = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function ym({
  label: t,
  caption: n,
  value: a,
  inList: r = !0,
  result: s,
  accept: i,
  reject: l,
  state: o = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = o === "rejected", k = o === "accepting", b = o === "loading", x = [
    d("quote.offerFrom", { label: t }),
    d("quote.approved"),
    oe(a, { texts: Q() }).aria,
    d("quote.resultSentence"),
    f ? d("quote.rejected") : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: h,
      style: p,
      role: "group",
      "aria-label": x,
      className: [
        "mds-card-shell",
        "mds-quote-card",
        f ? "mds-quote-card--rejected" : "",
        b ? "mds-quote-card--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "quote-card",
      ...g,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ e(ne, { tone: "done", value: t }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-quote-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            f ? /* @__PURE__ */ e(ce, { tone: "neutral", label: d("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ e(U, { value: a, size: "lg" }),
          /* @__PURE__ */ e("span", { className: "mds-quote-card-result mds-type-caption", children: s ?? d("quote.resultSentence") })
        ] }),
        r && !f ? /* @__PURE__ */ c("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ e("span", { "aria-hidden": k || void 0, className: k ? "mds-quote-card--await" : "", children: i }),
          l
        ] }) : null
      ]
    }
  );
}
const Nm = ["inList", "inSheet", "accepting", "rejected"];
function $d({ className: t, ...n }) {
  return /* @__PURE__ */ e(
    Hd,
    {
      className: ["mds-job-track", t].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const wm = ["running", "problem"];
function Sm({
  label: t,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: s,
  result: i,
  decided: l,
  state: o = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = o === "loading", k = t ?? d("issue.title"), b = [
    k,
    ...n.map((x) => `${x.key}: ${x.value}`),
    a === "driver" ? d("issue.awaitingOwner") : ""
  ].join(d("sr.listSeparator") + " ");
  return /* @__PURE__ */ e(
    re,
    {
      ref: u,
      id: h,
      style: p,
      role: "group",
      "aria-label": b,
      className: ["mds-issue-proposal-card", f ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...g,
      children: f ? /* @__PURE__ */ c(z, { children: [
        /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) }),
        /* @__PURE__ */ c(lt, { children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(z, { children: [
        /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Dr, { size: 20 }) }),
          /* @__PURE__ */ e("span", { children: k })
        ] }),
        /* @__PURE__ */ e(lt, { children: /* @__PURE__ */ e("dl", { className: "mds-issue-proposal-card-list", children: n.map((x) => /* @__PURE__ */ c("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ e("dt", { className: "mds-type-caption", children: x.key }),
          /* @__PURE__ */ e("dd", { className: "mds-type-body", children: x.value })
        ] }, x.key)) }) }),
        a === "owner" ? l !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: l }) : /* @__PURE__ */ c(z, { children: [
          /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            s
          ] }),
          i ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: i }) : null
        ] }) : /* @__PURE__ */ e(ce, { tone: "waiting", label: d("issue.awaitingOwner") })
      ] })
    }
  );
}
const Am = ["owner", "driver", "decided", "loading"];
function Ld(t) {
  return `+962${t.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Zd({
  value: t,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: s = !1,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = Ld(t);
  return s ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: o,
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
      id: l,
      style: o,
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
              href: `tel:${p}`,
              "aria-label": d("sr.contactCall", { name: n }),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(os, { size: 20 }) }),
                d("contact.call")
              ]
            }
          ),
          /* @__PURE__ */ c(
            "a",
            {
              className: "mds-button mds-button--secondary mds-button--sm mds-contact-bar-link",
              href: `https://wa.me/${p.replace("+", "")}`,
              target: "_blank",
              rel: "noreferrer",
              "aria-label": d("sr.contactWhatsapp", { name: n }),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ms, { size: 20 }) }),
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
const Pm = ["plain", "market", "driver", "locked"];
function Bm({
  mode: t,
  value: n,
  onChange: a,
  error: r,
  readOnly: s = !1,
  density: i = "regular",
  action: l,
  state: o = "idle",
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const f = o === "loading", k = !!n, b = [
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
      style: p,
      role: "group",
      "aria-label": b,
      className: [
        "mds-evidence-slot",
        i === "large" ? "mds-evidence-slot--large" : "",
        f ? "mds-evidence-slot--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...g,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-evidence-slot-title", children: d("evidence.title") }),
        f ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "body" }) }) : t === "photo" ? k ? /* @__PURE__ */ c("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ e("img", { className: "mds-media-fill", src: n, alt: d("evidence.photoTaken") }),
          s ? null : /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": d("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ e(Bn, { size: 20 })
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
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(_t, { size: 24 }) }),
              /* @__PURE__ */ e("span", { children: d("evidence.takePhoto") })
            ]
          }
        ) : t === "code" ? s ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? d("evidence.entered") : "—" }) : /* @__PURE__ */ e(
          Ee,
          {
            label: d("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (x) => a?.(x)
          }
        ) : /* @__PURE__ */ c(z, { children: [
          /* @__PURE__ */ e("span", { className: "mds-evidence-slot-owner mds-type-body", children: d("evidence.ownerSentence") }),
          !s && l ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-action", children: l }) : null
        ] })
      ]
    }
  );
}
const Mm = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function on({
  label: t,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = !!(n && n.trim()), m = o ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-location-slot", a].filter(Boolean).join(" "),
      "data-ds-check": "location-slot",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(hs, { size: 20 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-location-slot-key mds-type-label", children: t }),
          /* @__PURE__ */ e("span", { className: "mds-location-slot-address", children: o ? n : "—" })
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
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Le, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const jm = ["origin", "destination", "empty"];
function Cm({
  label: t,
  origin: n,
  destination: a,
  owner: r,
  phone: s,
  items: i,
  value: l,
  stage: o = "active",
  evidence: m = !1,
  action: h,
  quote: p,
  proposal: u,
  state: g = "idle",
  className: f,
  id: k,
  style: b,
  ref: x,
  ...N
}) {
  return g === "loading" ? /* @__PURE__ */ c("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: k, style: b, ref: x, ...N, children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) })
  ] }) : /* @__PURE__ */ c(
    "div",
    {
      ref: x,
      id: k,
      style: b,
      className: ["mds-driver-job", f].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...N,
      children: [
        /* @__PURE__ */ e("h3", { className: "mds-driver-job-title", children: `${d("delivery.to")} ${t}` }),
        /* @__PURE__ */ e(on, { label: d("delivery.fromWord"), value: n }),
        /* @__PURE__ */ e(on, { label: d("delivery.to"), value: a }),
        /* @__PURE__ */ e(Zd, { value: s, label: r, density: "large" }),
        /* @__PURE__ */ e($d, { items: i, value: l }),
        o === "awaiting-owner" && u ? /* @__PURE__ */ e("div", { className: "mds-driver-job-action", children: u }) : /* @__PURE__ */ c("div", { className: "mds-driver-job-action", children: [
          o === "quoting" ? p : null,
          o === "active" && m ? m : null,
          h
        ] })
      ]
    }
  );
}
const Hm = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], Id = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, _d = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function Tm({
  tone: t,
  caption: n,
  children: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = d(Id[t]), h = a ?? (t === "waiting" ? d("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      role: "group",
      "aria-label": [m, h ?? "", t === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...o,
      children: [
        /* @__PURE__ */ e(ce, { tone: _d[t], label: m }),
        h ? /* @__PURE__ */ e("p", { className: "mds-driver-approval-sentence mds-type-body", children: h }) : null,
        t === "rejected" ? /* @__PURE__ */ e(lt, { children: /* @__PURE__ */ e("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const $m = ["waiting", "approved", "rejected"];
function Lm({
  label: t,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: s,
  image: i,
  unavailable: l = !1,
  locked: o = !1,
  onPress: m,
  state: h = "idle",
  className: p,
  id: u,
  style: g,
  ref: f,
  ...k
}) {
  const b = h === "loading", { isPressed: x, pressProps: N } = Z({ onPress: m, disabled: b });
  if (b)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: u, style: g, children: [
      /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ e(H, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] });
  const y = [
    t,
    l ? d("listing.unavailable") : o ? "" : n !== void 0 ? oe(n, { texts: Q() }).aria : "",
    l || o || n !== void 0 ? `${a ?? ""}` : "",
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: u,
      style: g,
      className: [
        "mds-listing-card",
        x ? "mds-listing-card--pressed" : "",
        p
      ].filter(Boolean).join(" "),
      "aria-label": y,
      "data-ds-check": "listing-card",
      ...N,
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
        ) : /* @__PURE__ */ e(_t, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-listing-card-title", children: t }),
          l ? /* @__PURE__ */ e(ce, { tone: "neutral", label: d("listing.unavailable") }) : o ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: d("listing.from") }) : null,
            /* @__PURE__ */ e(xn, { hidden: !1, children: /* @__PURE__ */ e(U, { value: n, size: "lg" }) }),
            a ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: d("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ e(ne, { value: s, size: "sm" }),
            /* @__PURE__ */ e("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: s })
          ] }) : null
        ] })
      ]
    }
  );
}
const Zm = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], ge = 1, St = 4, Je = 1.5, Vd = 2, Dd = 8, et = (t, n, a) => Math.min(a, Math.max(n, t));
function Im({
  items: t,
  value: n,
  onChange: a,
  mode: r = "inline",
  onDismiss: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = $(null), u = Math.max(0, Math.min(n ?? 0, t.length - 1)), g = t.length <= 1, f = $(!1);
  O(() => {
    const x = p.current;
    if (!x) return;
    const N = x.children[u];
    if (N && typeof x.scrollTo == "function") {
      f.current = !0;
      const y = x.children[0].offsetLeft;
      x.scrollTo({ left: N.offsetLeft - y, behavior: "smooth" }), window.setTimeout(() => {
        f.current = !1;
      }, 420);
    }
  }, [u]);
  const k = () => {
    const x = p.current;
    if (!x || !a || f.current) return;
    const N = Math.round(Math.abs(x.scrollLeft) / Math.max(x.clientWidth, 1));
    N !== u && N >= 0 && N < t.length && a(N);
  }, b = (x) => {
    const N = t.length, y = ((u + x) % N + N) % N;
    a?.(y);
  };
  return r === "viewer" ? /* @__PURE__ */ e(
    Fd,
    {
      items: t,
      current: u,
      onChange: a,
      onDismiss: s,
      className: i,
      id: l,
      style: o,
      ref: m,
      ...h
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      role: "region",
      "aria-roledescription": d("sr.galleryRegion"),
      className: ["mds-gallery", g ? "mds-gallery--single" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...h,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-strip", ref: p, onScroll: g ? void 0 : k, children: t.map((x, N) => /* @__PURE__ */ e(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": d("gallery.imageOf", { current: N + 1, total: t.length }) + (x.caption ? `${d("sr.listSeparator")}${x.caption}` : ""),
            children: /* @__PURE__ */ e("img", { className: "mds-gallery-photo", src: x.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${x.value}-${N}`
        )) }),
        g ? null : /* @__PURE__ */ c(z, { children: [
          /* @__PURE__ */ e("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: t.map((x, N) => /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-gallery-dot", N === u ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${x.value}-dot-${N}`
          )) }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => b(-1), children: d("gallery.prev") }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => b(1), children: d("gallery.next") })
        ] })
      ]
    }
  );
}
function Fd({
  items: t,
  current: n,
  onChange: a,
  onDismiss: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const [h, p] = j(ge), [u, g] = j({ x: 0, y: 0 }), [f, k] = j("loading"), [b, x] = j(0), [N, y] = j(!1), v = $(null), S = $(null), A = $(/* @__PURE__ */ new Map()), M = $(0), w = $(ge), P = $(0), C = $(null);
  O(() => (S.current = document.activeElement, v.current?.focus(), () => {
    const D = S.current;
    D instanceof HTMLElement && D.focus();
  }), []);
  const T = (D) => {
    if (h !== ge) return;
    const _ = n + D;
    _ >= 0 && _ < t.length && (a?.(_), k("loading"));
  }, B = (D) => {
    p((_) => {
      const E = et(_ * D, ge, St);
      return E === ge && g({ x: 0, y: 0 }), E;
    });
  }, L = () => {
    N || (y(!0), window.setTimeout(() => r?.(), 200));
  };
  O(() => {
    const D = (_) => {
      _.key === "Escape" ? (_.stopPropagation(), L()) : _.key === "+" || _.key === "=" ? B(Je) : _.key === "-" ? B(1 / Je) : _.key === "ArrowLeft" ? T(1) : _.key === "ArrowRight" && T(-1);
    };
    return window.addEventListener("keydown", D), () => window.removeEventListener("keydown", D);
  }, [h, n]);
  const V = (D) => {
    if (A.current.set(D.pointerId, { x: D.clientX, y: D.clientY }), A.current.size === 2) {
      const [_, E] = Array.from(A.current.values());
      M.current = Math.hypot(_.x - E.x, _.y - E.y), w.current = h, C.current = null;
    } else
      C.current = { x: D.clientX, y: D.clientY, zoom: h, pan: u, t: performance.now() };
  }, R = (D) => {
    if (!A.current.has(D.pointerId)) return;
    if (A.current.set(D.pointerId, { x: D.clientX, y: D.clientY }), A.current.size >= 2 && M.current > Dd) {
      const [q, se] = Array.from(A.current.values()), me = Math.hypot(q.x - se.x, q.y - se.y);
      p(et(w.current * me / M.current, ge, St));
      return;
    }
    const _ = C.current;
    if (!_) return;
    const E = D.clientX - _.x, I = D.clientY - _.y;
    if (_.zoom > ge) {
      const q = (_.zoom - 1) * 160, se = (_.zoom - 1) * 120;
      g({ x: et(_.pan.x + E, -q, q), y: et(_.pan.y + I, -se, se) });
      return;
    }
    Math.abs(I) > Math.abs(E) && x(Math.max(0, I));
  }, K = (D) => {
    const _ = A.current.delete(D.pointerId);
    if (A.current.size > 0) return;
    const E = C.current;
    if (C.current = null, !_ || !E) return;
    const I = D.clientX - E.x, q = D.clientY - E.y;
    if (E.zoom > ge) return;
    if (Math.abs(q) > Math.abs(I)) {
      const me = Math.max(1, performance.now() - E.t), ke = q > 0 && q / me >= 0.6;
      q > 0 && (q > 234 || ke) && L(), x(0);
      return;
    }
    if (Math.abs(I) > 40) {
      T(I > 0 ? 1 : -1);
      return;
    }
    const se = performance.now();
    if (se - P.current < 300) {
      const me = h === ge ? Vd : ge;
      p(me), g(me === ge ? { x: 0, y: 0 } : u), P.current = 0;
    } else
      P.current = se;
  }, G = t[n], ve = b > 0 ? `translateY(${b}px)` : "";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: l,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": d("editor.photos"),
      className: [
        "mds-gallery-viewer",
        N ? "mds-gallery-viewer--closing" : "",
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
            style: { transform: ve },
            onPointerDown: V,
            onPointerMove: R,
            onPointerUp: K,
            onPointerCancel: K,
            children: [
              f === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ e(Mn, { size: 24 }),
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
              f === "loading" ? /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ e("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${t.length}` }),
          /* @__PURE__ */ e(te, { label: d("gallery.close"), onPress: L, className: "mds-gallery-viewer-close", ref: v, children: /* @__PURE__ */ e(Lt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ e(
            te,
            {
              label: d("gallery.zoomOut"),
              disabled: h <= ge,
              onPress: () => B(1 / Je),
              children: /* @__PURE__ */ e(ys, { size: 24 })
            }
          ),
          /* @__PURE__ */ e(
            te,
            {
              label: d("gallery.zoomIn"),
              disabled: h >= St,
              onPress: () => B(Je),
              children: /* @__PURE__ */ e(xs, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const _m = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function Vm({
  items: t,
  locked: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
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
      ...l,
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
      ...l,
      children: [
        /* @__PURE__ */ e("caption", { children: d("tier.tableName") }),
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ c("tr", { children: [
          /* @__PURE__ */ e("th", { scope: "col", children: d("tier.from") }),
          /* @__PURE__ */ e("th", { scope: "col", children: d("tier.to") }),
          /* @__PURE__ */ e("th", { scope: "col", children: d("tier.pricePerUnit") })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: t.map((o, m) => {
          const h = m === t.length - 1;
          return /* @__PURE__ */ c("tr", { children: [
            /* @__PURE__ */ e("td", { children: o.from }),
            /* @__PURE__ */ e("td", { children: h || o.to === void 0 ? d("tier.andAbove") : o.to }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(U, { value: o.price }) })
          ] }, `${o.from}-${m}`);
        }) })
      ]
    }
  );
}
const Dm = ["plain", "locked"];
function cn(t) {
  return t === 1 ? d("supplier.oneOffer") : t === 2 ? d("supplier.twoOffers") : t >= 3 && t <= 10 ? d("supplier.offers", { n: t }) : d("supplier.offersMany", { n: t });
}
function Fm({
  label: t,
  caption: n,
  items: a,
  approved: r = !1,
  state: s = "idle",
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const p = s === "loading", u = [
    t,
    r ? d("quote.approved") : "",
    n ?? "",
    a !== void 0 ? cn(a) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      "aria-label": u,
      className: ["mds-supplier-header", p ? "mds-supplier-header--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...h,
      children: p ? /* @__PURE__ */ c(z, { children: [
        /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(z, { children: [
        /* @__PURE__ */ e(ne, { value: t, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e("h1", { className: "mds-supplier-header-name", children: t }),
          n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? cn(a) : ""].filter(Boolean).join(` ${d("sr.listSeparator")} `) }) : null
        ] })
      ] })
    }
  );
}
const Rm = ["plain", "approved", "loading"];
function Em({
  items: t,
  value: n,
  caption: a,
  onDismiss: r,
  onChange: s,
  save: i,
  className: l,
  id: o,
  style: m,
  ref: h,
  ...p
}) {
  const [u, g] = j(n ?? -1), [f, k] = j(a ?? ""), [b, x] = j(!1), N = () => {
    if (u < 0) {
      x(!0);
      return;
    }
    s?.(u, f);
  };
  return /* @__PURE__ */ e(
    X,
    {
      label: d("report.title"),
      onDismiss: r,
      className: l,
      id: o,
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
                  u === v ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Se, { size: 20 }) }) : null
                ]
              },
              y
            ))
          }
        ),
        b ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: d("report.chooseReason") }) : null,
        /* @__PURE__ */ e(
          ze,
          {
            label: d("report.details"),
            caption: d("report.detailsOptional"),
            value: f,
            onChange: k
          }
        ),
        i,
        /* @__PURE__ */ e(
          we,
          {
            label: d("report.send"),
            onPress: N
          }
        )
      ] })
    }
  );
}
const Om = ["idle", "chosen", "error"];
function qm({
  editing: t = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: s,
  tiers: i,
  save: l,
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const [g, f] = j(n?.label ?? ""), [k, b] = j(n?.unit ?? ""), [x, N] = j(String(n?.price ?? "")), [y, v] = j(n?.mode ?? "single"), [S, A] = j(n?.available ?? !0), [M, w] = j(n?.caption ?? ""), [P, C] = j({}), T = $(null), B = () => {
    const L = {};
    if (g.trim() || (L.name = d("editor.nameRequired")), k.trim() || (L.unit = d("editor.unitRequired")), y === "single" && !x.trim() && (L.price = d("editor.priceRequired")), C(L), Object.keys(L).length > 0) {
      T.current?.focus();
      return;
    }
    r?.({
      label: g.trim(),
      unit: k.trim(),
      mode: y,
      price: y === "single" ? Number(x) : void 0,
      items: n?.items,
      available: S,
      caption: M
    });
  };
  return /* @__PURE__ */ e(
    X,
    {
      label: d(t ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: o,
      id: m,
      style: h,
      ref: p,
      "data-ds-check": "listing-editor",
      ...u,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        s,
        /* @__PURE__ */ e(
          Ee,
          {
            label: d("editor.listingName"),
            value: g,
            state: P.name ? "error" : "idle",
            caption: P.name,
            onChange: f
          }
        ),
        /* @__PURE__ */ e(
          Ee,
          {
            label: d("editor.unit"),
            value: k,
            placeholder: d("editor.unitHint"),
            state: P.unit ? "error" : "idle",
            caption: P.unit,
            onChange: b
          }
        ),
        /* @__PURE__ */ e(
          gt,
          {
            label: d("editor.priceMode"),
            leading: [
              { value: "single", label: d("editor.singlePrice") },
              { value: "tiers", label: d("editor.tiers") }
            ],
            value: y,
            onChange: (L) => v(L)
          }
        ),
        y === "single" ? /* @__PURE__ */ e(
          Hn,
          {
            label: d("editor.pricePerUnit"),
            value: x,
            state: P.price ? "error" : "idle",
            caption: P.price,
            onChange: N
          }
        ) : i,
        /* @__PURE__ */ e($s, { label: d("editor.available"), selected: S, onChange: A }),
        /* @__PURE__ */ e(
          ze,
          {
            label: d("editor.description"),
            caption: d("report.detailsOptional"),
            value: M,
            onChange: w
          }
        ),
        l,
        /* @__PURE__ */ e(
          we,
          {
            label: d(t ? "editor.sendEdit" : "editor.sendReview"),
            onPress: B
          }
        )
      ] })
    }
  );
}
const zm = ["new", "editing", "tiers", "errors"], Rd = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, Ed = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
};
function Wm({
  tone: t,
  caption: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  if (t === "rejected" && !n)
    throw new Error("ListingStatusBadge: rejected requires its reason caption (rule Q1)");
  const o = d(Rd[t]);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "status",
      "aria-label": [o, t === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-listing-status", a].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...l,
      children: [
        /* @__PURE__ */ e(ce, { tone: Ed[t], label: o }),
        t === "rejected" && n ? /* @__PURE__ */ e("span", { className: "mds-listing-status-reason mds-type-caption", children: n }) : null
      ]
    }
  );
}
const Um = ["waiting", "done", "rejected"];
function Ym({
  label: t,
  caption: n,
  age: a,
  unread: r = !1,
  leading: s,
  onPress: i,
  disabled: l,
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const g = [
    r ? d("sr.unread") : "",
    t,
    n,
    a ? d("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ae,
    {
      label: t,
      caption: n,
      leading: s,
      trailing: /* @__PURE__ */ c("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-age mds-type-caption", children: d("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: i,
      disabled: l,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", o].filter(Boolean).join(" "),
      id: m,
      style: h,
      ref: p,
      "data-ds-check": "review-queue-item",
      "aria-label": g,
      ...u
    }
  );
}
const Gm = ["unread", "opened", "no-age"];
function Qm({
  items: t,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: s,
  onChange: i,
  className: l,
  id: o,
  style: m,
  ref: h,
  ...p
}) {
  const [u, g] = j(() => t.checks.map(() => !1)), [f, k] = j("review"), [b, x] = j([]), [N, y] = j(""), [v, S] = j(!1), A = Ce(), M = u.length > 0 && u.every(Boolean), w = () => {
    i?.("approve", { reasons: [], text: "" });
  }, P = () => {
    if (b.length === 0 && !N.trim()) {
      S(!0);
      return;
    }
    S(!1), i?.("reject", { reasons: b, text: N });
  };
  return /* @__PURE__ */ e(
    X,
    {
      label: d("decision.title"),
      onDismiss: r,
      className: l,
      id: o,
      style: m,
      ref: h,
      "data-ds-check": "decision-card",
      ...p,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: f === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ e("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ e(zn, { label: d("decision.before"), children: /* @__PURE__ */ e(re, { children: t.checks.map((C, T) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": u[T] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              g((B) => B.map((L, V) => V === T ? !L : L));
            },
            children: [
              /* @__PURE__ */ e("span", { className: "mds-decision-card-check-label mds-type-body", children: C }),
              u[T] ? /* @__PURE__ */ e("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Se, { size: 20 }) }) : null
            ]
          },
          C
        )) }) }),
        M ? null : /* @__PURE__ */ e("span", { id: A, className: "mds-decision-card-reason mds-type-caption", children: d("review.tickAllFirst") }),
        /* @__PURE__ */ e(
          we,
          {
            label: d("review.approve"),
            onPress: w,
            disabled: !M,
            loading: a === "sending",
            describedBy: M ? void 0 : A,
            caption: d("review.reject"),
            onRetry: () => {
              s?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ e(
          Yn,
          {
            label: d("review.reject"),
            leading: t.reasons.map((C) => ({ value: C, label: C })),
            value: b,
            onChange: (C) => {
              x(C), S(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          ze,
          {
            label: d("decision.reason"),
            caption: d(v ? "review.writeReason" : "decision.reasonOptional"),
            value: N,
            state: v ? "error" : "idle",
            onChange: (C) => {
              y(C), C.trim() && S(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          we,
          {
            label: d("review.sendRejection"),
            onPress: P,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const Km = ["fresh", "all-checked", "reject", "reject-error"];
function Xm({
  items: t,
  label: n,
  caption: a,
  details: r,
  leading: s,
  state: i = "idle",
  onDismiss: l,
  onRetry: o,
  onChange: m,
  className: h,
  id: p,
  style: u,
  ref: g,
  ...f
}) {
  const [k, b] = j("review"), [x, N] = j([]), [y, v] = j(""), [S, A] = j(!1), M = () => {
    m?.("approve", { reasons: [], text: "" });
  }, w = () => {
    if (x.length === 0 && !y.trim()) {
      A(!0);
      return;
    }
    A(!1), m?.("reject", { reasons: x, text: y });
  };
  return /* @__PURE__ */ e(
    X,
    {
      label: d("driver.title"),
      onDismiss: l,
      className: h,
      id: p,
      style: u,
      ref: g,
      "data-ds-check": "driver-approval-card",
      ...f,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: k === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ e(ne, { size: "lg", value: typeof s == "string" ? s : void 0, children: typeof s == "string" ? void 0 : s }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ e(re, { children: r }) : null,
        /* @__PURE__ */ e(
          we,
          {
            label: d("driverReview.approve"),
            onPress: M,
            loading: i === "sending",
            caption: d("driverReview.reject"),
            onRetry: () => {
              o?.(), b("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ e(
          Yn,
          {
            label: d("review.reject"),
            leading: t.reasons.map((P) => ({ value: P, label: P })),
            value: x,
            onChange: (P) => {
              N(P), A(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          ze,
          {
            label: d("decision.reason"),
            caption: d(S ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: S ? "error" : "idle",
            onChange: (P) => {
              v(P), P.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          we,
          {
            label: d("review.sendRejection"),
            onPress: w,
            loading: i === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const Jm = ["review", "reject"];
function e0({
  label: t,
  caption: n,
  value: a,
  leading: r,
  onPress: s,
  disabled: i,
  className: l,
  id: o,
  style: m,
  ref: h,
  ...p
}) {
  const u = Tt(a, na.reports), g = a >= 3 ? /* @__PURE__ */ e(ce, { tone: "waiting" }) : null, f = [t, `${d("report.reasonPrefix")}${n}`, u].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ae,
    {
      label: t,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ e("span", { className: "mds-report-item-count mds-type-amount-row", children: u }),
      trailing: g,
      onPress: s,
      disabled: i,
      className: ["mds-report-item", l].filter(Boolean).join(" "),
      id: o,
      style: m,
      ref: h,
      "data-ds-check": "report-item",
      "aria-label": f,
      ...p
    }
  );
}
const t0 = ["one", "two", "three"];
function Od({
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
const n0 = ["idle"];
function a0({
  label: t,
  value: n,
  state: a = "idle",
  children: r,
  onChange: s,
  onSend: i,
  onDismiss: l,
  onClosed: o,
  className: m,
  id: h,
  style: p,
  ref: u,
  ...g
}) {
  const [f, k] = j(n ?? ""), b = $(n ?? ""), x = $(null);
  O(() => {
    const v = n ?? "";
    v !== b.current && (b.current = v, k(v));
  }, [n]), O(() => {
    x.current?.focus();
  }, []);
  const N = (v) => {
    b.current = v, k(v), s?.(v);
  }, y = () => {
    !f.trim() || a === "offline" || (i?.(f), k(""), b.current = "", s?.(""));
  };
  return /* @__PURE__ */ e(
    X,
    {
      label: d("ask.title"),
      onDismiss: l,
      onClosed: o,
      className: m,
      id: h,
      style: p,
      ref: u,
      "data-ds-check": "ask-panel",
      ...g,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ e(Od, { label: t }),
          /* @__PURE__ */ e(te, { label: d("ask.close"), onPress: l, className: "mds-ask-panel-close", children: /* @__PURE__ */ e(Lt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-conversation", children: [
          a === "offline" ? /* @__PURE__ */ e(Wn, { tone: "offline", label: d("ask.offline") }) : null,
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
              value: f,
              enterKeyHint: "send",
              rows: 1,
              onChange: (v) => N(v.target.value)
            }
          ),
          /* @__PURE__ */ e("div", { className: "mds-ask-panel-actions", children: f.trim() === "" ? /* @__PURE__ */ e(qi, { value: void 0, onChange: N }) : /* @__PURE__ */ e(
            te,
            {
              label: d("ask.send"),
              onPress: y,
              disabled: a === "offline",
              className: "mds-ask-panel-send",
              children: /* @__PURE__ */ e(fs, { size: 24 })
            }
          ) })
        ] })
      ] })
    }
  );
}
const r0 = ["first-open", "conversation", "offline"];
function s0({
  label: t,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: l,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", s].filter(Boolean).join(" "),
      "aria-label": `${d("ask.you")} ${t}`,
      "data-ds-check": "ask-user-message",
      ...m,
      children: [
        /* @__PURE__ */ e(lt, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ e("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ e(jn, { size: 16 }) }) : null,
          t
        ] }) }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: d("ask.notSent") }),
          /* @__PURE__ */ e(de, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: r, children: d("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const i0 = ["sent", "voice", "error"];
function qd({ ref: t }) {
  return /* @__PURE__ */ e(
    "span",
    {
      ref: t,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": d("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: /* @__PURE__ */ e("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(mt, { size: 16 }) })
    }
  );
}
const d0 = ["idle"];
function l0({
  children: t,
  state: n = "idle",
  onRetry: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = Ce();
  return /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-ask-answer", `mds-ask-answer--${n}`, r].filter(Boolean).join(" "),
      "data-ds-check": "ask-answer",
      "aria-live": n === "idle" ? "polite" : void 0,
      "aria-atomic": n === "idle" ? "true" : void 0,
      ...o,
      children: n === "loading" ? /* @__PURE__ */ e(qd, {}) : /* @__PURE__ */ c(z, { children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ e("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(mt, { size: 16 }) }) }),
        /* @__PURE__ */ e("span", { id: m, className: "mds-ask-answer-body", children: t }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-error-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-answer-error-text mds-type-caption", children: d("ask.incomplete") }),
          /* @__PURE__ */ e(de, { variant: "text", size: "sm", "data-ds-exempt": "", onPress: a, children: d("ask.retry") })
        ] }) : null
      ] })
    }
  );
}
const o0 = ["idle", "loading", "error"];
function c0({
  label: t,
  value: n,
  items: a,
  trailing: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const [h, p] = j(!1);
  return a ? /* @__PURE__ */ c(z, { children: [
    /* @__PURE__ */ c(
      re,
      {
        ref: o,
        id: i,
        style: l,
        className: ["mds-ask-computed", s].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...m,
        children: [
          /* @__PURE__ */ e(Nd, { label: t, value: n, trailing: r }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-ask-computed-link mds-type-caption-strong",
              "aria-label": d("sr.howCalculated", { label: t }),
              onClick: () => p(!0),
              children: d("ask.howCalculated")
            }
          )
        ]
      }
    ),
    h ? /* @__PURE__ */ e(X, { label: d("ask.numberSource"), onDismiss: () => p(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ e("span", { className: "mds-ask-computed-way mds-type-caption", children: a.caption }),
      /* @__PURE__ */ e(re, { children: a.rows })
    ] }) }) : null
  ] }) : null;
}
const m0 = ["idle", "source-open"];
function u0({
  label: t,
  children: n,
  gone: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const { isPressed: h, pressProps: p } = Z({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: i,
      style: l,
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
      ...p,
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ e("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: d("ask.gone") }) : null
      ]
    }
  );
}
const h0 = ["live", "gone"];
function p0({
  tone: t = "neutral",
  label: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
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
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Pn, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const f0 = ["permission", "data"];
function zd({
  label: t,
  value: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  return /* @__PURE__ */ e(
    te,
    {
      ref: l,
      id: s,
      style: i,
      label: d("sr.askAbout", { label: t }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...o,
      children: /* @__PURE__ */ e(mt, { size: 16 })
    }
  );
}
const g0 = ["idle"];
function b0({
  label: t,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  return /* @__PURE__ */ c(
    re,
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-chart-card", `mds-chart-card--${a}`, i].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-card-summary mds-type-title-card", children: t }),
          r ? /* @__PURE__ */ e(zd, { label: s ?? (typeof t == "string" ? t : ""), onPress: r }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ e(H, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-empty mds-type-body", children: d("chart.empty") }) : n })
      ]
    }
  );
}
const k0 = ["idle", "loading", "empty"];
function mn(t, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(t) / r * 100).toFixed(2)}%`;
}
function x0({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = $(null), [m, h] = j(null), [p, u] = j("all"), g = $(() => {
  }), f = t.map((w) => w.value), k = Math.min(0, ...f), b = Math.max(0, ...f), x = Math.max(b - k, 1), N = k < 0 ? `${(b - 0) / x * 100}%` : "100%", y = k < 0, v = t.length - 1, S = t.some((w) => w.incomplete);
  $e(() => {
    const w = o.current;
    if (!w || t.length < 2 || w.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const C = () => {
      const B = o.current;
      if (!B) return;
      const V = B.querySelectorAll(".mds-chart-bars-label")[0], R = V?.querySelector(".mds-chart-bars-label-text");
      !V || !R || u(R.scrollWidth > V.clientWidth + 1 ? "ends" : "all");
    };
    if (g.current = C, C(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const T = new MutationObserver(C);
    return T.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => T.disconnect();
  }, [t]);
  const A = (w) => {
    g.current();
    const P = o.current;
    if (!P) return;
    const C = P.getBoundingClientRect(), T = (w - C.left) / C.width, B = Math.min(t.length - 1, Math.max(0, Math.floor(T * t.length)));
    h(B);
  }, M = t.map(
    (w) => [w.label, String(w.value), w.incomplete ? d("chart.incompleteSr") : ""].filter(Boolean).join(d("sr.listSeparator"))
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
      ...l,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: o,
            className: "mds-chart-bars-plot",
            onPointerDown: (w) => {
              w.currentTarget.setPointerCapture?.(w.pointerId), A(w.clientX);
            },
            onPointerMove: (w) => {
              m !== null && A(w.clientX);
            },
            onPointerUp: () => h(null),
            onPointerCancel: () => h(null),
            children: [
              y ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: N }, "aria-hidden": "true" }) : null,
              t.map((w, P) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": m === P || void 0, children: [
                w.value < 0 ? (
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
                        P === v ? "mds-chart-bars-bar--latest-negative" : "",
                        m === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: { blockSize: mn(w.value, k, b), insetBlockStart: N }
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
                        P === v ? y ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                        w.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                        m === P ? "mds-chart-bars-bar--scrub" : ""
                      ].filter(Boolean).join(" "),
                      style: {
                        blockSize: mn(w.value, k, b),
                        insetBlockEnd: y ? `calc(100% - ${N})` : "0%"
                      }
                    }
                  ) })
                ),
                m === P && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-badge", children: /* @__PURE__ */ e(U, { value: Math.abs(w.value), flow: w.value < 0 ? "out" : "in", size: "md" }) }) : null,
                w.value < 0 && !n ? /* @__PURE__ */ c(
                  "span",
                  {
                    className: "mds-chart-bars-negative-value mds-type-caption",
                    style: { insetBlockEnd: `calc(100% - ${N} + var(--mds-space-4))` },
                    children: [
                      "−",
                      Math.abs(w.value)
                    ]
                  }
                ) : null,
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-label", children: p === "ends" && P !== 0 && P !== v ? null : /* @__PURE__ */ e("span", { className: "mds-chart-bars-label-text mds-type-caption", children: w.label }) })
              ] }, w.label))
            ]
          }
        ),
        S ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: d("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const v0 = ["positive", "negative", "incomplete"], Wd = 5;
function y0({
  items: t,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = t.slice(0, Wd), h = t.length - m.length, p = Math.max(...t.map((g) => g.value), 1), u = t.map((g) => [g.label, String(g.value)].filter(Boolean).join(d("sr.listSeparator"))).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": u,
      "data-ds-check": "chart-ranked",
      ...o,
      children: [
        m.map((g, f) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-ranked-name mds-type-label", children: g.label }),
            n ? null : /* @__PURE__ */ e("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ e(U, { value: g.value }) })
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
        h > 0 && a ? /* @__PURE__ */ e("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: d("chart.all") }) : null
      ]
    }
  );
}
const N0 = ["plain", "captions"], _e = 320, tt = 160, Ct = he.size["dot-signal"] / 2, Ud = he.border["signal-line"], Te = Ct + Ud;
function w0({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = $(null), [m, h] = j(null);
  if (t.length < 12) return null;
  const p = t.map((w) => w.value), u = t.length, g = Math.min(...p), f = Math.max(...p), k = Math.max(f - g, 1), b = (w) => _e - Te - w / (u - 1) * (_e - 2 * Te), x = (w) => Te + (1 - (w - g) / k) * (tt - 2 * Te), N = t.map((w, P) => `${b(P).toFixed(2)},${x(w.value).toFixed(2)}`).join(" "), y = `M ${b(u - 1).toFixed(2)},${(tt - Te).toFixed(2)} L ${t.map((w, P) => `${b(P).toFixed(2)},${x(w.value).toFixed(2)}`).join(" L ")} L ${b(0).toFixed(2)},${(tt - Te).toFixed(2)} Z`, v = Math.round((u - 1) / 2), S = (u > 7 ? [u - 1, v, 0] : [u - 1, u - 1 - Math.round((u - 1) / 3), u - 1 - Math.round(2 * (u - 1) / 3), 0]).filter((w) => w >= 0 && w < u).filter((w, P, C) => C.indexOf(w) === P), A = (w) => {
    const P = o.current;
    if (!P) return;
    const C = P.getBoundingClientRect(), T = 1 - (w - C.left) / C.width, B = Math.min(u - 1, Math.max(0, Math.round(T * (u - 1))));
    h(B);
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
      ...l,
      children: /* @__PURE__ */ c(
        "div",
        {
          ref: o,
          className: "mds-chart-line-plot",
          onPointerDown: (w) => {
            w.currentTarget.setPointerCapture?.(w.pointerId), A(w.clientX);
          },
          onPointerMove: (w) => {
            m !== null && A(w.clientX);
          },
          onPointerUp: () => h(null),
          onPointerCancel: () => h(null),
          children: [
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${_e} ${tt}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ e("path", { className: "mds-chart-line-area", d: y }),
              /* @__PURE__ */ e("polyline", { className: "mds-chart-line-stroke", points: N }),
              /* @__PURE__ */ e("circle", { className: "mds-chart-line-dot", cx: b(u - 1), cy: x(p[u - 1]), r: Ct }),
              m !== null ? /* @__PURE__ */ e("circle", { className: "mds-chart-line-scrub-dot", cx: b(m), cy: x(p[m]), r: Ct }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${b(m) / _e * 100}%` }, children: /* @__PURE__ */ e(U, { value: p[m], size: "md" }) }) : null,
            /* @__PURE__ */ e("span", { className: "mds-chart-line-labels", children: S.map((w) => /* @__PURE__ */ e(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  w === 0 ? "mds-chart-line-label--start" : "",
                  w === u - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: w === 0 ? { insetInlineStart: "0" } : w === u - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${b(w) / _e * 100}%` },
                children: t[w].label
              },
              w
            )) })
          ]
        }
      )
    }
  );
}
const S0 = ["year", "scrub"], Yd = 4;
function A0({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = t.slice(0, Yd), m = Math.max(o.reduce((p, u) => p + u.value, 0), 1), h = o.map((p) => `${p.label} ${p.percent}%`).join(d("manage.arrowSr"));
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
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-bar", children: o.map((p, u) => /* @__PURE__ */ e(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${u + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(p.value / m * 100).toFixed(2)}%` }
          },
          p.label
        )) }),
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-legend", children: o.map((p) => /* @__PURE__ */ c("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${o.indexOf(p) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-chart-stacked-name mds-type-label", children: p.label }),
          n ? null : /* @__PURE__ */ c("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ e(U, { value: p.value }),
            " · ",
            p.percent,
            "%"
          ] })
        ] }, p.label)) })
      ]
    }
  );
}
const P0 = ["idle", "hidden"];
function B0({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = $(null), [m, h] = j(null), p = t.flatMap((b) => [b.value, b.previous]), u = Math.max(...p, 1), g = t.length - 1, f = (b) => {
    const x = o.current;
    if (!x) return;
    const N = x.getBoundingClientRect(), y = (b - N.left) / N.width, v = Math.min(t.length - 1, Math.max(0, Math.floor(y * t.length)));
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
      ...l,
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
            ref: o,
            className: "mds-chart-compare-plot",
            onPointerDown: (b) => {
              b.currentTarget.setPointerCapture?.(b.pointerId), f(b.clientX);
            },
            onPointerMove: (b) => {
              m !== null && f(b.clientX);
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
              m === x && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ e(U, { value: b.value, size: "md" }) }) : null,
              /* @__PURE__ */ e("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ e("span", { className: "mds-chart-compare-label-text mds-type-caption", children: b.label }) })
            ] }, b.label))
          }
        )
      ]
    }
  );
}
const M0 = ["idle", "scrub"], Ve = 96, Gd = 0.5, At = /* @__PURE__ */ new Set();
function j0({
  label: t,
  caption: n,
  status: a,
  action: r,
  swipeAction: s,
  mode: i = "compact",
  onPress: l,
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const { isPressed: g, pressProps: f } = Z({ onPress: () => l?.(), disabled: !1 }), [k, b] = j(0), [x, N] = j(!1), y = $(() => N(!1));
  O(() => {
    const B = () => N(!1);
    return y.current = B, At.add(B), () => {
      At.delete(B);
    };
  }, []);
  const v = $(null), S = $(null), A = $(!1), M = (B) => {
    s && (v.current = B.clientX, S.current = B.clientY, A.current = !1);
  }, w = (B) => {
    if (v.current === null || S.current === null) return;
    const L = v.current - B.clientX, V = B.clientY - S.current;
    if (!A.current && Math.abs(L) > 8 && Math.abs(L) >= 1.5 * Math.abs(V)) {
      A.current = !0;
      try {
        B.currentTarget.setPointerCapture?.(B.pointerId);
      } catch {
      }
    }
    A.current && b(Math.max(0, Math.min(Ve, (x ? Ve : 0) + L)));
  }, P = (B) => {
    if (!A.current) {
      v.current = null;
      return;
    }
    A.current = !1, v.current = null;
    const L = k >= Ve * Gd;
    if (L && !x)
      for (const V of At)
        V !== y.current && V();
    N(L), b(0);
  }, C = [t, a?.label, n.map(Kd).filter(Boolean).join(" · ")].filter(Boolean).join(d("manage.arrowSr")), T = x ? Ve : k;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: ["mds-order-row", g ? "mds-order-row--pressed" : "", o].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      ...u,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${T}px)` },
            onPointerDown: (B) => {
              M(B), f.onPointerDown(B);
            },
            onPointerMove: (B) => {
              w(B), f.onPointerMove(B);
            },
            onPointerUp: (B) => {
              P(), f.onPointerUp(B);
            },
            onPointerCancel: (B) => {
              P(), f.onPointerCancel(B);
            },
            children: [
              /* @__PURE__ */ c("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ c("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ e("span", { className: "mds-order-row-name mds-type-body-strong", children: t }),
                  a ? /* @__PURE__ */ e(ce, { tone: a.tone, label: a.label, icon: a.icon }) : null
                ] }),
                /* @__PURE__ */ e("span", { className: "mds-order-row-caption mds-type-caption", children: n.map((B, L) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                  L > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
                  Qd(B, i)
                ] }, L)) })
              ] }),
              r ? (
                /* An ISOLATING wrapper (q1, 2.6 item 5): the action's own
                   press events stop HERE, never reaching the row's pressProps
                   above it — the action never fires the row's onPress. */
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-order-row-action-wrap",
                    onClick: (B) => B.stopPropagation(),
                    onPointerDown: (B) => B.stopPropagation(),
                    onPointerUp: (B) => B.stopPropagation(),
                    onPointerCancel: (B) => B.stopPropagation(),
                    children: /* @__PURE__ */ e(
                      de,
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
            style: { inlineSize: `${Ve}px` },
            "aria-label": d("manage.actionPair", { action: s.label, name: t }),
            tabIndex: -1,
            onClick: () => s.onPress(),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: s.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: C })
      ]
    }
  );
}
function Qd(t, n) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(z, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(U, { value: t.money, size: "md", state: n === "detailed" ? "idle" : void 0 })
  ] });
}
function Kd(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const C0 = ["now", "tracker", "cancelled"];
function H0({
  label: t,
  caption: n,
  amount: a,
  cancelled: r,
  onPress: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...h
}) {
  const { isPressed: p, pressProps: u } = Z({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-ledger-row", p ? "mds-ledger-row--pressed" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      ...h,
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ e("span", { className: "mds-ledger-row-title mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e(ce, { tone: "neutral", label: r.label }) : null
          ] }),
          /* @__PURE__ */ e("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((g, f) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            f > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
            Xd(g)
          ] }, f)) })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(
          U,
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
function Xd(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(z, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(U, { value: t.money })
  ] });
}
const T0 = ["active", "cancelled", "reversal"];
function Jd(t) {
  return t <= 0 ? d("manage.ageToday") : t === 1 ? d("manage.ageYesterday") : t === 2 ? d("manage.ageTwoDays") : t < 11 ? d("manage.ageDays", { days: String(t) }) : d("manage.ageDaysAcc", { days: String(t) });
}
function el(t) {
  return t <= 0 ? d("manage.ageToday") : t === 1 ? d("manage.ageYesterday") : t === 2 ? d("manage.ageBeforeTwoDays") : t < 11 ? d("manage.ageBeforeDays", { days: String(t) }) : d("manage.ageBeforeDaysAcc", { days: String(t) });
}
function $0({
  label: t,
  caption: n,
  amount: a,
  ageDays: r,
  mode: s = "compact",
  layout: i = "row",
  onPress: l,
  className: o,
  id: m,
  style: h,
  ref: p,
  ...u
}) {
  const { isPressed: g, pressProps: f } = Z({ onPress: () => l?.(), disabled: !1 });
  return i === "sentence" ? /* @__PURE__ */ e(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: ["mds-balance-row", "mds-balance-row--sentence", g ? "mds-balance-row--pressed" : "", o].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...u,
      ...f,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        t,
        ": ",
        /* @__PURE__ */ e(U, { value: a }),
        " ",
        r !== void 0 ? el(r) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: h,
      className: ["mds-balance-row", g ? "mds-balance-row--pressed" : "", o].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...u,
      ...f,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-balance-row-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            n,
            n && r !== void 0 ? " · " : "",
            r !== void 0 ? Jd(r) : ""
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(U, { value: a, size: s === "detailed" ? "lg" : "md" }) })
      ]
    }
  );
}
const L0 = ["row", "sentence", "hidden"];
function Z0({
  title: t,
  note: n,
  sentence: a,
  lines: r,
  expandable: s = "none",
  expanded: i,
  onToggle: l,
  onNavigate: o,
  children: m,
  state: h = "idle",
  className: p,
  id: u,
  style: g,
  ref: f,
  ...k
}) {
  const [b, x] = j(!1), N = i ?? b, y = s === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": N,
    "aria-label": [t, a.map(tl).join("")].filter(Boolean).join(d("manage.arrowSr")),
    onClick: () => {
      l?.(), x((v) => !v);
    }
  } : s === "navigate" ? {
    role: "link",
    tabIndex: 0,
    "aria-label": t,
    onClick: o
  } : {};
  return /* @__PURE__ */ e(
    "div",
    {
      ref: f,
      id: u,
      style: g,
      className: ["mds-insight-card-wrap", p].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...y,
      ...k,
      children: /* @__PURE__ */ c(
        re,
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
                  className: ["mds-insight-card-indicator", N ? "mds-insight-card-indicator--open" : ""].filter(Boolean).join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(ut, { size: 20 })
                }
              ) : s === "navigate" ? /* @__PURE__ */ e("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ e(Le, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ e("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ e("span", { className: "mds-insight-card-sentence mds-type-title-card", children: h === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ e(H, { variant: "body" }),
              /* @__PURE__ */ e(H, { variant: "caption" })
            ] }) : a.map((v, S) => /* @__PURE__ */ e("span", { children: un(v) }, S)) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-insight-card-lines", children: r.map((v, S) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${v.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              v.tone === "waiting" && v.icon ? /* @__PURE__ */ e("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: v.icon }) : null,
              v.parts.map((A, M) => /* @__PURE__ */ e("span", { children: typeof A == "string" ? A : un(A) }, M))
            ] }, S)) }) : null,
            s === "inline" && N ? /* @__PURE__ */ e("span", { className: "mds-insight-card-content", children: m }) : null
          ]
        }
      )
    }
  );
}
function un(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(z, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(U, { value: t.money })
  ] });
}
function tl(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const I0 = ["plain", "expandable", "loading"];
function _0({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  return n === "loading" ? /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-statement", "mds-statement--loading", a].filter(Boolean).join(" "),
      "data-ds-check": "statement",
      ...l,
      children: /* @__PURE__ */ e(re, { children: /* @__PURE__ */ c("span", { className: "mds-statement-skeleton", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "body" })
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
      ...l,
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
      ...l,
      children: t.map((o, m) => /* @__PURE__ */ e("div", { className: "mds-statement-section", role: "table", "aria-label": o.title, children: /* @__PURE__ */ c(re, { children: [
        o.title ? /* @__PURE__ */ e("span", { className: "mds-statement-title mds-type-title-card", children: o.title }) : null,
        o.rows.map((h, p) => /* @__PURE__ */ e(nl, { row: h }, p))
      ] }) }, m))
    }
  );
}
function nl({ row: t }) {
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
        /* @__PURE__ */ e("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: t.amount?.unknown ? /* @__PURE__ */ e("span", { className: "mds-statement-unknown mds-type-caption", children: d("manage.unknownBalance") }) : /* @__PURE__ */ e(U, { value: t.amount?.value ?? 0 }) })
      ]
    }
  );
}
const V0 = ["income", "loading", "empty"];
function al(t) {
  if (t.key !== "ArrowLeft" && t.key !== "ArrowRight") return;
  const n = t.currentTarget, a = Array.from(
    n.querySelectorAll(".mds-quick-actions-chip")
  ).filter((l) => !l.disabled);
  if (a.length === 0) return;
  const r = a.indexOf(document.activeElement), s = t.key === "ArrowLeft" ? 1 : -1;
  a[(r + s + a.length) % a.length]?.focus(), t.preventDefault();
}
function rl({ item: t, onPress: n }) {
  const { pressProps: a } = Z({ disabled: t.disabled });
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
function sl({ item: t, onPress: n }) {
  const { pressProps: a } = Z({ disabled: t.disabled });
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
function D0({
  items: t,
  layout: n = "row",
  label: a,
  onPress: r,
  className: s,
  id: i,
  style: l,
  ref: o
}) {
  const m = $(null);
  if (!t || t.length === 0)
    return null;
  const h = a ?? d("s.quick_actions");
  return n === "list" ? /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      id: i,
      style: l,
      className: ["mds-quick-actions-list", s].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e(re, { label: h, children: /* @__PURE__ */ e("ul", { className: "mds-quick-actions-rows", role: "list", "aria-label": h, children: t.map((p) => /* @__PURE__ */ e(sl, { item: p, onPress: r }, p.value)) }) })
    }
  ) : /* @__PURE__ */ e(
    "div",
    {
      "data-ds-check": "quick-actions",
      ref: o,
      id: i,
      style: l,
      className: ["mds-quick-actions", s].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e(
        "div",
        {
          ref: m,
          className: "mds-quick-actions-scroller",
          role: "toolbar",
          "aria-label": h,
          "aria-orientation": "horizontal",
          onKeyDown: al,
          children: /* @__PURE__ */ e("div", { className: "mds-quick-actions-chips", children: t.map((p) => /* @__PURE__ */ e(rl, { item: p, onPress: r }, p.value)) })
        }
      )
    }
  );
}
function il({
  item: t,
  selected: n,
  disabled: a,
  onSelect: r
}) {
  const { pressProps: s } = Z({ disabled: a });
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
      ...s,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-check", "aria-hidden": "true", children: /* @__PURE__ */ e(Se, { size: 14, weight: "bold" }) }),
        t.icon ? /* @__PURE__ */ e("span", { className: "mds-choice-cell-icon", "aria-hidden": "true", children: t.icon }) : null,
        /* @__PURE__ */ e("span", { className: "mds-choice-cell-label", children: t.label })
      ]
    }
  );
}
function F0({
  label: t,
  items: n,
  value: a = null,
  onChange: r,
  disabled: s = !1,
  error: i,
  className: l,
  id: o,
  style: m,
  ref: h
}) {
  const p = $(null), u = (g) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(g.key)) return;
    const k = Array.from(
      (p.current ?? g.currentTarget).querySelectorAll(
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
      id: o,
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
              il,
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
          /* @__PURE__ */ e(Pe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null
      ]
    }
  );
}
function dl(t) {
  return t.replace(/[\u064B-\u0650\u0670]/g, "").replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
}
function Kn(t, n) {
  if (!n) return -1;
  const a = [];
  let r = "";
  for (let i = 0; i < t.length; i++) {
    const l = t[i];
    if (/[\u064B-\u0650\u0670]/.test(l)) continue;
    const o = l.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0629/g, "ه").replace(/\u0649/g, "ي");
    for (const m of o)
      r += m, a.push(i);
  }
  const s = r.indexOf(dl(n));
  return s >= 0 ? a[s] ?? -1 : -1;
}
function ll({
  suggestion: t,
  query: n,
  active: a,
  onPick: r,
  onHover: s
}) {
  const i = Kn(t.value, n);
  let l = t.value;
  return i > 0 ? l = /* @__PURE__ */ c(z, { children: [
    /* @__PURE__ */ e("span", { children: t.value.slice(0, i) }),
    /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value.slice(i) })
  ] }) : i === 0 && (l = /* @__PURE__ */ e("strong", { className: "mds-name-field-match", children: t.value })), /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": a,
      className: [
        "mds-name-field-row",
        a ? "mds-name-field-row--active" : ""
      ].join(" "),
      onMouseDown: (o) => o.preventDefault(),
      onMouseEnter: s,
      onClick: r,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-name-field-row-value mds-type-body", children: l }),
        t.caption ? /* @__PURE__ */ e("span", { className: "mds-name-field-row-caption", children: t.caption }) : null
      ]
    }
  );
}
const ol = 5;
function R0({
  label: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  error: s,
  suggestions: i = [],
  onSelect: l,
  className: o,
  id: m,
  style: h,
  ref: p
}) {
  const u = Ce(), g = $(null), [f, k] = j(!1), [b, x] = j(0), [N, y] = j(!1), v = f && !s && !r && !N, A = (n ? i.filter((C) => Kn(C.value, n) >= 0) : i).slice(0, ol), M = v && A.length > 0, w = (C) => {
    a(C.value), l?.(C.value), y(!0), g.current?.focus();
  }, P = (C) => {
    M && (C.key === "ArrowDown" || C.key === "ArrowLeft" ? (x((T) => (T + 1) % A.length), C.preventDefault()) : C.key === "ArrowUp" || C.key === "ArrowRight" ? (x((T) => (T - 1 + A.length) % A.length), C.preventDefault()) : C.key === "Enter" && (w(A[b] ?? A[0]), C.preventDefault()));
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
        s ? "mds-name-field--error" : "",
        o ?? ""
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
            onChange: (C) => {
              a(C.target.value), x(0), y(!1);
            },
            onFocus: () => k(!0),
            onBlur: () => k(!1),
            onKeyDown: P
          }
        ),
        s ? /* @__PURE__ */ c("div", { className: "mds-name-field-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Pe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: s })
        ] }) : null,
        M ? /* @__PURE__ */ c("div", { className: "mds-name-field-list", id: u, role: "listbox", "aria-label": t, children: [
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: d("sr.suggestions", { n: A.length }) }),
          A.map((C, T) => /* @__PURE__ */ e(
            ll,
            {
              suggestion: C,
              query: n,
              active: T === b,
              onPick: () => w(C),
              onHover: () => x(T)
            },
            C.value
          ))
        ] }) : null
      ]
    }
  );
}
function hn(t) {
  const n = /^(-?\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!n) return;
  const [, a, r, s] = n, i = Number.parseInt(a, 10), l = Number.parseInt(r, 10), o = Number.parseInt(s, 10);
  if (!(!Number.isFinite(i) || !Number.isFinite(l) || !Number.isFinite(o)))
    return { year: i, month: l, day: o };
}
function E0({
  value: t,
  today: n,
  onChange: a,
  hidden: r = !1,
  disabled: s = !1,
  error: i,
  className: l,
  id: o,
  style: m,
  ref: h
}) {
  const [p, u] = j(!1);
  if (r)
    return null;
  const g = t === n, f = hn(t), k = g ? d("t.date_today") : d("t.date_value", { date: f ? ee(f) : t }), b = f ? ee(f) : t, x = (() => {
    const v = hn(n);
    return v ? ee(v) : n;
  })(), N = f ? d(`sr.month.${f.month}`) : "", y = f ? `${f.day} ${N} ${f.year}` : t;
  return /* @__PURE__ */ c(
    "div",
    {
      "data-ds-check": "date-line",
      ref: h,
      id: o,
      style: m,
      className: [
        "mds-date-line",
        i ? "mds-date-line--error" : "",
        l ?? ""
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: ["mds-date-line-row", s ? "mds-date-line-row--disabled" : ""].join(" "),
            "aria-expanded": p,
            "aria-label": [k, y].filter(Boolean).join(d("sr.listSeparator")),
            disabled: s,
            onClick: () => !s && u((v) => !v),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-date-line-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(It, { size: 20, weight: "regular" }) }),
              /* @__PURE__ */ e("span", { className: "mds-date-line-text", children: k }),
              /* @__PURE__ */ e(
                "span",
                {
                  className: ["mds-date-line-chevron", p ? "mds-date-line-chevron--open" : ""].join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(ht, { size: 20, weight: "bold" })
                }
              )
            ]
          }
        ),
        i ? /* @__PURE__ */ c("div", { className: "mds-date-line-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Pe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: i })
        ] }) : null,
        p ? /* @__PURE__ */ e("div", { className: "mds-date-line-grid", children: /* @__PURE__ */ e(
          Vn,
          {
            mode: "single",
            month: f ? `${String(f.month).padStart(2, "0")}/${f.year}` : `${t.slice(5, 7)}/${t.slice(0, 4)}`,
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
function nt(t) {
  t.stopPropagation();
}
function O0({
  label: t,
  quantity: n,
  onQuantityChange: a,
  unit: r,
  caption: s,
  onEdit: i,
  locked: l = !1,
  onLockedPress: o,
  error: m,
  className: h,
  id: p,
  style: u,
  ref: g
}) {
  const { pressProps: f } = Z({
    disabled: l ? !o : !i,
    onPress: l ? o : i
  }), k = r ? `${n} ${r}` : `${n}`;
  return /* @__PURE__ */ c(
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
        /* @__PURE__ */ c("div", { className: "mds-line-item-row-main", ...f, children: [
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line1", children: [
            /* @__PURE__ */ e("span", { className: "mds-line-item-row-label", children: t }),
            !l && i ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-edit", onPointerDown: nt, onClick: nt, children: /* @__PURE__ */ e(
              te,
              {
                label: [d("manage.aEdit"), t].filter(Boolean).join(d("sr.listSeparator")),
                onPress: i,
                density: "large",
                children: /* @__PURE__ */ e(dr, { size: 20, weight: "regular" })
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ c("div", { className: "mds-line-item-row-line2", children: [
            l ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-qtytext mds-type-body", children: [t, `${d("lineItem.quantity")} ${k}`, d("sr.read_only")].filter(Boolean).join(d("sr.listSeparator")) }) : /* @__PURE__ */ c("span", { className: "mds-line-item-row-editor", onPointerDown: nt, onClick: nt, children: [
              /* @__PURE__ */ e(
                $n,
                {
                  label: d("lineItem.quantity"),
                  value: n,
                  onChange: a
                }
              ),
              r ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-unit", children: r }) : null
            ] }),
            s && !l ? /* @__PURE__ */ e("span", { className: "mds-line-item-row-caption", children: s }) : null
          ] })
        ] }),
        m ? /* @__PURE__ */ c("div", { className: "mds-line-item-row-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Pe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: m })
        ] }) : null
      ]
    }
  );
}
function q0({
  label: t,
  caption: n,
  amount: a,
  choices: r,
  value: s = null,
  resultLabel: i,
  onChoose: l,
  onReopen: o,
  saveState: m = "idle",
  className: h,
  id: p,
  style: u,
  ref: g
}) {
  const { pressProps: f } = Z({}), k = s !== null, b = m === "sending";
  return /* @__PURE__ */ e(
    "div",
    {
      ref: g,
      id: p,
      style: u,
      className: ["mds-review-card", h ?? ""].filter(Boolean).join(" "),
      children: /* @__PURE__ */ e("div", { className: "mds-surface mds-review-card-surface", role: "group", "aria-label": t, children: k ? /* @__PURE__ */ c(
        "div",
        {
          className: [
            "mds-review-card-collapsed",
            o ? "mds-review-card-collapsed--pressable" : ""
          ].join(" "),
          role: o ? "button" : void 0,
          "aria-label": [t, i].filter(Boolean).join(d("sr.listSeparator")),
          "aria-disabled": !o || void 0,
          ...o ? f : {},
          onClick: o,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-label", children: t }),
            /* @__PURE__ */ e("span", { className: "mds-review-card-collapsed-result", children: i }),
            /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: [t, i].filter(Boolean).join(d("sr.listSeparator")) })
          ]
        }
      ) : /* @__PURE__ */ c(z, { children: [
        /* @__PURE__ */ c("div", { className: "mds-review-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-review-card-title", children: t }),
          a ? /* @__PURE__ */ e(U, { value: a.value, className: "mds-review-card-amount" }) : null
        ] }),
        n ? /* @__PURE__ */ e("div", { className: "mds-review-card-caption", children: n }) : null,
        /* @__PURE__ */ e("div", { className: "mds-review-card-buttons", role: "group", children: r.map((x) => {
          const N = b && x.value === s;
          return /* @__PURE__ */ e(
            de,
            {
              "data-ds-check": "review-card",
              variant: "secondary",
              size: "sm",
              "data-ds-exempt": "",
              className: "mds-review-card-button",
              loading: N || void 0,
              disabled: b || void 0,
              onPress: b ? void 0 : () => l?.(x.value),
              children: x.label
            },
            x.value
          );
        }) }),
        m === "failed" ? /* @__PURE__ */ c("div", { className: "mds-review-card-error mds-field-error-row", role: "alert", children: [
          /* @__PURE__ */ e(Pe, { size: 16, weight: "bold" }),
          /* @__PURE__ */ e("span", { className: "mds-type-caption-strong", children: d("manage.failedSave") })
        ] }) : null
      ] }) })
    }
  );
}
export {
  we as ActionBar,
  Po as ActionBarStates,
  dc as ActivityLog,
  lc as ActivityLogStates,
  pm as AgendaList,
  fm as AgendaListStates,
  Hn as AmountField,
  bo as AmountFieldStates,
  Ds as AmountKeypad,
  ko as AmountKeypadStates,
  xn as AmountVisibilityProvider,
  Ts as AmountVisibilityToggle,
  oo as AmountVisibilityToggleStates,
  Ia as AmountsHiddenIcon,
  La as AmountsShownIcon,
  Wl as AppointmentIcon,
  zd as AskAboutThis,
  g0 as AskAboutThisStates,
  l0 as AskAnswer,
  o0 as AskAnswerStates,
  Lc as AskButton,
  Zc as AskButtonStates,
  c0 as AskComputedResult,
  m0 as AskComputedResultStates,
  Od as AskContextChip,
  n0 as AskContextChipStates,
  p0 as AskLimit,
  f0 as AskLimitStates,
  u0 as AskNavResult,
  h0 as AskNavResultStates,
  a0 as AskPanel,
  r0 as AskPanelStates,
  mt as AskSymbolIcon,
  qd as AskThinking,
  d0 as AskThinkingStates,
  s0 as AskUserMessage,
  i0 as AskUserMessageStates,
  ut as BackIcon,
  Wr as BackspaceIcon,
  $0 as BalanceRow,
  L0 as BalanceRowStates,
  de as Button,
  No as ButtonStates,
  It as CalendarIcon,
  _t as CameraIcon,
  Il as CatAdsIcon,
  Vl as CatEquipmentIcon,
  $l as CatGasIcon,
  Hl as CatMaterialsIcon,
  Dl as CatOtherIcon,
  Ll as CatRentIcon,
  _l as CatToolsIcon,
  Zl as CatTransportIcon,
  Tl as CatUtilitiesIcon,
  x0 as ChartBars,
  v0 as ChartBarsStates,
  b0 as ChartCard,
  k0 as ChartCardStates,
  B0 as ChartCompare,
  M0 as ChartCompareStates,
  Kl as ChartIcon,
  w0 as ChartLine,
  S0 as ChartLineStates,
  y0 as ChartRanked,
  N0 as ChartRankedStates,
  A0 as ChartStacked,
  P0 as ChartStackedStates,
  co as Checkbox,
  mo as CheckboxStates,
  F0 as ChoiceGrid,
  qe as ClearIcon,
  pt as ClockIcon,
  Lt as CloseIcon,
  Dt as ConfirmSheet,
  zo as ConfirmSheetStates,
  Zd as ContactBar,
  Pm as ContactBarStates,
  Fc as ContextBar,
  Rc as ContextBarStates,
  ro as CopyIcon,
  Mn as DangerIcon,
  rc as DataTable,
  sc as DataTableStates,
  E0 as DateLine,
  jo as DatePicker,
  Co as DatePickerStates,
  Ho as DateQuickChips,
  To as DateQuickChipsStates,
  um as DayTimeline,
  hm as DayTimelineStates,
  rm as DebtCard,
  sm as DebtCardStates,
  Ol as DebtIcon,
  im as DebtSummary,
  dm as DebtSummaryStates,
  Qm as DecisionCard,
  Km as DecisionCardStates,
  xm as DeliveryRequestCard,
  vm as DeliveryRequestCardStates,
  El as DeltaDownIcon,
  Rl as DeltaUpIcon,
  ad as Disclosure,
  ic as DisclosureStates,
  br as DraftIcon,
  Xm as DriverApprovalCard,
  Jm as DriverApprovalCardStates,
  Tm as DriverApprovalStatus,
  $m as DriverApprovalStatusStates,
  Cm as DriverJobCard,
  Hm as DriverJobCardStates,
  Zo as DurationPicker,
  Io as DurationPickerStates,
  dr as EditIcon,
  Ue as EmptyState,
  _o as EmptyStateStates,
  Sr as EntityApprovedIcon,
  ne as EntityMark,
  Vo as EntityMarkStates,
  Pr as EntityPendingIcon,
  md as ErrorState,
  hc as ErrorStatesStates,
  Bm as EvidenceSlot,
  Mm as EvidenceSlotStates,
  ht as ExpandIcon,
  no as FavoriteIcon,
  Pe as FieldErrorIcon,
  Xl as FileIcon,
  Yn as FilterChips,
  Sc as FilterChipsStates,
  Le as ForwardIcon,
  Hr as FundBankIcon,
  tm as FundCard,
  nm as FundCardStates,
  jr as FundCashIcon,
  Oo as FundPicker,
  qo as FundPickerStates,
  $r as FundWalletIcon,
  Im as Gallery,
  _m as GalleryStates,
  Un as GoogleSignInSlot,
  bc as GoogleSignInSlotStates,
  Nc as GuestShell,
  wc as GuestShellStates,
  Mc as HeroSurface,
  jc as HeroSurfaceStates,
  te as IconButton,
  yo as IconButtonStates,
  Pn as InfoIcon,
  Wn as InlineBanner,
  uc as InlineBannerStates,
  Z0 as InsightCard,
  I0 as InsightCardStates,
  Sm as IssueProposalCard,
  Am as IssueProposalCardStates,
  Dr as JobFailedIcon,
  $d as JobTrack,
  wm as JobTrackStates,
  nc as KeyValueList,
  ac as KeyValueListStates,
  pa as LONG_PRESS_MS,
  gl as LayersProvider,
  H0 as LedgerRow,
  T0 as LedgerRowStates,
  O0 as LineItemRow,
  Ss as LinkIcon,
  cc as LinkedObjects,
  mc as LinkedObjectsStates,
  Lm as ListingCard,
  Zm as ListingCardStates,
  qm as ListingEditor,
  zm as ListingEditorStates,
  Wm as ListingStatusBadge,
  Um as ListingStatusBadgeStates,
  on as LocationSlot,
  jm as LocationSlotStates,
  kc as LockedDetails,
  xc as LockedDetailsStates,
  at as LockedIcon,
  hs as MapPinIcon,
  yd as Metric,
  Nd as MetricSmall,
  $c as MetricSmallStates,
  Tc as MetricStates,
  jn as MicIcon,
  Gr as MinusIcon,
  U as Money,
  lo as MoneyStates,
  Vn as MonthGrid,
  Ao as MonthGridStates,
  Fn as MonthSheet,
  Bn as MoreIcon,
  ss as MovementInIcon,
  ds as MovementOutIcon,
  Kc as MovementRow,
  Xc as MovementRowStates,
  xo as MovementTypeControl,
  vo as MovementTypeControlStates,
  R0 as NameField,
  ja as NavDeliveryIcon,
  Sl as NavFinanceIcon,
  Pl as NavMarketIcon,
  Al as NavOrdersIcon,
  wl as NavTodayIcon,
  Jl as NoteIcon,
  vc as NotificationCenter,
  yc as NotificationCenterStates,
  Ic as NotificationsButton,
  _c as NotificationsButtonStates,
  Ta as NotificationsIcon,
  Cc as ObjectCard,
  Hc as ObjectCardStates,
  Ae as ObjectRow,
  Do as ObjectRowStates,
  fc as ObjectSheet,
  gc as ObjectSheetStates,
  An as OfflineIcon,
  Ml as OpCollectPayIcon,
  jl as OpExpenseIcon,
  Cl as OpOwnerIcon,
  Bl as OpSaleIcon,
  lm as OrderCard,
  om as OrderCardStates,
  zl as OrderIcon,
  j0 as OrderRow,
  C0 as OrderRowStates,
  zc as PageHeader,
  Wc as PageHeaderStates,
  Ro as PartyPicker,
  Eo as PartyPickerStates,
  to as PauseIcon,
  Ad as PaymentProgress,
  am as PaymentProgressStates,
  ei as PeriodSwitcher,
  Mo as PeriodSwitcherStates,
  ud as PermissionNotice,
  pc as PermissionNoticeStates,
  os as PhoneIcon,
  Uo as PhotoUploader,
  Yo as PhotoUploaderStates,
  rt as PlusIcon,
  ec as PriceTierBuilder,
  tc as PriceTierBuilderStates,
  Ul as PriceTierIcon,
  Vm as PriceTierTable,
  Dm as PriceTierTableStates,
  Vc as ProjectSwitcher,
  Dc as ProjectSwitcherStates,
  $n as QuantityStepper,
  So as QuantityStepperStates,
  D0 as QuickActions,
  ym as QuoteCard,
  Nm as QuoteCardStates,
  ql as QuoteIcon,
  io as RTL_FLIP_ICONS,
  uo as Radio,
  ho as RadioStates,
  ao as RatingIcon,
  Gl as ReportIcon,
  e0 as ReportItem,
  t0 as ReportItemStates,
  Em as ReportSheet,
  Om as ReportSheetStates,
  Sn as RetryIcon,
  q0 as ReviewCard,
  Yl as ReviewIcon,
  Ym as ReviewQueueItem,
  Gm as ReviewQueueItemStates,
  so as RouteIcon,
  Uc as SaveState,
  Yc as SaveStateStates,
  Cn as SearchField,
  fo as SearchFieldStates,
  Oa as SearchIcon,
  zn as Section,
  oc as SectionStates,
  gt as SegmentedControl,
  Bo as SegmentedControlStates,
  Se as SelectedIcon,
  fs as SendIcon,
  X as Sheet,
  wo as SheetStates,
  H as Skeleton,
  Fo as SkeletonStates,
  Qo as SlideToConfirm,
  Ko as SlideToConfirmStates,
  eo as SlidersIcon,
  gm as SlotPicker,
  bm as SlotPickerStates,
  _0 as Statement,
  V0 as StatementStates,
  ce as StatusBadge,
  Wo as StatusBadgeStates,
  Fl as StatusScheduledIcon,
  Hd as StatusTrack,
  km as StatusTrackStates,
  ts as StopIcon,
  Fm as SupplierHeader,
  Rm as SupplierHeaderStates,
  re as Surface,
  Xo as SurfaceStates,
  Oc as TabBar,
  qc as TabBarStates,
  Ec as TabBarTab,
  Ql as TableIcon,
  ze as TextArea,
  go as TextAreaStates,
  Ee as TextField,
  Jo as TextFieldStates,
  Pc as Tile,
  Bc as TileStates,
  $o as TimePicker,
  Lo as TimePickerStates,
  Gc as Toast,
  Qc as ToastStates,
  $s as Toggle,
  po as ToggleStates,
  wn as ToneDoneIcon,
  fr as ToneInfoIcon,
  Zt as ToneProblemIcon,
  ur as ToneWaitingIcon,
  Zr as TransferIcon,
  Jc as TransferRow,
  em as TransferRowStates,
  as as TrashIcon,
  qi as VoiceInput,
  Go as VoiceInputStates,
  cm as WeekStrip,
  mm as WeekStripStates,
  lt as Well,
  Ac as WellStates,
  ms as WhatsappIcon,
  xs as ZoomInIcon,
  ys as ZoomOutIcon,
  Jd as ageWords,
  ra as ar,
  aa as arBase,
  zs as currentPeriod,
  be as dateKey,
  Vt as daysInMonth,
  ie as epochDays,
  ee as formatDateParts,
  jt as formatDuration,
  Nl as formatManageAge,
  qt as formatManageDate,
  vl as formatManageMoney,
  yl as formatManagePeriod,
  oe as formatMoney,
  In as formatPeriod,
  oa as formatTime12,
  Rn as formatTimeValue,
  Me as fromEpochDays,
  Q as getMoneyTexts,
  Oe as getToken,
  Ws as isSamePeriod,
  xl as manageAgeText,
  qs as monthEndOf,
  Zn as monthStartOf,
  _s as normalizeAmount,
  ft as normalizePeriod,
  cn as offersCountWord,
  pl as overriddenText,
  ul as overrideTexts,
  Ne as parseDateParts,
  st as periodEnd,
  Tt as pluralAr,
  bn as pluralNouns,
  hl as resetTextOverrides,
  We as startOfToday,
  Ut as stepPeriod,
  d as t,
  Ld as toInternational,
  he as tokens,
  xe as useAmountVisibility,
  fl as useCountUp,
  kl as useOpenSheetCount,
  yn as usePendingDelay,
  Z as usePress,
  bl as useSheetLayer,
  ba as useVisualViewport,
  Ln as weekStartOf
};
