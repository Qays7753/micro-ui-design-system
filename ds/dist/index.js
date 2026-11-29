import { jsx as e, jsxs as u, Fragment as Y } from "react/jsx-runtime";
import { useMemo as Me, useContext as ct, createContext as It, useState as S, useRef as F, useCallback as re, useEffect as Q, useReducer as on, useId as He, useLayoutEffect as Ee, Children as dn } from "react";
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
    "horizontal-card-width": 280,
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
    checkbox: 20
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
function $e(t) {
  let n = he;
  for (const a of t.split("."))
    n = n[a];
  return n;
}
const ln = {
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
  // ---- B5: the review & administration domain (BATCH2-SPECS §6) ----
  "decision.title": { kind: "title", text: "مراجعة العرض" },
  "decision.before": { kind: "title", text: "قبل الاعتماد" },
  "decision.reason": { kind: "badge", text: "سبب الرفض" },
  "decision.reasonOptional": { kind: "help", text: "اختياري مع سبب جاهز" },
  "driver.title": { kind: "title", text: "مراجعة السائق" },
  "report.reasonPrefix": { kind: "screen-reader", text: "السبب: " }
}, cn = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, mn = {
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
}, un = { ...mn, ...ln };
let We = {};
function $i(t) {
  We = { ...t };
}
function Zi() {
  We = {};
}
function Ii(t) {
  return We[t];
}
function o(t, n) {
  let a = We[t] ?? un[t].text;
  if (n)
    for (const [r, s] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(s));
  return a;
}
const Vt = {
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
    unit: o("money.unit"),
    minus: o("money.ariaMinus"),
    dinar: o("money.ariaDinar"),
    fils: o("money.ariaFils"),
    and: o("money.ariaAnd"),
    forYou: o("money.forYou"),
    againstYou: o("money.againstYou"),
    hidden: o("money.ariaHidden"),
    missing: o("money.ariaMissing"),
    hiddenGlyph: o("money.hiddenGlyph"),
    missingGlyph: o("money.missing")
  };
}
const hn = new Intl.PluralRules("ar");
function mt(t, n) {
  switch (hn.select(t)) {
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
const pn = "ص", fn = "م";
function vt(t) {
  return `${t < 10 ? "0" : ""}${t}`;
}
function bn(t) {
  return t instanceof Date ? { h: t.getHours(), m: t.getMinutes() } : t;
}
function gn(t) {
  const { h: n, m: a } = bn(t), r = n < 12 ? pn : fn, s = n % 12 === 0 ? 12 : n % 12;
  return `${vt(s)}:${vt(a)} ${r}`;
}
const Je = "−", kn = "+", je = 3;
function vn(t) {
  const n = String(t).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), l = s.replace(/[^0-9]/g, "") || "0", d = (i + "000").slice(0, je), c = BigInt(l) * 10n ** BigInt(je) + BigInt(d || "0");
  return { negative: a, fils: c };
}
function xn(t) {
  return t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function yn(t) {
  const n = 10n ** BigInt(je), a = t / n, r = t % n;
  return {
    int: xn(a.toString()),
    frac: r === 0n ? "" : `.${r.toString().padStart(je, "0")}`
  };
}
function et(t, n) {
  const a = 10n ** BigInt(je), r = t / a, s = t % a;
  let i = `${r.toString()} ${n.dinar}`;
  return s !== 0n && (i += ` ${n.and}${s.toString()} ${n.fils}`), i;
}
function ne(t, n) {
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
  const { negative: s, fils: i } = vn(t), l = yn(i), d = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", c = d ? "" : n.flow === "in" ? kn : n.flow === "out" ? Je : n.flow === "transfer" ? "" : s ? Je : "", m = `${c}${l.int}${l.frac}`, p = d ? `${d} ${m} ${a.unit}` : `${m} ${a.unit}`;
  let h;
  return d ? h = `${d} ${et(i, a)}` : c === Je ? h = `${a.minus} ${et(i, a)}` : h = et(i, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: c,
    int: l.int,
    frac: l.frac,
    unit: a.unit,
    debtWord: d,
    display: p,
    aria: h
  };
}
const Lt = It({ hidden: !1 });
function Nn({ children: t, hidden: n = !1 }) {
  const a = Me(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ e(Lt.Provider, { value: a, children: t });
}
function me() {
  const { hidden: t } = ct(Lt);
  return { hidden: t, visible: !t };
}
const wn = 500, Sn = $e("motion.press-cancel-px");
function I(t = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = t, [s, i] = S(!1), l = F(null), d = F(null), c = F(!1), m = re(() => {
    d.current !== null && (clearTimeout(d.current), d.current = null);
  }, []), p = re(() => {
    m(), l.current = null, c.current = !1, i(!1);
  }, [m]), h = re(
    (k) => {
      if (!r && !(k.pointerType === "mouse" && k.button !== 0)) {
        if (typeof k.currentTarget.setPointerCapture == "function")
          try {
            k.currentTarget.setPointerCapture(k.pointerId);
          } catch {
          }
        l.current = { x: k.clientX, y: k.clientY }, c.current = !1, i(!0), a && (d.current = setTimeout(() => {
          c.current = !0, a();
        }, wn));
      }
    },
    [r, a]
  ), f = re(
    (k) => {
      if (!s || l.current === null) return;
      const g = k.clientX - l.current.x, v = k.clientY - l.current.y;
      Math.hypot(g, v) > Sn && p();
    },
    [s, p]
  ), b = re(
    (k) => {
      if (!s) return;
      const g = c.current;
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
const An = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : Ft(window.visualViewport);
function Ft(t) {
  const n = t.height, a = t.offsetTop, r = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: t.scale, keyboardHeight: r };
}
function Pn() {
  const [t, n] = S(An);
  return Q(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(Ft(a));
    return r(), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), t;
}
function Dt(t) {
  const [n, a] = S(!1);
  return Q(() => {
    if (!t) return;
    const r = window.setTimeout(() => a(!0), he.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [t]), t && n;
}
function Bn(t) {
  return 1 - Math.pow(1 - t, 3);
}
function Mn() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Vi(t, n, a) {
  const [r, s] = S(() => a ? t : n), i = F(0), l = Mn();
  return Q(() => {
    if (l || !a || t === n) {
      const h = requestAnimationFrame(() => s(n));
      return () => cancelAnimationFrame(h);
    }
    const c = performance.now(), m = he.motion.count.ms, p = (h) => {
      const f = Math.min(1, (h - c) / m);
      s(t + (n - t) * Bn(f)), f < 1 && (i.current = requestAnimationFrame(p));
    };
    return i.current = requestAnimationFrame(p), () => cancelAnimationFrame(i.current);
  }, [a, t, n, l]), Q(() => () => cancelAnimationFrame(i.current), []), a && !l && t !== n && r !== n ? r : n;
}
const ut = It({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function jn(t, n) {
  switch (n.type) {
    case "register":
      return t.includes(n.id) ? t : [...t, n.id];
    case "unregister":
      return t.includes(n.id) ? t.filter((a) => a !== n.id) : t;
    default:
      return t;
  }
}
function Li({ children: t }) {
  const [n, a] = on(jn, []), r = re((l) => a({ type: "register", id: l }), []), s = re((l) => a({ type: "unregister", id: l }), []), i = Me(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: s }),
    [n, r, s]
  );
  return /* @__PURE__ */ e(ut.Provider, { value: i, children: t });
}
function Fi() {
  const { sheetIds: t, registerSheet: n, unregisterSheet: a } = ct(ut), r = He();
  Ee(() => (n(r), () => a(r)), [r, n, a]);
  const s = t.indexOf(r) + 1 || t.length + 1, i = Math.min(s, 2), l = s === t.length;
  return {
    level: i,
    overLimit: s > 2,
    sheetZ: i === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: i === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: l
  };
}
function Di() {
  const { sheetIds: t } = ct(ut);
  return t.length;
}
const Cn = /* @__PURE__ */ u("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ e("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ e("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ e("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ e("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function Ge({ size: t = 28, className: n, ...a }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: Cn
    }
  );
}
const Tn = {
  regular: /* @__PURE__ */ e("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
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
      children: Tn[n]
    }
  );
}
const Hn = {
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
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
      children: Hn[n]
    }
  );
}
const $n = {
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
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
      children: $n[n]
    }
  );
}
const Zn = {
  regular: /* @__PURE__ */ e("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function In({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: Zn[n]
    }
  );
}
const Vn = {
  regular: /* @__PURE__ */ e("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ e("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Vn[n]
    }
  );
}
const Ln = {
  regular: /* @__PURE__ */ e("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function Fn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ln[n]
    }
  );
}
const Dn = {
  regular: /* @__PURE__ */ e("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Rn({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Dn[n]
    }
  );
}
const En = {
  regular: /* @__PURE__ */ e("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function On({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: En[n]
    }
  );
}
const zn = {
  regular: /* @__PURE__ */ e("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: zn[n]
    }
  );
}
const _n = {
  bold: /* @__PURE__ */ e("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Qe({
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
      children: _n[n]
    }
  );
}
const Yn = {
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
      children: Yn[n]
    }
  );
}
const Un = {
  regular: /* @__PURE__ */ e("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function ht({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Un[n]
    }
  );
}
const Wn = {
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
      children: Wn[n]
    }
  );
}
const Gn = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function Qn({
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
      children: Gn[n]
    }
  );
}
const Xn = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Ze({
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
      children: Xn[n]
    }
  );
}
const Kn = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Jn({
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
      children: Kn[n]
    }
  );
}
const ea = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function qi({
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
      children: ea[n]
    }
  );
}
const ta = {
  bold: /* @__PURE__ */ e("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function _i({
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
      children: ta[n]
    }
  );
}
const na = {
  bold: /* @__PURE__ */ e("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Et({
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
      children: na[n]
    }
  );
}
const aa = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function ra({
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
      children: aa[n]
    }
  );
}
const sa = {
  bold: /* @__PURE__ */ e("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function pt({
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
      children: sa[n]
    }
  );
}
const ia = {
  bold: /* @__PURE__ */ e("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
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
      children: ia[n]
    }
  );
}
const da = {
  bold: /* @__PURE__ */ e("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function la({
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
      children: da[n]
    }
  );
}
const ca = {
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
      children: ca[n]
    }
  );
}
const ua = {
  regular: /* @__PURE__ */ e("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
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
  regular: /* @__PURE__ */ e("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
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
      children: pa[n]
    }
  );
}
const ba = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function Ot({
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
      children: ba[n]
    }
  );
}
const ga = {
  regular: /* @__PURE__ */ e("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function zt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  fill: /* @__PURE__ */ e("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function va({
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
      children: ka[n]
    }
  );
}
const xa = {
  fill: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function ya({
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
      children: xa[n]
    }
  );
}
const Na = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function qt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const wa = {
  regular: /* @__PURE__ */ e("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function Sa({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: t,
      height: t,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: wa[n]
    }
  );
}
const Aa = {
  regular: /* @__PURE__ */ e("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function Pa({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function Ma({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function Ca({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: ja[n]
    }
  );
}
const Ta = {
  regular: /* @__PURE__ */ e("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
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
      children: Ta[n]
    }
  );
}
const Ha = {
  regular: /* @__PURE__ */ e("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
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
      children: Ha[n]
    }
  );
}
const $a = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Za({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function Wi({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Va = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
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
      children: Va[n]
    }
  );
}
const La = {
  regular: /* @__PURE__ */ e("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: La[n]
    }
  );
}
const Fa = {
  regular: /* @__PURE__ */ e("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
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
      children: Fa[n]
    }
  );
}
const Da = {
  regular: /* @__PURE__ */ e("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Da[n]
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ e("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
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
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function Oe({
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
      children: Oa[n]
    }
  );
}
const za = {
  regular: /* @__PURE__ */ e("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function qa({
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
      children: za[n]
    }
  );
}
const _a = {
  regular: /* @__PURE__ */ e("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function _t({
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
      children: _a[n]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ e("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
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
      children: Ya[n]
    }
  );
}
const Ua = {
  regular: /* @__PURE__ */ e("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Yt({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Wa = {
  regular: /* @__PURE__ */ e("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Ut({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const Ga = {
  regular: /* @__PURE__ */ e("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function Qa({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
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
const Ja = {
  regular: /* @__PURE__ */ e("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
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
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Ja[n]
    }
  );
}
const tr = {
  regular: /* @__PURE__ */ e("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function nr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
const ar = {
  regular: /* @__PURE__ */ e("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function rr({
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
      children: ar[n]
    }
  );
}
const sr = {
  regular: /* @__PURE__ */ e("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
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
const or = {
  regular: /* @__PURE__ */ e("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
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
      children: or[n]
    }
  );
}
const lr = {
  regular: /* @__PURE__ */ e("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function cr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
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
      children: lr[n]
    }
  );
}
const mr = {
  regular: /* @__PURE__ */ e("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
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
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: mr[n]
    }
  );
}
const ur = {
  regular: /* @__PURE__ */ e("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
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
      children: ur[n]
    }
  );
}
const hr = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function pr({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
const fr = {
  regular: /* @__PURE__ */ e("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function br({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function to({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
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
      children: kr[n]
    }
  );
}
const vr = {
  regular: /* @__PURE__ */ e("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function ao({
  size: t = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ e(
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
  regular: /* @__PURE__ */ e("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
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
      children: xr[n]
    }
  );
}
const yr = {
  bold: /* @__PURE__ */ e("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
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
      children: yr[n]
    }
  );
}
const io = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function X({
  value: t,
  flow: n,
  debt: a,
  size: r = "md",
  state: s = "idle",
  disabled: i = !1,
  className: l,
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const { hidden: h } = me(), f = h && t !== null && t !== void 0, b = ne(t, { flow: n, debt: a, hidden: f, texts: O() }), k = ["mds-money", `mds-money--${r}`, r === "lg" ? "mds-number-lg" : "", i ? "mds-money--disabled" : "", l].filter(Boolean).join(" ");
  return s === "loading" ? /* @__PURE__ */ e("span", { ref: m, id: d, style: c, className: k, "aria-busy": "true", ...p, children: /* @__PURE__ */ e("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ u("span", { ref: m, id: d, style: c, className: k, ...p, children: [
    /* @__PURE__ */ u("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      b.debtWord ? /* @__PURE__ */ e("span", { className: "mds-money-debt", children: b.debtWord }) : null,
      b.missing ? /* @__PURE__ */ e("span", { className: "mds-money-missing", children: O().missingGlyph }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ e("bdi", { className: "mds-money-value", dir: "ltr", children: b.hidden ? O().hiddenGlyph : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ u("span", { className: "mds-money-integer", children: [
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
const oo = [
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
function Nr({
  onChange: t,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const { hidden: c, visible: m } = me(), p = c ? On : Rn, h = o(c ? "button.showAmounts" : "button.hideAmounts"), f = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: l,
      id: s,
      style: i,
      ...d,
      type: "button",
      className: f,
      "aria-label": h,
      disabled: n,
      onClick: () => t?.(!m),
      children: /* @__PURE__ */ e(p, { size: 24 })
    }
  );
}
const lo = [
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
  id: d,
  style: c,
  ref: m,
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
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("label", { ref: m, id: d, style: c, className: f, ...h, children: [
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
    /* @__PURE__ */ u("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-checkbox-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    i === "error" ? /* @__PURE__ */ e("span", { className: "mds-checkbox-error mds-type-caption", children: o("checkbox.tickThis") }) : null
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
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const h = He(), f = [
    "mds-radio",
    s ? "mds-radio--disabled" : "",
    i === "error" ? "mds-radio--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: m, id: d, style: c, className: f, ...p, children: [
    /* @__PURE__ */ e("span", { className: "mds-radio-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": t, children: n.map((b) => {
      const k = b.value === a;
      return /* @__PURE__ */ u("label", { className: "mds-control-row mds-radio-row", children: [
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
        /* @__PURE__ */ u("span", { className: "mds-radio-text mds-control-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-radio-row-label mds-type-body", children: b.label }),
          b.caption ? /* @__PURE__ */ e("span", { className: "mds-radio-caption mds-type-caption", children: b.caption }) : null
        ] })
      ] }, b.value);
    }) }),
    i === "error" ? /* @__PURE__ */ e("span", { className: "mds-radio-error mds-type-caption", children: o("radio.choose").replace("{label}", t) }) : null
  ] });
}
const ho = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function wr({
  label: t,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    s ? "mds-toggle--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("label", { ref: c, id: l, style: d, className: p, ...m, children: [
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
    /* @__PURE__ */ u("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ e("span", { className: "mds-toggle-label mds-type-body", children: t }),
      n ? /* @__PURE__ */ e("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ e("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ e("span", { className: "mds-toggle-track", children: /* @__PURE__ */ e("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ e(ve, { size: 14 }) }) }) })
  ] });
}
const po = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function Sr({
  label: t,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = a.length > 0, h = [
    "mds-search-field",
    s ? "mds-search-field--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: c, id: l, style: d, className: h, ...m, children: [
    /* @__PURE__ */ e(Qn, { size: 20 }),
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
      Ar,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function Ar({ onClear: t }) {
  const { isPressed: n, pressProps: a } = I({ onPress: t });
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": o("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ e(Ze, { size: 20 })
    }
  );
}
const fo = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function Ie({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: l = !1,
  optional: d = !1,
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const b = He(), k = Me(() => `${b}-error`, [b]), g = [
    "mds-field",
    "mds-text-area",
    i === "error" ? "mds-text-area--error" : "",
    l ? "mds-text-area--disabled mds-field--disabled" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { id: m, style: p, className: g, ...f, children: [
    /* @__PURE__ */ u("label", { className: "mds-text-area-label mds-type-label", htmlFor: m ?? b, children: [
      t,
      d ? /* @__PURE__ */ e("span", { className: "mds-text-area-optional mds-type-caption", children: o("field.optional") }) : null
    ] }),
    /* @__PURE__ */ e(
      "textarea",
      {
        ref: h,
        id: m ?? b,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: l,
        placeholder: s,
        "aria-multiline": "true",
        "aria-invalid": i === "error" || void 0,
        "aria-describedby": i === "error" ? k : void 0,
        enterKeyHint: "enter",
        onChange: (v) => r?.(v.target.value),
        onInput: (v) => {
          const x = v.currentTarget;
          x.style.height = "auto", x.style.height = `${x.scrollHeight}px`;
        }
      }
    ),
    i === "error" ? /* @__PURE__ */ u("span", { id: k, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ e(Jn, { size: 16 }),
      /* @__PURE__ */ e("span", { children: n })
    ] }) : n ? /* @__PURE__ */ e("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ e("span", { children: n }) }) : null
  ] });
}
const bo = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], xt = 1632, Pr = 1641, Br = 1643;
function Mr(t) {
  let n = "", a = !1;
  for (const s of t) {
    const i = s.codePointAt(0);
    if (i >= xt && i <= Pr) {
      const l = String(i - xt);
      n = r(n, l);
      continue;
    }
    if (s >= "0" && s <= "9") {
      n = r(n, s);
      continue;
    }
    if ((i === Br || s === "." || s === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(s, i) {
    return s.includes(".") && s.length - s.indexOf(".") - 1 >= 3 || s === "0" && i === "0" ? s : s === "0" ? i : s + i;
  }
}
function Wt({
  label: t,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  draft: l = !1,
  className: d,
  id: c,
  style: m,
  ref: p,
  useSystemKeyboard: h = !0,
  ...f
}) {
  const [b, k] = S(!1), g = [
    "mds-amount-field",
    s ? "mds-amount-field--disabled" : "",
    i === "error" ? "mds-amount-field--error" : "",
    l ? "mds-amount-field--draft" : "",
    d
  ].filter(Boolean).join(" "), v = b || a === "" ? a : ne(a, { texts: O() }).int + (a.includes(".") ? ne(a, { texts: O() }).frac : "");
  return /* @__PURE__ */ u("div", { id: c, style: m, className: g, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-amount-field-label mds-type-label", children: t }),
    /* @__PURE__ */ u("div", { className: "mds-amount-field-box", children: [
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
          onChange: (x) => r?.(Mr(x.target.value))
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-amount-field-unit", children: O().unit })
    ] }),
    i === "error" && n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ e("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const go = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], ie = {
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
function oe({ value: t, label: n, style: a, disabled: r, onPress: s }) {
  const { isPressed: i, pressProps: l } = I({ onPress: s, disabled: r }), d = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    i ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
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
function jr({ style: t, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: s, pressProps: i } = I({ onPress: a, onLongPress: r, disabled: n }), l = [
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
      "aria-label": o("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...i,
      children: /* @__PURE__ */ e(Ea, { size: 24 })
    }
  );
}
function ko({
  value: t = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const m = t.includes("."), p = m ? (t.split(".")[1] ?? "").length : 0, h = m && p >= 3, f = ["mds-keypad", r ? "mds-keypad--disabled" : "", s].filter(Boolean).join(" "), b = (k) => r || k === "." && m || k !== "." && h;
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: i,
      style: l,
      className: f,
      dir: "ltr",
      role: "group",
      "aria-label": o("keypad.srGroup"),
      "data-value": t,
      ...c,
      children: [
        /* @__PURE__ */ e(oe, { value: "1", label: ie[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: b("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ e(oe, { value: "2", label: ie[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: b("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ e(oe, { value: "3", label: ie[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: b("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ e(
          jr,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ e(oe, { value: "4", label: ie[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: b("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ e(oe, { value: "5", label: ie[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: b("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ e(oe, { value: "6", label: ie[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: b("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ e(oe, { value: "7", label: ie[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: b("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ e(oe, { value: "8", label: ie[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: b("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ e(oe, { value: "9", label: ie[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: b("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ e(oe, { value: ".", label: ie["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: b("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ e(oe, { value: "0", label: ie[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: b("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ e(oe, { value: "000", label: ie["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: b("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const vo = [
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
function xo({
  value: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const m = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    s
  ].filter(Boolean).join(" "), p = (h, f) => {
    const b = h === void 0 ? -1 : xe.findIndex((k) => k.value === h);
    return xe[(b + f + xe.length) % xe.length] ?? xe[0];
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: i,
      style: l,
      className: m,
      role: "radiogroup",
      "aria-label": o("movementType.srGroup"),
      "data-value": t ?? "",
      ...c,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-segmented", children: xe.map((h) => /* @__PURE__ */ e(
          Cr,
          {
            segment: h,
            selected: h.value === t,
            disabled: a,
            onChange: n,
            walk: p
          },
          h.value
        )) }),
        r === "error" ? /* @__PURE__ */ e("span", { className: "mds-movement-type-error mds-type-caption", children: o("movementType.choose") }) : null
      ]
    }
  );
}
function Cr({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r,
  walk: s
}) {
  const { isPressed: i, pressProps: l } = I({ onPress: () => r?.(t.value), disabled: a }), d = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": o(t.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (c) => {
        const m = c.key === "ArrowLeft" || c.key === "ArrowDown" ? 1 : c.key === "ArrowRight" || c.key === "ArrowUp" ? -1 : 0;
        if (m === 0) return;
        c.preventDefault();
        const p = s(t.value, m);
        r?.(p.value);
        const h = c.currentTarget.parentElement;
        (h ? Array.from(h.querySelectorAll('[role="radio"]')) : [])[xe.findIndex((b) => b.value === p.value)]?.focus();
      },
      ...l,
      children: /* @__PURE__ */ e("span", { className: "mds-segmented-segment-label", children: o(t.word) })
    }
  );
}
const yo = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], Tr = $e("motion.response-max-ms");
function Hr({
  label: t,
  value: n,
  onChange: a,
  min: r = 0,
  max: s,
  step: i = 1,
  disabled: l = !1,
  className: d,
  id: c,
  style: m,
  ref: p,
  ...h
}) {
  const f = n ?? r, b = l || f <= r, k = l || s !== void 0 && f >= s, [g, v] = S(null), x = g ?? String(f), y = F(null), N = F(() => {
  }), A = F(n), B = re(() => {
    y.current !== null && (clearInterval(y.current), y.current = null);
  }, []), w = re(
    (T) => {
      v(null);
      const j = (A.current ?? r) + T * i;
      j < r || s !== void 0 && j > s || a?.(j);
    },
    [r, s, i, a]
  );
  Q(() => {
    N.current = w, A.current = n;
  });
  const M = re((T) => {
    B(), N.current(T), y.current = setInterval(() => N.current(T), Tr);
  }, [B]);
  Q(() => B, [B]);
  const P = ["mds-quantity-stepper", l ? "mds-quantity-stepper--disabled" : "", d].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: m,
      className: P,
      dir: "ltr",
      role: "group",
      "aria-label": t,
      "data-value": f,
      ...h,
      children: [
        /* @__PURE__ */ e(
          yt,
          {
            icon: /* @__PURE__ */ e(qa, { size: 20 }),
            name: o("quantity.decrease"),
            disabled: b,
            step: () => w(-1),
            startRepeat: () => M(-1),
            stopRepeat: B
          }
        ),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            className: "mds-quantity-stepper-input mds-type-amount-row",
            inputMode: "numeric",
            "aria-label": t,
            value: x,
            disabled: l,
            onFocus: () => v(String(f)),
            onChange: (T) => {
              const j = T.currentTarget.value;
              v(j);
              const C = Number.parseInt(j, 10);
              Number.isFinite(C) && C >= r && (s === void 0 || C <= s) && a?.(C);
            },
            onBlur: () => {
              const T = Number.parseInt(g ?? "", 10), j = Number.isFinite(T) ? Math.min(Math.max(T, r), s ?? Number.MAX_SAFE_INTEGER) : f, C = Math.round(j / i) * i, Z = Math.min(Math.max(C, r), s ?? Number.MAX_SAFE_INTEGER);
              Z !== f && a?.(Z), v(null);
            }
          }
        ),
        /* @__PURE__ */ e(
          yt,
          {
            icon: /* @__PURE__ */ e(Oe, { size: 20 }),
            name: o("quantity.increase"),
            disabled: k,
            step: () => w(1),
            startRepeat: () => M(1),
            stopRepeat: B
          }
        )
      ]
    }
  );
}
function yt({
  icon: t,
  name: n,
  disabled: a,
  step: r,
  startRepeat: s,
  stopRepeat: i
}) {
  const { isPressed: l, pressProps: d } = I({
    onPress: r,
    onLongPress: s,
    disabled: a
  }), c = [
    "mds-quantity-stepper-button",
    l ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      className: c,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (m) => {
        (m.key === " " || m.key === "Enter") && !m.repeat && (m.preventDefault(), s());
      },
      onKeyUp: (m) => {
        (m.key === " " || m.key === "Enter") && i();
      },
      ...d,
      onPointerUp: (m) => {
        i(), d.onPointerUp(m);
      },
      onPointerCancel: (m) => {
        i(), d.onPointerCancel(m);
      },
      children: t
    }
  );
}
const No = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], $r = {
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
function pe(t) {
  if (!t) return;
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)) && !(r < 1 || r > 12 || a < 1 || a > bt(s, r)))
    return { year: s, month: r, day: a };
}
function bt(t, n) {
  return new Date(Date.UTC(t, n, 0)).getUTCDate();
}
function K(t) {
  return `${Ce(t.day)}/${Ce(t.month)}/${t.year}`;
}
function te(t) {
  return Math.floor(Date.UTC(t.year, t.month - 1, t.day) / 864e5);
}
function ye(t) {
  const n = new Date(t * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function le(t) {
  const n = pe(t);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function Ce(t) {
  return t < 10 ? `0${t}` : String(t);
}
function Zr(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function Gt(t, n) {
  const a = (Zr(t) - n + 7) % 7;
  return ye(te(t) - a);
}
function Qt(t) {
  return { year: t.year, month: t.month, day: 1 };
}
function Ir(t) {
  return { year: t.year, month: t.month, day: bt(t.year, t.month) };
}
function Xe(t, n) {
  const a = pe(t.start);
  if (!a) return t;
  if (t.size === "week")
    return { ...t, start: K(Gt(a, n)) };
  if (t.size === "month")
    return { ...t, start: K(Qt(a)) };
  if (t.size === "custom") {
    const r = pe(t.end ?? t.start) ?? a, [s, i] = te(a) <= te(r) ? [a, r] : [r, a];
    return { size: "custom", start: K(s), end: K(i) };
  }
  return { ...t, start: K(a) };
}
function ze(t) {
  const n = pe(t.start);
  return n ? t.size === "day" ? n : t.size === "week" ? ye(te(n) + 6) : t.size === "month" ? Ir(n) : pe(t.end ?? t.start) ?? n : Ve();
}
function Nt(t, n, a) {
  const r = Xe(t, n), s = pe(r.start);
  if (!s) return r;
  if (r.size === "month") {
    const i = s.month + a, l = i < 1 ? { year: s.year - 1, month: 12, day: 1 } : i > 12 ? { year: s.year + 1, month: 1, day: 1 } : { year: s.year, month: i, day: 1 };
    return { size: "month", start: K(l) };
  }
  if (r.size === "week")
    return { size: "week", start: K(ye(te(s) + a * 7)) };
  if (r.size === "custom") {
    const i = te(ze(r)) - te(s) + 1, l = a * i;
    return {
      size: "custom",
      start: K(ye(te(s) + l)),
      end: K(ye(te(ze(r)) + l))
    };
  }
  return { size: "day", start: K(ye(te(s) + a)) };
}
function Vr(t, n, a) {
  return t === "month" ? { size: "month", start: K(Qt(a)) } : t === "week" ? { size: "week", start: K(Gt(a, n)) } : { size: "day", start: K(a) };
}
function Lr(t, n) {
  return le(t.start) === le(n.start) && t.size === n.size;
}
function Ve() {
  const t = /* @__PURE__ */ new Date();
  return { year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() };
}
function qe(t) {
  return o($r[t]);
}
function _e(t) {
  return `${t.day} ${qe(t.month)}`;
}
function Xt(t, n, a = Ve()) {
  const r = Xe(t, n), s = pe(r.start);
  if (!s) return { text: "", spoken: "" };
  const i = ze(r);
  return r.size === "month" ? {
    text: `${Ce(s.month)}/${s.year}`,
    spoken: `${qe(s.month)} ${s.year}`
  } : r.size === "week" ? {
    text: `${wt(s)} – ${wt(i)}`,
    spoken: `${_e(s)} ${o("period.spokenTo")} ${St(i, s)}`
  } : r.size === "custom" ? {
    text: `${K(s)} – ${K(i)}`,
    spoken: `${_e(s)} ${o("period.spokenTo")} ${St(i, s)}`
  } : {
    text: te(s) === te(a) ? o("dateWord.today") : K(s),
    spoken: `${s.day} ${qe(s.month)} ${s.year}`
  };
}
function wt(t) {
  return `${Ce(t.day)}/${Ce(t.month)}`;
}
function St(t, n) {
  return t.year !== n.year ? `${_e(t)} ${t.year} ${n.year}` : t.month !== n.month ? `${_e(t)} ${t.year}` : `${t.day} ${qe(t.month)} ${t.year}`;
}
function J({
  label: t,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: s = "regular",
  className: i,
  id: l,
  style: d,
  ref: c,
  children: m,
  ...p
}) {
  const { isPressed: h, pressProps: f } = I({ onPress: n, onLongPress: a, disabled: r }), b = [
    "mds-icon-button",
    s === "large" ? "mds-icon-button--large" : "",
    h ? "mds-icon-button--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "button",
    {
      ref: c,
      id: l,
      style: d,
      ...p,
      ...f,
      type: "button",
      className: b,
      "aria-label": t,
      disabled: r,
      children: m
    }
  );
}
const wo = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
], ot = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Kt = {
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
function Fr({
  month: t,
  value: n,
  items: a,
  min: r,
  max: s,
  weekStart: i = 0,
  mode: l = "single",
  onChange: d,
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const b = Ve(), k = Me(() => {
    const w = t.split("/");
    if (w.length === 2) {
      const M = Number.parseInt(w[1], 10), P = Number.parseInt(w[0], 10);
      if (Number.isFinite(M) && Number.isFinite(P) && P >= 1 && P <= 12)
        return { year: M, month: P };
    }
    return { year: b.year, month: b.month };
  }, [t, b.year, b.month]), g = Me(
    () => Rr(k.year, k.month, i),
    [k.year, k.month, i]
  ), v = l === "single" && typeof n == "string" ? n : void 0, x = l === "range" && n !== void 0 && typeof n != "string" ? n : void 0, y = g.flat().find((w) => w !== null)?.date, N = ["mds-month-grid", `mds-month-grid--${l}`, c].filter(Boolean).join(" "), A = o("month.srGrid", { month: o(Kt[k.month]), year: k.year }), B = (w) => {
    if (l === "single") {
      d?.(w.date);
      return;
    }
    if (l === "range") {
      if (x === void 0 || x.start === void 0 || x.end !== void 0) {
        d?.({ start: w.date });
        return;
      }
      if (le(w.date) <= le(x.start)) {
        d?.({ start: w.date });
        return;
      }
      d?.({ start: x.start, end: w.date });
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: h,
      id: m,
      style: p,
      className: N,
      role: "grid",
      "aria-label": A,
      "data-month": `${String(k.month).padStart(2, "0")}/${k.year}`,
      onKeyDown: l === "view" ? void 0 : (w) => zr(w),
      ...f,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-month-days", role: "row", children: ot.map((w, M) => /* @__PURE__ */ e("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: o(ot[(M + i) % 7]) }, M)) }),
        g.map((w, M) => /* @__PURE__ */ e("div", { className: "mds-month-week", role: "row", children: w.map((P, T) => {
          if (!P)
            return /* @__PURE__ */ e("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, T);
          const j = P.date === y;
          return /* @__PURE__ */ e(
            Dr,
            {
              day: P,
              selected: v === P.date,
              rangeStart: x?.start === P.date,
              rangeEnd: x?.end === P.date,
              inRange: x?.start !== void 0 && x?.end !== void 0 && le(x.start) <= le(P.date) && le(P.date) <= le(x.end),
              count: a?.[P.date] ?? 0,
              disabled: r !== void 0 && le(P.date) < le(r) || s !== void 0 && le(P.date) > le(s),
              focusable: j,
              mode: l,
              isToday: te(P) === te(b),
              onPick: B
            },
            P.date
          );
        }) }, M))
      ]
    }
  );
}
function Dr({
  day: t,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: s,
  count: i,
  disabled: l,
  focusable: d,
  mode: c,
  isToday: m,
  onPick: p
}) {
  const h = c !== "view" && !l, { isPressed: f, pressProps: b } = I({
    onPress: () => p(t),
    disabled: !h
  }), k = Er(t, m, i), g = [
    "mds-month-cell-button",
    n || a || r ? "mds-month-cell-button--selected" : "",
    s ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    m ? "mds-month-cell-button--today" : "",
    f ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), v = /* @__PURE__ */ u("span", { className: i >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    i >= 1 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
    i >= 2 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null,
    i >= 3 ? /* @__PURE__ */ e("span", { className: "mds-month-dot" }) : null
  ] }), x = /* @__PURE__ */ e("span", { className: "mds-month-mark", children: /* @__PURE__ */ e("span", { className: "mds-month-mark-number mds-type-body", children: t.day }) });
  return /* @__PURE__ */ e("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || s ? !0 : void 0, children: c === "view" ? /* @__PURE__ */ u("span", { className: "mds-month-cell-static", "data-day": t.date, children: [
    x,
    v
  ] }) : /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: g,
      "aria-label": k,
      disabled: l,
      tabIndex: d ? 0 : -1,
      "data-day": t.date,
      ...h ? b : {},
      children: [
        x,
        v
      ]
    }
  ) });
}
function Rr(t, n, a) {
  const r = bt(t, n), s = (new Date(Date.UTC(t, n - 1, 1)).getUTCDay() - a + 7) % 7, i = [];
  for (let d = 0; d < s; d += 1) i.push(null);
  for (let d = 1; d <= r; d += 1)
    i.push({ year: t, month: n, day: d, date: K({ year: t, month: n, day: d }) });
  for (; i.length % 7 !== 0; ) i.push(null);
  const l = [];
  for (let d = 0; d < i.length; d += 7) l.push(i.slice(d, d + 7));
  return l;
}
function Er(t, n, a) {
  let r = o("month.srCell", {
    day: t.day,
    month: o(Kt[t.month]),
    weekday: o(ot[Or(t)])
  });
  return n && (r = o("month.srCellToday", { name: r, today: o("dateWord.today") })), a > 0 && (r = o("month.srCellCount", { name: r, counted: mt(a, Vt.dayItems) })), r;
}
function Or(t) {
  return new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay();
}
function zr(t) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(t.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = qr(n.dataset.day);
  if (!a) return;
  t.preventDefault();
  const r = t.key === "ArrowRight" ? -1 : t.key === "ArrowLeft" ? 1 : t.key === "ArrowUp" ? -7 : 7, s = K(ye(te(a) + r)), i = t.currentTarget.querySelector(`button[data-day="${s}"]`);
  i && !i.disabled && i.focus();
}
function qr(t) {
  const n = t.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)))
    return { year: s, month: r, day: a };
}
const So = [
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
function be({
  variant: t = "primary",
  mode: n = "surface",
  size: a = "md",
  loading: r = !1,
  leading: s,
  trailing: i,
  onPress: l,
  onLongPress: d,
  disabled: c = !1,
  className: m,
  id: p,
  style: h,
  ref: f,
  children: b,
  ...k
}) {
  const { isPressed: g, pressProps: v } = I({
    onPress: l,
    onLongPress: d,
    disabled: c || r
  }), x = Dt(r), y = [
    "mds-button",
    `mds-button--${t}`,
    `mds-button--${a}`,
    n === "canvas" ? "mds-button--on-canvas" : "",
    g ? "mds-button--pressed" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: f,
      id: p,
      style: h,
      ...k,
      ...v,
      type: "button",
      className: y,
      disabled: c,
      "aria-busy": r || void 0,
      children: [
        x ? /* @__PURE__ */ e("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : s ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: s }) : null,
        /* @__PURE__ */ e("span", { className: "mds-button-label", children: b }),
        i ? /* @__PURE__ */ e("span", { className: "mds-button-icon", children: i }) : null
      ]
    }
  );
}
const Ao = [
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
function fe({
  label: t,
  onPress: n,
  loading: a = !1,
  disabled: r = !1,
  describedBy: s,
  caption: i,
  onRetry: l,
  leading: d = !0,
  trailing: c,
  className: m,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const k = Pn(), g = k.keyboardHeight > 0 ? {
    bottom: `calc(${k.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, v = ["mds-action-bar", d ? "mds-action-bar--more" : "", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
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
        i ? /* @__PURE__ */ e(be, { variant: "text", onPress: l, className: "mds-action-bar-secondary", children: i }) : null,
        /* @__PURE__ */ e(
          be,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            disabled: r,
            "aria-describedby": s,
            leading: c,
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
  style: d,
  ref: c,
  ...m
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      className: ["mds-segmented", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...m,
      children: t.map((p) => /* @__PURE__ */ e(
        _r,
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
function _r({
  segment: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = I({ onPress: () => r(t.value), disabled: a }), l = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    s ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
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
], tt = /* @__PURE__ */ new Set();
function ae({
  label: t,
  variant: n = "detail",
  children: a,
  headerActions: r,
  onDismiss: s,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = F(null), [h, f] = S(0), [b, k] = S(!1), [g, v] = S(!1), x = F(0), y = F(0), N = F(0), A = F(null), B = F(s);
  Q(() => {
    B.current = s;
  }, [s]);
  const w = re(() => {
    A.current?.focus?.(), B.current();
  }, []), [M] = S(() => /* @__PURE__ */ Symbol("sheet")), [P] = S(() => (tt.add(M), tt.size >= 2 ? 2 : 1));
  Q(
    () => () => {
      tt.delete(M);
    },
    [M]
  );
  const T = () => {
    const V = p.current?.querySelector(".mds-sheet-panel");
    return V ? V.getBoundingClientRect().height * 0.3 : 0;
  }, j = re(() => {
    if (g) return;
    A.current = document.activeElement ?? null, v(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (U) => setTimeout(() => U(performance.now()), 0))(() => {
      const U = p.current?.querySelector(".mds-sheet-panel");
      if (!U) {
        w();
        return;
      }
      const L = getComputedStyle(U).transitionDuration, D = L && L !== "0s" && L !== "";
      if (U.style.transform = "translateY(100%)", !D) {
        w();
        return;
      }
      const _ = ($) => {
        $.propertyName === "transform" && (U.removeEventListener("transitionend", _), w());
      };
      U.addEventListener("transitionend", _);
    });
  }, [g, w]), C = (V) => {
    if (!b) return;
    const U = performance.now(), L = U - N.current;
    L > 0 && (x.current = (V.clientY - y.current) / L), y.current = V.clientY, N.current = U, f(Math.max(0, V.clientY - Z.current));
  }, Z = F(0), R = (V) => {
    const U = V.target, L = p.current?.querySelector(".mds-sheet-body");
    if (!(L?.contains(U) && L && L.scrollTop > 0)) {
      if (g) {
        const _ = p.current?.querySelector(".mds-sheet-panel");
        _ && (_.style.transform = h ? `translateY(${h}px)` : ""), v(!1);
      }
      x.current = 0, y.current = V.clientY, N.current = performance.now(), k(!0), V.currentTarget.setPointerCapture?.(V.pointerId);
    }
  }, q = () => {
    if (!b) return;
    k(!1);
    const V = h > T(), U = x.current > 0.6;
    V || U ? j() : f(0);
  };
  Q(() => {
    const V = (U) => {
      U.key === "Escape" && j();
    };
    return window.addEventListener("keydown", V), () => window.removeEventListener("keydown", V);
  }, [j]);
  const G = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    P === 2 ? "mds-sheet--stacked" : "",
    b ? "mds-sheet--dragging" : "",
    g ? "mds-sheet--closing" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: (V) => {
        p.current = V, typeof c == "function" ? c(V) : c && (c.current = V);
      },
      id: l,
      style: d,
      className: G,
      "data-ds-sheet-level": String(P),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t,
      ...m,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-sheet-scrim",
            onClick: () => j(),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ u(
          "div",
          {
            className: "mds-sheet-panel",
            style: h ? { transform: `translateY(${h}px)` } : void 0,
            children: [
              /* @__PURE__ */ u(
                "div",
                {
                  className: "mds-sheet-grab",
                  onPointerDown: (V) => {
                    Z.current = V.clientY - h, R(V);
                  },
                  onPointerMove: C,
                  onPointerUp: q,
                  onPointerCancel: q,
                  children: [
                    /* @__PURE__ */ e("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ e("header", { className: "mds-sheet-header", children: /* @__PURE__ */ e("h2", { className: "mds-sheet-title mds-type-title-section", children: t }) })
                  ]
                }
              ),
              /* @__PURE__ */ e("div", { className: "mds-sheet-close", children: /* @__PURE__ */ e(J, { label: t, onPress: j, children: /* @__PURE__ */ e(ht, {}) }) }),
              r ? /* @__PURE__ */ e("div", { className: "mds-sheet-actions", children: r }) : null,
              /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: a })
            ]
          }
        )
      ]
    }
  );
}
const Mo = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], Jt = ["day", "week", "month"];
function Yr({
  value: t,
  items: n = Jt,
  max: a,
  weekStart: r = 0,
  onChange: s,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const [p, h] = S(!1), f = Xe(t, r), b = Ve(), k = Xt(f, r, b), g = Nt(f, r, 1), v = pe(a), x = v !== void 0 && te(ze(g)) > te(v), y = f.size === "day" || f.size === "week" || f.size === "month" ? Vr(f.size, r, b) : void 0, N = y !== void 0 && !Lr(f, y), A = ["mds-period-switcher", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: c, id: l, style: d, className: A, "data-size": f.size, ...m, children: [
    /* @__PURE__ */ e(
      J,
      {
        label: o(At(f.size, -1)),
        onPress: () => s?.(Nt(f, r, -1)),
        children: /* @__PURE__ */ e(qn, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ e(Wr, { text: k.text }) : /* @__PURE__ */ e(
      Ur,
      {
        name: o("period.srName", { spoken: k.spoken }),
        text: k.text,
        onOpen: () => h(!0)
      }
    ),
    /* @__PURE__ */ e(
      J,
      {
        label: o(At(f.size, 1)),
        onPress: () => s?.(g),
        disabled: x,
        children: /* @__PURE__ */ e(Qe, { size: 24 })
      }
    ),
    N && y ? /* @__PURE__ */ e(
      be,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => s?.(y),
        children: o(Kr(f.size))
      }
    ) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: k.spoken }),
    p && n.length > 1 ? /* @__PURE__ */ e(
      Gr,
      {
        value: f,
        items: n,
        weekStart: r,
        onResize: (B) => {
          s?.(B), h(!1);
        },
        onDismiss: () => h(!1)
      }
    ) : null
  ] });
}
function Ur({
  name: t,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: s } = I({ onPress: a }), i = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("button", { type: "button", className: i, "aria-label": t, ...s, children: [
    /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ e(Rt, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function Wr({ text: t }) {
  return /* @__PURE__ */ e("span", { className: "mds-period-label", children: /* @__PURE__ */ e("span", { className: "mds-period-label-text mds-type-label-strong", children: t }, t) });
}
function Gr({
  value: t,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: s
}) {
  const [i, l] = S(!1), d = Jt.filter((c) => n.includes(c)).map((c) => ({
    value: c,
    label: o(Xr(c))
  }));
  return /* @__PURE__ */ u(ae, { label: o("period.sheetTitle"), onDismiss: s, children: [
    d.length > 1 ? /* @__PURE__ */ e(
      gt,
      {
        label: o("period.sizeGroup"),
        leading: d,
        value: t.size === "custom" ? "" : t.size,
        onChange: (c) => {
          r(Xe({ size: c, start: t.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ e(Qr, { armed: i, onArm: () => l(!0) }) : null,
    i ? /* @__PURE__ */ e(fe, { label: o("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function Qr({ armed: t, onArm: n }) {
  const { isPressed: a, pressProps: r } = I({ onPress: n }), s = [
    "mds-period-custom",
    t ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", className: s, "aria-pressed": t, ...r, children: /* @__PURE__ */ e("span", { className: "mds-period-custom-text mds-type-body-strong", children: o("period.custom") }) });
}
function Xr(t) {
  return t === "day" ? "period.day" : t === "week" ? "period.week" : t === "month" ? "period.month" : "period.custom";
}
function At(t, n) {
  return t === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : t === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : t === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function Kr(t) {
  return t === "week" ? "period.thisWeek" : t === "month" ? "period.thisMonth" : "period.today";
}
const jo = [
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
function en({ label: t, value: n, min: a, max: r, onChange: s, onDismiss: i }) {
  const [l, d] = S(() => {
    const m = pe(n) ?? Ve();
    return { size: "month", start: `01/${String(m.month).padStart(2, "0")}/${m.year}` };
  }), c = l.start.slice(3);
  return /* @__PURE__ */ u(ae, { label: t, onDismiss: i, children: [
    /* @__PURE__ */ e(Yr, { items: ["month"], value: l, onChange: d }),
    /* @__PURE__ */ e(
      Fr,
      {
        className: "mds-date-sheet-grid",
        month: c,
        mode: "single",
        weekStart: 0,
        value: Jr(n, c) ? n : void 0,
        min: a,
        max: r,
        onChange: (m) => typeof m == "string" && s?.(m)
      },
      c
    )
  ] });
}
function Jr(t, n) {
  const a = pe(t);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function Co({
  label: t,
  value: n,
  min: a,
  max: r,
  onChange: s,
  optional: i = !1,
  disabled: l = !1,
  state: d = "idle",
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [b, k] = S(!1), g = [
    "mds-date-field",
    d === "error" ? "mds-date-field--error" : "",
    l ? "mds-date-field--disabled" : "",
    c
  ].filter(Boolean).join(" "), v = n !== void 0 ? Xt({ size: "day", start: n }, 0).spoken : void 0, x = v !== void 0 ? o("datePicker.srName", { label: t, date: v }) : t;
  return /* @__PURE__ */ u("span", { ref: h, id: m, style: p, className: g, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-date-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      es,
      {
        name: x,
        text: n,
        disabled: l,
        error: d === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        optional: i,
        onClearValue: () => s?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-field-error mds-type-caption", children: o("dateQuick.choose") }) : null,
    b ? /* @__PURE__ */ e(
      en,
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
function es({
  name: t,
  text: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  optional: l,
  onClearValue: d
}) {
  const { isPressed: c, pressProps: m } = I({ onPress: s, disabled: a }), p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    c ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": t,
        disabled: a,
        ...m,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-date-field-text", children: n }) : /* @__PURE__ */ e("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ e(_t, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    l && i ? /* @__PURE__ */ e(J, { label: o("sr.clear"), disabled: a, onPress: d, children: /* @__PURE__ */ e(Ze, { size: 20 }) }) : null
  ] });
}
const To = [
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
function nt(t) {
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
  state: d = "idle",
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [b, k] = S(!1), g = a.some((N) => N.value === n), v = n !== void 0 && !g ? n : void 0, x = (N) => {
    const A = nt(N), B = nt(r), w = nt(s);
    return !!(Number.isFinite(A) && Number.isFinite(B) && A < B || Number.isFinite(A) && Number.isFinite(w) && A > w);
  }, y = [
    "mds-date-quick",
    d === "error" ? "mds-date-quick--error" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: h,
      id: m,
      style: p,
      className: y,
      role: "radiogroup",
      "aria-label": t,
      "data-value": n ?? "",
      ...f,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-date-quick-row", children: [
          a.map((N) => /* @__PURE__ */ e(
            ts,
            {
              item: N,
              selected: N.value === n,
              disabled: l || x(N.value),
              onChange: i
            },
            N.value
          )),
          /* @__PURE__ */ e(
            ns,
            {
              customDate: v,
              disabled: l,
              onChange: i,
              onOpenSheet: () => k(!0)
            }
          )
        ] }),
        d === "error" ? /* @__PURE__ */ e("span", { className: "mds-date-quick-error mds-type-caption", children: o("dateQuick.choose") }) : null,
        b ? /* @__PURE__ */ e(
          en,
          {
            label: o("dateQuick.other"),
            value: v,
            min: r,
            max: s,
            onChange: (N) => {
              i?.(N), k(!1);
            },
            onDismiss: () => k(!1)
          }
        ) : null
      ]
    }
  );
}
function ts({
  item: t,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = I({ onPress: () => r?.(t.value), disabled: a }), l = [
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
      "aria-label": o("dateQuick.chipName", { label: t.label, value: t.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: t.label })
    }
  );
}
function ns({
  customDate: t,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const s = t !== void 0, { isPressed: i, pressProps: l } = I({
    onPress: () => s ? a?.(t) : r(),
    disabled: n
  }), d = [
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
      className: d,
      "aria-checked": s,
      "aria-label": s ? t : o("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...l,
      children: s ? /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: t }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ e(_t, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label", children: o("dateQuick.other") })
      ] })
    }
  );
}
const $o = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function as(t) {
  return t < 10 ? `0${t}` : String(t);
}
function tn(t) {
  const n = Math.max(0, Math.min(1439, Math.round(t))), a = Math.floor(n / 60), r = n % 60, s = a < 12, l = `${a % 12 === 0 ? 12 : a % 12}:${as(r)}`;
  return {
    text: `${l} ${o(s ? "time.am" : "time.pm")}`,
    spoken: `${l} ${o(s ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const Pt = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function Zo({
  label: t,
  value: n,
  step: a = 15,
  min: r,
  max: s,
  onChange: i,
  disabled: l = !1,
  state: d = "idle",
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [b, k] = S(!1), g = n !== void 0 ? tn(n) : void 0, v = [
    "mds-time-field",
    d === "error" ? "mds-time-field--error" : "",
    l ? "mds-time-field--disabled" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: h, id: m, style: p, className: v, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-time-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      rs,
      {
        label: t,
        formatted: g,
        disabled: l,
        error: d === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ e("span", { className: "mds-time-field-error mds-type-caption", children: o("timePicker.choose") }) : null,
    b ? /* @__PURE__ */ e(
      ss,
      {
        label: t,
        value: n,
        step: a,
        min: r,
        max: s,
        onApply: (x) => {
          i?.(x), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function rs({
  label: t,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: l
}) {
  const { isPressed: d, pressProps: c } = I({ onPress: s, disabled: a }), m = n ? o("timePicker.srName", { label: t, time: n.spoken }) : t, p = [
    "mds-text-field-input",
    "mds-picker-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: p,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...c,
        children: [
          n ? /* @__PURE__ */ e("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ e("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ e(ft, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    i ? /* @__PURE__ */ e(J, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(Ze, { size: 20 }) }) : null
  ] });
}
function ss({
  label: t,
  value: n,
  step: a,
  min: r,
  max: s,
  onApply: i,
  onDismiss: l
}) {
  const [d, c] = S(n), [m, p] = S(n !== void 0 && n >= 720 ? "pm" : "am"), h = d !== void 0 ? tn(d) : void 0, f = m === "am", b = is(a), k = (y) => (r === void 0 || y >= r) && (s === void 0 || y <= s), g = (y) => b.some((N) => k(at(y, N, f))), v = (y) => Pt.some((N) => k(at(N, y, f))), x = () => {
    d !== void 0 && i(d);
  };
  return /* @__PURE__ */ u(ae, { variant: "form", label: t, onDismiss: l, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-time-sheet-value mds-type-number-lg", children: h ? h.text : o("money.missing") }) }),
    /* @__PURE__ */ e(
      gt,
      {
        label: o("time.periodGroup"),
        leading: [
          { value: "am", label: o("time.am") },
          { value: "pm", label: o("time.pm") }
        ],
        value: m,
        onChange: (y) => {
          if (p(y === "pm" ? "pm" : "am"), d === void 0) return;
          const N = Math.floor(d / 60), A = N % 12 === 0 ? 12 : N % 12, B = y === "pm" ? 12 : 0, w = A % 12 + B;
          c(w * 60 + d % 60);
        }
      }
    ),
    /* @__PURE__ */ e(
      Bt,
      {
        title: o("time.hour"),
        options: Pt.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !g(y)
        })),
        selected: d === void 0 ? void 0 : String(Math.floor(d / 60) % 12 === 0 ? 12 : Math.floor(d / 60) % 12),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), A = d === void 0 ? 0 : d % 60;
          c(at(N, A, f));
        }
      }
    ),
    /* @__PURE__ */ e(
      Bt,
      {
        title: o("time.minutes"),
        options: b.map((y) => ({
          value: String(y),
          label: y < 10 ? `0${y}` : String(y),
          disabled: !v(y)
        })),
        selected: d === void 0 ? void 0 : String(d % 60),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), A = d === void 0 ? 12 : Math.floor(d / 60);
          c(A * 60 + N);
        }
      }
    ),
    /* @__PURE__ */ e(fe, { label: o("timePicker.apply"), onPress: x, disabled: d === void 0, leading: !0 })
  ] });
}
function at(t, n, a) {
  return (t % 12 + (a ? 0 : 12)) * 60 + n;
}
function is(t) {
  const n = t > 0 && 60 % t === 0 ? t : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function Bt({
  title: t,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ u("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ e("span", { className: "mds-time-slot-title mds-type-label-strong", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": t, children: n.map((s) => /* @__PURE__ */ e(
      os,
      {
        option: s,
        selected: s.value === a,
        onChange: r
      },
      s.value
    )) })
  ] });
}
function os({
  option: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = I({ onPress: () => a(t.value), disabled: t.disabled }), i = [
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
const Io = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function ds(t) {
  return t === 1 ? o("duration.hourOne") : t === 2 ? o("duration.hourTwo") : `${t} ${t >= 3 && t <= 10 ? o("duration.hourFew") : o("duration.hourMany")}`;
}
function ls(t) {
  return t === 1 ? o("duration.minuteOne") : t === 2 ? o("duration.minuteTwo") : `${t} ${t >= 3 && t <= 10 ? o("duration.minuteFew") : o("duration.minuteMany")}`;
}
function dt(t) {
  const n = Math.max(0, Math.min(1440, Math.round(t))), a = Math.floor(n / 60), r = n % 60, s = [];
  return a > 0 && s.push(ds(a)), r === 30 && a > 0 ? s.push(o("duration.half")) : r > 0 && s.push(`${a > 0 ? o("duration.and") : ""}${ls(r)}`), s.join(" ");
}
const cs = [15, 30, 45, 60, 90, 120, 180, 240];
function Vo({
  label: t,
  value: n,
  min: a = 15,
  max: r = 720,
  step: s = 15,
  onChange: i,
  disabled: l = !1,
  className: d,
  id: c,
  style: m,
  ref: p,
  ...h
}) {
  const [f, b] = S(!1), k = [
    "mds-duration-field",
    l ? "mds-duration-field--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: m, className: k, ...h, children: [
    /* @__PURE__ */ e("span", { className: "mds-duration-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      ms,
      {
        label: t,
        text: n !== void 0 ? dt(n) : void 0,
        disabled: l,
        onOpen: () => b(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    f ? /* @__PURE__ */ e(
      us,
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
function ms({
  label: t,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: s,
  onClearValue: i
}) {
  const { isPressed: l, pressProps: d } = I({ onPress: r, disabled: a }), c = n ? o("durationPicker.srName", { label: t, duration: n }) : t, m = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: m,
        "aria-label": c,
        disabled: a,
        "data-ds-exempt": "",
        ...d,
        children: /* @__PURE__ */ e("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    s ? /* @__PURE__ */ e(J, { label: o("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ e(Ze, { size: 20 }) }) : null
  ] });
}
function us({
  label: t,
  value: n,
  min: a,
  max: r,
  step: s,
  onApply: i,
  onDismiss: l
}) {
  const [d, c] = S(n), m = d !== void 0 ? dt(d) : void 0;
  return /* @__PURE__ */ u(ae, { label: t, onDismiss: l, children: [
    /* @__PURE__ */ e("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ e("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: m ?? o("money.missing") }) }),
    /* @__PURE__ */ e("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": o("duration.common"), children: cs.map((p) => /* @__PURE__ */ e(
      hs,
      {
        label: dt(p),
        selected: d === p,
        onChange: () => c(p)
      },
      p
    )) }),
    /* @__PURE__ */ u("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ e("span", { className: "mds-duration-other-title mds-type-label-strong", children: o("duration.other") }),
      /* @__PURE__ */ e(
        Hr,
        {
          label: o("duration.other"),
          value: d,
          min: a,
          max: r,
          step: s,
          onChange: (p) => c(Math.min(Math.max(p, a), r))
        }
      ),
      /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: m ?? "" }),
      /* @__PURE__ */ e("span", { className: "mds-duration-other-text mds-type-body", children: m ?? "" })
    ] }),
    /* @__PURE__ */ e(
      fe,
      {
        label: o("durationPicker.apply"),
        onPress: () => d !== void 0 && i(d),
        disabled: d === void 0,
        leading: !0
      }
    )
  ] });
}
function hs({
  label: t,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = I({ onPress: a }), i = [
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
const Lo = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function Ke({
  label: t,
  trailing: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  return /* @__PURE__ */ u(
    "div",
    {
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
const Fo = ["default", "withAction"], ps = {
  done: va,
  waiting: ya
};
function fs(t) {
  let n = t.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function W({
  size: t = "md",
  variant: n = "surface",
  value: a,
  tone: r,
  children: s,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = r === "done" || r === "waiting" ? ps[r] : null, h = s ? void 0 : a ? fs(a) : void 0, f = [
    "mds-entity-mark",
    `mds-entity-mark--${t}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: c, id: l, style: d, className: f, "aria-hidden": "true", ...m, children: [
    s ?? (h ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-initial", children: h }) : null),
    p ? /* @__PURE__ */ e("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ e(p, { size: 14 }) }) : null
  ] });
}
const Do = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function Mt(t) {
  return t != null && typeof t != "string";
}
function Ne({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: s,
  trailing: i,
  onPress: l,
  landed: d = !1,
  disabled: c = !1,
  className: m,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: g } = I({ onPress: () => l?.(), disabled: c }), v = l !== void 0, x = [
    "mds-object-row",
    Mt(t) ? "mds-object-row--icon" : "",
    k ? "mds-object-row--pressed" : "",
    d ? "mds-object-row--landed" : "",
    c ? "mds-object-row--disabled" : "",
    v ? "" : "mds-object-row--passive",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    v ? "button" : "div",
    {
      ref: f,
      id: p,
      style: h,
      type: v ? "button" : void 0,
      className: x,
      disabled: v ? c : void 0,
      ...v ? g : {},
      ...b,
      children: [
        Mt(t) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ e("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: t })
        ) : /* @__PURE__ */ e(W, { size: "md", tone: n, value: typeof t == "string" ? t : a }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: a }),
          r ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: r }) : null
        ] }),
        s !== void 0 || i ? /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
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
const Ro = [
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
const Eo = ["body", "caption", "hero", "mark"], bs = [0, 1, 2];
function Oo({
  label: t,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: s = !1,
  onChange: i,
  disabled: l = !1,
  state: d = "idle",
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const [b, k] = S(!1), g = [
    "mds-party-field",
    d === "error" ? "mds-party-field--error" : "",
    l ? "mds-party-field--disabled" : "",
    c
  ].filter(Boolean).join(" "), v = n !== void 0 ? o("party.srName", { label: t, name: n.label }) : o("party.srNone", { label: t });
  return /* @__PURE__ */ u("span", { ref: h, id: m, style: p, className: g, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-party-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e(
      gs,
      {
        name: v,
        party: n,
        disabled: l,
        error: d === "error",
        onOpen: () => k(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    d === "error" ? /* @__PURE__ */ e("span", { className: "mds-party-field-error mds-type-caption", children: o("party.choose") }) : null,
    b ? /* @__PURE__ */ e(
      ks,
      {
        label: t,
        value: n,
        items: a,
        mode: r,
        loading: s,
        onPick: (x) => {
          i?.(x), k(!1);
        },
        onDismiss: () => k(!1)
      }
    ) : null
  ] });
}
function gs({
  name: t,
  party: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: l
}) {
  const { isPressed: d, pressProps: c } = I({ onPress: s, disabled: a }), m = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    d ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: m,
        "aria-label": t,
        disabled: a,
        ...c,
        children: n ? /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ e(W, { size: "sm", value: n.label }),
          /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ e("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    i ? /* @__PURE__ */ e(J, { label: o("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ e(Ze, { size: 20 }) }) : null
  ] });
}
function ks({
  label: t,
  value: n,
  items: a,
  mode: r,
  loading: s,
  onPick: i,
  onDismiss: l
}) {
  const [d, c] = S(""), m = F(null);
  Q(() => {
    m.current?.querySelector("input")?.focus();
  }, []);
  const p = d.trim().toLowerCase(), h = p ? a.filter((g) => g.label.toLowerCase().includes(p)) : a, f = p && a.some((g) => g.label.trim().toLowerCase() === p), b = d.trim(), k = b !== "" && !f;
  return /* @__PURE__ */ e(ae, { label: t, onDismiss: l, children: /* @__PURE__ */ u("div", { ref: m, className: "mds-party-sheet", children: [
    /* @__PURE__ */ e(
      Sr,
      {
        label: t,
        placeholder: o("search.in", { area: t }),
        value: d,
        onChange: c
      }
    ),
    s ? /* @__PURE__ */ e("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: bs.map((g) => /* @__PURE__ */ u("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ e(H, { variant: "mark" }),
      /* @__PURE__ */ u("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] }, g)) }) : h.length === 0 && !k ? a.length === 0 ? /* @__PURE__ */ e(Ke, { label: o("party.empty") }) : null : /* @__PURE__ */ u("div", { className: "mds-party-rows", role: "listbox", "aria-label": t, children: [
      k ? /* @__PURE__ */ e(
        xs,
        {
          name: b,
          role: r,
          onPick: () => i({ value: b, label: b })
        }
      ) : null,
      h.map((g) => /* @__PURE__ */ e(
        vs,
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
function vs({
  party: t,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = I({ onPress: a }), i = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("div", { className: i, role: "option", "aria-selected": n, children: /* @__PURE__ */ e(
    Ne,
    {
      label: t.label,
      caption: t.caption,
      leading: t.label,
      value: t.debt !== void 0 ? /* @__PURE__ */ e(X, { value: t.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ e(ve, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...s
    }
  ) });
}
function xs({
  name: t,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = I({ onPress: a }), i = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), l = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", d = o("party.add", { name: t, role: o(l) }), c = o("party.srAdd", { name: t, role: o(l) });
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": c,
      ...s,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ e(Oe, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-party-add-text mds-type-body-strong", children: d })
      ]
    }
  );
}
const zo = [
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
function qo({
  label: t,
  items: n,
  value: a,
  direction: r = "out",
  onChange: s,
  disabled: i = !1,
  state: l = "idle",
  className: d,
  id: c,
  style: m,
  ref: p,
  ...h
}) {
  const [f, b] = S(!1), k = [
    "mds-fund-picker",
    l === "error" ? "mds-fund-picker--error" : "",
    i ? "mds-fund-picker--disabled" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: p, id: c, style: m, className: k, "data-count": n.length, ...h, children: [
    n.length === 1 ? /* @__PURE__ */ e(ys, { fund: n[0], direction: r, disabled: i, onOpen: () => b(!0) }) : n.length <= 4 ? /* @__PURE__ */ e(
      Ns,
      {
        label: t,
        items: n,
        value: a,
        disabled: i,
        onChange: s
      }
    ) : /* @__PURE__ */ e(Y, { children: /* @__PURE__ */ e(
      Ss,
      {
        label: t,
        fund: n.find((g) => g.value === a),
        disabled: i,
        onOpen: () => b(!0)
      }
    ) }),
    l === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-picker-error mds-type-caption", children: o("fund.choose") }) : null,
    f ? /* @__PURE__ */ e(
      As,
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
function ys({
  fund: t,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = I({ onPress: r, disabled: a }), l = [
    "mds-fund-single",
    s ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("button", { type: "button", className: l, disabled: a, ...i, children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: t.leading }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-prefix mds-type-label", children: o(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ e("span", { className: "mds-fund-single-name mds-type-body-strong", children: t.label })
  ] });
}
function Ns({
  label: t,
  items: n,
  value: a,
  disabled: r,
  onChange: s
}) {
  const { hidden: i } = me();
  return /* @__PURE__ */ u("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-chips-label mds-type-label", children: t }),
    /* @__PURE__ */ e("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": t, children: n.map((l) => /* @__PURE__ */ e(
      ws,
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
function ws({
  fund: t,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: s
}) {
  const { isPressed: i, pressProps: l } = I({ onPress: s, disabled: r || t.disabled }), d = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let c = t.label;
  if (t.balance !== void 0) {
    const m = ne(t.balance, { hidden: a, texts: O() });
    c = o("fund.srChip", { name: c, balance: m.aria });
  }
  return t.disabled && (c = o("fund.srChipDisabled", { name: c })), /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      role: "radio",
      className: d,
      "aria-checked": n,
      "aria-label": c,
      disabled: r || t.disabled,
      "data-ds-exempt": "",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: t.leading }),
        /* @__PURE__ */ e("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: t.label }),
        t.balance !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ e(X, { value: t.balance }) }) : null
      ]
    }
  );
}
function Ss({
  label: t,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = I({ onPress: r, disabled: a }), l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    s ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ e("span", { className: "mds-fund-field-label mds-type-label", children: t }),
    /* @__PURE__ */ e("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ e("button", { type: "button", className: l, "aria-label": t, disabled: a, ...i, children: n ? /* @__PURE__ */ u(Y, { children: [
      /* @__PURE__ */ e("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ e("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function As({
  label: t,
  items: n,
  value: a,
  onPick: r,
  onDismiss: s
}) {
  return /* @__PURE__ */ e(ae, { label: t, onDismiss: s, children: /* @__PURE__ */ e("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": t, children: n.map((i) => {
    const l = i.disabled;
    return /* @__PURE__ */ e(
      Ne,
      {
        label: i.label,
        leading: i.leading,
        value: i.balance !== void 0 ? /* @__PURE__ */ e(X, { value: i.balance }) : void 0,
        trailing: i.value === a ? /* @__PURE__ */ e(ve, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: l,
        onPress: l ? void 0 : () => r(i.value)
      },
      i.value
    );
  }) }) });
}
const _o = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function kt({
  label: t,
  caption: n,
  value: a,
  onPress: r,
  onDismiss: s,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = F(null);
  return Q(() => {
    p.current?.focus();
  }, []), /* @__PURE__ */ e(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      className: ["mds-confirm-sheet", i].filter(Boolean).join(" "),
      ...m,
      children: /* @__PURE__ */ u(
        ae,
        {
          label: t,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ u("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ e("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ e(qt, {}) }),
              /* @__PURE__ */ e("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: t }),
              /* @__PURE__ */ e("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ u("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ e(
                be,
                {
                  ref: p,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: o("button.back")
                }
              ),
              /* @__PURE__ */ e(be, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: r, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const Yo = [
  "default",
  "focused",
  "pressed"
], Ps = {
  done: Et,
  waiting: ra,
  problem: pt,
  info: oa
}, Bs = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function se({
  tone: t,
  label: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = t === "neutral" ? null : Ps[t], c = ["mds-status-badge", `mds-status-badge--${t}`, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { ref: i, id: r, style: s, className: c, ...l, children: /* @__PURE__ */ u("span", { className: "mds-status-badge-content", children: [
    d ? /* @__PURE__ */ e(d, { size: 14 }) : null,
    /* @__PURE__ */ e("span", { className: "mds-status-badge-label", children: n ?? o(Bs[t]) })
  ] }, t) });
}
const Uo = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], Ms = 5 * 1024 * 1024, js = "image/jpeg,image/png,image/webp", Cs = ["image/jpeg", "image/png", "image/webp"], Ts = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function Wo({
  label: t,
  items: n,
  max: a = 6,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const [h, f] = S([]), [b, k] = S(void 0), [g, v] = S(void 0), [x, y] = S(void 0), N = F(null), A = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), B = F(""), [w, M] = S(""), P = (C) => {
    if (!C || C.length === 0) return;
    const Z = [], R = [];
    for (const q of Array.from(C)) {
      if (q.size > Ms) {
        Z.includes("photo.tooBig") || Z.push("photo.tooBig");
        continue;
      }
      if (!Cs.includes(q.type)) {
        Z.includes("photo.badType") || Z.push("photo.badType");
        continue;
      }
      if (n.length + R.length >= a) {
        Z.includes("photo.tooMany") || Z.push("photo.tooMany");
        continue;
      }
      R.push({ value: `${q.name}-${q.size}`, url: URL.createObjectURL(q), state: "uploading" });
    }
    R.length > 0 ? (f(Z.filter((q) => q !== "photo.tooMany" || R.length === 0)), B.current = o("photo.srUploading"), M(B.current), r?.([...n, ...R]), Z.length > 0 && f(Z)) : f(Z);
  }, T = (C, Z) => {
    const R = n.findIndex((V) => V.value === C), q = R + Z;
    if (R < 0 || q < 0 || q >= n.length) return n;
    const G = [...n];
    return [G[R], G[q]] = [G[q], G[R]], G;
  }, j = n.find((C) => C.value === b);
  return /* @__PURE__ */ u("div", { ref: m, id: d, style: c, className: A, ...p, children: [
    /* @__PURE__ */ u("div", { className: "mds-photo-grid", role: "list", "aria-label": t, children: [
      n.length < a ? /* @__PURE__ */ e(
        Hs,
        {
          disabled: s,
          onOpen: () => N.current?.click()
        }
      ) : null,
      n.map((C, Z) => /* @__PURE__ */ e(
        $s,
        {
          item: C,
          index: Z,
          total: n.length,
          disabled: s,
          dragging: x === C.value,
          onMenu: () => k(C.value),
          onRetry: () => r?.(
            n.map((R) => R.value === C.value ? { ...R, state: "uploading" } : R)
          ),
          onDragStart: () => y(C.value),
          onDragOver: (R) => {
            if (R !== C.value) {
              const q = n.findIndex((V) => V.value === C.value), G = n.findIndex((V) => V.value === R);
              if (q >= 0 && G >= 0) {
                const V = [...n];
                [V[q], V[G]] = [V[G], V[q]], r?.(V);
              }
            }
          },
          onDragEnd: () => y(void 0)
        },
        C.value
      ))
    ] }),
    h.length > 0 ? /* @__PURE__ */ e("div", { className: "mds-photo-rejections", children: h.map((C) => /* @__PURE__ */ e("span", { className: "mds-photo-rejection mds-type-caption", children: o(Ts[C]) }, C)) }) : null,
    i === "error" && n.length === 0 ? /* @__PURE__ */ e("span", { className: "mds-photo-error mds-type-caption", children: o("photo.needOne") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: w }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: N,
        type: "file",
        accept: js,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (C) => {
          P(C.target.files), C.target.value = "";
        }
      }
    ),
    j ? /* @__PURE__ */ e(ae, { label: t, onDismiss: () => k(void 0), children: /* @__PURE__ */ u("div", { className: "mds-photo-menu", role: "menu", "aria-label": t, children: [
      rt(j, n) > 0 ? /* @__PURE__ */ e(Le, { label: o("photo.makeCover"), onPress: () => {
        r?.([j, ...n.filter((C) => C.value !== j.value)]), k(void 0);
      } }) : null,
      rt(j, n) > 0 ? /* @__PURE__ */ e(Le, { label: o("photo.moveEarlier"), onPress: () => {
        r?.(T(j.value, -1)), k(void 0);
      } }) : null,
      rt(j, n) < n.length - 1 ? /* @__PURE__ */ e(Le, { label: o("photo.moveLater"), onPress: () => {
        r?.(T(j.value, 1)), k(void 0);
      } }) : null,
      /* @__PURE__ */ e(Le, { label: o("photo.delete"), danger: !0, onPress: () => {
        v(j.value), k(void 0);
      } })
    ] }) }) : null,
    g ? /* @__PURE__ */ e(
      kt,
      {
        label: o("photo.confirmTitle"),
        caption: o("photo.confirmCaption"),
        value: o("photo.delete"),
        onPress: () => {
          r?.(n.filter((C) => C.value !== g)), v(void 0);
        },
        onDismiss: () => v(void 0)
      }
    ) : null
  ] });
}
function rt(t, n) {
  return n.findIndex((a) => a.value === t.value);
}
function Hs({ disabled: t, onOpen: n }) {
  const { isPressed: a, pressProps: r } = I({ onPress: n, disabled: t }), s = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": o("photo.add"),
      disabled: t,
      "data-ds-check": "photo-uploader",
      ...r,
      children: [
        /* @__PURE__ */ e(Yt, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ e("span", { className: "mds-photo-add-label mds-type-caption-strong", children: o("photo.add") })
      ]
    }
  );
}
function $s({
  item: t,
  index: n,
  total: a,
  disabled: r,
  dragging: s,
  onMenu: i,
  onRetry: l,
  onDragStart: d,
  onDragOver: c,
  onDragEnd: m
}) {
  const p = n === 0, h = t.state === "uploading", f = t.state === "failed", b = p ? o("photo.srTileCover", { index: n + 1, total: a, cover: o("photo.cover") }) : o("photo.srTile", { index: n + 1, total: a }), { pressProps: k } = I({
    onPress: () => {
    },
    onLongPress: d,
    disabled: r || h
  }), g = [
    "mds-photo-tile",
    "mds-photo-photo",
    h ? "mds-photo-photo--uploading" : "",
    f ? "mds-photo-photo--failed" : "",
    s ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return Q(() => {
    if (f) {
      const v = document.createElement("span");
      v.className = "mds-visually-hidden", v.setAttribute("role", "alert"), v.textContent = o("photo.srFailed"), document.body.appendChild(v);
      const x = window.setTimeout(() => v.remove(), 100);
      return () => {
        window.clearTimeout(x), v.remove();
      };
    }
  }, [f]), /* @__PURE__ */ u(
    "div",
    {
      className: g,
      role: "listitem",
      "aria-label": f ? o("photo.srTileFailed", { name: b }) : b,
      onPointerOver: s ? (v) => {
        const x = v.currentTarget.dataset.photo;
        x && c(x);
      } : void 0,
      "data-photo": t.value,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-photo-frame", ...s ? {} : k, onPointerUp: s ? m : void 0, children: t.url ? /* @__PURE__ */ e("img", { src: t.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ e("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        p ? /* @__PURE__ */ e("span", { className: "mds-photo-cover", children: /* @__PURE__ */ e(se, { tone: "neutral", label: o("photo.cover") }) }) : null,
        !h && !f ? /* @__PURE__ */ e("span", { className: "mds-photo-more", children: /* @__PURE__ */ e(J, { label: o("photo.more"), onPress: i, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(zt, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        f ? /* @__PURE__ */ e("span", { className: "mds-photo-retry", children: /* @__PURE__ */ e(J, { label: o("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ e("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ e(ma, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function Le({ label: t, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: s } = I({ onPress: a }), i = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("button", { type: "button", role: "menuitem", className: i, ...s, children: /* @__PURE__ */ e("span", { className: "mds-photo-menu-label mds-type-body-strong", children: t }) });
}
const Go = [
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
], jt = 60, Zs = 50, Is = [0.4, 0.7, 1, 0.6, 0.35];
function Vs({
  value: t,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: s = !1,
  supported: i = !0,
  className: l,
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const [h, f] = S(!1), [b, k] = S(0), [g, v] = S(!0), [x, y] = S(void 0), N = F(null), A = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", l].filter(Boolean).join(" "), [B, w] = S("");
  Q(() => {
    if (!h) return;
    const C = window.setInterval(() => {
      k((Z) => Z + 1 >= jt ? (f(!1), y(o("voice.endedAtMinute")), w(o("voice.endedAtMinute")), jt) : Z + 1);
    }, 1e3);
    return () => window.clearInterval(C);
  }, [h]), Q(() => {
    !h && b > 0 && N.current?.focus();
  }, [h, b]);
  const M = () => {
    k(0), v(!0), y(void 0), f(!0), w(o("voice.started"));
  }, P = () => {
    f(!1), (t === void 0 || t === "") && v(!1), w(o("voice.ended"));
  }, T = `${Math.floor(b / 60)}:${String(b % 60).padStart(2, "0")}`, j = b >= Zs;
  return /* @__PURE__ */ u("div", { ref: m, id: d, style: c, className: A, ...p, children: [
    h ? /* @__PURE__ */ u("div", { className: "mds-voice-bar", role: "status", "aria-label": o("voice.recording"), children: [
      /* @__PURE__ */ e("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Is.map((C, Z) => /* @__PURE__ */ e("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": C }, Z)) }),
      /* @__PURE__ */ e("span", { className: "mds-voice-live mds-type-body", children: o("voice.recordingWord") }),
      /* @__PURE__ */ u("span", { className: j ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        T,
        j ? ` ${o("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ e(J, { label: o("voice.stop"), onPress: P, children: /* @__PURE__ */ e(Qa, { size: 24 }) })
    ] }) : /* @__PURE__ */ u("div", { className: "mds-voice-row", children: [
      i ? /* @__PURE__ */ e(J, { label: o("voice.start"), onPress: M, disabled: r || n === "loading", children: /* @__PURE__ */ e(Ut, { size: 24 }) }) : null,
      t !== void 0 || !g || b > 0 ? /* @__PURE__ */ u("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ e(
          Ie,
          {
            label: o("voice.review"),
            value: t ?? "",
            onChange: a,
            disabled: r,
            ref: N
          }
        ),
        /* @__PURE__ */ e(be, { variant: "primary", onPress: () => {
        }, disabled: t === void 0 || t === "", children: o("voice.send") })
      ] }) : null
    ] }),
    g ? null : /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: o("voice.heardNothing") }),
    x ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: x }) : null,
    s ? /* @__PURE__ */ e("span", { className: "mds-voice-note mds-type-caption", children: o("voice.permission") }) : null,
    /* @__PURE__ */ e("span", { className: "mds-visually-hidden", "aria-live": "polite", children: B })
  ] });
}
const Qo = [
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
], Ct = $e("quality.slide-confirm-ratio"), Ls = $e("motion.hold-confirm.ms"), Fs = $e("motion.press-cancel-px");
function Ds() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Rs = { max: 0, direction: "rtl" };
function Xo({
  label: t,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const m = F(null), p = F(null), [h, f] = S(0), [b, k] = S(!1), [g, v] = S(!1), [x, y] = S(!1), [N, A] = S(Rs), [B, w] = S(!1), M = F({ x: 0, moved: !1 }), P = F(void 0), T = re(() => {
    const z = m.current?.getBoundingClientRect(), ue = p.current?.getBoundingClientRect();
    if (!z || !ue || z.width <= ue.width) return N;
    const ke = {
      max: z.width - ue.width,
      direction: window.getComputedStyle(m.current).direction === "rtl" ? "rtl" : "ltr"
    };
    return (ke.max !== N.max || ke.direction !== N.direction) && A(ke), ke;
  }, [N]);
  Ee(() => {
    T();
  }), Ee(() => {
    if (typeof ResizeObserver > "u") return;
    const z = new ResizeObserver(() => T());
    return m.current && z.observe(m.current), () => z.disconnect();
  }, [T]);
  const j = r !== "idle", [C, Z] = S(j);
  C !== j && (Z(j), j || (f(0), w(!1))), Q(
    () => () => window.clearTimeout(P.current),
    []
  );
  const R = () => {
    window.clearTimeout(P.current), v(!1), y(!1), w(!0), M.current.moved = !0;
    const z = T();
    f(z.max), n?.();
  }, q = () => {
    v(!0), P.current = window.setTimeout(() => {
      R();
    }, Ls);
  }, G = () => {
    window.clearTimeout(P.current), v(!1);
  }, V = (z) => {
    a || r !== "idle" || (T(), M.current = { x: z.clientX, moved: !1 }, w(!1), k(!0), z.currentTarget.setPointerCapture?.(z.pointerId), q());
  }, U = (z) => {
    if (!b) return;
    const ue = z.clientX - M.current.x;
    Math.abs(ue) > Fs && (M.current.moved = !0, G());
    const ke = N.direction === "rtl" ? -ue : ue, sn = Math.min(Math.max(ke, 0), N.max);
    f(sn);
  }, L = (z, ue) => {
    if (!b || (z.currentTarget.releasePointerCapture?.(z.pointerId), k(!1), G(), B)) return;
    const ke = N.max > 0 ? h / N.max : 0;
    ue && ke >= Ct ? (f(N.max), R()) : (ue || (M.current.moved = !1), f(0));
  }, D = () => {
    if (M.current.moved) {
      M.current.moved = !1;
      return;
    }
    a || r !== "idle" || b || B || (G(), y(!0));
  }, _ = (z) => {
    m.current = z, typeof d == "function" ? d(z) : d && (d.current = z);
  }, $ = j || B ? N.max : h, E = N.max > 0 ? $ / N.max : 0, ee = [
    "mds-slide-confirm",
    /* The state modifier rides the busy states only (its CSS rules are
     * real; idle is the unmodified base — the registry's rule). */
    r !== "idle" ? `mds-slide-confirm--${r}` : "",
    a ? "mds-slide-confirm--disabled" : "",
    b ? "mds-slide-confirm--dragging" : "",
    g ? "mds-slide-confirm--holding" : "",
    !j && !B && E >= Ct && N.max > 0 ? "mds-slide-confirm--past-ratio" : "",
    s
  ].filter(Boolean).join(" "), we = {
    transform: `translateX(${(N.direction === "rtl" ? -1 : 1) * $}px)`,
    /* While dragging: the finger drives it 1:1; every other move (the
     * confirm's completion, the return, the sheet's confirm) slides —
     * unless the user asked for no motion (23.14: instant). */
    transition: b || Ds() ? "none" : "transform var(--mds-motion-standard-ms) var(--mds-motion-standard-ease)"
  };
  return /* @__PURE__ */ u(Y, { children: [
    /* @__PURE__ */ u(
      "button",
      {
        ref: _,
        type: "button",
        id: i,
        style: l,
        className: ee,
        disabled: a,
        "aria-disabled": j || void 0,
        "aria-busy": r === "loading" || void 0,
        "aria-label": o("slide.srName", { label: t }),
        onClick: D,
        ...c,
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: "mds-slide-confirm-label mds-type-label-strong",
              "aria-hidden": "true",
              style: { opacity: String(Math.max(1 - E, 0)) },
              children: t
            }
          ),
          /* @__PURE__ */ u(
            "span",
            {
              ref: p,
              className: "mds-slide-confirm-handle",
              style: we,
              onPointerDown: V,
              onPointerMove: U,
              onPointerUp: (z) => L(z, !0),
              onPointerCancel: (z) => L(z, !1),
              children: [
                g ? /* @__PURE__ */ e("svg", { className: "mds-slide-confirm-ring", viewBox: "0 0 56 56", "aria-hidden": "true", children: /* @__PURE__ */ e("circle", { cx: "28", cy: "28", r: "26" }) }) : null,
                r === "loading" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-spinner", "aria-hidden": "true" }) : r === "done" ? /* @__PURE__ */ e("span", { className: "mds-slide-confirm-check", "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { size: 24 }) }) : /* @__PURE__ */ e(Qe, { size: 24, className: "mds-slide-confirm-icon" })
              ]
            }
          )
        ]
      }
    ),
    x ? /* @__PURE__ */ e(
      kt,
      {
        label: t,
        caption: o("slide.confirmCaption"),
        value: o("slide.confirmValue"),
        onPress: R,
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
function ge({
  children: t,
  label: n,
  trailing: a,
  density: r = "regular",
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const m = [
    "mds-surface",
    r === "list" ? "mds-surface--list" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: d, id: i, style: l, className: m, ...c, children: [
    n || a ? /* @__PURE__ */ u("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ e("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ e("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    t
  ] });
}
const Jo = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function Te({
  label: t,
  caption: n,
  value: a,
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: l = !1,
  optional: d = !1,
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const b = [
    "mds-field",
    "mds-text-field",
    i === "error" ? "mds-text-field--error" : "",
    l ? "mds-text-field--disabled mds-field--disabled" : "",
    c
  ].filter(Boolean).join(" "), k = m ? `${m}-input` : void 0;
  return /* @__PURE__ */ u("span", { ref: h, id: m, style: p, className: b, ...f, children: [
    /* @__PURE__ */ u("label", { className: "mds-text-field-label mds-type-label", htmlFor: k, children: [
      t,
      d ? /* @__PURE__ */ e("span", { className: "mds-text-field-optional mds-type-caption", children: o("field.optional") }) : null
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
        "aria-label": m ? void 0 : t,
        "aria-invalid": i === "error" || void 0,
        onChange: (g) => r?.(g.target.value)
      }
    ),
    n ? /* @__PURE__ */ u("span", { className: i === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      i === "error" ? /* @__PURE__ */ e(pt, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const ed = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function st(t) {
  let n = 0;
  return t.map((a) => {
    const r = Math.max(1, n + 1);
    return n = a.to ?? r, { ...a, from: r };
  });
}
const Es = /\D+/g;
function Os(t) {
  const n = t.replace(Es, "");
  if (!n) return;
  const a = Number.parseInt(n, 10);
  return Number.isFinite(a) ? a : void 0;
}
function td({
  label: t,
  unit: n,
  items: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const h = st(a), [f, b] = S(null), [k, g] = S(!1), [v, x] = S(""), [y, N] = S(""), [A, B] = S(void 0), [w, M] = S(!1), P = F(0), T = f === "new" || typeof f == "number" && f === h.length - 1, j = f === "new" ? h.length > 0 && h[h.length - 1]?.to !== void 0 ? h[h.length - 1]?.to + 1 : 1 : typeof f == "number" ? h[f]?.from ?? 1 : 1, C = ($) => {
    const E = typeof $ == "number" ? h[$] : void 0;
    x(E?.to !== void 0 ? String(E.to) : ""), N(E && E.price !== null && E.price !== void 0 ? String(E.price) : ""), B(void 0), M(!1), g(!1), b($);
  }, Z = () => {
    b(null), g(!1);
  }, R = o(f === "new" ? "tier.addRow" : "tier.editRow"), q = () => {
    const $ = Os(v);
    return $ === void 0 ? (B(T ? void 0 : o("tier.errorNeedEnd")), M(y === "" || Number(y) <= 0), { ok: !1 }) : $ <= j ? (B(o("tier.errorBelow", { min: j })), M(y === "" || Number(y) <= 0), { ok: !1 }) : y === "" || Number(y) <= 0 ? (B(void 0), M(!0), { ok: !1 }) : (B(void 0), M(!1), { to: $, ok: !0 });
  }, G = () => {
    const { to: $, ok: E } = q();
    if (!E || f === null) return;
    const ee = Number(y);
    let ce;
    f === "new" ? (P.current += 1, ce = [
      ...h,
      { value: `tier-${P.current}`, from: 1, to: $, price: ee }
    ]) : ce = h.map((we, z) => z === f ? { ...we, to: $, price: ee } : we), r?.(st(ce)), Z();
  }, V = () => {
    if (f === null || f === "new") return;
    const $ = h.filter((E, ee) => ee !== f);
    r?.(st($)), Z();
  }, U = ($) => $.to === void 0 ? o("tier.rangeUp", { from: $.from }) : `${o("tier.range", { from: $.from, to: $.to })} ${n}`, L = ($) => {
    const E = $.to === void 0 ? o("tier.srRangeUp", { from: $.from }) : `${o("tier.srRange", { from: $.from, to: $.to })} ${n}`, ee = ne($.price, { texts: O() }).aria;
    return o("tier.srRow", { range: E, price: ee });
  }, D = h.length > 0 && h[h.length - 1]?.to === void 0, _ = [
    "mds-price-tier",
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    i !== "idle" ? `mds-price-tier--${i}` : "",
    s ? "mds-price-tier--disabled" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: d,
      style: c,
      className: _,
      role: "group",
      "aria-label": t,
      "aria-busy": i === "loading" || void 0,
      "data-ds-check": "price-tier-builder",
      ...p,
      children: [
        /* @__PURE__ */ e(Nn, { hidden: !1, children: i === "loading" ? /* @__PURE__ */ e("div", { className: "mds-price-tier-loading", "aria-busy": "true", children: [0, 1, 2].map(($) => /* @__PURE__ */ u("div", { className: "mds-price-tier-skeleton", children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] }, $)) }) : h.length === 0 ? /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row mds-price-tier-row--add-first",
            disabled: s,
            "aria-label": o("tier.addFirst"),
            onClick: () => C("new"),
            children: [
              /* @__PURE__ */ e(Oe, { size: 20, className: "mds-price-tier-row-icon" }),
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body", children: o("tier.addFirst") })
            ]
          }
        ) : /* @__PURE__ */ e(ge, { children: h.map(($, E) => /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "mds-price-tier-row",
            disabled: s,
            "aria-label": L($),
            "data-ds-check": E === 0 ? "price-tier-row" : void 0,
            onClick: () => C(E),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-price-tier-row-text mds-type-body-strong", children: U($) }),
              /* @__PURE__ */ e(X, { value: $.price })
            ]
          },
          $.value
        )) }) }),
        i === "idle" && h.length > 0 && !D ? /* @__PURE__ */ e(
          be,
          {
            variant: "secondary",
            className: "mds-price-tier-add",
            disabled: s,
            leading: /* @__PURE__ */ e(Oe, { size: 20 }),
            onPress: () => C("new"),
            children: o("tier.addRow")
          }
        ) : null,
        f !== null ? /* @__PURE__ */ e(
          ae,
          {
            variant: "form",
            label: R,
            headerActions: f !== "new" ? /* @__PURE__ */ e(
              J,
              {
                label: o("tier.deleteRow"),
                onPress: () => g(!0),
                children: /* @__PURE__ */ e(Ka, { size: 24 })
              }
            ) : void 0,
            onDismiss: Z,
            children: /* @__PURE__ */ u("div", { className: "mds-price-tier-sheet", children: [
              /* @__PURE__ */ e(
                Wt,
                {
                  label: o("tier.price"),
                  value: y,
                  state: w ? "error" : "idle",
                  onChange: ($) => {
                    N($), M(!1);
                  }
                }
              ),
              /* @__PURE__ */ e(
                Te,
                {
                  label: o("tier.from"),
                  value: String(j),
                  disabled: !0,
                  inputMode: "numeric"
                }
              ),
              /* @__PURE__ */ e(
                Te,
                {
                  label: o("tier.to"),
                  value: v,
                  state: A ? "error" : "idle",
                  caption: A ?? (T ? o("tier.upTo") : void 0),
                  inputMode: "numeric",
                  onChange: ($) => {
                    x($), B(void 0);
                  }
                }
              ),
              /* @__PURE__ */ e(fe, { label: o("tier.saveRow"), onPress: G })
            ] })
          }
        ) : null,
        k ? /* @__PURE__ */ e(
          kt,
          {
            label: o("tier.confirmTitle"),
            caption: o("tier.confirmCaption"),
            value: o("tier.deleteRow"),
            onPress: V,
            onDismiss: () => g(!1)
          }
        ) : null
      ]
    }
  );
}
const nd = [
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
], zs = "—", qs = 3;
function _s({ item: t }) {
  return t.value === void 0 || t.value === null || t.value === "" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body mds-key-value-value--missing", children: zs }) : typeof t.value == "string" || typeof t.value == "number" ? /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: /* @__PURE__ */ e("bdi", { dir: "auto", children: t.value }) }) : /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", children: t.value });
}
function ad({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = [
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
      className: d,
      "aria-busy": n === "loading" || void 0,
      "data-ds-check": "key-value-list",
      ...l,
      children: n === "loading" ? Array.from({ length: qs }, (c, m) => /* @__PURE__ */ u("div", { className: "mds-key-value-pair", children: [
        /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
        /* @__PURE__ */ e("dd", { className: "mds-key-value-value mds-type-body", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "body" }) })
      ] }, m)) : t.map((c, m) => /* @__PURE__ */ u(
        "div",
        {
          className: "mds-key-value-pair",
          "data-ds-check": m === 0 ? "key-value-pair" : void 0,
          children: [
            /* @__PURE__ */ e("dt", { className: "mds-key-value-term mds-type-caption", children: c.label }),
            /* @__PURE__ */ e(_s, { item: c })
          ]
        },
        c.label
      ))
    }
  );
}
const rd = [
  "default",
  "idle",
  "value-missing",
  "value-string",
  "value-node",
  "loading"
];
function nn({
  leading: t,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = (h) => {
    const f = n.includes(h) ? n.filter((b) => b !== h) : [...n, h];
    a(f);
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      className: ["mds-filter-chips", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...m,
      children: t.map((h) => /* @__PURE__ */ e(
        Ys,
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
function Ys({
  chip: t,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: s, pressProps: i } = I({ onPress: () => r(t.value), disabled: a }), l = [
    "mds-filter-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: l,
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
const sd = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function Ye({ children: t, className: n, id: a, style: r, ref: s, ...i }) {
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
const id = [
  "default",
  "inSurface"
];
function Us({
  label: t,
  caption: n,
  onPress: a,
  children: r,
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const m = r == null, { isPressed: p, pressProps: h } = I({ onPress: () => a?.(), disabled: m }), f = !m && a !== void 0, b = ["mds-section", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("section", { ref: d, id: i, style: l, className: b, ...c, children: [
    /* @__PURE__ */ u("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ e("h2", { className: "mds-section-title mds-type-title-section", children: t }),
      n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-section-count", children: n }) : null,
      f ? /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", p ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...h,
          children: [
            /* @__PURE__ */ e("span", { className: "mds-section-see-all-label", children: o("button.all") }),
            /* @__PURE__ */ e(Qe, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    r
  ] });
}
const od = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
], Ue = 80, an = he.size["dot-signal"] / 2, Ws = he.border["signal-line"], Pe = an + Ws / 2;
function Gs(t, n) {
  const a = t.length, r = Math.min(...t), i = Math.max(...t) - r, l = (m) => a === 1 ? Ue - Pe : Pe + m / (a - 1) * (Ue - 2 * Pe), d = (m) => i === 0 ? n / 2 : Pe + (1 - (m - r) / i) * (n - 2 * Pe);
  return { points: t.map((m, p) => `${l(p).toFixed(2)},${d(m).toFixed(2)}`).join(" "), endX: l(a - 1), endY: d(t[a - 1]) };
}
function rn({
  values: t,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: s,
  fullWidth: i = !1
}) {
  const l = s ?? he.size["sparkline-height"], d = !r && t.length >= 1 ? Gs(t, l) : null;
  return /* @__PURE__ */ u(
    "svg",
    {
      viewBox: `0 0 ${Ue} ${l}`,
      width: i ? "100%" : Ue,
      height: l,
      preserveAspectRatio: i ? "none" : void 0,
      focusable: "false",
      children: [
        d && t.length >= 2 ? /* @__PURE__ */ e(
          "polyline",
          {
            className: n,
            points: d.points,
            vectorEffect: i ? "non-scaling-stroke" : void 0
          }
        ) : null,
        d ? i ? (
          /* The stretched dot: a zero-length path with a round cap and a
             non-scaling stroke keeps its token diameter and its circle shape
             under any preserveAspectRatio="none" stretch. */
          /* @__PURE__ */ e(
            "path",
            {
              className: a,
              d: `M ${d.endX.toFixed(2)} ${d.endY.toFixed(2)} L ${d.endX.toFixed(2)} ${d.endY.toFixed(2)}`,
              strokeWidth: he.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ e("circle", { className: a, cx: d.endX, cy: d.endY, r: an }) : null
      ]
    }
  );
}
function dd({
  leading: t,
  label: n,
  state: a = !1,
  caption: r,
  value: s,
  trailing: i,
  draft: l,
  tone: d = "start",
  onPress: c,
  disabled: m = !1,
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const { isPressed: g, pressProps: v } = I({ onPress: () => c?.(), disabled: m }), { hidden: x } = me(), y = l !== void 0, N = s != null && typeof s != "string", A = s === void 0 ? O().missingGlyph : N ? s : x && y ? O().hiddenGlyph : s, B = [
    "mds-tile",
    `mds-tile--${d}`,
    g ? "mds-tile--pressed" : "",
    m ? "mds-tile--disabled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: b,
      id: h,
      style: f,
      type: "button",
      className: B,
      disabled: m,
      "data-ds-exempt": m ? void 0 : "",
      ...v,
      ...k,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-tile-header", children: [
          t ? /* @__PURE__ */ e("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: t }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ e("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-tile-content", children: [
          l ? /* @__PURE__ */ e("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
            rn,
            {
              values: l,
              hidden: x,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ e("span", { className: "mds-tile-value", children: N ? A : /* @__PURE__ */ e("bdi", { dir: "ltr", children: A }) }),
          i ? /* @__PURE__ */ e("span", { className: "mds-tile-line mds-type-caption", children: i }) : null
        ] })
      ]
    }
  );
}
const ld = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Qs(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function Xs({ value: t }) {
  const { hidden: n } = me(), r = t === void 0 ? O().missingGlyph : n ? O().hiddenGlyph : null, { whole: s, cents: i } = Qs(t ?? O().missingGlyph), d = (t ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ e("span", { className: `mds-hero-value ${d}`, children: /* @__PURE__ */ e("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ e("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ u(Y, { children: [
    /* @__PURE__ */ e("span", { className: "mds-hero-value-whole", children: s }),
    i ? /* @__PURE__ */ e("span", { className: "mds-hero-value-cents", children: i }) : null
  ] }) }) });
}
function Ks({ values: t }) {
  const { hidden: n } = me();
  return /* @__PURE__ */ e("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ e(
    rn,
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
function cd({
  label: t,
  value: n,
  trailing: a,
  direction: r,
  debt: s,
  draft: i,
  onDismiss: l,
  onChange: d,
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const { isPressed: b, pressProps: k } = I({ onPress: () => l?.() }), { hidden: g } = me(), v = g && n !== void 0, x = ["mds-hero-surface", c].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("section", { ref: h, id: m, style: p, className: x, ...f, children: [
    /* @__PURE__ */ u("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ e("span", { className: "mds-hero-label", children: t }),
      /* @__PURE__ */ e(Nr, { className: "mds-hero-toggle", onChange: d })
    ] }),
    /* @__PURE__ */ u("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ u("span", { className: "mds-hero-visual", "aria-hidden": v || void 0, children: [
        /* @__PURE__ */ e(Xs, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-hero-unit", children: a }) : null
      ] }, v ? "hidden" : "shown"),
      v ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: O().hidden }) : null
    ] }),
    r || s ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ u("p", { className: "mds-hero-line", children: [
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
    i ? /* @__PURE__ */ e(Ks, { values: i }) : null
  ] });
}
const md = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function ud({
  leading: t,
  tone: n,
  label: a,
  caption: r,
  value: s,
  state: i,
  href: l,
  children: d,
  onPress: c,
  disabled: m = !1,
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const { isPressed: g, pressProps: v } = I({ onPress: () => c?.(), disabled: m }), x = c !== void 0 || l !== void 0, y = d != null, N = l ? "a" : x ? "button" : "div", A = [
    "mds-object-card",
    g ? "mds-object-card--pressed" : "",
    m ? "mds-object-card--disabled" : "",
    y ? "mds-object-card--with-action" : "",
    x ? "" : "mds-object-card--passive",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: b, id: h, style: f, className: ["mds-object-card-wrap", m ? "mds-object-card-wrap--disabled" : "", p].filter(Boolean).join(" "), ...k, children: [
    /* @__PURE__ */ u(
      N,
      {
        className: A,
        href: l,
        type: N === "button" ? "button" : void 0,
        disabled: N === "button" ? m : void 0,
        ...x ? v : {},
        children: [
          /* @__PURE__ */ u("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ e(W, { size: "lg", tone: n, value: typeof t == "string" ? t : a, children: typeof t == "string" ? void 0 : t }),
            i ? /* @__PURE__ */ e("span", { className: "mds-object-card-state", children: i }) : null
          ] }),
          /* @__PURE__ */ u("span", { className: "mds-object-card-body", children: [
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
    y ? /* @__PURE__ */ e("span", { className: "mds-object-card-action", children: d }) : null
  ] });
}
const hd = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Js(t) {
  const n = t.indexOf(".");
  return n === -1 ? { whole: t, cents: "" } : { whole: t.slice(0, n), cents: t.slice(n) };
}
function ei({
  label: t,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: s,
  debt: i,
  onDismiss: l,
  loading: d = !1,
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const { isPressed: b, pressProps: k } = I({ onPress: () => l?.() }), { hidden: g } = me(), v = g && a !== void 0 && a !== null && !d, { whole: x, cents: y } = Js(v ? "—" : a ?? "—"), N = ["mds-metric", c].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: h, id: m, style: p, className: N, ...f, children: [
    /* @__PURE__ */ e("span", { className: "mds-metric-label mds-type-label", children: t }),
    /* @__PURE__ */ e("p", { className: "mds-metric-amount", children: d ? /* @__PURE__ */ e("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : v ? /* @__PURE__ */ u(Y, { children: [
      /* @__PURE__ */ u(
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
    ] }) : /* @__PURE__ */ u(Y, { children: [
      /* @__PURE__ */ e(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ u("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ e("span", { className: "mds-metric-value-whole", children: x }),
            y ? /* @__PURE__ */ e("span", { className: "mds-metric-value-cents", children: y }) : null
          ] })
        }
      ),
      r ? /* @__PURE__ */ e("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    s && !d ? /* @__PURE__ */ e("p", { className: "mds-metric-diff", children: s }) : null,
    i && !d ? /* @__PURE__ */ e(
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
const pd = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function ti({ size: t, ...n }) {
  return /* @__PURE__ */ e(ei, { ...n, size: "sm", className: ["mds-metric-small", n.className].filter(Boolean).join(" ") });
}
const fd = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function bd({
  selected: t = !1,
  onPress: n,
  onLongPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const { isPressed: c, pressProps: m } = I({ onPress: n, onLongPress: a }), p = o(t ? "sr.askUnread" : "sr.ask"), h = ["mds-ask-button", c ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: l,
      id: s,
      style: i,
      type: "button",
      className: h,
      "aria-label": p,
      ...d,
      ...m,
      children: [
        /* @__PURE__ */ e(Ge, { size: 28 }),
        t ? /* @__PURE__ */ e("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const gd = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function kd({
  value: t = 0,
  label: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const { isPressed: c, pressProps: m } = I({ onPress: a }), p = mt(t, Vt.unread), h = n ?? (t > 0 ? o("sr.notificationsCount", { counted: p }) : o("sr.notifications")), f = [
    "mds-notifications-button",
    c ? "mds-notifications-button--pressed" : "",
    t > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: l,
      id: s,
      style: i,
      type: "button",
      className: f,
      "aria-label": h,
      ...d,
      ...m,
      children: [
        /* @__PURE__ */ e(Fn, {}),
        t > 0 ? /* @__PURE__ */ e("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const vd = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function xd({
  label: t,
  caption: n,
  locked: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const { isPressed: m, pressProps: p } = I({ onPress: r }), h = [
    "mds-project-switcher",
    m ? "mds-project-switcher--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: d,
      id: i,
      style: l,
      type: "button",
      className: h,
      ...c,
      ...p,
      children: [
        /* @__PURE__ */ e(W, { size: "sm", variant: "canvas", value: t }),
        /* @__PURE__ */ u("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-project-switcher-name mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-project-switcher-role", children: n }) : null
        ] }),
        a ? null : /* @__PURE__ */ e(Rt, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const yd = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function Nd({
  leading: t,
  trailing: n,
  caption: a = !1,
  label: r,
  className: s,
  id: i,
  style: l,
  ref: d,
  children: c,
  ...m
}) {
  const p = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: i,
      style: l,
      className: p,
      role: "banner",
      "aria-label": r,
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-context-bar-start", children: t ?? c }),
        /* @__PURE__ */ e("div", { className: "mds-context-bar-end", children: n })
      ]
    }
  );
}
const wd = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function Sd({
  label: t,
  selected: n = !1,
  leading: a,
  onPress: r,
  className: s,
  ref: i,
  ...l
}) {
  const { isPressed: d, pressProps: c } = I({ onPress: r }), m = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    d ? "mds-tab--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: i,
      type: "button",
      role: "tab",
      className: m,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      tabIndex: n ? 0 : -1,
      ...l,
      ...c,
      children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ e("span", { className: "mds-tab-label", children: t })
      ]
    }
  );
}
function Ad({
  children: t,
  value: n,
  onChange: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const c = dn.toArray(t), m = c.some(
    (h) => h && typeof h == "object" && "props" in h && h.props.selected !== void 0
  ), p = n ?? 0;
  return /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      ...d,
      children: c.map((h, f) => {
        if (h && typeof h == "object" && "props" in h) {
          const b = h.props, k = m ? b.selected === !0 : f === p;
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
const Pd = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function Bd({
  label: t,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const m = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("header", { ref: d, id: i, style: l, className: m, ...c, children: [
    n,
    /* @__PURE__ */ e("h1", { className: "mds-page-header-title", children: t }),
    r ? /* @__PURE__ */ e("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const Md = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], ni = {
  draft: o("saveState.draft"),
  sending: o("saveState.sending"),
  saved: o("saveState.saved"),
  failed: o("saveState.failed")
};
function jd({
  saveState: t,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const l = Dt(t === "sending"), d = [
    "mds-save-state",
    `mds-save-state--${t}`,
    t === "sending" && !l ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "span",
    {
      ref: s,
      id: a,
      style: r,
      className: d,
      role: t === "failed" ? "alert" : void 0,
      "aria-busy": t === "sending" || void 0,
      ...i,
      children: [
        t === "draft" ? /* @__PURE__ */ e(la, { size: 14 }) : t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ e(Et, { size: 14 }) }) : t === "failed" ? /* @__PURE__ */ e(pt, { size: 14 }) : null,
        /* @__PURE__ */ e("span", { className: "mds-save-state-text", children: ni[t] }),
        t === "saved" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("sr.saveSaved") }) : null,
        t === "failed" ? /* @__PURE__ */ e("span", { className: "mds-visually-hidden", children: o("sr.saveFailed") }) : null
      ]
    }
  );
}
const Cd = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Td({
  label: t,
  trailing: n,
  onDismiss: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const c = F(null), m = F(0), p = F(0), h = n ? 5e3 : 3e3;
  Q(() => (m.current = h, p.current = Date.now(), c.current = window.setTimeout(() => a?.(), h), () => {
    c.current && window.clearTimeout(c.current), c.current = null;
  }), [t, h]);
  const f = () => {
    c.current && (window.clearTimeout(c.current), c.current = null, m.current -= Date.now() - p.current);
  }, b = () => {
    c.current || (p.current = Date.now(), c.current = window.setTimeout(() => a?.(), Math.max(0, m.current)));
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: f,
      onBlur: b,
      ...d,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-toast-text", children: t }),
        n ? /* @__PURE__ */ e("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const Hd = ["default", "withAction", "focusedPaused"], ai = {
  offline: ha,
  locked: fa,
  info: Ot
};
function ri({
  tone: t,
  label: n,
  trailing: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const c = ai[t];
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-inline-banner", `mds-inline-banner--${t}`, r].filter(Boolean).join(" "),
      role: "status",
      ...d,
      children: [
        /* @__PURE__ */ e(c, {}),
        /* @__PURE__ */ e("span", { className: "mds-inline-banner-text", children: n }),
        a ? /* @__PURE__ */ e("span", { className: "mds-inline-banner-action", children: a }) : null
      ]
    }
  );
}
const $d = ["offline", "locked", "info", "withAction"];
function Zd({
  label: t,
  caption: n,
  value: a,
  direction: r,
  draft: s = !1,
  time: i,
  onPress: l,
  onLongPress: d,
  state: c = "idle",
  disabled: m = !1,
  trailing: p,
  className: h,
  id: f,
  style: b,
  ref: k,
  ...g
}) {
  const { isPressed: v, pressProps: x } = I({ onPress: l, onLongPress: d, disabled: m });
  if (c === "loading")
    return /* @__PURE__ */ u("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: f, style: b, ref: k, children: [
      /* @__PURE__ */ e(W, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-movement-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-movement-row-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] });
  const y = [
    "mds-movement-row",
    "mds-object-row",
    v ? "mds-object-row--pressed" : "",
    m ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    h
  ].filter(Boolean).join(" "), N = [
    o(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    t,
    n,
    a == null ? o("money.ariaMissing") : "",
    s ? o("state.draft") : i ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: k,
      id: f,
      style: b,
      type: "button",
      className: y,
      disabled: m,
      "aria-label": N,
      "data-ds-check": "movement-row",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ e(W, { children: r === "in" ? /* @__PURE__ */ e(er, { size: 24 }) : /* @__PURE__ */ e(nr, { size: 24 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: t }),
          n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(X, { value: a, flow: r }) }),
          /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ e(se, { tone: "waiting", label: o("state.draft") }) : p ?? i })
        ] })
      ]
    }
  );
}
const Id = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function Vd({
  from: t,
  to: n,
  caption: a,
  value: r,
  time: s,
  onPress: i,
  onLongPress: l,
  state: d = "idle",
  disabled: c = !1,
  className: m,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const { isPressed: k, pressProps: g } = I({ onPress: i, onLongPress: l, disabled: c });
  if (d === "loading")
    return /* @__PURE__ */ u("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: p, style: h, ref: f, children: [
      /* @__PURE__ */ e(W, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-transfer-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-transfer-row-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] });
  const v = [
    "mds-transfer-row",
    "mds-object-row",
    k ? "mds-object-row--pressed" : "",
    c ? "mds-object-row--disabled" : "",
    m
  ].filter(Boolean).join(" "), x = [
    o("sr.transferFrom", { from: t, to: n }),
    a,
    r == null ? o("money.ariaMissing") : "",
    s ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: f,
      type: "button",
      id: p,
      style: h,
      className: v,
      disabled: c,
      "aria-label": x,
      "data-ds-check": "transfer-row",
      ...g,
      ...b,
      children: [
        /* @__PURE__ */ e(W, { children: /* @__PURE__ */ e(Ca, { size: 24 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ u("span", { className: "mds-transfer-row-route", children: [
            t,
            /* @__PURE__ */ e("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: o("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ e("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ e(X, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ e("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const Ld = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], si = {
  cash: Sa,
  bank: Pa,
  wallet: Ma
};
function Fd({
  label: t,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: s = !1,
  onPress: i,
  state: l = "idle",
  className: d,
  id: c,
  style: m,
  ref: p,
  ...h
}) {
  const { hidden: f } = me(), b = l === "loading", k = si[n], { isPressed: g, pressProps: v } = I({ onPress: i, disabled: b }), x = [
    t,
    o("fund.balanceWord"),
    s ? o("sr.fundHasDraft") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), y = [
    "mds-card-shell",
    "mds-fund-card",
    g ? "mds-card-shell--pressed" : "",
    b ? "mds-fund-card--loading" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: p,
      type: "button",
      id: c,
      style: m,
      className: y,
      "aria-label": x,
      disabled: b,
      "data-ds-check": "fund-card",
      ...v,
      ...h,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ e(W, { size: "sm", children: /* @__PURE__ */ e(k, { size: 16 }) }),
          /* @__PURE__ */ e("span", { className: "mds-fund-card-name mds-type-body-strong", children: t }),
          s ? /* @__PURE__ */ e("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-fund-card-balance", children: b ? /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ e(H, { variant: "hero" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] }) : f ? /* @__PURE__ */ e(X, { value: a, size: "lg" }) : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ e(X, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ e("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const Dd = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function Tt(t) {
  if (t == null) return null;
  const n = String(t).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function ii({
  value: t,
  total: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const { hidden: c } = me(), m = c && a !== "loading", p = a === "loading", h = Tt(t), f = Tt(n), b = f !== null && f > 0 && h !== null && h >= 0, k = b ? Math.min(h, f) : 0, g = b ? f : 1, v = Math.round(k / g * 1e3) / 10, x = Math.max(g - k, 0), y = [
    "mds-payment-progress",
    m ? "mds-payment-progress--hidden" : "",
    p ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: y,
      role: m || p ? void 0 : "progressbar",
      "aria-label": o("sr.debtProgress", {
        paid: ne(t, { texts: O() }).aria,
        total: ne(n, { texts: O() }).aria
      }),
      "aria-valuenow": m || p ? void 0 : v,
      "aria-valuemin": m || p ? void 0 : 0,
      "aria-valuemax": m || p ? void 0 : 100,
      "aria-busy": p || void 0,
      ...d,
      children: m ? /* @__PURE__ */ e("span", { className: "mds-payment-progress-hidden mds-type-caption", children: O().hidden }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ e("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ e(
          "span",
          {
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${v}%` }
          }
        ) }),
        /* @__PURE__ */ u("span", { className: "mds-payment-progress-line", children: [
          o("payment.paid"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(X, { value: k / 1e3 }) }),
          " · ",
          o("payment.remaining"),
          " ",
          /* @__PURE__ */ e("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ e(X, { value: x / 1e3 }) })
        ] })
      ] })
    }
  );
}
const Rd = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function Ed({
  label: t,
  value: n,
  debt: a,
  caption: r,
  paid: s,
  total: i,
  tone: l,
  markTone: d,
  action: c,
  onPress: m,
  state: p = "idle",
  className: h,
  id: f,
  style: b,
  ref: k,
  ...g
}) {
  const { hidden: v } = me(), x = p === "loading", { isPressed: y, pressProps: N } = I({ onPress: m, disabled: x }), A = a === "owed-to-you" ? "forYou" : "againstYou";
  if (x)
    return /* @__PURE__ */ e("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: f, style: b, ref: k, children: /* @__PURE__ */ u("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ e(W, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] }) });
  const B = [
    t,
    ne(n, { debt: A, texts: O() }).aria,
    r,
    s !== void 0 && i !== void 0 ? o("sr.debtProgress", {
      paid: ne(s, { texts: O() }).aria,
      total: ne(i, { texts: O() }).aria
    }) : "",
    l === "overdue" ? o("debt.overdue") : "",
    l === "done" ? o("debt.settled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), w = [
    "mds-card-shell",
    "mds-debt-card",
    y ? "mds-card-shell--pressed" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: k,
      type: "button",
      id: f,
      style: b,
      className: w,
      "aria-label": B,
      "data-ds-check": "debt-card",
      ...N,
      ...g,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-debt-card-head", children: [
          /* @__PURE__ */ e(W, { tone: d, value: t }),
          /* @__PURE__ */ u("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: t }),
            r ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ u("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(X, { value: n, debt: A }) }),
            l === "overdue" ? /* @__PURE__ */ e(se, { tone: "waiting", label: o("debt.overdue") }) : null,
            l === "done" ? /* @__PURE__ */ e(se, { tone: "done", label: o("debt.settled") }) : null
          ] })
        ] }),
        !v && s !== void 0 && i !== void 0 && l !== "done" ? /* @__PURE__ */ e("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ e(ii, { value: s, total: i }) }) : null,
        l !== "done" && c ? /* @__PURE__ */ e("span", { className: "mds-debt-card-action", children: c }) : null
      ]
    }
  );
}
const Od = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function Ht({
  label: t,
  counted: n,
  value: a,
  loading: r
}) {
  return /* @__PURE__ */ u("span", { className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ e("span", { className: "mds-debt-summary-label mds-type-label", children: t }),
    r ? /* @__PURE__ */ e(H, { variant: "hero" }) : /* @__PURE__ */ e(X, { value: a, size: "lg" }),
    r ? /* @__PURE__ */ e(H, { variant: "caption" }) : /* @__PURE__ */ e("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function zd({
  forYou: t,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const c = a === "loading", m = [
    o("debt.forYou"),
    ne(t.value, { texts: O() }).aria,
    t.counted
  ].join(" "), p = [
    o("debt.againstYou"),
    ne(n.value, { texts: O() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-debt-summary", c ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${m}. ${p}.`,
      "data-ds-check": "debt-summary",
      ...d,
      children: [
        /* @__PURE__ */ e(Ht, { label: o("debt.forYou"), counted: t.counted, value: t.value, loading: c }),
        /* @__PURE__ */ e(Ht, { label: o("debt.againstYou"), counted: n.counted, value: n.value, loading: c })
      ]
    }
  );
}
const qd = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function oi(t) {
  return o(`badge.${t}`);
}
function _d({
  label: t,
  caption: n,
  value: a,
  time: r,
  tone: s,
  badge: i,
  cancelled: l = !1,
  action: d,
  onPress: c,
  state: m = "idle",
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const g = m === "loading", { isPressed: v, pressProps: x } = I({ onPress: c, disabled: g });
  if (g)
    return /* @__PURE__ */ e("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: h, style: f, ref: b, children: /* @__PURE__ */ u("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ e(W, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] }),
      /* @__PURE__ */ e("span", { className: "mds-order-card-head", children: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] }) });
  const y = [
    t,
    n,
    a != null ? ne(a, { texts: O() }).aria : "",
    r,
    i ? i.props.label ?? "" : s ? oi(s) : "",
    l ? o("badge.cancelled") : ""
  ].filter(Boolean).join(o("sr.listSeparator")), N = [
    "mds-card-shell",
    "mds-order-card",
    v ? "mds-card-shell--pressed" : "",
    l ? "mds-order-card--cancelled" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: b,
      type: "button",
      id: h,
      style: f,
      className: N,
      "aria-label": y,
      "data-ds-check": "order-card",
      ...x,
      ...k,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ e(W, { value: t }),
          /* @__PURE__ */ u("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ e("span", { className: "mds-order-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ e(X, { value: a }) }) : null
        ] }),
        r || s || i ? /* @__PURE__ */ u("span", { className: "mds-order-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ft, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: r }),
          i ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: i }) : s ? /* @__PURE__ */ e("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ e(se, { tone: s }) }) : null
        ] }) : null,
        !l && d ? /* @__PURE__ */ e("span", { className: "mds-order-card-action", children: d }) : null
      ]
    }
  );
}
const Yd = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function di(t) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function li(t, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], s = n < 3 ? t - 1 : t;
  return (s + Math.floor(s / 4) - Math.floor(s / 100) + Math.floor(s / 400) + r[n - 1] + a) % 7;
}
function Ud({
  items: t,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: s,
  state: i = "idle",
  className: l,
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const h = i === "loading";
  return /* @__PURE__ */ e(
    "div",
    {
      ref: m,
      id: d,
      style: c,
      role: "radiogroup",
      className: ["mds-week-strip", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...p,
      children: t.map((f) => {
        const b = di(f.date);
        if (!b) return null;
        const k = li(b.y, b.m, b.d), g = n === f.date, v = a === f.date, x = f.items ?? 0, y = o(`day.${k}`) ?? String(k), N = o(`month.${b.m}`) ?? String(b.m), A = [
          `${y} ${b.d} ${N}`,
          v ? o("sr.weekStripToday") : "",
          x > 0 ? o("sr.weekStripItems", { counted: x }) : ""
        ].filter(Boolean).join(o("sr.listSeparator"));
        return /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": g,
            "aria-label": A,
            className: [
              "mds-week-strip-day",
              g ? "mds-week-strip-day--selected" : "",
              v ? "mds-week-strip-day--today" : ""
            ].filter(Boolean).join(" "),
            onClick: () => s?.(f.date),
            children: [
              /* @__PURE__ */ e("span", { className: "mds-week-strip-name mds-type-micro", children: y }),
              /* @__PURE__ */ e("span", { className: "mds-week-strip-mark", children: b.d }),
              !h && x > 0 ? /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: x <= 3 ? Array.from({ length: x }, (B, w) => /* @__PURE__ */ e("span", { className: "mds-week-strip-dot" }, w)) : /* @__PURE__ */ e("span", { className: "mds-week-strip-count mds-type-micro", children: x }) }) : /* @__PURE__ */ e("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
            ]
          },
          f.date
        );
      })
    }
  );
}
const Wd = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function ci(t) {
  const n = `badge.${t}`;
  return o(n);
}
const Se = 64;
function mi(t) {
  return gn({ h: t, m: 0 });
}
function Gd({
  items: t,
  min: n = 8,
  max: a = 20,
  now: r,
  state: s = "idle",
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = s === "loading", h = Array.from({ length: Math.max(0, a - n) }, (g, v) => n + v), f = (g) => (g / 60 - n) * Se;
  if (!p && t.length === 0)
    return /* @__PURE__ */ e(Ke, { label: o("agenda.emptyDay") });
  const b = [...t].sort((g, v) => g.hour * 60 + (g.startMinutes ?? 0) - (v.hour * 60 + (v.startMinutes ?? 0))), k = [];
  return b.forEach((g, v) => {
    const x = g.hour * 60 + (g.startMinutes ?? 0), y = g.minutes ? x + g.minutes : x, N = k.find((A) => x < A.end && y > A.start);
    N ? (N.items.push(v), N.end = Math.max(N.end, y)) : k.push({ start: x, end: y, items: [v] });
  }), /* @__PURE__ */ u(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      className: ["mds-day-timeline", p ? "mds-day-timeline--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: h.map((g) => /* @__PURE__ */ e("div", { className: "mds-day-timeline-hour", children: mi(g) }, g)) }),
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": o("sr.timelineItems"),
            style: { height: h.length * Se },
            children: p ? /* @__PURE__ */ e("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: Se, insetInline: 0, height: Se * 1.5 }, children: /* @__PURE__ */ e(H, { variant: "body" }) }) : /* @__PURE__ */ u(Y, { children: [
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
                      height: Math.max(g.end - g.start, 0) * (Se / 60)
                    },
                    children: g.items.map((x, y) => {
                      const N = b[x], A = N.hour * 60 + (N.startMinutes ?? 0), B = N.minutes ? A + N.minutes : A, w = [
                        N.time,
                        N.label,
                        N.tone && N.tone !== "neutral" ? ci(N.tone) : ""
                      ].filter(Boolean).join(o("sr.listSeparator"));
                      return N.minutes ? /* @__PURE__ */ u(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": w,
                          className: [
                            "mds-day-timeline-block",
                            `mds-day-timeline-block--${N.tone ?? "neutral"}`
                          ].join(" "),
                          style: {
                            /* Inside the lane each block takes its horizontal
                               share and sits at ITS start (lane-relative top);
                               m24 passes because siblings in one horizontal
                               band are same-duration only when the app says so
                               — mixed heights here are the data, not the row. */
                            top: f(A) - f(g.start),
                            insetInlineStart: `${y * v}%`,
                            width: `calc(${v}% - ${y === 0 ? 0 : 4}px)`,
                            height: Math.max((B - A) * (Se / 60), 32)
                          },
                          onClick: () => N.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-title", children: N.label }),
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-block-time", children: N.time })
                          ]
                        },
                        x
                      ) : /* @__PURE__ */ u(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": w,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: f(A) - f(g.start),
                            insetInlineStart: `${y * v}%`,
                            maxWidth: `${v}%`
                          },
                          onClick: () => N.onPress?.(),
                          children: [
                            /* @__PURE__ */ e("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
                            /* @__PURE__ */ u("span", { className: "mds-day-timeline-moment-chip", children: [
                              N.time ? `${N.time} · ` : "",
                              N.label
                            ] })
                          ]
                        },
                        x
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
const Qd = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function Xd({
  items: t,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = n === "loading", c = t.filter((m) => m.rows.length > 0);
  return d ? /* @__PURE__ */ e("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: r, style: s, ref: i, ...l, children: [0, 1].map((m) => /* @__PURE__ */ u("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
    /* @__PURE__ */ u(ge, { children: [
      /* @__PURE__ */ e(Ne, { label: "…", leading: /* @__PURE__ */ e(H, { variant: "mark" }), value: /* @__PURE__ */ e(H, { variant: "caption" }) }),
      /* @__PURE__ */ e(Ne, { label: "…", leading: /* @__PURE__ */ e(H, { variant: "mark" }), value: /* @__PURE__ */ e(H, { variant: "caption" }) })
    ] })
  ] }, m)) }) : c.length === 0 ? /* @__PURE__ */ e(Ke, { label: o("agenda.emptyAll") }) : /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-agenda-list", a].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...l,
      children: c.map((m) => /* @__PURE__ */ u("div", { className: "mds-agenda-list-group", children: [
        /* @__PURE__ */ u("h4", { className: "mds-agenda-list-heading", children: [
          /* @__PURE__ */ e("span", { children: m.label }),
          /* @__PURE__ */ u("span", { className: "mds-agenda-list-count", children: [
            o("sr.listSeparator"),
            m.rows.length
          ] })
        ] }),
        /* @__PURE__ */ e(ge, { children: m.rows.map((p) => /* @__PURE__ */ e(
          Ne,
          {
            label: p.label,
            caption: p.caption,
            value: /* @__PURE__ */ e("bdi", { dir: "ltr", children: p.time }),
            trailing: p.badge ?? (p.tone ? /* @__PURE__ */ e(se, { tone: p.tone }) : void 0),
            onPress: p.onPress
          },
          `${p.label}-${p.time}`
        )) })
      ] }, m.label))
    }
  );
}
const Kd = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function Jd({
  items: t,
  value: n,
  step: a,
  onChange: r,
  state: s = "idle",
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = s === "loading", h = t.some((f) => f.slots.length > 0);
  return !p && !h ? /* @__PURE__ */ e(Ke, { label: o("slot.empty") }) : /* @__PURE__ */ e(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      className: ["mds-slot-picker", i].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...m,
      children: t.map((f) => /* @__PURE__ */ u("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ e("p", { className: "mds-slot-picker-group-label", children: f.label }),
        p ? /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (b, k) => /* @__PURE__ */ e(H, { variant: "caption" }, k)) }) : /* @__PURE__ */ e("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": f.label, children: f.slots.map((b) => {
          const k = f.disabled?.includes(b) ?? !1, g = n === b;
          return /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": g,
              "aria-label": k ? `${b} ${o("sr.slotUnavailable")}` : b,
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
const el = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function ui({
  items: t,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = Math.max(0, Math.min(n, t.length - 1)), c = t[d]?.label ?? "", m = [
    o("sr.statusTrackStages"),
    o("sr.statusTrackStep", { n: d + 1, m: t.length }),
    c
  ].join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "group",
      "aria-label": m,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      ...l,
      children: /* @__PURE__ */ e("div", { className: "mds-status-track-row", "aria-hidden": "true", children: t.map((p, h) => {
        const f = h === d ? "current" : h < d ? "done" : "", b = h === d && p.tone === "problem";
        return /* @__PURE__ */ u(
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
const tl = ["early", "mid", "last", "problem"];
function hi(t) {
  const n = `badge.${t}`;
  return o(n);
}
function nl({
  label: t,
  caption: n,
  time: a,
  tone: r,
  badge: s,
  driver: i,
  action: l,
  onPress: d,
  state: c = "idle",
  className: m,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const k = c === "loading", { isPressed: g, pressProps: v } = I({ onPress: d, disabled: k });
  if (k)
    return /* @__PURE__ */ e("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: p, style: h, ref: f, children: /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ e(W, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] }) });
  const x = [
    `${o("delivery.to")} ${t}`,
    n,
    a,
    s ? s.props.label ?? "" : "",
    r && r !== "neutral" ? hi(r) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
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
        m
      ].filter(Boolean).join(" "),
      "aria-label": x,
      "data-ds-check": "delivery-request-card",
      ...v,
      ...b,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-head", children: [
          i ? /* @__PURE__ */ e(W, { value: i }) : /* @__PURE__ */ e(W, { children: /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ e(In, { size: 24 }) }) }),
          /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-type-body-strong", children: `${o("delivery.to")} ${t}` }),
            n ? /* @__PURE__ */ e("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          s || (r ? /* @__PURE__ */ e(se, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ft, { size: 16 }) }),
          /* @__PURE__ */ e("span", { children: a })
        ] }) : null,
        l ? /* @__PURE__ */ e("span", { className: "mds-delivery-request-card-action", children: l }) : null
      ]
    }
  );
}
const al = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function rl({
  label: t,
  caption: n,
  value: a,
  inList: r = !0,
  result: s,
  accept: i,
  reject: l,
  state: d = "idle",
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const b = d === "rejected", k = d === "accepting", g = d === "loading", v = [
    o("quote.offerFrom", { label: t }),
    o("quote.approved"),
    ne(a, { texts: O() }).aria,
    o("quote.resultSentence"),
    b ? o("quote.rejected") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "div",
    {
      ref: h,
      id: m,
      style: p,
      role: "group",
      "aria-label": v,
      className: [
        "mds-card-shell",
        "mds-quote-card",
        b ? "mds-quote-card--rejected" : "",
        g ? "mds-quote-card--loading" : "",
        c
      ].filter(Boolean).join(" "),
      "data-ds-check": "quote-card",
      ...f,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ e(W, { tone: "done", value: t }),
          /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-quote-card-title mds-type-body-strong", children: t }),
            n ? /* @__PURE__ */ e("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            b ? /* @__PURE__ */ e(se, { tone: "neutral", label: o("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ e(X, { value: a, size: "lg" }),
          /* @__PURE__ */ e("span", { className: "mds-quote-card-result mds-type-caption", children: s ?? o("quote.resultSentence") })
        ] }),
        r && !b ? /* @__PURE__ */ u("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ e("span", { "aria-hidden": k || void 0, className: k ? "mds-quote-card--await" : "", children: i }),
          l
        ] }) : null
      ]
    }
  );
}
const sl = ["inList", "inSheet", "accepting", "rejected"];
function pi({ className: t, ...n }) {
  return /* @__PURE__ */ e(
    ui,
    {
      className: ["mds-job-track", t].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const il = ["running", "problem"];
function ol({
  label: t,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: s,
  result: i,
  decided: l,
  state: d = "idle",
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const b = d === "loading", k = t ?? o("issue.title"), g = [
    k,
    ...n.map((v) => `${v.key}: ${v.value}`),
    a === "driver" ? o("issue.awaitingOwner") : ""
  ].join(o("sr.listSeparator") + " ");
  return /* @__PURE__ */ e(
    ge,
    {
      ref: h,
      id: m,
      style: p,
      role: "group",
      "aria-label": g,
      className: ["mds-issue-proposal-card", b ? "mds-issue-proposal-card--loading" : "", c].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...f,
      children: b ? /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) }),
        /* @__PURE__ */ u(Ye, { children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ u("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Za, { size: 20 }) }),
          /* @__PURE__ */ e("span", { children: k })
        ] }),
        /* @__PURE__ */ e(Ye, { children: /* @__PURE__ */ e("dl", { className: "mds-issue-proposal-card-list", children: n.map((v) => /* @__PURE__ */ u("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ e("dt", { className: "mds-type-caption", children: v.key }),
          /* @__PURE__ */ e("dd", { className: "mds-type-body", children: v.value })
        ] }, v.key)) }) }),
        a === "owner" ? l !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: l }) : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ u("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            s
          ] }),
          i ? /* @__PURE__ */ e("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: i }) : null
        ] }) : /* @__PURE__ */ e(se, { tone: "waiting", label: o("issue.awaitingOwner") })
      ] })
    }
  );
}
const dl = ["owner", "driver", "decided", "loading"];
function fi(t) {
  return `+962${t.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function bi({
  value: t,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: s = !1,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = fi(t);
  return s ? /* @__PURE__ */ u(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      className: ["mds-contact-bar", "mds-contact-bar--locked", i].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      "aria-label": o("contact.marketNote"),
      ...m,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ e("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
          /* @__PURE__ */ e("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
        ] }),
        r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null
      ]
    }
  ) : /* @__PURE__ */ u(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      className: [
        "mds-contact-bar",
        a === "large" ? "mds-contact-bar--large" : "",
        i
      ].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      ...m,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ u(
            "a",
            {
              className: "mds-button mds-button--secondary mds-button--sm mds-contact-bar-link",
              href: `tel:${p}`,
              "aria-label": o("sr.contactCall", { name: n }),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(rr, { size: 20 }) }),
                o("contact.call")
              ]
            }
          ),
          /* @__PURE__ */ u(
            "a",
            {
              className: "mds-button mds-button--secondary mds-button--sm mds-contact-bar-link",
              href: `https://wa.me/${p.replace("+", "")}`,
              target: "_blank",
              rel: "noreferrer",
              "aria-label": o("sr.contactWhatsapp", { name: n }),
              children: [
                /* @__PURE__ */ e("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ir, { size: 20 }) }),
                o("contact.whatsapp")
              ]
            }
          )
        ] }),
        r ? /* @__PURE__ */ e("span", { className: "mds-contact-bar-note mds-type-caption", children: o("contact.marketNote") }) : null
      ]
    }
  );
}
const ll = ["plain", "market", "driver", "locked"];
function cl({
  mode: t,
  value: n,
  onChange: a,
  error: r,
  readOnly: s = !1,
  density: i = "regular",
  action: l,
  state: d = "idle",
  className: c,
  id: m,
  style: p,
  ref: h,
  ...f
}) {
  const b = d === "loading", k = !!n, g = [
    o("evidence.title"),
    t === "photo" ? o(k ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    t === "code" ? o(n ? "evidence.entered" : "evidence.codeLabel") : "",
    t === "owner" ? o("evidence.ownerSentence") : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "div",
    {
      ref: h,
      id: m,
      style: p,
      role: "group",
      "aria-label": g,
      className: [
        "mds-evidence-slot",
        i === "large" ? "mds-evidence-slot--large" : "",
        b ? "mds-evidence-slot--loading" : "",
        c
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...f,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-evidence-slot-title", children: o("evidence.title") }),
        b ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ e(H, { variant: "body" }) }) : t === "photo" ? k ? /* @__PURE__ */ u("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ e("img", { className: "mds-media-fill", src: n, alt: o("evidence.photoTaken") }),
          s ? null : /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": o("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ e(zt, { size: 20 })
            }
          )
        ] }) : s ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: o("evidence.photoMissing") }) }) : /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": o("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Yt, { size: 24 }) }),
              /* @__PURE__ */ e("span", { children: o("evidence.takePhoto") })
            ]
          }
        ) : t === "code" ? s ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? o("evidence.entered") : "—" }) : /* @__PURE__ */ e(
          Te,
          {
            label: o("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (v) => a?.(v)
          }
        ) : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ e("span", { className: "mds-evidence-slot-owner mds-type-body", children: o("evidence.ownerSentence") }),
          !s && l ? /* @__PURE__ */ e("span", { className: "mds-evidence-slot-action", children: l }) : null
        ] })
      ]
    }
  );
}
const ml = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function $t({
  label: t,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = !!(n && n.trim()), c = d ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
  return /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-location-slot", a].filter(Boolean).join(" "),
      "data-ds-check": "location-slot",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(dr, { size: 20 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ e("span", { className: "mds-location-slot-key mds-type-label", children: t }),
          /* @__PURE__ */ e("span", { className: "mds-location-slot-address", children: d ? n : "—" })
        ] }),
        c ? /* @__PURE__ */ u(
          "a",
          {
            className: "mds-location-slot-link",
            href: c,
            target: "_blank",
            rel: "noreferrer",
            "aria-label": o("sr.openMaps"),
            children: [
              o("location.openMaps"),
              /* @__PURE__ */ e("span", { "aria-hidden": "true", children: /* @__PURE__ */ e(Qe, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const ul = ["origin", "destination", "empty"];
function hl({
  label: t,
  origin: n,
  destination: a,
  owner: r,
  phone: s,
  items: i,
  value: l,
  stage: d = "active",
  evidence: c = !1,
  action: m,
  quote: p,
  proposal: h,
  state: f = "idle",
  className: b,
  id: k,
  style: g,
  ref: v,
  ...x
}) {
  return f === "loading" ? /* @__PURE__ */ u("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: k, style: g, ref: v, ...x, children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "caption" }) }),
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(H, { variant: "body" }) })
  ] }) : /* @__PURE__ */ u(
    "div",
    {
      ref: v,
      id: k,
      style: g,
      className: ["mds-driver-job", b].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...x,
      children: [
        /* @__PURE__ */ e("h3", { className: "mds-driver-job-title", children: `${o("delivery.to")} ${t}` }),
        /* @__PURE__ */ e($t, { label: o("delivery.fromWord"), value: n }),
        /* @__PURE__ */ e($t, { label: o("delivery.to"), value: a }),
        /* @__PURE__ */ e(bi, { value: s, label: r, density: "large" }),
        /* @__PURE__ */ e(pi, { items: i, value: l }),
        d === "awaiting-owner" && h ? /* @__PURE__ */ e("div", { className: "mds-driver-job-action", children: h }) : /* @__PURE__ */ u("div", { className: "mds-driver-job-action", children: [
          d === "quoting" ? p : null,
          d === "active" && c ? c : null,
          m
        ] })
      ]
    }
  );
}
const pl = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], gi = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, ki = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function fl({
  tone: t,
  caption: n,
  children: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const c = o(gi[t]), m = a ?? (t === "waiting" ? o("driver.pendingSentence") : null);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      role: "group",
      "aria-label": [c, m ?? "", t === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...d,
      children: [
        /* @__PURE__ */ e(se, { tone: ki[t], label: c }),
        m ? /* @__PURE__ */ e("p", { className: "mds-driver-approval-sentence mds-type-body", children: m }) : null,
        t === "rejected" ? /* @__PURE__ */ e(Ye, { children: /* @__PURE__ */ e("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const bl = ["waiting", "approved", "rejected"];
function gl({
  label: t,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: s,
  image: i,
  unavailable: l = !1,
  locked: d = !1,
  onPress: c,
  state: m = "idle",
  className: p,
  id: h,
  style: f,
  ref: b,
  ...k
}) {
  const g = m === "loading", { isPressed: v, pressProps: x } = I({ onPress: c, disabled: g });
  if (g)
    return /* @__PURE__ */ u("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: h, style: f, children: [
      /* @__PURE__ */ e("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ e(H, { variant: "body" }) }),
      /* @__PURE__ */ u("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ e(H, { variant: "body" }),
        /* @__PURE__ */ e(H, { variant: "caption" })
      ] })
    ] });
  const y = [
    t,
    l ? o("listing.unavailable") : d ? "" : n !== void 0 ? ne(n, { texts: O() }).aria : "",
    l || d || n !== void 0 ? `${a ?? ""}` : "",
    s ?? ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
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
      "aria-label": y,
      "data-ds-check": "listing-card",
      ...x,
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
        ) : /* @__PURE__ */ e(W, { value: s }) }),
        /* @__PURE__ */ u("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ e("span", { className: "mds-listing-card-title", children: t }),
          l ? /* @__PURE__ */ e(se, { tone: "neutral", label: o("listing.unavailable") }) : d ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ u("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: o("listing.from") }) : null,
            /* @__PURE__ */ e("span", { className: "mds-number-lg", children: ne(n, { texts: O() }).display }),
            a ? /* @__PURE__ */ e("span", { className: "mds-listing-card-unit", children: o("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          s ? /* @__PURE__ */ u("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ e(W, { value: s, size: "sm" }),
            /* @__PURE__ */ e("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: s })
          ] }) : null
        ] })
      ]
    }
  );
}
const kl = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], de = 1, it = 4, Fe = 1.5, vi = 2, xi = 8, De = (t, n, a) => Math.min(a, Math.max(n, t));
function vl({
  items: t,
  value: n,
  onChange: a,
  mode: r = "inline",
  onDismiss: s,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = F(null), h = Math.max(0, Math.min(n ?? 0, t.length - 1)), f = t.length <= 1;
  Q(() => {
    const g = p.current;
    if (!g) return;
    const v = g.children[h];
    v && typeof g.scrollTo == "function" && g.scrollTo({ left: v.offsetLeft, behavior: "smooth" });
  }, [h]);
  const b = () => {
    const g = p.current;
    if (!g || !a) return;
    const v = Math.round(g.scrollLeft / Math.max(g.clientWidth, 1));
    v !== h && v >= 0 && v < t.length && a(v);
  }, k = (g) => {
    const v = h + g;
    v >= 0 && v < t.length && a?.(v);
  };
  return r === "viewer" ? /* @__PURE__ */ e(
    yi,
    {
      items: t,
      current: h,
      onChange: a,
      onDismiss: s,
      className: i,
      id: l,
      style: d,
      ref: c,
      ...m
    }
  ) : /* @__PURE__ */ u(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      role: "region",
      "aria-roledescription": o("sr.galleryRegion"),
      className: ["mds-gallery", f ? "mds-gallery--single" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...m,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-strip", ref: p, onScroll: f ? void 0 : b, children: t.map((g, v) => /* @__PURE__ */ e(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": o("gallery.imageOf", { current: v + 1, total: t.length }) + (g.caption ? `${o("sr.listSeparator")}${g.caption}` : ""),
            children: /* @__PURE__ */ e("img", { className: "mds-gallery-photo", src: g.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${g.value}-${v}`
        )) }),
        f ? null : /* @__PURE__ */ u(Y, { children: [
          /* @__PURE__ */ e("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: t.map((g, v) => /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-gallery-dot", v === h ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${g.value}-dot-${v}`
          )) }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => k(-1), children: o("gallery.prev") }),
          /* @__PURE__ */ e("button", { type: "button", className: "mds-gallery-nav", onClick: () => k(1), children: o("gallery.next") })
        ] })
      ]
    }
  );
}
function yi({
  items: t,
  current: n,
  onChange: a,
  onDismiss: r,
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const [m, p] = S(de), [h, f] = S({ x: 0, y: 0 }), [b, k] = S("loading"), [g, v] = S(0), [x, y] = S(!1), N = F(null), A = F(null), B = F(/* @__PURE__ */ new Map()), w = F(0), M = F(de), P = F(0), T = F(null);
  Q(() => (A.current = document.activeElement, N.current?.focus(), () => {
    const L = A.current;
    L instanceof HTMLElement && L.focus();
  }), []);
  const j = (L) => {
    if (m !== de) return;
    const D = n + L;
    D >= 0 && D < t.length && (a?.(D), k("loading"));
  }, C = (L) => {
    p((D) => {
      const _ = De(D * L, de, it);
      return _ === de && f({ x: 0, y: 0 }), _;
    });
  }, Z = () => {
    x || (y(!0), window.setTimeout(() => r?.(), 200));
  };
  Q(() => {
    const L = (D) => {
      D.key === "Escape" ? (D.stopPropagation(), Z()) : D.key === "+" || D.key === "=" ? C(Fe) : D.key === "-" ? C(1 / Fe) : D.key === "ArrowLeft" ? j(1) : D.key === "ArrowRight" && j(-1);
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [m, n]);
  const R = (L) => {
    if (B.current.set(L.pointerId, { x: L.clientX, y: L.clientY }), B.current.size === 2) {
      const [D, _] = Array.from(B.current.values());
      w.current = Math.hypot(D.x - _.x, D.y - _.y), M.current = m, T.current = null;
    } else
      T.current = { x: L.clientX, y: L.clientY, zoom: m, pan: h, t: performance.now() };
  }, q = (L) => {
    if (!B.current.has(L.pointerId)) return;
    if (B.current.set(L.pointerId, { x: L.clientX, y: L.clientY }), B.current.size >= 2 && w.current > xi) {
      const [E, ee] = Array.from(B.current.values()), ce = Math.hypot(E.x - ee.x, E.y - ee.y);
      p(De(M.current * ce / w.current, de, it));
      return;
    }
    const D = T.current;
    if (!D) return;
    const _ = L.clientX - D.x, $ = L.clientY - D.y;
    if (D.zoom > de) {
      const E = (D.zoom - 1) * 160, ee = (D.zoom - 1) * 120;
      f({ x: De(D.pan.x + _, -E, E), y: De(D.pan.y + $, -ee, ee) });
      return;
    }
    Math.abs($) > Math.abs(_) && v(Math.max(0, $));
  }, G = (L) => {
    const D = B.current.delete(L.pointerId);
    if (B.current.size > 0) return;
    const _ = T.current;
    if (T.current = null, !D || !_) return;
    const $ = L.clientX - _.x, E = L.clientY - _.y;
    if (_.zoom > de) return;
    if (Math.abs(E) > Math.abs($)) {
      const ce = Math.max(1, performance.now() - _.t), we = E > 0 && E / ce >= 0.6;
      E > 0 && (E > 234 || we) && Z(), v(0);
      return;
    }
    if (Math.abs($) > 40) {
      j($ > 0 ? 1 : -1);
      return;
    }
    const ee = performance.now();
    if (ee - P.current < 300) {
      const ce = m === de ? vi : de;
      p(ce), f(ce === de ? { x: 0, y: 0 } : h), P.current = 0;
    } else
      P.current = ee;
  }, V = t[n], U = g > 0 ? `translateY(${g}px)` : "";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: i,
      style: l,
      role: "dialog",
      "aria-modal": "true",
      "aria-label": o("editor.photos"),
      className: [
        "mds-gallery-viewer",
        x ? "mds-gallery-viewer--closing" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...c,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(g / 600, 0.8) } }),
        /* @__PURE__ */ u(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: U },
            onPointerDown: R,
            onPointerMove: q,
            onPointerUp: G,
            onPointerCancel: G,
            children: [
              b === "failed" ? /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ e(qt, { size: 24 }),
                /* @__PURE__ */ e("span", { className: "mds-type-caption", children: o("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ e(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: V?.value,
                  alt: o("gallery.imageOf", { current: n + 1, total: t.length }) + (V?.caption ? `${o("sr.listSeparator")}${V.caption}` : ""),
                  style: { transform: `translate(${h.x}px, ${h.y}px) scale(${m})` },
                  onLoad: () => k("loaded"),
                  onError: () => k("failed")
                }
              ),
              b === "loading" ? /* @__PURE__ */ e("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ e("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${t.length}` }),
          /* @__PURE__ */ e(J, { label: o("gallery.close"), onPress: Z, className: "mds-gallery-viewer-close", ref: N, children: /* @__PURE__ */ e(ht, { size: 20 }) })
        ] }),
        /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ e(
            J,
            {
              label: o("gallery.zoomOut"),
              disabled: m <= de,
              onPress: () => C(1 / Fe),
              children: /* @__PURE__ */ e(br, { size: 24 })
            }
          ),
          /* @__PURE__ */ e(
            J,
            {
              label: o("gallery.zoomIn"),
              disabled: m >= it,
              onPress: () => C(Fe),
              children: /* @__PURE__ */ e(pr, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const xl = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function yl({
  items: t,
  locked: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  return n ? /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      "aria-label": o("tier.tableName"),
      className: ["mds-price-tier-table-locked", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ e("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
      ]
    }
  ) : /* @__PURE__ */ u(
    "table",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-price-tier-table", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...l,
      children: [
        /* @__PURE__ */ e("caption", { children: o("tier.tableName") }),
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ u("tr", { children: [
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.from") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.to") }),
          /* @__PURE__ */ e("th", { scope: "col", children: o("tier.pricePerUnit") })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: t.map((d, c) => {
          const m = c === t.length - 1;
          return /* @__PURE__ */ u("tr", { children: [
            /* @__PURE__ */ e("td", { children: d.from }),
            /* @__PURE__ */ e("td", { children: m || d.to === void 0 ? o("tier.andAbove") : d.to }),
            /* @__PURE__ */ e("td", { children: ne(d.price, { texts: O() }).display })
          ] }, `${d.from}-${c}`);
        }) })
      ]
    }
  );
}
const Nl = ["plain", "locked"];
function Zt(t) {
  return t === 1 ? o("supplier.oneOffer") : t === 2 ? o("supplier.twoOffers") : t >= 3 && t <= 10 ? o("supplier.offers", { n: t }) : o("supplier.offersMany", { n: t });
}
function wl({
  label: t,
  caption: n,
  items: a,
  approved: r = !1,
  state: s = "idle",
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  const p = s === "loading", h = [
    t,
    r ? o("quote.approved") : "",
    n ?? "",
    a !== void 0 ? Zt(a) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    "div",
    {
      ref: c,
      id: l,
      style: d,
      "aria-label": h,
      className: ["mds-supplier-header", p ? "mds-supplier-header--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...m,
      children: p ? /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ e(W, { children: /* @__PURE__ */ e(H, { variant: "mark" }) }),
        /* @__PURE__ */ u("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e(H, { variant: "body" }),
          /* @__PURE__ */ e(H, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ e(W, { value: t, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ u("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ e("h1", { className: "mds-supplier-header-name", children: t }),
          n || a !== void 0 ? /* @__PURE__ */ e("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? Zt(a) : ""].filter(Boolean).join(` ${o("sr.listSeparator")} `) }) : null
        ] })
      ] })
    }
  );
}
const Sl = ["plain", "approved", "loading"];
function Al({
  items: t,
  value: n,
  caption: a,
  onDismiss: r,
  onChange: s,
  save: i,
  className: l,
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const [h, f] = S(n ?? -1), [b, k] = S(a ?? ""), [g, v] = S(!1), x = () => {
    if (h < 0) {
      v(!0);
      return;
    }
    s?.(h, b);
  };
  return /* @__PURE__ */ e(
    ae,
    {
      label: o("report.title"),
      onDismiss: r,
      className: l,
      id: d,
      style: c,
      ref: m,
      "data-ds-check": "report-sheet",
      ...p,
      children: /* @__PURE__ */ u("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": o("report.title"),
            children: t.map((y, N) => /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": h === N,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  f(N), v(!1);
                },
                children: [
                  /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-label mds-type-body", children: y }),
                  h === N ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { size: 20 }) }) : null
                ]
              },
              y
            ))
          }
        ),
        g ? /* @__PURE__ */ e("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: o("report.chooseReason") }) : null,
        /* @__PURE__ */ e(
          Ie,
          {
            label: o("report.details"),
            caption: o("report.detailsOptional"),
            value: b,
            onChange: k
          }
        ),
        i,
        /* @__PURE__ */ e(
          fe,
          {
            label: o("report.send"),
            onPress: x
          }
        )
      ] })
    }
  );
}
const Pl = ["idle", "chosen", "error"];
function Bl({
  editing: t = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: s,
  tiers: i,
  save: l,
  className: d,
  id: c,
  style: m,
  ref: p,
  ...h
}) {
  const [f, b] = S(n?.label ?? ""), [k, g] = S(n?.unit ?? ""), [v, x] = S(String(n?.price ?? "")), [y, N] = S(n?.mode ?? "single"), [A, B] = S(n?.available ?? !0), [w, M] = S(n?.caption ?? ""), [P, T] = S({}), j = F(null), C = () => {
    const Z = {};
    if (f.trim() || (Z.name = o("editor.nameRequired")), k.trim() || (Z.unit = o("editor.unitRequired")), y === "single" && !v.trim() && (Z.price = o("editor.priceRequired")), T(Z), Object.keys(Z).length > 0) {
      j.current?.focus();
      return;
    }
    r?.({
      label: f.trim(),
      unit: k.trim(),
      mode: y,
      price: y === "single" ? Number(v) : void 0,
      items: n?.items,
      available: A,
      caption: w
    });
  };
  return /* @__PURE__ */ e(
    ae,
    {
      label: o(t ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: d,
      id: c,
      style: m,
      ref: p,
      "data-ds-check": "listing-editor",
      ...h,
      children: /* @__PURE__ */ u("div", { className: "mds-sheet-body", children: [
        s,
        /* @__PURE__ */ e(
          Te,
          {
            label: o("editor.listingName"),
            value: f,
            state: P.name ? "error" : "idle",
            caption: P.name,
            onChange: b
          }
        ),
        /* @__PURE__ */ e(
          Te,
          {
            label: o("editor.unit"),
            value: k,
            placeholder: o("editor.unitHint"),
            state: P.unit ? "error" : "idle",
            caption: P.unit,
            onChange: g
          }
        ),
        /* @__PURE__ */ e(
          gt,
          {
            label: o("editor.priceMode"),
            leading: [
              { value: "single", label: o("editor.singlePrice") },
              { value: "tiers", label: o("editor.tiers") }
            ],
            value: y,
            onChange: (Z) => N(Z)
          }
        ),
        y === "single" ? /* @__PURE__ */ e(
          Wt,
          {
            label: o("editor.pricePerUnit"),
            value: v,
            state: P.price ? "error" : "idle",
            caption: P.price,
            onChange: x
          }
        ) : i,
        /* @__PURE__ */ e(wr, { label: o("editor.available"), selected: A, onChange: B }),
        /* @__PURE__ */ e(
          Ie,
          {
            label: o("editor.description"),
            caption: o("report.detailsOptional"),
            value: w,
            onChange: M
          }
        ),
        l,
        /* @__PURE__ */ e(
          fe,
          {
            label: o(t ? "editor.sendEdit" : "editor.sendReview"),
            onPress: C
          }
        )
      ] })
    }
  );
}
const Ml = ["new", "editing", "tiers", "errors"], Ni = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, wi = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
};
function jl({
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
  const d = o(Ni[t]);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "status",
      "aria-label": [d, t === "rejected" ? n ?? "" : ""].filter(Boolean).join(o("sr.listSeparator")),
      className: ["mds-listing-status", a].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...l,
      children: [
        /* @__PURE__ */ e(se, { tone: wi[t], label: d }),
        t === "rejected" && n ? /* @__PURE__ */ e("span", { className: "mds-listing-status-reason mds-type-caption", children: n }) : null
      ]
    }
  );
}
const Cl = ["waiting", "done", "rejected"];
function Tl({
  label: t,
  caption: n,
  age: a,
  unread: r = !1,
  leading: s,
  onPress: i,
  disabled: l,
  className: d,
  id: c,
  style: m,
  ref: p,
  ...h
}) {
  const f = [
    r ? o("sr.unread") : "",
    t,
    n,
    a ? o("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(o("sr.listSeparator"));
  return /* @__PURE__ */ e(
    Ne,
    {
      label: t,
      caption: n,
      leading: s,
      trailing: /* @__PURE__ */ u("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-age mds-type-caption", children: o("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ e("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: i,
      disabled: l,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", d].filter(Boolean).join(" "),
      id: c,
      style: m,
      ref: p,
      "data-ds-check": "review-queue-item",
      "aria-label": f,
      ...h
    }
  );
}
const Hl = ["unread", "opened", "no-age"];
function $l({
  items: t,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onRetry: s,
  onChange: i,
  className: l,
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const [h, f] = S(() => t.checks.map(() => !1)), [b, k] = S("review"), [g, v] = S([]), [x, y] = S(""), [N, A] = S(!1), B = He(), w = h.length > 0 && h.every(Boolean), M = () => {
    i?.("approve", { reasons: [], text: "" });
  }, P = () => {
    if (g.length === 0 && !x.trim()) {
      A(!0);
      return;
    }
    A(!1), i?.("reject", { reasons: g, text: x });
  };
  return /* @__PURE__ */ e(
    ae,
    {
      label: o("decision.title"),
      onDismiss: r,
      className: l,
      id: d,
      style: c,
      ref: m,
      "data-ds-check": "decision-card",
      ...p,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: b === "review" ? /* @__PURE__ */ u("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ e("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ e(Us, { label: o("decision.before"), children: /* @__PURE__ */ e(ge, { children: t.checks.map((T, j) => /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": h[j] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              f((C) => C.map((Z, R) => R === j ? !Z : Z));
            },
            children: [
              /* @__PURE__ */ e("span", { className: "mds-decision-card-check-label mds-type-body", children: T }),
              h[j] ? /* @__PURE__ */ e("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(ve, { size: 20 }) }) : null
            ]
          },
          T
        )) }) }),
        w ? null : /* @__PURE__ */ e("span", { id: B, className: "mds-decision-card-reason mds-type-caption", children: o("review.tickAllFirst") }),
        /* @__PURE__ */ e(
          fe,
          {
            label: o("review.approve"),
            onPress: M,
            disabled: !w,
            loading: a === "sending",
            describedBy: w ? void 0 : B,
            caption: o("review.reject"),
            onRetry: () => {
              s?.(), k("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ u("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ e(
          nn,
          {
            label: o("review.reject"),
            leading: t.reasons.map((T) => ({ value: T, label: T })),
            value: g,
            onChange: (T) => {
              v(T), A(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          Ie,
          {
            label: o("decision.reason"),
            caption: o(N ? "review.writeReason" : "decision.reasonOptional"),
            value: x,
            state: N ? "error" : "idle",
            onChange: (T) => {
              y(T), T.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          fe,
          {
            label: o("review.sendRejection"),
            onPress: P,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const Zl = ["fresh", "all-checked", "reject", "reject-error"];
function Il({
  items: t,
  label: n,
  caption: a,
  details: r,
  leading: s,
  state: i = "idle",
  onDismiss: l,
  onRetry: d,
  onChange: c,
  className: m,
  id: p,
  style: h,
  ref: f,
  ...b
}) {
  const [k, g] = S("review"), [v, x] = S([]), [y, N] = S(""), [A, B] = S(!1), w = () => {
    c?.("approve", { reasons: [], text: "" });
  }, M = () => {
    if (v.length === 0 && !y.trim()) {
      B(!0);
      return;
    }
    B(!1), c?.("reject", { reasons: v, text: y });
  };
  return /* @__PURE__ */ e(
    ae,
    {
      label: o("driver.title"),
      onDismiss: l,
      className: m,
      id: p,
      style: h,
      ref: f,
      "data-ds-check": "driver-approval-card",
      ...b,
      children: /* @__PURE__ */ e("div", { className: "mds-sheet-body", children: k === "review" ? /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ e(W, { size: "lg", value: typeof s == "string" ? s : void 0, children: typeof s == "string" ? void 0 : s }),
          /* @__PURE__ */ u("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ e("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ e(ge, { children: r }) : null,
        /* @__PURE__ */ e(
          fe,
          {
            label: o("driverReview.approve"),
            onPress: w,
            loading: i === "sending",
            caption: o("driverReview.reject"),
            onRetry: () => {
              d?.(), g("reject");
            }
          }
        )
      ] }, "review") : /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ e(
          nn,
          {
            label: o("review.reject"),
            leading: t.reasons.map((P) => ({ value: P, label: P })),
            value: v,
            onChange: (P) => {
              x(P), B(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          Ie,
          {
            label: o("decision.reason"),
            caption: o(A ? "review.writeReason" : "decision.reasonOptional"),
            value: y,
            state: A ? "error" : "idle",
            onChange: (P) => {
              N(P), P.trim() && B(!1);
            }
          }
        ),
        /* @__PURE__ */ e(
          fe,
          {
            label: o("review.sendRejection"),
            onPress: M,
            loading: i === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const Vl = ["review", "reject"];
function Ll({
  label: t,
  caption: n,
  value: a,
  leading: r,
  onPress: s,
  disabled: i,
  className: l,
  id: d,
  style: c,
  ref: m,
  ...p
}) {
  const h = mt(a, cn.reports), f = a >= 3 ? /* @__PURE__ */ e(se, { tone: "waiting" }) : null, b = [t, `${o("report.reasonPrefix")}${n}`, h].filter(Boolean).join(o("sr.listSeparator"));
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
      className: ["mds-report-item", l].filter(Boolean).join(" "),
      id: d,
      style: c,
      ref: m,
      "data-ds-check": "report-item",
      "aria-label": b,
      ...p
    }
  );
}
const Fl = ["one", "two", "three"];
function Si({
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
      children: /* @__PURE__ */ e("span", { className: "mds-ask-context-chip-text mds-type-caption-strong", children: o("ask.contextPrefix", { context: t }) })
    }
  );
}
const Dl = ["idle"];
function Rl({
  label: t,
  value: n,
  state: a = "idle",
  children: r,
  onChange: s,
  onSend: i,
  onDismiss: l,
  className: d,
  id: c,
  style: m,
  ref: p,
  ...h
}) {
  const [f, b] = S(n ?? ""), k = F(null);
  Q(() => {
    k.current?.focus();
  }, []);
  const g = (x) => {
    b(x), s?.(x);
  }, v = () => {
    !f.trim() || a === "offline" || (i?.(f), b(""), s?.(""));
  };
  return /* @__PURE__ */ e(
    ae,
    {
      label: o("ask.title"),
      onDismiss: l,
      className: d,
      id: c,
      style: m,
      ref: p,
      "data-ds-check": "ask-panel",
      ...h,
      children: /* @__PURE__ */ u("div", { className: "mds-ask-panel", children: [
        /* @__PURE__ */ u("div", { className: "mds-ask-panel-header", children: [
          /* @__PURE__ */ e(Si, { label: t }),
          /* @__PURE__ */ e(J, { label: o("ask.close"), onPress: l, className: "mds-ask-panel-close", children: /* @__PURE__ */ e(ht, { size: 20 }) })
        ] }),
        /* @__PURE__ */ u("div", { className: "mds-ask-panel-conversation", children: [
          a === "offline" ? /* @__PURE__ */ e(ri, { tone: "offline", label: o("ask.offline") }) : null,
          r
        ] }),
        /* @__PURE__ */ u("div", { className: "mds-ask-panel-writing", children: [
          /* @__PURE__ */ e(
            "textarea",
            {
              ref: k,
              className: "mds-ask-panel-field mds-text-field-input mds-type-body",
              "aria-label": o("ask.askMicro"),
              placeholder: o("ask.askMicro"),
              value: f,
              enterKeyHint: "send",
              rows: 1,
              onChange: (x) => g(x.target.value)
            }
          ),
          /* @__PURE__ */ e("div", { className: "mds-ask-panel-actions", children: f.trim() === "" ? /* @__PURE__ */ e(Vs, { value: void 0, onChange: g }) : /* @__PURE__ */ e(
            J,
            {
              label: o("ask.send"),
              onPress: v,
              disabled: a === "offline",
              className: "mds-ask-panel-send",
              children: /* @__PURE__ */ e(cr, { size: 24 })
            }
          ) })
        ] })
      ] })
    }
  );
}
const El = ["first-open", "conversation", "offline"];
function Ol({
  label: t,
  state: n = "idle",
  voice: a = !1,
  onRetry: r,
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: i,
      style: l,
      className: ["mds-ask-user-message", n === "error" ? "mds-ask-user-message--error" : "", s].filter(Boolean).join(" "),
      "aria-label": `${o("ask.you")} ${t}`,
      "data-ds-check": "ask-user-message",
      ...c,
      children: [
        /* @__PURE__ */ e(Ye, { className: "mds-ask-user-message-well", children: /* @__PURE__ */ u("span", { dir: "auto", className: "mds-ask-user-message-text mds-type-body", children: [
          a ? /* @__PURE__ */ e("span", { className: "mds-ask-user-message-voice", "aria-hidden": "true", children: /* @__PURE__ */ e(Ut, { size: 16 }) }) : null,
          t
        ] }) }),
        n === "error" ? /* @__PURE__ */ u("span", { className: "mds-ask-user-message-error", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-user-message-error-text mds-type-caption", children: o("ask.notSent") }),
          /* @__PURE__ */ e(be, { variant: "text", size: "sm", onPress: r, children: o("ask.resend") })
        ] }) : null
      ]
    }
  );
}
const zl = ["sent", "voice", "error"];
function Ai({ ref: t }) {
  return /* @__PURE__ */ e(
    "span",
    {
      ref: t,
      className: "mds-ask-thinking",
      role: "status",
      "aria-live": "polite",
      "aria-label": o("ask.thinkingSr"),
      "data-ds-check": "ask-thinking",
      children: /* @__PURE__ */ e("span", { className: "mds-ask-thinking-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Ge, { size: 16 }) })
    }
  );
}
const ql = ["idle"];
function _l({
  children: t,
  state: n = "idle",
  onRetry: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const c = He();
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
      ...d,
      children: n === "loading" ? /* @__PURE__ */ e(Ai, {}) : /* @__PURE__ */ u(Y, { children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-answer-first", children: /* @__PURE__ */ e("span", { className: "mds-ask-answer-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(Ge, { size: 16 }) }) }),
        /* @__PURE__ */ e("span", { id: c, className: "mds-ask-answer-body", children: t }),
        n === "error" ? /* @__PURE__ */ u("span", { className: "mds-ask-answer-error", children: [
          /* @__PURE__ */ e("span", { className: "mds-ask-answer-error-text mds-type-caption", children: o("ask.incomplete") }),
          /* @__PURE__ */ e(be, { variant: "text", size: "sm", onPress: a, children: o("ask.retry") })
        ] }) : null
      ] })
    }
  );
}
const Yl = ["idle", "loading", "error"];
function Ul({
  label: t,
  value: n,
  items: a,
  trailing: r,
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const [m, p] = S(!1);
  return a ? /* @__PURE__ */ u(Y, { children: [
    /* @__PURE__ */ u(
      ge,
      {
        ref: d,
        id: i,
        style: l,
        className: ["mds-ask-computed", s].filter(Boolean).join(" "),
        "data-ds-check": "ask-computed-result",
        ...c,
        children: [
          /* @__PURE__ */ e(ti, { label: t, value: n, trailing: r }),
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
    m ? /* @__PURE__ */ e(ae, { label: o("ask.numberSource"), onDismiss: () => p(!1), children: /* @__PURE__ */ u("div", { className: "mds-sheet-body", children: [
      /* @__PURE__ */ e("span", { className: "mds-ask-computed-way mds-type-caption", children: a.caption }),
      /* @__PURE__ */ e(ge, { children: a.rows })
    ] }) }) : null
  ] }) : null;
}
const Wl = ["idle", "source-open"];
function Gl({
  label: t,
  children: n,
  gone: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: l,
  ref: d,
  ...c
}) {
  const { isPressed: m, pressProps: p } = I({ onPress: () => !a && r?.(), disabled: a });
  return /* @__PURE__ */ u(
    "div",
    {
      ref: d,
      id: i,
      style: l,
      role: "link",
      tabIndex: a ? -1 : 0,
      "aria-label": a ? `${t}، ${o("ask.gone")}` : t,
      className: [
        "mds-ask-nav-result",
        a ? "mds-ask-nav-result--gone" : "",
        m ? "mds-ask-nav-result--pressed" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-check": "ask-nav-result",
      ...p,
      ...c,
      children: [
        /* @__PURE__ */ e("div", { className: "mds-ask-nav-result-card", children: n }),
        a ? /* @__PURE__ */ e("span", { className: "mds-ask-nav-result-gone mds-type-caption", children: o("ask.gone") }) : null
      ]
    }
  );
}
const Ql = ["live", "gone"];
function Xl({
  tone: t = "neutral",
  label: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  return /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-ask-limit", `mds-ask-limit--${t}`, a].filter(Boolean).join(" "),
      role: "status",
      "aria-label": `${o("ask.microPrefix")} ${n}`,
      "data-ds-check": "ask-limit",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-icon", "aria-hidden": "true", children: /* @__PURE__ */ e(Ot, { size: 20 }) }),
        /* @__PURE__ */ e("span", { className: "mds-ask-limit-text mds-type-body", children: n })
      ]
    }
  );
}
const Kl = ["permission", "data"];
function Pi({
  label: t,
  value: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  return /* @__PURE__ */ e(
    J,
    {
      ref: l,
      id: s,
      style: i,
      label: o("sr.askAbout", { label: t }),
      onPress: a,
      className: ["mds-ask-about-this", r].filter(Boolean).join(" "),
      "data-ds-check": "ask-about-this",
      ...d,
      children: /* @__PURE__ */ e(Ge, { size: 16 })
    }
  );
}
const Jl = ["idle"];
function ec({
  label: t,
  children: n,
  state: a = "idle",
  onPress: r,
  caption: s,
  className: i,
  id: l,
  style: d,
  ref: c,
  ...m
}) {
  return /* @__PURE__ */ u(
    ge,
    {
      ref: c,
      id: l,
      style: d,
      className: ["mds-chart-card", `mds-chart-card--${a}`, i].filter(Boolean).join(" "),
      "data-ds-check": "chart-card",
      ...m,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-chart-card-head", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-card-summary mds-type-title-card", children: t }),
          r ? /* @__PURE__ */ e(Pi, { label: s ?? t, onPress: r }) : null
        ] }),
        /* @__PURE__ */ e("span", { className: "mds-chart-card-body", children: a === "loading" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-skeleton", children: /* @__PURE__ */ e(H, { variant: "body" }) }) : a === "empty" ? /* @__PURE__ */ e("span", { className: "mds-chart-card-empty mds-type-body", children: o("chart.empty") }) : n })
      ]
    }
  );
}
const tc = ["idle", "loading", "empty"];
function Bi(t, n, a) {
  const r = Math.max(a - n, 1);
  return `${(Math.abs(t) / r * 100).toFixed(2)}%`;
}
function nc({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = F(null), [c, m] = S(null), [p, h] = S("all"), f = t.map((w) => w.value), b = Math.min(0, ...f), k = Math.max(0, ...f), g = Math.max(k - b, 1), v = b < 0 ? `${(k - 0) / g * 100}%` : "100%", x = b < 0, y = t.length - 1, N = t.some((w) => w.incomplete);
  Ee(() => {
    const w = d.current;
    if (!w || t.length < 2) return;
    const M = w.querySelectorAll(".mds-chart-bars-label");
    if (M.length < 3) return;
    const P = M[1], T = P.querySelector(".mds-chart-bars-label-text");
    P && T && T.scrollWidth > P.clientWidth + 1 && h("ends");
  }, [t]);
  const A = (w) => {
    const M = d.current;
    if (!M) return;
    const P = M.getBoundingClientRect(), T = (w - P.left) / P.width, j = Math.min(t.length - 1, Math.max(0, Math.floor(T * t.length)));
    m(j);
  }, B = t.map(
    (w) => [w.label, String(w.value), w.incomplete ? o("chart.incompleteSr") : ""].filter(Boolean).join(o("sr.listSeparator"))
  ).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-bars", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": B,
      "data-ds-check": "chart-bars",
      ...l,
      children: [
        /* @__PURE__ */ u(
          "div",
          {
            ref: d,
            className: "mds-chart-bars-plot",
            onPointerDown: (w) => {
              w.currentTarget.setPointerCapture?.(w.pointerId), A(w.clientX);
            },
            onPointerMove: (w) => {
              c !== null && A(w.clientX);
            },
            onPointerUp: () => m(null),
            onPointerCancel: () => m(null),
            children: [
              x ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-zero", style: { insetBlockStart: v }, "aria-hidden": "true" }) : null,
              t.map((w, M) => /* @__PURE__ */ u("span", { className: "mds-chart-bars-slot", "data-ds-scrub": c === M || void 0, children: [
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-barzone", style: { insetBlockEnd: x ? v : "0%" }, children: /* @__PURE__ */ e(
                  "span",
                  {
                    className: [
                      "mds-chart-bars-bar",
                      w.value < 0 ? "mds-chart-bars-bar--negative" : "",
                      M === y ? x ? "mds-chart-bars-bar--latest-negative" : "mds-chart-bars-bar--latest" : "",
                      w.incomplete ? "mds-chart-bars-bar--incomplete" : "",
                      c === M ? "mds-chart-bars-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { blockSize: Bi(w.value, b, k) }
                  }
                ) }),
                c === M && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-bars-badge", children: /* @__PURE__ */ e(X, { value: Math.abs(w.value), flow: w.value < 0 ? "out" : "in", size: "md" }) }) : null,
                w.value < 0 && !n ? /* @__PURE__ */ u("span", { className: "mds-chart-bars-negative-value mds-type-caption", children: [
                  "−",
                  Math.abs(w.value)
                ] }) : null,
                /* @__PURE__ */ e("span", { className: "mds-chart-bars-label", children: p === "ends" && M !== 0 && M !== y ? null : /* @__PURE__ */ e("span", { className: "mds-chart-bars-label-text mds-type-caption", children: w.label }) })
              ] }, w.label))
            ]
          }
        ),
        N ? /* @__PURE__ */ u("span", { className: "mds-chart-bars-legend", children: [
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-swatch", "aria-hidden": "true" }),
          /* @__PURE__ */ e("span", { className: "mds-chart-bars-legend-text mds-type-caption", children: o("chart.incomplete") })
        ] }) : null
      ]
    }
  );
}
const ac = ["positive", "negative", "incomplete"], Mi = 5;
function rc({
  items: t,
  hidden: n = !1,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...d
}) {
  const c = t.slice(0, Mi), m = t.length - c.length, p = Math.max(...t.map((f) => f.value), 1), h = t.map((f) => [f.label, String(f.value)].filter(Boolean).join(o("sr.listSeparator"))).join(o("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-chart-ranked", r].filter(Boolean).join(" "),
      role: "img",
      "aria-label": h,
      "data-ds-check": "chart-ranked",
      ...d,
      children: [
        c.map((f, b) => /* @__PURE__ */ u("span", { className: "mds-chart-ranked-item", children: [
          /* @__PURE__ */ u("span", { className: "mds-chart-ranked-line", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-ranked-name mds-type-label", children: f.label }),
            n ? null : /* @__PURE__ */ e("span", { className: "mds-chart-ranked-value mds-type-amount-row", children: /* @__PURE__ */ e(X, { value: f.value }) })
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
        m > 0 && a ? /* @__PURE__ */ e("button", { type: "button", className: "mds-chart-ranked-all mds-type-caption-strong", onClick: a, children: o("chart.all") }) : null
      ]
    }
  );
}
const sc = ["plain", "captions"], Be = 320, Re = 160, lt = he.size["dot-signal"] / 2, ji = he.border["signal-line"], Ae = lt + ji;
function ic({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = F(null), [c, m] = S(null);
  if (t.length < 12) return null;
  const p = t.map((w) => w.value), h = t.length, f = Math.min(...p), b = Math.max(...p), k = Math.max(b - f, 1), g = (w) => Be - Ae - w / (h - 1) * (Be - 2 * Ae), v = (w) => Ae + (1 - (w - f) / k) * (Re - 2 * Ae), x = t.map((w, M) => `${g(M).toFixed(2)},${v(w.value).toFixed(2)}`).join(" "), y = `M ${g(h - 1).toFixed(2)},${(Re - Ae).toFixed(2)} L ${t.map((w, M) => `${g(M).toFixed(2)},${v(w.value).toFixed(2)}`).join(" L ")} L ${g(0).toFixed(2)},${(Re - Ae).toFixed(2)} Z`, N = [h - 1, h - 1 - Math.round((h - 1) / 3), h - 1 - Math.round(2 * (h - 1) / 3), 0].filter((w) => w >= 0 && w < h).filter((w, M, P) => P.indexOf(w) === M), A = (w) => {
    const M = d.current;
    if (!M) return;
    const P = M.getBoundingClientRect(), T = 1 - (w - P.left) / P.width, j = Math.min(h - 1, Math.max(0, Math.round(T * (h - 1))));
    m(j);
  }, B = [t[h - 1].label, String(t[h - 1].value), "…", t[0].label, String(t[0].value)].join("، ");
  return /* @__PURE__ */ e(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-line", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": B,
      "data-ds-check": "chart-line",
      ...l,
      children: /* @__PURE__ */ u(
        "div",
        {
          ref: d,
          className: "mds-chart-line-plot",
          onPointerDown: (w) => {
            w.currentTarget.setPointerCapture?.(w.pointerId), A(w.clientX);
          },
          onPointerMove: (w) => {
            c !== null && A(w.clientX);
          },
          onPointerUp: () => m(null),
          onPointerCancel: () => m(null),
          children: [
            /* @__PURE__ */ u("svg", { viewBox: `0 0 ${Be} ${Re}`, className: "mds-chart-line-svg", preserveAspectRatio: "none", children: [
              /* @__PURE__ */ e("path", { className: "mds-chart-line-area", d: y }),
              /* @__PURE__ */ e("polyline", { className: "mds-chart-line-stroke", points: x }),
              /* @__PURE__ */ e("circle", { className: "mds-chart-line-dot", cx: g(h - 1), cy: v(p[h - 1]), r: lt }),
              c !== null ? /* @__PURE__ */ e("circle", { className: "mds-chart-line-scrub-dot", cx: g(c), cy: v(p[c]), r: lt }) : null
            ] }),
            c !== null && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-line-badge", style: { insetInlineStart: `${g(c) / Be * 100}%` }, children: /* @__PURE__ */ e(X, { value: p[c], size: "md" }) }) : null,
            /* @__PURE__ */ e("span", { className: "mds-chart-line-labels", children: N.map((w) => /* @__PURE__ */ e("span", { className: "mds-chart-line-label mds-type-caption", style: { insetInlineStart: `${g(w) / Be * 100}%` }, children: t[w].label }, w)) })
          ]
        }
      )
    }
  );
}
const oc = ["year", "scrub"], Ci = 4;
function dc({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = t.slice(0, Ci), c = Math.max(d.reduce((p, h) => p + h.value, 0), 1), m = d.map((p) => `${p.label} ${p.percent}%`).join("، ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-chart-stacked", a].filter(Boolean).join(" "),
      role: "img",
      "aria-label": m,
      "data-ds-check": "chart-stacked",
      ...l,
      children: [
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-bar", children: d.map((p, h) => /* @__PURE__ */ e(
          "span",
          {
            className: ["mds-chart-stacked-part", `mds-chart-stacked-part--${h + 1}`].filter(Boolean).join(" "),
            style: { inlineSize: `${(p.value / c * 100).toFixed(2)}%` }
          },
          p.label
        )) }),
        /* @__PURE__ */ e("span", { className: "mds-chart-stacked-legend", children: d.map((p) => /* @__PURE__ */ u("span", { className: "mds-chart-stacked-row", children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: ["mds-chart-stacked-swatch", `mds-chart-stacked-swatch--${d.indexOf(p) + 1}`].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ e("span", { className: "mds-chart-stacked-name mds-type-label", children: p.label }),
          n ? null : /* @__PURE__ */ u("span", { className: "mds-chart-stacked-value mds-type-amount-row", children: [
            /* @__PURE__ */ e(X, { value: p.value }),
            " · ",
            p.percent,
            "%"
          ] })
        ] }, p.label)) })
      ]
    }
  );
}
const lc = ["idle", "hidden"];
function cc({
  items: t,
  hidden: n = !1,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const d = F(null), [c, m] = S(null), p = t.flatMap((g) => [g.value, g.previous]), h = Math.max(...p, 1), f = t.length - 1, b = (g) => {
    const v = d.current;
    if (!v) return;
    const x = v.getBoundingClientRect(), y = (g - x.left) / x.width, N = Math.min(t.length - 1, Math.max(0, Math.floor(y * t.length)));
    m(N);
  }, k = t.map((g) => `${g.label}: ${o("chart.thisWeek")} ${g.value}، ${o("chart.lastWeek")} ${g.previous}`).join("، ");
  return /* @__PURE__ */ u(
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
        /* @__PURE__ */ u("span", { className: "mds-chart-compare-legend", children: [
          /* @__PURE__ */ u("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--current", "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: o("chart.thisWeek") })
          ] }),
          /* @__PURE__ */ u("span", { className: "mds-chart-compare-legend-row", children: [
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-swatch mds-chart-compare-swatch--previous", "aria-hidden": "true" }),
            /* @__PURE__ */ e("span", { className: "mds-chart-compare-legend-text mds-type-caption", children: o("chart.lastWeek") })
          ] })
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            ref: d,
            className: "mds-chart-compare-plot",
            onPointerDown: (g) => {
              g.currentTarget.setPointerCapture?.(g.pointerId), b(g.clientX);
            },
            onPointerMove: (g) => {
              c !== null && b(g.clientX);
            },
            onPointerUp: () => m(null),
            onPointerCancel: () => m(null),
            children: t.map((g, v) => /* @__PURE__ */ u("span", { className: "mds-chart-compare-slot", children: [
              /* @__PURE__ */ u("span", { className: "mds-chart-compare-pair", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: [
                      "mds-chart-compare-bar",
                      "mds-chart-compare-bar--current",
                      v === f ? "mds-chart-compare-bar--latest" : "",
                      c === v ? "mds-chart-compare-bar--scrub" : ""
                    ].filter(Boolean).join(" "),
                    style: { blockSize: `${(g.value / h * 100).toFixed(2)}%` }
                  }
                ),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "mds-chart-compare-bar mds-chart-compare-bar--previous",
                    style: { blockSize: `${(g.previous / h * 100).toFixed(2)}%` }
                  }
                )
              ] }),
              c === v && !n ? /* @__PURE__ */ e("span", { className: "mds-chart-compare-badge", children: /* @__PURE__ */ e(X, { value: g.value, size: "md" }) }) : null,
              /* @__PURE__ */ e("span", { className: "mds-chart-compare-label", children: /* @__PURE__ */ e("span", { className: "mds-chart-compare-label-text mds-type-caption", children: g.label }) })
            ] }, g.label))
          }
        )
      ]
    }
  );
}
const mc = ["idle", "scrub"];
export {
  fe as ActionBar,
  Po as ActionBarStates,
  Xd as AgendaList,
  Kd as AgendaListStates,
  Wt as AmountField,
  go as AmountFieldStates,
  ko as AmountKeypad,
  vo as AmountKeypadStates,
  Nn as AmountVisibilityProvider,
  Nr as AmountVisibilityToggle,
  lo as AmountVisibilityToggleStates,
  On as AmountsHiddenIcon,
  Rn as AmountsShownIcon,
  Gi as AppointmentIcon,
  Pi as AskAboutThis,
  Jl as AskAboutThisStates,
  _l as AskAnswer,
  Yl as AskAnswerStates,
  bd as AskButton,
  gd as AskButtonStates,
  Ul as AskComputedResult,
  Wl as AskComputedResultStates,
  Si as AskContextChip,
  Dl as AskContextChipStates,
  Xl as AskLimit,
  Kl as AskLimitStates,
  Gl as AskNavResult,
  Ql as AskNavResultStates,
  Rl as AskPanel,
  El as AskPanelStates,
  Ge as AskSymbolIcon,
  Ai as AskThinking,
  ql as AskThinkingStates,
  Ol as AskUserMessage,
  zl as AskUserMessageStates,
  qn as BackIcon,
  Ea as BackspaceIcon,
  be as Button,
  Ao as ButtonStates,
  _t as CalendarIcon,
  Yt as CameraIcon,
  nc as ChartBars,
  ac as ChartBarsStates,
  ec as ChartCard,
  tc as ChartCardStates,
  cc as ChartCompare,
  mc as ChartCompareStates,
  eo as ChartIcon,
  ic as ChartLine,
  oc as ChartLineStates,
  rc as ChartRanked,
  sc as ChartRankedStates,
  dc as ChartStacked,
  lc as ChartStackedStates,
  co as Checkbox,
  mo as CheckboxStates,
  Ze as ClearIcon,
  ft as ClockIcon,
  ht as CloseIcon,
  kt as ConfirmSheet,
  Yo as ConfirmSheetStates,
  bi as ContactBar,
  ll as ContactBarStates,
  Nd as ContextBar,
  wd as ContextBarStates,
  qt as DangerIcon,
  Co as DatePicker,
  To as DatePickerStates,
  Ho as DateQuickChips,
  $o as DateQuickChipsStates,
  Gd as DayTimeline,
  Qd as DayTimelineStates,
  Ed as DebtCard,
  Od as DebtCardStates,
  Yi as DebtIcon,
  zd as DebtSummary,
  qd as DebtSummaryStates,
  $l as DecisionCard,
  Zl as DecisionCardStates,
  nl as DeliveryRequestCard,
  al as DeliveryRequestCardStates,
  _i as DeltaDownIcon,
  qi as DeltaUpIcon,
  la as DraftIcon,
  Il as DriverApprovalCard,
  Vl as DriverApprovalCardStates,
  fl as DriverApprovalStatus,
  bl as DriverApprovalStatusStates,
  hl as DriverJobCard,
  pl as DriverJobCardStates,
  Vo as DurationPicker,
  Lo as DurationPickerStates,
  Ke as EmptyState,
  Fo as EmptyStateStates,
  va as EntityApprovedIcon,
  W as EntityMark,
  Do as EntityMarkStates,
  ya as EntityPendingIcon,
  cl as EvidenceSlot,
  ml as EvidenceSlotStates,
  Rt as ExpandIcon,
  Jn as FieldErrorIcon,
  to as FileIcon,
  nn as FilterChips,
  sd as FilterChipsStates,
  Qe as ForwardIcon,
  Pa as FundBankIcon,
  Fd as FundCard,
  Dd as FundCardStates,
  Sa as FundCashIcon,
  qo as FundPicker,
  _o as FundPickerStates,
  Ma as FundWalletIcon,
  vl as Gallery,
  xl as GalleryStates,
  cd as HeroSurface,
  md as HeroSurfaceStates,
  J as IconButton,
  wo as IconButtonStates,
  Ot as InfoIcon,
  ri as InlineBanner,
  $d as InlineBannerStates,
  ol as IssueProposalCard,
  dl as IssueProposalCardStates,
  Za as JobFailedIcon,
  pi as JobTrack,
  il as JobTrackStates,
  ad as KeyValueList,
  rd as KeyValueListStates,
  wn as LONG_PRESS_MS,
  Li as LayersProvider,
  no as LinkIcon,
  gl as ListingCard,
  kl as ListingCardStates,
  Bl as ListingEditor,
  Ml as ListingEditorStates,
  jl as ListingStatusBadge,
  Cl as ListingStatusBadgeStates,
  $t as LocationSlot,
  ul as LocationSlotStates,
  fa as LockedIcon,
  dr as MapPinIcon,
  ei as Metric,
  ti as MetricSmall,
  fd as MetricSmallStates,
  pd as MetricStates,
  Ut as MicIcon,
  qa as MinusIcon,
  X as Money,
  oo as MoneyStates,
  Fr as MonthGrid,
  So as MonthGridStates,
  en as MonthSheet,
  zt as MoreIcon,
  er as MovementInIcon,
  nr as MovementOutIcon,
  Zd as MovementRow,
  Id as MovementRowStates,
  xo as MovementTypeControl,
  yo as MovementTypeControlStates,
  In as NavDeliveryIcon,
  Ei as NavFinanceIcon,
  zi as NavMarketIcon,
  Oi as NavOrdersIcon,
  Ri as NavTodayIcon,
  ao as NoteIcon,
  kd as NotificationsButton,
  vd as NotificationsButtonStates,
  Fn as NotificationsIcon,
  ud as ObjectCard,
  hd as ObjectCardStates,
  Ne as ObjectRow,
  Ro as ObjectRowStates,
  ha as OfflineIcon,
  _d as OrderCard,
  Yd as OrderCardStates,
  Wi as OrderIcon,
  Bd as PageHeader,
  Md as PageHeaderStates,
  Oo as PartyPicker,
  zo as PartyPickerStates,
  so as PauseIcon,
  ii as PaymentProgress,
  Rd as PaymentProgressStates,
  Yr as PeriodSwitcher,
  jo as PeriodSwitcherStates,
  rr as PhoneIcon,
  Wo as PhotoUploader,
  Go as PhotoUploaderStates,
  Oe as PlusIcon,
  td as PriceTierBuilder,
  nd as PriceTierBuilderStates,
  Qi as PriceTierIcon,
  yl as PriceTierTable,
  Nl as PriceTierTableStates,
  xd as ProjectSwitcher,
  yd as ProjectSwitcherStates,
  Hr as QuantityStepper,
  No as QuantityStepperStates,
  rl as QuoteCard,
  sl as QuoteCardStates,
  Ui as QuoteIcon,
  io as RTL_FLIP_ICONS,
  uo as Radio,
  ho as RadioStates,
  Ki as ReportIcon,
  Ll as ReportItem,
  Fl as ReportItemStates,
  Al as ReportSheet,
  Pl as ReportSheetStates,
  ma as RetryIcon,
  Xi as ReviewIcon,
  Tl as ReviewQueueItem,
  Hl as ReviewQueueItemStates,
  jd as SaveState,
  Cd as SaveStateStates,
  Sr as SearchField,
  fo as SearchFieldStates,
  Qn as SearchIcon,
  Us as Section,
  od as SectionStates,
  gt as SegmentedControl,
  Bo as SegmentedControlStates,
  ve as SelectedIcon,
  cr as SendIcon,
  ae as Sheet,
  Mo as SheetStates,
  H as Skeleton,
  Eo as SkeletonStates,
  Xo as SlideToConfirm,
  Ko as SlideToConfirmStates,
  ro as SlidersIcon,
  Jd as SlotPicker,
  el as SlotPickerStates,
  se as StatusBadge,
  Uo as StatusBadgeStates,
  ui as StatusTrack,
  tl as StatusTrackStates,
  Qa as StopIcon,
  wl as SupplierHeader,
  Sl as SupplierHeaderStates,
  ge as Surface,
  Jo as SurfaceStates,
  Ad as TabBar,
  Pd as TabBarStates,
  Sd as TabBarTab,
  Ji as TableIcon,
  Ie as TextArea,
  bo as TextAreaStates,
  Te as TextField,
  ed as TextFieldStates,
  dd as Tile,
  ld as TileStates,
  Zo as TimePicker,
  Io as TimePickerStates,
  Td as Toast,
  Hd as ToastStates,
  wr as Toggle,
  po as ToggleStates,
  Et as ToneDoneIcon,
  oa as ToneInfoIcon,
  pt as ToneProblemIcon,
  ra as ToneWaitingIcon,
  Ca as TransferIcon,
  Vd as TransferRow,
  Ld as TransferRowStates,
  Ka as TrashIcon,
  Vs as VoiceInput,
  Qo as VoiceInputStates,
  Ud as WeekStrip,
  Wd as WeekStripStates,
  Ye as Well,
  id as WellStates,
  ir as WhatsappIcon,
  pr as ZoomInIcon,
  br as ZoomOutIcon,
  un as ar,
  mn as arBase,
  Vr as currentPeriod,
  le as dateKey,
  bt as daysInMonth,
  te as epochDays,
  K as formatDateParts,
  dt as formatDuration,
  ne as formatMoney,
  Xt as formatPeriod,
  gn as formatTime12,
  tn as formatTimeValue,
  ye as fromEpochDays,
  O as getMoneyTexts,
  $e as getToken,
  Lr as isSamePeriod,
  Ir as monthEndOf,
  Qt as monthStartOf,
  Mr as normalizeAmount,
  Xe as normalizePeriod,
  Zt as offersCountWord,
  Ii as overriddenText,
  $i as overrideTexts,
  pe as parseDateParts,
  ze as periodEnd,
  mt as pluralAr,
  Vt as pluralNouns,
  Zi as resetTextOverrides,
  Ve as startOfToday,
  Nt as stepPeriod,
  o as t,
  fi as toInternational,
  he as tokens,
  me as useAmountVisibility,
  Vi as useCountUp,
  Di as useOpenSheetCount,
  Dt as usePendingDelay,
  I as usePress,
  Fi as useSheetLayer,
  Pn as useVisualViewport,
  Gt as weekStartOf
};
