import { jsx as e, jsxs as c, Fragment as _ } from "react/jsx-runtime";
import { useMemo as $e, useContext as ft, createContext as _t, useState as B, useRef as I, useCallback as ie, useEffect as W, useReducer as Pn, useId as je, useLayoutEffect as Be, isValidElement as Yt, Fragment as Wt, Children as An } from "react";
const fe = {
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
    "theme-color": "canvas"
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
        64: 26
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
    "statement-indent": 16,
    "hero-padding-phone": 20,
    "hero-padding-tablet": 24,
    "well-padding": 12,
    "tile-padding": 16,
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
    "month-grid-margin": 0,
    "action-bar-padding-inline": 16,
    "action-bar-padding-block": 12,
    "action-bar-gap": 8,
    "segmented-padding": 4,
    "empty-state-gap": 16,
    "empty-state-content-max": 280,
    "pressed-row-inset": 8,
    "scroll-peek-min": 24,
    "scroll-end-padding": 16,
    "photo-columns": 3,
    "timeline-hours": 48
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
    "button-min-width": 96,
    "icon-button": 48,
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
    "row-action-max": 120,
    "swipe-action": 96,
    "statement-row": 40,
    "incomplete-stroke": 1.5,
    swatch: 12,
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
    "row-min-width": 288,
    "row-trailing-max-ratio": 0.5,
    "tile-min-width": 158,
    "tile-max-width": 354,
    "textfield-min-width": 160,
    "switcher-min-width": 120,
    "tab-item-max-width": 120,
    "entity-badge": 18,
    "entity-badge-overlap": 4,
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
function De(t) {
  let n = fe;
  for (const a of t.split("."))
    n = n[a];
  return n;
}
const Bn = {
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
  "report.reasonPrefix": { kind: "screen-reader", text: "السبب: " }
}, jn = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, Mn = {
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
  "state.emptySection": { kind: "badge", text: "فارغ" },
  "title.tile": { kind: "title", text: "البلاطات" },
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
  "state.fractionFull": { kind: "badge", text: "خانات كاملة" },
  "title.checkbox": { kind: "title", text: "مربع الاختيار" }
  // --- Domains (plan B, stage 5): ar-domains.ts, one linking line (PLAN-B) ---
  // ---------------------------------------------------------------------------
}, Cn = { ...Mn, ...Bn };
let Ke = {};
function md(t) {
  Ke = { ...t };
}
function ud() {
  Ke = {};
}
function hd(t) {
  return Ke[t];
}
function d(t, n) {
  let a = Ke[t] ?? Cn[t].text;
  if (n)
    for (const [r, s] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(s));
  return a;
}
const Ut = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function O() {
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
    hiddenGlyph: d("money.hiddenGlyph"),
    missingGlyph: d("money.missing")
  };
}
const Tn = new Intl.PluralRules("ar");
function bt(t, n) {
  switch (Tn.select(t)) {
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
const Hn = "ص", $n = "م";
function At(t) {
  return `${t < 10 ? "0" : ""}${t}`;
}
function Zn(t) {
  return t instanceof Date ? { h: t.getHours(), m: t.getMinutes() } : t;
}
function In(t) {
  const { h: n, m: a } = Zn(t), r = n < 12 ? Hn : $n, s = n % 12 === 0 ? 12 : n % 12;
  return `${At(s)}:${At(a)} ${r}`;
}
const at = "−", Ln = "+", Ze = 3;
function Dn(t) {
  const n = String(t).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), o = s.replace(/[^0-9]/g, "") || "0", l = (i + "000").slice(0, Ze), m = BigInt(o) * 10n ** BigInt(Ze) + BigInt(l || "0");
  return { negative: a, fils: m };
}
function Vn(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function Fn(t) {
  const n = 10n ** BigInt(Ze), a = t / n, r = t % n;
  return {
    int: Vn(a.toString()),
    frac: r === 0n ? "" : `.${r.toString().padStart(Ze, "0")}`
  };
}
function rt(t, n) {
  const a = 10n ** BigInt(Ze), r = t / a, s = t % a;
  let i = `${r.toString()} ${n.dinar}`;
  return s !== 0n && (i += ` ${n.and}${s.toString()} ${n.fils}`), i;
}
function ae(t, n) {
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
    const f = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", b = f ? `${f} ${a.hiddenGlyph} ${a.unit}` : `${a.hiddenGlyph} ${a.unit}`;
    return {
      missing: !1,
      hidden: !0,
      debt: n.debt ?? null,
      sign: "",
      int: "",
      frac: "",
      unit: a.unit,
      debtWord: f,
      display: b,
      aria: a.hidden
    };
  }
  const { negative: s, fils: i } = Dn(t), o = Fn(i), l = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = l ? "" : n.flow === "in" ? Ln : n.flow === "out" ? at : n.flow === "transfer" ? "" : s ? at : "", u = `${m}${o.int}${o.frac}`, p = l ? `${l} ${u} ${a.unit}` : `${u} ${a.unit}`;
  let h;
  return l ? h = `${l} ${rt(i, a)}` : m === at ? h = `${a.minus} ${rt(i, a)}` : h = rt(i, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: o.int,
    frac: o.frac,
    unit: a.unit,
    debtWord: l,
    display: p,
    aria: h
  };
}
const Gt = _t({ hidden: !1 });
function Rn({ children: t, hidden: n = !1 }) {
  const a = $e(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ e(Gt.Provider, { value: a, children: t });
}
function he() {
  const { hidden: t } = ft(Gt);
  return { hidden: t, visible: !t };
}
const En = 500, On = De("motion.press-cancel-px");
function $(t = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = t, [s, i] = B(!1), o = I(null), l = I(null), m = I(!1), u = ie(() => {
    l.current !== null && (clearTimeout(l.current), l.current = null);
  }, []), p = ie(() => {
    u(), o.current = null, m.current = !1, i(!1);
  }, [u]), h = ie(
    (k) => {
      if (!r && !(k.pointerType === "mouse" && k.button !== 0)) {
        if (typeof k.currentTarget.setPointerCapture == "function")
          try {
            k.currentTarget.setPointerCapture(k.pointerId);
          } catch {
          }
        o.current = { x: k.clientX, y: k.clientY }, m.current = !1, i(!0), a && (l.current = setTimeout(() => {
          m.current = !0, a();
        }, En));
      }
    },
    [r, a]
  ), f = ie(
    (k) => {
      if (!s || o.current === null) return;
      const g = k.clientX - o.current.x, v = k.clientY - o.current.y;
      Math.hypot(g, v) > On && p();
    },
    [s, p]
  ), b = ie(
    (k) => {
      if (!s) return;
      const g = m.current;
      p(), !g && !r && n?.();
    },
    [s, r, n, p]
  );
  return {
    isPressed: s,
    pressProps: {
      onPointerDown: h,
      onPointerMove: f,
      onPointerUp: b,
      onPointerCancel: p
    }
  };
}
const zn = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : Xt(window.visualViewport);
function Xt(t) {
  const n = t.height, a = t.offsetTop, r = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: t.scale, keyboardHeight: r };
}
function qn() {
  const [t, n] = B(zn);
  return W(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(Xt(a));
    return r(), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), t;
}
function Qt(t) {
  const [n, a] = B(!1);
  return W(() => {
    if (!t) return;
    const r = window.setTimeout(() => a(!0), fe.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [t]), t && n;
}
function _n(t) {
  return 1 - Math.pow(1 - t, 3);
}
function Yn() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function pd(t, n, a) {
  const [r, s] = B(() => a ? t : n), i = I(0), o = Yn();
  return W(() => {
    if (o || !a || t === n) {
      const h = requestAnimationFrame(() => s(n));
      return () => cancelAnimationFrame(h);
    }
    const m = performance.now(), u = fe.motion.count.ms, p = (h) => {
      const f = Math.min(1, (h - m) / u);
      s(t + (n - t) * _n(f)), f < 1 && (i.current = requestAnimationFrame(p));
    };
    return i.current = requestAnimationFrame(p), () => cancelAnimationFrame(i.current);
  }, [a, t, n, o]), W(() => () => cancelAnimationFrame(i.current), []), a && !o && t !== n && r !== n ? r : n;
}
const gt = _t({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function Wn(t, n) {
  switch (n.type) {
    case "register":
      return t.includes(n.id) ? t : [...t, n.id];
    case "unregister":
      return t.includes(n.id) ? t.filter((a) => a !== n.id) : t;
    default:
      return t;
  }
}
function fd({ children: t }) {
  const [n, a] = Pn(Wn, []), r = ie((o) => a({ type: "register", id: o }), []), s = ie((o) => a({ type: "unregister", id: o }), []), i = $e(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: s }),
    [n, r, s]
  );
  return /* @__PURE__ */ e(gt.Provider, { value: i, children: t });
}
function bd() {
  const { sheetIds: t, registerSheet: n, unregisterSheet: a } = ft(gt), r = je();
  Be(() => (n(r), () => a(r)), [r, n, a]);
  const s = t.indexOf(r) + 1 || t.length + 1, i = Math.min(s, 2), o = s === t.length;
  return {
    level: i,
    overLimit: s > 2,
    sheetZ: i === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: i === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: o
  };
}
function gd() {
  const { sheetIds: t } = ft(gt);
  return t.length;
}
const Un = /* @__PURE__ */ c("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ e("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ e("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function Je({ size: t = 28, className: n, ...a }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: Un
    }
  );
}
const Gn = {
  regular: /* @__PURE__ */ e("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function kd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Gn[n]
    }
  );
}
const Xn = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function vd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Xn[n]
    }
  );
}
const Qn = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function xd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Qn[n]
    }
  );
}
const Kn = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function Jn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Kn[n]
    }
  );
}
const ea = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function yd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ea[n]
    }
  );
}
const ta = {
  regular: /* @__PURE__ */ e("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function na({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ta[n]
    }
  );
}
const aa = {
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function ra({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: aa[n]
    }
  );
}
const sa = {
  regular: /* @__PURE__ */ e("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function ia({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: sa[n]
    }
  );
}
const da = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function kt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: da[n]
    }
  );
}
const oa = {
  bold: /* @__PURE__ */ e("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Me({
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
      children: oa[n]
    }
  );
}
const la = {
  bold: /* @__PURE__ */ e("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function vt({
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
      children: la[n]
    }
  );
}
const ca = {
  regular: /* @__PURE__ */ e("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function xt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ca[n]
    }
  );
}
const ma = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function ve({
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
      children: ma[n]
    }
  );
}
const ua = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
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
      children: ua[n]
    }
  );
}
const pa = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Ve({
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
      children: pa[n]
    }
  );
}
const fa = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function mt({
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
      children: fa[n]
    }
  );
}
const ba = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function Nd({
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
      children: ba[n]
    }
  );
}
const ga = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function wd({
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
      children: ga[n]
    }
  );
}
const ka = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Kt({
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
      children: ka[n]
    }
  );
}
const va = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function xa({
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
      children: va[n]
    }
  );
}
const ya = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function yt({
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
      children: ya[n]
    }
  );
}
const Na = {
  bold: /* @__PURE__ */ e("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function wa({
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
      children: Na[n]
    }
  );
}
const Sa = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Pa({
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
      children: Sa[n]
    }
  );
}
const Aa = {
  regular: /* @__PURE__ */ e("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Jt({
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
      children: Aa[n]
    }
  );
}
const Ba = {
  regular: /* @__PURE__ */ e("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function en({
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
      children: Ba[n]
    }
  );
}
const ja = {
  regular: /* @__PURE__ */ e("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function _e({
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
      children: ja[n]
    }
  );
}
const Ma = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function tn({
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
      children: Ma[n]
    }
  );
}
const Ca = {
  regular: /* @__PURE__ */ e("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function nn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Ta = {
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function Ha({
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
      children: Ta[n]
    }
  );
}
const $a = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function Za({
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
      children: $a[n]
    }
  );
}
const Ia = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function an({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ia[n]
    }
  );
}
const La = {
  regular: /* @__PURE__ */ e("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function Da({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: La[n]
    }
  );
}
const Va = {
  regular: /* @__PURE__ */ e("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Fa({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Va[n]
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Ea({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function za({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Oa[n]
    }
  );
}
const qa = {
  regular: /* @__PURE__ */ e("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function Sd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const _a = {
  regular: /* @__PURE__ */ e("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function Pd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: _a[n]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ya[n]
    }
  );
}
const Ua = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Ad({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Ga = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Bd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Xa = {
  regular: /* @__PURE__ */ e("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function jd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function Md({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function Cd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Ja = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function er({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const tr = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function Ye({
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
      children: tr[n]
    }
  );
}
const nr = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function ar({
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
      children: nr[n]
    }
  );
}
const rr = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function rn({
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
      children: rr[n]
    }
  );
}
const sr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function Nt({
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
  regular: /* @__PURE__ */ e("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function wt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const dr = {
  regular: /* @__PURE__ */ e("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function sn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function lr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function mr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const ur = {
  regular: /* @__PURE__ */ e("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function hr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: ur[n]
    }
  );
}
const pr = {
  regular: /* @__PURE__ */ e("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function fr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: pr[n]
    }
  );
}
const br = {
  regular: /* @__PURE__ */ e("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function gr({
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
      children: br[n]
    }
  );
}
const kr = {
  regular: /* @__PURE__ */ e("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function vr({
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
  regular: /* @__PURE__ */ e("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function yr({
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
const Nr = {
  regular: /* @__PURE__ */ e("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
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
      children: Nr[n]
    }
  );
}
const Sr = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Td({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Sr[n]
    }
  );
}
const Pr = {
  regular: /* @__PURE__ */ e("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Hd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Ar = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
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
      children: Ar[n]
    }
  );
}
const jr = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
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
      children: jr[n]
    }
  );
}
const Cr = {
  regular: /* @__PURE__ */ e("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function $d({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Hr({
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
      children: Tr[n]
    }
  );
}
const $r = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function Zd({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Id({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  bold: /* @__PURE__ */ e("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function Ld({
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
      children: Ir[n]
    }
  );
}
const Dd = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function Y({
  value: t,
  flow: n,
  debt: a,
  size: r = "md",
  state: s = "idle",
  disabled: i = !1,
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const { hidden: h } = he(), f = h && t !== null && t !== void 0, b = ae(t, { flow: n, debt: a, hidden: f, texts: O() }), k = ["mds-money", `mds-money--${r}`, r === "lg" ? "mds-number-lg" : "", i ? "mds-money--disabled" : "", o].filter(Boolean).join(" ");
  return s === "loading" ? /* @__PURE__ */ e("span", { ref: u, id: l, style: m, className: k, "aria-busy": "true", ...p, children: /* @__PURE__ */ e("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ c("span", { ref: u, id: l, style: m, className: k, ...p, children: [
    /* @__PURE__ */ c("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      b.debtWord ? /* @__PURE__ */ e("span", { className: "mds-money-debt", children: b.debtWord }) : null,
      b.missing ? /* @__PURE__ */ e("span", { className: "mds-money-missing", children: O().missingGlyph }) : /* @__PURE__ */ c(_, { children: [
        /* @__PURE__ */ e("bdi", { className: "mds-money-value", dir: "ltr", children: b.hidden ? O().hiddenGlyph : /* @__PURE__ */ c(_, { children: [
          /* @__PURE__ */ c("span", { className: "mds-money-integer", children: [
            b.sign,
            b.int
          ] }),
          b.frac ? /* @__PURE__ */ e("span", { className: "mds-money-fraction", children: b.frac }) : null
        ] }) }),
        /* @__PURE__ */ e("span", { className: "mds-money-unit", children: b.unit })
      ] })
    ] }, f ? "hidden" : "shown"),
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: b.aria })
  ] });
}
const Vd = [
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
function Lr({
  onChange: t,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { hidden: m, visible: u } = he(), p = m ? ia : ra, h = d(m ? "button.showAmounts" : "button.hideAmounts"), f = [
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
      ...l,
      type: "button",
      className: f,
      "aria-label": h,
      disabled: n,
      onClick: () => t?.(!u),
      children: /* @__PURE__ */ e(p, { size: 24 })
    }
  );
}
const Fd = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function Rd({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
  style: m,
  ref: u,
  "aria-label": p,
  ...h
}) {
  const f = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    s ? "mds-checkbox--disabled" : "",
    i === "error" ? "mds-checkbox--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: u, id: l, style: m, className: f, ...h, children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: s,
        onChange: (b) => r?.(b.target.checked),
        "aria-label": p,
        "aria-invalid": i === "error" || void 0
      }
    ),
    /* @__PURE__ */ e("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { size: 14 }) }),
    /* @__PURE__ */ c("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-checkbox-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    i === "error" ? /* @__PURE__ */ e("span", { className: "mds-checkbox-error mds-type-caption", children: d("checkbox.tickThis") }) : null
  ] });
}
const Ed = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Od({
  label: t,
  items: n,
  value: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const h = je(), f = [
    "mds-radio",
    s ? "mds-radio--disabled" : "",
    i === "error" ? "mds-radio--error" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: u, id: l, style: m, className: f, ...p, children: [
    /* @__PURE__ */ e("span", { className: "mds-radio-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": t, children: n.map((b) => {
      const k = b.value === a;
      return /* @__PURE__ */ c("label", { className: "mds-control-row mds-radio-row", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "radio",
            className: "mds-radio-input mds-sr-input",
            name: h,
            checked: k,
            disabled: s || b.disabled,
            onChange: () => r?.(b.value)
          }
        ),
        /* @__PURE__ */ e("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-radio-dot" }) }),
        /* @__PURE__ */ c("span", { className: "mds-radio-text mds-control-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-radio-row-label mds-type-body", children: b.label }),
          b.caption ? /* @__PURE__ */ e("span", { className: "mds-radio-caption mds-type-caption", children: b.caption }) : null
        ] })
      ] }, b.value);
    }) }),
    i === "error" ? /* @__PURE__ */ e("span", { className: "mds-radio-error mds-type-caption", children: d("radio.choose").replace("{label}", t) }) : null
  ] });
}
const zd = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Dr({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    s ? "mds-toggle--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("label", { ref: m, id: o, style: l, className: p, ...u, children: [
    /* @__PURE__ */ e(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: s,
        onChange: (h) => r?.(h.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ c("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-toggle-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-toggle-track", children: /* @__PURE__ */ e("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ e(ve, { size: 14 }) }) }) })
  ] });
}
const qd = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function dn({
  label: t,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = a.length > 0, h = [
    "mds-search-field",
    s ? "mds-search-field--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: h, ...u, children: [
    /* @__PURE__ */ e(ha, { size: 20 }),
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
        onChange: (f) => r?.(f.target.value)
      }
    ),
    p ? /* @__PURE__ */ e(
      Vr,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Vr({ onClear: t }) {
  const { isPressed: n, pressProps: a } = $({ onPress: t });
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": d("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ e(Ve, { size: 20 })
    }
  );
}
const _d = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function Fe({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: o = !1,
  optional: l = !1,
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const b = je(), k = $e(() => `${b}-error`, [b]), g = [
    "mds-field",
    "mds-text-area",
    i === "error" ? "mds-text-area--error" : "",
    o ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { id: u, style: p, className: g, ...f, children: [
    /* @__PURE__ */ c("label", { className: "mds-text-area-label mds-type-label", htmlFor: u ?? b, children: [
      t,
      l ? /* @__PURE__ */ e("span", { className: "mds-text-area-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "textarea",
      {
        ref: h,
        id: u ?? b,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: o,
        placeholder: s,
        "aria-multiline": "true",
        "aria-invalid": i === "error" || void 0,
        "aria-describedby": i === "error" ? k : void 0,
        enterKeyHint: "enter",
        onChange: (v) => r?.(v.target.value),
        onInput: (v) => {
          const y = v.currentTarget;
          y.style.height = "auto", y.style.height = `${y.scrollHeight}px`;
        }
      }
    ),
    i === "error" ? /* @__PURE__ */ c("span", { id: k, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ e(mt, { size: 16 }),
      /* @__PURE__ */ e("span", { children: n })
    ] }) : n ? /* @__PURE__ */ e("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ e("span", { children: n }) }) : null
  ] });
}
const Yd = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], Bt = 1632, Fr = 1641, Rr = 1643;
function Er(t) {
  let n = "", a = !1;
  for (const s of t) {
    const i = s.codePointAt(0);
    if (i >= Bt && i <= Fr) {
      const o = String(i - Bt);
      n = r(n, o);
      continue;
    }
    if (s >= "0" && s <= "9") {
      n = r(n, s);
      continue;
    }
    if ((i === Rr || s === "." || s === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(s, i) {
    return s.includes(".") && s.length - s.indexOf(".") - 1 >= 3 || s === "0" && i === "0" ? s : s === "0" ? i : s + i;
  }
}
function on({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  draft: o = !1,
  className: l,
  id: m,
  style: u,
  ref: p,
  useSystemKeyboard: h = !0,
  ...f
}) {
  const [b, k] = B(!1), g = [
    "mds-amount-field",
    s ? "mds-amount-field--disabled" : "",
    i === "error" ? "mds-amount-field--error" : "",
    o ? "mds-amount-field--draft" : "",
    l
  ].filter(Boolean).join(" "), v = b || a === "" ? a : ae(a, { texts: O() }).int + (a.includes(".") ? ae(a, { texts: O() }).frac : "");
  return /* @__PURE__ */ c("div", { id: m, style: u, className: g, ...f, children: [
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
            v.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: h ? "decimal" : "none",
          enterKeyHint: "next",
          value: v,
          disabled: s,
          "aria-label": t,
          "aria-invalid": i === "error" || void 0,
          onFocus: () => k(!0),
          onBlur: () => k(!1),
          "data-long": v.length > 13 ? "true" : void 0,
          onChange: (y) => r?.(Er(y.target.value))
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-amount-field-unit", children: O().unit })
    ] }),
    i === "error" && n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const Wd = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], oe = {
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
function le({ value: t, label: n, style: a, disabled: r, onPress: s }) {
  const { isPressed: i, pressProps: o } = $({ onPress: s, disabled: r }), l = [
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
function Or({ style: t, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: s, pressProps: i } = $({ onPress: a, onLongPress: r, disabled: n }), o = [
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
      children: /* @__PURE__ */ e(er, { size: 24 })
    }
  );
}
function Ud({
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
  const u = t.includes("."), p = u ? (t.split(".")[1] ?? "").length : 0, h = u && p >= 3, f = ["mds-keypad", r ? "mds-keypad--disabled" : "", s].filter(Boolean).join(" "), b = (k) => r || k === "." && u || k !== "." && h;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: f,
      dir: "ltr",
      role: "group",
      "aria-label": d("keypad.srGroup"),
      "data-value": t,
      ...m,
      children: [
        /* @__PURE__ */ e(le, { value: "1", label: oe[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: b("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ e(le, { value: "2", label: oe[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: b("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ e(le, { value: "3", label: oe[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: b("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ e(
          Or,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ e(le, { value: "4", label: oe[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: b("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ e(le, { value: "5", label: oe[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: b("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ e(le, { value: "6", label: oe[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: b("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ e(le, { value: "7", label: oe[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: b("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ e(le, { value: "8", label: oe[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: b("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ e(le, { value: "9", label: oe[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: b("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ e(le, { value: ".", label: oe["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: b("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ e(le, { value: "0", label: oe[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: b("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ e(le, { value: "000", label: oe["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: b("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const Gd = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], xe = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function Xd({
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
  const u = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    s
  ].filter(Boolean).join(" "), p = (h, f) => {
    const b = h === void 0 ? -1 : xe.findIndex((k) => k.value === h);
    return xe[(b + f + xe.length) % xe.length] ?? xe[0];
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: l,
      id: i,
      style: o,
      className: u,
      role: "radiogroup",
      "aria-label": d("movementType.srGroup"),
      "data-value": t ?? "",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-segmented", children: xe.map((h) => /* @__PURE__ */ e(
          zr,
          {
            segment: h,
            selected: h.value === t,
            disabled: a,
            onChange: n,
            walk: p
          },
          h.value
        )) }),
        r === "error" ? /* @__PURE__ */ e("span", { className: "mds-movement-type-error mds-type-caption", children: d("movementType.choose") }) : null
      ]
    }
  );
}
function zr({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r,
  walk: s
}) {
  const { isPressed: i, pressProps: o } = $({ onPress: () => r?.(t.value), disabled: a }), l = [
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
        const u = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (u === 0) return;
        m.preventDefault();
        const p = s(t.value, u);
        r?.(p.value);
        const h = m.currentTarget.parentElement;
        (h ? Array.from(h.querySelectorAll('[role="radio"]')) : [])[xe.findIndex((b) => b.value === p.value)]?.focus();
      },
      ...o,
      children: /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: d(t.word) })
    }
  );
}
const Qd = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], qr = De("motion.response-max-ms");
function _r({
  label: t,
  value: n,
  onChange: a,
  min: r = 0,
  max: s,
  step: i = 1,
  disabled: o = !1,
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const f = n ?? r, b = o || f <= r, k = o || s !== void 0 && f >= s, [g, v] = B(null), y = g ?? String(f), N = I(null), x = I(() => {
  }), A = I(n), S = ie(() => {
    N.current !== null && (clearInterval(N.current), N.current = null);
  }, []), M = ie(
    (T) => {
      v(null);
      const P = (A.current ?? r) + T * i;
      P < r || s !== void 0 && P > s || a?.(P);
    },
    [r, s, i, a]
  );
  W(() => {
    x.current = M, A.current = n;
  });
  const w = ie((T) => {
    S(), x.current(T), N.current = setInterval(() => x.current(T), qr);
  }, [S]);
  W(() => S, [S]);
  const j = ["mds-quantity-stepper", o ? "mds-quantity-stepper--disabled" : "", l].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      className: j,
      dir: "ltr",
      role: "group",
      "aria-label": t,
      "data-value": f,
      ...h,
      children: [
        /* @__PURE__ */ e(
          jt,
          {
            icon: /* @__PURE__ */ e(ar, { size: 20 }),
            name: d("quantity.decrease"),
            disabled: b,
            step: () => M(-1),
            startRepeat: () => w(-1),
            stopRepeat: S
          }
        ),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            className: "mds-quantity-stepper-input mds-type-amount-row",
            inputMode: "numeric",
            "aria-label": t,
            value: y,
            disabled: o,
            onFocus: () => v(String(f)),
            onChange: (T) => {
              const P = T.currentTarget.value;
              v(P);
              const C = Number.parseInt(P, 10);
              Number.isFinite(C) && C >= r && (s === void 0 || C <= s) && a?.(C);
            },
            onBlur: () => {
              const T = Number.parseInt(g ?? "", 10), P = Number.isFinite(T) ? Math.min(Math.max(T, r), s ?? Number.MAX_SAFE_INTEGER) : f, C = Math.round(P / i) * i, L = Math.min(Math.max(C, r), s ?? Number.MAX_SAFE_INTEGER);
              L !== f && a?.(L), v(null);
            }
          }
        ),
        /* @__PURE__ */ e(
          jt,
          {
            icon: /* @__PURE__ */ e(Ye, { size: 20 }),
            name: d("quantity.increase"),
            disabled: k,
            step: () => M(1),
            startRepeat: () => w(1),
            stopRepeat: S
          }
        )
      ]
    }
  );
}
function jt({
  icon: t,
  name: n,
  disabled: a,
  step: r,
  startRepeat: s,
  stopRepeat: i
}) {
  const { isPressed: o, pressProps: l } = $({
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
      onKeyDown: (u) => {
        (u.key === " " || u.key === "Enter") && !u.repeat && (u.preventDefault(), s());
      },
      onKeyUp: (u) => {
        (u.key === " " || u.key === "Enter") && i();
      },
      ...l,
      onPointerUp: (u) => {
        i(), l.onPointerUp(u);
      },
      onPointerCancel: (u) => {
        i(), l.onPointerCancel(u);
      },
      children: t
    }
  );
}
const Kd = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], Yr = {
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
function be(t) {
  if (!t) return;
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)) && !(r < 1 || r > 12 || a < 1 || a > St(s, r)))
    return { year: s, month: r, day: a };
}
function St(t, n) {
  return new Date(Date.UTC(t, n, 0)).getUTCDate();
}
function ee(t) {
  return `${Ie(t.day)}/${Ie(t.month)}/${t.year}`;
}
function ne(t) {
  return Math.floor(Date.UTC(t.year, t.month - 1, t.day) / 864e5);
}
function ye(t) {
  const n = new Date(t * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function me(t) {
  const n = be(t);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Ie(t) {
  return t < 10 ? `0${t}` : String(t);
}
function Wr(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function ln(t, n) {
  const a = (Wr(t) - n + 7) % 7;
  return ye(ne(t) - a);
}
function cn(t) {
  return { year: t.year, month: t.month, day: 1 };
}
function Ur(t) {
  return { year: t.year, month: t.month, day: St(t.year, t.month) };
}
function et(t, n) {
  const a = be(t.start);
  if (!a) return t;
  if (t.size === "week")
    return { ...t, start: ee(ln(a, n)) };
  if (t.size === "month")
    return { ...t, start: ee(cn(a)) };
  if (t.size === "custom") {
    const r = be(t.end ?? t.start) ?? a, [s, i] = ne(a) <= ne(r) ? [a, r] : [r, a];
    return { size: "custom", start: ee(s), end: ee(i) };
  }
  return { ...t, start: ee(a) };
}
function We(t) {
  const n = be(t.start);
  return n ? t.size === "day" ? n : t.size === "week" ? ye(ne(n) + 6) : t.size === "month" ? Ur(n) : be(t.end ?? t.start) ?? n : Re();
}
function Mt(t, n, a) {
  const r = et(t, n), s = be(r.start);
  if (!s) return r;
  if (r.size === "month") {
    const i = s.month + a, o = i < 1 ? { year: s.year - 1, month: 12, day: 1 } : i > 12 ? { year: s.year + 1, month: 1, day: 1 } : { year: s.year, month: i, day: 1 };
    return { size: "month", start: ee(o) };
  }
  if (r.size === "week")
    return { size: "week", start: ee(ye(ne(s) + a * 7)) };
  if (r.size === "custom") {
    const i = ne(We(r)) - ne(s) + 1, o = a * i;
    return {
      size: "custom",
      start: ee(ye(ne(s) + o)),
      end: ee(ye(ne(We(r)) + o))
    };
  }
  return { size: "day", start: ee(ye(ne(s) + a)) };
}
function Gr(t, n, a) {
  return t === "month" ? { size: "month", start: ee(cn(a)) } : t === "week" ? { size: "week", start: ee(ln(a, n)) } : { size: "day", start: ee(a) };
}
function Xr(t, n) {
  return me(t.start) === me(n.start) && t.size === n.size;
}
function Re() {
  const t = /* @__PURE__ */ new Date();
  return { year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() };
}
function Ue(t) {
  return d(Yr[t]);
}
function Ge(t) {
  return `${t.day} ${Ue(t.month)}`;
}
function mn(t, n, a = Re()) {
  const r = et(t, n), s = be(r.start);
  if (!s) return { text: "", spoken: "" };
  const i = We(r);
  return r.size === "month" ? {
    text: `${Ie(s.month)}/${s.year}`,
    spoken: `${Ue(s.month)} ${s.year}`
  } : r.size === "week" ? {
    text: `${Ct(s)} – ${Ct(i)}`,
    spoken: `${Ge(s)} ${d("period.spokenTo")} ${Tt(i, s)}`
  } : r.size === "custom" ? {
    text: `${ee(s)} – ${ee(i)}`,
    spoken: `${Ge(s)} ${d("period.spokenTo")} ${Tt(i, s)}`
  } : {
    text: ne(s) === ne(a) ? d("dateWord.today") : ee(s),
    spoken: `${s.day} ${Ue(s.month)} ${s.year}`
  };
}
function Ct(t) {
  return `${Ie(t.day)}/${Ie(t.month)}`;
}
function Tt(t, n) {
  return t.year !== n.year ? `${Ge(t)} ${t.year} ${n.year}` : t.month !== n.month ? `${Ge(t)} ${t.year}` : `${t.day} ${Ue(t.month)} ${t.year}`;
}
function K({
  label: t,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: s = "regular",
  className: i,
  id: o,
  style: l,
  ref: m,
  children: u,
  ...p
}) {
  const { isPressed: h, pressProps: f } = $({ onPress: n, onLongPress: a, disabled: r }), b = [
    "mds-icon-button",
    s === "large" ? "mds-icon-button--large" : "",
    h ? "mds-icon-button--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: m,
      id: o,
      style: l,
      ...p,
      ...f,
      type: "button",
      className: b,
      "aria-label": t,
      disabled: r,
      children: u
    }
  );
}
const Jd = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
], ut = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], un = {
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
function Qr({
  month: t,
  value: n,
  items: a,
  min: r,
  max: s,
  weekStart: i = 0,
  mode: o = "single",
  onChange: l,
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const b = Re(), k = $e(() => {
    const M = t.split("/");
    if (M.length === 2) {
      const w = Number.parseInt(M[1], 10), j = Number.parseInt(M[0], 10);
      if (Number.isFinite(w) && Number.isFinite(j) && j >= 1 && j <= 12)
        return { year: w, month: j };
    }
    return { year: b.year, month: b.month };
  }, [t, b.year, b.month]), g = $e(
    () => Jr(k.year, k.month, i),
    [k.year, k.month, i]
  ), v = o === "single" && typeof n == "string" ? n : void 0, y = o === "range" && n !== void 0 && typeof n != "string" ? n : void 0, N = g.flat().find((M) => M !== null)?.date, x = ["mds-month-grid", `mds-month-grid--${o}`, m].filter(Boolean).join(" "), A = d("month.srGrid", { month: d(un[k.month]), year: k.year }), S = (M) => {
    if (o === "single") {
      l?.(M.date);
      return;
    }
    if (o === "range") {
      if (y === void 0 || y.start === void 0 || y.end !== void 0) {
        l?.({ start: M.date });
        return;
      }
      if (me(M.date) <= me(y.start)) {
        l?.({ start: M.date });
        return;
      }
      l?.({ start: y.start, end: M.date });
    }
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: u,
      style: p,
      className: x,
      role: "grid",
      "aria-label": A,
      "data-month": `${String(k.month).padStart(2, "0")}/${k.year}`,
      onKeyDown: o === "view" ? void 0 : (M) => ns(M),
      ...f,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-month-days", role: "row", children: ut.map((M, w) => /* @__PURE__ */ e("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: d(ut[(w + i) % 7]) }, w)) }),
        g.map((M, w) => /* @__PURE__ */ e("div", { className: "mds-month-week", role: "row", children: M.map((j, T) => {
          if (!j)
            return /* @__PURE__ */ e("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, T);
          const P = j.date === N;
          return /* @__PURE__ */ e(
            Kr,
            {
              day: j,
              selected: v === j.date,
              rangeStart: y?.start === j.date,
              rangeEnd: y?.end === j.date,
              inRange: y?.start !== void 0 && y?.end !== void 0 && me(y.start) <= me(j.date) && me(j.date) <= me(y.end),
              count: a?.[j.date] ?? 0,
              disabled: r !== void 0 && me(j.date) < me(r) || s !== void 0 && me(j.date) > me(s),
              focusable: P,
              mode: o,
              isToday: ne(j) === ne(b),
              onPick: S
            },
            j.date
          );
        }) }, w))
      ]
    }
  );
}
function Kr({
  day: t,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: s,
  count: i,
  disabled: o,
  focusable: l,
  mode: m,
  isToday: u,
  onPick: p
}) {
  const h = m !== "view" && !o, { isPressed: f, pressProps: b } = $({
    onPress: () => p(t),
    disabled: !h
  }), k = es(t, u, i), g = [
    "mds-month-cell-button",
    n || a || r ? "mds-month-cell-button--selected" : "",
    s ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    u ? "mds-month-cell-button--today" : "",
    f ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), v = /* @__PURE__ */ c("span", { className: i >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    i >= 1 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
    i >= 2 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
    i >= 3 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null
  ] }), y = /* @__PURE__ */ e("span", { className: "mds-month-mark", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) });
  return /* @__PURE__ */ e("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || s ? !0 : void 0, children: m === "view" ? /* @__PURE__ */ c("span", { className: "mds-month-cell-static", "data-day": t.date, children: [
    y,
    v
  ] }) : /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      className: g,
      "aria-label": k,
      disabled: o,
      tabIndex: l ? 0 : -1,
      "data-day": t.date,
      ...h ? b : {},
      children: [
        y,
        v
      ]
    }
  ) });
}
function Jr(t, n, a) {
  const r = St(t, n), s = (new Date(Date.UTC(t, n - 1, 1)).getUTCDay() - a + 7) % 7, i = [];
  for (let l = 0; l < s; l += 1) i.push(null);
  for (let l = 1; l <= r; l += 1)
    i.push({ year: t, month: n, day: l, date: ee({ year: t, month: n, day: l }) });
  for (; i.length % 7 !== 0; ) i.push(null);
  const o = [];
  for (let l = 0; l < i.length; l += 7) o.push(i.slice(l, l + 7));
  return o;
}
function es(t, n, a) {
  let r = d("month.srCell", {
    day: t.day,
    month: d(un[t.month]),
    weekday: d(ut[ts(t)])
  });
  return n && (r = d("month.srCellToday", { name: r, today: d("dateWord.today") })), a > 0 && (r = d("month.srCellCount", { name: r, counted: bt(a, Ut.dayItems) })), r;
}
function ts(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function ns(t) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(t.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = as(n.dataset.day);
  if (!a) return;
  t.preventDefault();
  const r = t.key === "ArrowRight" ? -1 : t.key === "ArrowLeft" ? 1 : t.key === "ArrowUp" ? -7 : 7, s = ee(ye(ne(a) + r)), i = t.currentTarget.querySelector(`button[data-day="${s}"]`);
  i && !i.disabled && i.focus();
}
function as(t) {
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)))
    return { year: s, month: r, day: a };
}
const eo = [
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
function de({
  variant: t = "primary",
  mode: n = "surface",
  size: a = "md",
  loading: r = !1,
  leading: s,
  trailing: i,
  onPress: o,
  onLongPress: l,
  disabled: m = !1,
  className: u,
  id: p,
  style: h,
  ref: f,
  children: b,
  ...k
}) {
  const { isPressed: g, pressProps: v } = $({
    onPress: o,
    onLongPress: l,
    disabled: m || r
  }), y = Qt(r), N = [
    "mds-button",
    `mds-button--${t}`,
    `mds-button--${a}`,
    n === "canvas" ? "mds-button--on-canvas" : "",
    g ? "mds-button--pressed" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      id: p,
      style: h,
      ...k,
      ...v,
      type: "button",
      className: N,
      disabled: m,
      "aria-busy": r || void 0,
      children: [
        y ? /* @__PURE__ */ e("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : s ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: s }) : null,
        /* @__PURE__ */ e("span", { className: "mds-button-label", children: b }),
        i ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: i }) : null
      ]
    }
  );
}
const to = [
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
];
function ge({
  label: t,
  onPress: n,
  loading: a = !1,
  disabled: r = !1,
  describedBy: s,
  caption: i,
  onRetry: o,
  leading: l = !0,
  trailing: m,
  className: u,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const k = qn(), g = k.keyboardHeight > 0 ? {
    bottom: `calc(${k.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, v = ["mds-action-bar", l ? "mds-action-bar--more" : "", u].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: f,
      id: p,
      style: { ...g, ...h },
      className: v,
      role: "group",
      "aria-label": t,
      ...b,
      children: [
        i ? /* @__PURE__ */ e(de, { variant: "text", onPress: o, className: "mds-action-bar-secondary", children: i }) : null,
        /* @__PURE__ */ e(
          de,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            disabled: r,
            "aria-describedby": s,
            leading: m,
            className: "mds-action-bar-primary",
            children: t
          }
        )
      ]
    }
  );
}
const no = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function tt({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-segmented", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...u,
      children: t.map((p) => /* @__PURE__ */ e(
        rs,
        {
          segment: p,
          selected: p.value === n,
          disabled: r || p.disabled === !0,
          onChange: a
        },
        p.value
      ))
    }
  );
}
function rs({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = $({ onPress: () => r(t.value), disabled: a }), o = [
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
const ao = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], st = /* @__PURE__ */ new Set();
function J({
  label: t,
  variant: n = "detail",
  children: a,
  header: r,
  headerActions: s,
  onDismiss: i,
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const h = I(null), [f, b] = B(0), [k, g] = B(!1), [v, y] = B(!1), N = I(0), x = I(0), A = I(0), S = I(null), M = I(i);
  W(() => {
    M.current = i;
  }, [i]);
  const w = ie(() => {
    S.current?.focus?.(), M.current();
  }, []), [j] = B(() => /* @__PURE__ */ Symbol("sheet")), [T] = B(() => (st.add(j), st.size >= 2 ? 2 : 1));
  W(
    () => () => {
      st.delete(j);
    },
    [j]
  );
  const P = () => {
    const E = h.current?.querySelector(".mds-sheet-panel");
    return E ? E.getBoundingClientRect().height * 0.3 : 0;
  }, C = ie(() => {
    if (v) return;
    S.current = document.activeElement ?? null, y(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (D) => setTimeout(() => D(performance.now()), 0))(() => {
      const D = h.current?.querySelector(".mds-sheet-panel");
      if (!D) {
        w();
        return;
      }
      const V = getComputedStyle(D).transitionDuration, X = V && V !== "0s" && V !== "";
      if (D.style.transform = "translateY(100%)", !X) {
        w();
        return;
      }
      const Z = (R) => {
        R.propertyName === "transform" && (D.removeEventListener("transitionend", Z), w());
      };
      D.addEventListener("transitionend", Z);
    });
  }, [v, w]), L = (E) => {
    if (!k) return;
    const D = performance.now(), V = D - A.current;
    V > 0 && (N.current = (E.clientY - x.current) / V), x.current = E.clientY, A.current = D, b(Math.max(0, E.clientY - F.current));
  }, F = I(0), z = (E) => {
    const D = E.target, V = h.current?.querySelector(".mds-sheet-body");
    if (!(V?.contains(D) && V && V.scrollTop > 0)) {
      if (v) {
        const Z = h.current?.querySelector(".mds-sheet-panel");
        Z && (Z.style.transform = f ? `translateY(${f}px)` : ""), y(!1);
      }
      N.current = 0, x.current = E.clientY, A.current = performance.now(), g(!0), E.currentTarget.setPointerCapture?.(E.pointerId);
    }
  }, U = () => {
    if (!k) return;
    g(!1);
    const E = f > P(), D = N.current > 0.6;
    E || D ? C() : b(0);
  };
  W(() => {
    const E = (D) => {
      D.key === "Escape" && C();
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [C]);
  const G = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    T === 2 ? "mds-sheet--stacked" : "",
    k ? "mds-sheet--dragging" : "",
    v ? "mds-sheet--closing" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (E) => {
        h.current = E, typeof u == "function" ? u(E) : u && (u.current = E);
      },
      id: l,
      style: m,
      className: G,
      "data-ds-sheet-level": String(T),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t,
      ...p,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-sheet-scrim",
            onClick: () => C(),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-sheet-panel",
            style: f ? { transform: `translateY(${f}px)` } : void 0,
            children: [
              /* @__PURE__ */ c(
                "div",
                {
                  className: "mds-sheet-grab",
                  onPointerDown: (E) => {
                    F.current = E.clientY - f, z(E);
                  },
                  onPointerMove: L,
                  onPointerUp: U,
                  onPointerCancel: U,
                  children: [
                    /* @__PURE__ */ e("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ e("header", { className: "mds-sheet-header", children: r !== void 0 ? r : /* @__PURE__ */ e("h2", { className: "mds-sheet-title mds-type-title-section", children: t }) })
                  ]
                }
              ),
              /* @__PURE__ */ e("div", { className: "mds-sheet-close", children: /* @__PURE__ */ e(K, { label: t, onPress: C, children: /* @__PURE__ */ e(xt, {}) }) }),
              s ? /* @__PURE__ */ e("div", { className: "mds-sheet-actions", children: s }) : null,
              /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: a })
            ]
          }
        )
      ]
    }
  );
}
const ro = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], hn = ["day", "week", "month"];
function ss({
  value: t,
  items: n = hn,
  max: a,
  weekStart: r = 0,
  onChange: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const [p, h] = B(!1), f = et(t, r), b = Re(), k = mn(f, r, b), g = Mt(f, r, 1), v = be(a), y = v !== void 0 && ne(We(g)) > ne(v), N = f.size === "day" || f.size === "week" || f.size === "month" ? Gr(f.size, r, b) : void 0, x = N !== void 0 && !Xr(f, N), A = ["mds-period-switcher", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: A, "data-size": f.size, ...u, children: [
    /* @__PURE__ */ e(
      K,
      {
        label: d(Ht(f.size, -1)),
        onPress: () => s?.(Mt(f, r, -1)),
        children: /* @__PURE__ */ e(kt, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ e(ds, { text: k.text }) : /* @__PURE__ */ e(
      is,
      {
        name: d("period.srName", { spoken: k.spoken }),
        text: k.text,
        onOpen: () => h(!0)
      }
    ),
    /* @__PURE__ */ e(
      K,
      {
        label: d(Ht(f.size, 1)),
        onPress: () => s?.(g),
        disabled: y,
        children: /* @__PURE__ */ e(Me, { size: 24 })
      }
    ),
    x && N ? /* @__PURE__ */ e(
      de,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => s?.(N),
        children: d(ms(f.size))
      }
    ) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: k.spoken }),
    p && n.length > 1 ? /* @__PURE__ */ e(
      os,
      {
        value: f,
        items: n,
        weekStart: r,
        onResize: (S) => {
          s?.(S), h(!1);
        },
        onDismiss: () => h(!1)
      }
    ) : null
  ] });
}
function is({
  name: t,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: s } = $({ onPress: a }), i = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: i, "aria-label": t, ...s, children: [
    /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ e(vt, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function ds({ text: t }) {
  return /* @__PURE__ */ e("span", { className: "mds-period-label", children: /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t) });
}
function os({
  value: t,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: s
}) {
  const [i, o] = B(!1), l = hn.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: d(cs(m))
  }));
  return /* @__PURE__ */ c(J, { label: d("period.sheetTitle"), onDismiss: s, children: [
    l.length > 1 ? /* @__PURE__ */ e(
      tt,
      {
        label: d("period.sizeGroup"),
        leading: l,
        value: t.size === "custom" ? "" : t.size,
        onChange: (m) => {
          r(et({ size: m, start: t.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ e(ls, { armed: i, onArm: () => o(!0) }) : null,
    i ? /* @__PURE__ */ e(ge, { label: d("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function ls({ armed: t, onArm: n }) {
  const { isPressed: a, pressProps: r } = $({ onPress: n }), s = [
    "mds-period-custom",
    t ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", className: s, "aria-pressed": t, ...r, children: /* @__PURE__ */ e("span", { className: "mds-period-custom-text mds-type-body-strong", children: d("period.custom") }) });
}
function cs(t) {
  return t === "day" ? "period.day" : t === "week" ? "period.week" : t === "month" ? "period.month" : "period.custom";
}
function Ht(t, n) {
  return t === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : t === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : t === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function ms(t) {
  return t === "week" ? "period.thisWeek" : t === "month" ? "period.thisMonth" : "period.today";
}
const so = [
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
function pn({ label: t, value: n, min: a, max: r, onChange: s, onDismiss: i }) {
  const [o, l] = B(() => {
    const u = be(n) ?? Re();
    return { size: "month", start: `01/${String(u.month).padStart(2, "0")}/${u.year}` };
  }), m = o.start.slice(3);
  return /* @__PURE__ */ c(J, { label: t, onDismiss: i, children: [
    /* @__PURE__ */ e(ss, { items: ["month"], value: o, onChange: l }),
    /* @__PURE__ */ e(
      Qr,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: us(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (u) => typeof u == "string" && s?.(u)
      },
      m
    )
  ] });
}
function us(t, n) {
  const a = be(t);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function io({
  label: t,
  value: n,
  min: a,
  max: r,
  onChange: s,
  optional: i = !1,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const [b, k] = B(!1), g = [
    "mds-date-field",
    l === "error" ? "mds-date-field--error" : "",
    o ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), v = n !== void 0 ? mn({ size: "day", start: n }, 0).spoken : void 0, y = v !== void 0 ? d("datePicker.srName", { label: t, date: v }) : t;
  return /* @__PURE__ */ c("span", { ref: h, id: u, style: p, className: g, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-date-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      hs,
      {
        name: y,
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
    b ? /* @__PURE__ */ e(
      pn,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        onChange: (N) => {
          s?.(N), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function hs({
  name: t,
  text: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  optional: o,
  onClearValue: l
}) {
  const { isPressed: m, pressProps: u } = $({ onPress: s, disabled: a }), p = [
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
        ...u,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-date-field-text", children: n }) : /* @__PURE__ */ e("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ e(rn, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    o && i ? /* @__PURE__ */ e(K, { label: d("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(Ve, { size: 20 }) }) : null
  ] });
}
const oo = [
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
function it(t) {
  if (!t) return Number.NaN;
  const n = t.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s) ? Number.NaN : s * 1e4 + r * 100 + a;
}
function lo({
  label: t,
  value: n,
  items: a,
  min: r,
  max: s,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const [b, k] = B(!1), g = a.some((x) => x.value === n), v = n !== void 0 && !g ? n : void 0, y = (x) => {
    const A = it(x), S = it(r), M = it(s);
    return !!(Number.isFinite(A) && Number.isFinite(S) && A < S || Number.isFinite(A) && Number.isFinite(M) && A > M);
  }, N = [
    "mds-date-quick",
    l === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: u,
      style: p,
      className: N,
      role: "radiogroup",
      "aria-label": t,
      "data-value": n ?? "",
      ...f,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-date-quick-row", children: [
          a.map((x) => /* @__PURE__ */ e(
            ps,
            {
              item: x,
              selected: x.value === n,
              disabled: o || y(x.value),
              onChange: i
            },
            x.value
          )),
          /* @__PURE__ */ e(
            fs,
            {
              customDate: v,
              disabled: o,
              onChange: i,
              onOpenSheet: () => k(!0)
            }
          )
        ] }),
        l === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-quick-error mds-type-caption", children: d("dateQuick.choose") }) : null,
        b ? /* @__PURE__ */ e(
          pn,
          {
            label: d("dateQuick.other"),
            value: v,
            min: r,
            max: s,
            onChange: (x) => {
              i?.(x), k(!1);
            },
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
function ps({
  item: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = $({ onPress: () => r?.(t.value), disabled: a }), o = [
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
function fs({
  customDate: t,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const s = t !== void 0, { isPressed: i, pressProps: o } = $({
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
      children: s ? /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: t }) : /* @__PURE__ */ c(_, { children: [
        /* @__PURE__ */ e(rn, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: d("dateQuick.other") })
      ] })
    }
  );
}
const co = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function bs(t) {
  return t < 10 ? `0${t}` : String(t);
}
function fn(t) {
  const n = Math.max(0, Math.min(1439, Math.round(t))), a = Math.floor(n / 60), r = n % 60, s = a < 12, o = `${a % 12 === 0 ? 12 : a % 12}:${bs(r)}`;
  return {
    text: `${o} ${d(s ? "time.am" : "time.pm")}`,
    spoken: `${o} ${d(s ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const $t = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function mo({
  label: t,
  value: n,
  step: a = 15,
  min: r,
  max: s,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const [b, k] = B(!1), g = n !== void 0 ? fn(n) : void 0, v = [
    "mds-time-field",
    l === "error" ? "mds-time-field--error" : "",
    o ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: h, id: u, style: p, className: v, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-time-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      gs,
      {
        label: t,
        formatted: g,
        disabled: o,
        error: l === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ e("span", { className: "mds-time-field-error mds-type-caption", children: d("timePicker.choose") }) : null,
    b ? /* @__PURE__ */ e(
      ks,
      {
        label: t,
        value: n,
        step: a,
        min: r,
        max: s,
        onApply: (y) => {
          i?.(y), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function gs({
  label: t,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: o
}) {
  const { isPressed: l, pressProps: m } = $({ onPress: s, disabled: a }), u = n ? d("timePicker.srName", { label: t, time: n.spoken }) : t, p = [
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
        "aria-label": u,
        disabled: a,
        "data-ds-exempt": "",
        ...m,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ e("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ e(Nt, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    i ? /* @__PURE__ */ e(K, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ e(Ve, { size: 20 }) }) : null
  ] });
}
function ks({
  label: t,
  value: n,
  step: a,
  min: r,
  max: s,
  onApply: i,
  onDismiss: o
}) {
  const [l, m] = B(n), [u, p] = B(n !== void 0 && n >= 720 ? "pm" : "am"), h = l !== void 0 ? fn(l) : void 0, f = u === "am", b = vs(a), k = (N) => (r === void 0 || N >= r) && (s === void 0 || N <= s), g = (N) => b.some((x) => k(dt(N, x, f))), v = (N) => $t.some((x) => k(dt(x, N, f))), y = () => {
    l !== void 0 && i(l);
  };
  return /* @__PURE__ */ c(J, { variant: "form", label: t, onDismiss: o, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-time-sheet-value mds-type-number-lg", children: h ? h.text : d("money.missing") }) }),
    /* @__PURE__ */ e(
      tt,
      {
        label: d("time.periodGroup"),
        leading: [
          { value: "am", label: d("time.am") },
          { value: "pm", label: d("time.pm") }
        ],
        value: u,
        onChange: (N) => {
          if (p(N === "pm" ? "pm" : "am"), l === void 0) return;
          const x = Math.floor(l / 60), A = x % 12 === 0 ? 12 : x % 12, S = N === "pm" ? 12 : 0, M = A % 12 + S;
          m(M * 60 + l % 60);
        }
      }
    ),
    /* @__PURE__ */ e(
      Zt,
      {
        title: d("time.hour"),
        options: $t.map((N) => ({
          value: String(N),
          label: String(N),
          disabled: !g(N)
        })),
        selected: l === void 0 ? void 0 : String(Math.floor(l / 60) % 12 === 0 ? 12 : Math.floor(l / 60) % 12),
        onChange: (N) => {
          const x = Number.parseInt(N, 10), A = l === void 0 ? 0 : l % 60;
          m(dt(x, A, f));
        }
      }
    ),
    /* @__PURE__ */ e(
      Zt,
      {
        title: d("time.minutes"),
        options: b.map((N) => ({
          value: String(N),
          label: N < 10 ? `0${N}` : String(N),
          disabled: !v(N)
        })),
        selected: l === void 0 ? void 0 : String(l % 60),
        onChange: (N) => {
          const x = Number.parseInt(N, 10), A = l === void 0 ? 12 : Math.floor(l / 60);
          m(A * 60 + x);
        }
      }
    ),
    /* @__PURE__ */ e(ge, { label: d("timePicker.apply"), onPress: y, disabled: l === void 0, leading: !0 })
  ] });
}
function dt(t, n, a) {
  return (t % 12 + (a ? 0 : 12)) * 60 + n;
}
function vs(t) {
  const n = t > 0 && 60 % t === 0 ? t : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function Zt({
  title: t,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ c("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ e("span", { className: "mds-time-slot-title mds-type-label-strong", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": t, children: n.map((s) => /* @__PURE__ */ e(
      xs,
      {
        option: s,
        selected: s.value === a,
        onChange: r
      },
      s.value
    )) })
  ] });
}
function xs({
  option: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = $({ onPress: () => a(t.value), disabled: t.disabled }), i = [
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
const uo = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function ys(t) {
  return t === 1 ? d("duration.hourOne") : t === 2 ? d("duration.hourTwo") : `${t} ${t >= 3 && t <= 10 ? d("duration.hourFew") : d("duration.hourMany")}`;
}
function Ns(t) {
  return t === 1 ? d("duration.minuteOne") : t === 2 ? d("duration.minuteTwo") : `${t} ${t >= 3 && t <= 10 ? d("duration.minuteFew") : d("duration.minuteMany")}`;
}
function ht(t) {
  const n = Math.max(0, Math.min(1440, Math.round(t))), a = Math.floor(n / 60), r = n % 60, s = [];
  return a > 0 && s.push(ys(a)), r === 30 && a > 0 ? s.push(d("duration.half")) : r > 0 && s.push(`${a > 0 ? d("duration.and") : ""}${Ns(r)}`), s.join(" ");
}
const ws = [15, 30, 45, 60, 90, 120, 180, 240];
function ho({
  label: t,
  value: n,
  min: a = 15,
  max: r = 720,
  step: s = 15,
  onChange: i,
  disabled: o = !1,
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const [f, b] = B(!1), k = [
    "mds-duration-field",
    o ? "mds-duration-field--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: p, id: m, style: u, className: k, ...h, children: [
    /* @__PURE__ */ e("span", { className: "mds-duration-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Ss,
      {
        label: t,
        text: n !== void 0 ? ht(n) : void 0,
        disabled: o,
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    f ? /* @__PURE__ */ e(
      Ps,
      {
        label: t,
        value: n,
        min: a,
        max: r,
        step: s,
        onApply: (g) => {
          i?.(g), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Ss({
  label: t,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: s,
  onClearValue: i
}) {
  const { isPressed: o, pressProps: l } = $({ onPress: r, disabled: a }), m = n ? d("durationPicker.srName", { label: t, duration: n }) : t, u = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: u,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...l,
        children: /* @__PURE__ */ e("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    s ? /* @__PURE__ */ e(K, { label: d("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ e(Ve, { size: 20 }) }) : null
  ] });
}
function Ps({
  label: t,
  value: n,
  min: a,
  max: r,
  step: s,
  onApply: i,
  onDismiss: o
}) {
  const [l, m] = B(n), u = l !== void 0 ? ht(l) : void 0;
  return /* @__PURE__ */ c(J, { label: t, onDismiss: o, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: u ?? d("money.missing") }) }),
    /* @__PURE__ */ e("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": d("duration.common"), children: ws.map((p) => /* @__PURE__ */ e(
      As,
      {
        label: ht(p),
        selected: l === p,
        onChange: () => m(p)
      },
      p
    )) }),
    /* @__PURE__ */ c("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ e("span", { className: "mds-duration-other-title mds-type-label-strong", children: d("duration.other") }),
      /* @__PURE__ */ e(
        _r,
        {
          label: d("duration.other"),
          value: l,
          min: a,
          max: r,
          step: s,
          onChange: (p) => m(Math.min(Math.max(p, a), r))
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: u ?? "" }),
      /* @__PURE__ */ e("span", { className: "mds-duration-other-text mds-type-body", children: u ?? "" })
    ] }),
    /* @__PURE__ */ e(
      ge,
      {
        label: d("durationPicker.apply"),
        onPress: () => l !== void 0 && i(l),
        disabled: l === void 0,
        leading: !0
      }
    )
  ] });
}
function As({
  label: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = $({ onPress: a }), i = [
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
const po = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function nt({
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
      ...o,
      children: [
        /* @__PURE__ */ e("p", { className: "mds-empty-state-sentence", children: t }),
        n ? /* @__PURE__ */ e("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const fo = ["default", "withAction"], Bs = {
  done: Ha,
  waiting: Za
};
function js(t) {
  let n = t.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function Q({
  size: t = "md",
  variant: n = "surface",
  value: a,
  tone: r,
  children: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = r === "done" || r === "waiting" ? Bs[r] : null, h = s ? void 0 : a ? js(a) : void 0, f = [
    "mds-entity-mark",
    `mds-entity-mark--${t}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { ref: m, id: o, style: l, className: f, "aria-hidden": "true", ...u, children: [
    s ?? (h ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-initial", children: h }) : null),
    p ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ e(p, { size: 14 }) }) : null
  ] });
}
const bo = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function It(t) {
  return t != null && typeof t != "string";
}
function Ne({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: s,
  trailing: i,
  onPress: o,
  landed: l = !1,
  disabled: m = !1,
  className: u,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: g } = $({ onPress: () => o?.(), disabled: m }), v = o !== void 0, y = [
    "mds-object-row",
    It(t) ? "mds-object-row--icon" : "",
    k ? "mds-object-row--pressed" : "",
    l ? "mds-object-row--landed" : "",
    m ? "mds-object-row--disabled" : "",
    v ? "" : "mds-object-row--passive",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    v ? "button" : "div",
    {
      ref: f,
      id: p,
      style: h,
      type: v ? "button" : void 0,
      className: y,
      disabled: v ? m : void 0,
      ...v ? g : {},
      ...b,
      children: [
        It(t) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ e("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: t })
        ) : /* @__PURE__ */ e(Q, { size: "md", tone: n, value: typeof t == "string" ? t : a }),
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
const go = [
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
      ref: s,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${t}`, n].filter(Boolean).join(" "),
      ...i
    }
  );
}
const ko = ["body", "caption", "hero", "mark"], Ms = [0, 1, 2];
function vo({
  label: t,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: s = !1,
  onChange: i,
  disabled: o = !1,
  state: l = "idle",
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const [b, k] = B(!1), g = [
    "mds-party-field",
    l === "error" ? "mds-party-field--error" : "",
    o ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), v = n !== void 0 ? d("party.srName", { label: t, name: n.label }) : d("party.srNone", { label: t });
  return /* @__PURE__ */ c("span", { ref: h, id: u, style: p, className: g, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-party-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      Cs,
      {
        name: v,
        party: n,
        disabled: o,
        error: l === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    l === "error" ? /* @__PURE__ */ e("span", { className: "mds-party-field-error mds-type-caption", children: d("party.choose") }) : null,
    b ? /* @__PURE__ */ e(
      Ts,
      {
        label: t,
        value: n,
        items: a,
        mode: r,
        loading: s,
        onPick: (y) => {
          i?.(y), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function Cs({
  name: t,
  party: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: o
}) {
  const { isPressed: l, pressProps: m } = $({ onPress: s, disabled: a }), u = [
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
        className: u,
        "aria-label": t,
        disabled: a,
        ...m,
        children: n ? /* @__PURE__ */ c(_, { children: [
          /* @__PURE__ */ e(Q, { size: "sm", value: n.label }),
          /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    i ? /* @__PURE__ */ e(K, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ e(Ve, { size: 20 }) }) : null
  ] });
}
function Ts({
  label: t,
  value: n,
  items: a,
  mode: r,
  loading: s,
  onPick: i,
  onDismiss: o
}) {
  const [l, m] = B(""), u = I(null);
  W(() => {
    u.current?.querySelector("input")?.focus();
  }, []);
  const p = l.trim().toLowerCase(), h = p ? a.filter((g) => g.label.toLowerCase().includes(p)) : a, f = p && a.some((g) => g.label.trim().toLowerCase() === p), b = l.trim(), k = b !== "" && !f;
  return /* @__PURE__ */ e(J, { label: t, onDismiss: o, children: /* @__PURE__ */ c("div", { ref: u, className: "mds-party-sheet", children: [
    /* @__PURE__ */ e(
      dn,
      {
        label: t,
        placeholder: d("search.in", { area: t }),
        value: l,
        onChange: m
      }
    ),
    s ? /* @__PURE__ */ e("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: Ms.map((g) => /* @__PURE__ */ c("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ e(H, { variant: "mark" }),
      /* @__PURE__ */ c("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] }, g)) }) : h.length === 0 && !k ? a.length === 0 ? /* @__PURE__ */ e(nt, { label: d("party.empty") }) : null : /* @__PURE__ */ c("div", { className: "mds-party-rows", role: "listbox", "aria-label": t, children: [
      k ? /* @__PURE__ */ e(
        $s,
        {
          name: b,
          role: r,
          onPick: () => i({ value: b, label: b })
        }
      ) : null,
      h.map((g) => /* @__PURE__ */ e(
        Hs,
        {
          party: g,
          selected: n?.value === g.value,
          onPick: () => i(g)
        },
        g.value
      ))
    ] })
  ] }) });
}
function Hs({
  party: t,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = $({ onPress: a }), i = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("div", { className: i, role: "option", "aria-selected": n, children: /* @__PURE__ */ e(
    Ne,
    {
      label: t.label,
      caption: t.caption,
      leading: t.label,
      value: t.debt !== void 0 ? /* @__PURE__ */ e(Y, { value: t.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ e(ve, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...s
    }
  ) });
}
function $s({
  name: t,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = $({ onPress: a }), i = [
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
        /* @__PURE__ */ e("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ e(Ye, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-party-add-text mds-type-body-strong", children: l })
      ]
    }
  );
}
const xo = [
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
function yo({
  label: t,
  items: n,
  value: a,
  direction: r = "out",
  onChange: s,
  disabled: i = !1,
  state: o = "idle",
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const [f, b] = B(!1), k = [
    "mds-fund-picker",
    o === "error" ? "mds-fund-picker--error" : "",
    i ? "mds-fund-picker--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: p, id: m, style: u, className: k, "data-count": n.length, ...h, children: [
    n.length === 1 ? /* @__PURE__ */ e(Zs, { fund: n[0], direction: r, disabled: i, onOpen: () => b(!0) }) : n.length <= 4 ? /* @__PURE__ */ e(
      Is,
      {
        label: t,
        items: n,
        value: a,
        disabled: i,
        onChange: s
      }
    ) : /* @__PURE__ */ e(_, { children: /* @__PURE__ */ e(
      Ds,
      {
        label: t,
        fund: n.find((g) => g.value === a),
        disabled: i,
        onOpen: () => b(!0)
      }
    ) }),
    o === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-picker-error mds-type-caption", children: d("fund.choose") }) : null,
    f ? /* @__PURE__ */ e(
      Vs,
      {
        label: t,
        items: n,
        value: a,
        onPick: (g) => {
          s?.(g), b(!1);
        },
        onDismiss: () => b(!1)
      }
    ) : null
  ] });
}
function Zs({
  fund: t,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = $({ onPress: r, disabled: a }), o = [
    "mds-fund-single",
    s ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("button", { type: "button", className: o, disabled: a, ...i, children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: t.leading }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-prefix mds-type-label", children: d(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-name mds-type-body-strong", children: t.label })
  ] });
}
function Is({
  label: t,
  items: n,
  value: a,
  disabled: r,
  onChange: s
}) {
  const { hidden: i } = he();
  return /* @__PURE__ */ c("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-chips-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": t, children: n.map((o) => /* @__PURE__ */ e(
      Ls,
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
function Ls({
  fund: t,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: s
}) {
  const { isPressed: i, pressProps: o } = $({ onPress: s, disabled: r || t.disabled }), l = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = t.label;
  if (t.balance !== void 0) {
    const u = ae(t.balance, { hidden: a, texts: O() });
    m = d("fund.srChip", { name: m, balance: u.aria });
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
        t.balance !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ e(Y, { value: t.balance }) }) : null
      ]
    }
  );
}
function Ds({
  label: t,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = $({ onPress: r, disabled: a }), o = [
    "mds-text-field-input",
    "mds-picker-field-box",
    s ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ e("button", { type: "button", className: o, "aria-label": t, disabled: a, ...i, children: n ? /* @__PURE__ */ c(_, { children: [
      /* @__PURE__ */ e("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function Vs({
  label: t,
  items: n,
  value: a,
  onPick: r,
  onDismiss: s
}) {
  return /* @__PURE__ */ e(J, { label: t, onDismiss: s, children: /* @__PURE__ */ e("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": t, children: n.map((i) => {
    const o = i.disabled;
    return /* @__PURE__ */ e(
      Ne,
      {
        label: i.label,
        leading: i.leading,
        value: i.balance !== void 0 ? /* @__PURE__ */ e(Y, { value: i.balance }) : void 0,
        trailing: i.value === a ? /* @__PURE__ */ e(ve, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: o,
        onPress: o ? void 0 : () => r(i.value)
      },
      i.value
    );
  }) }) });
}
const No = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function Pt({
  label: t,
  caption: n,
  value: a,
  onPress: r,
  onDismiss: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = I(null);
  return W(() => {
    p.current?.focus();
  }, []), /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-confirm-sheet", i].filter(Boolean).join(" "),
      ...u,
      children: /* @__PURE__ */ c(
        J,
        {
          label: t,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ c("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ e("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ e(an, {}) }),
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
const wo = [
  "default",
  "focused",
  "pressed"
], Fs = {
  done: Kt,
  waiting: xa,
  problem: yt,
  info: wa
}, Rs = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function se({
  tone: t,
  label: n,
  icon: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = t === "neutral" ? null : Fs[t], u = ["mds-status-badge", `mds-status-badge--${t}`, r].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { ref: o, id: s, style: i, className: u, ...l, children: /* @__PURE__ */ c("span", { className: "mds-status-badge-content", children: [
    a ? /* @__PURE__ */ e("span", { className: "mds-status-badge-icon", children: a }) : m ? /* @__PURE__ */ e(m, { size: 14 }) : null,
    /* @__PURE__ */ e("span", { className: "mds-status-badge-label", children: n ?? d(Rs[t]) })
  ] }, t) });
}
const So = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], Es = 5 * 1024 * 1024, Os = "image/jpeg,image/png,image/webp", zs = ["image/jpeg", "image/png", "image/webp"], qs = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function Po({
  label: t,
  items: n,
  max: a = 6,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const [h, f] = B([]), [b, k] = B(void 0), [g, v] = B(void 0), [y, N] = B(void 0), x = I(null), A = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", o].filter(Boolean).join(" "), S = I(""), [M, w] = B(""), j = (C) => {
    if (!C || C.length === 0) return;
    const L = [], F = [];
    for (const z of Array.from(C)) {
      if (z.size > Es) {
        L.includes("photo.tooBig") || L.push("photo.tooBig");
        continue;
      }
      if (!zs.includes(z.type)) {
        L.includes("photo.badType") || L.push("photo.badType");
        continue;
      }
      if (n.length + F.length >= a) {
        L.includes("photo.tooMany") || L.push("photo.tooMany");
        continue;
      }
      F.push({ value: `${z.name}-${z.size}`, url: URL.createObjectURL(z), state: "uploading" });
    }
    F.length > 0 ? (f(L.filter((z) => z !== "photo.tooMany" || F.length === 0)), S.current = d("photo.srUploading"), w(S.current), r?.([...n, ...F]), L.length > 0 && f(L)) : f(L);
  }, T = (C, L) => {
    const F = n.findIndex((G) => G.value === C), z = F + L;
    if (F < 0 || z < 0 || z >= n.length) return n;
    const U = [...n];
    return [U[F], U[z]] = [U[z], U[F]], U;
  }, P = n.find((C) => C.value === b);
  return /* @__PURE__ */ c("div", { ref: u, id: l, style: m, className: A, ...p, children: [
    /* @__PURE__ */ c("div", { className: "mds-photo-grid", role: "list", "aria-label": t, children: [
      n.length < a ? /* @__PURE__ */ e(
        _s,
        {
          disabled: s,
          onOpen: () => x.current?.click()
        }
      ) : null,
      n.map((C, L) => /* @__PURE__ */ e(
        Ys,
        {
          item: C,
          index: L,
          total: n.length,
          disabled: s,
          dragging: y === C.value,
          onMenu: () => k(C.value),
          onRetry: () => r?.(
            n.map((F) => F.value === C.value ? { ...F, state: "uploading" } : F)
          ),
          onDragStart: () => N(C.value),
          onDragOver: (F) => {
            if (F !== C.value) {
              const z = n.findIndex((G) => G.value === C.value), U = n.findIndex((G) => G.value === F);
              if (z >= 0 && U >= 0) {
                const G = [...n];
                [G[z], G[U]] = [G[U], G[z]], r?.(G);
              }
            }
          },
          onDragEnd: () => N(void 0)
        },
        C.value
      ))
    ] }),
    h.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: h.map((C) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: d(qs[C]) }, C)) }) : null,
    i === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: M }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: x,
        type: "file",
        accept: Os,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (C) => {
          j(C.target.files), C.target.value = "";
        }
      }
    ),
    P ? /* @__PURE__ */ e(J, { label: t, onDismiss: () => k(void 0), children: /* @__PURE__ */ c("div", { className: "mds-photo-menu", role: "menu", "aria-label": t, children: [
      ot(P, n) > 0 ? /* @__PURE__ */ e(Ee, { label: d("photo.makeCover"), onPress: () => {
        r?.([P, ...n.filter((C) => C.value !== P.value)]), k(void 0);
      } }) : null,
      ot(P, n) > 0 ? /* @__PURE__ */ e(Ee, { label: d("photo.moveEarlier"), onPress: () => {
        r?.(T(P.value, -1)), k(void 0);
      } }) : null,
      ot(P, n) < n.length - 1 ? /* @__PURE__ */ e(Ee, { label: d("photo.moveLater"), onPress: () => {
        r?.(T(P.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ e(Ee, { label: d("photo.delete"), danger: !0, onPress: () => {
        v(P.value), k(void 0);
      } })
    ] }) }) : null,
    g ? /* @__PURE__ */ e(
      Pt,
      {
        label: d("photo.confirmTitle"),
        caption: d("photo.confirmCaption"),
        value: d("photo.delete"),
        onPress: () => {
          r?.(n.filter((C) => C.value !== g)), v(void 0);
        },
        onDismiss: () => v(void 0)
      }
    ) : null
  ] });
}
function ot(t, n) {
  return n.findIndex((a) => a.value === t.value);
}
function _s({ disabled: t, onOpen: n }) {
  const { isPressed: a, pressProps: r } = $({ onPress: n, disabled: t }), s = [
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
        /* @__PURE__ */ e(wt, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-photo-add-label mds-type-caption-strong", children: d("photo.add") })
      ]
    }
  );
}
function Ys({
  item: t,
  index: n,
  total: a,
  disabled: r,
  dragging: s,
  onMenu: i,
  onRetry: o,
  onDragStart: l,
  onDragOver: m,
  onDragEnd: u
}) {
  const p = n === 0, h = t.state === "uploading", f = t.state === "failed", b = p ? d("photo.srTileCover", { index: n + 1, total: a, cover: d("photo.cover") }) : d("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = $({
    onPress: () => {
    },
    onLongPress: l,
    disabled: r || h
  }), g = [
    "mds-photo-tile",
    "mds-photo-photo",
    h ? "mds-photo-photo--uploading" : "",
    f ? "mds-photo-photo--failed" : "",
    s ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return W(() => {
    if (f) {
      const v = document.createElement("span");
      v.className = "mds-visually-hidden", v.setAttribute("role", "alert"), v.textContent = d("photo.srFailed"), document.body.appendChild(v);
      const y = window.setTimeout(() => v.remove(), 100);
      return () => {
        window.clearTimeout(y), v.remove();
      };
    }
  }, [f]), /* @__PURE__ */ c(
    "div",
    {
      className: g,
      role: "listitem",
      "aria-label": f ? d("photo.srTileFailed", { name: b }) : b,
      onPointerOver: s ? (v) => {
        const y = v.currentTarget.dataset.photo;
        y && m(y);
      } : void 0,
      "data-photo": t.value,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-photo-frame", ...s ? {} : k, onPointerUp: s ? u : void 0, children: t.url ? /* @__PURE__ */ e("img", { src: t.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ e("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        p ? /* @__PURE__ */ e("span", { className: "mds-photo-cover", children: /* @__PURE__ */ e(se, { tone: "neutral", label: d("photo.cover") }) }) : null,
        !h && !f ? /* @__PURE__ */ e("span", { className: "mds-photo-more", children: /* @__PURE__ */ e(K, { label: d("photo.more"), onPress: i, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(nn, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        f ? /* @__PURE__ */ e("span", { className: "mds-photo-retry", children: /* @__PURE__ */ e(K, { label: d("photo.retry"), onPress: o, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(Jt, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Ee({ label: t, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: s } = $({ onPress: a }), i = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", role: "menuitem", className: i, ...s, children: /* @__PURE__ */ e("span", { className: "mds-photo-menu-label mds-type-body-strong", children: t }) });
}
const Ao = [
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
], Lt = 60, Ws = 50, Us = [0.4, 0.7, 1, 0.6, 0.35];
function Gs({
  value: t,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: s = !1,
  supported: i = !0,
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const [h, f] = B(!1), [b, k] = B(0), [g, v] = B(!0), [y, N] = B(void 0), x = I(null), A = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", o].filter(Boolean).join(" "), [S, M] = B("");
  W(() => {
    if (!h) return;
    const C = window.setInterval(() => {
      k((L) => L + 1 >= Lt ? (f(!1), N(d("voice.endedAtMinute")), M(d("voice.endedAtMinute")), Lt) : L + 1);
    }, 1e3);
    return () => window.clearInterval(C);
  }, [h]), W(() => {
    !h && b > 0 && x.current?.focus();
  }, [h, b]);
  const w = () => {
    k(0), v(!0), N(void 0), f(!0), M(d("voice.started"));
  }, j = () => {
    f(!1), (t === void 0 || t === "") && v(!1), M(d("voice.ended"));
  }, T = `${Math.floor(b / 60)}:${String(b % 60).padStart(2, "0")}`, P = b >= Ws;
  return /* @__PURE__ */ c("div", { ref: u, id: l, style: m, className: A, ...p, children: [
    h ? /* @__PURE__ */ c("div", { className: "mds-voice-bar", role: "status", "aria-label": d("voice.recording"), children: [
      /* @__PURE__ */ e("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Us.map((C, L) => /* @__PURE__ */ e("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": C }, L)) }),
      /* @__PURE__ */ e("span", { className: "mds-voice-live mds-type-body", children: d("voice.recordingWord") }),
      /* @__PURE__ */ c("span", { className: P ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        T,
        P ? ` ${d("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ e(K, { label: d("voice.stop"), onPress: j, children: /* @__PURE__ */ e(lr, { size: 24 }) })
    ] }) : /* @__PURE__ */ c("div", { className: "mds-voice-row", children: [
      i ? /* @__PURE__ */ e(K, { label: d("voice.start"), onPress: w, disabled: r || n === "loading", children: /* @__PURE__ */ e(sn, { size: 24 }) }) : null,
      t !== void 0 || !g || b > 0 ? /* @__PURE__ */ c("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ e(
          Fe,
          {
            label: d("voice.review"),
            value: t ?? "",
            onChange: a,
            disabled: r,
            ref: x
          }
        ),
        /* @__PURE__ */ e(de, { variant: "primary", onPress: () => {
        }, disabled: t === void 0 || t === "", children: d("voice.send") })
      ] }) : null
    ] }),
    g ? null : /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: d("voice.heardNothing") }),
    y ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: y }) : null,
    s ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: d("voice.permission") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S })
  ] });
}
const Bo = [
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
], Dt = De("quality.slide-confirm-ratio"), Xs = De("motion.hold-confirm.ms"), Qs = De("motion.press-cancel-px");
function Ks() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Js = { max: 0, direction: "rtl" };
function jo({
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
  const u = I(null), p = I(null), [h, f] = B(0), [b, k] = B(!1), [g, v] = B(!1), [y, N] = B(!1), [x, A] = B(Js), [S, M] = B(!1), w = I({ x: 0, moved: !1 }), j = I(void 0), T = ie(() => {
    const q = u.current?.getBoundingClientRect(), pe = p.current?.getBoundingClientRect();
    if (!q || !pe || q.width <= pe.width) return x;
    const ke = {
      max: q.width - pe.width,
      direction: window.getComputedStyle(u.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (ke.max !== x.max || ke.direction !== x.direction) && A(ke), ke;
  }, [x]);
  Be(() => {
    T();
  }), Be(() => {
    if (typeof ResizeObserver > "u") return;
    const q = new ResizeObserver(() => T());
    return u.current && q.observe(u.current), () => q.disconnect();
  }, [T]);
  const P = r !== "idle", [C, L] = B(P);
  C !== P && (L(P), P || (f(0), M(!1))), W(
    () => () => window.clearTimeout(j.current),
    []
  );
  const F = () => {
    window.clearTimeout(j.current), v(!1), N(!1), M(!0), w.current.moved = !0;
    const q = T();
    f(q.max), n?.();
  }, z = () => {
    v(!0), j.current = window.setTimeout(() => {
      F();
    }, Xs);
  }, U = () => {
    window.clearTimeout(j.current), v(!1);
  }, G = (q) => {
    a || r !== "idle" || (T(), w.current = { x: q.clientX, moved: !1 }, M(!1), k(!0), q.currentTarget.setPointerCapture?.(q.pointerId), z());
  }, E = (q) => {
    if (!b) return;
    const pe = q.clientX - w.current.x;
    Math.abs(pe) > Qs && (w.current.moved = !0, U());
    const ke = x.direction === "rtl" ? -pe : pe, Sn = Math.min(Math.max(ke, 0), x.max);
    f(Sn);
  }, D = (q, pe) => {
    if (!b || (q.currentTarget.releasePointerCapture?.(q.pointerId), k(!1), U(), S)) return;
    const ke = x.max > 0 ? h / x.max : 0;
    pe && ke >= Dt ? (f(x.max), F()) : (pe || (w.current.moved = !1), f(0));
  }, V = () => {
    if (w.current.moved) {
      w.current.moved = !1;
      return;
    }
    a || r !== "idle" || b || S || (U(), N(!0));
  }, X = (q) => {
    u.current = q, typeof l == "function" ? l(q) : l && (l.current = q);
  }, Z = P || S ? x.max : h, R = x.max > 0 ? Z / x.max : 0, te = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    b ? "mds-slide-confirm--dragging" : "",
    g ? "mds-slide-confirm--holding" : "",
    !P && !S && R >= Dt && x.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    s
  ].filter(Boolean).join(" "), Se = {
    transform: `translateX(${(x.direction === "rtl" ? -1 : 1) * Z}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: b || Ks() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ c(
      "button",
      {
        ref: X,
        type: "button",
        id: i,
        style: o,
        className: te,
        disabled: a,
        "aria-disabled": P || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": d("slide.srName", { label: t }),
        onClick: V,
        ...m,
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - R, 0)) },
              children: t
            }
          ),
          /* @__PURE__ */ c(
            "span",
            {
              ref: p,
              className: "mds-slide-confirm-handle",
              style: Se,
              onPointerDown: G,
              onPointerMove: E,
              onPointerUp: (q) => D(q, !0),
              onPointerCancel: (q) => D(q, !1),
              children: [
                g ? /* @__PURE__ */ e("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ e("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { size: 24 }) }) : /* @__PURE__ */ e(Me, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    y ? /* @__PURE__ */ e(
      Pt,
      {
        label: t,
        caption: d("slide.confirmCaption"),
        value: d("slide.confirmValue"),
        onPress: F,
        onDismiss: () => N(!1)
      }
    ) : null
  ] });
}
const Mo = [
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
  style: o,
  ref: l,
  ...m
}) {
  const u = [
    "mds-surface",
    r === "list" ? "mds-surface--list" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: l, id: i, style: o, className: u, ...m, children: [
    n || a ? /* @__PURE__ */ c("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ e("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ e("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    t
  ] });
}
const Co = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function Le({
  label: t,
  caption: n,
  value: a,
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: o = !1,
  optional: l = !1,
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const b = [
    "mds-field",
    "mds-text-field",
    i === "error" ? "mds-text-field--error" : "",
    o ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), k = u ? `${u}-input` : void 0;
  return /* @__PURE__ */ c("span", { ref: h, id: u, style: p, className: b, ...f, children: [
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
        "aria-label": u ? void 0 : t,
        "aria-invalid": i === "error" || void 0,
        onChange: (g) => r?.(g.target.value)
      }
    ),
    n ? /* @__PURE__ */ c("span", { className: i === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      i === "error" ? /* @__PURE__ */ e(yt, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const To = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function lt(t) {
  let n = 0;
  return t.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const ei = /\D+/g;
function ti(t) {
  const n = t.replace(ei, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function Ho({
  label: t,
  unit: n,
  items: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const h = lt(a), [f, b] = B(null), [k, g] = B(!1), [v, y] = B(""), [N, x] = B(""), [A, S] = B(void 0), [M, w] = B(!1), j = I(0), T = f === "new" || typeof f == "number" && f === h.length - 1, P = f === "new" ? h.length > 0 && h[h.length - 1]?.to !== void 0 ? h[h.length - 1]?.to + 1 : 1 : typeof f == "number" ? h[f]?.from ?? 1 : 1, C = (Z) => {
    const R = typeof Z == "number" ? h[Z] : void 0;
    y(R?.to !== void 0 ? String(R.to) : ""), x(R && R.price !== null && R.price !== void 0 ? String(R.price) : ""), S(void 0), w(!1), g(!1), b(Z);
  }, L = () => {
    b(null), g(!1);
  }, F = d(f === "new" ? "tier.addRow" : "tier.editRow"), z = () => {
    const Z = ti(v);
    return Z === void 0 ? (S(T ? void 0 : d("tier.errorNeedEnd")), w(N === "" || Number(N) <= 0), { ok: !1 }) : Z <= P ? (S(d("tier.errorBelow", { min: P })), w(N === "" || Number(N) <= 0), { ok: !1 }) : N === "" || Number(N) <= 0 ? (S(void 0), w(!0), { ok: !1 }) : (S(void 0), w(!1), { to: Z, ok: !0 });
  }, U = () => {
    const { to: Z, ok: R } = z();
    if (!R || f === null) return;
    const te = Number(N);
    let ue;
    f === "new" ? (j.current += 1, ue = [
      ...h,
      { value: `tier-${j.current}`, from: 1, to: Z, price: te }
    ]) : ue = h.map((Se, q) => q === f ? { ...Se, to: Z, price: te } : Se), r?.(lt(ue)), L();
  }, G = () => {
    if (f === null || f === "new") return;
    const Z = h.filter((R, te) => te !== f);
    r?.(lt(Z)), L();
  }, E = (Z) => Z.to === void 0 ? d("tier.rangeUp", { from: Z.from }) : `${d("tier.range", { from: Z.from, to: Z.to })} ${n}`, D = (Z) => {
    const R = Z.to === void 0 ? d("tier.srRangeUp", { from: Z.from }) : `${d("tier.srRange", { from: Z.from, to: Z.to })} ${n}`, te = ae(Z.price, { texts: O() }).aria;
    return d("tier.srRow", { range: R, price: te });
  }, V = h.length > 0 && h[h.length - 1]?.to === void 0, X = [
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
      ref: u,
      id: l,
      style: m,
      className: X,
      role: "group",
      "aria-label": t,
      "aria-busy": i === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...p,
      children: [
        /* @__PURE__ */ e(Rn, { hidden: !1, children: i === "loading" ? /* @__PURE__ */ e("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map((Z) => /* @__PURE__ */ c("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] }, Z)) }) : h.length === 0 ? /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: s,
            "aria-label": d("tier.addFirst"),
            onClick: () => C("new"),
            children: [
              /* @__PURE__ */ e(Ye, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body", children: d("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ e(re, { children: h.map((Z, R) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: s,
            "aria-label": D(Z),
            "data-ds-check": R === 0 ? "price-tier-row" : void 0,
            onClick: () => C(R),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: E(Z) }),
              /* @__PURE__ */ e(Y, { value: Z.price })
            ]
          },
          Z.value
        )) }) }),
        i === "idle" && h.length > 0 && !V ? /* @__PURE__ */ e(
          de,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: s,
            leading: /* @__PURE__ */ e(Ye, { size: 20 }),
            onPress: () => C("new"),
            children: d("tier.addRow")
          }
        ) : null,
        f !== null ? /* @__PURE__ */ e(
          J,
          {
            variant: "form",
            label: F,
            headerActions: f !== "new" ? /* @__PURE__ */ e(
              K,
              {
                label: d("tier.deleteRow"),
                onPress: () => g(!0),
                children: /* @__PURE__ */ e(mr, { size: 24 })
              }
            ) : void 0,
            onDismiss: L,
            children: /* @__PURE__ */ c("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ e(
                on,
                {
                  label: d("tier.price"),
                  value: N,
                  state: M ? "error" : "idle",
                  onChange: (Z) => {
                    x(Z), w(!1);
                  }
                }
              ),
              /* @__PURE__ */ e(
                Le,
                {
                  label: d("tier.from"),
                  value: String(P),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ e(
                Le,
                {
                  label: d("tier.to"),
                  value: v,
                  state: A ? "error" : "idle",
                  caption: A ?? (T ? d("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: (Z) => {
                    y(Z), S(void 0);
                  }
                }
              ),
              /* @__PURE__ */ e(ge, { label: d("tier.saveRow"), onPress: U })
            ] })
          }
        ) : null,
        k ? /* @__PURE__ */ e(
          Pt,
          {
            label: d("tier.confirmTitle"),
            caption: d("tier.confirmCaption"),
            value: d("tier.deleteRow"),
            onPress: G,
            onDismiss: () => g(!1)
          }
        ) : null
      ]
    }
  );
}
const $o = [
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
], ni = "—", ai = 3;
function ri({ item: t }) {
  return t.value === void 0 || t.value === null || t.value === "" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: ni }) : typeof t.value == "string" || typeof t.value == "number" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: t.value }) }) : /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: t.value });
}
function Zo({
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
      children: n === "loading" ? Array.from({ length: ai }, (m, u) => /* @__PURE__ */ c("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
        /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "body" }) })
      ] }, u)) : t.map((m, u) => /* @__PURE__ */ c(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": u === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", children: m.label }),
            /* @__PURE__ */ e(ri, { item: m })
          ]
        },
        m.label
      ))
    }
  );
}
const Io = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
], bn = "—", si = 3;
function gn(t) {
  return typeof t == "number" ? !0 : Yt(t) && t.type === Y;
}
function ii(t) {
  const n = t.reduce((r, s) => Math.max(r, s.length), 0), a = [];
  for (let r = 0; r < n; r += 1) {
    let s = !0;
    for (const i of t) {
      const o = i[r];
      if (!(o == null || o === "") && !gn(o)) {
        s = !1;
        break;
      }
    }
    a.push(s);
  }
  return a;
}
function di({ cell: t, numeric: n }) {
  const a = n ? "mds-data-table-cell mds-data-table-cell--numeric" : "mds-data-table-cell";
  return t == null || t === "" ? /* @__PURE__ */ e("td", { className: `${a} mds-data-table-cell--missing`, children: bn }) : typeof t == "number" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "ltr", className: "mds-data-table-number mds-type-amount-row", children: t }) }) : typeof t == "string" ? /* @__PURE__ */ e("td", { className: a, children: /* @__PURE__ */ e("bdi", { dir: "auto", className: "mds-data-table-text", children: t }) }) : /* @__PURE__ */ e("td", { className: a, children: t });
}
function Lo({
  label: t,
  items: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const [m, u] = B(!1), p = [
    "mds-data-table",
    /* The scrolled modifier rides the sticky column's END hairline only
     * while the table is horizontally scrolled (23.16). */
    m ? "mds-data-table--scrolled" : "",
    r
  ].filter(Boolean).join(" "), h = n.length > 0, f = h ? n[0] : [], b = a === "loading" || a === "empty" ? [] : n.slice(1), k = ii(b), g = a === "empty" || a === "idle" && n.length <= 1, v = Math.max(f.length, 3), y = f.length > 0 ? f.length : 1, N = b.length > 0 && b[0].every((x) => gn(x));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: p,
      "aria-busy": a === "loading" || void 0,
      "data-ds-check": "data-table",
      ...l,
      children: /* @__PURE__ */ e(re, { className: "mds-data-table-surface", children: /* @__PURE__ */ e(
        "div",
        {
          className: "mds-data-table-scroll",
          onScroll: (x) => u(x.currentTarget.scrollLeft !== 0),
          children: /* @__PURE__ */ c("table", { className: "mds-data-table-table", children: [
            /* @__PURE__ */ e("caption", { className: "mds-visually-hidden", children: t }),
            h ? /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: f.map((x) => /* @__PURE__ */ e("th", { scope: "col", className: "mds-data-table-head mds-type-label-strong", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: String(x) }) }, String(x))) }) }) : null,
            /* @__PURE__ */ e("tbody", { children: a === "loading" ? Array.from({ length: si }, (x, A) => /* @__PURE__ */ e("tr", { className: "mds-data-table-row", "aria-hidden": "true", children: Array.from({ length: v }, (S, M) => /* @__PURE__ */ e("td", { className: "mds-data-table-cell", children: /* @__PURE__ */ e(H, { variant: "body" }) }, M)) }, A)) : g ? /* @__PURE__ */ e("tr", { className: "mds-data-table-row", children: /* @__PURE__ */ e(
              "td",
              {
                colSpan: y,
                className: "mds-data-table-cell mds-data-table-cell--missing",
                "data-ds-check": "data-table-empty",
                children: bn
              }
            ) }) : b.map((x, A) => /* @__PURE__ */ e(
              "tr",
              {
                className: "mds-data-table-row",
                "data-ds-check": A === 0 && N ? "data-table-row" : void 0,
                children: x.map((S, M) => /* @__PURE__ */ e(di, { cell: S, numeric: k[M] ?? !1 }, M))
              },
              `${A}-${x.map((S) => typeof S == "object" ? "" : String(S)).join("→")}`
            )) })
          ] })
        }
      ) })
    }
  );
}
const Do = [
  "default",
  "idle",
  "loading",
  "empty",
  "row-numeric",
  "row-text",
  "value-missing"
];
function oi({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  children: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = je(), h = [
    "mds-disclosure",
    a ? "mds-disclosure--open" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: m, id: o, style: l, className: h, "data-ds-check": "disclosure", ...u, children: [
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
          /* @__PURE__ */ e("span", { className: "mds-disclosure-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(vt, { size: 20 }) })
        ]
      }
    ),
    a ? /* @__PURE__ */ e("div", { className: "mds-disclosure-content", id: p, children: s }) : null
  ] });
}
const Vo = [
  "default",
  "closed",
  "open",
  "open-with-count"
], Vt = 5, li = 3;
function kn() {
  return /* @__PURE__ */ e("span", { className: "mds-activity-dot", "aria-hidden": "true" });
}
function Ft({ events: t, keyPrefix: n }) {
  const a = [];
  let r;
  for (const s of t)
    a.push(s.day !== void 0 && s.day !== r), r = s.day;
  return /* @__PURE__ */ e(_, { children: t.map((s, i) => /* @__PURE__ */ c(Wt, { children: [
    a[i] ? /* @__PURE__ */ e("li", { className: "mds-activity-day mds-type-label-strong", children: s.day }) : null,
    /* @__PURE__ */ c(
      "li",
      {
        className: "mds-activity-item",
        "data-ds-check": i === 0 && n === "top" ? "activity-item" : void 0,
        children: [
          /* @__PURE__ */ e(kn, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text mds-type-body", children: s.text }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time mds-type-caption", children: s.time })
        ]
      }
    )
  ] }, `${n}-${i}-${s.day ?? ""}`)) });
}
function Fo({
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
  const u = ["mds-activity-log", a].filter(Boolean).join(" "), p = n === "loading" ? [] : t.slice(0, Vt), h = n === "loading" ? [] : t.slice(Vt);
  return /* @__PURE__ */ c(
    "ol",
    {
      ref: i,
      id: r,
      style: s,
      className: u,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "activity-log",
      ...o,
      children: [
        n === "loading" ? Array.from({ length: li }, (f, b) => /* @__PURE__ */ c("li", { className: "mds-activity-item", "aria-hidden": "true", children: [
          /* @__PURE__ */ e(kn, {}),
          /* @__PURE__ */ e("span", { className: "mds-activity-text", children: /* @__PURE__ */ e(H, { variant: "body" }) }),
          /* @__PURE__ */ e("span", { className: "mds-activity-time", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
        ] }, b)) : /* @__PURE__ */ e(Ft, { events: p, keyPrefix: "top" }),
        h.length > 0 ? /* @__PURE__ */ e("li", { className: "mds-activity-more", children: /* @__PURE__ */ e(
          oi,
          {
            label: d("activity.fullLog"),
            caption: String(h.length),
            selected: l,
            onChange: m,
            children: /* @__PURE__ */ e("ol", { className: "mds-activity-log mds-activity-log--rest", children: /* @__PURE__ */ e(Ft, { events: h, keyPrefix: "rest" }) })
          }
        ) }) : null
      ]
    }
  );
}
const Ro = [
  "default",
  "idle",
  "loading",
  "empty",
  "day-header",
  "full-log-disclosure"
];
function vn({
  label: t,
  caption: n,
  onPress: a,
  children: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const u = r == null, { isPressed: p, pressProps: h } = $({ onPress: () => a?.(), disabled: u }), f = !u && a !== void 0, b = ["mds-section", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: l, id: i, style: o, className: b, ...m, children: [
    /* @__PURE__ */ c("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ e("h2", { className: "mds-section-title mds-type-title-section", children: t }),
      n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-section-count", children: n }) : null,
      f ? /* @__PURE__ */ c(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", p ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...h,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-section-see-all-label", children: d("button.all") }),
            /* @__PURE__ */ e(Me, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    r
  ] });
}
const Eo = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
];
function we(t) {
  return t == null || typeof t == "boolean" ? "" : typeof t == "string" || typeof t == "number" ? String(t) : Array.isArray(t) ? t.map(we).join(" ") : Yt(t) ? we(t.props.children) : "";
}
function ci({
  item: t,
  disabled: n,
  onPress: a,
  probe: r
}) {
  const { isPressed: s, pressProps: i } = $({ onPress: () => a?.(t), disabled: n }), o = ["mds-linked-chip", s ? "mds-linked-chip--pressed" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      type: "button",
      role: "link",
      className: o,
      "aria-label": we(t.label),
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
function mi({
  item: t,
  disabled: n,
  onPress: a,
  onLongPress: r
}) {
  const { isPressed: s, pressProps: i } = $({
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
      "aria-label": we(t.label),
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
function ui({
  types: t,
  linkable: n,
  linked: a,
  onDismiss: r,
  onLink: s
}) {
  const [i, o] = B(t[0]?.value ?? ""), [l, m] = B(""), u = l.trim().toLowerCase(), p = n.filter((h) => t.length > 0 && i !== "" && h.mode !== void 0 && h.mode !== i ? !1 : u === "" || we(h.label).toLowerCase().includes(u));
  return /* @__PURE__ */ e(J, { label: d("linked.add"), onDismiss: r, children: /* @__PURE__ */ c("div", { className: "mds-linked-sheet", children: [
    t.length > 0 ? /* @__PURE__ */ e(
      tt,
      {
        leading: t.map((h) => ({ value: h.value, label: h.label })),
        value: i,
        onChange: o,
        label: d("linked.types")
      }
    ) : null,
    n.length >= 6 ? /* @__PURE__ */ e(
      dn,
      {
        label: d("linked.add"),
        placeholder: d("search.in", { area: d("linked.section") }),
        value: l,
        onChange: m
      }
    ) : null,
    p.length === 0 ? /* @__PURE__ */ e("p", { className: "mds-linked-empty mds-type-body", children: d("linked.nothing") }) : /* @__PURE__ */ e("div", { className: "mds-linked-candidates", role: "list", "aria-label": d("linked.add"), children: p.map((h) => /* @__PURE__ */ e(Wt, { children: /* @__PURE__ */ e(
      hi,
      {
        item: h,
        linked: a.some((f) => f.value === h.value),
        onPick: () => s(h)
      }
    ) }, h.value)) })
  ] }) });
}
function hi({
  item: t,
  linked: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = $({ onPress: a }), i = [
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
      "aria-label": we(t.label),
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
function pi({
  item: t,
  onDismiss: n,
  onUnlink: a
}) {
  return /* @__PURE__ */ e(J, { label: we(t.label), onDismiss: n, children: /* @__PURE__ */ e("div", { className: "mds-linked-menu", role: "menu", "aria-label": d("linked.unlink"), children: /* @__PURE__ */ e(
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
function Oo({
  items: t,
  size: n = "sm",
  types: a = [],
  linkable: r = [],
  onPress: s,
  onChange: i,
  disabled: o,
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const [f, b] = B(!1), [k, g] = B(null);
  if (n === "sm" && t.length === 0)
    return null;
  const v = [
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
      style: u,
      className: v,
      "data-ds-check": "linked-objects",
      ...h,
      children: /* @__PURE__ */ e("div", { className: "mds-linked-scroll", role: "list", "aria-label": d("linked.section"), children: t.map((y, N) => /* @__PURE__ */ e(
        ci,
        {
          item: y,
          disabled: o,
          onPress: s,
          probe: N === 0
        },
        y.value
      )) })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      className: v,
      "data-ds-check": "linked-objects",
      ...h,
      children: [
        t.length > 0 ? /* @__PURE__ */ e(vn, { label: d("linked.section"), caption: t.length, children: /* @__PURE__ */ e(re, { children: t.map((y) => /* @__PURE__ */ e(
          mi,
          {
            item: y,
            disabled: o,
            onPress: s,
            onLongPress: g
          },
          y.value
        )) }) }) : null,
        /* @__PURE__ */ e("div", { className: "mds-linked-add", children: /* @__PURE__ */ e(
          de,
          {
            variant: "secondary",
            size: "sm",
            leading: /* @__PURE__ */ e(Hr, { size: 20 }),
            disabled: o,
            "data-ds-exempt": o ? void 0 : "",
            onPress: () => b(!0),
            children: d("linked.add")
          }
        ) }),
        f ? /* @__PURE__ */ e(
          ui,
          {
            types: a,
            linkable: r,
            linked: t,
            onDismiss: () => b(!1),
            onLink: (y) => {
              b(!1), i?.([...t, y]);
            }
          }
        ) : null,
        k ? /* @__PURE__ */ e(
          pi,
          {
            item: k,
            onDismiss: () => g(null),
            onUnlink: () => {
              g(null), i?.(t.filter((y) => y.value !== k.value));
            }
          }
        ) : null
      ]
    }
  );
}
const zo = [
  "default",
  "idle",
  "empty",
  "chips-row",
  "section-rows",
  "link-sheet",
  "actions-menu"
], fi = {
  offline: en,
  locked: _e,
  info: tn
};
function xn({
  tone: t,
  label: n,
  trailing: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = fi[t];
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-inline-banner", `mds-inline-banner--${t}`, r].filter(Boolean).join(" "),
      role: "status",
      ...l,
      children: [
        /* @__PURE__ */ e(m, {}),
        /* @__PURE__ */ e("span", { className: "mds-inline-banner-text", children: n }),
        a ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: a }) : null
      ]
    }
  );
}
const qo = ["offline", "locked", "info", "withAction"];
function bi({
  label: t,
  caption: n,
  leading: a,
  onRetry: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = ["mds-error", i].filter(Boolean).join(" ");
  return n !== void 0 ? /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: p,
      "data-ds-check": "error-state",
      ...u,
      children: /* @__PURE__ */ e(
        xn,
        {
          tone: "locked",
          label: `${d("errorState.updateFailed")} · ${n}`,
          trailing: r ? /* @__PURE__ */ e(
            de,
            {
              variant: "text",
              size: "sm",
              loading: s === "loading",
              "data-ds-exempt": s === "loading" ? void 0 : "",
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
      className: p,
      role: "status",
      "aria-live": "polite",
      "data-ds-check": "error-state",
      ...u,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-error-icon", "aria-hidden": "true", children: a ?? /* @__PURE__ */ e(en, { size: 24 }) }),
        /* @__PURE__ */ e("p", { className: "mds-error-sentence", children: t ?? d("errorState.offline") }),
        r ? /* @__PURE__ */ e("div", { className: "mds-error-action", children: /* @__PURE__ */ e(
          de,
          {
            variant: "secondary",
            leading: /* @__PURE__ */ e(Jt, { size: 20 }),
            loading: s === "loading",
            onPress: r,
            children: d("errorState.retry")
          }
        ) }) : null
      ]
    }
  );
}
const _o = [
  "default",
  "standalone",
  "with-previous-data",
  "retrying",
  "icon-danger",
  "no-retry"
];
function gi({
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
        /* @__PURE__ */ e("span", { className: "mds-permission-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ e(_e, { size: 20 }) }),
        /* @__PURE__ */ e("p", { className: "mds-permission-sentence", children: t ?? d("permissionNotice.sentence") })
      ]
    }
  );
}
const Yo = [
  "default",
  "inSurface"
];
function Wo({
  label: t,
  leading: n,
  value: a,
  trailing: r,
  state: s = "idle",
  onRetry: i,
  headerActions: o,
  onDismiss: l,
  children: m,
  className: u,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const k = I(null);
  W(() => {
    if (s !== "idle") return;
    const y = k.current;
    if (!y || typeof document > "u" || typeof y.animate != "function" || typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const A = document.activeElement?.querySelector(".mds-entity-mark");
    if (!A || A === y) return;
    const S = A.getBoundingClientRect(), M = y.getBoundingClientRect();
    if (S.width < 1 || S.height < 1 || M.width < 1 || M.height < 1) return;
    const w = S.left + S.width / 2 - (M.left + M.width / 2), j = S.top + S.height / 2 - (M.top + M.height / 2), T = S.width / M.width, P = S.height / M.height;
    if (Math.abs(w) < 1 && Math.abs(j) < 1 && Math.abs(T - 1) < 0.02) return;
    const C = getComputedStyle(document.documentElement), L = parseFloat(C.getPropertyValue("--mds-motion-emphasized-ms")) || 360, F = C.getPropertyValue("--mds-motion-emphasized-ease").trim() || "ease";
    y.animate(
      [
        { transform: `translate(${w}px, ${j}px) scale(${T}, ${P})` },
        { transform: "translate(0, 0) scale(1, 1)" }
      ],
      { duration: L, easing: F, fill: "backwards" }
    );
  }, [s]);
  const g = ["mds-object-sheet", u].filter(Boolean).join(" ");
  return s === "error" ? /* @__PURE__ */ e(
    J,
    {
      label: t,
      onDismiss: l,
      className: g,
      id: p,
      style: h,
      ref: f,
      "data-ds-check": "object-sheet",
      ...b,
      children: /* @__PURE__ */ e(bi, { onRetry: i })
    }
  ) : s === "loading" ? /* @__PURE__ */ c(
    J,
    {
      label: t,
      onDismiss: l,
      className: g,
      id: p,
      style: h,
      ref: f,
      "data-ds-check": "object-sheet",
      ...b,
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
    J,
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
      headerActions: o,
      onDismiss: l,
      className: g,
      id: p,
      style: h,
      ref: f,
      "data-ds-check": "object-sheet",
      ...b,
      children: s === "locked" ? (
        // §1.19-4: PermissionNotice in place of the content — inside a
        // Surface (the Well's composition rule, 23.21).
        /* @__PURE__ */ e(re, { children: /* @__PURE__ */ e(gi, {}) })
      ) : m
    }
  );
}
const Uo = [
  "default",
  "loading",
  "error",
  "locked",
  "with-track",
  "with-actions"
];
function ki({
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
            /* @__PURE__ */ e(mt, { size: 16 }),
            /* @__PURE__ */ e("span", { children: d("googleSlot.error") })
          ] }) : /* @__PURE__ */ c("p", { className: "mds-google-slot-error", role: "alert", children: [
            /* @__PURE__ */ e(mt, { size: 16 }),
            /* @__PURE__ */ e("span", { children: d("googleSlot.error") })
          ] })
        ) : null
      ]
    }
  );
}
const Go = [
  "default",
  "loading",
  "busy",
  "error",
  "bar-mode"
];
function Xo({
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
        /* @__PURE__ */ e(_e, { size: 16, className: "mds-locked-icon" })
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
          /* @__PURE__ */ e(_e, { size: 20, className: "mds-locked-icon" }),
          /* @__PURE__ */ e("p", { className: "mds-locked-sentence", children: d("lockedDetails.sentence") }),
          /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("lockedDetails.srFull") }),
          /* @__PURE__ */ e("div", { className: "mds-locked-slot", children: /* @__PURE__ */ e(ki, {}) })
        ] })
      ]
    }
  );
}
const Qo = [
  "default",
  "compact"
];
function yn({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = (h) => {
    const f = n.includes(h) ? n.filter((b) => b !== h) : [...n, h];
    a(f);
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
      ...u,
      children: t.map((h) => /* @__PURE__ */ e(
        vi,
        {
          chip: h,
          selected: n.includes(h.value),
          disabled: r || h.disabled === !0,
          onToggle: p
        },
        h.value
      ))
    }
  );
}
function vi({
  chip: t,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: s, pressProps: i } = $({ onPress: () => r(t.value), disabled: a }), o = [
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
        n ? /* @__PURE__ */ e(ve, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
      ]
    }
  );
}
const Ko = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function Xe({ children: t, className: n, id: a, style: r, ref: s, ...i }) {
  return /* @__PURE__ */ e(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      ...i,
      children: t
    }
  );
}
const Jo = [
  "default",
  "inSurface"
], Qe = 80, Nn = fe.size["dot-signal"] / 2, xi = fe.border["signal-line"], Ce = Nn + xi / 2;
function yi(t, n) {
  const a = t.length, r = Math.min(...t), i = Math.max(...t) - r, o = (u) => a === 1 ? Qe - Ce : Ce + u / (a - 1) * (Qe - 2 * Ce), l = (u) => i === 0 ? n / 2 : Ce + (1 - (u - r) / i) * (n - 2 * Ce);
  return { points: t.map((u, p) => `${o(p).toFixed(2)},${l(u).toFixed(2)}`).join(" "), endX: o(a - 1), endY: l(t[a - 1]) };
}
function wn({
  values: t,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: s,
  fullWidth: i = !1
}) {
  const o = s ?? fe.size["sparkline-height"], l = !r && t.length >= 1 ? yi(t, o) : null;
  return /* @__PURE__ */ c(
    "svg",
    {
      viewBox: `0 0 ${Qe} ${o}`,
      width: i ? "100%" : Qe,
      height: o,
      preserveAspectRatio: i ? "none" : void 0,
      focusable: "false",
      children: [
        l && t.length >= 2 ? /* @__PURE__ */ e(
          "polyline",
          {
            className: n,
            points: l.points,
            vectorEffect: i ? "non-scaling-stroke" : void 0
          }
        ) : null,
        l ? i ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ e(
            "path",
            {
              className: a,
              d: `M ${l.endX.toFixed(2)} ${l.endY.toFixed(2)} L ${l.endX.toFixed(2)} ${l.endY.toFixed(2)}`,
              strokeWidth: fe.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ e("circle", { className: a, cx: l.endX, cy: l.endY, r: Nn }) : null
      ]
    }
  );
}
function el({
  leading: t,
  label: n,
  state: a = !1,
  caption: r,
  value: s,
  trailing: i,
  draft: o,
  tone: l = "start",
  onPress: m,
  disabled: u = !1,
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const { isPressed: g, pressProps: v } = $({ onPress: () => m?.(), disabled: u }), { hidden: y } = he(), N = o !== void 0, x = s != null && typeof s != "string", A = s === void 0 ? O().missingGlyph : x ? s : y && N ? O().hiddenGlyph : s, S = [
    "mds-tile",
    `mds-tile--${l}`,
    g ? "mds-tile--pressed" : "",
    u ? "mds-tile--disabled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: b,
      id: h,
      style: f,
      type: "button",
      className: S,
      disabled: u,
      "data-ds-exempt": u ? void 0 : "",
      ...v,
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-tile-header", children: [
          t ? /* @__PURE__ */ e("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ e("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-tile-content", children: [
          o ? /* @__PURE__ */ e("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
            wn,
            {
              values: o,
              hidden: y,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-value", children: x ? A : /* @__PURE__ */ e("bdi", { dir: "ltr", children: A }) }),
          i ? /* @__PURE__ */ e("span", { className: "mds-tile-line mds-type-caption", children: i }) : null
        ] })
      ]
    }
  );
}
const tl = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Ni(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function wi({ value: t }) {
  const { hidden: n } = he(), r = t === void 0 ? O().missingGlyph : n ? O().hiddenGlyph : null, { whole: s, cents: i } = Ni(t ?? O().missingGlyph), l = (t ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ e("span", { className: `mds-hero-value ${l}`, children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ e("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ e("span", { className: "mds-hero-value-whole", children: s }),
    i ? /* @__PURE__ */ e("span", { className: "mds-hero-value-cents", children: i }) : null
  ] }) }) });
}
function Si({ values: t }) {
  const { hidden: n } = he();
  return /* @__PURE__ */ e("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
    wn,
    {
      values: t,
      hidden: n,
      height: fe.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function nl({
  label: t,
  value: n,
  trailing: a,
  direction: r,
  debt: s,
  draft: i,
  onDismiss: o,
  onChange: l,
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const { isPressed: b, pressProps: k } = $({ onPress: () => o?.() }), { hidden: g } = he(), v = g && n !== void 0, y = ["mds-hero-surface", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("section", { ref: h, id: u, style: p, className: y, ...f, children: [
    /* @__PURE__ */ c("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ e("span", { className: "mds-hero-label", children: t }),
      /* @__PURE__ */ e(Lr, { className: "mds-hero-toggle", onChange: l })
    ] }),
    /* @__PURE__ */ c("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ c("span", { className: "mds-hero-visual", "aria-hidden": v || void 0, children: [
        /* @__PURE__ */ e(wi, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-hero-unit", children: a }) : null
      ] }, v ? "hidden" : "shown"),
      v ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: O().hidden }) : null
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
            className: ["mds-hero-source", b ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...k,
            children: s
          }
        ) : null
      ] })
    ) : null,
    i ? /* @__PURE__ */ e(Si, { values: i }) : null
  ] });
}
const al = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function rl({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: s,
  state: i,
  href: o,
  children: l,
  onPress: m,
  disabled: u = !1,
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const { isPressed: g, pressProps: v } = $({ onPress: () => m?.(), disabled: u }), y = m !== void 0 || o !== void 0, N = l != null, x = o ? "a" : y ? "button" : "div", A = [
    "mds-object-card",
    g ? "mds-object-card--pressed" : "",
    u ? "mds-object-card--disabled" : "",
    N ? "mds-object-card--with-action" : "",
    y ? "" : "mds-object-card--passive",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: b, id: h, style: f, className: ["mds-object-card-wrap", u ? "mds-object-card-wrap--disabled" : "", p].filter(Boolean).join(" "), ...k, children: [
    /* @__PURE__ */ c(
      x,
      {
        className: A,
        href: o,
        type: x === "button" ? "button" : void 0,
        disabled: x === "button" ? u : void 0,
        ...y ? v : {},
        children: [
          /* @__PURE__ */ c("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ e(Q, { size: "lg", tone: n, value: typeof t == "string" ? t : a, children: typeof t == "string" ? void 0 : t }),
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
    N ? /* @__PURE__ */ e("span", { className: "mds-object-card-action", children: l }) : null
  ] });
}
const sl = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Pi(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function Ai({
  label: t,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: s,
  debt: i,
  onDismiss: o,
  loading: l = !1,
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const { isPressed: b, pressProps: k } = $({ onPress: () => o?.() }), { hidden: g } = he(), v = g && a !== void 0 && a !== null && !l, { whole: y, cents: N } = Pi(v ? "—" : a ?? "—"), x = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("div", { ref: h, id: u, style: p, className: x, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-metric-label mds-type-label", children: t }),
    /* @__PURE__ */ e("p", { className: "mds-metric-amount", children: l ? /* @__PURE__ */ e("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : v ? /* @__PURE__ */ c(_, { children: [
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
            /* @__PURE__ */ e("bdi", { dir: "ltr", children: /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: O().hiddenGlyph }) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: O().hidden })
    ] }) : /* @__PURE__ */ c(_, { children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ c("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: y }),
            N ? /* @__PURE__ */ e("span", { className: "mds-metric-value-cents", children: N }) : null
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
        className: ["mds-metric-source", b ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...k,
        children: i
      }
    ) : null
  ] });
}
const il = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Bi({ size: t, ...n }) {
  return /* @__PURE__ */ e(Ai, { ...n, size: "sm", className: ["mds-metric-small", n.className].filter(Boolean).join(" ") });
}
const dl = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function ol({
  selected: t = !1,
  onPress: n,
  onLongPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { isPressed: m, pressProps: u } = $({ onPress: n, onLongPress: a }), p = d(t ? "sr.askUnread" : "sr.ask"), h = ["mds-ask-button", m ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: o,
      id: s,
      style: i,
      type: "button",
      className: h,
      "aria-label": p,
      ...l,
      ...u,
      children: [
        /* @__PURE__ */ e(Je, { size: 28 }),
        t ? /* @__PURE__ */ e("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const ll = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function cl({
  value: t = 0,
  label: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { isPressed: m, pressProps: u } = $({ onPress: a }), p = bt(t, Ut.unread), h = n ?? (t > 0 ? d("sr.notificationsCount", { counted: p }) : d("sr.notifications")), f = [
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
      className: f,
      "aria-label": h,
      ...l,
      ...u,
      children: [
        /* @__PURE__ */ e(na, {}),
        t > 0 ? /* @__PURE__ */ e("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const ml = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function ul({
  label: t,
  caption: n,
  locked: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  ...m
}) {
  const { isPressed: u, pressProps: p } = $({ onPress: r }), h = [
    "mds-project-switcher",
    u ? "mds-project-switcher--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: l,
      id: i,
      style: o,
      type: "button",
      className: h,
      ...m,
      ...p,
      children: [
        /* @__PURE__ */ e(Q, { size: "sm", variant: "canvas", value: t }),
        /* @__PURE__ */ c("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-project-switcher-name mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-role", children: n }) : null
        ] }),
        a ? null : /* @__PURE__ */ e(vt, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const hl = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function pl({
  leading: t,
  trailing: n,
  caption: a = !1,
  label: r,
  className: s,
  id: i,
  style: o,
  ref: l,
  children: m,
  ...u
}) {
  const p = [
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
      className: p,
      role: "banner",
      "aria-label": r,
      ...u,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-context-bar-start", children: t ?? m }),
        /* @__PURE__ */ e("div", { className: "mds-context-bar-end", children: n })
      ]
    }
  );
}
const fl = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function bl({
  label: t,
  selected: n = !1,
  leading: a,
  onPress: r,
  className: s,
  ref: i,
  ...o
}) {
  const { isPressed: l, pressProps: m } = $({ onPress: r }), u = [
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
      className: u,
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
function gl({
  children: t,
  value: n,
  onChange: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = An.toArray(t), u = m.some(
    (h) => h && typeof h == "object" && "props" in h && h.props.selected !== void 0
  ), p = n ?? 0;
  return /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      ...l,
      children: m.map((h, f) => {
        if (h && typeof h == "object" && "props" in h) {
          const b = h.props, k = u ? b.selected === !0 : f === p;
          return {
            ...h,
            props: { ...b, selected: k, onPress: () => {
              b.onPress?.(), a?.(f);
            } }
          };
        }
        return h;
      })
    }
  );
}
const kl = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function vl({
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
  const u = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c("header", { ref: l, id: i, style: o, className: u, ...m, children: [
    n,
    /* @__PURE__ */ e("h1", { className: "mds-page-header-title", children: t }),
    r ? /* @__PURE__ */ e("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const xl = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], ji = {
  draft: d("saveState.draft"),
  sending: d("saveState.sending"),
  saved: d("saveState.saved"),
  failed: d("saveState.failed")
};
function yl({
  saveState: t,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const o = Qt(t === "sending"), l = [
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
      ...i,
      children: [
        t === "draft" ? /* @__PURE__ */ e(Pa, { size: 14 }) : t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ e(Kt, { size: 14 }) }) : t === "failed" ? /* @__PURE__ */ e(yt, { size: 14 }) : null,
        /* @__PURE__ */ e("span", { className: "mds-save-state-text", children: ji[t] }),
        t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("sr.saveSaved") }) : null,
        t === "failed" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: d("sr.saveFailed") }) : null
      ]
    }
  );
}
const Nl = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function wl({
  label: t,
  trailing: n,
  onDismiss: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = I(null), u = I(0), p = I(0), h = n ? 5e3 : 3e3;
  W(() => (u.current = h, p.current = Date.now(), m.current = window.setTimeout(() => a?.(), h), () => {
    m.current && window.clearTimeout(m.current), m.current = null;
  }), [t, h]);
  const f = () => {
    m.current && (window.clearTimeout(m.current), m.current = null, u.current -= Date.now() - p.current);
  }, b = () => {
    m.current || (p.current = Date.now(), m.current = window.setTimeout(() => a?.(), Math.max(0, u.current)));
  };
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: f,
      onBlur: b,
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-toast-text", children: t }),
        n ? /* @__PURE__ */ e("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const Sl = ["default", "withAction", "focusedPaused"];
function Pl({
  label: t,
  caption: n,
  value: a,
  direction: r,
  draft: s = !1,
  time: i,
  onPress: o,
  onLongPress: l,
  state: m = "idle",
  disabled: u = !1,
  trailing: p,
  className: h,
  id: f,
  style: b,
  ref: k,
  ...g
}) {
  const { isPressed: v, pressProps: y } = $({ onPress: o, onLongPress: l, disabled: u });
  if (m === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: f, style: b, ref: k, children: [
      /* @__PURE__ */ e(Q, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] });
  const N = [
    "mds-movement-row",
    "mds-object-row",
    v ? "mds-object-row--pressed" : "",
    u ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    h
  ].filter(Boolean).join(" "), x = [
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
      id: f,
      style: b,
      type: "button",
      className: N,
      disabled: u,
      "aria-label": x,
      "data-ds-check": "movement-row",
      ...y,
      ...g,
      children: [
        /* @__PURE__ */ e(Q, { children: r === "in" ? /* @__PURE__ */ e(hr, { size: 24 }) : /* @__PURE__ */ e(fr, { size: 24 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(Y, { value: a, flow: r }) }),
          /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ e(se, { tone: "waiting", label: d("state.draft") }) : p ?? i })
        ] })
      ]
    }
  );
}
const Al = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function Bl({
  from: t,
  to: n,
  caption: a,
  value: r,
  time: s,
  onPress: i,
  onLongPress: o,
  state: l = "idle",
  disabled: m = !1,
  className: u,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: g } = $({ onPress: i, onLongPress: o, disabled: m });
  if (l === "loading")
    return /* @__PURE__ */ c("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: p, style: h, ref: f, children: [
      /* @__PURE__ */ e(Q, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-object-row-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] });
  const v = [
    "mds-transfer-row",
    "mds-object-row",
    k ? "mds-object-row--pressed" : "",
    m ? "mds-object-row--disabled" : "",
    u
  ].filter(Boolean).join(" "), y = [
    d("sr.transferFrom", { from: t, to: n }),
    a,
    r == null ? d("money.ariaMissing") : "",
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: p,
      style: h,
      className: v,
      disabled: m,
      "aria-label": y,
      "data-ds-check": "transfer-row",
      ...g,
      ...b,
      children: [
        /* @__PURE__ */ e(Q, { children: /* @__PURE__ */ e(za, { size: 24 }) }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ c("span", { className: "mds-transfer-row-route", children: [
            t,
            /* @__PURE__ */ e("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: d("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(Y, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const jl = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], Mi = {
  cash: Da,
  bank: Fa,
  wallet: Ea
};
function Ml({
  label: t,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: s = !1,
  onPress: i,
  state: o = "idle",
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const { hidden: f } = he(), b = o === "loading", k = Mi[n], { isPressed: g, pressProps: v } = $({ onPress: i, disabled: b }), y = [
    t,
    d("fund.balanceWord"),
    s ? d("sr.fundHasDraft") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), N = [
    "mds-card-shell",
    "mds-fund-card",
    g ? "mds-card-shell--pressed" : "",
    b ? "mds-fund-card--loading" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: p,
      type: "button",
      id: m,
      style: u,
      className: N,
      "aria-label": y,
      disabled: b,
      "data-ds-check": "fund-card",
      ...v,
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ e(Q, { size: "sm", children: /* @__PURE__ */ e(k, { size: 16 }) }),
          /* @__PURE__ */ e("span", { className: "mds-fund-card-name mds-type-body-strong", children: t }),
          s ? /* @__PURE__ */ e("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-fund-card-balance", children: b ? /* @__PURE__ */ c(_, { children: [
          /* @__PURE__ */ e(H, { variant: "hero" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] }) : f ? /* @__PURE__ */ e(Y, { value: a, size: "lg" }) : /* @__PURE__ */ c(_, { children: [
          /* @__PURE__ */ e(Y, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ e("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const Cl = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Rt(t) {
  if (t == null) return null;
  const n = String(t).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Ci({
  value: t,
  total: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const { hidden: m } = he(), u = m && a !== "loading", p = a === "loading", h = Rt(t), f = Rt(n), b = f !== null && f > 0 && h !== null && h >= 0, k = b ? Math.min(h, f) : 0, g = b ? f : 1, v = Math.round(k / g * 1e3) / 10, y = Math.max(g - k, 0), N = [
    "mds-payment-progress",
    u ? "mds-payment-progress--hidden" : "",
    p ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: N,
      role: u || p ? void 0 : "progressbar",
      "aria-label": d("sr.debtProgress", {
        paid: ae(t, { texts: O() }).aria,
        total: ae(n, { texts: O() }).aria
      }),
      "aria-valuenow": u || p ? void 0 : v,
      "aria-valuemin": u || p ? void 0 : 0,
      "aria-valuemax": u || p ? void 0 : 100,
      "aria-busy": p || void 0,
      ...l,
      children: u ? /* @__PURE__ */ e("span", { className: "mds-payment-progress-hidden mds-type-caption", children: O().hidden }) : /* @__PURE__ */ c(_, { children: [
        /* @__PURE__ */ e("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ e(
          "span",
          {
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${v}%` }
          }
        ) }),
        /* @__PURE__ */ c("span", { className: "mds-payment-progress-line", children: [
          d("payment.paid"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(Y, { value: k / 1e3 }) }),
          " · ",
          d("payment.remaining"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(Y, { value: y / 1e3 }) })
        ] })
      ] })
    }
  );
}
const Tl = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function Hl({
  label: t,
  value: n,
  debt: a,
  caption: r,
  paid: s,
  total: i,
  tone: o,
  markTone: l,
  action: m,
  onPress: u,
  state: p = "idle",
  className: h,
  id: f,
  style: b,
  ref: k,
  ...g
}) {
  const { hidden: v } = he(), y = p === "loading", { isPressed: N, pressProps: x } = $({ onPress: u, disabled: y }), A = a === "owed-to-you" ? "forYou" : "againstYou";
  if (y)
    return /* @__PURE__ */ e("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: f, style: b, ref: k, children: /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ e(Q, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] }) });
  const S = [
    t,
    ae(n, { debt: A, texts: O() }).aria,
    r,
    s !== void 0 && i !== void 0 ? d("sr.debtProgress", {
      paid: ae(s, { texts: O() }).aria,
      total: ae(i, { texts: O() }).aria
    }) : "",
    o === "overdue" ? d("debt.overdue") : "",
    o === "done" ? d("debt.settled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), M = [
    "mds-card-shell",
    "mds-debt-card",
    N ? "mds-card-shell--pressed" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: k,
      type: "button",
      id: f,
      style: b,
      className: M,
      "aria-label": S,
      "data-ds-check": "debt-card",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-debt-card-head", children: [
          /* @__PURE__ */ e(Q, { tone: l, value: t }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ c("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(Y, { value: n, debt: A }) }),
            o === "overdue" ? /* @__PURE__ */ e(se, { tone: "waiting", label: d("debt.overdue") }) : null,
            o === "done" ? /* @__PURE__ */ e(se, { tone: "done", label: d("debt.settled") }) : null
          ] })
        ] }),
        !v && s !== void 0 && i !== void 0 && o !== "done" ? /* @__PURE__ */ e("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ e(Ci, { value: s, total: i }) }) : null,
        o !== "done" && m ? /* @__PURE__ */ e("span", { className: "mds-debt-card-action", children: m }) : null
      ]
    }
  );
}
const $l = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Et({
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
      /* @__PURE__ */ e(Y, { value: a, size: s ? "md" : "lg" })
    ),
    r ? /* @__PURE__ */ e(H, { variant: "caption" }) : /* @__PURE__ */ e("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function Zl({
  forYou: t,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = a === "loading", [u, p] = B([!1, !1]), h = I([null, null]), f = I(null), b = I(""), k = I(0), g = I(() => {
  }), v = ie(() => {
    const x = f.current;
    if (!x || m) return;
    const S = `${getComputedStyle(document.documentElement).fontSize}|${Math.round(x.clientWidth)}`, M = S !== b.current;
    if (b.current = S, M) {
      k.current = 0, p([!1, !1]), k.current < 4 && (k.current += 1, requestAnimationFrame(() => g.current()));
      return;
    }
    let w = !1;
    const j = [!1, !1];
    h.current.forEach((T, P) => {
      T && T.getBoundingClientRect().width > x.clientWidth + 1 && (j[P] = !0, w = !0);
    }), p((T) => {
      const P = [T[0] || j[0], T[1] || j[1]];
      return P[0] === T[0] && P[1] === T[1] ? T : P;
    }), w && k.current < 4 ? (k.current += 1, requestAnimationFrame(() => g.current())) : k.current = 0;
  }, [m]);
  Be(() => {
    g.current = v;
  }, [v]), Be(() => {
    if (v(), typeof MutationObserver > "u") return;
    const x = new MutationObserver(() => g.current());
    return x.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => x.disconnect();
  }, [v]);
  const y = [
    d("debt.forYou"),
    ae(t.value, { texts: O() }).aria,
    t.counted
  ].join(" "), N = [
    d("debt.againstYou"),
    ae(n.value, { texts: O() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ c(
    "div",
    {
      ref: (x) => {
        f.current = x, typeof o == "function" ? o(x) : o && typeof o == "object" && (o.current = x);
      },
      id: s,
      style: i,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${y}. ${N}.`,
      "data-ds-check": "debt-summary",
      ...l,
      children: [
        /* @__PURE__ */ e(
          Et,
          {
            label: d("debt.forYou"),
            counted: t.counted,
            value: t.value,
            loading: m,
            compact: u[0],
            colRef: (x) => {
              h.current[0] = x;
            }
          }
        ),
        /* @__PURE__ */ e(
          Et,
          {
            label: d("debt.againstYou"),
            counted: n.counted,
            value: n.value,
            loading: m,
            compact: u[1],
            colRef: (x) => {
              h.current[1] = x;
            }
          }
        )
      ]
    }
  );
}
const Il = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Ti(t) {
  return d(`badge.${t}`);
}
function Ll({
  label: t,
  caption: n,
  value: a,
  time: r,
  tone: s,
  badge: i,
  cancelled: o = !1,
  action: l,
  onPress: m,
  state: u = "idle",
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const g = u === "loading", { isPressed: v, pressProps: y } = $({ onPress: m, disabled: g });
  if (g)
    return /* @__PURE__ */ e("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: h, style: f, ref: b, children: /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ e(Q, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-order-card-head", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] }) });
  const N = [
    t,
    n,
    a != null ? ae(a, { texts: O() }).aria : "",
    r,
    i ? i.props.label ?? "" : s ? Ti(s) : "",
    o ? d("badge.cancelled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), x = [
    "mds-card-shell",
    "mds-order-card",
    v ? "mds-card-shell--pressed" : "",
    o ? "mds-order-card--cancelled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ c(
    "button",
    {
      ref: b,
      type: "button",
      id: h,
      style: f,
      className: x,
      "aria-label": N,
      "data-ds-check": "order-card",
      ...y,
      ...k,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ e(Q, { value: t }),
          /* @__PURE__ */ c("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-order-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(Y, { value: a }) }) : null
        ] }),
        r || s || i ? /* @__PURE__ */ c("span", { className: "mds-order-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Nt, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: r }),
          i ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: i }) : s ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ e(se, { tone: s }) }) : null
        ] }) : null,
        !o && l ? /* @__PURE__ */ e("span", { className: "mds-order-card-action", children: l }) : null
      ]
    }
  );
}
const Dl = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function Hi(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function $i(t, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], s = n < 3 ? t - 1 : t;
  return (s + Math.floor(s / 4) - Math.floor(s / 100) + Math.floor(s / 400) + r[n - 1] + a) % 7;
}
function Vl({
  items: t,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: s,
  header: i,
  state: o = "idle",
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const f = o === "loading";
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      role: "radiogroup",
      className: ["mds-week-strip", i ? "mds-week-strip--manage" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...h,
      children: [
        i ? (
          /* MANAGE 3.9: the tracker header — a touch-min row on surface
             above the cells (back · the month «11/2026» · «اليوم» · forward). */
          /* @__PURE__ */ c("div", { className: "mds-week-strip-header", children: [
            /* @__PURE__ */ e(
              K,
              {
                label: d("manage.srPrevWeek"),
                onPress: i.onPrev,
                className: "mds-week-strip-header-prev",
                children: /* @__PURE__ */ e(kt, { size: 20 })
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
              K,
              {
                label: d("manage.srNextWeek"),
                onPress: i.onNext,
                className: "mds-week-strip-header-next",
                children: /* @__PURE__ */ e(Me, { size: 20 })
              }
            )
          ] })
        ) : null,
        t.map((b) => {
          const k = Hi(b.date);
          if (!k) return null;
          const g = $i(k.y, k.m, k.d), v = n === b.date, y = a === b.date, N = b.items ?? 0, x = d(`day.${g}`) ?? String(g), A = d(`month.${k.m}`) ?? String(k.m), S = [
            `${x} ${k.d} ${A}`,
            y ? d("sr.weekStripToday") : "",
            N > 0 ? d("sr.weekStripItems", { counted: N }) : ""
          ].filter(Boolean).join(d("sr.listSeparator"));
          return /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": v,
              "aria-label": S,
              className: [
                "mds-week-strip-day",
                v ? "mds-week-strip-day--selected" : "",
                y ? "mds-week-strip-day--today" : ""
              ].filter(Boolean).join(" "),
              onClick: () => s?.(b.date),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-week-strip-name mds-type-micro", children: x }),
                /* @__PURE__ */ e("span", { className: "mds-week-strip-mark", children: k.d }),
                !f && N > 0 ? /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: i ? (
                  /* MANAGE 3.9: ONE dot under the day, no count — however
                     many orders the day carries (ن-خ25's dots). */
                  /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" })
                ) : N <= 3 ? Array.from({ length: N }, (M, w) => /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" }, w)) : /* @__PURE__ */ e("span", { className: "mds-week-strip-count mds-type-micro", children: N }) }) : /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
              ]
            },
            b.date
          );
        })
      ]
    }
  );
}
const Fl = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Zi(t) {
  const n = `badge.${t}`;
  return d(n);
}
const Pe = 64;
function Ii(t) {
  return In({ h: t, m: 0 });
}
function Rl({
  items: t,
  min: n = 8,
  max: a = 20,
  now: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = s === "loading", h = Array.from({ length: Math.max(0, a - n) }, (g, v) => n + v), f = (g) => (g / 60 - n) * Pe;
  if (!p && t.length === 0)
    return /* @__PURE__ */ e(nt, { label: d("agenda.emptyDay") });
  const b = [...t].sort((g, v) => g.hour * 60 + (g.startMinutes ?? 0) - (v.hour * 60 + (v.startMinutes ?? 0))), k = [];
  return b.forEach((g, v) => {
    const y = g.hour * 60 + (g.startMinutes ?? 0), N = g.minutes ? y + g.minutes : y, x = k.find((A) => y < A.end && N > A.start);
    x ? (x.items.push(v), x.end = Math.max(x.end, N)) : k.push({ start: y, end: N, items: [v] });
  }), /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-day-timeline", p ? "mds-day-timeline--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...u,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: h.map((g) => /* @__PURE__ */ e("div", { className: "mds-day-timeline-hour", children: Ii(g) }, g)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": d("sr.timelineItems"),
            style: { height: h.length * Pe },
            children: p ? /* @__PURE__ */ e("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: Pe, insetInline: 0, height: Pe * 1.5 }, children: /* @__PURE__ */ e(H, { variant: "body" }) }) : /* @__PURE__ */ c(_, { children: [
              k.map((g) => {
                const v = 100 / g.items.length;
                return /* @__PURE__ */ e(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: f(g.start),
                      height: Math.max(g.end - g.start, 0) * (Pe / 60)
                    },
                    children: g.items.map((y, N) => {
                      const x = b[y], A = x.hour * 60 + (x.startMinutes ?? 0), S = x.minutes ? A + x.minutes : A, M = [
                        x.time,
                        x.label,
                        x.tone && x.tone !== "neutral" ? Zi(x.tone) : ""
                      ].filter(Boolean).join(d("sr.listSeparator"));
                      return x.minutes ? /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": M,
                          className: [
                            "mds-day-timeline-block",
                            `mds-day-timeline-block--${x.tone ?? "neutral"}`
                          ].join(" "),
                          style: {
                            /* Inside the lane each block takes its horizontal
                               share and sits at ITS start (lane-relative top);
                               m24 passes because siblings in one horizontal
                               band are same-duration only when the app says so
                               — mixed heights here are the data, not the row. */
                            top: f(A) - f(g.start),
                            insetInlineStart: `${N * v}%`,
                            width: `calc(${v}% - ${N === 0 ? 0 : 4}px)`,
                            height: Math.max((S - A) * (Pe / 60), 32)
                          },
                          onClick: () => x.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-title", children: x.label }),
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-time", children: x.time })
                          ]
                        },
                        y
                      ) : /* @__PURE__ */ c(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": M,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: f(A) - f(g.start),
                            insetInlineStart: `${N * v}%`,
                            maxWidth: `${v}%`
                          },
                          onClick: () => x.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ c("span", { className: "mds-day-timeline-moment-chip", children: [
                              x.time ? `${x.time} · ` : "",
                              x.label
                            ] })
                          ]
                        },
                        y
                      );
                    })
                  },
                  g.start
                );
              }),
              r !== void 0 && r >= n * 60 && r <= a * 60 ? /* @__PURE__ */ e("div", { className: "mds-day-timeline-now", style: { top: f(r) }, "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-day-timeline-now-dot" }) }) : null
            ] })
          }
        )
      ]
    }
  );
}
const El = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function Ol({
  items: t,
  headerFormat: n = "legacy",
  pinned: a,
  initialDate: r,
  onReachStart: s,
  state: i = "idle",
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const h = i === "loading", f = t.filter((g) => g.rows.length > 0), b = I(null);
  W(() => {
    if (!r || !b.current) return;
    const g = b.current.querySelector(
      `[data-agenda-date="${r}"]`
    );
    g instanceof HTMLElement && (b.current.scrollTop = g.offsetTop);
  }, [r]);
  const k = () => {
    !s || !b.current || b.current.scrollTop < b.current.clientHeight && s();
  };
  return h ? /* @__PURE__ */ e("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: l, style: m, ref: u, ...p, children: [0, 1].map((g) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
    /* @__PURE__ */ c(re, { children: [
      /* @__PURE__ */ e(Ne, { label: "…", leading: /* @__PURE__ */ e(H, { variant: "mark" }), value: /* @__PURE__ */ e(H, { variant: "caption" }) }),
      /* @__PURE__ */ e(Ne, { label: "…", leading: /* @__PURE__ */ e(H, { variant: "mark" }), value: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] })
  ] }, g)) }) : f.length === 0 ? /* @__PURE__ */ e(nt, { label: d("agenda.emptyAll") }) : /* @__PURE__ */ c(
    "div",
    {
      ref: u,
      id: l,
      style: m,
      className: ["mds-agenda-list", n === "numeric" ? "mds-agenda-list--numeric" : "", o].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...p,
      children: [
        a,
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-agenda-list-scroll",
            ref: b,
            onScroll: k,
            children: f.map((g) => /* @__PURE__ */ c("div", { className: "mds-agenda-list-group", "data-agenda-date": g.label, children: [
              /* @__PURE__ */ c("h4", { className: "mds-agenda-list-heading", children: [
                /* @__PURE__ */ e("span", { children: g.label }),
                /* @__PURE__ */ c("span", { className: "mds-agenda-list-count", children: [
                  d("sr.listSeparator"),
                  g.rows.length
                ] })
              ] }),
              /* @__PURE__ */ e(re, { children: g.rows.map((v) => /* @__PURE__ */ e(
                Ne,
                {
                  label: v.label,
                  caption: v.caption,
                  value: /* @__PURE__ */ e("bdi", { dir: "ltr", children: v.time }),
                  trailing: v.badge ?? (v.tone ? /* @__PURE__ */ e(se, { tone: v.tone }) : void 0),
                  onPress: v.onPress
                },
                `${v.label}-${v.time}`
              )) })
            ] }, g.label))
          }
        )
      ]
    }
  );
}
const zl = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function ql({
  items: t,
  value: n,
  step: a,
  onChange: r,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = s === "loading", h = t.some((f) => f.slots.length > 0);
  return !p && !h ? /* @__PURE__ */ e(nt, { label: d("slot.empty") }) : /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-slot-picker", i].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...u,
      children: t.map((f) => /* @__PURE__ */ c("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ e("p", { className: "mds-slot-picker-group-label", children: f.label }),
        p ? /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (b, k) => /* @__PURE__ */ e(H, { variant: "caption" }, k)) }) : /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": f.label, children: f.slots.map((b) => {
          const k = f.disabled?.includes(b) ?? !1, g = n === b;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": g,
              "aria-label": k ? `${b} ${d("sr.slotUnavailable")}` : b,
              disabled: k,
              className: ["mds-slot-picker-slot", g ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(b),
              children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: b })
            },
            b
          );
        }) })
      ] }, f.label))
    }
  );
}
const _l = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function Li({
  items: t,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = Math.max(0, Math.min(n, t.length - 1)), m = t[l]?.label ?? "", u = [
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
      "aria-label": u,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      ...o,
      children: /* @__PURE__ */ e("div", { className: "mds-status-track-row", "aria-hidden": "true", children: t.map((p, h) => {
        const f = h === l ? "current" : h < l ? "done" : "", b = h === l && p.tone === "problem";
        return /* @__PURE__ */ c(
          "div",
          {
            className: [
              "mds-status-track-step",
              f ? `mds-status-track-step--${f}` : "",
              b ? "mds-status-track-step--problem" : ""
            ].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-status-track-dot-row", children: /* @__PURE__ */ e("span", { className: "mds-status-track-dot" }) }),
              /* @__PURE__ */ e("span", { className: "mds-status-track-label mds-type-micro", children: p.label })
            ]
          },
          `${p.label}-${h}`
        );
      }) })
    }
  );
}
const Yl = ["early", "mid", "last", "problem"];
function Di(t) {
  const n = `badge.${t}`;
  return d(n);
}
function Wl({
  label: t,
  caption: n,
  time: a,
  tone: r,
  badge: s,
  driver: i,
  action: o,
  onPress: l,
  state: m = "idle",
  className: u,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const k = m === "loading", { isPressed: g, pressProps: v } = $({ onPress: l, disabled: k });
  if (k)
    return /* @__PURE__ */ e("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: p, style: h, ref: f, children: /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ e(Q, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] }) });
  const y = [
    `${d("delivery.to")} ${t}`,
    n,
    a,
    s ? s.props.label ?? "" : "",
    r && r !== "neutral" ? Di(r) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: f,
      type: "button",
      id: p,
      style: h,
      className: [
        "mds-card-shell",
        "mds-delivery-request-card",
        g ? "mds-card-shell--pressed" : "",
        u
      ].filter(Boolean).join(" "),
      "aria-label": y,
      "data-ds-check": "delivery-request-card",
      ...v,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-head", children: [
          i ? /* @__PURE__ */ e(Q, { value: i }) : /* @__PURE__ */ e(Q, { children: /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ e(Jn, { size: 24 }) }) }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: `${d("delivery.to")} ${t}` }),
            n ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          s || (r ? /* @__PURE__ */ e(se, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ c("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Nt, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: a })
        ] }) : null,
        o ? /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-action", children: o }) : null
      ]
    }
  );
}
const Ul = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function Gl({
  label: t,
  caption: n,
  value: a,
  inList: r = !0,
  result: s,
  accept: i,
  reject: o,
  state: l = "idle",
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const b = l === "rejected", k = l === "accepting", g = l === "loading", v = [
    d("quote.offerFrom", { label: t }),
    d("quote.approved"),
    ae(a, { texts: O() }).aria,
    d("quote.resultSentence"),
    b ? d("quote.rejected") : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: u,
      style: p,
      role: "group",
      "aria-label": v,
      className: [
        "mds-card-shell",
        "mds-quote-card",
        b ? "mds-quote-card--rejected" : "",
        g ? "mds-quote-card--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "quote-card",
      ...f,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ e(Q, { tone: "done", value: t }),
          /* @__PURE__ */ c("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-quote-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            b ? /* @__PURE__ */ e(se, { tone: "neutral", label: d("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ c("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ e(Y, { value: a, size: "lg" }),
          /* @__PURE__ */ e("span", { className: "mds-quote-card-result mds-type-caption", children: s ?? d("quote.resultSentence") })
        ] }),
        r && !b ? /* @__PURE__ */ c("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ e("span", { "aria-hidden": k || void 0, className: k ? "mds-quote-card--await" : "", children: i }),
          o
        ] }) : null
      ]
    }
  );
}
const Xl = ["inList", "inSheet", "accepting", "rejected"];
function Vi({ className: t, ...n }) {
  return /* @__PURE__ */ e(
    Li,
    {
      className: ["mds-job-track", t].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const Ql = ["running", "problem"];
function Kl({
  label: t,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: s,
  result: i,
  decided: o,
  state: l = "idle",
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const b = l === "loading", k = t ?? d("issue.title"), g = [
    k,
    ...n.map((v) => `${v.key}: ${v.value}`),
    a === "driver" ? d("issue.awaitingOwner") : ""
  ].join(d("sr.listSeparator") + " ");
  return /* @__PURE__ */ e(
    re,
    {
      ref: h,
      id: u,
      style: p,
      role: "group",
      "aria-label": g,
      className: ["mds-issue-proposal-card", b ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...f,
      children: b ? /* @__PURE__ */ c(_, { children: [
        /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) }),
        /* @__PURE__ */ c(Xe, { children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(_, { children: [
        /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Wa, { size: 20 }) }),
          /* @__PURE__ */ e("span", { children: k })
        ] }),
        /* @__PURE__ */ e(Xe, { children: /* @__PURE__ */ e("dl", { className: "mds-issue-proposal-card-list", children: n.map((v) => /* @__PURE__ */ c("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ e("dt", { className: "mds-type-caption", children: v.key }),
          /* @__PURE__ */ e("dd", { className: "mds-type-body", children: v.value })
        ] }, v.key)) }) }),
        a === "owner" ? o !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: o }) : /* @__PURE__ */ c(_, { children: [
          /* @__PURE__ */ c("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            s
          ] }),
          i ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: i }) : null
        ] }) : /* @__PURE__ */ e(se, { tone: "waiting", label: d("issue.awaitingOwner") })
      ] })
    }
  );
}
const Jl = ["owner", "driver", "decided", "loading"];
function Fi(t) {
  return `+962${t.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Ri({
  value: t,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: s = !1,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = Fi(t);
  return s ? /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-contact-bar", "mds-contact-bar--locked", i].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      "aria-label": d("contact.marketNote"),
      ...u,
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
      ...u,
      children: [
        /* @__PURE__ */ c("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ c(
            "a",
            {
              className: "mds-button mds-button--secondary mds-button--sm mds-contact-bar-link",
              href: `tel:${p}`,
              "aria-label": d("sr.contactCall", { name: n }),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(gr, { size: 20 }) }),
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
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(vr, { size: 20 }) }),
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
const ec = ["plain", "market", "driver", "locked"];
function tc({
  mode: t,
  value: n,
  onChange: a,
  error: r,
  readOnly: s = !1,
  density: i = "regular",
  action: o,
  state: l = "idle",
  className: m,
  id: u,
  style: p,
  ref: h,
  ...f
}) {
  const b = l === "loading", k = !!n, g = [
    d("evidence.title"),
    t === "photo" ? d(k ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    t === "code" ? d(n ? "evidence.entered" : "evidence.codeLabel") : "",
    t === "owner" ? d("evidence.ownerSentence") : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: h,
      id: u,
      style: p,
      role: "group",
      "aria-label": g,
      className: [
        "mds-evidence-slot",
        i === "large" ? "mds-evidence-slot--large" : "",
        b ? "mds-evidence-slot--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...f,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-evidence-slot-title", children: d("evidence.title") }),
        b ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "body" }) }) : t === "photo" ? k ? /* @__PURE__ */ c("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ e("img", { className: "mds-media-fill", src: n, alt: d("evidence.photoTaken") }),
          s ? null : /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": d("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ e(nn, { size: 20 })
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
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(wt, { size: 24 }) }),
              /* @__PURE__ */ e("span", { children: d("evidence.takePhoto") })
            ]
          }
        ) : t === "code" ? s ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? d("evidence.entered") : "—" }) : /* @__PURE__ */ e(
          Le,
          {
            label: d("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (v) => a?.(v)
          }
        ) : /* @__PURE__ */ c(_, { children: [
          /* @__PURE__ */ e("span", { className: "mds-evidence-slot-owner mds-type-body", children: d("evidence.ownerSentence") }),
          !s && o ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-action", children: o }) : null
        ] })
      ]
    }
  );
}
const nc = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function Ot({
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
        /* @__PURE__ */ e("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(yr, { size: 20 }) }),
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
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Me, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const ac = ["origin", "destination", "empty"];
function rc({
  label: t,
  origin: n,
  destination: a,
  owner: r,
  phone: s,
  items: i,
  value: o,
  stage: l = "active",
  evidence: m = !1,
  action: u,
  quote: p,
  proposal: h,
  state: f = "idle",
  className: b,
  id: k,
  style: g,
  ref: v,
  ...y
}) {
  return f === "loading" ? /* @__PURE__ */ c("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: k, style: g, ref: v, ...y, children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) })
  ] }) : /* @__PURE__ */ c(
    "div",
    {
      ref: v,
      id: k,
      style: g,
      className: ["mds-driver-job", b].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...y,
      children: [
        /* @__PURE__ */ e("h3", { className: "mds-driver-job-title", children: `${d("delivery.to")} ${t}` }),
        /* @__PURE__ */ e(Ot, { label: d("delivery.fromWord"), value: n }),
        /* @__PURE__ */ e(Ot, { label: d("delivery.to"), value: a }),
        /* @__PURE__ */ e(Ri, { value: s, label: r, density: "large" }),
        /* @__PURE__ */ e(Vi, { items: i, value: o }),
        l === "awaiting-owner" && h ? /* @__PURE__ */ e("div", { className: "mds-driver-job-action", children: h }) : /* @__PURE__ */ c("div", { className: "mds-driver-job-action", children: [
          l === "quoting" ? p : null,
          l === "active" && m ? m : null,
          u
        ] })
      ]
    }
  );
}
const sc = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], Ei = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, Oi = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function ic({
  tone: t,
  caption: n,
  children: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = d(Ei[t]), u = a ?? (t === "waiting" ? d("driver.pendingSentence") : null);
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      role: "group",
      "aria-label": [m, u ?? "", t === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...l,
      children: [
        /* @__PURE__ */ e(se, { tone: Oi[t], label: m }),
        u ? /* @__PURE__ */ e("p", { className: "mds-driver-approval-sentence mds-type-body", children: u }) : null,
        t === "rejected" ? /* @__PURE__ */ e(Xe, { children: /* @__PURE__ */ e("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const dc = ["waiting", "approved", "rejected"];
function oc({
  label: t,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: s,
  image: i,
  unavailable: o = !1,
  locked: l = !1,
  onPress: m,
  state: u = "idle",
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const g = u === "loading", { isPressed: v, pressProps: y } = $({ onPress: m, disabled: g });
  if (g)
    return /* @__PURE__ */ c("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: h, style: f, children: [
      /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ e(H, { variant: "body" }) }),
      /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] });
  const N = [
    t,
    o ? d("listing.unavailable") : l ? "" : n !== void 0 ? ae(n, { texts: O() }).aria : "",
    o || l || n !== void 0 ? `${a ?? ""}` : "",
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "button",
    {
      ref: b,
      type: "button",
      id: h,
      style: f,
      className: [
        "mds-listing-card",
        v ? "mds-listing-card--pressed" : "",
        p
      ].filter(Boolean).join(" "),
      "aria-label": N,
      "data-ds-check": "listing-card",
      ...y,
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
        ) : /* @__PURE__ */ e(wt, { size: 24, className: "mds-listing-card-figure-empty", "aria-hidden": "true" }) }),
        /* @__PURE__ */ c("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-listing-card-title", children: t }),
          o ? /* @__PURE__ */ e(se, { tone: "neutral", label: d("listing.unavailable") }) : l ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ c("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: d("listing.from") }) : null,
            /* @__PURE__ */ e("span", { className: "mds-number-lg", children: ae(n, { texts: O() }).display }),
            a ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: d("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          s ? /* @__PURE__ */ c("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ e(Q, { value: s, size: "sm" }),
            /* @__PURE__ */ e("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: s })
          ] }) : null
        ] })
      ]
    }
  );
}
const lc = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], ce = 1, ct = 4, Oe = 1.5, zi = 2, qi = 8, ze = (t, n, a) => Math.min(a, Math.max(n, t));
function cc({
  items: t,
  value: n,
  onChange: a,
  mode: r = "inline",
  onDismiss: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = I(null), h = Math.max(0, Math.min(n ?? 0, t.length - 1)), f = t.length <= 1;
  W(() => {
    const g = p.current;
    if (!g) return;
    const v = g.children[h];
    if (v && typeof g.scrollTo == "function") {
      const y = g.children[0].offsetLeft;
      g.scrollTo({ left: v.offsetLeft - y, behavior: "smooth" });
    }
  }, [h]);
  const b = () => {
    const g = p.current;
    if (!g || !a) return;
    const v = Math.round(Math.abs(g.scrollLeft) / Math.max(g.clientWidth, 1));
    v !== h && v >= 0 && v < t.length && a(v);
  }, k = (g) => {
    const v = h + g;
    v >= 0 && v < t.length && a?.(v);
  };
  return r === "viewer" ? /* @__PURE__ */ e(
    _i,
    {
      items: t,
      current: h,
      onChange: a,
      onDismiss: s,
      className: i,
      id: o,
      style: l,
      ref: m,
      ...u
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      role: "region",
      "aria-roledescription": d("sr.galleryRegion"),
      className: ["mds-gallery", f ? "mds-gallery--single" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...u,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-strip", ref: p, onScroll: f ? void 0 : b, children: t.map((g, v) => /* @__PURE__ */ e(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": d("gallery.imageOf", { current: v + 1, total: t.length }) + (g.caption ? `${d("sr.listSeparator")}${g.caption}` : ""),
            children: /* @__PURE__ */ e("img", { className: "mds-gallery-photo", src: g.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${g.value}-${v}`
        )) }),
        f ? null : /* @__PURE__ */ c(_, { children: [
          /* @__PURE__ */ e("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: t.map((g, v) => /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-gallery-dot", v === h ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${g.value}-dot-${v}`
          )) }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => k(-1), children: d("gallery.prev") }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => k(1), children: d("gallery.next") })
        ] })
      ]
    }
  );
}
function _i({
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
  const [u, p] = B(ce), [h, f] = B({ x: 0, y: 0 }), [b, k] = B("loading"), [g, v] = B(0), [y, N] = B(!1), x = I(null), A = I(null), S = I(/* @__PURE__ */ new Map()), M = I(0), w = I(ce), j = I(0), T = I(null);
  W(() => (A.current = document.activeElement, x.current?.focus(), () => {
    const D = A.current;
    D instanceof HTMLElement && D.focus();
  }), []);
  const P = (D) => {
    if (u !== ce) return;
    const V = n + D;
    V >= 0 && V < t.length && (a?.(V), k("loading"));
  }, C = (D) => {
    p((V) => {
      const X = ze(V * D, ce, ct);
      return X === ce && f({ x: 0, y: 0 }), X;
    });
  }, L = () => {
    y || (N(!0), window.setTimeout(() => r?.(), 200));
  };
  W(() => {
    const D = (V) => {
      V.key === "Escape" ? (V.stopPropagation(), L()) : V.key === "+" || V.key === "=" ? C(Oe) : V.key === "-" ? C(1 / Oe) : V.key === "ArrowLeft" ? P(1) : V.key === "ArrowRight" && P(-1);
    };
    return window.addEventListener("keydown", D), () => window.removeEventListener("keydown", D);
  }, [u, n]);
  const F = (D) => {
    if (S.current.set(D.pointerId, { x: D.clientX, y: D.clientY }), S.current.size === 2) {
      const [V, X] = Array.from(S.current.values());
      M.current = Math.hypot(V.x - X.x, V.y - X.y), w.current = u, T.current = null;
    } else
      T.current = { x: D.clientX, y: D.clientY, zoom: u, pan: h, t: performance.now() };
  }, z = (D) => {
    if (!S.current.has(D.pointerId)) return;
    if (S.current.set(D.pointerId, { x: D.clientX, y: D.clientY }), S.current.size >= 2 && M.current > qi) {
      const [R, te] = Array.from(S.current.values()), ue = Math.hypot(R.x - te.x, R.y - te.y);
      p(ze(w.current * ue / M.current, ce, ct));
      return;
    }
    const V = T.current;
    if (!V) return;
    const X = D.clientX - V.x, Z = D.clientY - V.y;
    if (V.zoom > ce) {
      const R = (V.zoom - 1) * 160, te = (V.zoom - 1) * 120;
      f({ x: ze(V.pan.x + X, -R, R), y: ze(V.pan.y + Z, -te, te) });
      return;
    }
    Math.abs(Z) > Math.abs(X) && v(Math.max(0, Z));
  }, U = (D) => {
    const V = S.current.delete(D.pointerId);
    if (S.current.size > 0) return;
    const X = T.current;
    if (T.current = null, !V || !X) return;
    const Z = D.clientX - X.x, R = D.clientY - X.y;
    if (X.zoom > ce) return;
    if (Math.abs(R) > Math.abs(Z)) {
      const ue = Math.max(1, performance.now() - X.t), Se = R > 0 && R / ue >= 0.6;
      R > 0 && (R > 234 || Se) && L(), v(0);
      return;
    }
    if (Math.abs(Z) > 40) {
      P(Z > 0 ? 1 : -1);
      return;
    }
    const te = performance.now();
    if (te - j.current < 300) {
      const ue = u === ce ? zi : ce;
      p(ue), f(ue === ce ? { x: 0, y: 0 } : h), j.current = 0;
    } else
      j.current = te;
  }, G = t[n], E = g > 0 ? `translateY(${g}px)` : "";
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
        y ? "mds-gallery-viewer--closing" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(g / 600, 0.8) } }),
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: E },
            onPointerDown: F,
            onPointerMove: z,
            onPointerUp: U,
            onPointerCancel: U,
            children: [
              b === "failed" ? /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ e(an, { size: 24 }),
                /* @__PURE__ */ e("span", { className: "mds-type-caption", children: d("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ e(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: G?.value,
                  alt: d("gallery.imageOf", { current: n + 1, total: t.length }) + (G?.caption ? `${d("sr.listSeparator")}${G.caption}` : ""),
                  style: { transform: `translate(${h.x}px, ${h.y}px) scale(${u})` },
                  onLoad: () => k("loaded"),
                  onError: () => k("failed")
                }
              ),
              b === "loading" ? /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ e("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${t.length}` }),
          /* @__PURE__ */ e(K, { label: d("gallery.close"), onPress: L, className: "mds-gallery-viewer-close", ref: x, children: /* @__PURE__ */ e(xt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ e(
            K,
            {
              label: d("gallery.zoomOut"),
              disabled: u <= ce,
              onPress: () => C(1 / Oe),
              children: /* @__PURE__ */ e(Mr, { size: 24 })
            }
          ),
          /* @__PURE__ */ e(
            K,
            {
              label: d("gallery.zoomIn"),
              disabled: u >= ct,
              onPress: () => C(Oe),
              children: /* @__PURE__ */ e(Br, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const mc = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function uc({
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
          const u = m === t.length - 1;
          return /* @__PURE__ */ c("tr", { children: [
            /* @__PURE__ */ e("td", { children: l.from }),
            /* @__PURE__ */ e("td", { children: u || l.to === void 0 ? d("tier.andAbove") : l.to }),
            /* @__PURE__ */ e("td", { children: ae(l.price, { texts: O() }).display })
          ] }, `${l.from}-${m}`);
        }) })
      ]
    }
  );
}
const hc = ["plain", "locked"];
function zt(t) {
  return t === 1 ? d("supplier.oneOffer") : t === 2 ? d("supplier.twoOffers") : t >= 3 && t <= 10 ? d("supplier.offers", { n: t }) : d("supplier.offersMany", { n: t });
}
function pc({
  label: t,
  caption: n,
  items: a,
  approved: r = !1,
  state: s = "idle",
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const p = s === "loading", h = [
    t,
    r ? d("quote.approved") : "",
    n ?? "",
    a !== void 0 ? zt(a) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      "aria-label": h,
      className: ["mds-supplier-header", p ? "mds-supplier-header--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...u,
      children: p ? /* @__PURE__ */ c(_, { children: [
        /* @__PURE__ */ e(Q, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ c(_, { children: [
        /* @__PURE__ */ e(Q, { value: t, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ c("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e("h1", { className: "mds-supplier-header-name", children: t }),
          n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? zt(a) : ""].filter(Boolean).join(` ${d("sr.listSeparator")} `) }) : null
        ] })
      ] })
    }
  );
}
const fc = ["plain", "approved", "loading"];
function bc({
  items: t,
  value: n,
  caption: a,
  onDismiss: r,
  onChange: s,
  save: i,
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const [h, f] = B(n ?? -1), [b, k] = B(a ?? ""), [g, v] = B(!1), y = () => {
    if (h < 0) {
      v(!0);
      return;
    }
    s?.(h, b);
  };
  return /* @__PURE__ */ e(
    J,
    {
      label: d("report.title"),
      onDismiss: r,
      className: o,
      id: l,
      style: m,
      ref: u,
      "data-ds-check": "report-sheet",
      ...p,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": d("report.title"),
            children: t.map((N, x) => /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": h === x,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  f(x), v(!1);
                },
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-label mds-type-body", children: N }),
                  h === x ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { size: 20 }) }) : null
                ]
              },
              N
            ))
          }
        ),
        g ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: d("report.chooseReason") }) : null,
        /* @__PURE__ */ e(
          Fe,
          {
            label: d("report.details"),
            caption: d("report.detailsOptional"),
            value: b,
            onChange: k
          }
        ),
        i,
        /* @__PURE__ */ e(
          ge,
          {
            label: d("report.send"),
            onPress: y
          }
        )
      ] })
    }
  );
}
const gc = ["idle", "chosen", "error"];
function kc({
  editing: t = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: s,
  tiers: i,
  save: o,
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const [f, b] = B(n?.label ?? ""), [k, g] = B(n?.unit ?? ""), [v, y] = B(String(n?.price ?? "")), [N, x] = B(n?.mode ?? "single"), [A, S] = B(n?.available ?? !0), [M, w] = B(n?.caption ?? ""), [j, T] = B({}), P = I(null), C = () => {
    const L = {};
    if (f.trim() || (L.name = d("editor.nameRequired")), k.trim() || (L.unit = d("editor.unitRequired")), N === "single" && !v.trim() && (L.price = d("editor.priceRequired")), T(L), Object.keys(L).length > 0) {
      P.current?.focus();
      return;
    }
    r?.({
      label: f.trim(),
      unit: k.trim(),
      mode: N,
      price: N === "single" ? Number(v) : void 0,
      items: n?.items,
      available: A,
      caption: M
    });
  };
  return /* @__PURE__ */ e(
    J,
    {
      label: d(t ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: l,
      id: m,
      style: u,
      ref: p,
      "data-ds-check": "listing-editor",
      ...h,
      children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
        s,
        /* @__PURE__ */ e(
          Le,
          {
            label: d("editor.listingName"),
            value: f,
            state: j.name ? "error" : "idle",
            caption: j.name,
            onChange: b
          }
        ),
        /* @__PURE__ */ e(
          Le,
          {
            label: d("editor.unit"),
            value: k,
            placeholder: d("editor.unitHint"),
            state: j.unit ? "error" : "idle",
            caption: j.unit,
            onChange: g
          }
        ),
        /* @__PURE__ */ e(
          tt,
          {
            label: d("editor.priceMode"),
            leading: [
              { value: "single", label: d("editor.singlePrice") },
              { value: "tiers", label: d("editor.tiers") }
            ],
            value: N,
            onChange: (L) => x(L)
          }
        ),
        N === "single" ? /* @__PURE__ */ e(
          on,
          {
            label: d("editor.pricePerUnit"),
            value: v,
            state: j.price ? "error" : "idle",
            caption: j.price,
            onChange: y
          }
        ) : i,
        /* @__PURE__ */ e(Dr, { label: d("editor.available"), selected: A, onChange: S }),
        /* @__PURE__ */ e(
          Fe,
          {
            label: d("editor.description"),
            caption: d("report.detailsOptional"),
            value: M,
            onChange: w
          }
        ),
        o,
        /* @__PURE__ */ e(
          ge,
          {
            label: d(t ? "editor.sendEdit" : "editor.sendReview"),
            onPress: C
          }
        )
      ] })
    }
  );
}
const vc = ["new", "editing", "tiers", "errors"], Yi = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, Wi = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
};
function xc({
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
  const l = d(Yi[t]);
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
        /* @__PURE__ */ e(se, { tone: Wi[t], label: l }),
        t === "rejected" && n ? /* @__PURE__ */ e("span", { className: "mds-listing-status-reason mds-type-caption", children: n }) : null
      ]
    }
  );
}
const yc = ["waiting", "done", "rejected"];
function Nc({
  label: t,
  caption: n,
  age: a,
  unread: r = !1,
  leading: s,
  onPress: i,
  disabled: o,
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const f = [
    r ? d("sr.unread") : "",
    t,
    n,
    a ? d("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ne,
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
      style: u,
      ref: p,
      "data-ds-check": "review-queue-item",
      "aria-label": f,
      ...h
    }
  );
}
const wc = ["unread", "opened", "no-age"];
function Sc({
  items: t,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: s,
  onChange: i,
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const [h, f] = B(() => t.checks.map(() => !1)), [b, k] = B("review"), [g, v] = B([]), [y, N] = B(""), [x, A] = B(!1), S = je(), M = h.length > 0 && h.every(Boolean), w = () => {
    i?.("approve", { reasons: [], text: "" });
  }, j = () => {
    if (g.length === 0 && !y.trim()) {
      A(!0);
      return;
    }
    A(!1), i?.("reject", { reasons: g, text: y });
  };
  return /* @__PURE__ */ e(
    J,
    {
      label: d("decision.title"),
      onDismiss: r,
      className: o,
      id: l,
      style: m,
      ref: u,
      "data-ds-check": "decision-card",
      ...p,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: b === "review" ? /* @__PURE__ */ c("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ e("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ e(vn, { label: d("decision.before"), children: /* @__PURE__ */ e(re, { children: t.checks.map((T, P) => /* @__PURE__ */ c(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": h[P] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              f((C) => C.map((L, F) => F === P ? !L : L));
            },
            children: [
              /* @__PURE__ */ e("span", { className: "mds-decision-card-check-label mds-type-body", children: T }),
              h[P] ? /* @__PURE__ */ e("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { size: 20 }) }) : null
            ]
          },
          T
        )) }) }),
        M ? null : /* @__PURE__ */ e("span", { id: S, className: "mds-decision-card-reason mds-type-caption", children: d("review.tickAllFirst") }),
        /* @__PURE__ */ e(
          ge,
          {
            label: d("review.approve"),
            onPress: w,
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
          yn,
          {
            label: d("review.reject"),
            leading: t.reasons.map((T) => ({ value: T, label: T })),
            value: g,
            onChange: (T) => {
              v(T), A(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          Fe,
          {
            label: d("decision.reason"),
            caption: d(x ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: x ? "error" : "idle",
            onChange: (T) => {
              N(T), T.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          ge,
          {
            label: d("review.sendRejection"),
            onPress: j,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const Pc = ["fresh", "all-checked", "reject", "reject-error"];
function Ac({
  items: t,
  label: n,
  caption: a,
  details: r,
  leading: s,
  state: i = "idle",
  onDismiss: o,
  onRetry: l,
  onChange: m,
  className: u,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const [k, g] = B("review"), [v, y] = B([]), [N, x] = B(""), [A, S] = B(!1), M = () => {
    m?.("approve", { reasons: [], text: "" });
  }, w = () => {
    if (v.length === 0 && !N.trim()) {
      S(!0);
      return;
    }
    S(!1), m?.("reject", { reasons: v, text: N });
  };
  return /* @__PURE__ */ e(
    J,
    {
      label: d("driver.title"),
      onDismiss: o,
      className: u,
      id: p,
      style: h,
      ref: f,
      "data-ds-check": "driver-approval-card",
      ...b,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: k === "review" ? /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ e(Q, { size: "lg", value: typeof s == "string" ? s : void 0, children: typeof s == "string" ? void 0 : s }),
          /* @__PURE__ */ c("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ e(re, { children: r }) : null,
        /* @__PURE__ */ e(
          ge,
          {
            label: d("driverReview.approve"),
            onPress: M,
            loading: i === "sending",
            caption: d("driverReview.reject"),
            onRetry: () => {
              l?.(), g("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ c("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ e(
          yn,
          {
            label: d("review.reject"),
            leading: t.reasons.map((j) => ({ value: j, label: j })),
            value: v,
            onChange: (j) => {
              y(j), S(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          Fe,
          {
            label: d("decision.reason"),
            caption: d(A ? "review.writeReason" : "decision.reasonOptional"),
            value: N,
            state: A ? "error" : "idle",
            onChange: (j) => {
              x(j), j.trim() && S(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          ge,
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
const Bc = ["review", "reject"];
function jc({
  label: t,
  caption: n,
  value: a,
  leading: r,
  onPress: s,
  disabled: i,
  className: o,
  id: l,
  style: m,
  ref: u,
  ...p
}) {
  const h = bt(a, jn.reports), f = a >= 3 ? /* @__PURE__ */ e(se, { tone: "waiting" }) : null, b = [t, `${d("report.reasonPrefix")}${n}`, h].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ne,
    {
      label: t,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ e("span", { className: "mds-report-item-count mds-type-amount-row", children: h }),
      trailing: f,
      onPress: s,
      disabled: i,
      className: ["mds-report-item", o].filter(Boolean).join(" "),
      id: l,
      style: m,
      ref: u,
      "data-ds-check": "report-item",
      "aria-label": b,
      ...p
    }
  );
}
const Mc = ["one", "two", "three"];
function Ui({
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
const Cc = ["idle"];
function Tc({
  label: t,
  value: n,
  state: a = "idle",
  children: r,
  onChange: s,
  onSend: i,
  onDismiss: o,
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const [f, b] = B(n ?? ""), k = I(null);
  W(() => {
    k.current?.focus();
  }, []);
  const g = (y) => {
    b(y), s?.(y);
  }, v = () => {
    !f.trim() || a === "offline" || (i?.(f), b(""), s?.(""));
  };
  return /* @__PURE__ */ e(
    J,
    {
      label: d("ask.title"),
      onDismiss: o,
      className: l,
      id: m,
      style: u,
      ref: p,
      "data-ds-check": "ask-panel",
      ...h,
      children: /* @__PURE__ */ c("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ e(Ui, { label: t }),
          /* @__PURE__ */ e(K, { label: d("ask.close"), onPress: o, className: "mds-ask-panel-close", children: /* @__PURE__ */ e(xt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-conversation", children: [
          a === "offline" ? /* @__PURE__ */ e(xn, { tone: "offline", label: d("ask.offline") }) : null,
          r
        ] }),
        /* @__PURE__ */ c("div", { className: "mds-ask-panel-writing", children: [
          /* @__PURE__ */ e(
            "textarea",
            {
              ref: k,
              className: "mds-ask-panel-field mds-text-field-input mds-type-body",
              "aria-label": d("ask.askMicro"),
              placeholder: d("ask.askMicro"),
              value: f,
              enterKeyHint: "send",
              rows: 1,
              onChange: (y) => g(y.target.value)
            }
          ),
          /* @__PURE__ */ e("div", { className: "mds-ask-panel-actions", children: f.trim() === "" ? /* @__PURE__ */ e(Gs, { value: void 0, onChange: g }) : /* @__PURE__ */ e(
            K,
            {
              label: d("ask.send"),
              onPress: v,
              disabled: a === "offline",
              className: "mds-ask-panel-send",
              children: /* @__PURE__ */ e(wr, { size: 24 })
            }
          ) })
        ] })
      ] })
    }
  );
}
const Hc = ["first-open", "conversation", "offline"];
function $c({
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
        /* @__PURE__ */ e(Xe, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ c("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ e("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ e(sn, { size: 16 }) }) : null,
          t
        ] }) }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-ask-user-message-error", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: d("ask.notSent") }),
          /* @__PURE__ */ e(de, { variant: "text", size: "sm", onPress: r, children: d("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const Zc = ["sent", "voice", "error"];
function Gi({ ref: t }) {
  return /* @__PURE__ */ e(
    "span",
    {
      ref: t,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": d("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: /* @__PURE__ */ e("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Je, { size: 16 }) })
    }
  );
}
const Ic = ["idle"];
function Lc({
  children: t,
  state: n = "idle",
  onRetry: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = je();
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
      children: n === "loading" ? /* @__PURE__ */ e(Gi, {}) : /* @__PURE__ */ c(_, { children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ e("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Je, { size: 16 }) }) }),
        /* @__PURE__ */ e("span", { id: m, className: "mds-ask-answer-body", children: t }),
        n === "error" ? /* @__PURE__ */ c("span", { className: "mds-ask-answer-error", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-answer-error-text mds-type-caption", children: d("ask.incomplete") }),
          /* @__PURE__ */ e(de, { variant: "text", size: "sm", onPress: a, children: d("ask.retry") })
        ] }) : null
      ] })
    }
  );
}
const Dc = ["idle", "loading", "error"];
function Vc({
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
  const [u, p] = B(!1);
  return a ? /* @__PURE__ */ c(_, { children: [
    /* @__PURE__ */ c(
      re,
      {
        ref: l,
        id: i,
        style: o,
        className: ["mds-ask-computed", s].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...m,
        children: [
          /* @__PURE__ */ e(Bi, { label: t, value: n, trailing: r }),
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
    u ? /* @__PURE__ */ e(J, { label: d("ask.numberSource"), onDismiss: () => p(!1), children: /* @__PURE__ */ c("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ e("span", { className: "mds-ask-computed-way mds-type-caption", children: a.caption }),
      /* @__PURE__ */ e(re, { children: a.rows })
    ] }) }) : null
  ] }) : null;
}
const Fc = ["idle", "source-open"];
function Rc({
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
  const { isPressed: u, pressProps: p } = $({ onPress: () => !a && r?.(), disabled: a });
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
        u ? "mds-ask-nav-result--pressed" : "",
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
const Ec = ["live", "gone"];
function Oc({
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
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(tn, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const zc = ["permission", "data"];
function Xi({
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
    K,
    {
      ref: o,
      id: s,
      style: i,
      label: d("sr.askAbout", { label: t }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...l,
      children: /* @__PURE__ */ e(Je, { size: 16 })
    }
  );
}
const qc = ["idle"];
function _c({
  label: t,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  return /* @__PURE__ */ c(
    re,
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-chart-card", `mds-chart-card--${a}`, i].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...u,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-card-summary mds-type-title-card", children: t }),
          r ? /* @__PURE__ */ e(Xi, { label: s ?? t, onPress: r }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ e(H, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-empty mds-type-body", children: d("chart.empty") }) : n })
      ]
    }
  );
}
const Yc = ["idle", "loading", "empty"];
function Qi(t, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(t) / r * 100).toFixed(2)}%`;
}
function Wc({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = I(null), [m, u] = B(null), [p, h] = B("all"), f = I(() => {
  }), b = t.map((w) => w.value), k = Math.min(0, ...b), g = Math.max(0, ...b), v = Math.max(g - k, 1), y = k < 0 ? `${(g - 0) / v * 100}%` : "100%", N = k < 0, x = t.length - 1, A = t.some((w) => w.incomplete);
  Be(() => {
    const w = l.current;
    if (!w || t.length < 2 || w.querySelectorAll(".mds-chart-bars-label").length < 3) return;
    const T = () => {
      const C = l.current;
      if (!C) return;
      const F = C.querySelectorAll(".mds-chart-bars-label")[0], z = F?.querySelector(".mds-chart-bars-label-text");
      !F || !z || h(z.scrollWidth > F.clientWidth + 1 ? "ends" : "all");
    };
    if (f.current = T, T(), typeof ResizeObserver > "u" || typeof MutationObserver > "u") return;
    const P = new MutationObserver(T);
    return P.observe(document.documentElement, { attributes: !0, attributeFilter: ["style"] }), () => P.disconnect();
  }, [t]);
  const S = (w) => {
    f.current();
    const j = l.current;
    if (!j) return;
    const T = j.getBoundingClientRect(), P = (w - T.left) / T.width, C = Math.min(t.length - 1, Math.max(0, Math.floor(P * t.length)));
    u(C);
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
      ...o,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            ref: l,
            className: "mds-chart-bars-plot",
            onPointerDown: (w) => {
              w.currentTarget.setPointerCapture?.(w.pointerId), S(w.clientX);
            },
            onPointerMove: (w) => {
              m !== null && S(w.clientX);
            },
            onPointerUp: () => u(null),
            onPointerCancel: () => u(null),
            children: [
              N ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: y }, "aria-hidden": "true" }) : null,
              t.map((w, j) => /* @__PURE__ */ c("span", { className: "mds-chart-bars-slot", "data-ds-scrub": m === j || void 0, children: [
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-barzone", style: { insetBlockEnd: N ? y : "0%" }, children: /* @__PURE__ */ e(
                  "span",
                  {
                    className: [
                      "mds-chart-bars-bar",
                      w.value < 0 ? "mds-chart-bars-bar--negative" : "",
                      j === x ? N ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                      w.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                      m === j ? "mds-chart-bars-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { blockSize: Qi(w.value, k, g) }
                  }
                ) }),
                m === j && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-badge", children: /* @__PURE__ */ e(Y, { value: Math.abs(w.value), flow: w.value < 0 ? "out" : "in", size: "md" }) }) : null,
                w.value < 0 && !n ? /* @__PURE__ */ c("span", { className: "mds-chart-bars-negative-value mds-type-caption", children: [
                  "−",
                  Math.abs(w.value)
                ] }) : null,
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-label", children: p === "ends" && j !== 0 && j !== x ? null : /* @__PURE__ */ e("span", { className: "mds-chart-bars-label-text mds-type-caption", children: w.label }) })
              ] }, w.label))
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
const Uc = ["positive", "negative", "incomplete"], Ki = 5;
function Gc({
  items: t,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: o,
  ...l
}) {
  const m = t.slice(0, Ki), u = t.length - m.length, p = Math.max(...t.map((f) => f.value), 1), h = t.map((f) => [f.label, String(f.value)].filter(Boolean).join(d("sr.listSeparator"))).join(d("sr.listSeparator"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: o,
      id: s,
      style: i,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-ranked",
      ...l,
      children: [
        m.map((f, b) => /* @__PURE__ */ c("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ c("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-ranked-name mds-type-label", children: f.label }),
            n ? null : /* @__PURE__ */ e("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ e(Y, { value: f.value }) })
          ] }),
          f.caption ? /* @__PURE__ */ e("span", { className: "mds-chart-ranked-caption mds-type-caption", children: f.caption }) : null,
          /* @__PURE__ */ e(
            "span",
            {
              className: [
                "mds-chart-ranked-bar",
                b === 0 ? "mds-chart-ranked-bar--first" : ""
              ].filter(Boolean).join(" "),
              style: { inlineSize: `${Math.max(f.value / p * 100, 2).toFixed(2)}%` }
            }
          )
        ] }, f.label)),
        u > 0 && a ? /* @__PURE__ */ e("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: d("chart.all") }) : null
      ]
    }
  );
}
const Xc = ["plain", "captions"], Te = 320, qe = 160, pt = fe.size["dot-signal"] / 2, Ji = fe.border["signal-line"], Ae = pt + Ji;
function Qc({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = I(null), [m, u] = B(null);
  if (t.length < 12) return null;
  const p = t.map((w) => w.value), h = t.length, f = Math.min(...p), b = Math.max(...p), k = Math.max(b - f, 1), g = (w) => Te - Ae - w / (h - 1) * (Te - 2 * Ae), v = (w) => Ae + (1 - (w - f) / k) * (qe - 2 * Ae), y = t.map((w, j) => `${g(j).toFixed(2)},${v(w.value).toFixed(2)}`).join(" "), N = `M ${g(h - 1).toFixed(2)},${(qe - Ae).toFixed(2)} L ${t.map((w, j) => `${g(j).toFixed(2)},${v(w.value).toFixed(2)}`).join(" L ")} L ${g(0).toFixed(2)},${(qe - Ae).toFixed(2)} Z`, x = Math.round((h - 1) / 2), A = (h > 7 ? [h - 1, x, 0] : [h - 1, h - 1 - Math.round((h - 1) / 3), h - 1 - Math.round(2 * (h - 1) / 3), 0]).filter((w) => w >= 0 && w < h).filter((w, j, T) => T.indexOf(w) === j), S = (w) => {
    const j = l.current;
    if (!j) return;
    const T = j.getBoundingClientRect(), P = 1 - (w - T.left) / T.width, C = Math.min(h - 1, Math.max(0, Math.round(P * (h - 1))));
    u(C);
  }, M = [t[h - 1].label, String(t[h - 1].value), "…", t[0].label, String(t[0].value)].join(d("manage.arrowSr"));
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
          onPointerDown: (w) => {
            w.currentTarget.setPointerCapture?.(w.pointerId), S(w.clientX);
          },
          onPointerMove: (w) => {
            m !== null && S(w.clientX);
          },
          onPointerUp: () => u(null),
          onPointerCancel: () => u(null),
          children: [
            /* @__PURE__ */ c("svg", { viewBox: `0 0 ${Te} ${qe}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ e("path", { className: "mds-chart-line-area", d: N }),
              /* @__PURE__ */ e("polyline", { className: "mds-chart-line-stroke", points: y }),
              /* @__PURE__ */ e("circle", { className: "mds-chart-line-dot", cx: g(h - 1), cy: v(p[h - 1]), r: pt }),
              m !== null ? /* @__PURE__ */ e("circle", { className: "mds-chart-line-scrub-dot", cx: g(m), cy: v(p[m]), r: pt }) : null
            ] }),
            m !== null && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${g(m) / Te * 100}%` }, children: /* @__PURE__ */ e(Y, { value: p[m], size: "md" }) }) : null,
            /* @__PURE__ */ e("span", { className: "mds-chart-line-labels", children: A.map((w) => /* @__PURE__ */ e(
              "span",
              {
                className: [
                  "mds-chart-line-label",
                  "mds-type-caption",
                  w === 0 ? "mds-chart-line-label--start" : "",
                  w === h - 1 ? "mds-chart-line-label--end" : ""
                ].filter(Boolean).join(" "),
                style: w === 0 ? { insetInlineStart: "0" } : w === h - 1 ? { insetInlineStart: "auto", insetInlineEnd: "0" } : { insetInlineStart: `${g(w) / Te * 100}%` },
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
const Kc = ["year", "scrub"], ed = 4;
function Jc({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = t.slice(0, ed), m = Math.max(l.reduce((p, h) => p + h.value, 0), 1), u = l.map((p) => `${p.label} ${p.percent}%`).join(d("manage.arrowSr"));
  return /* @__PURE__ */ c(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": u,
      "data-ds-check": "chart-stacked",
      ...o,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-bar", children: l.map((p, h) => /* @__PURE__ */ e(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${h + 1}`].filter(Boolean).join(" "),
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
            /* @__PURE__ */ e(Y, { value: p.value }),
            " · ",
            p.percent,
            "%"
          ] })
        ] }, p.label)) })
      ]
    }
  );
}
const em = ["idle", "hidden"];
function tm({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...o
}) {
  const l = I(null), [m, u] = B(null), p = t.flatMap((g) => [g.value, g.previous]), h = Math.max(...p, 1), f = t.length - 1, b = (g) => {
    const v = l.current;
    if (!v) return;
    const y = v.getBoundingClientRect(), N = (g - y.left) / y.width, x = Math.min(t.length - 1, Math.max(0, Math.floor(N * t.length)));
    u(x);
  }, k = t.map((g) => d("manage.compareSlot", {
    label: g.label,
    current: d("chart.thisWeek"),
    value: String(g.value),
    previous: d("chart.lastWeek"),
    prev: String(g.previous)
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
            onPointerDown: (g) => {
              g.currentTarget.setPointerCapture?.(g.pointerId), b(g.clientX);
            },
            onPointerMove: (g) => {
              m !== null && b(g.clientX);
            },
            onPointerUp: () => u(null),
            onPointerCancel: () => u(null),
            children: t.map((g, v) => /* @__PURE__ */ c("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ c("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      v === f ? "mds-chart-compare-bar--latest" : "",
                      m === v ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { transform: `scaleY(${(g.value / h).toFixed(3)})` }
                  }
                ),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { transform: `scaleY(${(g.previous / h).toFixed(3)})` }
                  }
                )
              ] }),
              m === v && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ e(Y, { value: g.value, size: "md" }) }) : null,
              /* @__PURE__ */ e("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ e("span", { className: "mds-chart-compare-label-text mds-type-caption", children: g.label }) })
            ] }, g.label))
          }
        )
      ]
    }
  );
}
const nm = ["idle", "scrub"], He = 96, td = 0.5;
function am({
  label: t,
  caption: n,
  status: a,
  action: r,
  swipeAction: s,
  mode: i = "compact",
  onPress: o,
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const { isPressed: f, pressProps: b } = $({ onPress: () => o?.(), disabled: !1 }), [k, g] = B(0), [v, y] = B(!1), N = I(null), x = I(null), A = I(!1), S = (P) => {
    s && (N.current = P.clientX, x.current = P.clientY, A.current = !1);
  }, M = (P) => {
    if (N.current === null || x.current === null) return;
    const C = N.current - P.clientX, L = P.clientY - x.current;
    if (!A.current && Math.abs(C) > 8 && Math.abs(C) >= 1.5 * Math.abs(L)) {
      A.current = !0;
      try {
        P.currentTarget.setPointerCapture?.(P.pointerId);
      } catch {
      }
    }
    A.current && g(Math.max(0, Math.min(He, (v ? He : 0) + C)));
  }, w = (P) => {
    if (!A.current) {
      N.current = null;
      return;
    }
    A.current = !1, N.current = null, y(k >= He * td), g(0);
  }, j = [t, a?.label, n.map(ad).filter(Boolean).join(" · ")].filter(Boolean).join(d("manage.arrowSr")), T = v ? He : k;
  return /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      className: ["mds-order-row", f ? "mds-order-row--pressed" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "order-row",
      ...h,
      children: [
        /* @__PURE__ */ c(
          "div",
          {
            className: "mds-order-row-content",
            style: { transform: `translateX(${T}px)` },
            onPointerDown: (P) => {
              S(P), b.onPointerDown(P);
            },
            onPointerMove: (P) => {
              M(P), b.onPointerMove(P);
            },
            onPointerUp: (P) => {
              w(), b.onPointerUp(P);
            },
            onPointerCancel: (P) => {
              w(), b.onPointerCancel(P);
            },
            children: [
              /* @__PURE__ */ c("span", { className: "mds-order-row-text", children: [
                /* @__PURE__ */ c("span", { className: "mds-order-row-first", children: [
                  /* @__PURE__ */ e("span", { className: "mds-order-row-name mds-type-body-strong", children: t }),
                  a ? /* @__PURE__ */ e(se, { tone: a.tone, label: a.label, icon: a.icon }) : null
                ] }),
                /* @__PURE__ */ e("span", { className: "mds-order-row-caption mds-type-caption", children: n.map((P, C) => /* @__PURE__ */ c("span", { className: "mds-order-row-caption-part", children: [
                  C > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
                  nd(P, i)
                ] }, C)) })
              ] }),
              r ? (
                /* An ISOLATING wrapper (q1, 2.6 item 5): the action's own
                   press events stop HERE, never reaching the row's pressProps
                   above it — the action never fires the row's onPress. */
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-order-row-action-wrap",
                    onClick: (P) => P.stopPropagation(),
                    onPointerDown: (P) => P.stopPropagation(),
                    onPointerUp: (P) => P.stopPropagation(),
                    onPointerCancel: (P) => P.stopPropagation(),
                    children: /* @__PURE__ */ e(
                      de,
                      {
                        variant: "secondary",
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
            style: { inlineSize: `${He}px` },
            "aria-label": d("manage.actionPair", { action: s.label, name: t }),
            tabIndex: -1,
            onClick: () => s.onPress(),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-icon", "aria-hidden": "true", children: "✕" }),
              /* @__PURE__ */ e("span", { className: "mds-order-row-swipe-label mds-type-caption-strong", children: s.label })
            ]
          }
        ) : null,
        /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: j })
      ]
    }
  );
}
function nd(t, n) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(_, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(Y, { value: t.money, size: "md", state: n === "detailed" ? "idle" : void 0 })
  ] });
}
function ad(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const rm = ["now", "tracker", "cancelled"];
function sm({
  label: t,
  caption: n,
  amount: a,
  cancelled: r,
  onPress: s,
  className: i,
  id: o,
  style: l,
  ref: m,
  ...u
}) {
  const { isPressed: p, pressProps: h } = $({ onPress: () => s?.(), disabled: !1 });
  return /* @__PURE__ */ c(
    "div",
    {
      ref: m,
      id: o,
      style: l,
      className: ["mds-ledger-row", p ? "mds-ledger-row--pressed" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "ledger-row",
      ...u,
      ...h,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-ledger-row-text", children: [
          /* @__PURE__ */ c("span", { className: "mds-ledger-row-first", children: [
            /* @__PURE__ */ e("span", { className: "mds-ledger-row-title mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e(se, { tone: "neutral", label: r.label }) : null
          ] }),
          /* @__PURE__ */ e("span", { className: "mds-ledger-row-caption mds-type-caption", children: n.map((f, b) => /* @__PURE__ */ c("span", { className: "mds-ledger-row-caption-part", children: [
            b > 0 ? /* @__PURE__ */ e("span", { "aria-hidden": "true", children: " · " }) : null,
            rd(f)
          ] }, b)) })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-ledger-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(
          Y,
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
function rd(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(_, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(Y, { value: t.money })
  ] });
}
const im = ["active", "cancelled", "reversal"];
function sd(t) {
  return t <= 0 ? d("manage.ageToday") : t === 1 ? d("manage.ageYesterday") : t === 2 ? d("manage.ageTwoDays") : t < 11 ? d("manage.ageDays", { days: String(t) }) : d("manage.ageDaysAcc", { days: String(t) });
}
function id(t) {
  return t <= 0 ? d("manage.ageToday") : t === 1 ? d("manage.ageYesterday") : t === 2 ? d("manage.ageBeforeTwoDays") : t < 11 ? d("manage.ageBeforeDays", { days: String(t) }) : d("manage.ageBeforeDaysAcc", { days: String(t) });
}
function dm({
  label: t,
  caption: n,
  amount: a,
  ageDays: r,
  mode: s = "compact",
  layout: i = "row",
  onPress: o,
  className: l,
  id: m,
  style: u,
  ref: p,
  ...h
}) {
  const { isPressed: f, pressProps: b } = $({ onPress: () => o?.(), disabled: !1 });
  return i === "sentence" ? /* @__PURE__ */ e(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      className: ["mds-balance-row", "mds-balance-row--sentence", f ? "mds-balance-row--pressed" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...h,
      ...b,
      children: /* @__PURE__ */ c("span", { className: "mds-balance-row-sentence mds-type-body", children: [
        t,
        ": ",
        /* @__PURE__ */ e(Y, { value: a }),
        " ",
        r !== void 0 ? id(r) : ""
      ] })
    }
  ) : /* @__PURE__ */ c(
    "div",
    {
      ref: p,
      id: m,
      style: u,
      className: ["mds-balance-row", f ? "mds-balance-row--pressed" : "", l].filter(Boolean).join(" "),
      "data-ds-check": "balance-row",
      ...h,
      ...b,
      children: [
        /* @__PURE__ */ c("span", { className: "mds-balance-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-balance-row-name mds-type-body-strong", children: t }),
          /* @__PURE__ */ c("span", { className: "mds-balance-row-caption mds-type-caption", children: [
            n,
            n && r !== void 0 ? " · " : "",
            r !== void 0 ? sd(r) : ""
          ] })
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-balance-row-amount mds-type-amount-row", children: /* @__PURE__ */ e(Y, { value: a, size: s === "detailed" ? "lg" : "md" }) })
      ]
    }
  );
}
const om = ["row", "sentence", "hidden"];
function lm({
  title: t,
  note: n,
  sentence: a,
  lines: r,
  expandable: s = "none",
  expanded: i,
  onToggle: o,
  onNavigate: l,
  children: m,
  state: u = "idle",
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const [g, v] = B(!1), y = i ?? g, N = s === "inline" ? {
    role: "button",
    tabIndex: 0,
    "aria-expanded": y,
    "aria-label": [t, a.map(dd).join("")].filter(Boolean).join(d("manage.arrowSr")),
    onClick: () => {
      o?.(), v((x) => !x);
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
      ref: b,
      id: h,
      style: f,
      className: ["mds-insight-card-wrap", p].filter(Boolean).join(" "),
      "data-ds-check": "insight-card",
      ...N,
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
                  className: ["mds-insight-card-indicator", y ? "mds-insight-card-indicator--open" : ""].filter(Boolean).join(" "),
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ e(kt, { size: 20 })
                }
              ) : s === "navigate" ? /* @__PURE__ */ e("span", { className: "mds-insight-card-indicator", "aria-hidden": "true", children: /* @__PURE__ */ e(Me, { size: 20 }) }) : null
            ] }),
            n ? /* @__PURE__ */ e("span", { className: "mds-insight-card-note mds-type-caption", children: n }) : null,
            /* @__PURE__ */ e("span", { className: "mds-insight-card-sentence mds-type-title-card", children: u === "loading" ? /* @__PURE__ */ c("span", { className: "mds-insight-card-skeleton", children: [
              /* @__PURE__ */ e(H, { variant: "body" }),
              /* @__PURE__ */ e(H, { variant: "caption" })
            ] }) : a.map((x, A) => /* @__PURE__ */ e("span", { children: qt(x) }, A)) }),
            r ? /* @__PURE__ */ e("span", { className: "mds-insight-card-lines", children: r.map((x, A) => /* @__PURE__ */ c("span", { className: ["mds-insight-card-line", `mds-insight-card-line--${x.tone ?? "neutral"}`].filter(Boolean).join(" "), children: [
              x.tone === "waiting" && x.icon ? /* @__PURE__ */ e("span", { className: "mds-insight-card-line-icon", "aria-hidden": "true", children: x.icon }) : null,
              x.parts.map((S, M) => /* @__PURE__ */ e("span", { children: typeof S == "string" ? S : qt(S) }, M))
            ] }, A)) }) : null,
            s === "inline" && y ? /* @__PURE__ */ e("span", { className: "mds-insight-card-content", children: m }) : null
          ]
        }
      )
    }
  );
}
function qt(t) {
  return typeof t == "string" ? t : /* @__PURE__ */ c(_, { children: [
    t.label ? `${t.label} ` : "",
    /* @__PURE__ */ e(Y, { value: t.money })
  ] });
}
function dd(t) {
  return typeof t == "string" ? t : t.label ?? "";
}
const cm = ["plain", "expandable", "loading"];
function mm({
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
      children: t.map((l, m) => /* @__PURE__ */ e("div", { className: "mds-statement-section", role: "table", "aria-label": l.title, children: /* @__PURE__ */ c(re, { children: [
        l.title ? /* @__PURE__ */ e("span", { className: "mds-statement-title mds-type-title-card", children: l.title }) : null,
        l.rows.map((u, p) => /* @__PURE__ */ e(od, { row: u }, p))
      ] }) }, m))
    }
  );
}
function od({ row: t }) {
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
        /* @__PURE__ */ e("span", { className: "mds-statement-row-amount mds-type-amount-row", role: "cell", children: t.amount?.unknown ? /* @__PURE__ */ e("span", { className: "mds-statement-unknown mds-type-caption", children: d("manage.unknownBalance") }) : /* @__PURE__ */ e(Y, { value: t.amount?.value ?? 0 }) })
      ]
    }
  );
}
const um = ["income", "loading", "empty"];
export {
  ge as ActionBar,
  no as ActionBarStates,
  Fo as ActivityLog,
  Ro as ActivityLogStates,
  Ol as AgendaList,
  zl as AgendaListStates,
  on as AmountField,
  Wd as AmountFieldStates,
  Ud as AmountKeypad,
  Gd as AmountKeypadStates,
  Rn as AmountVisibilityProvider,
  Lr as AmountVisibilityToggle,
  Fd as AmountVisibilityToggleStates,
  ia as AmountsHiddenIcon,
  ra as AmountsShownIcon,
  Bd as AppointmentIcon,
  Xi as AskAboutThis,
  qc as AskAboutThisStates,
  Lc as AskAnswer,
  Dc as AskAnswerStates,
  ol as AskButton,
  ll as AskButtonStates,
  Vc as AskComputedResult,
  Fc as AskComputedResultStates,
  Ui as AskContextChip,
  Cc as AskContextChipStates,
  Oc as AskLimit,
  zc as AskLimitStates,
  Rc as AskNavResult,
  Ec as AskNavResultStates,
  Tc as AskPanel,
  Hc as AskPanelStates,
  Je as AskSymbolIcon,
  Gi as AskThinking,
  Ic as AskThinkingStates,
  $c as AskUserMessage,
  Zc as AskUserMessageStates,
  kt as BackIcon,
  er as BackspaceIcon,
  dm as BalanceRow,
  om as BalanceRowStates,
  de as Button,
  to as ButtonStates,
  rn as CalendarIcon,
  wt as CameraIcon,
  Wc as ChartBars,
  Uc as ChartBarsStates,
  _c as ChartCard,
  Yc as ChartCardStates,
  tm as ChartCompare,
  nm as ChartCompareStates,
  Hd as ChartIcon,
  Qc as ChartLine,
  Kc as ChartLineStates,
  Gc as ChartRanked,
  Xc as ChartRankedStates,
  Jc as ChartStacked,
  em as ChartStackedStates,
  Rd as Checkbox,
  Ed as CheckboxStates,
  Ve as ClearIcon,
  Nt as ClockIcon,
  xt as CloseIcon,
  Pt as ConfirmSheet,
  wo as ConfirmSheetStates,
  Ri as ContactBar,
  ec as ContactBarStates,
  pl as ContextBar,
  fl as ContextBarStates,
  an as DangerIcon,
  Lo as DataTable,
  Do as DataTableStates,
  io as DatePicker,
  oo as DatePickerStates,
  lo as DateQuickChips,
  co as DateQuickChipsStates,
  Rl as DayTimeline,
  El as DayTimelineStates,
  Hl as DebtCard,
  $l as DebtCardStates,
  Sd as DebtIcon,
  Zl as DebtSummary,
  Il as DebtSummaryStates,
  Sc as DecisionCard,
  Pc as DecisionCardStates,
  Wl as DeliveryRequestCard,
  Ul as DeliveryRequestCardStates,
  wd as DeltaDownIcon,
  Nd as DeltaUpIcon,
  oi as Disclosure,
  Vo as DisclosureStates,
  Pa as DraftIcon,
  Ac as DriverApprovalCard,
  Bc as DriverApprovalCardStates,
  ic as DriverApprovalStatus,
  dc as DriverApprovalStatusStates,
  rc as DriverJobCard,
  sc as DriverJobCardStates,
  ho as DurationPicker,
  po as DurationPickerStates,
  nt as EmptyState,
  fo as EmptyStateStates,
  Ha as EntityApprovedIcon,
  Q as EntityMark,
  bo as EntityMarkStates,
  Za as EntityPendingIcon,
  bi as ErrorState,
  _o as ErrorStatesStates,
  tc as EvidenceSlot,
  nc as EvidenceSlotStates,
  vt as ExpandIcon,
  mt as FieldErrorIcon,
  $d as FileIcon,
  yn as FilterChips,
  Ko as FilterChipsStates,
  Me as ForwardIcon,
  Fa as FundBankIcon,
  Ml as FundCard,
  Cl as FundCardStates,
  Da as FundCashIcon,
  yo as FundPicker,
  No as FundPickerStates,
  Ea as FundWalletIcon,
  cc as Gallery,
  mc as GalleryStates,
  ki as GoogleSignInSlot,
  Go as GoogleSignInSlotStates,
  nl as HeroSurface,
  al as HeroSurfaceStates,
  K as IconButton,
  Jd as IconButtonStates,
  tn as InfoIcon,
  xn as InlineBanner,
  qo as InlineBannerStates,
  lm as InsightCard,
  cm as InsightCardStates,
  Kl as IssueProposalCard,
  Jl as IssueProposalCardStates,
  Wa as JobFailedIcon,
  Vi as JobTrack,
  Ql as JobTrackStates,
  Zo as KeyValueList,
  Io as KeyValueListStates,
  En as LONG_PRESS_MS,
  fd as LayersProvider,
  sm as LedgerRow,
  im as LedgerRowStates,
  Hr as LinkIcon,
  Oo as LinkedObjects,
  zo as LinkedObjectsStates,
  oc as ListingCard,
  lc as ListingCardStates,
  kc as ListingEditor,
  vc as ListingEditorStates,
  xc as ListingStatusBadge,
  yc as ListingStatusBadgeStates,
  Ot as LocationSlot,
  ac as LocationSlotStates,
  Xo as LockedDetails,
  Qo as LockedDetailsStates,
  _e as LockedIcon,
  yr as MapPinIcon,
  Ai as Metric,
  Bi as MetricSmall,
  dl as MetricSmallStates,
  il as MetricStates,
  sn as MicIcon,
  ar as MinusIcon,
  Y as Money,
  Vd as MoneyStates,
  Qr as MonthGrid,
  eo as MonthGridStates,
  pn as MonthSheet,
  nn as MoreIcon,
  hr as MovementInIcon,
  fr as MovementOutIcon,
  Pl as MovementRow,
  Al as MovementRowStates,
  Xd as MovementTypeControl,
  Qd as MovementTypeControlStates,
  Jn as NavDeliveryIcon,
  vd as NavFinanceIcon,
  yd as NavMarketIcon,
  xd as NavOrdersIcon,
  kd as NavTodayIcon,
  Zd as NoteIcon,
  cl as NotificationsButton,
  ml as NotificationsButtonStates,
  na as NotificationsIcon,
  rl as ObjectCard,
  sl as ObjectCardStates,
  Ne as ObjectRow,
  go as ObjectRowStates,
  Wo as ObjectSheet,
  Uo as ObjectSheetStates,
  en as OfflineIcon,
  Ll as OrderCard,
  Dl as OrderCardStates,
  Ad as OrderIcon,
  am as OrderRow,
  rm as OrderRowStates,
  vl as PageHeader,
  xl as PageHeaderStates,
  vo as PartyPicker,
  xo as PartyPickerStates,
  Ld as PauseIcon,
  Ci as PaymentProgress,
  Tl as PaymentProgressStates,
  ss as PeriodSwitcher,
  so as PeriodSwitcherStates,
  gi as PermissionNotice,
  Yo as PermissionNoticeStates,
  gr as PhoneIcon,
  Po as PhotoUploader,
  Ao as PhotoUploaderStates,
  Ye as PlusIcon,
  Ho as PriceTierBuilder,
  $o as PriceTierBuilderStates,
  jd as PriceTierIcon,
  uc as PriceTierTable,
  hc as PriceTierTableStates,
  ul as ProjectSwitcher,
  hl as ProjectSwitcherStates,
  _r as QuantityStepper,
  Kd as QuantityStepperStates,
  Gl as QuoteCard,
  Xl as QuoteCardStates,
  Pd as QuoteIcon,
  Dd as RTL_FLIP_ICONS,
  Od as Radio,
  zd as RadioStates,
  Cd as ReportIcon,
  jc as ReportItem,
  Mc as ReportItemStates,
  bc as ReportSheet,
  gc as ReportSheetStates,
  Jt as RetryIcon,
  Md as ReviewIcon,
  Nc as ReviewQueueItem,
  wc as ReviewQueueItemStates,
  yl as SaveState,
  Nl as SaveStateStates,
  dn as SearchField,
  _d as SearchFieldStates,
  ha as SearchIcon,
  vn as Section,
  Eo as SectionStates,
  tt as SegmentedControl,
  ao as SegmentedControlStates,
  ve as SelectedIcon,
  wr as SendIcon,
  J as Sheet,
  ro as SheetStates,
  H as Skeleton,
  ko as SkeletonStates,
  jo as SlideToConfirm,
  Mo as SlideToConfirmStates,
  Id as SlidersIcon,
  ql as SlotPicker,
  _l as SlotPickerStates,
  mm as Statement,
  um as StatementStates,
  se as StatusBadge,
  So as StatusBadgeStates,
  Li as StatusTrack,
  Yl as StatusTrackStates,
  lr as StopIcon,
  pc as SupplierHeader,
  fc as SupplierHeaderStates,
  re as Surface,
  Co as SurfaceStates,
  gl as TabBar,
  kl as TabBarStates,
  bl as TabBarTab,
  Td as TableIcon,
  Fe as TextArea,
  Yd as TextAreaStates,
  Le as TextField,
  To as TextFieldStates,
  el as Tile,
  tl as TileStates,
  mo as TimePicker,
  uo as TimePickerStates,
  wl as Toast,
  Sl as ToastStates,
  Dr as Toggle,
  qd as ToggleStates,
  Kt as ToneDoneIcon,
  wa as ToneInfoIcon,
  yt as ToneProblemIcon,
  xa as ToneWaitingIcon,
  za as TransferIcon,
  Bl as TransferRow,
  jl as TransferRowStates,
  mr as TrashIcon,
  Gs as VoiceInput,
  Bo as VoiceInputStates,
  Vl as WeekStrip,
  Fl as WeekStripStates,
  Xe as Well,
  Jo as WellStates,
  vr as WhatsappIcon,
  Br as ZoomInIcon,
  Mr as ZoomOutIcon,
  sd as ageWords,
  Cn as ar,
  Mn as arBase,
  Gr as currentPeriod,
  me as dateKey,
  St as daysInMonth,
  ne as epochDays,
  ee as formatDateParts,
  ht as formatDuration,
  ae as formatMoney,
  mn as formatPeriod,
  In as formatTime12,
  fn as formatTimeValue,
  ye as fromEpochDays,
  O as getMoneyTexts,
  De as getToken,
  Xr as isSamePeriod,
  Ur as monthEndOf,
  cn as monthStartOf,
  Er as normalizeAmount,
  et as normalizePeriod,
  zt as offersCountWord,
  hd as overriddenText,
  md as overrideTexts,
  be as parseDateParts,
  We as periodEnd,
  bt as pluralAr,
  Ut as pluralNouns,
  ud as resetTextOverrides,
  Re as startOfToday,
  Mt as stepPeriod,
  d as t,
  Fi as toInternational,
  fe as tokens,
  he as useAmountVisibility,
  pd as useCountUp,
  gd as useOpenSheetCount,
  Qt as usePendingDelay,
  $ as usePress,
  bd as useSheetLayer,
  qn as useVisualViewport,
  ln as weekStartOf
};
