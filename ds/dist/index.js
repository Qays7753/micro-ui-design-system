import { jsx as t, jsxs as u, Fragment as q } from "react/jsx-runtime";
import { useMemo as ye, useContext as Qe, createContext as vt, useState as w, useRef as D, useCallback as re, useEffect as _, useReducer as qt, useId as Ie, useLayoutEffect as Yt, Children as _t } from "react";
const me = {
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
function xt(e) {
  let n = me;
  for (const a of e.split("."))
    n = n[a];
  return n;
}
const Ut = {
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
}, Wt = {
  reports: { zero: "لا بلاغات", one: "بلاغ", two: "بلاغان", few: "بلاغات", many: "بلاغ" }
}, Gt = {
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
}, Qt = { ...Gt, ...Ut };
let Ve = {};
function ti(e) {
  Ve = { ...e };
}
function ni() {
  Ve = {};
}
function ai(e) {
  return Ve[e];
}
function d(e, n) {
  let a = Ve[e] ?? Qt[e].text;
  if (n)
    for (const [r, s] of Object.entries(n))
      a = a.replaceAll(`{${r}}`, String(s));
  return a;
}
const yt = {
  movements: { zero: "لا حركات", one: "حركة واحدة", two: "حركتين", few: "حركات", many: "حركة" },
  orders: { zero: "لا طلبات", one: "طلب واحد", two: "طلتان", few: "طلبات", many: "طلب" },
  quotes: { zero: "لا عروض", one: "عرض واحد", two: "عرضان", few: "عروض", many: "عرض" },
  results: { zero: "لا نتائج", one: "نتيجة واحدة", two: "نتيجتان", few: "نتائج", many: "نتيجة" },
  unread: { zero: "لا شيء غير مقروء", one: "غير مقروء واحد", two: "غير مقروءان", few: "غير مقروءة", many: "غير مقروءة" },
  // MonthGrid (§3.5-7): the counted items of a day in a cell's name.
  dayItems: { zero: "لا عناصر", one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصر" }
};
function E() {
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
const Kt = new Intl.PluralRules("ar");
function Ke(e, n) {
  switch (Kt.select(e)) {
    case "zero":
      return n.zero;
    case "one":
      return n.one;
    case "two":
      return n.two;
    case "few":
      return `${e} ${n.few}`;
    case "many":
      return `${e} ${n.many}`;
    default:
      return `${e} ${n.many}`;
  }
}
const Xt = "ص", Jt = "م";
function rt(e) {
  return `${e < 10 ? "0" : ""}${e}`;
}
function en(e) {
  return e instanceof Date ? { h: e.getHours(), m: e.getMinutes() } : e;
}
function tn(e) {
  const { h: n, m: a } = en(e), r = n < 12 ? Xt : Jt, s = n % 12 === 0 ? 12 : n % 12;
  return `${rt(s)}:${rt(a)} ${r}`;
}
const Fe = "−", nn = "+", Ne = 3;
function an(e) {
  const n = String(e).trim(), a = n.startsWith("-"), r = a ? n.slice(1) : n, [s = "0", i = ""] = r.split("."), l = s.replace(/[^0-9]/g, "") || "0", o = (i + "000").slice(0, Ne), m = BigInt(l) * 10n ** BigInt(Ne) + BigInt(o || "0");
  return { negative: a, fils: m };
}
function rn(e) {
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
function sn(e) {
  const n = 10n ** BigInt(Ne), a = e / n, r = e % n;
  return {
    int: rn(a.toString()),
    frac: r === 0n ? "" : `.${r.toString().padStart(Ne, "0")}`
  };
}
function Ee(e, n) {
  const a = 10n ** BigInt(Ne), r = e / a, s = e % a;
  let i = `${r.toString()} ${n.dinar}`;
  return s !== 0n && (i += ` ${n.and}${s.toString()} ${n.fils}`), i;
}
function G(e, n) {
  const a = n.texts;
  if (e == null)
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
  const { negative: s, fils: i } = an(e), l = sn(i), o = n.debt === "forYou" ? a.forYou : n.debt === "againstYou" ? a.againstYou : "", m = o ? "" : n.flow === "in" ? nn : n.flow === "out" ? Fe : n.flow === "transfer" ? "" : s ? Fe : "", c = `${m}${l.int}${l.frac}`, h = o ? `${o} ${c} ${a.unit}` : `${c} ${a.unit}`;
  let p;
  return o ? p = `${o} ${Ee(i, a)}` : m === Fe ? p = `${a.minus} ${Ee(i, a)}` : p = Ee(i, a), {
    missing: !1,
    hidden: !1,
    debt: n.debt ?? null,
    sign: m,
    int: l.int,
    frac: l.frac,
    unit: a.unit,
    debtWord: o,
    display: h,
    aria: p
  };
}
const Nt = vt({ hidden: !1 });
function ri({ children: e, hidden: n = !1 }) {
  const a = ye(() => ({ hidden: n }), [n]);
  return /* @__PURE__ */ t(Nt.Provider, { value: a, children: e });
}
function de() {
  const { hidden: e } = Qe(Nt);
  return { hidden: e, visible: !e };
}
const dn = 500, on = xt("motion.press-cancel-px");
function H(e = {}) {
  const { onPress: n, onLongPress: a, disabled: r } = e, [s, i] = w(!1), l = D(null), o = D(null), m = D(!1), c = re(() => {
    o.current !== null && (clearTimeout(o.current), o.current = null);
  }, []), h = re(() => {
    c(), l.current = null, m.current = !1, i(!1);
  }, [c]), p = re(
    (g) => {
      if (!r && !(g.pointerType === "mouse" && g.button !== 0)) {
        if (typeof g.currentTarget.setPointerCapture == "function")
          try {
            g.currentTarget.setPointerCapture(g.pointerId);
          } catch {
          }
        l.current = { x: g.clientX, y: g.clientY }, m.current = !1, i(!0), a && (o.current = setTimeout(() => {
          m.current = !0, a();
        }, dn));
      }
    },
    [r, a]
  ), b = re(
    (g) => {
      if (!s || l.current === null) return;
      const k = g.clientX - l.current.x, v = g.clientY - l.current.y;
      Math.hypot(k, v) > on && h();
    },
    [s, h]
  ), f = re(
    (g) => {
      if (!s) return;
      const k = m.current;
      h(), !k && !r && n?.();
    },
    [s, r, n, h]
  );
  return {
    isPressed: s,
    pressProps: {
      onPointerDown: p,
      onPointerMove: b,
      onPointerUp: f,
      onPointerCancel: h
    }
  };
}
const ln = () => typeof window > "u" || !window.visualViewport ? {
  height: typeof window > "u" ? 0 : window.innerHeight,
  offsetTop: 0,
  scale: 1,
  keyboardHeight: 0
} : wt(window.visualViewport);
function wt(e) {
  const n = e.height, a = e.offsetTop, r = Math.max(0, window.innerHeight - n - a);
  return { height: n, offsetTop: a, scale: e.scale, keyboardHeight: r };
}
function cn() {
  const [e, n] = w(ln);
  return _(() => {
    const a = window.visualViewport;
    if (!a) return;
    const r = () => n(wt(a));
    return r(), a.addEventListener("resize", r), a.addEventListener("scroll", r), window.addEventListener("resize", r), window.addEventListener("orientationchange", r), () => {
      a.removeEventListener("resize", r), a.removeEventListener("scroll", r), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", r);
    };
  }, []), e;
}
function At(e) {
  const [n, a] = w(!1);
  return _(() => {
    if (!e) return;
    const r = window.setTimeout(() => a(!0), me.motion["pending-delay"]);
    return () => {
      window.clearTimeout(r), a(!1);
    };
  }, [e]), e && n;
}
function mn(e) {
  return 1 - Math.pow(1 - e, 3);
}
function un() {
  return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function si(e, n, a) {
  const [r, s] = w(() => a ? e : n), i = D(0), l = un();
  return _(() => {
    if (l || !a || e === n) {
      const p = requestAnimationFrame(() => s(n));
      return () => cancelAnimationFrame(p);
    }
    const m = performance.now(), c = me.motion.count.ms, h = (p) => {
      const b = Math.min(1, (p - m) / c);
      s(e + (n - e) * mn(b)), b < 1 && (i.current = requestAnimationFrame(h));
    };
    return i.current = requestAnimationFrame(h), () => cancelAnimationFrame(i.current);
  }, [a, e, n, l]), _(() => () => cancelAnimationFrame(i.current), []), a && !l && e !== n && r !== n ? r : n;
}
const Xe = vt({
  sheetIds: [],
  registerSheet: () => {
  },
  unregisterSheet: () => {
  }
});
function hn(e, n) {
  switch (n.type) {
    case "register":
      return e.includes(n.id) ? e : [...e, n.id];
    case "unregister":
      return e.includes(n.id) ? e.filter((a) => a !== n.id) : e;
    default:
      return e;
  }
}
function ii({ children: e }) {
  const [n, a] = qt(hn, []), r = re((l) => a({ type: "register", id: l }), []), s = re((l) => a({ type: "unregister", id: l }), []), i = ye(
    () => ({ sheetIds: n, registerSheet: r, unregisterSheet: s }),
    [n, r, s]
  );
  return /* @__PURE__ */ t(Xe.Provider, { value: i, children: e });
}
function di() {
  const { sheetIds: e, registerSheet: n, unregisterSheet: a } = Qe(Xe), r = Ie();
  Yt(() => (n(r), () => a(r)), [r, n, a]);
  const s = e.indexOf(r) + 1 || e.length + 1, i = Math.min(s, 2), l = s === e.length;
  return {
    level: i,
    overLimit: s > 2,
    sheetZ: i === 1 ? "var(--mds-layer-sheet)" : "var(--mds-layer-sheet-2)",
    scrimZ: i === 1 ? "var(--mds-layer-scrim)" : "var(--mds-layer-scrim-2)",
    isTop: l
  };
}
function oi() {
  const { sheetIds: e } = Qe(Xe);
  return e.length;
}
const pn = /* @__PURE__ */ u("g", { transform: "translate(16 16)", id: "micro-symbol-master-2", children: [
  /* @__PURE__ */ t("g", { id: "module-top", transform: "rotate(0 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-top", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-right", transform: "rotate(90 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-right", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-signal)" }) }),
  /* @__PURE__ */ t("g", { id: "module-bottom", transform: "rotate(180 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-bottom", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-logo)" }) }),
  /* @__PURE__ */ t("g", { id: "module-left", transform: "rotate(270 96 96)", children: /* @__PURE__ */ t("path", { id: "shape-left", d: "M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 C0 16.1 16.1 0 36 0 Z", fill: "var(--mds-color-brand-data)" }) })
] });
function fn({ size: e = 28, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 224 224",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", n].filter(Boolean).join(" "),
      ...a,
      children: pn
    }
  );
}
const bn = {
  regular: /* @__PURE__ */ t("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" })
};
function li({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: bn[n]
    }
  );
}
const gn = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z" })
};
function ci({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: gn[n]
    }
  );
}
const kn = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z" })
};
function mi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: kn[n]
    }
  );
}
const vn = {
  regular: /* @__PURE__ */ t("path", { d: "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z" })
};
function xn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: vn[n]
    }
  );
}
const yn = {
  regular: /* @__PURE__ */ t("path", { d: "M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z" }),
  fill: /* @__PURE__ */ t("path", { d: "M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z" })
};
function ui({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: yn[n]
    }
  );
}
const Nn = {
  regular: /* @__PURE__ */ t("path", { d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" })
};
function wn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Nn[n]
    }
  );
}
const An = {
  regular: /* @__PURE__ */ t("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" })
};
function Sn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: An[n]
    }
  );
}
const Pn = {
  regular: /* @__PURE__ */ t("path", { d: "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z" })
};
function Bn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Pn[n]
    }
  );
}
const jn = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" })
};
function Mn({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: jn[n]
    }
  );
}
const Hn = {
  bold: /* @__PURE__ */ t("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" })
};
function Je({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Hn[n]
    }
  );
}
const Cn = {
  bold: /* @__PURE__ */ t("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" })
};
function St({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Cn[n]
    }
  );
}
const Tn = {
  regular: /* @__PURE__ */ t("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Pt({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Tn[n]
    }
  );
}
const Zn = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function be({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Zn[n]
    }
  );
}
const $n = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" })
};
function In({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: $n[n]
    }
  );
}
const Vn = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" })
};
function Se({
  size: e = 20,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Vn[n]
    }
  );
}
const Ln = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function Dn({
  size: e = 16,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ln[n]
    }
  );
}
const Fn = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z" })
};
function hi({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Fn[n]
    }
  );
}
const En = {
  bold: /* @__PURE__ */ t("path", { d: "M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z" })
};
function pi({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: En[n]
    }
  );
}
const Rn = {
  bold: /* @__PURE__ */ t("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" })
};
function Bt({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Rn[n]
    }
  );
}
const On = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" })
};
function zn({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: On[n]
    }
  );
}
const qn = {
  bold: /* @__PURE__ */ t("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" })
};
function et({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: qn[n]
    }
  );
}
const Yn = {
  bold: /* @__PURE__ */ t("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" })
};
function _n({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Yn[n]
    }
  );
}
const Un = {
  bold: /* @__PURE__ */ t("path", { d: "M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" })
};
function Wn({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Un[n]
    }
  );
}
const Gn = {
  regular: /* @__PURE__ */ t("path", { d: "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z" })
};
function Qn({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Gn[n]
    }
  );
}
const Kn = {
  regular: /* @__PURE__ */ t("path", { d: "M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z" })
};
function Xn({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Kn[n]
    }
  );
}
const Jn = {
  regular: /* @__PURE__ */ t("path", { d: "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z" })
};
function ea({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Jn[n]
    }
  );
}
const ta = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" })
};
function na({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ta[n]
    }
  );
}
const aa = {
  regular: /* @__PURE__ */ t("path", { d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z" })
};
function jt({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: aa[n]
    }
  );
}
const ra = {
  fill: /* @__PURE__ */ t("path", { d: "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" })
};
function sa({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ra[n]
    }
  );
}
const ia = {
  fill: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" })
};
function da({
  size: e = 14,
  weight: n = "fill",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ia[n]
    }
  );
}
const oa = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function Mt({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: oa[n]
    }
  );
}
const la = {
  regular: /* @__PURE__ */ t("path", { d: "M239.76,158.06,217.28,68.12A16,16,0,0,0,201.75,56H136V40a16,16,0,0,0-16-16H80A16,16,0,0,0,64,40V56H54.25A16,16,0,0,0,38.72,68.12L16.24,158.06A7.93,7.93,0,0,0,16,160v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160A7.93,7.93,0,0,0,239.76,158.06ZM80,40h40V56H80ZM54.25,72h147.5l20,80H34.25ZM32,192V168H224v24ZM64,96a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,96Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,96ZM64,128a8,8,0,0,1,8-8H88a8,8,0,0,1,0,16H72A8,8,0,0,1,64,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H120A8,8,0,0,1,112,128Zm48,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H168A8,8,0,0,1,160,128Z" })
};
function ca({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: la[n]
    }
  );
}
const ma = {
  regular: /* @__PURE__ */ t("path", { d: "M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z" })
};
function ua({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ma[n]
    }
  );
}
const ha = {
  regular: /* @__PURE__ */ t("path", { d: "M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z" })
};
function pa({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ha[n]
    }
  );
}
const fa = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" })
};
function ba({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: fa[n]
    }
  );
}
const ga = {
  regular: /* @__PURE__ */ t("path", { d: "M230.33,141.06a24.43,24.43,0,0,0-21.24-4.23l-41.84,9.62A28,28,0,0,0,140,112H89.94a31.82,31.82,0,0,0-22.63,9.37L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9ZM164,96a36,36,0,0,0,5.9-.48,36,36,0,1,0,28.22-47A36,36,0,1,0,164,96Zm60-12a20,20,0,1,1-20-20A20,20,0,0,1,224,84ZM164,40a20,20,0,0,1,19.25,14.61,36,36,0,0,0-15,24.93A20.42,20.42,0,0,1,164,80a20,20,0,0,1,0-40Z" })
};
function fi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ga[n]
    }
  );
}
const ka = {
  regular: /* @__PURE__ */ t("path", { d: "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z" })
};
function bi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ka[n]
    }
  );
}
const va = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" })
};
function xa({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: va[n]
    }
  );
}
const ya = {
  regular: /* @__PURE__ */ t("path", { d: "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" })
};
function gi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ya[n]
    }
  );
}
const Na = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function ki({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Na[n]
    }
  );
}
const wa = {
  regular: /* @__PURE__ */ t("path", { d: "M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z" })
};
function vi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: wa[n]
    }
  );
}
const Aa = {
  regular: /* @__PURE__ */ t("path", { d: "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z" })
};
function xi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Aa[n]
    }
  );
}
const Sa = {
  regular: /* @__PURE__ */ t("path", { d: "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z" })
};
function yi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Sa[n]
    }
  );
}
const Pa = {
  regular: /* @__PURE__ */ t("path", { d: "M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z" })
};
function Ba({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Pa[n]
    }
  );
}
const ja = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" })
};
function Ht({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ja[n]
    }
  );
}
const Ma = {
  regular: /* @__PURE__ */ t("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" })
};
function Ha({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ma[n]
    }
  );
}
const Ca = {
  regular: /* @__PURE__ */ t("path", { d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z" })
};
function Ct({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ca[n]
    }
  );
}
const Ta = {
  regular: /* @__PURE__ */ t("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" })
};
function tt({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ta[n]
    }
  );
}
const Za = {
  regular: /* @__PURE__ */ t("path", { d: "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z" })
};
function Tt({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Za[n]
    }
  );
}
const $a = {
  regular: /* @__PURE__ */ t("path", { d: "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V240a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z" })
};
function Ia({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: $a[n]
    }
  );
}
const Va = {
  regular: /* @__PURE__ */ t("path", { d: "M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z" })
};
function La({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Va[n]
    }
  );
}
const Da = {
  regular: /* @__PURE__ */ t("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" })
};
function Ni({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Da[n]
    }
  );
}
const Fa = {
  regular: /* @__PURE__ */ t("path", { d: "M197.66,69.66,83.31,184H168a8,8,0,0,1,0,16H64a8,8,0,0,1-8-8V88a8,8,0,0,1,16,0v84.69L186.34,58.34a8,8,0,0,1,11.32,11.32Z" })
};
function Ea({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Fa[n]
    }
  );
}
const Ra = {
  regular: /* @__PURE__ */ t("path", { d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" })
};
function Oa({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Ra[n]
    }
  );
}
const za = {
  regular: /* @__PURE__ */ t("path", { d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" })
};
function qa({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: za[n]
    }
  );
}
const Ya = {
  regular: /* @__PURE__ */ t("path", { d: "M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" })
};
function _a({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ya[n]
    }
  );
}
const Ua = {
  regular: /* @__PURE__ */ t("path", { d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z" })
};
function Wa({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ua[n]
    }
  );
}
const Ga = {
  regular: /* @__PURE__ */ t("path", { d: "M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z" })
};
function wi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", "mds-icon-flip", a].filter(Boolean).join(" "),
      ...r,
      children: Ga[n]
    }
  );
}
const Qa = {
  regular: /* @__PURE__ */ t("path", { d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z" })
};
function Ai({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Qa[n]
    }
  );
}
const Ka = {
  regular: /* @__PURE__ */ t("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" })
};
function Si({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Ka[n]
    }
  );
}
const Xa = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function Ja({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: Xa[n]
    }
  );
}
const er = {
  regular: /* @__PURE__ */ t("path", { d: "M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" })
};
function tr({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: er[n]
    }
  );
}
const nr = {
  regular: /* @__PURE__ */ t("path", { d: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z" })
};
function Pi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: nr[n]
    }
  );
}
const ar = {
  regular: /* @__PURE__ */ t("path", { d: "M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z" })
};
function Bi({
  size: e = 20,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ar[n]
    }
  );
}
const rr = {
  regular: /* @__PURE__ */ t("path", { d: "M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z" })
};
function ji({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: rr[n]
    }
  );
}
const sr = {
  regular: /* @__PURE__ */ t("path", { d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z" })
};
function Mi({
  size: e = 24,
  weight: n = "regular",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: sr[n]
    }
  );
}
const ir = {
  bold: /* @__PURE__ */ t("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" })
};
function Hi({
  size: e = 14,
  weight: n = "bold",
  className: a,
  ...r
}) {
  return /* @__PURE__ */ t(
    "svg",
    {
      viewBox: "0 0 256 256",
      fill: "currentColor",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: ["mds-icon", a].filter(Boolean).join(" "),
      ...r,
      children: ir[n]
    }
  );
}
const Ci = ["nav-delivery", "back", "forward", "transfer", "movement-in", "movement-out", "send"];
function K({
  value: e,
  flow: n,
  debt: a,
  size: r = "md",
  state: s = "idle",
  disabled: i = !1,
  className: l,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const { hidden: p } = de(), b = p && e !== null && e !== void 0, f = G(e, { flow: n, debt: a, hidden: b, texts: E() }), g = ["mds-money", `mds-money--${r}`, r === "lg" ? "mds-number-lg" : "", i ? "mds-money--disabled" : "", l].filter(Boolean).join(" ");
  return s === "loading" ? /* @__PURE__ */ t("span", { ref: c, id: o, style: m, className: g, "aria-busy": "true", ...h, children: /* @__PURE__ */ t("span", { className: "mds-money-skeleton", "aria-hidden": "true" }) }) : /* @__PURE__ */ u("span", { ref: c, id: o, style: m, className: g, ...h, children: [
    /* @__PURE__ */ u("span", { className: "mds-money-visual", "aria-hidden": "true", children: [
      f.debtWord ? /* @__PURE__ */ t("span", { className: "mds-money-debt", children: f.debtWord }) : null,
      f.missing ? /* @__PURE__ */ t("span", { className: "mds-money-missing", children: E().missingGlyph }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t("bdi", { className: "mds-money-value", dir: "ltr", children: f.hidden ? E().hiddenGlyph : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ u("span", { className: "mds-money-integer", children: [
            f.sign,
            f.int
          ] }),
          f.frac ? /* @__PURE__ */ t("span", { className: "mds-money-fraction", children: f.frac }) : null
        ] }) }),
        /* @__PURE__ */ t("span", { className: "mds-money-unit", children: f.unit })
      ] })
    ] }, b ? "hidden" : "shown"),
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: f.aria })
  ] });
}
const Ti = [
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
function dr({
  onChange: e,
  disabled: n = !1,
  density: a = "regular",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const { hidden: m, visible: c } = de(), h = m ? Bn : Sn, p = d(m ? "button.showAmounts" : "button.hideAmounts"), b = [
    "mds-amount-visibility-toggle",
    a === "large" ? "mds-amount-visibility-toggle--large" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: l,
      id: s,
      style: i,
      ...o,
      type: "button",
      className: b,
      "aria-label": p,
      disabled: n,
      onClick: () => e?.(!c),
      children: /* @__PURE__ */ t(h, { size: 24 })
    }
  );
}
const Zi = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "amountsShown",
  "amountsHidden"
];
function $i({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: o,
  style: m,
  ref: c,
  "aria-label": h,
  ...p
}) {
  const b = [
    // .mds-control-row (base.css): the shared row-plain anatomy; the box
    // aligns to the FIRST text line, so the alignment overrides to start.
    "mds-control-row",
    "mds-checkbox",
    a ? "mds-checkbox--selected" : "",
    s ? "mds-checkbox--disabled" : "",
    i === "error" ? "mds-checkbox--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("label", { ref: c, id: o, style: m, className: b, ...p, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-checkbox-input mds-sr-input",
        checked: a,
        disabled: s,
        onChange: (f) => r?.(f.target.checked),
        "aria-label": h,
        "aria-invalid": i === "error" || void 0
      }
    ),
    /* @__PURE__ */ t("span", { className: "mds-checkbox-box", "aria-hidden": "true", children: /* @__PURE__ */ t(be, { size: 14 }) }),
    /* @__PURE__ */ u("span", { className: "mds-checkbox-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-checkbox-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-checkbox-caption mds-type-caption", children: n }) : null
    ] }),
    i === "error" ? /* @__PURE__ */ t("span", { className: "mds-checkbox-error mds-type-caption", children: d("checkbox.tickThis") }) : null
  ] });
}
const Ii = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function Vi({
  label: e,
  items: n,
  value: a,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const p = Ie(), b = [
    "mds-radio",
    s ? "mds-radio--disabled" : "",
    i === "error" ? "mds-radio--error" : "",
    l
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: c, id: o, style: m, className: b, ...h, children: [
    /* @__PURE__ */ t("span", { className: "mds-radio-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-radio-surface", role: "radiogroup", "aria-label": e, children: n.map((f) => {
      const g = f.value === a;
      return /* @__PURE__ */ u("label", { className: "mds-control-row mds-radio-row", children: [
        /* @__PURE__ */ t(
          "input",
          {
            type: "radio",
            className: "mds-radio-input mds-sr-input",
            name: p,
            checked: g,
            disabled: s || f.disabled,
            onChange: () => r?.(f.value)
          }
        ),
        /* @__PURE__ */ t("span", { className: "mds-radio-circle", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-radio-dot" }) }),
        /* @__PURE__ */ u("span", { className: "mds-radio-text mds-control-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-radio-row-label mds-type-body", children: f.label }),
          f.caption ? /* @__PURE__ */ t("span", { className: "mds-radio-caption mds-type-caption", children: f.caption }) : null
        ] })
      ] }, f.value);
    }) }),
    i === "error" ? /* @__PURE__ */ t("span", { className: "mds-radio-error mds-type-caption", children: d("radio.choose").replace("{label}", e) }) : null
  ] });
}
const Li = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "error"
];
function or({
  label: e,
  caption: n,
  selected: a = !1,
  onChange: r,
  disabled: s = !1,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = [
    // .mds-control-row (base.css): the whole row is the switch's press zone.
    "mds-control-row",
    "mds-toggle",
    a ? "mds-toggle--selected" : "",
    s ? "mds-toggle--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("label", { ref: m, id: l, style: o, className: h, ...c, children: [
    /* @__PURE__ */ t(
      "input",
      {
        type: "checkbox",
        className: "mds-toggle-input mds-sr-input",
        role: "switch",
        checked: a,
        disabled: s,
        onChange: (p) => r?.(p.target.checked),
        "aria-checked": a
      }
    ),
    /* @__PURE__ */ u("span", { className: "mds-toggle-text mds-control-text", children: [
      /* @__PURE__ */ t("span", { className: "mds-toggle-label mds-type-body", children: e }),
      n ? /* @__PURE__ */ t("span", { className: "mds-toggle-caption mds-type-caption", children: n }) : null
    ] }),
    /* @__PURE__ */ t("span", { className: "mds-toggle-switch", "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-toggle-track", children: /* @__PURE__ */ t("span", { className: "mds-toggle-thumb", children: /* @__PURE__ */ t(be, { size: 14 }) }) }) })
  ] });
}
const Di = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled"
];
function lr({
  label: e,
  placeholder: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = a.length > 0, p = [
    "mds-search-field",
    s ? "mds-search-field--disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: m, id: l, style: o, className: p, ...c, children: [
    /* @__PURE__ */ t(In, { size: 20 }),
    /* @__PURE__ */ t(
      "input",
      {
        type: "search",
        className: "mds-search-field-input",
        role: "searchbox",
        "aria-label": e,
        placeholder: n,
        value: a,
        disabled: s,
        enterKeyHint: "search",
        onChange: (b) => r?.(b.target.value)
      }
    ),
    h ? /* @__PURE__ */ t(
      cr,
      {
        onClear: () => {
          r?.("");
        }
      }
    ) : null
  ] });
}
function cr({ onClear: e }) {
  const { isPressed: n, pressProps: a } = H({ onPress: e });
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: ["mds-search-field-clear", n ? "mds-search-field-clear--pressed" : ""].filter(Boolean).join(" "),
      "data-ds-exempt": "",
      "aria-label": d("sr.clearSearch"),
      ...a,
      children: /* @__PURE__ */ t(Se, { size: 20 })
    }
  );
}
const Fi = [
  "default",
  "focused",
  "disabled",
  "withText"
];
function Pe({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: l = !1,
  optional: o = !1,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = Ie(), g = ye(() => `${f}-error`, [f]), k = [
    "mds-field",
    "mds-text-area",
    i === "error" ? "mds-text-area--error" : "",
    l ? "mds-text-area--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ u("label", { className: "mds-text-area-label mds-type-label", htmlFor: c ?? f, children: [
      e,
      o ? /* @__PURE__ */ t("span", { className: "mds-text-area-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "textarea",
      {
        ref: p,
        id: c ?? f,
        className: "mds-text-area-input mds-field-input",
        rows: 1,
        value: a,
        disabled: l,
        placeholder: s,
        "aria-multiline": "true",
        "aria-invalid": i === "error" || void 0,
        "aria-describedby": i === "error" ? g : void 0,
        enterKeyHint: "enter",
        onChange: (v) => r?.(v.target.value),
        onInput: (v) => {
          const x = v.currentTarget;
          x.style.height = "auto", x.style.height = `${x.scrollHeight}px`;
        }
      }
    ),
    i === "error" ? /* @__PURE__ */ u("span", { id: g, className: "mds-text-area-help mds-type-caption", children: [
      /* @__PURE__ */ t(Dn, { size: 16 }),
      /* @__PURE__ */ t("span", { children: n })
    ] }) : n ? /* @__PURE__ */ t("span", { className: "mds-text-area-help mds-type-caption", children: /* @__PURE__ */ t("span", { children: n }) }) : null
  ] });
}
const Ei = [
  "default",
  "focused",
  "error",
  "disabled",
  "grown"
], st = 1632, mr = 1641, ur = 1643;
function hr(e) {
  let n = "", a = !1;
  for (const s of e) {
    const i = s.codePointAt(0);
    if (i >= st && i <= mr) {
      const l = String(i - st);
      n = r(n, l);
      continue;
    }
    if (s >= "0" && s <= "9") {
      n = r(n, s);
      continue;
    }
    if ((i === ur || s === "." || s === ",") && !a) {
      n === "" && (n = "0"), n += ".", a = !0;
      continue;
    }
  }
  return n;
  function r(s, i) {
    return s.includes(".") && s.length - s.indexOf(".") - 1 >= 3 || s === "0" && i === "0" ? s : s === "0" ? i : s + i;
  }
}
function pr({
  label: e,
  caption: n,
  value: a = "",
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  draft: l = !1,
  className: o,
  id: m,
  style: c,
  ref: h,
  useSystemKeyboard: p = !0,
  ...b
}) {
  const [f, g] = w(!1), k = [
    "mds-amount-field",
    s ? "mds-amount-field--disabled" : "",
    i === "error" ? "mds-amount-field--error" : "",
    l ? "mds-amount-field--draft" : "",
    o
  ].filter(Boolean).join(" "), v = f || a === "" ? a : G(a, { texts: E() }).int + (a.includes(".") ? G(a, { texts: E() }).frac : "");
  return /* @__PURE__ */ u("div", { id: m, style: c, className: k, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-amount-field-label mds-type-label", children: e }),
    /* @__PURE__ */ u("div", { className: "mds-amount-field-box", children: [
      /* @__PURE__ */ t(
        "input",
        {
          ref: h,
          className: [
            "mds-amount-field-input",
            // ADDENDUM 2.1: past 13 characters the type drops in ONE step to
            // number-lg — the shared .mds-number-lg class (base.css), exactly
            // the Money/HeroSurface drop (23.20).
            v.length > 13 ? "mds-number-lg" : ""
          ].filter(Boolean).join(" "),
          inputMode: p ? "decimal" : "none",
          enterKeyHint: "next",
          value: v,
          disabled: s,
          "aria-label": e,
          "aria-invalid": i === "error" || void 0,
          onFocus: () => g(!0),
          onBlur: () => g(!1),
          "data-long": v.length > 13 ? "true" : void 0,
          onChange: (x) => r?.(hr(x.target.value))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-amount-field-unit", children: E().unit })
    ] }),
    i === "error" && n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : n ? /* @__PURE__ */ t("span", { className: "mds-amount-field-help", children: n }) : null
  ] });
}
const Ri = [
  "default",
  "focused",
  "error",
  "disabled",
  "long"
], ee = {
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
function te({ value: e, label: n, style: a, disabled: r, onPress: s }) {
  const { isPressed: i, pressProps: l } = H({ onPress: s, disabled: r }), o = [
    "mds-keypad-key",
    "mds-keypad-key--glyph",
    i ? "mds-keypad-key--pressed" : "",
    r ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: o,
      style: a,
      "aria-label": d(n),
      "aria-disabled": r || void 0,
      disabled: r,
      ...l,
      children: /* @__PURE__ */ t("span", { className: "mds-keypad-key-label mds-number-lg", children: e })
    }
  );
}
function fr({ style: e, disabled: n, onPress: a, onLongPress: r }) {
  const { isPressed: s, pressProps: i } = H({ onPress: a, onLongPress: r, disabled: n }), l = [
    "mds-keypad-key",
    "mds-keypad-key--backspace",
    s ? "mds-keypad-key--pressed" : "",
    n ? "mds-keypad-key--disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: l,
      style: e,
      "aria-label": d("keypad.srBackspace"),
      "aria-disabled": n || void 0,
      disabled: n,
      ...i,
      children: /* @__PURE__ */ t(Ba, { size: 24 })
    }
  );
}
function Oi({
  value: e = "",
  onChange: n,
  onLongPress: a,
  disabled: r = !1,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const c = e.includes("."), h = c ? (e.split(".")[1] ?? "").length : 0, p = c && h >= 3, b = ["mds-keypad", r ? "mds-keypad--disabled" : "", s].filter(Boolean).join(" "), f = (g) => r || g === "." && c || g !== "." && p;
  return /* @__PURE__ */ u(
    "div",
    {
      ref: o,
      id: i,
      style: l,
      className: b,
      dir: "ltr",
      role: "group",
      "aria-label": d("keypad.srGroup"),
      "data-value": e,
      ...m,
      children: [
        /* @__PURE__ */ t(te, { value: "1", label: ee[1], style: { gridArea: "1 / 1 / 2 / 2" }, disabled: f("1"), onPress: () => n?.("1") }),
        /* @__PURE__ */ t(te, { value: "2", label: ee[2], style: { gridArea: "1 / 2 / 2 / 3" }, disabled: f("2"), onPress: () => n?.("2") }),
        /* @__PURE__ */ t(te, { value: "3", label: ee[3], style: { gridArea: "1 / 3 / 2 / 4" }, disabled: f("3"), onPress: () => n?.("3") }),
        /* @__PURE__ */ t(
          fr,
          {
            style: { gridArea: "1 / 4 / 3 / 5" },
            disabled: r,
            onPress: () => n?.("backspace"),
            onLongPress: () => a?.()
          }
        ),
        /* @__PURE__ */ t(te, { value: "4", label: ee[4], style: { gridArea: "2 / 1 / 3 / 2" }, disabled: f("4"), onPress: () => n?.("4") }),
        /* @__PURE__ */ t(te, { value: "5", label: ee[5], style: { gridArea: "2 / 2 / 3 / 3" }, disabled: f("5"), onPress: () => n?.("5") }),
        /* @__PURE__ */ t(te, { value: "6", label: ee[6], style: { gridArea: "2 / 3 / 3 / 4" }, disabled: f("6"), onPress: () => n?.("6") }),
        /* @__PURE__ */ t(te, { value: "7", label: ee[7], style: { gridArea: "3 / 1 / 4 / 2" }, disabled: f("7"), onPress: () => n?.("7") }),
        /* @__PURE__ */ t(te, { value: "8", label: ee[8], style: { gridArea: "3 / 2 / 4 / 3" }, disabled: f("8"), onPress: () => n?.("8") }),
        /* @__PURE__ */ t(te, { value: "9", label: ee[9], style: { gridArea: "3 / 3 / 4 / 4" }, disabled: f("9"), onPress: () => n?.("9") }),
        /* @__PURE__ */ t(te, { value: ".", label: ee["."], style: { gridArea: "3 / 4 / 4 / 5" }, disabled: f("."), onPress: () => n?.(".") }),
        /* @__PURE__ */ t(te, { value: "0", label: ee[0], style: { gridArea: "4 / 1 / 5 / 3" }, disabled: f("0"), onPress: () => n?.("0") }),
        /* @__PURE__ */ t(te, { value: "000", label: ee["000"], style: { gridArea: "4 / 3 / 5 / 5" }, disabled: f("000"), onPress: () => n?.("000") })
      ]
    }
  );
}
const zi = [
  "default",
  "pressed",
  "disabled",
  "decimal-disabled",
  "fraction-full"
], he = [
  { value: "in", word: "movement.in" },
  { value: "out", word: "movement.out" },
  { value: "transfer", word: "movement.transfer" }
];
function qi({
  value: e,
  onChange: n,
  disabled: a = !1,
  state: r = "idle",
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const c = [
    "mds-movement-type",
    r === "error" ? "mds-movement-type--error" : "",
    s
  ].filter(Boolean).join(" "), h = (p, b) => {
    const f = p === void 0 ? -1 : he.findIndex((g) => g.value === p);
    return he[(f + b + he.length) % he.length] ?? he[0];
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: o,
      id: i,
      style: l,
      className: c,
      role: "radiogroup",
      "aria-label": d("movementType.srGroup"),
      "data-value": e ?? "",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-segmented", children: he.map((p) => /* @__PURE__ */ t(
          br,
          {
            segment: p,
            selected: p.value === e,
            disabled: a,
            onChange: n,
            walk: h
          },
          p.value
        )) }),
        r === "error" ? /* @__PURE__ */ t("span", { className: "mds-movement-type-error mds-type-caption", children: d("movementType.choose") }) : null
      ]
    }
  );
}
function br({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r,
  walk: s
}) {
  const { isPressed: i, pressProps: l } = H({ onPress: () => r?.(e.value), disabled: a }), o = [
    "mds-segmented-segment",
    n ? "mds-segmented-segment--selected" : "",
    i ? "mds-segmented-segment--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": d(e.word),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      onKeyDown: (m) => {
        const c = m.key === "ArrowLeft" || m.key === "ArrowDown" ? 1 : m.key === "ArrowRight" || m.key === "ArrowUp" ? -1 : 0;
        if (c === 0) return;
        m.preventDefault();
        const h = s(e.value, c);
        r?.(h.value);
        const p = m.currentTarget.parentElement;
        (p ? Array.from(p.querySelectorAll('[role="radio"]')) : [])[he.findIndex((f) => f.value === h.value)]?.focus();
      },
      ...l,
      children: /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: d(e.word) })
    }
  );
}
const Yi = [
  "default",
  "selected",
  "pressed",
  "disabled",
  "error"
], gr = xt("motion.response-max-ms");
function kr({
  label: e,
  value: n,
  onChange: a,
  min: r = 0,
  max: s,
  step: i = 1,
  disabled: l = !1,
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const b = n ?? r, f = l || b <= r, g = l || s !== void 0 && b >= s, [k, v] = w(null), x = k ?? String(b), y = D(null), N = D(() => {
  }), A = D(n), P = re(() => {
    y.current !== null && (clearInterval(y.current), y.current = null);
  }, []), S = re(
    (Z) => {
      v(null);
      const $ = (A.current ?? r) + Z * i;
      $ < r || s !== void 0 && $ > s || a?.($);
    },
    [r, s, i, a]
  );
  _(() => {
    N.current = S, A.current = n;
  });
  const V = re((Z) => {
    P(), N.current(Z), y.current = setInterval(() => N.current(Z), gr);
  }, [P]);
  _(() => P, [P]);
  const j = ["mds-quantity-stepper", l ? "mds-quantity-stepper--disabled" : "", o].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: h,
      id: m,
      style: c,
      className: j,
      dir: "ltr",
      role: "group",
      "aria-label": e,
      "data-value": b,
      ...p,
      children: [
        /* @__PURE__ */ t(
          it,
          {
            icon: /* @__PURE__ */ t(Ha, { size: 20 }),
            name: d("quantity.decrease"),
            disabled: f,
            step: () => S(-1),
            startRepeat: () => V(-1),
            stopRepeat: P
          }
        ),
        /* @__PURE__ */ t(
          "input",
          {
            type: "text",
            className: "mds-quantity-stepper-input mds-type-amount-row",
            inputMode: "numeric",
            "aria-label": e,
            value: x,
            disabled: l,
            onFocus: () => v(String(b)),
            onChange: (Z) => {
              const $ = Z.currentTarget.value;
              v($);
              const B = Number.parseInt($, 10);
              Number.isFinite(B) && B >= r && (s === void 0 || B <= s) && a?.(B);
            },
            onBlur: () => {
              const Z = Number.parseInt(k ?? "", 10), $ = Number.isFinite(Z) ? Math.min(Math.max(Z, r), s ?? Number.MAX_SAFE_INTEGER) : b, B = Math.round($ / i) * i, C = Math.min(Math.max(B, r), s ?? Number.MAX_SAFE_INTEGER);
              C !== b && a?.(C), v(null);
            }
          }
        ),
        /* @__PURE__ */ t(
          it,
          {
            icon: /* @__PURE__ */ t(Ht, { size: 20 }),
            name: d("quantity.increase"),
            disabled: g,
            step: () => S(1),
            startRepeat: () => V(1),
            stopRepeat: P
          }
        )
      ]
    }
  );
}
function it({
  icon: e,
  name: n,
  disabled: a,
  step: r,
  startRepeat: s,
  stopRepeat: i
}) {
  const { isPressed: l, pressProps: o } = H({
    onPress: r,
    onLongPress: s,
    disabled: a
  }), m = [
    "mds-quantity-stepper-button",
    l ? "mds-quantity-stepper-button--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: m,
      "aria-label": n,
      "aria-disabled": a || void 0,
      disabled: a,
      onKeyDown: (c) => {
        (c.key === " " || c.key === "Enter") && !c.repeat && (c.preventDefault(), s());
      },
      onKeyUp: (c) => {
        (c.key === " " || c.key === "Enter") && i();
      },
      ...o,
      onPointerUp: (c) => {
        i(), o.onPointerUp(c);
      },
      onPointerCancel: (c) => {
        i(), o.onPointerCancel(c);
      },
      children: e
    }
  );
}
const _i = [
  "default",
  "pressed",
  "at-min",
  "at-max",
  "typing",
  "disabled"
], vr = {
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
function oe(e) {
  if (!e) return;
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)) && !(r < 1 || r > 12 || a < 1 || a > nt(s, r)))
    return { year: s, month: r, day: a };
}
function nt(e, n) {
  return new Date(Date.UTC(e, n, 0)).getUTCDate();
}
function Y(e) {
  return `${we(e.day)}/${we(e.month)}/${e.year}`;
}
function U(e) {
  return Math.floor(Date.UTC(e.year, e.month - 1, e.day) / 864e5);
}
function pe(e) {
  const n = new Date(e * 864e5);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function ae(e) {
  const n = oe(e);
  return n ? n.year * 1e4 + n.month * 100 + n.day : Number.NaN;
}
function we(e) {
  return e < 10 ? `0${e}` : String(e);
}
function xr(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Zt(e, n) {
  const a = (xr(e) - n + 7) % 7;
  return pe(U(e) - a);
}
function $t(e) {
  return { year: e.year, month: e.month, day: 1 };
}
function yr(e) {
  return { year: e.year, month: e.month, day: nt(e.year, e.month) };
}
function Le(e, n) {
  const a = oe(e.start);
  if (!a) return e;
  if (e.size === "week")
    return { ...e, start: Y(Zt(a, n)) };
  if (e.size === "month")
    return { ...e, start: Y($t(a)) };
  if (e.size === "custom") {
    const r = oe(e.end ?? e.start) ?? a, [s, i] = U(a) <= U(r) ? [a, r] : [r, a];
    return { size: "custom", start: Y(s), end: Y(i) };
  }
  return { ...e, start: Y(a) };
}
function Ce(e) {
  const n = oe(e.start);
  return n ? e.size === "day" ? n : e.size === "week" ? pe(U(n) + 6) : e.size === "month" ? yr(n) : oe(e.end ?? e.start) ?? n : Be();
}
function dt(e, n, a) {
  const r = Le(e, n), s = oe(r.start);
  if (!s) return r;
  if (r.size === "month") {
    const i = s.month + a, l = i < 1 ? { year: s.year - 1, month: 12, day: 1 } : i > 12 ? { year: s.year + 1, month: 1, day: 1 } : { year: s.year, month: i, day: 1 };
    return { size: "month", start: Y(l) };
  }
  if (r.size === "week")
    return { size: "week", start: Y(pe(U(s) + a * 7)) };
  if (r.size === "custom") {
    const i = U(Ce(r)) - U(s) + 1, l = a * i;
    return {
      size: "custom",
      start: Y(pe(U(s) + l)),
      end: Y(pe(U(Ce(r)) + l))
    };
  }
  return { size: "day", start: Y(pe(U(s) + a)) };
}
function Nr(e, n, a) {
  return e === "month" ? { size: "month", start: Y($t(a)) } : e === "week" ? { size: "week", start: Y(Zt(a, n)) } : { size: "day", start: Y(a) };
}
function wr(e, n) {
  return ae(e.start) === ae(n.start) && e.size === n.size;
}
function Be() {
  const e = /* @__PURE__ */ new Date();
  return { year: e.getFullYear(), month: e.getMonth() + 1, day: e.getDate() };
}
function Te(e) {
  return d(vr[e]);
}
function Ze(e) {
  return `${e.day} ${Te(e.month)}`;
}
function It(e, n, a = Be()) {
  const r = Le(e, n), s = oe(r.start);
  if (!s) return { text: "", spoken: "" };
  const i = Ce(r);
  return r.size === "month" ? {
    text: `${we(s.month)}/${s.year}`,
    spoken: `${Te(s.month)} ${s.year}`
  } : r.size === "week" ? {
    text: `${ot(s)} – ${ot(i)}`,
    spoken: `${Ze(s)} ${d("period.spokenTo")} ${lt(i, s)}`
  } : r.size === "custom" ? {
    text: `${Y(s)} – ${Y(i)}`,
    spoken: `${Ze(s)} ${d("period.spokenTo")} ${lt(i, s)}`
  } : {
    text: U(s) === U(a) ? d("dateWord.today") : Y(s),
    spoken: `${s.day} ${Te(s.month)} ${s.year}`
  };
}
function ot(e) {
  return `${we(e.day)}/${we(e.month)}`;
}
function lt(e, n) {
  return e.year !== n.year ? `${Ze(e)} ${e.year} ${n.year}` : e.month !== n.month ? `${Ze(e)} ${e.year}` : `${e.day} ${Te(e.month)} ${e.year}`;
}
function Q({
  label: e,
  onPress: n,
  onLongPress: a,
  disabled: r = !1,
  density: s = "regular",
  className: i,
  id: l,
  style: o,
  ref: m,
  children: c,
  ...h
}) {
  const { isPressed: p, pressProps: b } = H({ onPress: n, onLongPress: a, disabled: r }), f = [
    "mds-icon-button",
    s === "large" ? "mds-icon-button--large" : "",
    p ? "mds-icon-button--pressed" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      ref: m,
      id: l,
      style: o,
      ...h,
      ...b,
      type: "button",
      className: f,
      "aria-label": e,
      disabled: r,
      children: c
    }
  );
}
const Ui = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "large"
], _e = [
  "day.0",
  "day.1",
  "day.2",
  "day.3",
  "day.4",
  "day.5",
  "day.6"
], Vt = {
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
function Ar({
  month: e,
  value: n,
  items: a,
  min: r,
  max: s,
  weekStart: i = 0,
  mode: l = "single",
  onChange: o,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = Be(), g = ye(() => {
    const S = e.split("/");
    if (S.length === 2) {
      const V = Number.parseInt(S[1], 10), j = Number.parseInt(S[0], 10);
      if (Number.isFinite(V) && Number.isFinite(j) && j >= 1 && j <= 12)
        return { year: V, month: j };
    }
    return { year: f.year, month: f.month };
  }, [e, f.year, f.month]), k = ye(
    () => Pr(g.year, g.month, i),
    [g.year, g.month, i]
  ), v = l === "single" && typeof n == "string" ? n : void 0, x = l === "range" && n !== void 0 && typeof n != "string" ? n : void 0, y = k.flat().find((S) => S !== null)?.date, N = ["mds-month-grid", `mds-month-grid--${l}`, m].filter(Boolean).join(" "), A = d("month.srGrid", { month: d(Vt[g.month]), year: g.year }), P = (S) => {
    if (l === "single") {
      o?.(S.date);
      return;
    }
    if (l === "range") {
      if (x === void 0 || x.start === void 0 || x.end !== void 0) {
        o?.({ start: S.date });
        return;
      }
      if (ae(S.date) <= ae(x.start)) {
        o?.({ start: S.date });
        return;
      }
      o?.({ start: x.start, end: S.date });
    }
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: h,
      className: N,
      role: "grid",
      "aria-label": A,
      "data-month": `${String(g.month).padStart(2, "0")}/${g.year}`,
      onKeyDown: l === "view" ? void 0 : (S) => Mr(S),
      ...b,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-month-days", role: "row", children: _e.map((S, V) => /* @__PURE__ */ t("span", { className: "mds-month-day-name mds-type-micro", role: "columnheader", children: d(_e[(V + i) % 7]) }, V)) }),
        k.map((S, V) => /* @__PURE__ */ t("div", { className: "mds-month-week", role: "row", children: S.map((j, Z) => {
          if (!j)
            return /* @__PURE__ */ t("span", { className: "mds-month-cell mds-month-cell--empty", role: "gridcell" }, Z);
          const $ = j.date === y;
          return /* @__PURE__ */ t(
            Sr,
            {
              day: j,
              selected: v === j.date,
              rangeStart: x?.start === j.date,
              rangeEnd: x?.end === j.date,
              inRange: x?.start !== void 0 && x?.end !== void 0 && ae(x.start) <= ae(j.date) && ae(j.date) <= ae(x.end),
              count: a?.[j.date] ?? 0,
              disabled: r !== void 0 && ae(j.date) < ae(r) || s !== void 0 && ae(j.date) > ae(s),
              focusable: $,
              mode: l,
              isToday: U(j) === U(f),
              onPick: P
            },
            j.date
          );
        }) }, V))
      ]
    }
  );
}
function Sr({
  day: e,
  selected: n,
  rangeStart: a,
  rangeEnd: r,
  inRange: s,
  count: i,
  disabled: l,
  focusable: o,
  mode: m,
  isToday: c,
  onPick: h
}) {
  const p = m !== "view" && !l, { isPressed: b, pressProps: f } = H({
    onPress: () => h(e),
    disabled: !p
  }), g = Br(e, c, i), k = [
    "mds-month-cell-button",
    n || a || r ? "mds-month-cell-button--selected" : "",
    s ? "mds-month-cell-button--in-range" : "",
    a ? "mds-month-cell-button--range-start" : "",
    r ? "mds-month-cell-button--range-end" : "",
    c ? "mds-month-cell-button--today" : "",
    b ? "mds-month-cell-button--pressed" : ""
  ].filter(Boolean).join(" "), v = /* @__PURE__ */ u("span", { className: i >= 1 ? "mds-month-dots" : "mds-month-dots mds-month-dots--empty", "aria-hidden": "true", children: [
    i >= 1 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    i >= 2 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null,
    i >= 3 ? /* @__PURE__ */ t("span", { className: "mds-month-dot" }) : null
  ] }), x = /* @__PURE__ */ t("span", { className: "mds-month-mark", children: /* @__PURE__ */ t("span", { className: "mds-month-mark-number mds-type-body", children: e.day }) });
  return /* @__PURE__ */ t("span", { className: "mds-month-cell", role: "gridcell", "aria-selected": n || a || r || s ? !0 : void 0, children: m === "view" ? /* @__PURE__ */ u("span", { className: "mds-month-cell-static", "data-day": e.date, children: [
    x,
    v
  ] }) : /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: k,
      "aria-label": g,
      disabled: l,
      tabIndex: o ? 0 : -1,
      "data-day": e.date,
      ...p ? f : {},
      children: [
        x,
        v
      ]
    }
  ) });
}
function Pr(e, n, a) {
  const r = nt(e, n), s = (new Date(Date.UTC(e, n - 1, 1)).getUTCDay() - a + 7) % 7, i = [];
  for (let o = 0; o < s; o += 1) i.push(null);
  for (let o = 1; o <= r; o += 1)
    i.push({ year: e, month: n, day: o, date: Y({ year: e, month: n, day: o }) });
  for (; i.length % 7 !== 0; ) i.push(null);
  const l = [];
  for (let o = 0; o < i.length; o += 7) l.push(i.slice(o, o + 7));
  return l;
}
function Br(e, n, a) {
  let r = d("month.srCell", {
    day: e.day,
    month: d(Vt[e.month]),
    weekday: d(_e[jr(e)])
  });
  return n && (r = d("month.srCellToday", { name: r, today: d("dateWord.today") })), a > 0 && (r = d("month.srCellCount", { name: r, counted: Ke(a, yt.dayItems) })), r;
}
function jr(e) {
  return new Date(Date.UTC(e.year, e.month - 1, e.day)).getUTCDay();
}
function Mr(e) {
  if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) return;
  const n = document.activeElement;
  if (!n || !n.dataset.day) return;
  const a = Hr(n.dataset.day);
  if (!a) return;
  e.preventDefault();
  const r = e.key === "ArrowRight" ? -1 : e.key === "ArrowLeft" ? 1 : e.key === "ArrowUp" ? -7 : 7, s = Y(pe(U(a) + r)), i = e.currentTarget.querySelector(`button[data-day="${s}"]`);
  i && !i.disabled && i.focus();
}
function Hr(e) {
  const n = e.split("/");
  if (n.length !== 3) return;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  if (!(!Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s)))
    return { year: s, month: r, day: a };
}
const Wi = [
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
function ve({
  variant: e = "primary",
  mode: n = "surface",
  size: a = "md",
  loading: r = !1,
  leading: s,
  trailing: i,
  onPress: l,
  onLongPress: o,
  disabled: m = !1,
  className: c,
  id: h,
  style: p,
  ref: b,
  children: f,
  ...g
}) {
  const { isPressed: k, pressProps: v } = H({
    onPress: l,
    onLongPress: o,
    disabled: m || r
  }), x = At(r), y = [
    "mds-button",
    `mds-button--${e}`,
    `mds-button--${a}`,
    n === "canvas" ? "mds-button--on-canvas" : "",
    k ? "mds-button--pressed" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: b,
      id: h,
      style: p,
      ...g,
      ...v,
      type: "button",
      className: y,
      disabled: m,
      "aria-busy": r || void 0,
      children: [
        x ? /* @__PURE__ */ t("span", { className: "mds-button-spinner", "aria-hidden": "true" }) : s ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: s }) : null,
        /* @__PURE__ */ t("span", { className: "mds-button-label", children: f }),
        i ? /* @__PURE__ */ t("span", { className: "mds-button-icon", children: i }) : null
      ]
    }
  );
}
const Gi = [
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
function le({
  label: e,
  onPress: n,
  loading: a = !1,
  disabled: r = !1,
  describedBy: s,
  caption: i,
  onRetry: l,
  leading: o = !0,
  trailing: m,
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const g = cn(), k = g.keyboardHeight > 0 ? {
    bottom: `calc(${g.keyboardHeight}px + env(safe-area-inset-bottom))`
  } : void 0, v = ["mds-action-bar", o ? "mds-action-bar--more" : "", c].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: b,
      id: h,
      style: { ...k, ...p },
      className: v,
      role: "group",
      "aria-label": e,
      ...f,
      children: [
        i ? /* @__PURE__ */ t(ve, { variant: "text", onPress: l, className: "mds-action-bar-secondary", children: i }) : null,
        /* @__PURE__ */ t(
          ve,
          {
            variant: "primary",
            onPress: n,
            loading: a,
            disabled: r,
            "aria-describedby": s,
            leading: m,
            className: "mds-action-bar-primary",
            children: e
          }
        )
      ]
    }
  );
}
const Qi = [
  "default",
  "pressed",
  "focused",
  "disabled",
  "loading",
  "contentMore",
  "scrolledToEnd",
  "keyboardOpen"
];
function at({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-segmented", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...c,
      children: e.map((h) => /* @__PURE__ */ t(
        Cr,
        {
          segment: h,
          selected: h.value === n,
          disabled: r || h.disabled === !0,
          onChange: a
        },
        h.value
      ))
    }
  );
}
function Cr({
  segment: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = H({ onPress: () => r(e.value), disabled: a }), l = [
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
        e.leading ? /* @__PURE__ */ t("span", { className: "mds-segmented-segment-icon", "aria-hidden": "true", children: e.leading }) : null,
        /* @__PURE__ */ t("span", { className: "mds-segmented-segment-label", children: e.label })
      ]
    }
  );
}
const Ki = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "threeSegments",
  "fourSegments",
  "withIcon"
], Re = /* @__PURE__ */ new Set();
function se({
  label: e,
  variant: n = "detail",
  children: a,
  onDismiss: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const c = D(null), [h, p] = w(0), [b, f] = w(!1), [g, k] = w(!1), v = D(0), x = D(0), y = D(0), N = D(null), A = D(r);
  _(() => {
    A.current = r;
  }, [r]);
  const P = re(() => {
    N.current?.focus?.(), A.current();
  }, []), [S] = w(() => /* @__PURE__ */ Symbol("sheet")), [V] = w(() => (Re.add(S), Re.size >= 2 ? 2 : 1));
  _(
    () => () => {
      Re.delete(S);
    },
    [S]
  );
  const j = () => {
    const T = c.current?.querySelector(".mds-sheet-panel");
    return T ? T.getBoundingClientRect().height * 0.3 : 0;
  }, Z = re(() => {
    if (g) return;
    N.current = document.activeElement ?? null, k(!0), (typeof requestAnimationFrame == "function" ? requestAnimationFrame : (L) => setTimeout(() => L(performance.now()), 0))(() => {
      const L = c.current?.querySelector(".mds-sheet-panel");
      if (!L) {
        P();
        return;
      }
      const J = getComputedStyle(L).transitionDuration, F = J && J !== "0s" && J !== "";
      if (L.style.transform = "translateY(100%)", !F) {
        P();
        return;
      }
      const I = (W) => {
        W.propertyName === "transform" && (L.removeEventListener("transitionend", I), P());
      };
      L.addEventListener("transitionend", I);
    });
  }, [g, P]), $ = (T) => {
    if (!b) return;
    const L = performance.now(), J = L - y.current;
    J > 0 && (v.current = (T.clientY - x.current) / J), x.current = T.clientY, y.current = L, p(Math.max(0, T.clientY - B.current));
  }, B = D(0), C = (T) => {
    const L = T.target, J = c.current?.querySelector(".mds-sheet-body");
    if (!(J?.contains(L) && J && J.scrollTop > 0)) {
      if (g) {
        const I = c.current?.querySelector(".mds-sheet-panel");
        I && (I.style.transform = h ? `translateY(${h}px)` : ""), k(!1);
      }
      v.current = 0, x.current = T.clientY, y.current = performance.now(), f(!0), T.currentTarget.setPointerCapture?.(T.pointerId);
    }
  }, R = () => {
    if (!b) return;
    f(!1);
    const T = h > j(), L = v.current > 0.6;
    T || L ? Z() : p(0);
  };
  _(() => {
    const T = (L) => {
      L.key === "Escape" && Z();
    };
    return window.addEventListener("keydown", T), () => window.removeEventListener("keydown", T);
  }, [Z]);
  const z = [
    "mds-sheet",
    n === "form" ? "mds-sheet--form" : "",
    V === 2 ? "mds-sheet--stacked" : "",
    b ? "mds-sheet--dragging" : "",
    g ? "mds-sheet--closing" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: (T) => {
        c.current = T, typeof o == "function" ? o(T) : o && (o.current = T);
      },
      id: i,
      style: l,
      className: z,
      "data-ds-sheet-level": String(V),
      role: "dialog",
      "aria-modal": "true",
      "aria-label": e,
      ...m,
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-sheet-scrim",
            onClick: () => Z(),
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
                  onPointerDown: (T) => {
                    B.current = T.clientY - h, C(T);
                  },
                  onPointerMove: $,
                  onPointerUp: R,
                  onPointerCancel: R,
                  children: [
                    /* @__PURE__ */ t("span", { className: "mds-sheet-handle", "aria-hidden": "true" }),
                    /* @__PURE__ */ t("header", { className: "mds-sheet-header", children: /* @__PURE__ */ t("h2", { className: "mds-sheet-title mds-type-title-section", children: e }) })
                  ]
                }
              ),
              /* @__PURE__ */ t("div", { className: "mds-sheet-close", children: /* @__PURE__ */ t(Q, { label: e, onPress: Z, children: /* @__PURE__ */ t(Pt, {}) }) }),
              /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: a })
            ]
          }
        )
      ]
    }
  );
}
const Xi = [
  "default",
  "open",
  "dragging",
  "pastThreshold",
  "stacked"
], Lt = ["day", "week", "month"];
function Tr({
  value: e,
  items: n = Lt,
  max: a,
  weekStart: r = 0,
  onChange: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const [h, p] = w(!1), b = Le(e, r), f = Be(), g = It(b, r, f), k = dt(b, r, 1), v = oe(a), x = v !== void 0 && U(Ce(k)) > U(v), y = b.size === "day" || b.size === "week" || b.size === "month" ? Nr(b.size, r, f) : void 0, N = y !== void 0 && !wr(b, y), A = ["mds-period-switcher", i].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: m, id: l, style: o, className: A, "data-size": b.size, ...c, children: [
    /* @__PURE__ */ t(
      Q,
      {
        label: d(ct(b.size, -1)),
        onPress: () => s?.(dt(b, r, -1)),
        children: /* @__PURE__ */ t(Mn, {})
      }
    ),
    n.length === 1 ? /* @__PURE__ */ t($r, { text: g.text }) : /* @__PURE__ */ t(
      Zr,
      {
        name: d("period.srName", { spoken: g.spoken }),
        text: g.text,
        onOpen: () => p(!0)
      }
    ),
    /* @__PURE__ */ t(
      Q,
      {
        label: d(ct(b.size, 1)),
        onPress: () => s?.(k),
        disabled: x,
        children: /* @__PURE__ */ t(Je, { size: 24 })
      }
    ),
    N && y ? /* @__PURE__ */ t(
      ve,
      {
        variant: "secondary",
        mode: "canvas",
        size: "sm",
        className: "mds-period-jump",
        onPress: () => s?.(y),
        children: d(Dr(b.size))
      }
    ) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: g.spoken }),
    h && n.length > 1 ? /* @__PURE__ */ t(
      Ir,
      {
        value: b,
        items: n,
        weekStart: r,
        onResize: (P) => {
          s?.(P), p(!1);
        },
        onDismiss: () => p(!1)
      }
    ) : null
  ] });
}
function Zr({
  name: e,
  text: n,
  onOpen: a
}) {
  const { isPressed: r, pressProps: s } = H({ onPress: a }), i = [
    "mds-period-label",
    "mds-period-label--button",
    r ? "mds-period-label--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("button", { type: "button", className: i, "aria-label": e, ...s, children: [
    /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: n }, n),
    /* @__PURE__ */ t(St, { size: 16, className: "mds-period-label-icon" })
  ] });
}
function $r({ text: e }) {
  return /* @__PURE__ */ t("span", { className: "mds-period-label", children: /* @__PURE__ */ t("span", { className: "mds-period-label-text mds-type-label-strong", children: e }, e) });
}
function Ir({
  value: e,
  items: n,
  weekStart: a,
  onResize: r,
  onDismiss: s
}) {
  const [i, l] = w(!1), o = Lt.filter((m) => n.includes(m)).map((m) => ({
    value: m,
    label: d(Lr(m))
  }));
  return /* @__PURE__ */ u(se, { label: d("period.sheetTitle"), onDismiss: s, children: [
    o.length > 1 ? /* @__PURE__ */ t(
      at,
      {
        label: d("period.sizeGroup"),
        leading: o,
        value: e.size === "custom" ? "" : e.size,
        onChange: (m) => {
          r(Le({ size: m, start: e.start }, a));
        }
      }
    ) : null,
    n.includes("custom") ? /* @__PURE__ */ t(Vr, { armed: i, onArm: () => l(!0) }) : null,
    i ? /* @__PURE__ */ t(le, { label: d("period.apply"), disabled: !0, onPress: () => {
    }, leading: !0 }) : null
  ] });
}
function Vr({ armed: e, onArm: n }) {
  const { isPressed: a, pressProps: r } = H({ onPress: n }), s = [
    "mds-period-custom",
    e ? "mds-period-custom--armed" : "",
    a ? "mds-period-custom--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", className: s, "aria-pressed": e, ...r, children: /* @__PURE__ */ t("span", { className: "mds-period-custom-text mds-type-body-strong", children: d("period.custom") }) });
}
function Lr(e) {
  return e === "day" ? "period.day" : e === "week" ? "period.week" : e === "month" ? "period.month" : "period.custom";
}
function ct(e, n) {
  return e === "day" ? n === -1 ? "period.srDayPrev" : "period.srDayNext" : e === "week" ? n === -1 ? "period.srWeekPrev" : "period.srWeekNext" : e === "month" ? n === -1 ? "period.srMonthPrev" : "period.srMonthNext" : n === -1 ? "period.srCustomPrev" : "period.srCustomNext";
}
function Dr(e) {
  return e === "week" ? "period.thisWeek" : e === "month" ? "period.thisMonth" : "period.today";
}
const Ji = [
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
function Dt({ label: e, value: n, min: a, max: r, onChange: s, onDismiss: i }) {
  const [l, o] = w(() => {
    const c = oe(n) ?? Be();
    return { size: "month", start: `01/${String(c.month).padStart(2, "0")}/${c.year}` };
  }), m = l.start.slice(3);
  return /* @__PURE__ */ u(se, { label: e, onDismiss: i, children: [
    /* @__PURE__ */ t(Tr, { items: ["month"], value: l, onChange: o }),
    /* @__PURE__ */ t(
      Ar,
      {
        className: "mds-date-sheet-grid",
        month: m,
        mode: "single",
        weekStart: 0,
        value: Fr(n, m) ? n : void 0,
        min: a,
        max: r,
        onChange: (c) => typeof c == "string" && s?.(c)
      },
      m
    )
  ] });
}
function Fr(e, n) {
  const a = oe(e);
  return a ? `${String(a.month).padStart(2, "0")}/${a.year}` === n : !1;
}
function ed({
  label: e,
  value: n,
  min: a,
  max: r,
  onChange: s,
  optional: i = !1,
  disabled: l = !1,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = w(!1), k = [
    "mds-date-field",
    o === "error" ? "mds-date-field--error" : "",
    l ? "mds-date-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), v = n !== void 0 ? It({ size: "day", start: n }, 0).spoken : void 0, x = v !== void 0 ? d("datePicker.srName", { label: e, date: v }) : e;
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-date-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Er,
      {
        name: x,
        text: n,
        disabled: l,
        error: o === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        optional: i,
        onClearValue: () => s?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-field-error mds-type-caption", children: d("dateQuick.choose") }) : null,
    f ? /* @__PURE__ */ t(
      Dt,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        onChange: (y) => {
          s?.(y), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function Er({
  name: e,
  text: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  optional: l,
  onClearValue: o
}) {
  const { isPressed: m, pressProps: c } = H({ onPress: s, disabled: a }), h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    m ? "mds-picker-field-box--pressed" : "",
    r ? "mds-date-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": e,
        disabled: a,
        ...c,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-date-field-text", children: n }) : /* @__PURE__ */ t("span", { className: "mds-date-field-text mds-date-field-text--empty" }),
          /* @__PURE__ */ t(Ct, { size: 20, className: "mds-date-field-icon" })
        ]
      }
    ),
    l && i ? /* @__PURE__ */ t(Q, { label: d("sr.clear"), disabled: a, onPress: o, children: /* @__PURE__ */ t(Se, { size: 20 }) }) : null
  ] });
}
const td = [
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
function Oe(e) {
  if (!e) return Number.NaN;
  const n = e.split("/");
  if (n.length !== 3) return Number.NaN;
  const a = Number.parseInt(n[0], 10), r = Number.parseInt(n[1], 10), s = Number.parseInt(n[2], 10);
  return !Number.isFinite(a) || !Number.isFinite(r) || !Number.isFinite(s) ? Number.NaN : s * 1e4 + r * 100 + a;
}
function nd({
  label: e,
  value: n,
  items: a,
  min: r,
  max: s,
  onChange: i,
  disabled: l = !1,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = w(!1), k = a.some((N) => N.value === n), v = n !== void 0 && !k ? n : void 0, x = (N) => {
    const A = Oe(N), P = Oe(r), S = Oe(s);
    return !!(Number.isFinite(A) && Number.isFinite(P) && A < P || Number.isFinite(A) && Number.isFinite(S) && A > S);
  }, y = [
    "mds-date-quick",
    o === "error" ? "mds-date-quick--error" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: h,
      className: y,
      role: "radiogroup",
      "aria-label": e,
      "data-value": n ?? "",
      ...b,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-date-quick-row", children: [
          a.map((N) => /* @__PURE__ */ t(
            Rr,
            {
              item: N,
              selected: N.value === n,
              disabled: l || x(N.value),
              onChange: i
            },
            N.value
          )),
          /* @__PURE__ */ t(
            Or,
            {
              customDate: v,
              disabled: l,
              onChange: i,
              onOpenSheet: () => g(!0)
            }
          )
        ] }),
        o === "error" ? /* @__PURE__ */ t("span", { className: "mds-date-quick-error mds-type-caption", children: d("dateQuick.choose") }) : null,
        f ? /* @__PURE__ */ t(
          Dt,
          {
            label: d("dateQuick.other"),
            value: v,
            min: r,
            max: s,
            onChange: (N) => {
              i?.(N), g(!1);
            },
            onDismiss: () => g(!1)
          }
        ) : null
      ]
    }
  );
}
function Rr({
  item: e,
  selected: n,
  disabled: a,
  onChange: r
}) {
  const { isPressed: s, pressProps: i } = H({ onPress: () => r?.(e.value), disabled: a }), l = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    n ? "mds-filter-chip--selected" : "",
    s ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: l,
      "aria-checked": n,
      "aria-label": d("dateQuick.chipName", { label: e.label, value: e.value }),
      disabled: a,
      "data-ds-exempt": a ? void 0 : "",
      ...i,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
    }
  );
}
function Or({
  customDate: e,
  disabled: n,
  onChange: a,
  onOpenSheet: r
}) {
  const s = e !== void 0, { isPressed: i, pressProps: l } = H({
    onPress: () => s ? a?.(e) : r(),
    disabled: n
  }), o = [
    "mds-filter-chip",
    "mds-date-quick-chip",
    "mds-date-quick-chip--other",
    s ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": s,
      "aria-label": s ? e : d("dateQuick.other"),
      disabled: n,
      "data-ds-exempt": n ? void 0 : "",
      ...l,
      children: s ? /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-date-quick-chip-date", children: e }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t(Ct, { size: 16, className: "mds-date-quick-chip-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: d("dateQuick.other") })
      ] })
    }
  );
}
const ad = [
  "default",
  "selected",
  "custom-date",
  "pressed",
  "disabled",
  "error"
];
function zr(e) {
  return e < 10 ? `0${e}` : String(e);
}
function Ft(e) {
  const n = Math.max(0, Math.min(1439, Math.round(e))), a = Math.floor(n / 60), r = n % 60, s = a < 12, l = `${a % 12 === 0 ? 12 : a % 12}:${zr(r)}`;
  return {
    text: `${l} ${d(s ? "time.am" : "time.pm")}`,
    spoken: `${l} ${d(s ? "time.amSpoken" : "time.pmSpoken")}`
  };
}
const mt = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
function rd({
  label: e,
  value: n,
  step: a = 15,
  min: r,
  max: s,
  onChange: i,
  disabled: l = !1,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = w(!1), k = n !== void 0 ? Ft(n) : void 0, v = [
    "mds-time-field",
    o === "error" ? "mds-time-field--error" : "",
    l ? "mds-time-field--disabled" : "",
    m
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: v, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-time-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      qr,
      {
        label: e,
        formatted: k,
        disabled: l,
        error: o === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ t("span", { className: "mds-time-field-error mds-type-caption", children: d("timePicker.choose") }) : null,
    f ? /* @__PURE__ */ t(
      Yr,
      {
        label: e,
        value: n,
        step: a,
        min: r,
        max: s,
        onApply: (x) => {
          i?.(x), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function qr({
  label: e,
  formatted: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: l
}) {
  const { isPressed: o, pressProps: m } = H({ onPress: s, disabled: a }), c = n ? d("timePicker.srName", { label: e, time: n.spoken }) : e, h = [
    "mds-text-field-input",
    "mds-picker-field-box",
    o ? "mds-picker-field-box--pressed" : "",
    r ? "mds-time-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: h,
        "aria-label": c,
        disabled: a,
        "data-ds-exempt": "",
        ...m,
        children: [
          n ? /* @__PURE__ */ t("span", { className: "mds-time-field-text", children: n.text }) : /* @__PURE__ */ t("span", { className: "mds-time-field-text mds-time-field-text--empty" }),
          /* @__PURE__ */ t(tt, { size: 20, className: "mds-time-field-icon" })
        ]
      }
    ),
    i ? /* @__PURE__ */ t(Q, { label: d("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(Se, { size: 20 }) }) : null
  ] });
}
function Yr({
  label: e,
  value: n,
  step: a,
  min: r,
  max: s,
  onApply: i,
  onDismiss: l
}) {
  const [o, m] = w(n), [c, h] = w(n !== void 0 && n >= 720 ? "pm" : "am"), p = o !== void 0 ? Ft(o) : void 0, b = c === "am", f = _r(a), g = (y) => (r === void 0 || y >= r) && (s === void 0 || y <= s), k = (y) => f.some((N) => g(ze(y, N, b))), v = (y) => mt.some((N) => g(ze(N, y, b))), x = () => {
    o !== void 0 && i(o);
  };
  return /* @__PURE__ */ u(se, { variant: "form", label: e, onDismiss: l, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-time-sheet-value mds-type-number-lg", children: p ? p.text : d("money.missing") }) }),
    /* @__PURE__ */ t(
      at,
      {
        label: d("time.periodGroup"),
        leading: [
          { value: "am", label: d("time.am") },
          { value: "pm", label: d("time.pm") }
        ],
        value: c,
        onChange: (y) => {
          if (h(y === "pm" ? "pm" : "am"), o === void 0) return;
          const N = Math.floor(o / 60), A = N % 12 === 0 ? 12 : N % 12, P = y === "pm" ? 12 : 0, S = A % 12 + P;
          m(S * 60 + o % 60);
        }
      }
    ),
    /* @__PURE__ */ t(
      ut,
      {
        title: d("time.hour"),
        options: mt.map((y) => ({
          value: String(y),
          label: String(y),
          disabled: !k(y)
        })),
        selected: o === void 0 ? void 0 : String(Math.floor(o / 60) % 12 === 0 ? 12 : Math.floor(o / 60) % 12),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), A = o === void 0 ? 0 : o % 60;
          m(ze(N, A, b));
        }
      }
    ),
    /* @__PURE__ */ t(
      ut,
      {
        title: d("time.minutes"),
        options: f.map((y) => ({
          value: String(y),
          label: y < 10 ? `0${y}` : String(y),
          disabled: !v(y)
        })),
        selected: o === void 0 ? void 0 : String(o % 60),
        onChange: (y) => {
          const N = Number.parseInt(y, 10), A = o === void 0 ? 12 : Math.floor(o / 60);
          m(A * 60 + N);
        }
      }
    ),
    /* @__PURE__ */ t(le, { label: d("timePicker.apply"), onPress: x, disabled: o === void 0, leading: !0 })
  ] });
}
function ze(e, n, a) {
  return (e % 12 + (a ? 0 : 12)) * 60 + n;
}
function _r(e) {
  const n = e > 0 && 60 % e === 0 ? e : 15;
  return Array.from({ length: 60 / n }, (a, r) => r * n);
}
function ut({
  title: e,
  options: n,
  selected: a,
  onChange: r
}) {
  return /* @__PURE__ */ u("div", { className: "mds-time-slot", children: [
    /* @__PURE__ */ t("span", { className: "mds-time-slot-title mds-type-label-strong", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-time-slot-grid", role: "radiogroup", "aria-label": e, children: n.map((s) => /* @__PURE__ */ t(
      Ur,
      {
        option: s,
        selected: s.value === a,
        onChange: r
      },
      s.value
    )) })
  ] });
}
function Ur({
  option: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = H({ onPress: () => a(e.value), disabled: e.disabled }), i = [
    "mds-filter-chip",
    "mds-time-slot-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: i,
      "aria-checked": n,
      "aria-label": e.label,
      disabled: e.disabled,
      "data-ds-exempt": e.disabled ? void 0 : "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-time-slot-chip-label", children: e.label })
    }
  );
}
const sd = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "disabled",
  "error"
];
function Wr(e) {
  return e === 1 ? d("duration.hourOne") : e === 2 ? d("duration.hourTwo") : `${e} ${e >= 3 && e <= 10 ? d("duration.hourFew") : d("duration.hourMany")}`;
}
function Gr(e) {
  return e === 1 ? d("duration.minuteOne") : e === 2 ? d("duration.minuteTwo") : `${e} ${e >= 3 && e <= 10 ? d("duration.minuteFew") : d("duration.minuteMany")}`;
}
function Ue(e) {
  const n = Math.max(0, Math.min(1440, Math.round(e))), a = Math.floor(n / 60), r = n % 60, s = [];
  return a > 0 && s.push(Wr(a)), r === 30 && a > 0 ? s.push(d("duration.half")) : r > 0 && s.push(`${a > 0 ? d("duration.and") : ""}${Gr(r)}`), s.join(" ");
}
const Qr = [15, 30, 45, 60, 90, 120, 180, 240];
function id({
  label: e,
  value: n,
  min: a = 15,
  max: r = 720,
  step: s = 15,
  onChange: i,
  disabled: l = !1,
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = w(!1), g = [
    "mds-duration-field",
    l ? "mds-duration-field--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: h, id: m, style: c, className: g, ...p, children: [
    /* @__PURE__ */ t("span", { className: "mds-duration-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      Kr,
      {
        label: e,
        text: n !== void 0 ? Ue(n) : void 0,
        disabled: l,
        onOpen: () => f(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    b ? /* @__PURE__ */ t(
      Xr,
      {
        label: e,
        value: n,
        min: a,
        max: r,
        step: s,
        onApply: (k) => {
          i?.(k), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function Kr({
  label: e,
  text: n,
  disabled: a,
  onOpen: r,
  hasValue: s,
  onClearValue: i
}) {
  const { isPressed: l, pressProps: o } = H({ onPress: r, disabled: a }), m = n ? d("durationPicker.srName", { label: e, duration: n }) : e, c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    l ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": m,
        disabled: a,
        "data-ds-exempt": "",
        ...o,
        children: /* @__PURE__ */ t("span", { className: "mds-duration-field-text", children: n ?? "" })
      }
    ),
    s ? /* @__PURE__ */ t(Q, { label: d("sr.clear"), disabled: a, onPress: i, children: /* @__PURE__ */ t(Se, { size: 20 }) }) : null
  ] });
}
function Xr({
  label: e,
  value: n,
  min: a,
  max: r,
  step: s,
  onApply: i,
  onDismiss: l
}) {
  const [o, m] = w(n), c = o !== void 0 ? Ue(o) : void 0;
  return /* @__PURE__ */ u(se, { label: e, onDismiss: l, children: [
    /* @__PURE__ */ t("div", { className: "mds-picker-sheet-head", children: /* @__PURE__ */ t("span", { className: "mds-duration-sheet-value mds-type-number-lg", children: c ?? d("money.missing") }) }),
    /* @__PURE__ */ t("div", { className: "mds-duration-common", role: "radiogroup", "aria-label": d("duration.common"), children: Qr.map((h) => /* @__PURE__ */ t(
      Jr,
      {
        label: Ue(h),
        selected: o === h,
        onChange: () => m(h)
      },
      h
    )) }),
    /* @__PURE__ */ u("div", { className: "mds-duration-other", children: [
      /* @__PURE__ */ t("span", { className: "mds-duration-other-title mds-type-label-strong", children: d("duration.other") }),
      /* @__PURE__ */ t(
        kr,
        {
          label: d("duration.other"),
          value: o,
          min: a,
          max: r,
          step: s,
          onChange: (h) => m(Math.min(Math.max(h, a), r))
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: c ?? "" }),
      /* @__PURE__ */ t("span", { className: "mds-duration-other-text mds-type-body", children: c ?? "" })
    ] }),
    /* @__PURE__ */ t(
      le,
      {
        label: d("durationPicker.apply"),
        onPress: () => o !== void 0 && i(o),
        disabled: o === void 0,
        leading: !0
      }
    )
  ] });
}
function Jr({
  label: e,
  selected: n,
  onChange: a
}) {
  const { isPressed: r, pressProps: s } = H({ onPress: a }), i = [
    "mds-filter-chip",
    "mds-duration-common-chip",
    n ? "mds-filter-chip--selected" : "",
    r ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "radio",
      className: i,
      "aria-checked": n,
      "aria-label": e,
      "data-ds-exempt": "",
      ...s,
      children: /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-duration-common-chip-label", children: e })
    }
  );
}
const dd = [
  "default",
  "empty",
  "chosen",
  "pressed",
  "sheet-open",
  "stepper-typing",
  "disabled"
];
function De({
  label: e,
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
        /* @__PURE__ */ t("p", { className: "mds-empty-state-sentence", children: e }),
        n ? /* @__PURE__ */ t("div", { className: "mds-empty-state-action", children: n }) : null
      ]
    }
  );
}
const od = ["default", "withAction"], es = {
  done: sa,
  waiting: da
};
function ts(e) {
  let n = e.trim().split(/\s+/)[0];
  const a = String.fromCodePoint(1575, 1604);
  return n.length > a.length && n.startsWith(a) && (n = n.slice(a.length)), n ? Array.from(n)[0] : void 0;
}
function O({
  size: e = "md",
  variant: n = "surface",
  value: a,
  tone: r,
  children: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = r === "done" || r === "waiting" ? es[r] : null, p = s ? void 0 : a ? ts(a) : void 0, b = [
    "mds-entity-mark",
    `mds-entity-mark--${e}`,
    n === "canvas" ? "mds-entity-mark--canvas" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { ref: m, id: l, style: o, className: b, "aria-hidden": "true", ...c, children: [
    s ?? (p ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-initial", children: p }) : null),
    h ? /* @__PURE__ */ t("span", { className: "mds-entity-mark-badge", children: /* @__PURE__ */ t(h, { size: 14 }) }) : null
  ] });
}
const ld = [
  "initial",
  "sizes",
  "fundTypes",
  "approved",
  "pending",
  "withImageRule"
];
function ht(e) {
  return e != null && typeof e != "string";
}
function fe({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: s,
  trailing: i,
  onPress: l,
  landed: o = !1,
  disabled: m = !1,
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const { isPressed: g, pressProps: k } = H({ onPress: () => l?.(), disabled: m }), v = l !== void 0, x = [
    "mds-object-row",
    ht(e) ? "mds-object-row--icon" : "",
    g ? "mds-object-row--pressed" : "",
    o ? "mds-object-row--landed" : "",
    m ? "mds-object-row--disabled" : "",
    v ? "" : "mds-object-row--passive",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    v ? "button" : "div",
    {
      ref: b,
      id: h,
      style: p,
      type: v ? "button" : void 0,
      className: x,
      disabled: v ? m : void 0,
      ...v ? k : {},
      ...f,
      children: [
        ht(e) ? (
          /* ت4 (1.7): a NON-entity row (an action, a setting) starts with its
             icon 20 in text-secondary — no 44 mark box, a row-plain height. */
          /* @__PURE__ */ t("span", { className: "mds-object-row-icon", "aria-hidden": "true", children: e })
        ) : /* @__PURE__ */ t(O, { size: "md", tone: n, value: typeof e == "string" ? e : a }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: a }),
          r ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: r }) : null
        ] }),
        s !== void 0 || i ? /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          s !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: typeof s == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: s }) : (
            /* A Money node renders itself (its own LTR isolation, sign,
               unit and hidden-amounts behaviour) — never re-wrapped. */
            s
          ) }) : null,
          i ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: i }) : null
        ] }) : null
      ]
    }
  );
}
const cd = [
  "default",
  "oneLine",
  "withBadge",
  "pressed",
  "landed",
  "focused",
  "disabled"
];
function M({
  variant: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      ref: s,
      id: a,
      style: r,
      "aria-hidden": "true",
      className: ["mds-skeleton", `mds-skeleton--${e}`, n].filter(Boolean).join(" "),
      ...i
    }
  );
}
const md = ["body", "caption", "hero", "mark"], ns = [0, 1, 2];
function ud({
  label: e,
  value: n,
  items: a = [],
  mode: r = "client",
  loading: s = !1,
  onChange: i,
  disabled: l = !1,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = w(!1), k = [
    "mds-party-field",
    o === "error" ? "mds-party-field--error" : "",
    l ? "mds-party-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), v = n !== void 0 ? d("party.srName", { label: e, name: n.label }) : d("party.srNone", { label: e });
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: k, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-party-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t(
      as,
      {
        name: v,
        party: n,
        disabled: l,
        error: o === "error",
        onOpen: () => g(!0),
        hasValue: n !== void 0,
        onClearValue: () => i?.(void 0)
      }
    ),
    o === "error" ? /* @__PURE__ */ t("span", { className: "mds-party-field-error mds-type-caption", children: d("party.choose") }) : null,
    f ? /* @__PURE__ */ t(
      rs,
      {
        label: e,
        value: n,
        items: a,
        mode: r,
        loading: s,
        onPick: (x) => {
          i?.(x), g(!1);
        },
        onDismiss: () => g(!1)
      }
    ) : null
  ] });
}
function as({
  name: e,
  party: n,
  disabled: a,
  error: r,
  onOpen: s,
  hasValue: i,
  onClearValue: l
}) {
  const { isPressed: o, pressProps: m } = H({ onPress: s, disabled: a }), c = [
    "mds-text-field-input",
    "mds-picker-field-box",
    "mds-party-field-box",
    o ? "mds-picker-field-box--pressed" : "",
    r ? "mds-party-field-box--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-picker-field-row", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: c,
        "aria-label": e,
        disabled: a,
        ...m,
        children: n ? /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t(O, { size: "sm", value: n.label }),
          /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-type-body", children: n.label })
        ] }) : /* @__PURE__ */ t("span", { className: "mds-party-field-name mds-party-field-name--empty" })
      }
    ),
    i ? /* @__PURE__ */ t(Q, { label: d("sr.clear"), disabled: a, onPress: l, children: /* @__PURE__ */ t(Se, { size: 20 }) }) : null
  ] });
}
function rs({
  label: e,
  value: n,
  items: a,
  mode: r,
  loading: s,
  onPick: i,
  onDismiss: l
}) {
  const [o, m] = w(""), c = D(null);
  _(() => {
    c.current?.querySelector("input")?.focus();
  }, []);
  const h = o.trim().toLowerCase(), p = h ? a.filter((k) => k.label.toLowerCase().includes(h)) : a, b = h && a.some((k) => k.label.trim().toLowerCase() === h), f = o.trim(), g = f !== "" && !b;
  return /* @__PURE__ */ t(se, { label: e, onDismiss: l, children: /* @__PURE__ */ u("div", { ref: c, className: "mds-party-sheet", children: [
    /* @__PURE__ */ t(
      lr,
      {
        label: e,
        placeholder: d("search.in", { area: e }),
        value: o,
        onChange: m
      }
    ),
    s ? /* @__PURE__ */ t("div", { className: "mds-party-skeletons", "aria-hidden": "true", children: ns.map((k) => /* @__PURE__ */ u("div", { className: "mds-party-skeleton-row", children: [
      /* @__PURE__ */ t(M, { variant: "mark" }),
      /* @__PURE__ */ u("div", { className: "mds-party-skeleton-lines", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] })
    ] }, k)) }) : p.length === 0 && !g ? a.length === 0 ? /* @__PURE__ */ t(De, { label: d("party.empty") }) : null : /* @__PURE__ */ u("div", { className: "mds-party-rows", role: "listbox", "aria-label": e, children: [
      g ? /* @__PURE__ */ t(
        is,
        {
          name: f,
          role: r,
          onPick: () => i({ value: f, label: f })
        }
      ) : null,
      p.map((k) => /* @__PURE__ */ t(
        ss,
        {
          party: k,
          selected: n?.value === k.value,
          onPick: () => i(k)
        },
        k.value
      ))
    ] })
  ] }) });
}
function ss({
  party: e,
  selected: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = H({ onPress: a }), i = [
    "mds-party-row",
    r ? "mds-party-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("div", { className: i, role: "option", "aria-selected": n, children: /* @__PURE__ */ t(
    fe,
    {
      label: e.label,
      caption: e.caption,
      leading: e.label,
      value: e.debt !== void 0 ? /* @__PURE__ */ t(K, { value: e.debt, debt: "forYou" }) : void 0,
      trailing: n ? /* @__PURE__ */ t(be, { size: 20, className: "mds-party-row-selected" }) : void 0,
      onPress: a,
      ...s
    }
  ) });
}
function is({
  name: e,
  role: n,
  onPick: a
}) {
  const { isPressed: r, pressProps: s } = H({ onPress: a }), i = [
    "mds-party-add",
    r ? "mds-party-add--pressed" : ""
  ].filter(Boolean).join(" "), l = n === "supplier" ? "party.roleSupplier" : n === "party" ? "party.roleParty" : "party.roleClient", o = d("party.add", { name: e, role: d(l) }), m = d("party.srAdd", { name: e, role: d(l) });
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: i,
      "aria-label": m,
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-party-add-mark", "aria-hidden": "true", children: /* @__PURE__ */ t(Ht, { size: 20 }) }),
        /* @__PURE__ */ t("span", { className: "mds-party-add-text mds-type-body-strong", children: o })
      ]
    }
  );
}
const hd = [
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
function pd({
  label: e,
  items: n,
  value: a,
  direction: r = "out",
  onChange: s,
  disabled: i = !1,
  state: l = "idle",
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = w(!1), g = [
    "mds-fund-picker",
    l === "error" ? "mds-fund-picker--error" : "",
    i ? "mds-fund-picker--disabled" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: h, id: m, style: c, className: g, "data-count": n.length, ...p, children: [
    n.length === 1 ? /* @__PURE__ */ t(ds, { fund: n[0], direction: r, disabled: i, onOpen: () => f(!0) }) : n.length <= 4 ? /* @__PURE__ */ t(
      os,
      {
        label: e,
        items: n,
        value: a,
        disabled: i,
        onChange: s
      }
    ) : /* @__PURE__ */ t(q, { children: /* @__PURE__ */ t(
      cs,
      {
        label: e,
        fund: n.find((k) => k.value === a),
        disabled: i,
        onOpen: () => f(!0)
      }
    ) }),
    l === "error" && n.length > 1 && a === void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-picker-error mds-type-caption", children: d("fund.choose") }) : null,
    b ? /* @__PURE__ */ t(
      ms,
      {
        label: e,
        items: n,
        value: a,
        onPick: (k) => {
          s?.(k), f(!1);
        },
        onDismiss: () => f(!1)
      }
    ) : null
  ] });
}
function ds({
  fund: e,
  direction: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = H({ onPress: r, disabled: a }), l = [
    "mds-fund-single",
    s ? "mds-fund-single--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("button", { type: "button", className: l, disabled: a, ...i, children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-single-icon", "aria-hidden": "true", children: e.leading }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-prefix mds-type-label", children: d(n === "in" ? "fund.to" : "fund.from") }),
    /* @__PURE__ */ t("span", { className: "mds-fund-single-name mds-type-body-strong", children: e.label })
  ] });
}
function os({
  label: e,
  items: n,
  value: a,
  disabled: r,
  onChange: s
}) {
  const { hidden: i } = de();
  return /* @__PURE__ */ u("div", { className: "mds-fund-chips-form", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-chips-label mds-type-label", children: e }),
    /* @__PURE__ */ t("div", { className: "mds-fund-chips", role: "radiogroup", "aria-label": e, children: n.map((l) => /* @__PURE__ */ t(
      ls,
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
function ls({
  fund: e,
  selected: n,
  hidden: a,
  disabled: r,
  onChange: s
}) {
  const { isPressed: i, pressProps: l } = H({ onPress: s, disabled: r || e.disabled }), o = [
    "mds-filter-chip",
    "mds-fund-chip",
    n ? "mds-filter-chip--selected" : "",
    i ? "mds-filter-chip--pressed" : ""
  ].filter(Boolean).join(" ");
  let m = e.label;
  if (e.balance !== void 0) {
    const c = G(e.balance, { hidden: a, texts: E() });
    m = d("fund.srChip", { name: m, balance: c.aria });
  }
  return e.disabled && (m = d("fund.srChipDisabled", { name: m })), /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      role: "radio",
      className: o,
      "aria-checked": n,
      "aria-label": m,
      disabled: r || e.disabled,
      "data-ds-exempt": "",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-fund-chip-icon", "aria-hidden": "true", children: e.leading }),
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label mds-fund-chip-name", children: e.label }),
        e.balance !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-fund-chip-balance", children: /* @__PURE__ */ t(K, { value: e.balance }) }) : null
      ]
    }
  );
}
function cs({
  label: e,
  fund: n,
  disabled: a,
  onOpen: r
}) {
  const { isPressed: s, pressProps: i } = H({ onPress: r, disabled: a }), l = [
    "mds-text-field-input",
    "mds-picker-field-box",
    s ? "mds-picker-field-box--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: "mds-fund-field", children: [
    /* @__PURE__ */ t("span", { className: "mds-fund-field-label mds-type-label", children: e }),
    /* @__PURE__ */ t("span", { className: "mds-picker-field-row", children: /* @__PURE__ */ t("button", { type: "button", className: l, "aria-label": e, disabled: a, ...i, children: n ? /* @__PURE__ */ u(q, { children: [
      /* @__PURE__ */ t("span", { className: "mds-fund-field-icon", "aria-hidden": "true", children: n.leading }),
      /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-type-body", children: n.label })
    ] }) : /* @__PURE__ */ t("span", { className: "mds-fund-field-name mds-fund-field-name--empty" }) }) })
  ] });
}
function ms({
  label: e,
  items: n,
  value: a,
  onPick: r,
  onDismiss: s
}) {
  return /* @__PURE__ */ t(se, { label: e, onDismiss: s, children: /* @__PURE__ */ t("div", { className: "mds-fund-sheet-rows", role: "listbox", "aria-label": e, children: n.map((i) => {
    const l = i.disabled;
    return /* @__PURE__ */ t(
      fe,
      {
        label: i.label,
        leading: i.leading,
        value: i.balance !== void 0 ? /* @__PURE__ */ t(K, { value: i.balance }) : void 0,
        trailing: i.value === a ? /* @__PURE__ */ t(be, { size: 20, className: "mds-fund-row-selected" }) : void 0,
        disabled: l,
        onPress: l ? void 0 : () => r(i.value)
      },
      i.value
    );
  }) }) });
}
const fd = [
  "default",
  "single-fund",
  "chips-selected",
  "chips-disabled-transfer",
  "field-open-sheet",
  "negative-balance",
  "no-choice-error",
  "disabled"
];
function us({
  label: e,
  caption: n,
  value: a,
  onPress: r,
  onDismiss: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = D(null);
  return _(() => {
    h.current?.focus();
  }, []), /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-confirm-sheet", i].filter(Boolean).join(" "),
      ...c,
      children: /* @__PURE__ */ u(
        se,
        {
          label: e,
          onDismiss: s,
          className: "mds-confirm-sheet__sheet",
          role: "alertdialog",
          "data-ds-check": "confirm-sheet",
          children: [
            /* @__PURE__ */ u("div", { className: "mds-confirm-sheet-head", children: [
              /* @__PURE__ */ t("span", { className: "mds-confirm-sheet-icon", children: /* @__PURE__ */ t(Mt, {}) }),
              /* @__PURE__ */ t("h2", { className: "mds-confirm-sheet-title mds-type-title-section", children: e }),
              /* @__PURE__ */ t("p", { className: "mds-confirm-sheet-sentence", children: n })
            ] }),
            /* @__PURE__ */ u("div", { className: "mds-confirm-sheet-actions", children: [
              /* @__PURE__ */ t(
                ve,
                {
                  ref: h,
                  variant: "secondary",
                  className: "mds-confirm-sheet-back",
                  onPress: s,
                  children: d("button.back")
                }
              ),
              /* @__PURE__ */ t(ve, { variant: "danger", className: "mds-confirm-sheet-confirm", onPress: r, children: a })
            ] })
          ]
        }
      )
    }
  );
}
const bd = [
  "default",
  "focused",
  "pressed"
], hs = {
  done: Bt,
  waiting: zn,
  problem: et,
  info: _n
}, ps = {
  done: "badge.done",
  waiting: "badge.waiting",
  problem: "badge.problem",
  info: "badge.info",
  neutral: "badge.neutral"
};
function X({
  tone: e,
  label: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = e === "neutral" ? null : hs[e], m = ["mds-status-badge", `mds-status-badge--${e}`, a].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("span", { ref: i, id: r, style: s, className: m, ...l, children: /* @__PURE__ */ u("span", { className: "mds-status-badge-content", children: [
    o ? /* @__PURE__ */ t(o, { size: 14 }) : null,
    /* @__PURE__ */ t("span", { className: "mds-status-badge-label", children: n ?? d(ps[e]) })
  ] }, e) });
}
const gd = [
  "neutral",
  "info",
  "done",
  "waiting",
  "problem",
  "longLabel"
], fs = 5 * 1024 * 1024, bs = "image/jpeg,image/png,image/webp", gs = ["image/jpeg", "image/png", "image/webp"], ks = {
  "photo.tooBig": "photo.tooBig",
  "photo.badType": "photo.badType",
  "photo.tooMany": "photo.tooMany"
};
function kd({
  label: e,
  items: n,
  max: a = 6,
  onChange: r,
  disabled: s = !1,
  state: i = "idle",
  className: l,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = w([]), [f, g] = w(void 0), [k, v] = w(void 0), [x, y] = w(void 0), N = D(null), A = ["mds-photo-uploader", s ? "mds-photo-uploader--disabled" : "", l].filter(Boolean).join(" "), P = D(""), [S, V] = w(""), j = (B) => {
    if (!B || B.length === 0) return;
    const C = [], R = [];
    for (const z of Array.from(B)) {
      if (z.size > fs) {
        C.includes("photo.tooBig") || C.push("photo.tooBig");
        continue;
      }
      if (!gs.includes(z.type)) {
        C.includes("photo.badType") || C.push("photo.badType");
        continue;
      }
      if (n.length + R.length >= a) {
        C.includes("photo.tooMany") || C.push("photo.tooMany");
        continue;
      }
      R.push({ value: `${z.name}-${z.size}`, url: URL.createObjectURL(z), state: "uploading" });
    }
    R.length > 0 ? (b(C.filter((z) => z !== "photo.tooMany" || R.length === 0)), P.current = d("photo.srUploading"), V(P.current), r?.([...n, ...R]), C.length > 0 && b(C)) : b(C);
  }, Z = (B, C) => {
    const R = n.findIndex((L) => L.value === B), z = R + C;
    if (R < 0 || z < 0 || z >= n.length) return n;
    const T = [...n];
    return [T[R], T[z]] = [T[z], T[R]], T;
  }, $ = n.find((B) => B.value === f);
  return /* @__PURE__ */ u("div", { ref: c, id: o, style: m, className: A, ...h, children: [
    /* @__PURE__ */ u("div", { className: "mds-photo-grid", role: "list", "aria-label": e, children: [
      n.length < a ? /* @__PURE__ */ t(
        vs,
        {
          disabled: s,
          onOpen: () => N.current?.click()
        }
      ) : null,
      n.map((B, C) => /* @__PURE__ */ t(
        xs,
        {
          item: B,
          index: C,
          total: n.length,
          disabled: s,
          dragging: x === B.value,
          onMenu: () => g(B.value),
          onRetry: () => r?.(
            n.map((R) => R.value === B.value ? { ...R, state: "uploading" } : R)
          ),
          onDragStart: () => y(B.value),
          onDragOver: (R) => {
            if (R !== B.value) {
              const z = n.findIndex((L) => L.value === B.value), T = n.findIndex((L) => L.value === R);
              if (z >= 0 && T >= 0) {
                const L = [...n];
                [L[z], L[T]] = [L[T], L[z]], r?.(L);
              }
            }
          },
          onDragEnd: () => y(void 0)
        },
        B.value
      ))
    ] }),
    p.length > 0 ? /* @__PURE__ */ t("div", { className: "mds-photo-rejections", children: p.map((B) => /* @__PURE__ */ t("span", { className: "mds-photo-rejection mds-type-caption", children: d(ks[B]) }, B)) }) : null,
    i === "error" && n.length === 0 ? /* @__PURE__ */ t("span", { className: "mds-photo-error mds-type-caption", children: d("photo.needOne") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: S }),
    /* @__PURE__ */ t(
      "input",
      {
        ref: N,
        type: "file",
        accept: bs,
        multiple: !0,
        className: "mds-photo-input",
        tabIndex: -1,
        "aria-hidden": "true",
        "data-ds-exempt": "",
        disabled: s,
        onChange: (B) => {
          j(B.target.files), B.target.value = "";
        }
      }
    ),
    $ ? /* @__PURE__ */ t(se, { label: e, onDismiss: () => g(void 0), children: /* @__PURE__ */ u("div", { className: "mds-photo-menu", role: "menu", "aria-label": e, children: [
      qe($, n) > 0 ? /* @__PURE__ */ t(je, { label: d("photo.makeCover"), onPress: () => {
        r?.([$, ...n.filter((B) => B.value !== $.value)]), g(void 0);
      } }) : null,
      qe($, n) > 0 ? /* @__PURE__ */ t(je, { label: d("photo.moveEarlier"), onPress: () => {
        r?.(Z($.value, -1)), g(void 0);
      } }) : null,
      qe($, n) < n.length - 1 ? /* @__PURE__ */ t(je, { label: d("photo.moveLater"), onPress: () => {
        r?.(Z($.value, 1)), g(void 0);
      } }) : null,
      /* @__PURE__ */ t(je, { label: d("photo.delete"), danger: !0, onPress: () => {
        v($.value), g(void 0);
      } })
    ] }) }) : null,
    k ? /* @__PURE__ */ t(
      us,
      {
        label: d("photo.confirmTitle"),
        caption: d("photo.confirmCaption"),
        value: d("photo.delete"),
        onPress: () => {
          r?.(n.filter((B) => B.value !== k)), v(void 0);
        },
        onDismiss: () => v(void 0)
      }
    ) : null
  ] });
}
function qe(e, n) {
  return n.findIndex((a) => a.value === e.value);
}
function vs({ disabled: e, onOpen: n }) {
  const { isPressed: a, pressProps: r } = H({ onPress: n, disabled: e }), s = [
    "mds-photo-tile",
    "mds-photo-add",
    a ? "mds-photo-add--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      className: s,
      "aria-label": d("photo.add"),
      disabled: e,
      "data-ds-check": "photo-uploader",
      ...r,
      children: [
        /* @__PURE__ */ t(Tt, { size: 24, className: "mds-photo-add-icon" }),
        /* @__PURE__ */ t("span", { className: "mds-photo-add-label mds-type-caption-strong", children: d("photo.add") })
      ]
    }
  );
}
function xs({
  item: e,
  index: n,
  total: a,
  disabled: r,
  dragging: s,
  onMenu: i,
  onRetry: l,
  onDragStart: o,
  onDragOver: m,
  onDragEnd: c
}) {
  const h = n === 0, p = e.state === "uploading", b = e.state === "failed", f = h ? d("photo.srTileCover", { index: n + 1, total: a, cover: d("photo.cover") }) : d("photo.srTile", { index: n + 1, total: a }), { pressProps: g } = H({
    onPress: () => {
    },
    onLongPress: o,
    disabled: r || p
  }), k = [
    "mds-photo-tile",
    "mds-photo-photo",
    p ? "mds-photo-photo--uploading" : "",
    b ? "mds-photo-photo--failed" : "",
    s ? "mds-photo-photo--dragging" : ""
  ].filter(Boolean).join(" ");
  return _(() => {
    if (b) {
      const v = document.createElement("span");
      v.className = "mds-visually-hidden", v.setAttribute("role", "alert"), v.textContent = d("photo.srFailed"), document.body.appendChild(v);
      const x = window.setTimeout(() => v.remove(), 100);
      return () => {
        window.clearTimeout(x), v.remove();
      };
    }
  }, [b]), /* @__PURE__ */ u(
    "div",
    {
      className: k,
      role: "listitem",
      "aria-label": b ? d("photo.srTileFailed", { name: f }) : f,
      onPointerOver: s ? (v) => {
        const x = v.currentTarget.dataset.photo;
        x && m(x);
      } : void 0,
      "data-photo": e.value,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-photo-frame", ...s ? {} : g, onPointerUp: s ? c : void 0, children: e.url ? /* @__PURE__ */ t("img", { src: e.url, alt: "", className: "mds-photo-image", draggable: !1 }) : /* @__PURE__ */ t("div", { className: "mds-photo-image mds-photo-image--missing" }) }),
        h ? /* @__PURE__ */ t("span", { className: "mds-photo-cover", children: /* @__PURE__ */ t(X, { tone: "neutral", label: d("photo.cover") }) }) : null,
        !p && !b ? /* @__PURE__ */ t("span", { className: "mds-photo-more", children: /* @__PURE__ */ t(Q, { label: d("photo.more"), onPress: i, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(jt, { size: 20, className: "mds-photo-more-icon" }) }) }) }) : null,
        b ? /* @__PURE__ */ t("span", { className: "mds-photo-retry", children: /* @__PURE__ */ t(Q, { label: d("photo.retry"), onPress: l, disabled: r, children: /* @__PURE__ */ t("span", { className: "mds-photo-circle", "aria-hidden": "true", children: /* @__PURE__ */ t(Qn, { size: 20, className: "mds-photo-retry-icon" }) }) }) }) : null
      ]
    }
  );
}
function je({ label: e, danger: n, onPress: a }) {
  const { isPressed: r, pressProps: s } = H({ onPress: a }), i = [
    "mds-photo-menu-row",
    n ? "mds-photo-menu-row--danger" : "",
    r ? "mds-photo-menu-row--pressed" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t("button", { type: "button", role: "menuitem", className: i, ...s, children: /* @__PURE__ */ t("span", { className: "mds-photo-menu-label mds-type-body-strong", children: e }) });
}
const vd = [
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
], pt = 60, ys = 50, Ns = [0.4, 0.7, 1, 0.6, 0.35];
function xd({
  value: e,
  state: n = "idle",
  onChange: a,
  disabled: r = !1,
  permissionDenied: s = !1,
  supported: i = !0,
  className: l,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = w(!1), [f, g] = w(0), [k, v] = w(!0), [x, y] = w(void 0), N = D(null), A = ["mds-voice-input", r ? "mds-voice-input--disabled" : "", l].filter(Boolean).join(" "), [P, S] = w("");
  _(() => {
    if (!p) return;
    const B = window.setInterval(() => {
      g((C) => C + 1 >= pt ? (b(!1), y(d("voice.endedAtMinute")), S(d("voice.endedAtMinute")), pt) : C + 1);
    }, 1e3);
    return () => window.clearInterval(B);
  }, [p]), _(() => {
    !p && f > 0 && N.current?.focus();
  }, [p, f]);
  const V = () => {
    g(0), v(!0), y(void 0), b(!0), S(d("voice.started"));
  }, j = () => {
    b(!1), (e === void 0 || e === "") && v(!1), S(d("voice.ended"));
  }, Z = `${Math.floor(f / 60)}:${String(f % 60).padStart(2, "0")}`, $ = f >= ys;
  return /* @__PURE__ */ u("div", { ref: c, id: o, style: m, className: A, ...h, children: [
    p ? /* @__PURE__ */ u("div", { className: "mds-voice-bar", role: "status", "aria-label": d("voice.recording"), children: [
      /* @__PURE__ */ t("span", { className: "mds-voice-wave", "aria-hidden": "true", children: Ns.map((B, C) => /* @__PURE__ */ t("span", { className: "mds-voice-wave-bar", style: { height: "var(--mds-size-voice-bar-max)" }, "data-level": B }, C)) }),
      /* @__PURE__ */ t("span", { className: "mds-voice-live mds-type-body", children: d("voice.recordingWord") }),
      /* @__PURE__ */ u("span", { className: $ ? "mds-voice-clock mds-type-caption mds-voice-clock--warning" : "mds-voice-clock mds-type-caption", children: [
        Z,
        $ ? ` ${d("voice.tenLeft")}` : ""
      ] }),
      /* @__PURE__ */ t(Q, { label: d("voice.stop"), onPress: j, children: /* @__PURE__ */ t(La, { size: 24 }) })
    ] }) : /* @__PURE__ */ u("div", { className: "mds-voice-row", children: [
      i ? /* @__PURE__ */ t(Q, { label: d("voice.start"), onPress: V, disabled: r || n === "loading", children: /* @__PURE__ */ t(Ia, { size: 24 }) }) : null,
      e !== void 0 || !k || f > 0 ? /* @__PURE__ */ u("span", { className: "mds-voice-review", children: [
        /* @__PURE__ */ t(
          Pe,
          {
            label: d("voice.review"),
            value: e ?? "",
            onChange: a,
            disabled: r,
            ref: N
          }
        ),
        /* @__PURE__ */ t(ve, { variant: "primary", onPress: () => {
        }, disabled: e === void 0 || e === "", children: d("voice.send") })
      ] }) : null
    ] }),
    k ? null : /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: d("voice.heardNothing") }),
    x ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: x }) : null,
    s ? /* @__PURE__ */ t("span", { className: "mds-voice-note mds-type-caption", children: d("voice.permission") }) : null,
    /* @__PURE__ */ t("span", { className: "mds-visually-hidden", "aria-live": "polite", children: P })
  ] });
}
const yd = [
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
];
function We({
  label: e,
  caption: n,
  value: a,
  onChange: r,
  placeholder: s,
  state: i = "idle",
  disabled: l = !1,
  optional: o = !1,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = [
    "mds-field",
    "mds-text-field",
    i === "error" ? "mds-text-field--error" : "",
    l ? "mds-text-field--disabled mds-field--disabled" : "",
    m
  ].filter(Boolean).join(" "), g = c ? `${c}-input` : void 0;
  return /* @__PURE__ */ u("span", { ref: p, id: c, style: h, className: f, ...b, children: [
    /* @__PURE__ */ u("label", { className: "mds-text-field-label mds-type-label", htmlFor: g, children: [
      e,
      o ? /* @__PURE__ */ t("span", { className: "mds-text-field-optional mds-type-caption", children: d("field.optional") }) : null
    ] }),
    /* @__PURE__ */ t(
      "input",
      {
        id: g,
        className: "mds-text-field-input mds-field-input",
        type: "text",
        value: a,
        disabled: l,
        placeholder: s,
        "aria-label": c ? void 0 : e,
        "aria-invalid": i === "error" || void 0,
        onChange: (k) => r?.(k.target.value)
      }
    ),
    n ? /* @__PURE__ */ u("span", { className: i === "error" ? "mds-text-field-caption mds-text-field-caption--error" : "mds-text-field-caption", children: [
      i === "error" ? /* @__PURE__ */ t(et, { size: 14 }) : null,
      n
    ] }) : null
  ] });
}
const Nd = [
  "default",
  "focused",
  "disabled",
  "error",
  "withCaption",
  "withPlaceholder"
];
function Et({
  leading: e,
  value: n,
  onChange: a,
  disabled: r = !1,
  label: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = (p) => {
    const b = n.includes(p) ? n.filter((f) => f !== p) : [...n, p];
    a(b);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-filter-chips", i].filter(Boolean).join(" "),
      role: "group",
      "aria-label": s,
      ...c,
      children: e.map((p) => /* @__PURE__ */ t(
        ws,
        {
          chip: p,
          selected: n.includes(p.value),
          disabled: r || p.disabled === !0,
          onToggle: h
        },
        p.value
      ))
    }
  );
}
function ws({
  chip: e,
  selected: n,
  disabled: a,
  onToggle: r
}) {
  const { isPressed: s, pressProps: i } = H({ onPress: () => r(e.value), disabled: a }), l = [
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
        n ? /* @__PURE__ */ t(be, { size: 16, className: "mds-filter-chip-check" }) : null,
        /* @__PURE__ */ t("span", { className: "mds-filter-chip-label", children: e.label })
      ]
    }
  );
}
const wd = [
  "default",
  "selected",
  "pressed",
  "focused",
  "disabled",
  "manyChips"
];
function Ae({
  children: e,
  label: n,
  trailing: a,
  density: r = "regular",
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const c = [
    "mds-surface",
    r === "list" ? "mds-surface--list" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: o, id: i, style: l, className: c, ...m, children: [
    n || a ? /* @__PURE__ */ u("div", { className: "mds-surface-header", children: [
      n ? /* @__PURE__ */ t("h3", { className: "mds-surface-title", children: n }) : null,
      a ? /* @__PURE__ */ t("div", { className: "mds-surface-action", children: a }) : null
    ] }) : null,
    e
  ] });
}
const Ad = [
  "default",
  "withHeader",
  "withAction",
  "pressed",
  "list"
];
function Ge({ children: e, className: n, id: a, style: r, ref: s, ...i }) {
  return /* @__PURE__ */ t(
    "div",
    {
      ref: s,
      id: a,
      style: r,
      className: ["mds-well", n].filter(Boolean).join(" "),
      ...i,
      children: e
    }
  );
}
const Sd = [
  "default",
  "inSurface"
];
function As({
  label: e,
  caption: n,
  onPress: a,
  children: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const c = r == null, { isPressed: h, pressProps: p } = H({ onPress: () => a?.(), disabled: c }), b = !c && a !== void 0, f = ["mds-section", s].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("section", { ref: o, id: i, style: l, className: f, ...m, children: [
    /* @__PURE__ */ u("header", { className: "mds-section-header", children: [
      /* @__PURE__ */ t("h2", { className: "mds-section-title mds-type-title-section", children: e }),
      n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-section-count", children: n }) : null,
      b ? /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          className: ["mds-section-see-all", h ? "mds-section-see-all--pressed" : ""].filter(Boolean).join(" "),
          "data-ds-exempt": "",
          ...p,
          children: [
            /* @__PURE__ */ t("span", { className: "mds-section-see-all-label", children: d("button.all") }),
            /* @__PURE__ */ t(Je, { size: 16, className: "mds-section-see-all-icon" })
          ]
        }
      ) : null
    ] }),
    r
  ] });
}
const Pd = [
  "default",
  "withCount",
  "withSeeAll",
  "empty"
], $e = 80, Rt = me.size["dot-signal"] / 2, Ss = me.border["signal-line"], xe = Rt + Ss / 2;
function Ps(e, n) {
  const a = e.length, r = Math.min(...e), i = Math.max(...e) - r, l = (c) => a === 1 ? $e - xe : xe + c / (a - 1) * ($e - 2 * xe), o = (c) => i === 0 ? n / 2 : xe + (1 - (c - r) / i) * (n - 2 * xe);
  return { points: e.map((c, h) => `${l(h).toFixed(2)},${o(c).toFixed(2)}`).join(" "), endX: l(a - 1), endY: o(e[a - 1]) };
}
function Ot({
  values: e,
  lineClassName: n,
  dotClassName: a,
  hidden: r = !1,
  height: s,
  fullWidth: i = !1
}) {
  const l = s ?? me.size["sparkline-height"], o = !r && e.length >= 1 ? Ps(e, l) : null;
  return /* @__PURE__ */ u(
    "svg",
    {
      viewBox: `0 0 ${$e} ${l}`,
      width: i ? "100%" : $e,
      height: l,
      preserveAspectRatio: i ? "none" : void 0,
      focusable: "false",
      children: [
        o && e.length >= 2 ? /* @__PURE__ */ t(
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
          /* @__PURE__ */ t(
            "path",
            {
              className: a,
              d: `M ${o.endX.toFixed(2)} ${o.endY.toFixed(2)} L ${o.endX.toFixed(2)} ${o.endY.toFixed(2)}`,
              strokeWidth: me.size["dot-signal"],
              strokeLinecap: "round",
              vectorEffect: "non-scaling-stroke",
              fill: "none"
            }
          )
        ) : /* @__PURE__ */ t("circle", { className: a, cx: o.endX, cy: o.endY, r: Rt }) : null
      ]
    }
  );
}
function Bd({
  leading: e,
  label: n,
  state: a = !1,
  caption: r,
  value: s,
  trailing: i,
  draft: l,
  tone: o = "start",
  onPress: m,
  disabled: c = !1,
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: v } = H({ onPress: () => m?.(), disabled: c }), { hidden: x } = de(), y = l !== void 0, N = s != null && typeof s != "string", A = s === void 0 ? E().missingGlyph : N ? s : x && y ? E().hiddenGlyph : s, P = [
    "mds-tile",
    `mds-tile--${o}`,
    k ? "mds-tile--pressed" : "",
    c ? "mds-tile--disabled" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: f,
      id: p,
      style: b,
      type: "button",
      className: P,
      disabled: c,
      "data-ds-exempt": c ? void 0 : "",
      ...v,
      ...g,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-tile-header", children: [
          e ? /* @__PURE__ */ t("span", { className: "mds-tile-header-icon", "aria-hidden": "true", children: e }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-header-label mds-type-label", children: n }),
          a ? /* @__PURE__ */ t("span", { className: "mds-tile-dot", role: "img", "aria-label": r ?? "" }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-tile-content", children: [
          l ? /* @__PURE__ */ t("span", { className: "mds-tile-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
            Ot,
            {
              values: l,
              hidden: x,
              lineClassName: "mds-tile-sparkline-line",
              dotClassName: "mds-tile-sparkline-dot"
            }
          ) }) : null,
          /* @__PURE__ */ t("span", { className: "mds-tile-value", children: N ? A : /* @__PURE__ */ t("bdi", { dir: "ltr", children: A }) }),
          i ? /* @__PURE__ */ t("span", { className: "mds-tile-line mds-type-caption", children: i }) : null
        ] })
      ]
    }
  );
}
const jd = [
  "default",
  "withDot",
  "withSparkline",
  "pressed",
  "focused",
  "disabled"
];
function Bs(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function js({ value: e }) {
  const { hidden: n } = de(), r = e === void 0 ? E().missingGlyph : n ? E().hiddenGlyph : null, { whole: s, cents: i } = Bs(e ?? E().missingGlyph), o = (e ?? "").length > 9 ? "mds-hero-value--lg mds-number-lg" : "mds-hero-value--hero mds-type-display-hero";
  return /* @__PURE__ */ t("span", { className: `mds-hero-value ${o}`, children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: r !== null ? /* @__PURE__ */ t("span", { className: "mds-hero-value-glyph", children: r }) : /* @__PURE__ */ u(q, { children: [
    /* @__PURE__ */ t("span", { className: "mds-hero-value-whole", children: s }),
    i ? /* @__PURE__ */ t("span", { className: "mds-hero-value-cents", children: i }) : null
  ] }) }) });
}
function Ms({ values: e }) {
  const { hidden: n } = de();
  return /* @__PURE__ */ t("span", { className: "mds-hero-sparkline", "aria-hidden": "true", children: /* @__PURE__ */ t(
    Ot,
    {
      values: e,
      hidden: n,
      height: me.size["hero-sparkline-height"],
      fullWidth: !0,
      lineClassName: "mds-hero-sparkline-line",
      dotClassName: "mds-hero-sparkline-dot"
    }
  ) });
}
function Md({
  label: e,
  value: n,
  trailing: a,
  direction: r,
  debt: s,
  draft: i,
  onDismiss: l,
  onChange: o,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const { isPressed: f, pressProps: g } = H({ onPress: () => l?.() }), { hidden: k } = de(), v = k && n !== void 0, x = ["mds-hero-surface", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("section", { ref: p, id: c, style: h, className: x, ...b, children: [
    /* @__PURE__ */ u("header", { className: "mds-hero-header", children: [
      /* @__PURE__ */ t("span", { className: "mds-hero-label", children: e }),
      /* @__PURE__ */ t(dr, { className: "mds-hero-toggle", onChange: o })
    ] }),
    /* @__PURE__ */ u("p", { className: "mds-hero-amount", children: [
      /* @__PURE__ */ u("span", { className: "mds-hero-visual", "aria-hidden": v || void 0, children: [
        /* @__PURE__ */ t(js, { value: n }),
        a && n !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-hero-unit", children: a }) : null
      ] }, v ? "hidden" : "shown"),
      v ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: E().hidden }) : null
    ] }),
    r || s ? (
      /* 1.7 ت2.3: ONE line — the diff, then « · », then the source link
          at the line's end (they used to be two stacked lines with the
          source under the sparkline). */
      /* @__PURE__ */ u("p", { className: "mds-hero-line", children: [
        r ? /* @__PURE__ */ t("span", { className: "mds-hero-diff", children: r }) : null,
        r && s ? /* @__PURE__ */ t("span", { className: "mds-hero-line-sep", "aria-hidden": "true", children: "·" }) : null,
        s ? /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: ["mds-hero-source", f ? "mds-hero-source--pressed" : ""].filter(Boolean).join(" "),
            "data-ds-exempt": "",
            ...g,
            children: s
          }
        ) : null
      ] })
    ) : null,
    i ? /* @__PURE__ */ t(Ms, { values: i }) : null
  ] });
}
const Hd = [
  "default",
  "withCents",
  "missing",
  "longNumber",
  "noDiff",
  "withSparkline"
];
function Cd({
  leading: e,
  tone: n,
  label: a,
  caption: r,
  value: s,
  state: i,
  href: l,
  children: o,
  onPress: m,
  disabled: c = !1,
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const { isPressed: k, pressProps: v } = H({ onPress: () => m?.(), disabled: c }), x = m !== void 0 || l !== void 0, y = o != null, N = l ? "a" : x ? "button" : "div", A = [
    "mds-object-card",
    k ? "mds-object-card--pressed" : "",
    c ? "mds-object-card--disabled" : "",
    y ? "mds-object-card--with-action" : "",
    x ? "" : "mds-object-card--passive",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: f, id: p, style: b, className: ["mds-object-card-wrap", c ? "mds-object-card-wrap--disabled" : "", h].filter(Boolean).join(" "), ...g, children: [
    /* @__PURE__ */ u(
      N,
      {
        className: A,
        href: l,
        type: N === "button" ? "button" : void 0,
        disabled: N === "button" ? c : void 0,
        ...x ? v : {},
        children: [
          /* @__PURE__ */ u("span", { className: "mds-object-card-mark", children: [
            /* @__PURE__ */ t(O, { size: "lg", tone: n, value: typeof e == "string" ? e : a, children: typeof e == "string" ? void 0 : e }),
            i ? /* @__PURE__ */ t("span", { className: "mds-object-card-state", children: i }) : null
          ] }),
          /* @__PURE__ */ u("span", { className: "mds-object-card-body", children: [
            /* @__PURE__ */ t("span", { className: "mds-object-card-title", children: a }),
            r ? /* @__PURE__ */ t("span", { className: "mds-object-card-caption mds-type-caption", children: r }) : null,
            s !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-object-card-value mds-type-amount-row", children: typeof s == "string" ? /* @__PURE__ */ t("bdi", { dir: "ltr", children: s }) : (
              /* A Money node renders itself (its own isolation, sign,
                 unit and hidden-amounts behaviour) — never re-wrapped. */
              s
            ) }) : null
          ] })
        ]
      }
    ),
    y ? /* @__PURE__ */ t("span", { className: "mds-object-card-action", children: o }) : null
  ] });
}
const Td = [
  "default",
  "withBadge",
  "withButton",
  "pressed",
  "focused",
  "disabled"
];
function Hs(e) {
  const n = e.indexOf(".");
  return n === -1 ? { whole: e, cents: "" } : { whole: e.slice(0, n), cents: e.slice(n) };
}
function Cs({
  label: e,
  size: n = "lg",
  value: a,
  trailing: r,
  direction: s,
  debt: i,
  onDismiss: l,
  loading: o = !1,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const { isPressed: f, pressProps: g } = H({ onPress: () => l?.() }), { hidden: k } = de(), v = k && a !== void 0 && a !== null && !o, { whole: x, cents: y } = Hs(v ? "—" : a ?? "—"), N = ["mds-metric", m].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { ref: p, id: c, style: h, className: N, ...b, children: [
    /* @__PURE__ */ t("span", { className: "mds-metric-label mds-type-label", children: e }),
    /* @__PURE__ */ t("p", { className: "mds-metric-amount", children: o ? /* @__PURE__ */ t("span", { className: "mds-metric-skeleton", "aria-busy": "true" }) : v ? /* @__PURE__ */ u(q, { children: [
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
            /* @__PURE__ */ t("bdi", { dir: "ltr", children: /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: E().hiddenGlyph }) }),
            r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
          ]
        }
      ),
      /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: E().hidden })
    ] }) : /* @__PURE__ */ u(q, { children: [
      /* @__PURE__ */ t(
        "span",
        {
          className: [
            "mds-metric-value mds-metric-value--hero",
            n === "sm" ? "mds-number-lg" : "mds-type-display-hero"
          ].join(" "),
          children: /* @__PURE__ */ u("bdi", { dir: "ltr", children: [
            /* @__PURE__ */ t("span", { className: "mds-metric-value-whole", children: x }),
            y ? /* @__PURE__ */ t("span", { className: "mds-metric-value-cents", children: y }) : null
          ] })
        }
      ),
      r ? /* @__PURE__ */ t("span", { className: "mds-metric-unit", children: r }) : null
    ] }) }),
    s && !o ? /* @__PURE__ */ t("p", { className: "mds-metric-diff", children: s }) : null,
    i && !o ? /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: ["mds-metric-source", f ? "mds-metric-source--pressed" : ""].filter(Boolean).join(" "),
        "data-ds-exempt": "",
        ...g,
        children: i
      }
    ) : null
  ] });
}
const Zd = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function $d({ size: e, ...n }) {
  return /* @__PURE__ */ t(Cs, { ...n, size: "sm", className: ["mds-metric-small", n.className].filter(Boolean).join(" ") });
}
const Id = [
  "default",
  "withCents",
  "missing",
  "loading",
  "noDiff"
];
function Vd({
  selected: e = !1,
  onPress: n,
  onLongPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const { isPressed: m, pressProps: c } = H({ onPress: n, onLongPress: a }), h = d(e ? "sr.askUnread" : "sr.ask"), p = ["mds-ask-button", m ? "mds-ask-button--pressed" : "", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: l,
      id: s,
      style: i,
      type: "button",
      className: p,
      "aria-label": h,
      ...o,
      ...c,
      children: [
        /* @__PURE__ */ t(fn, { size: 28 }),
        e ? /* @__PURE__ */ t("span", { className: "mds-ask-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Ld = [
  "default",
  "pressed",
  "focused",
  "unreadDot",
  "longPressRecording"
];
function Dd({
  value: e = 0,
  label: n,
  onPress: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const { isPressed: m, pressProps: c } = H({ onPress: a }), h = Ke(e, yt.unread), p = n ?? (e > 0 ? d("sr.notificationsCount", { counted: h }) : d("sr.notifications")), b = [
    "mds-notifications-button",
    m ? "mds-notifications-button--pressed" : "",
    e > 0 ? "mds-notifications-button--unread" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: l,
      id: s,
      style: i,
      type: "button",
      className: b,
      "aria-label": p,
      ...o,
      ...c,
      children: [
        /* @__PURE__ */ t(wn, {}),
        e > 0 ? /* @__PURE__ */ t("span", { className: "mds-notifications-dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
const Fd = [
  "default",
  "pressed",
  "focused",
  "unreadDot"
];
function Ed({
  label: e,
  caption: n,
  locked: a = !1,
  onPress: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const { isPressed: c, pressProps: h } = H({ onPress: r }), p = [
    "mds-project-switcher",
    c ? "mds-project-switcher--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: o,
      id: i,
      style: l,
      type: "button",
      className: p,
      ...m,
      ...h,
      children: [
        /* @__PURE__ */ t(O, { size: "sm", variant: "canvas", value: e }),
        /* @__PURE__ */ u("span", { className: "mds-project-switcher-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-project-switcher-name mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-project-switcher-role", children: n }) : null
        ] }),
        a ? null : /* @__PURE__ */ t(St, { className: "mds-project-switcher-caret" })
      ]
    }
  );
}
const Rd = [
  "default",
  "pressed",
  "focused",
  "withCaret",
  "singleRoleNoCaret"
];
function Od({
  leading: e,
  trailing: n,
  caption: a = !1,
  label: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  children: m,
  ...c
}) {
  const h = [
    "mds-context-bar",
    a ? "mds-context-bar--scrolled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: o,
      id: i,
      style: l,
      className: h,
      role: "banner",
      "aria-label": r,
      ...c,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-context-bar-start", children: e ?? m }),
        /* @__PURE__ */ t("div", { className: "mds-context-bar-end", children: n })
      ]
    }
  );
}
const zd = [
  "default",
  "mainScreenSwitcher",
  "subScreenBack",
  "scrolledHairline",
  "notScrolled"
];
function qd({
  label: e,
  selected: n = !1,
  leading: a,
  onPress: r,
  className: s,
  ref: i,
  ...l
}) {
  const { isPressed: o, pressProps: m } = H({ onPress: r }), c = [
    "mds-tab",
    n ? "mds-tab--active" : "",
    o ? "mds-tab--pressed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: i,
      type: "button",
      role: "tab",
      className: c,
      "aria-selected": n,
      "aria-current": n ? "page" : void 0,
      tabIndex: n ? 0 : -1,
      ...l,
      ...m,
      children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-tab-icon", "aria-hidden": "true", children: a }) : null,
        /* @__PURE__ */ t("span", { className: "mds-tab-label", children: e })
      ]
    }
  );
}
function Yd({
  children: e,
  value: n,
  onChange: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = _t.toArray(e), c = m.some(
    (p) => p && typeof p == "object" && "props" in p && p.props.selected !== void 0
  ), h = n ?? 0;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-tab-bar", r].filter(Boolean).join(" "),
      role: "tablist",
      ...o,
      children: m.map((p, b) => {
        if (p && typeof p == "object" && "props" in p) {
          const f = p.props, g = c ? f.selected === !0 : b === h;
          return {
            ...p,
            props: { ...f, selected: g, onPress: () => {
              f.onPress?.(), a?.(b);
            } }
          };
        }
        return p;
      })
    }
  );
}
const _d = [
  "default",
  "activeFill",
  "pressed",
  "focused",
  "fiveTabs",
  "twoTabs"
];
function Ud({
  label: e,
  leading: n,
  caption: a = !1,
  trailing: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const c = [
    "mds-page-header",
    a && n ? "mds-page-header--collapsed" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("header", { ref: o, id: i, style: l, className: c, ...m, children: [
    n,
    /* @__PURE__ */ t("h1", { className: "mds-page-header-title", children: e }),
    r ? /* @__PURE__ */ t("div", { className: "mds-page-header-end", children: r }) : null
  ] });
}
const Wd = [
  "default",
  "mainScreen",
  "subScreenBack",
  "collapsedOnScroll",
  "withTrailing"
], Ts = {
  draft: d("saveState.draft"),
  sending: d("saveState.sending"),
  saved: d("saveState.saved"),
  failed: d("saveState.failed")
};
function Gd({
  saveState: e,
  className: n,
  id: a,
  style: r,
  ref: s,
  ...i
}) {
  const l = At(e === "sending"), o = [
    "mds-save-state",
    `mds-save-state--${e}`,
    e === "sending" && !l ? "mds-save-state--pending-delay" : "",
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "span",
    {
      ref: s,
      id: a,
      style: r,
      className: o,
      role: e === "failed" ? "alert" : void 0,
      "aria-busy": e === "sending" || void 0,
      ...i,
      children: [
        e === "draft" ? /* @__PURE__ */ t(Wn, { size: 14 }) : e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-save-state-icon", children: /* @__PURE__ */ t(Bt, { size: 14 }) }) : e === "failed" ? /* @__PURE__ */ t(et, { size: 14 }) : null,
        /* @__PURE__ */ t("span", { className: "mds-save-state-text", children: Ts[e] }),
        e === "saved" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("sr.saveSaved") }) : null,
        e === "failed" ? /* @__PURE__ */ t("span", { className: "mds-visually-hidden", children: d("sr.saveFailed") }) : null
      ]
    }
  );
}
const Qd = [
  "draft",
  "sending",
  "saved",
  "failed"
];
function Kd({
  label: e,
  trailing: n,
  onDismiss: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = D(null), c = D(0), h = D(0), p = n ? 5e3 : 3e3;
  _(() => (c.current = p, h.current = Date.now(), m.current = window.setTimeout(() => a?.(), p), () => {
    m.current && window.clearTimeout(m.current), m.current = null;
  }), [e, p]);
  const b = () => {
    m.current && (window.clearTimeout(m.current), m.current = null, c.current -= Date.now() - h.current);
  }, f = () => {
    m.current || (h.current = Date.now(), m.current = window.setTimeout(() => a?.(), Math.max(0, c.current)));
  };
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-toast", r].filter(Boolean).join(" "),
      role: "status",
      onFocus: b,
      onBlur: f,
      ...o,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-toast-text", children: e }),
        n ? /* @__PURE__ */ t("span", { className: "mds-toast-action", children: n }) : null
      ]
    }
  );
}
const Xd = ["default", "withAction", "focusedPaused"], Zs = {
  offline: Xn,
  locked: ea,
  info: na
};
function Jd({
  tone: e,
  label: n,
  trailing: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = Zs[e];
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-inline-banner", `mds-inline-banner--${e}`, r].filter(Boolean).join(" "),
      role: "status",
      ...o,
      children: [
        /* @__PURE__ */ t(m, {}),
        /* @__PURE__ */ t("span", { className: "mds-inline-banner-text", children: n }),
        a ? /* @__PURE__ */ t("span", { className: "mds-inline-banner-action", children: a }) : null
      ]
    }
  );
}
const eo = ["offline", "locked", "info", "withAction"];
function to({
  label: e,
  caption: n,
  value: a,
  direction: r,
  draft: s = !1,
  time: i,
  onPress: l,
  onLongPress: o,
  state: m = "idle",
  disabled: c = !1,
  trailing: h,
  className: p,
  id: b,
  style: f,
  ref: g,
  ...k
}) {
  const { isPressed: v, pressProps: x } = H({ onPress: l, onLongPress: o, disabled: c });
  if (m === "loading")
    return /* @__PURE__ */ u("div", { className: "mds-movement-row mds-movement-row--loading mds-object-row", "aria-busy": "true", id: b, style: f, ref: g, children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-movement-row-text", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-movement-row-end", children: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] });
  const y = [
    "mds-movement-row",
    "mds-object-row",
    v ? "mds-object-row--pressed" : "",
    c ? "mds-object-row--disabled" : "",
    "mds-movement-row--" + r,
    p
  ].filter(Boolean).join(" "), N = [
    d(r === "out" ? "sr.movementRowOut" : "sr.movementRowIn"),
    e,
    n,
    a == null ? d("money.ariaMissing") : "",
    s ? d("state.draft") : i ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: g,
      id: b,
      style: f,
      type: "button",
      className: y,
      disabled: c,
      "aria-label": N,
      "data-ds-check": "movement-row",
      ...x,
      ...k,
      children: [
        /* @__PURE__ */ t(O, { children: r === "in" ? /* @__PURE__ */ t(Ea, { size: 24 }) : /* @__PURE__ */ t(Oa, { size: 24 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: e }),
          n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(K, { value: a, flow: r }) }),
          /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: s ? /* @__PURE__ */ t(X, { tone: "waiting", label: d("state.draft") }) : h ?? i })
        ] })
      ]
    }
  );
}
const no = [
  "in",
  "out",
  "draft",
  "hidden",
  "loading"
];
function ao({
  from: e,
  to: n,
  caption: a,
  value: r,
  time: s,
  onPress: i,
  onLongPress: l,
  state: o = "idle",
  disabled: m = !1,
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const { isPressed: g, pressProps: k } = H({ onPress: i, onLongPress: l, disabled: m });
  if (o === "loading")
    return /* @__PURE__ */ u("div", { className: "mds-transfer-row mds-transfer-row--loading mds-object-row", "aria-busy": "true", id: h, style: p, ref: b, children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-transfer-row-text", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-transfer-row-end", children: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] });
  const v = [
    "mds-transfer-row",
    "mds-object-row",
    g ? "mds-object-row--pressed" : "",
    m ? "mds-object-row--disabled" : "",
    c
  ].filter(Boolean).join(" "), x = [
    d("sr.transferFrom", { from: e, to: n }),
    a,
    r == null ? d("money.ariaMissing") : "",
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: b,
      type: "button",
      id: h,
      style: p,
      className: v,
      disabled: m,
      "aria-label": x,
      "data-ds-check": "transfer-row",
      ...k,
      ...f,
      children: [
        /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(ba, { size: 24 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-title mds-type-body-strong", children: /* @__PURE__ */ u("span", { className: "mds-transfer-row-route", children: [
            e,
            /* @__PURE__ */ t("span", { className: "mds-transfer-row-arrow", "aria-hidden": "true", children: d("transfer.arrow") }),
            n
          ] }) }),
          a ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: a }) : null
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-end", children: [
          /* @__PURE__ */ t("span", { className: "mds-object-row-value mds-type-amount-row", children: /* @__PURE__ */ t(K, { value: r, flow: "transfer" }) }),
          s ? /* @__PURE__ */ t("span", { className: "mds-object-row-time mds-type-caption", children: s }) : null
        ] })
      ]
    }
  );
}
const ro = [
  "default",
  "noCaption",
  "hidden",
  "loading"
], $s = {
  cash: ca,
  bank: ua,
  wallet: pa
};
function so({
  label: e,
  variant: n = "cash",
  value: a,
  caption: r,
  draft: s = !1,
  onPress: i,
  state: l = "idle",
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const { hidden: b } = de(), f = l === "loading", g = $s[n], { isPressed: k, pressProps: v } = H({ onPress: i, disabled: f }), x = [
    e,
    d("fund.balanceWord"),
    s ? d("sr.fundHasDraft") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), y = [
    "mds-card-shell",
    "mds-fund-card",
    k ? "mds-card-shell--pressed" : "",
    f ? "mds-fund-card--loading" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: h,
      type: "button",
      id: m,
      style: c,
      className: y,
      "aria-label": x,
      disabled: f,
      "data-ds-check": "fund-card",
      ...v,
      ...p,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-fund-card-header", children: [
          /* @__PURE__ */ t(O, { size: "sm", children: /* @__PURE__ */ t(g, { size: 16 }) }),
          /* @__PURE__ */ t("span", { className: "mds-fund-card-name mds-type-body-strong", children: e }),
          s ? /* @__PURE__ */ t("span", { className: "mds-fund-card-dot", "aria-hidden": "true" }) : null
        ] }),
        /* @__PURE__ */ t("span", { className: "mds-fund-card-balance", children: f ? /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t(M, { variant: "hero" }),
          /* @__PURE__ */ t(M, { variant: "caption" })
        ] }) : b ? /* @__PURE__ */ t(K, { value: a, size: "lg" }) : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t(K, { value: a, size: "lg" }),
          r ? /* @__PURE__ */ t("span", { className: "mds-fund-card-last mds-type-caption", children: r }) : null
        ] }) })
      ]
    }
  );
}
const io = [
  "cash",
  "bank",
  "wallet",
  "negative",
  "draft",
  "loading"
];
function ft(e) {
  if (e == null) return null;
  const n = String(e).replace(/[^0-9.]/g, "");
  if (!n || n === ".") return null;
  const a = Number(n);
  return Number.isFinite(a) ? Math.round(a * 1e3) : null;
}
function Is({
  value: e,
  total: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const { hidden: m } = de(), c = m && a !== "loading", h = a === "loading", p = ft(e), b = ft(n), f = b !== null && b > 0 && p !== null && p >= 0, g = f ? Math.min(p, b) : 0, k = f ? b : 1, v = Math.round(g / k * 1e3) / 10, x = Math.max(k - g, 0), y = [
    "mds-payment-progress",
    c ? "mds-payment-progress--hidden" : "",
    h ? "mds-payment-progress--loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ t(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: y,
      role: c || h ? void 0 : "progressbar",
      "aria-label": d("sr.debtProgress", {
        paid: G(e, { texts: E() }).aria,
        total: G(n, { texts: E() }).aria
      }),
      "aria-valuenow": c || h ? void 0 : v,
      "aria-valuemin": c || h ? void 0 : 0,
      "aria-valuemax": c || h ? void 0 : 100,
      "aria-busy": h || void 0,
      ...o,
      children: c ? /* @__PURE__ */ t("span", { className: "mds-payment-progress-hidden mds-type-caption", children: E().hidden }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t("span", { className: "mds-payment-progress-track", children: /* @__PURE__ */ t(
          "span",
          {
            className: "mds-payment-progress-fill",
            style: { "--mds-payment-progress-share": `${v}%` }
          }
        ) }),
        /* @__PURE__ */ u("span", { className: "mds-payment-progress-line", children: [
          d("payment.paid"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(K, { value: g / 1e3 }) }),
          " · ",
          d("payment.remaining"),
          " ",
          /* @__PURE__ */ t("span", { className: "mds-payment-progress-amount", children: /* @__PURE__ */ t(K, { value: x / 1e3 }) })
        ] })
      ] })
    }
  );
}
const oo = [
  "partial",
  "zero",
  "complete",
  "hidden"
];
function lo({
  label: e,
  value: n,
  debt: a,
  caption: r,
  paid: s,
  total: i,
  tone: l,
  markTone: o,
  action: m,
  onPress: c,
  state: h = "idle",
  className: p,
  id: b,
  style: f,
  ref: g,
  ...k
}) {
  const { hidden: v } = de(), x = h === "loading", { isPressed: y, pressProps: N } = H({ onPress: c, disabled: x }), A = a === "owed-to-you" ? "forYou" : "againstYou";
  if (x)
    return /* @__PURE__ */ t("div", { className: "mds-debt-card mds-debt-card--loading", "aria-busy": "true", id: b, style: f, ref: g, children: /* @__PURE__ */ u("span", { className: "mds-debt-card-head", children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-debt-card-id", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-debt-card-end", children: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] }) });
  const P = [
    e,
    G(n, { debt: A, texts: E() }).aria,
    r,
    s !== void 0 && i !== void 0 ? d("sr.debtProgress", {
      paid: G(s, { texts: E() }).aria,
      total: G(i, { texts: E() }).aria
    }) : "",
    l === "overdue" ? d("debt.overdue") : "",
    l === "done" ? d("debt.settled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), S = [
    "mds-card-shell",
    "mds-debt-card",
    y ? "mds-card-shell--pressed" : "",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: g,
      type: "button",
      id: b,
      style: f,
      className: S,
      "aria-label": P,
      "data-ds-check": "debt-card",
      ...N,
      ...k,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-debt-card-head", children: [
          /* @__PURE__ */ t(O, { tone: o, value: e }),
          /* @__PURE__ */ u("span", { className: "mds-debt-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong", children: e }),
            r ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: r }) : null
          ] }),
          /* @__PURE__ */ u("span", { className: "mds-debt-card-end", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(K, { value: n, debt: A }) }),
            l === "overdue" ? /* @__PURE__ */ t(X, { tone: "waiting", label: d("debt.overdue") }) : null,
            l === "done" ? /* @__PURE__ */ t(X, { tone: "done", label: d("debt.settled") }) : null
          ] })
        ] }),
        !v && s !== void 0 && i !== void 0 && l !== "done" ? /* @__PURE__ */ t("span", { className: "mds-debt-card-progress", children: /* @__PURE__ */ t(Is, { value: s, total: i }) }) : null,
        l !== "done" && m ? /* @__PURE__ */ t("span", { className: "mds-debt-card-action", children: m }) : null
      ]
    }
  );
}
const co = [
  "forYou",
  "againstYou",
  "overdue",
  "settled",
  "hidden",
  "loading"
];
function bt({
  label: e,
  counted: n,
  value: a,
  loading: r
}) {
  return /* @__PURE__ */ u("span", { className: "mds-debt-summary-col", children: [
    /* @__PURE__ */ t("span", { className: "mds-debt-summary-label mds-type-label", children: e }),
    r ? /* @__PURE__ */ t(M, { variant: "hero" }) : /* @__PURE__ */ t(K, { value: a, size: "lg" }),
    r ? /* @__PURE__ */ t(M, { variant: "caption" }) : /* @__PURE__ */ t("span", { className: "mds-debt-summary-count mds-type-caption", children: n })
  ] });
}
function mo({
  forYou: e,
  againstYou: n,
  state: a = "idle",
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = a === "loading", c = [
    d("debt.forYou"),
    G(e.value, { texts: E() }).aria,
    e.counted
  ].join(" "), h = [
    d("debt.againstYou"),
    G(n.value, { texts: E() }).aria,
    n.counted
  ].join(" ");
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      className: ["mds-debt-summary", m ? "mds-debt-summary--loading" : "", r].filter(Boolean).join(" "),
      role: "group",
      "aria-label": `${c}. ${h}.`,
      "data-ds-check": "debt-summary",
      ...o,
      children: [
        /* @__PURE__ */ t(bt, { label: d("debt.forYou"), counted: e.counted, value: e.value, loading: m }),
        /* @__PURE__ */ t(bt, { label: d("debt.againstYou"), counted: n.counted, value: n.value, loading: m })
      ]
    }
  );
}
const uo = [
  "columns",
  "zero",
  "wrapped",
  "hidden",
  "loading"
];
function Vs(e) {
  return d(`badge.${e}`);
}
function ho({
  label: e,
  caption: n,
  value: a,
  time: r,
  tone: s,
  badge: i,
  cancelled: l = !1,
  action: o,
  onPress: m,
  state: c = "idle",
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const k = c === "loading", { isPressed: v, pressProps: x } = H({ onPress: m, disabled: k });
  if (k)
    return /* @__PURE__ */ t("div", { className: "mds-order-card mds-order-card--loading", "aria-busy": "true", id: p, style: b, ref: f, children: /* @__PURE__ */ u("span", { className: "mds-order-card-head", children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-order-card-id", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] }),
      /* @__PURE__ */ t("span", { className: "mds-order-card-head", children: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] }) });
  const y = [
    e,
    n,
    a != null ? G(a, { texts: E() }).aria : "",
    r,
    i ? i.props.label ?? "" : s ? Vs(s) : "",
    l ? d("badge.cancelled") : ""
  ].filter(Boolean).join(d("sr.listSeparator")), N = [
    "mds-card-shell",
    "mds-order-card",
    v ? "mds-card-shell--pressed" : "",
    l ? "mds-order-card--cancelled" : "",
    h
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(
    "button",
    {
      ref: f,
      type: "button",
      id: p,
      style: b,
      className: N,
      "aria-label": y,
      "data-ds-check": "order-card",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-order-card-head", children: [
          /* @__PURE__ */ t(O, { value: e }),
          /* @__PURE__ */ u("span", { className: "mds-order-card-id", children: [
            /* @__PURE__ */ t("span", { className: "mds-order-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-object-row-caption mds-type-caption", children: n }) : null
          ] }),
          a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-type-amount-row", children: /* @__PURE__ */ t(K, { value: a }) }) : null
        ] }),
        r || s || i ? /* @__PURE__ */ u("span", { className: "mds-order-card-time", children: [
          /* @__PURE__ */ t("span", { className: "mds-order-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(tt, { size: 16 }) }),
          /* @__PURE__ */ t("span", { children: r }),
          i ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: i }) : s ? /* @__PURE__ */ t("span", { className: "mds-order-card-time-badge", children: /* @__PURE__ */ t(X, { tone: s }) }) : null
        ] }) : null,
        !l && o ? /* @__PURE__ */ t("span", { className: "mds-order-card-action", children: o }) : null
      ]
    }
  );
}
const po = [
  "moment",
  "duration",
  "cancelled",
  "hidden",
  "loading"
];
function Ls(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  return n ? { y: +n[1], m: +n[2], d: +n[3] } : null;
}
function Ds(e, n, a) {
  const r = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], s = n < 3 ? e - 1 : e;
  return (s + Math.floor(s / 4) - Math.floor(s / 100) + Math.floor(s / 400) + r[n - 1] + a) % 7;
}
function fo({
  items: e,
  value: n,
  today: a,
  weekStart: r = 0,
  onChange: s,
  state: i = "idle",
  className: l,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const p = i === "loading";
  return /* @__PURE__ */ t(
    "div",
    {
      ref: c,
      id: o,
      style: m,
      role: "radiogroup",
      className: ["mds-week-strip", l].filter(Boolean).join(" "),
      "data-ds-check": "week-strip",
      ...h,
      children: e.map((b) => {
        const f = Ls(b.date);
        if (!f) return null;
        const g = Ds(f.y, f.m, f.d), k = n === b.date, v = a === b.date, x = b.items ?? 0, y = d(`day.${g}`) ?? String(g), N = d(`month.${f.m}`) ?? String(f.m), A = [
          `${y} ${f.d} ${N}`,
          v ? d("sr.weekStripToday") : "",
          x > 0 ? d("sr.weekStripItems", { counted: x }) : ""
        ].filter(Boolean).join(d("sr.listSeparator"));
        return /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": k,
            "aria-label": A,
            className: [
              "mds-week-strip-day",
              k ? "mds-week-strip-day--selected" : "",
              v ? "mds-week-strip-day--today" : ""
            ].filter(Boolean).join(" "),
            onClick: () => s?.(b.date),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-week-strip-name mds-type-micro", children: y }),
              /* @__PURE__ */ t("span", { className: "mds-week-strip-mark", children: f.d }),
              !p && x > 0 ? /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true", children: x <= 3 ? Array.from({ length: x }, (P, S) => /* @__PURE__ */ t("span", { className: "mds-week-strip-dot" }, S)) : /* @__PURE__ */ t("span", { className: "mds-week-strip-count mds-type-micro", children: x }) }) : /* @__PURE__ */ t("span", { className: "mds-week-strip-dots", "aria-hidden": "true" })
            ]
          },
          b.date
        );
      })
    }
  );
}
const bo = [
  "plain",
  "todaySelected",
  "dots",
  "loading"
];
function Fs(e) {
  const n = `badge.${e}`;
  return d(n);
}
const ke = 64;
function Es(e) {
  return tn({ h: e, m: 0 });
}
function go({
  items: e,
  min: n = 8,
  max: a = 20,
  now: r,
  state: s = "idle",
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = s === "loading", p = Array.from({ length: Math.max(0, a - n) }, (k, v) => n + v), b = (k) => (k / 60 - n) * ke;
  if (!h && e.length === 0)
    return /* @__PURE__ */ t(De, { label: d("agenda.emptyDay") });
  const f = [...e].sort((k, v) => k.hour * 60 + (k.startMinutes ?? 0) - (v.hour * 60 + (v.startMinutes ?? 0))), g = [];
  return f.forEach((k, v) => {
    const x = k.hour * 60 + (k.startMinutes ?? 0), y = k.minutes ? x + k.minutes : x, N = g.find((A) => x < A.end && y > A.start);
    N ? (N.items.push(v), N.end = Math.max(N.end, y)) : g.push({ start: x, end: y, items: [v] });
  }), /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-day-timeline", h ? "mds-day-timeline--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "day-timeline",
      ...c,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-day-timeline-hours", "aria-hidden": "true", children: p.map((k) => /* @__PURE__ */ t("div", { className: "mds-day-timeline-hour", children: Es(k) }, k)) }),
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-day-timeline-area",
            role: "list",
            "aria-label": d("sr.timelineItems"),
            style: { height: p.length * ke },
            children: h ? /* @__PURE__ */ t("span", { className: "mds-day-timeline-block mds-day-timeline-block--neutral", style: { insetBlockStart: ke, insetInline: 0, height: ke * 1.5 }, children: /* @__PURE__ */ t(M, { variant: "body" }) }) : /* @__PURE__ */ u(q, { children: [
              g.map((k) => {
                const v = 100 / k.items.length;
                return /* @__PURE__ */ t(
                  "div",
                  {
                    className: "mds-day-timeline-lane",
                    style: {
                      insetInlineStart: 0,
                      width: "100%",
                      top: b(k.start),
                      height: Math.max(k.end - k.start, 0) * (ke / 60)
                    },
                    children: k.items.map((x, y) => {
                      const N = f[x], A = N.hour * 60 + (N.startMinutes ?? 0), P = N.minutes ? A + N.minutes : A, S = [
                        N.time,
                        N.label,
                        N.tone && N.tone !== "neutral" ? Fs(N.tone) : ""
                      ].filter(Boolean).join(d("sr.listSeparator"));
                      return N.minutes ? /* @__PURE__ */ u(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": S,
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
                            top: b(A) - b(k.start),
                            insetInlineStart: `${y * v}%`,
                            width: `calc(${v}% - ${y === 0 ? 0 : 4}px)`,
                            height: Math.max((P - A) * (ke / 60), 32)
                          },
                          onClick: () => N.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-title", children: N.label }),
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-block-time", children: N.time })
                          ]
                        },
                        x
                      ) : /* @__PURE__ */ u(
                        "button",
                        {
                          type: "button",
                          role: "listitem",
                          "aria-label": S,
                          className: "mds-day-timeline-moment",
                          style: {
                            top: b(A) - b(k.start),
                            insetInlineStart: `${y * v}%`,
                            maxWidth: `${v}%`
                          },
                          onClick: () => N.onPress?.(),
                          children: [
                            /* @__PURE__ */ t("span", { className: "mds-day-timeline-moment-dot", "aria-hidden": "true" }),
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
                  k.start
                );
              }),
              r !== void 0 && r >= n * 60 && r <= a * 60 ? /* @__PURE__ */ t("div", { className: "mds-day-timeline-now", style: { top: b(r) }, "aria-hidden": "true", children: /* @__PURE__ */ t("span", { className: "mds-day-timeline-now-dot" }) }) : null
            ] })
          }
        )
      ]
    }
  );
}
const ko = [
  "duration",
  "moment",
  "overlap",
  "nowLine",
  "empty",
  "loading"
];
function vo({
  items: e,
  state: n = "idle",
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = n === "loading", m = e.filter((c) => c.rows.length > 0);
  return o ? /* @__PURE__ */ t("div", { className: "mds-agenda-list mds-agenda-list--loading", "aria-busy": "true", id: r, style: s, ref: i, ...l, children: [0, 1].map((c) => /* @__PURE__ */ u("div", { className: "mds-agenda-list-group", children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(M, { variant: "caption" }) }),
    /* @__PURE__ */ u(Ae, { children: [
      /* @__PURE__ */ t(fe, { label: "…", leading: /* @__PURE__ */ t(M, { variant: "mark" }), value: /* @__PURE__ */ t(M, { variant: "caption" }) }),
      /* @__PURE__ */ t(fe, { label: "…", leading: /* @__PURE__ */ t(M, { variant: "mark" }), value: /* @__PURE__ */ t(M, { variant: "caption" }) })
    ] })
  ] }, c)) }) : m.length === 0 ? /* @__PURE__ */ t(De, { label: d("agenda.emptyAll") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      className: ["mds-agenda-list", a].filter(Boolean).join(" "),
      "data-ds-check": "agenda-list",
      ...l,
      children: m.map((c) => /* @__PURE__ */ u("div", { className: "mds-agenda-list-group", children: [
        /* @__PURE__ */ u("h4", { className: "mds-agenda-list-heading", children: [
          /* @__PURE__ */ t("span", { children: c.label }),
          /* @__PURE__ */ u("span", { className: "mds-agenda-list-count", children: [
            d("sr.listSeparator"),
            c.rows.length
          ] })
        ] }),
        /* @__PURE__ */ t(Ae, { children: c.rows.map((h) => /* @__PURE__ */ t(
          fe,
          {
            label: h.label,
            caption: h.caption,
            value: /* @__PURE__ */ t("bdi", { dir: "ltr", children: h.time }),
            trailing: h.badge ?? (h.tone ? /* @__PURE__ */ t(X, { tone: h.tone }) : void 0),
            onPress: h.onPress
          },
          `${h.label}-${h.time}`
        )) })
      ] }, c.label))
    }
  );
}
const xo = [
  "multiDay",
  "singleDay",
  "empty",
  "loading"
];
function yo({
  items: e,
  value: n,
  step: a,
  onChange: r,
  state: s = "idle",
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = s === "loading", p = e.some((b) => b.slots.length > 0);
  return !h && !p ? /* @__PURE__ */ t(De, { label: d("slot.empty") }) : /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-slot-picker", i].filter(Boolean).join(" "),
      "data-ds-check": "slot-picker",
      ...c,
      children: e.map((b) => /* @__PURE__ */ u("div", { className: "mds-slot-picker-group", children: [
        /* @__PURE__ */ t("p", { className: "mds-slot-picker-group-label", children: b.label }),
        h ? /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", "aria-hidden": "true", children: Array.from({ length: 3 }, (f, g) => /* @__PURE__ */ t(M, { variant: "caption" }, g)) }) : /* @__PURE__ */ t("div", { className: "mds-slot-picker-grid", role: "radiogroup", "aria-label": b.label, children: b.slots.map((f) => {
          const g = b.disabled?.includes(f) ?? !1, k = n === f;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": k,
              "aria-label": g ? `${f} ${d("sr.slotUnavailable")}` : f,
              disabled: g,
              className: ["mds-slot-picker-slot", k ? "mds-slot-picker-slot--selected" : ""].filter(Boolean).join(" "),
              onClick: () => r(f),
              children: /* @__PURE__ */ t("bdi", { dir: "ltr", children: f })
            },
            f
          );
        }) })
      ] }, b.label))
    }
  );
}
const No = [
  "groups",
  "selected",
  "unavailable",
  "empty",
  "loading"
];
function Rs({
  items: e,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = Math.max(0, Math.min(n, e.length - 1)), m = e[o]?.label ?? "", c = [
    d("sr.statusTrackStages"),
    d("sr.statusTrackStep", { n: o + 1, m: e.length }),
    m
  ].join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "group",
      "aria-label": c,
      className: ["mds-status-track", a].filter(Boolean).join(" "),
      "data-ds-check": "status-track",
      ...l,
      children: /* @__PURE__ */ t("div", { className: "mds-status-track-row", "aria-hidden": "true", children: e.map((h, p) => {
        const b = p === o ? "current" : p < o ? "done" : "", f = p === o && h.tone === "problem";
        return /* @__PURE__ */ u(
          "div",
          {
            className: [
              "mds-status-track-step",
              b ? `mds-status-track-step--${b}` : "",
              f ? "mds-status-track-step--problem" : ""
            ].filter(Boolean).join(" "),
            children: [
              /* @__PURE__ */ t("span", { className: "mds-status-track-dot-row", children: /* @__PURE__ */ t("span", { className: "mds-status-track-dot" }) }),
              /* @__PURE__ */ t("span", { className: "mds-status-track-label mds-type-micro", children: h.label })
            ]
          },
          `${h.label}-${p}`
        );
      }) })
    }
  );
}
const wo = ["early", "mid", "last", "problem"];
function Os(e) {
  const n = `badge.${e}`;
  return d(n);
}
function Ao({
  label: e,
  caption: n,
  time: a,
  tone: r,
  badge: s,
  driver: i,
  action: l,
  onPress: o,
  state: m = "idle",
  className: c,
  id: h,
  style: p,
  ref: b,
  ...f
}) {
  const g = m === "loading", { isPressed: k, pressProps: v } = H({ onPress: o, disabled: g });
  if (g)
    return /* @__PURE__ */ t("div", { className: "mds-card-shell mds-delivery-request-card mds-delivery-request-card--loading", "aria-busy": "true", id: h, style: p, ref: b, children: /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-head", children: [
      /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
      /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] })
    ] }) });
  const x = [
    `${d("delivery.to")} ${e}`,
    n,
    a,
    s ? s.props.label ?? "" : "",
    r && r !== "neutral" ? Os(r) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: b,
      type: "button",
      id: h,
      style: p,
      className: [
        "mds-card-shell",
        "mds-delivery-request-card",
        k ? "mds-card-shell--pressed" : "",
        c
      ].filter(Boolean).join(" "),
      "aria-label": x,
      "data-ds-check": "delivery-request-card",
      ...v,
      ...f,
      children: [
        /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-head", children: [
          i ? /* @__PURE__ */ t(O, { value: i }) : /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-nav", "aria-hidden": "true", children: /* @__PURE__ */ t(xn, { size: 24 }) }) }),
          /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-type-body-strong", children: `${d("delivery.to")} ${e}` }),
            n ? /* @__PURE__ */ t("span", { className: "mds-type-caption", children: n }) : null
          ] }),
          s || (r ? /* @__PURE__ */ t(X, { tone: r }) : null)
        ] }),
        a ? /* @__PURE__ */ u("span", { className: "mds-delivery-request-card-time", children: [
          /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-time-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(tt, { size: 16 }) }),
          /* @__PURE__ */ t("span", { children: a })
        ] }) : null,
        l ? /* @__PURE__ */ t("span", { className: "mds-delivery-request-card-action", children: l }) : null
      ]
    }
  );
}
const So = [
  "needsDecision",
  "assigned",
  "plain",
  "loading"
];
function Po({
  label: e,
  caption: n,
  value: a,
  inList: r = !0,
  result: s,
  accept: i,
  reject: l,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = o === "rejected", g = o === "accepting", k = o === "loading", v = [
    d("quote.offerFrom", { label: e }),
    d("quote.approved"),
    G(a, { texts: E() }).aria,
    d("quote.resultSentence"),
    f ? d("quote.rejected") : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: h,
      role: "group",
      "aria-label": v,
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
        /* @__PURE__ */ u("span", { className: "mds-quote-card-head", children: [
          /* @__PURE__ */ t(O, { tone: "done", value: e }),
          /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-quote-card-title mds-type-body-strong", children: e }),
            n ? /* @__PURE__ */ t("span", { className: "mds-quote-card-caption mds-type-caption", children: n }) : null,
            f ? /* @__PURE__ */ t(X, { tone: "neutral", label: d("quote.rejected") }) : null
          ] })
        ] }),
        /* @__PURE__ */ u("span", { className: "mds-quote-card-price", children: [
          /* @__PURE__ */ t(K, { value: a, size: "lg" }),
          /* @__PURE__ */ t("span", { className: "mds-quote-card-result mds-type-caption", children: s ?? d("quote.resultSentence") })
        ] }),
        r && !f ? /* @__PURE__ */ u("span", { className: "mds-quote-card-actions", children: [
          /* @__PURE__ */ t("span", { "aria-hidden": g || void 0, className: g ? "mds-quote-card--await" : "", children: i }),
          l
        ] }) : null
      ]
    }
  );
}
const Bo = ["inList", "inSheet", "accepting", "rejected"];
function zs({ className: e, ...n }) {
  return /* @__PURE__ */ t(
    Rs,
    {
      className: ["mds-job-track", e].filter(Boolean).join(" "),
      "data-ds-check": "job-track",
      ...n
    }
  );
}
const jo = ["running", "problem"];
function Mo({
  label: e,
  items: n,
  audience: a = "owner",
  accept: r,
  reject: s,
  result: i,
  decided: l,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = o === "loading", g = e ?? d("issue.title"), k = [
    g,
    ...n.map((v) => `${v.key}: ${v.value}`),
    a === "driver" ? d("issue.awaitingOwner") : ""
  ].join(d("sr.listSeparator") + " ");
  return /* @__PURE__ */ t(
    Ae,
    {
      ref: p,
      id: c,
      style: h,
      role: "group",
      "aria-label": k,
      className: ["mds-issue-proposal-card", f ? "mds-issue-proposal-card--loading" : "", m].filter(Boolean).join(" "),
      "data-ds-check": "issue-proposal-card",
      ...b,
      children: f ? /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(M, { variant: "body" }) }),
        /* @__PURE__ */ u(Ge, { children: [
          /* @__PURE__ */ t(M, { variant: "body" }),
          /* @__PURE__ */ t(M, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ u("span", { className: "mds-issue-proposal-card-header", children: [
          /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(xa, { size: 20 }) }),
          /* @__PURE__ */ t("span", { children: g })
        ] }),
        /* @__PURE__ */ t(Ge, { children: /* @__PURE__ */ t("dl", { className: "mds-issue-proposal-card-list", children: n.map((v) => /* @__PURE__ */ u("div", { className: "mds-issue-proposal-card-row", children: [
          /* @__PURE__ */ t("dt", { className: "mds-type-caption", children: v.key }),
          /* @__PURE__ */ t("dd", { className: "mds-type-body", children: v.value })
        ] }, v.key)) }) }),
        a === "owner" ? l !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-decided mds-type-label-strong", children: l }) : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ u("span", { className: "mds-issue-proposal-card-actions", children: [
            r,
            s
          ] }),
          i ? /* @__PURE__ */ t("span", { className: "mds-issue-proposal-card-result mds-type-caption", children: i }) : null
        ] }) : /* @__PURE__ */ t(X, { tone: "waiting", label: d("issue.awaitingOwner") })
      ] })
    }
  );
}
const Ho = ["owner", "driver", "decided", "loading"];
function qs(e) {
  return `+962${e.replace(/[^\d]/g, "").replace(/^0/, "")}`;
}
function Ys({
  value: e,
  label: n,
  density: a = "regular",
  market: r = !1,
  locked: s = !1,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = qs(e);
  return s ? /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      className: ["mds-contact-bar", "mds-contact-bar--locked", i].filter(Boolean).join(" "),
      "data-ds-check": "contact-bar",
      "aria-label": d("contact.marketNote"),
      ...c,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" }),
          /* @__PURE__ */ t("span", { className: "mds-contact-bar-locked", "aria-hidden": "true", children: "•••••" })
        ] }),
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: d("contact.marketNote") }) : null
      ]
    }
  ) : /* @__PURE__ */ u(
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
      ...c,
      children: [
        /* @__PURE__ */ u("div", { className: "mds-contact-bar-row", children: [
          /* @__PURE__ */ u(
            "a",
            {
              className: "mds-button mds-button--secondary mds-button--sm mds-contact-bar-link",
              href: `tel:${h}`,
              "aria-label": d("sr.contactCall", { name: n }),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(qa, { size: 20 }) }),
                d("contact.call")
              ]
            }
          ),
          /* @__PURE__ */ u(
            "a",
            {
              className: "mds-button mds-button--secondary mds-button--sm mds-contact-bar-link",
              href: `https://wa.me/${h.replace("+", "")}`,
              target: "_blank",
              rel: "noreferrer",
              "aria-label": d("sr.contactWhatsapp", { name: n }),
              children: [
                /* @__PURE__ */ t("span", { className: "mds-contact-bar-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(_a, { size: 20 }) }),
                d("contact.whatsapp")
              ]
            }
          )
        ] }),
        r ? /* @__PURE__ */ t("span", { className: "mds-contact-bar-note mds-type-caption", children: d("contact.marketNote") }) : null
      ]
    }
  );
}
const Co = ["plain", "market", "driver", "locked"];
function To({
  mode: e,
  value: n,
  onChange: a,
  error: r,
  readOnly: s = !1,
  density: i = "regular",
  action: l,
  state: o = "idle",
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const f = o === "loading", g = !!n, k = [
    d("evidence.title"),
    e === "photo" ? d(g ? "evidence.photoTaken" : "evidence.photoMissing") : "",
    e === "code" ? d(n ? "evidence.entered" : "evidence.codeLabel") : "",
    e === "owner" ? d("evidence.ownerSentence") : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "div",
    {
      ref: p,
      id: c,
      style: h,
      role: "group",
      "aria-label": k,
      className: [
        "mds-evidence-slot",
        i === "large" ? "mds-evidence-slot--large" : "",
        f ? "mds-evidence-slot--loading" : "",
        m
      ].filter(Boolean).join(" "),
      "data-ds-check": "evidence-slot",
      ...b,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-evidence-slot-title", children: d("evidence.title") }),
        f ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-tile", "aria-hidden": "true", children: /* @__PURE__ */ t(M, { variant: "body" }) }) : e === "photo" ? g ? /* @__PURE__ */ u("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: [
          /* @__PURE__ */ t("img", { className: "mds-media-fill", src: n, alt: d("evidence.photoTaken") }),
          s ? null : /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "mds-evidence-slot-redo",
              "aria-label": d("evidence.retake"),
              onClick: () => a?.(""),
              children: /* @__PURE__ */ t(jt, { size: 20 })
            }
          )
        ] }) : s ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-tile", style: { cursor: "default" }, children: /* @__PURE__ */ t("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: d("evidence.photoMissing") }) }) : /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            className: "mds-evidence-slot-tile",
            "aria-label": d("evidence.takePhoto"),
            onClick: () => a?.("pending"),
            children: [
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: /* @__PURE__ */ t(Tt, { size: 24 }) }),
              /* @__PURE__ */ t("span", { children: d("evidence.takePhoto") })
            ]
          }
        ) : e === "code" ? s ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-done mds-type-label-strong", children: n ? d("evidence.entered") : "—" }) : /* @__PURE__ */ t(
          We,
          {
            label: d("evidence.codeLabel"),
            value: n ?? "",
            inputMode: "numeric",
            state: r ? "error" : "idle",
            caption: r,
            onChange: (v) => a?.(v)
          }
        ) : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t("span", { className: "mds-evidence-slot-owner mds-type-body", children: d("evidence.ownerSentence") }),
          !s && l ? /* @__PURE__ */ t("span", { className: "mds-evidence-slot-action", children: l }) : null
        ] })
      ]
    }
  );
}
const Zo = [
  "photoEmpty",
  "photoTaken",
  "code",
  "codeError",
  "owner",
  "readOnly",
  "loading"
];
function gt({
  label: e,
  value: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  const o = !!(n && n.trim()), m = o ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n.trim())}` : null;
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
        /* @__PURE__ */ t("span", { className: "mds-location-slot-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(Wa, { size: 20 }) }),
        /* @__PURE__ */ u("span", { className: "mds-object-row-text", children: [
          /* @__PURE__ */ t("span", { className: "mds-location-slot-key mds-type-label", children: e }),
          /* @__PURE__ */ t("span", { className: "mds-location-slot-address", children: o ? n : "—" })
        ] }),
        m ? /* @__PURE__ */ u(
          "a",
          {
            className: "mds-location-slot-link",
            href: m,
            target: "_blank",
            rel: "noreferrer",
            "aria-label": d("sr.openMaps"),
            children: [
              d("location.openMaps"),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: /* @__PURE__ */ t(Je, { size: 16 }) })
            ]
          }
        ) : null
      ]
    }
  );
}
const $o = ["origin", "destination", "empty"];
function Io({
  label: e,
  origin: n,
  destination: a,
  owner: r,
  phone: s,
  items: i,
  value: l,
  stage: o = "active",
  evidence: m = !1,
  action: c,
  quote: h,
  proposal: p,
  state: b = "idle",
  className: f,
  id: g,
  style: k,
  ref: v,
  ...x
}) {
  return b === "loading" ? /* @__PURE__ */ u("div", { className: "mds-driver-job mds-driver-job--loading", "aria-busy": "true", id: g, style: k, ref: v, ...x, children: [
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(M, { variant: "body" }) }),
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(M, { variant: "caption" }) }),
    /* @__PURE__ */ t("span", { children: /* @__PURE__ */ t(M, { variant: "body" }) })
  ] }) : /* @__PURE__ */ u(
    "div",
    {
      ref: v,
      id: g,
      style: k,
      className: ["mds-driver-job", f].filter(Boolean).join(" "),
      "data-ds-check": "driver-job-card",
      ...x,
      children: [
        /* @__PURE__ */ t("h3", { className: "mds-driver-job-title", children: `${d("delivery.to")} ${e}` }),
        /* @__PURE__ */ t(gt, { label: d("delivery.fromWord"), value: n }),
        /* @__PURE__ */ t(gt, { label: d("delivery.to"), value: a }),
        /* @__PURE__ */ t(Ys, { value: s, label: r, density: "large" }),
        /* @__PURE__ */ t(zs, { items: i, value: l }),
        o === "awaiting-owner" && p ? /* @__PURE__ */ t("div", { className: "mds-driver-job-action", children: p }) : /* @__PURE__ */ u("div", { className: "mds-driver-job-action", children: [
          o === "quoting" ? h : null,
          o === "active" && m ? m : null,
          c
        ] })
      ]
    }
  );
}
const Vo = [
  "quoting",
  "active",
  "blocked",
  "awaitingOwner",
  "loading"
], _s = {
  waiting: "driver.pending",
  approved: "driver.approved",
  rejected: "driver.rejected"
}, Us = {
  waiting: "waiting",
  approved: "done",
  rejected: "problem"
};
function Lo({
  tone: e,
  caption: n,
  children: a,
  className: r,
  id: s,
  style: i,
  ref: l,
  ...o
}) {
  const m = d(_s[e]), c = a ?? (e === "waiting" ? d("driver.pendingSentence") : null);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: l,
      id: s,
      style: i,
      role: "group",
      "aria-label": [m, c ?? "", e === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-driver-approval", r].filter(Boolean).join(" "),
      "data-ds-check": "driver-approval-status",
      ...o,
      children: [
        /* @__PURE__ */ t(X, { tone: Us[e], label: m }),
        c ? /* @__PURE__ */ t("p", { className: "mds-driver-approval-sentence mds-type-body", children: c }) : null,
        e === "rejected" ? /* @__PURE__ */ t(Ge, { children: /* @__PURE__ */ t("span", { className: "mds-type-body", children: n }) }) : null
      ]
    }
  );
}
const Do = ["waiting", "approved", "rejected"];
function Fo({
  label: e,
  value: n,
  caption: a,
  tone: r = "flat",
  supplier: s,
  image: i,
  unavailable: l = !1,
  locked: o = !1,
  onPress: m,
  state: c = "idle",
  className: h,
  id: p,
  style: b,
  ref: f,
  ...g
}) {
  const k = c === "loading", { isPressed: v, pressProps: x } = H({ onPress: m, disabled: k });
  if (k)
    return /* @__PURE__ */ u("div", { className: "mds-listing-card mds-listing-card--loading", "aria-busy": "true", id: p, style: b, children: [
      /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: /* @__PURE__ */ t(M, { variant: "body" }) }),
      /* @__PURE__ */ u("span", { className: "mds-listing-card-body", children: [
        /* @__PURE__ */ t(M, { variant: "body" }),
        /* @__PURE__ */ t(M, { variant: "caption" })
      ] })
    ] });
  const y = [
    e,
    l ? d("listing.unavailable") : o ? "" : n !== void 0 ? G(n, { texts: E() }).aria : "",
    l || o || n !== void 0 ? `${a ?? ""}` : "",
    s ?? ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ u(
    "button",
    {
      ref: f,
      type: "button",
      id: p,
      style: b,
      className: [
        "mds-listing-card",
        v ? "mds-listing-card--pressed" : "",
        h
      ].filter(Boolean).join(" "),
      "aria-label": y,
      "data-ds-check": "listing-card",
      ...x,
      ...g,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-listing-card-figure", children: i ? /* @__PURE__ */ t(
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
        ) : /* @__PURE__ */ t(O, { value: s }) }),
        /* @__PURE__ */ u("span", { className: "mds-listing-card-body", children: [
          /* @__PURE__ */ t("span", { className: "mds-listing-card-title", children: e }),
          l ? /* @__PURE__ */ t(X, { tone: "neutral", label: d("listing.unavailable") }) : o ? (
            /* ق3: the visitor sees NO number — the locked block carries no
               digits; its aria says the price is hidden. */
            /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", "aria-hidden": "true", children: "••••" })
          ) : n !== void 0 ? /* @__PURE__ */ u("span", { className: "mds-listing-card-price", children: [
            r === "tiers" ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: d("listing.from") }) : null,
            /* @__PURE__ */ t("span", { className: "mds-number-lg", children: G(n, { texts: E() }).display }),
            a ? /* @__PURE__ */ t("span", { className: "mds-listing-card-unit", children: d("listing.perUnit", { unit: a }) }) : null
          ] }) : null,
          s ? /* @__PURE__ */ u("span", { className: "mds-listing-card-supplier", children: [
            /* @__PURE__ */ t(O, { value: s, size: "sm" }),
            /* @__PURE__ */ t("span", { className: "mds-listing-card-supplier-name mds-type-caption mds-truncate", children: s })
          ] }) : null
        ] })
      ]
    }
  );
}
const Eo = [
  "photo",
  "smallPhoto",
  "noPhoto",
  "tiers",
  "unavailable",
  "locked",
  "loading"
], ne = 1, Ye = 4, Me = 1.5, Ws = 2, Gs = 8, He = (e, n, a) => Math.min(a, Math.max(n, e));
function Ro({
  items: e,
  value: n,
  onChange: a,
  mode: r = "inline",
  onDismiss: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = D(null), p = Math.max(0, Math.min(n ?? 0, e.length - 1)), b = e.length <= 1;
  _(() => {
    const k = h.current;
    if (!k) return;
    const v = k.children[p];
    v && typeof k.scrollTo == "function" && k.scrollTo({ left: v.offsetLeft, behavior: "smooth" });
  }, [p]);
  const f = () => {
    const k = h.current;
    if (!k || !a) return;
    const v = Math.round(k.scrollLeft / Math.max(k.clientWidth, 1));
    v !== p && v >= 0 && v < e.length && a(v);
  }, g = (k) => {
    const v = p + k;
    v >= 0 && v < e.length && a?.(v);
  };
  return r === "viewer" ? /* @__PURE__ */ t(
    Qs,
    {
      items: e,
      current: p,
      onChange: a,
      onDismiss: s,
      className: i,
      id: l,
      style: o,
      ref: m,
      ...c
    }
  ) : /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      role: "region",
      "aria-roledescription": d("sr.galleryRegion"),
      className: ["mds-gallery", b ? "mds-gallery--single" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "gallery",
      ...c,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-strip", ref: h, onScroll: b ? void 0 : f, children: e.map((k, v) => /* @__PURE__ */ t(
          "div",
          {
            className: "mds-gallery-item",
            role: "img",
            "aria-label": d("gallery.imageOf", { current: v + 1, total: e.length }) + (k.caption ? `${d("sr.listSeparator")}${k.caption}` : ""),
            children: /* @__PURE__ */ t("img", { className: "mds-gallery-photo", src: k.value, alt: "", "aria-hidden": "true", loading: "lazy" })
          },
          `${k.value}-${v}`
        )) }),
        b ? null : /* @__PURE__ */ u(q, { children: [
          /* @__PURE__ */ t("div", { className: "mds-gallery-dots", "aria-hidden": "true", children: e.map((k, v) => /* @__PURE__ */ t(
            "span",
            {
              className: ["mds-gallery-dot", v === p ? "mds-gallery-dot--active" : ""].filter(Boolean).join(" ")
            },
            `${k.value}-dot-${v}`
          )) }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => g(-1), children: d("gallery.prev") }),
          /* @__PURE__ */ t("button", { type: "button", className: "mds-gallery-nav", onClick: () => g(1), children: d("gallery.next") })
        ] })
      ]
    }
  );
}
function Qs({
  items: e,
  current: n,
  onChange: a,
  onDismiss: r,
  className: s,
  id: i,
  style: l,
  ref: o,
  ...m
}) {
  const [c, h] = w(ne), [p, b] = w({ x: 0, y: 0 }), [f, g] = w("loading"), [k, v] = w(0), [x, y] = w(!1), N = D(null), A = D(null), P = D(/* @__PURE__ */ new Map()), S = D(0), V = D(ne), j = D(0), Z = D(null);
  _(() => (A.current = document.activeElement, N.current?.focus(), () => {
    const F = A.current;
    F instanceof HTMLElement && F.focus();
  }), []);
  const $ = (F) => {
    if (c !== ne) return;
    const I = n + F;
    I >= 0 && I < e.length && (a?.(I), g("loading"));
  }, B = (F) => {
    h((I) => {
      const W = He(I * F, ne, Ye);
      return W === ne && b({ x: 0, y: 0 }), W;
    });
  }, C = () => {
    x || (y(!0), window.setTimeout(() => r?.(), 200));
  };
  _(() => {
    const F = (I) => {
      I.key === "Escape" ? (I.stopPropagation(), C()) : I.key === "+" || I.key === "=" ? B(Me) : I.key === "-" ? B(1 / Me) : I.key === "ArrowLeft" ? $(1) : I.key === "ArrowRight" && $(-1);
    };
    return window.addEventListener("keydown", F), () => window.removeEventListener("keydown", F);
  }, [c, n]);
  const R = (F) => {
    if (P.current.set(F.pointerId, { x: F.clientX, y: F.clientY }), P.current.size === 2) {
      const [I, W] = Array.from(P.current.values());
      S.current = Math.hypot(I.x - W.x, I.y - W.y), V.current = c, Z.current = null;
    } else
      Z.current = { x: F.clientX, y: F.clientY, zoom: c, pan: p, t: performance.now() };
  }, z = (F) => {
    if (!P.current.has(F.pointerId)) return;
    if (P.current.set(F.pointerId, { x: F.clientX, y: F.clientY }), P.current.size >= 2 && S.current > Gs) {
      const [ie, ce] = Array.from(P.current.values()), ge = Math.hypot(ie.x - ce.x, ie.y - ce.y);
      h(He(V.current * ge / S.current, ne, Ye));
      return;
    }
    const I = Z.current;
    if (!I) return;
    const W = F.clientX - I.x, ue = F.clientY - I.y;
    if (I.zoom > ne) {
      const ie = (I.zoom - 1) * 160, ce = (I.zoom - 1) * 120;
      b({ x: He(I.pan.x + W, -ie, ie), y: He(I.pan.y + ue, -ce, ce) });
      return;
    }
    Math.abs(ue) > Math.abs(W) && v(Math.max(0, ue));
  }, T = (F) => {
    const I = P.current.delete(F.pointerId);
    if (P.current.size > 0) return;
    const W = Z.current;
    if (Z.current = null, !I || !W) return;
    const ue = F.clientX - W.x, ie = F.clientY - W.y;
    if (W.zoom > ne) return;
    if (Math.abs(ie) > Math.abs(ue)) {
      const ge = Math.max(1, performance.now() - W.t), zt = ie > 0 && ie / ge >= 0.6;
      ie > 0 && (ie > 234 || zt) && C(), v(0);
      return;
    }
    if (Math.abs(ue) > 40) {
      $(ue > 0 ? 1 : -1);
      return;
    }
    const ce = performance.now();
    if (ce - j.current < 300) {
      const ge = c === ne ? Ws : ne;
      h(ge), b(ge === ne ? { x: 0, y: 0 } : p), j.current = 0;
    } else
      j.current = ce;
  }, L = e[n], J = k > 0 ? `translateY(${k}px)` : "";
  return /* @__PURE__ */ u(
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
        x ? "mds-gallery-viewer--closing" : "",
        s
      ].filter(Boolean).join(" "),
      "data-ds-sheet-level": "2",
      "data-ds-check": "gallery-viewer",
      ...m,
      children: [
        /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-bg", "aria-hidden": "true", style: { opacity: 1 - Math.min(k / 600, 0.8) } }),
        /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-topbar", children: [
          /* @__PURE__ */ t("span", { className: "mds-gallery-viewer-count mds-type-caption-strong", children: `${n + 1} / ${e.length}` }),
          /* @__PURE__ */ t(Q, { label: d("gallery.close"), onPress: C, className: "mds-gallery-viewer-close", ref: N, children: /* @__PURE__ */ t(Pt, { size: 20 }) })
        ] }),
        /* @__PURE__ */ u(
          "div",
          {
            className: "mds-gallery-viewer-stage",
            style: { transform: J },
            onPointerDown: R,
            onPointerMove: z,
            onPointerUp: T,
            onPointerCancel: T,
            children: [
              f === "failed" ? /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-failed", role: "alert", children: [
                /* @__PURE__ */ t(Mt, { size: 24 }),
                /* @__PURE__ */ t("span", { className: "mds-type-caption", children: d("gallery.loadFailed") })
              ] }) : /* @__PURE__ */ t(
                "img",
                {
                  className: "mds-gallery-viewer-photo",
                  src: L?.value,
                  alt: d("gallery.imageOf", { current: n + 1, total: e.length }) + (L?.caption ? `${d("sr.listSeparator")}${L.caption}` : ""),
                  style: { transform: `translate(${p.x}px, ${p.y}px) scale(${c})` },
                  onLoad: () => g("loaded"),
                  onError: () => g("failed")
                }
              ),
              f === "loading" ? /* @__PURE__ */ t("div", { className: "mds-gallery-viewer-skeleton", "aria-hidden": "true" }) : null
            ]
          }
        ),
        /* @__PURE__ */ u("div", { className: "mds-gallery-viewer-bottombar", children: [
          /* @__PURE__ */ t(
            Q,
            {
              label: d("gallery.zoomOut"),
              disabled: c <= ne,
              onPress: () => B(1 / Me),
              children: /* @__PURE__ */ t(tr, { size: 24 })
            }
          ),
          /* @__PURE__ */ t(
            Q,
            {
              label: d("gallery.zoomIn"),
              disabled: c >= Ye,
              onPress: () => B(Me),
              children: /* @__PURE__ */ t(Ja, { size: 24 })
            }
          )
        ] })
      ]
    }
  );
}
const Oo = ["four", "two", "single", "loading", "viewer", "viewer-zoomed", "viewer-failed"];
function zo({
  items: e,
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
      "aria-label": d("tier.tableName"),
      className: ["mds-price-tier-table-locked", a].filter(Boolean).join(" "),
      "data-ds-check": "price-tier-table",
      ...l,
      children: [
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" }),
        /* @__PURE__ */ t("span", { className: "mds-price-tier-table-locked-row", "aria-hidden": "true" })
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
        /* @__PURE__ */ t("caption", { children: d("tier.tableName") }),
        /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ u("tr", { children: [
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.from") }),
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.to") }),
          /* @__PURE__ */ t("th", { scope: "col", children: d("tier.pricePerUnit") })
        ] }) }),
        /* @__PURE__ */ t("tbody", { children: e.map((o, m) => {
          const c = m === e.length - 1;
          return /* @__PURE__ */ u("tr", { children: [
            /* @__PURE__ */ t("td", { children: o.from }),
            /* @__PURE__ */ t("td", { children: c || o.to === void 0 ? d("tier.andAbove") : o.to }),
            /* @__PURE__ */ t("td", { children: G(o.price, { texts: E() }).display })
          ] }, `${o.from}-${m}`);
        }) })
      ]
    }
  );
}
const qo = ["plain", "locked"];
function kt(e) {
  return e === 1 ? d("supplier.oneOffer") : e === 2 ? d("supplier.twoOffers") : e >= 3 && e <= 10 ? d("supplier.offers", { n: e }) : d("supplier.offersMany", { n: e });
}
function Yo({
  label: e,
  caption: n,
  items: a,
  approved: r = !1,
  state: s = "idle",
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const h = s === "loading", p = [
    e,
    r ? d("quote.approved") : "",
    n ?? "",
    a !== void 0 ? kt(a) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    "div",
    {
      ref: m,
      id: l,
      style: o,
      "aria-label": p,
      className: ["mds-supplier-header", h ? "mds-supplier-header--loading" : "", i].filter(Boolean).join(" "),
      "data-ds-check": "supplier-header",
      ...c,
      children: h ? /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t(O, { children: /* @__PURE__ */ t(M, { variant: "mark" }) }),
        /* @__PURE__ */ u("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t(M, { variant: "body" }),
          /* @__PURE__ */ t(M, { variant: "caption" })
        ] })
      ] }) : /* @__PURE__ */ u(q, { children: [
        /* @__PURE__ */ t(O, { value: e, size: "lg", tone: r ? "done" : void 0 }),
        /* @__PURE__ */ u("span", { className: "mds-supplier-header-id", children: [
          /* @__PURE__ */ t("h1", { className: "mds-supplier-header-name", children: e }),
          n || a !== void 0 ? /* @__PURE__ */ t("span", { className: "mds-supplier-header-caption mds-type-caption", children: [n, a !== void 0 ? kt(a) : ""].filter(Boolean).join(` ${d("sr.listSeparator")} `) }) : null
        ] })
      ] })
    }
  );
}
const _o = ["plain", "approved", "loading"];
function Uo({
  items: e,
  value: n,
  caption: a,
  onDismiss: r,
  onChange: s,
  save: i,
  className: l,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const [p, b] = w(n ?? -1), [f, g] = w(a ?? ""), [k, v] = w(!1), x = () => {
    if (p < 0) {
      v(!0);
      return;
    }
    s?.(p, f);
  };
  return /* @__PURE__ */ t(
    se,
    {
      label: d("report.title"),
      onDismiss: r,
      className: l,
      id: o,
      style: m,
      ref: c,
      "data-ds-check": "report-sheet",
      ...h,
      children: /* @__PURE__ */ u("div", { className: "mds-sheet-body", children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "mds-report-sheet-reasons",
            role: "radiogroup",
            "aria-label": d("report.title"),
            children: e.map((y, N) => /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": p === N,
                className: "mds-report-sheet-reason",
                onClick: () => {
                  b(N), v(!1);
                },
                children: [
                  /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-label mds-type-body", children: y }),
                  p === N ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-reason-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(be, { size: 20 }) }) : null
                ]
              },
              y
            ))
          }
        ),
        k ? /* @__PURE__ */ t("span", { className: "mds-report-sheet-error mds-type-caption", role: "alert", children: d("report.chooseReason") }) : null,
        /* @__PURE__ */ t(
          Pe,
          {
            label: d("report.details"),
            caption: d("report.detailsOptional"),
            value: f,
            onChange: g
          }
        ),
        i,
        /* @__PURE__ */ t(
          le,
          {
            label: d("report.send"),
            onPress: x
          }
        )
      ] })
    }
  );
}
const Wo = ["idle", "chosen", "error"];
function Go({
  editing: e = !1,
  draft: n,
  onDismiss: a,
  onChange: r,
  photos: s,
  tiers: i,
  save: l,
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const [b, f] = w(n?.label ?? ""), [g, k] = w(n?.unit ?? ""), [v, x] = w(String(n?.price ?? "")), [y, N] = w(n?.mode ?? "single"), [A, P] = w(n?.available ?? !0), [S, V] = w(n?.caption ?? ""), [j, Z] = w({}), $ = D(null), B = () => {
    const C = {};
    if (b.trim() || (C.name = d("editor.nameRequired")), g.trim() || (C.unit = d("editor.unitRequired")), y === "single" && !v.trim() && (C.price = d("editor.priceRequired")), Z(C), Object.keys(C).length > 0) {
      $.current?.focus();
      return;
    }
    r?.({
      label: b.trim(),
      unit: g.trim(),
      mode: y,
      price: y === "single" ? Number(v) : void 0,
      items: n?.items,
      available: A,
      caption: S
    });
  };
  return /* @__PURE__ */ t(
    se,
    {
      label: d(e ? "editor.editTitle" : "editor.newTitle"),
      onDismiss: a,
      className: o,
      id: m,
      style: c,
      ref: h,
      "data-ds-check": "listing-editor",
      ...p,
      children: /* @__PURE__ */ u("div", { className: "mds-sheet-body", children: [
        s,
        /* @__PURE__ */ t(
          We,
          {
            label: d("editor.listingName"),
            value: b,
            state: j.name ? "error" : "idle",
            caption: j.name,
            onChange: f
          }
        ),
        /* @__PURE__ */ t(
          We,
          {
            label: d("editor.unit"),
            value: g,
            placeholder: d("editor.unitHint"),
            state: j.unit ? "error" : "idle",
            caption: j.unit,
            onChange: k
          }
        ),
        /* @__PURE__ */ t(
          at,
          {
            label: d("editor.priceMode"),
            leading: [
              { value: "single", label: d("editor.singlePrice") },
              { value: "tiers", label: d("editor.tiers") }
            ],
            value: y,
            onChange: (C) => N(C)
          }
        ),
        y === "single" ? /* @__PURE__ */ t(
          pr,
          {
            label: d("editor.pricePerUnit"),
            value: v,
            state: j.price ? "error" : "idle",
            caption: j.price,
            onChange: x
          }
        ) : i,
        /* @__PURE__ */ t(or, { label: d("editor.available"), selected: A, onChange: P }),
        /* @__PURE__ */ t(
          Pe,
          {
            label: d("editor.description"),
            caption: d("report.detailsOptional"),
            value: S,
            onChange: V
          }
        ),
        l,
        /* @__PURE__ */ t(
          le,
          {
            label: d(e ? "editor.sendEdit" : "editor.sendReview"),
            onPress: B
          }
        )
      ] })
    }
  );
}
const Qo = ["new", "editing", "tiers", "errors"], Ks = {
  waiting: "listing.reviewPending",
  done: "listing.approved",
  rejected: "listing.rejected"
}, Xs = {
  waiting: "waiting",
  done: "done",
  rejected: "problem"
};
function Ko({
  tone: e,
  caption: n,
  className: a,
  id: r,
  style: s,
  ref: i,
  ...l
}) {
  if (e === "rejected" && !n)
    throw new Error("ListingStatusBadge: rejected requires its reason caption (rule Q1)");
  const o = d(Ks[e]);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: i,
      id: r,
      style: s,
      role: "status",
      "aria-label": [o, e === "rejected" ? n ?? "" : ""].filter(Boolean).join(d("sr.listSeparator")),
      className: ["mds-listing-status", a].filter(Boolean).join(" "),
      "data-ds-check": "listing-status-badge",
      ...l,
      children: [
        /* @__PURE__ */ t(X, { tone: Xs[e], label: o }),
        e === "rejected" && n ? /* @__PURE__ */ t("span", { className: "mds-listing-status-reason mds-type-caption", children: n }) : null
      ]
    }
  );
}
const Xo = ["waiting", "done", "rejected"];
function Jo({
  label: e,
  caption: n,
  age: a,
  unread: r = !1,
  leading: s,
  onPress: i,
  disabled: l,
  className: o,
  id: m,
  style: c,
  ref: h,
  ...p
}) {
  const b = [
    r ? d("sr.unread") : "",
    e,
    n,
    a ? d("review.sinceAgo", { duration: a }) : ""
  ].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    fe,
    {
      label: e,
      caption: n,
      leading: s,
      trailing: /* @__PURE__ */ u("span", { className: "mds-review-queue-item-end", children: [
        a ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-age mds-type-caption", children: d("review.sinceAgo", { duration: a }) }) : null,
        r ? /* @__PURE__ */ t("span", { className: "mds-review-queue-item-dot", "aria-hidden": "true" }) : null
      ] }),
      onPress: i,
      disabled: l,
      className: ["mds-review-queue-item", r ? "mds-review-queue-item--unread" : "", o].filter(Boolean).join(" "),
      id: m,
      style: c,
      ref: h,
      "data-ds-check": "review-queue-item",
      "aria-label": b,
      ...p
    }
  );
}
const el = ["unread", "opened", "no-age"];
function tl({
  items: e,
  preview: n,
  state: a = "idle",
  onDismiss: r,
  onChange: s,
  className: i,
  id: l,
  style: o,
  ref: m,
  ...c
}) {
  const [h, p] = w(() => e.checks.map(() => !1)), [b, f] = w("review"), [g, k] = w([]), [v, x] = w(""), [y, N] = w(!1), A = Ie(), P = h.length > 0 && h.every(Boolean), S = () => {
    s?.("approve", { reasons: [], text: "" });
  }, V = () => {
    if (g.length === 0 && !v.trim()) {
      N(!0);
      return;
    }
    N(!1), s?.("reject", { reasons: g, text: v });
  };
  return /* @__PURE__ */ t(
    se,
    {
      label: d("decision.title"),
      onDismiss: r,
      className: i,
      id: l,
      style: o,
      ref: m,
      "data-ds-check": "decision-card",
      ...c,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: b === "review" ? /* @__PURE__ */ u("div", { className: "mds-decision-card-review", children: [
        n ? /* @__PURE__ */ t("div", { className: "mds-decision-card-preview", children: n }) : null,
        /* @__PURE__ */ t(As, { label: d("decision.before"), children: /* @__PURE__ */ t(Ae, { children: e.checks.map((j, Z) => /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            role: "checkbox",
            "aria-checked": h[Z] ?? !1,
            className: "mds-decision-card-check",
            onClick: () => {
              p(($) => $.map((B, C) => C === Z ? !B : B));
            },
            children: [
              /* @__PURE__ */ t("span", { className: "mds-decision-card-check-label mds-type-body", children: j }),
              h[Z] ? /* @__PURE__ */ t("span", { className: "mds-decision-card-check-icon", "aria-hidden": "true", children: /* @__PURE__ */ t(be, { size: 20 }) }) : null
            ]
          },
          j
        )) }) }),
        P ? null : /* @__PURE__ */ t("span", { id: A, className: "mds-decision-card-reason mds-type-caption", children: d("review.tickAllFirst") }),
        /* @__PURE__ */ t(
          le,
          {
            label: d("review.approve"),
            onPress: S,
            disabled: !P,
            loading: a === "sending",
            describedBy: P ? void 0 : A,
            caption: d("review.reject"),
            onRetry: () => f("reject")
          }
        )
      ] }, "review") : /* @__PURE__ */ u("div", { className: "mds-decision-card-reject", children: [
        /* @__PURE__ */ t(
          Et,
          {
            label: d("review.reject"),
            leading: e.reasons.map((j) => ({ value: j, label: j })),
            value: g,
            onChange: (j) => {
              k(j), N(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          Pe,
          {
            label: d("decision.reason"),
            caption: d(y ? "review.writeReason" : "decision.reasonOptional"),
            value: v,
            state: y ? "error" : "idle",
            onChange: (j) => {
              x(j), j.trim() && N(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          le,
          {
            label: d("review.sendRejection"),
            onPress: V,
            loading: a === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const nl = ["fresh", "all-checked", "reject", "reject-error"];
function al({
  items: e,
  label: n,
  caption: a,
  details: r,
  leading: s,
  state: i = "idle",
  onDismiss: l,
  onChange: o,
  className: m,
  id: c,
  style: h,
  ref: p,
  ...b
}) {
  const [f, g] = w("review"), [k, v] = w([]), [x, y] = w(""), [N, A] = w(!1), P = () => {
    o?.("approve", { reasons: [], text: "" });
  }, S = () => {
    if (k.length === 0 && !x.trim()) {
      A(!0);
      return;
    }
    A(!1), o?.("reject", { reasons: k, text: x });
  };
  return /* @__PURE__ */ t(
    se,
    {
      label: d("driver.title"),
      onDismiss: l,
      className: m,
      id: c,
      style: h,
      ref: p,
      "data-ds-check": "driver-approval-card",
      ...b,
      children: /* @__PURE__ */ t("div", { className: "mds-sheet-body", children: f === "review" ? /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-review", children: [
        /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-head", children: [
          /* @__PURE__ */ t(O, { size: "lg", value: typeof s == "string" ? s : void 0, children: typeof s == "string" ? void 0 : s }),
          /* @__PURE__ */ u("span", { className: "mds-driver-approval-card-head-text", children: [
            /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-name mds-type-title-section", children: n }),
            a ? /* @__PURE__ */ t("span", { className: "mds-driver-approval-card-region mds-type-caption", children: a }) : null
          ] })
        ] }),
        r ? /* @__PURE__ */ t(Ae, { children: r }) : null,
        /* @__PURE__ */ t(
          le,
          {
            label: d("driverReview.approve"),
            onPress: P,
            loading: i === "sending",
            caption: d("driverReview.reject"),
            onRetry: () => g("reject")
          }
        )
      ] }, "review") : /* @__PURE__ */ u("div", { className: "mds-driver-approval-card-reject", children: [
        /* @__PURE__ */ t(
          Et,
          {
            label: d("review.reject"),
            leading: e.reasons.map((V) => ({ value: V, label: V })),
            value: k,
            onChange: (V) => {
              v(V), A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          Pe,
          {
            label: d("decision.reason"),
            caption: d(N ? "review.writeReason" : "decision.reasonOptional"),
            value: x,
            state: N ? "error" : "idle",
            onChange: (V) => {
              y(V), V.trim() && A(!1);
            }
          }
        ),
        /* @__PURE__ */ t(
          le,
          {
            label: d("review.sendRejection"),
            onPress: S,
            loading: i === "sending"
          }
        )
      ] }, "reject") })
    }
  );
}
const rl = ["review", "reject"];
function sl({
  label: e,
  caption: n,
  value: a,
  leading: r,
  onPress: s,
  disabled: i,
  className: l,
  id: o,
  style: m,
  ref: c,
  ...h
}) {
  const p = Ke(a, Wt.reports), b = a >= 3 ? /* @__PURE__ */ t(X, { tone: "waiting" }) : null, f = [e, `${d("report.reasonPrefix")}${n}`, p].filter(Boolean).join(d("sr.listSeparator"));
  return /* @__PURE__ */ t(
    fe,
    {
      label: e,
      caption: n,
      leading: r,
      value: /* @__PURE__ */ t("span", { className: "mds-report-item-count mds-type-amount-row", children: p }),
      trailing: b,
      onPress: s,
      disabled: i,
      className: ["mds-report-item", l].filter(Boolean).join(" "),
      id: o,
      style: m,
      ref: c,
      "data-ds-check": "report-item",
      "aria-label": f,
      ...h
    }
  );
}
const il = ["one", "two", "three"];
export {
  le as ActionBar,
  Qi as ActionBarStates,
  vo as AgendaList,
  xo as AgendaListStates,
  pr as AmountField,
  Ri as AmountFieldStates,
  Oi as AmountKeypad,
  zi as AmountKeypadStates,
  ri as AmountVisibilityProvider,
  dr as AmountVisibilityToggle,
  Zi as AmountVisibilityToggleStates,
  Bn as AmountsHiddenIcon,
  Sn as AmountsShownIcon,
  ki as AppointmentIcon,
  Vd as AskButton,
  Ld as AskButtonStates,
  fn as AskSymbolIcon,
  Mn as BackIcon,
  Ba as BackspaceIcon,
  ve as Button,
  Gi as ButtonStates,
  Ct as CalendarIcon,
  Tt as CameraIcon,
  Si as ChartIcon,
  $i as Checkbox,
  Ii as CheckboxStates,
  Se as ClearIcon,
  tt as ClockIcon,
  Pt as CloseIcon,
  us as ConfirmSheet,
  bd as ConfirmSheetStates,
  Ys as ContactBar,
  Co as ContactBarStates,
  Od as ContextBar,
  zd as ContextBarStates,
  Mt as DangerIcon,
  ed as DatePicker,
  td as DatePickerStates,
  nd as DateQuickChips,
  ad as DateQuickChipsStates,
  go as DayTimeline,
  ko as DayTimelineStates,
  lo as DebtCard,
  co as DebtCardStates,
  fi as DebtIcon,
  mo as DebtSummary,
  uo as DebtSummaryStates,
  tl as DecisionCard,
  nl as DecisionCardStates,
  Ao as DeliveryRequestCard,
  So as DeliveryRequestCardStates,
  pi as DeltaDownIcon,
  hi as DeltaUpIcon,
  Wn as DraftIcon,
  al as DriverApprovalCard,
  rl as DriverApprovalCardStates,
  Lo as DriverApprovalStatus,
  Do as DriverApprovalStatusStates,
  Io as DriverJobCard,
  Vo as DriverJobCardStates,
  id as DurationPicker,
  dd as DurationPickerStates,
  De as EmptyState,
  od as EmptyStateStates,
  sa as EntityApprovedIcon,
  O as EntityMark,
  ld as EntityMarkStates,
  da as EntityPendingIcon,
  To as EvidenceSlot,
  Zo as EvidenceSlotStates,
  St as ExpandIcon,
  Dn as FieldErrorIcon,
  Pi as FileIcon,
  Et as FilterChips,
  wd as FilterChipsStates,
  Je as ForwardIcon,
  ua as FundBankIcon,
  so as FundCard,
  io as FundCardStates,
  ca as FundCashIcon,
  pd as FundPicker,
  fd as FundPickerStates,
  pa as FundWalletIcon,
  Ro as Gallery,
  Oo as GalleryStates,
  Md as HeroSurface,
  Hd as HeroSurfaceStates,
  Q as IconButton,
  Ui as IconButtonStates,
  na as InfoIcon,
  Jd as InlineBanner,
  eo as InlineBannerStates,
  Mo as IssueProposalCard,
  Ho as IssueProposalCardStates,
  xa as JobFailedIcon,
  zs as JobTrack,
  jo as JobTrackStates,
  dn as LONG_PRESS_MS,
  ii as LayersProvider,
  Bi as LinkIcon,
  Fo as ListingCard,
  Eo as ListingCardStates,
  Go as ListingEditor,
  Qo as ListingEditorStates,
  Ko as ListingStatusBadge,
  Xo as ListingStatusBadgeStates,
  gt as LocationSlot,
  $o as LocationSlotStates,
  ea as LockedIcon,
  Wa as MapPinIcon,
  Cs as Metric,
  $d as MetricSmall,
  Id as MetricSmallStates,
  Zd as MetricStates,
  Ia as MicIcon,
  Ha as MinusIcon,
  K as Money,
  Ti as MoneyStates,
  Ar as MonthGrid,
  Wi as MonthGridStates,
  Dt as MonthSheet,
  jt as MoreIcon,
  Ea as MovementInIcon,
  Oa as MovementOutIcon,
  to as MovementRow,
  no as MovementRowStates,
  qi as MovementTypeControl,
  Yi as MovementTypeControlStates,
  xn as NavDeliveryIcon,
  ci as NavFinanceIcon,
  ui as NavMarketIcon,
  mi as NavOrdersIcon,
  li as NavTodayIcon,
  ji as NoteIcon,
  Dd as NotificationsButton,
  Fd as NotificationsButtonStates,
  wn as NotificationsIcon,
  Cd as ObjectCard,
  Td as ObjectCardStates,
  fe as ObjectRow,
  cd as ObjectRowStates,
  Xn as OfflineIcon,
  ho as OrderCard,
  po as OrderCardStates,
  gi as OrderIcon,
  Ud as PageHeader,
  Wd as PageHeaderStates,
  ud as PartyPicker,
  hd as PartyPickerStates,
  Hi as PauseIcon,
  Is as PaymentProgress,
  oo as PaymentProgressStates,
  Tr as PeriodSwitcher,
  Ji as PeriodSwitcherStates,
  qa as PhoneIcon,
  kd as PhotoUploader,
  vd as PhotoUploaderStates,
  Ht as PlusIcon,
  vi as PriceTierIcon,
  zo as PriceTierTable,
  qo as PriceTierTableStates,
  Ed as ProjectSwitcher,
  Rd as ProjectSwitcherStates,
  kr as QuantityStepper,
  _i as QuantityStepperStates,
  Po as QuoteCard,
  Bo as QuoteCardStates,
  bi as QuoteIcon,
  Ci as RTL_FLIP_ICONS,
  Vi as Radio,
  Li as RadioStates,
  yi as ReportIcon,
  sl as ReportItem,
  il as ReportItemStates,
  Uo as ReportSheet,
  Wo as ReportSheetStates,
  Qn as RetryIcon,
  xi as ReviewIcon,
  Jo as ReviewQueueItem,
  el as ReviewQueueItemStates,
  Gd as SaveState,
  Qd as SaveStateStates,
  lr as SearchField,
  Fi as SearchFieldStates,
  In as SearchIcon,
  As as Section,
  Pd as SectionStates,
  at as SegmentedControl,
  Ki as SegmentedControlStates,
  be as SelectedIcon,
  wi as SendIcon,
  se as Sheet,
  Xi as SheetStates,
  M as Skeleton,
  md as SkeletonStates,
  Mi as SlidersIcon,
  yo as SlotPicker,
  No as SlotPickerStates,
  X as StatusBadge,
  gd as StatusBadgeStates,
  Rs as StatusTrack,
  wo as StatusTrackStates,
  La as StopIcon,
  Yo as SupplierHeader,
  _o as SupplierHeaderStates,
  Ae as Surface,
  Ad as SurfaceStates,
  Yd as TabBar,
  _d as TabBarStates,
  qd as TabBarTab,
  Ai as TableIcon,
  Pe as TextArea,
  Ei as TextAreaStates,
  We as TextField,
  Nd as TextFieldStates,
  Bd as Tile,
  jd as TileStates,
  rd as TimePicker,
  sd as TimePickerStates,
  Kd as Toast,
  Xd as ToastStates,
  or as Toggle,
  Di as ToggleStates,
  Bt as ToneDoneIcon,
  _n as ToneInfoIcon,
  et as ToneProblemIcon,
  zn as ToneWaitingIcon,
  ba as TransferIcon,
  ao as TransferRow,
  ro as TransferRowStates,
  Ni as TrashIcon,
  xd as VoiceInput,
  yd as VoiceInputStates,
  fo as WeekStrip,
  bo as WeekStripStates,
  Ge as Well,
  Sd as WellStates,
  _a as WhatsappIcon,
  Ja as ZoomInIcon,
  tr as ZoomOutIcon,
  Qt as ar,
  Gt as arBase,
  Nr as currentPeriod,
  ae as dateKey,
  nt as daysInMonth,
  U as epochDays,
  Y as formatDateParts,
  Ue as formatDuration,
  G as formatMoney,
  It as formatPeriod,
  tn as formatTime12,
  Ft as formatTimeValue,
  pe as fromEpochDays,
  E as getMoneyTexts,
  xt as getToken,
  wr as isSamePeriod,
  yr as monthEndOf,
  $t as monthStartOf,
  hr as normalizeAmount,
  Le as normalizePeriod,
  kt as offersCountWord,
  ai as overriddenText,
  ti as overrideTexts,
  oe as parseDateParts,
  Ce as periodEnd,
  Ke as pluralAr,
  yt as pluralNouns,
  ni as resetTextOverrides,
  Be as startOfToday,
  dt as stepPeriod,
  d as t,
  qs as toInternational,
  me as tokens,
  de as useAmountVisibility,
  si as useCountUp,
  oi as useOpenSheetCount,
  At as usePendingDelay,
  H as usePress,
  di as useSheetLayer,
  cn as useVisualViewport,
  Zt as weekStartOf
};
